// Sala giochi: collegamento tra telefoni per la versione con link (fuori da claude.ai).
// I telefoni NON si collegano direttamente tra loro (molte reti mobili lo bloccano):
// ognuno parla con un server ripetitore gratuito (MQTT via WebSocket sicuro), che funziona
// su qualsiasi rete, come una chat. Chi crea la stanza fa da centro (host): raccoglie i
// tasti di tutti e rimanda a tutti lo stato. Si usano due server diversi per sicurezza.
(() => {
  'use strict';
  window.SG_WEB = true;
  const VERSION = 7;
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const BROKERS = LOCAL ? (window.SG_TEST_BROKERS || ['ws://127.0.0.1:8888/mqtt', 'ws://127.0.0.1:8889/mqtt'])
    : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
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
  let dirty = false, lastB = 0, watch = null, bcast = null, info = null;
  let gc = null, gIdx = 0, gT0 = 0, found = false, lastSnap = 0, sigOk = false, lastErr = '', dropUntil = 0;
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
  const mk = (url, extra) => window.mqtt.connect(url, Object.assign({ clientId: 'sg_' + myId + '_' + rnd().slice(0, 4) }, OPT, extra || {}));

  function reset(){
    clearInterval(watch); clearInterval(bcast); clearInterval(info); watch = bcast = info = null;
    const old = clients; clients = [];
    if(role === 'hub' && code) old.forEach(e => pub(e.c, T(code, 'i'), '', { qos: 0, retain: true }));   // la stanza chiude
    old.forEach(e => { try { e.c.end(false); } catch(_) {} setTimeout(() => { try { e.c.end(true); } catch(_) {} }, 500); });
    if(gc){ try { gc.end(true); } catch(_) {} gc = null; }
    role = null; code = null; members = new Map(); heard.clear(); echo.clear(); found = false; lastSnap = 0; sigOk = false; lastErr = ''; rtt = 0; pingT = 0; closed = false;
    setConn(true); rebuild();
  }

  // ---------- chi crea la stanza (host) ----------
  function sgHost(c){
    reset();
    if(!window.mqtt) return Promise.reject('nolib');
    role = 'hub'; code = c; members = new Map(); rebuild();
    return new Promise((resolve, reject) => {
      let done = false;
      const announce = e => pub(e.c, T(c, 'i'), { ts: Date.now(), v: VERSION, id: myId }, { qos: 0, retain: true });
      BROKERS.forEach(url => {
        // se l'host sparisce all'improvviso, il server cancella da solo l'annuncio della stanza
        const e = { url, c: mk(url, { will: { topic: T(c, 'i'), payload: '', qos: 0, retain: true } }) };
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
          heard.set(id, Date.now());
          if(typeof d.pt === 'number'){ echo.set(id, d.pt); dirty = true; }
          if(d.p && typeof d.p === 'object'){ members.set(id, d.p); dirty = true; }
        });
        e.c.on('error', () => {});
      });
      info = setInterval(() => clients.forEach(announce), 15000);
      setTimeout(() => { if(!done && role === 'hub' && code === c){ done = true; reset(); reject('net'); } }, 15000);
    });
  }
  function startHub(){
    // rimanda a tutti lo stato di tutti circa 20 volte al secondo (e almeno 1 volta al secondo)
    bcast = setInterval(() => {
      const now = Date.now();
      for(const [id, t] of heard) if(now - t > 5000){ heard.delete(id); members.delete(id); dirty = true; }
      if(!dirty && now - lastB < 1000) return;
      const changed = dirty; dirty = false; lastB = now;
      members.set(myId, pres);
      const msg = JSON.stringify({ m: Object.fromEntries(members), e: Object.fromEntries(echo) }); echo.clear();
      clients.forEach(e => pub(e.c, T(code, 's'), msg));
      if(changed) rebuild();
    }, 50);
  }

  // ---------- chi entra con il codice ----------
  function sgJoin(c){
    reset();
    if(!window.mqtt) return;
    role = 'guest'; code = c; members = new Map(); rebuild();
    gIdx = 0; tryBroker();
    watch = setInterval(() => {
      if(role !== 'guest') return;
      const now = Date.now();
      pingT = Date.now(); if(role === 'guest' && gc) pub(gc, T(code, 'u/' + myId), { p: pres, pt: pingT });   // battito + misura del ritardo
      if(lastSnap && now - lastSnap > 4000){ members = new Map(); rebuild(); setConn(false); }
      // stanza non trovata su questo server dopo qualche secondo: si prova l'altro server
      if(!found && now - gT0 > 6000){ gIdx++; tryBroker(); }
      // il server in uso non porta più notizie dall'host da 7 secondi: si passa all'altro server
      else if(found && !closed && lastSnap && now - lastSnap > 6000 && now - gT0 > 6000){ gIdx++; tryBroker(); }
    }, 1000);
  }
  function tryBroker(){
    if(gc){ try { gc.end(true); } catch(_) {} }
    const url = BROKERS[gIdx % BROKERS.length], c = code;
    gT0 = Date.now(); found = false; closed = false;
    const cl = mk(url); gc = cl;
    cl.on('connect', () => { if(gc !== cl) return; sigOk = true; if(!found) lastErr = 'peer-unavailable'; cl.subscribe([T(c, 'i'), T(c, 's')]); sendUp(); });
    cl.on('message', (topic, buf) => {
      if(gc !== cl || Date.now() < dropUntil) return;
      // annuncio della stanza: vuoto = l'host ha chiuso la stanza (o è sparito e il server l'ha cancellata)
      if(topic === T(c, 'i')){ const d = parse(buf); if(d && d.ts){ found = true; lastErr = ''; closed = false; } else if(found){ closed = true; members = new Map(); rebuild(); } return; }
      const d = parse(buf); if(!d || typeof d.m !== 'object') return;
      found = true; lastErr = ''; lastSnap = Date.now();
      if(d.e && d.e[myId] === pingT && pingT){ const r = Date.now() - pingT; rtt = rtt ? rtt*.7 + r*.3 : r; pingT = 0; }
      members = new Map(Object.entries(d.m)); rebuild(); setConn(true);
    });
    cl.on('error', () => { if(!sigOk) lastErr = 'server'; });
    cl.on('offline', () => { if(gc === cl && !sigOk) lastErr = 'server'; });
  }
  function sendUp(){ if(role === 'guest' && gc) pub(gc, T(code, 'u/' + myId), { p: pres }); }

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
      if(role === 'hub'){ members.set(myId, pres); dirty = true; }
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
    sgDebug(){ return { role, code, myId, found, sigOk, lastErr, lastSnapAgo: lastSnap ? Date.now() - lastSnap : null, broker: role === 'guest' ? BROKERS[gIdx % BROKERS.length] : clients.filter(e => e.c.connected).map(e => e.url), members: members.size }; },
    sgDebugDrop(ms){ dropUntil = Date.now() + ms; },   // solo per le prove: simula una perdita di segnale
    get sgCode(){ return code; }, get sgRole(){ return role; }, get sgRtt(){ return role === 'guest' ? rtt : 0; }
  };
  window.claude = { use: n => Promise.resolve(n === 'room' ? room : null) };
  addEventListener('pagehide', e => { if(!e.persisted && role === 'hub') clients.forEach(x => pub(x.c, T(code, 'i'), '', { qos: 0, retain: true })); });
  addEventListener('DOMContentLoaded', () => { const f = document.querySelector('footer .wrap span'); if(f) f.textContent += ` · versione ${VERSION}`; });
  rebuild();
})();
