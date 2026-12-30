// Sala giochi: collegamento tra telefoni per la versione con link (fuori da claude.ai).
// I telefoni NON si collegano direttamente tra loro (molte reti mobili lo bloccano):
// ognuno parla con un server ripetitore gratuito (MQTT via WebSocket sicuro), che funziona
// su qualsiasi rete, come una chat. Chi crea la stanza fa da centro (host): raccoglie i
// tasti di tutti e rimanda a tutti lo stato. Si usano due server diversi per sicurezza, più uno
// di riserva sulla porta 443 (quella dei siti normali): serve sulle reti che bloccano le porte 8084 e 8884.
(() => {
  'use strict';
  window.SG_WEB = true;
  const VERSION = 17;
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const BROKERS = LOCAL ? (window.SG_TEST_BROKERS || ['ws://127.0.0.1:8888/mqtt', 'ws://127.0.0.1:8889/mqtt'])
    : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://public.cloud.shiftr.io:443/mqtt'];
  const MAIN = 2;                      // i primi due si usano sempre, dal terzo in poi sono di riserva
  const AUTH = url => /shiftr\.io/.test(url) ? { username: 'public', password: 'public' } : {};   // accesso pubblico di shiftr.io, non è un segreto
  const ROOT = 'salagiochi-tx7/v1/';
  const T = (code, k) => ROOT + code + '/' + k;
  const rnd = () => Math.random().toString(36).slice(2, 10);
  const OPT = { clean: true, keepalive: 20, reconnectPeriod: 2000, connectTimeout: 7000, protocolVersion: 4 };

  // identità di questo telefono: resta la stessa anche ricaricando la pagina, così si rientra nella stessa partita
  let myId = ''; try { myId = sessionStorage.getItem('sg-id') || ''; } catch(_) {}
  if(!/^p[a-z0-9]{4,12}$/.test(myId)){ myId = 'p' + rnd(); try { sessionStorage.setItem('sg-id', myId); } catch(_) {} }
  let role = null, code = null;
  let pres = {};                       // la mia presenza
  let members = new Map();             // id -> presenza (me compreso)
  let clients = [];                    // collegamenti ai server (host)
  const heard = new Map();             // solo host: id -> ultimo segnale
  let quiet = false;                   // stanza 'tranquilla' (giochi a turni): si manda lo stato solo quando cambia
  let dirty = false, lastB = 0, watch = null, bcast = null, info = null;
  let gcs = [], gT0 = 0, found = false, lastSnap = 0, sigOk = false, lastErr = '', dropUntil = 0;
  // numeri progressivi: ogni messaggio passa da DUE server, quindi può arrivare due volte o in ordine sbagliato.
  // Si tiene sempre e solo il più recente (k = sessione di chi scrive, cambia se ricarica la pagina).
  const mySess = rnd();
  let upQ = 0, snapQ = 0, hubSess = '', lastQ = 0, lastK = '';
  const upSeen = new Map();             // solo host: id -> {k, q} dell'ultimo messaggio accettato
  let pingT = 0, rtt = 0, closed = false;                // ritardo misurato andata e ritorno (ms)
  const echo = new Map();              // solo host: id -> ultimo ping da rimandare
  const ph = new Set(), ch = new Set();
  let snap = Object.freeze([]), connected = true;

  function rebuild(){
    members.set(myId, pres);
    const now = Date.now();
    snap = Object.freeze([...members].map(([id, p]) => Object.freeze({ peer: id, by: null, isMe: id === myId, sameTab: id === myId, kind: 'viewer', guest: false, presence: p || {}, updatedAt: now })));
    const change = { peers: snap, joined: [], left: [], updated: [] };
    ph.forEach(h => { try { h(change); } catch(e) { console.error(e); } });
  }
  function setConn(c){ if(c === connected) return; connected = c; ch.forEach(h => { try { h(c); } catch(_) {} }); }
  const parse = buf => { try { const s = buf.toString(); return s ? JSON.parse(s) : null; } catch(_) { return null; } };
  const pub = (c, topic, obj, opts) => { if(Date.now() < dropUntil) return; try { if(c && c.connected) c.publish(topic, typeof obj === 'string' ? obj : JSON.stringify(obj), opts || { qos: 0 }); } catch(_) {} };
  const mk = (url, extra) => window.mqtt.connect(url, Object.assign({ clientId: 'sg_' + myId + '_' + rnd().slice(0, 4) }, OPT, AUTH(url), extra || {}));

  function reset(){
    clearInterval(watch); clearInterval(bcast); clearInterval(info); watch = bcast = info = null;
    const old = clients; clients = [];
    if(role === 'hub' && code) old.forEach(e => pub(e.c, T(code, 'i'), '', { qos: 0, retain: true }));   // la stanza chiude
    old.forEach(e => { try { e.c.end(false); } catch(_) {} setTimeout(() => { try { e.c.end(true); } catch(_) {} }, 500); });
    gcs.forEach(c => { try { c.end(true); } catch(_) {} }); gcs = [];
    role = null; code = null; members = new Map(); heard.clear(); echo.clear(); found = false; lastSnap = 0; sigOk = false; lastErr = ''; rtt = 0; pingT = 0; closed = false; upSeen.clear(); lastQ = 0; lastK = '';
    setConn(true); rebuild();
  }

  // ---------- chi crea la stanza (host) ----------
  function sgHost(c, o){
    reset(); quiet = !!(o && o.quiet);
    if(!window.mqtt) return Promise.reject('nolib');
    role = 'hub'; code = c; members = new Map(); rebuild();
    return new Promise((resolve, reject) => {
      let done = false;
      const announce = e => pub(e.c, T(c, 'i'), { ts: Date.now(), v: VERSION, id: myId }, { qos: 0, retain: true });
      BROKERS.forEach((url, i) => {
        // se l'host sparisce all'improvviso, il server cancella da solo l'annuncio della stanza
        const e = { url, spare: i >= MAIN, last: 0, sent: 0, c: mk(url, { will: { topic: T(c, 'i'), payload: '', qos: 0, retain: true } }) };
        clients.push(e);
        e.c.on('connect', () => {
          if(role !== 'hub' || code !== c) return;
          // prima si controlla che il codice non sia già usato da un'altra stanza attiva
          e.c.subscribe([T(c, 'i'), T(c, 'u/+')]);
          setTimeout(() => {
            if(role !== 'hub' || code !== c || e.taken) return;
            announce(e); dirty = true;
            if(!done){ done = true; startHub(); resolve(); }
          }, e.checked ? 0 : 700);
          e.checked = true;
        });
        e.c.on('message', (topic, buf) => {
          if(Date.now() < dropUntil) return;
          if(topic === T(c, 'i')){
            const d = parse(buf);
            if(!done && d && d.ts && d.id && d.id !== myId && Date.now() - d.ts < 40000){ e.taken = true; done = true; reset(); reject('taken'); }
            return;
          }
          const id = topic.slice(T(c, 'u/').length); if(!id || id === myId) return;
          const d = parse(buf); if(!d || typeof d !== 'object') return;
          e.last = Date.now();
          if(typeof d.q === 'number' && typeof d.k === 'string'){
            const o = upSeen.get(id);
            if(o && o.k === d.k && d.q <= o.q) return;          // copia arrivata dall'altro server, o più vecchia
            upSeen.set(id, { k: d.k, q: d.q });
          }
          heard.set(id, Date.now());
          if(typeof d.pt === 'number'){ echo.set(id, d.pt); if(!quiet && Date.now() - lastB > 200) dirty = true; }
          if(d.p && typeof d.p === 'object'){ const fast = members.has(id) && d.p.mg && d.p.mg.o;   // posizioni in partita: l'host le usa subito, il prossimo invio regolare le gira agli altri
            if(fast){ members.set(id, d.p); rebuild(); return; }
            const same = quiet && JSON.stringify(members.get(id)) === JSON.stringify(d.p); members.set(id, d.p); if(!same) dirty = true; }
        });
        e.c.on('error', () => {});
      });
      info = setInterval(() => clients.forEach(announce), 15000);
      setTimeout(() => { if(!done && role === 'hub' && code === c){ done = true; reset(); reject('net'); } }, 15000);
    });
  }
  // manda a tutti lo stato di tutti (al massimo ~25 volte al secondo)
  function sendSnap(){
    if(role !== 'hub' || !bcast) return;
    const now = Date.now(); if(now - lastB < 38) return;
    const changed = dirty; dirty = false; lastB = now;
    members.set(myId, pres);
    const msg = JSON.stringify({ m: Object.fromEntries(members), e: Object.fromEntries(echo), k: hubSess, q: ++snapQ }); echo.clear();
    clients.forEach(e => {
      if(e.spare && now - e.last > 5000 && now - e.sent < 1000) return;   // riserva senza nessuno collegato: basta un segnale al secondo
      e.sent = now; pub(e.c, T(code, 's'), msg);
    });
    if(changed) rebuild();
  }
  function startHub(){
    hubSess = rnd(); snapQ = 0;
    // controllo di riserva: chi tace da 5 secondi esce; lo stato parte comunque almeno 1 volta al secondo
    bcast = setInterval(() => {
      const now = Date.now();
      for(const [id, t] of heard) if(now - t > 5000){ heard.delete(id); members.delete(id); upSeen.delete(id); dirty = true; }
      if(dirty || now - lastB >= 1000) sendSnap();
    }, 20);
  }

  // ---------- chi entra con il codice ----------
  function sgJoin(c){
    reset();
    if(!window.mqtt) return;
    role = 'guest'; code = c; members = new Map(); rebuild();
    gT0 = Date.now();
    // ci si collega a ENTRAMBI i server insieme: lo stato arriva da quello più veloce in quel momento,
    // e se uno dei due rallenta o cade si continua con l'altro senza interruzioni
    // il server di riserva si aggiunge solo se dopo 2,5 secondi la stanza non si trova (vedi watch)
    const open = url => {
      const cl = mk(url);
      cl.on('connect', () => { if(role !== 'guest' || code !== c) return; sigOk = true; if(!found) lastErr = 'peer-unavailable'; cl.subscribe([T(c, 'i'), T(c, 's')]); sendUp(); });
      cl.on('message', (topic, buf) => {
        if(role !== 'guest' || code !== c || Date.now() < dropUntil) return;
        // annuncio della stanza: vuoto = l'host ha chiuso la stanza (o è sparito e il server l'ha cancellata)
        if(topic === T(c, 'i')){ const d = parse(buf); if(d && d.ts){ found = true; lastErr = ''; closed = false; } else if(found){ closed = true; members = new Map(); rebuild(); } return; }
        const d = parse(buf); if(!d || typeof d.m !== 'object') return;
        if(typeof d.q === 'number'){
          if(d.k === lastK && d.q <= lastQ) return;            // già ricevuto dall'altro server
          lastK = d.k; lastQ = d.q;
        }
        found = true; lastErr = ''; lastSnap = Date.now(); closed = false;
        if(d.e && d.e[myId] === pingT && pingT){ const r = Date.now() - pingT; rtt = rtt ? rtt*.7 + r*.3 : r; pingT = 0; }
        members = new Map(Object.entries(d.m)); rebuild(); setConn(true);
      });
      cl.on('error', () => { if(!sigOk) lastErr = 'server'; });
      cl.on('offline', () => { if(!sigOk) lastErr = 'server'; });
      return cl;
    };
    gcs = BROKERS.slice(0, MAIN).map(open);
    let spare = false;
    watch = setInterval(() => {
      if(role !== 'guest') return;
      const now = Date.now();
      if(!spare && (lastSnap ? now - lastSnap > 4000 : now - gT0 > 2500)){ spare = true; gcs.push(...BROKERS.slice(MAIN).map(open)); }
      pingT = now; up({ p: pres, pt: pingT });   // battito + misura del ritardo
      if(lastSnap && now - lastSnap > 4000){ members = new Map(); rebuild(); setConn(false); }
    }, 1000);
  }
  const up = o => { o.k = mySess; o.q = ++upQ; gcs.forEach(cl => pub(cl, T(code, 'u/' + myId), o)); };
  function sendUp(){ if(role === 'guest' && gcs.length) up({ p: pres }); }

  // ---------- prova di collegamento (messaggio nella schermata iniziale) ----------
  function sgProbe(){
    if(!window.mqtt) return Promise.resolve({ ok: false });
    return new Promise(resolve => {
      let left = BROKERS.length, done = false;
      BROKERS.forEach((url, i) => {
        const t0 = Date.now(), c = mk(url, { reconnectPeriod: 0, connectTimeout: 6000 });
        let fired = false;
        const fin = ok => { if(fired) return; fired = true; try { c.end(true); } catch(_) {} if(done) return;
          if(ok){ done = true; resolve({ ok: true, ms: Date.now() - t0, server: i }); } else if(--left === 0){ done = true; resolve({ ok: false }); } };
        c.on('connect', () => fin(true)); c.on('error', () => fin(false)); c.on('close', () => fin(false));
      });
    });
  }

  // ---------- stessa interfaccia del sistema di Claude ----------
  const room = {
    presence(patch){
      const n = { ...pres };
      for(const k in patch){ if(patch[k] === null) delete n[k]; else n[k] = patch[k]; }
      pres = n;
      if(role === 'hub'){ members.set(myId, pres); dirty = true; sendSnap(); }
      else { sendUp(); rebuild(); }
      return Promise.resolve();
    },
    peers(){ return snap; },
    onPeers(h){ ph.add(h); setTimeout(rebuild, 0); return () => ph.delete(h); },
    onConnection(h){ ch.add(h); setTimeout(() => h(connected), 0); return () => ch.delete(h); },
    connected(){ return connected; },
    sgHost, sgJoin, sgLeave: reset, sgProbe,
    sgStatus(){ return { sig: sigOk || role === 'hub', err: lastErr, hub: found || role === 'hub', closed }; },
    // solo per le prove automatiche
    sgDebug(){ return { role, code, myId, found, sigOk, lastErr, lastSnapAgo: lastSnap ? Date.now() - lastSnap : null, broker: role === 'guest' ? BROKERS.filter((u, i) => gcs[i] && gcs[i].connected) : clients.filter(e => e.c.connected).map(e => e.url), members: members.size }; },
    sgDebugDrop(ms){ dropUntil = Date.now() + ms; },   // solo per le prove: simula una perdita di segnale
    get sgCode(){ return code; }, get sgRole(){ return role; }, get sgRtt(){ return role === 'guest' ? rtt : 0; }
  };
  window.claude = { use: n => Promise.resolve(n === 'room' ? room : null) };
  addEventListener('pagehide', e => { if(!e.persisted && role === 'hub') clients.forEach(x => pub(x.c, T(code, 'i'), '', { qos: 0, retain: true })); });
  addEventListener('DOMContentLoaded', () => { const f = document.querySelector('#top h1'); if(f) f.title = 'Versione ' + VERSION; });
  rebuild();
})();
