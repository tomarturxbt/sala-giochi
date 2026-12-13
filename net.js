// Sala giochi: collegamento tra telefoni per la versione con link (fuori da claude.ai).
// Imita il sistema "room" di Claude: chi crea la stanza fa da centro (hub) e rimbalza
// a tutti lo stato di tutti. Il collegamento è diretto tra telefoni (WebRTC via PeerJS).
(() => {
  'use strict';
  window.SG_WEB = true;
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const OPTS = LOCAL ? { host: '127.0.0.1', port: 9000, path: '/', secure: false, config: { iceServers: [] } } : { debug: 0 };
  const PREFIX = 'salagiochi-';
  const rnd = () => Math.random().toString(36).slice(2, 10);

  let peer = null, role = null, code = null, myId = 'local-' + rnd();
  let pres = {};                        // la mia presenza
  let members = new Map();              // id -> presenza (me compreso)
  const conns = new Map();              // solo hub: id -> connessione
  const heard = new Map();              // solo hub: id -> ultimo messaggio
  let hubConn = null, lastSnap = 0, dirty = false, joinTries = 0, watch = null, bcast = null;
  let sigOk = false, lastErr = '';      // stato del collegamento al server (per i messaggi)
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
  let dropUntil = 0;   // solo per i test: simula una perdita di segnale
  const safeSend = (c, m) => { if(Date.now() < dropUntil) return; try { if(c && c.open) c.send(m); } catch(_) {} };

  function reset(){
    clearInterval(watch); clearInterval(bcast); watch = bcast = null;
    conns.forEach(c => { try { c.close(); } catch(_) {} }); conns.clear(); heard.clear();
    if(hubConn){ try { hubConn.close(); } catch(_) {} hubConn = null; }
    if(peer){ try { peer.destroy(); } catch(_) {} peer = null; }
    role = null; code = null; myId = 'local-' + rnd(); members = new Map(); joinTries = 0; sigOk = false; lastErr = ''; lastSnap = 0;
    setConn(true); rebuild();
  }

  // ---------- chi crea la stanza (hub) ----------
  function sgHost(c){
    reset();
    return new Promise((resolve, reject) => {
      if(!window.Peer) return reject('nolib');
      const p = new window.Peer(PREFIX + c, OPTS);
      let opened = false;
      p.on('open', id => { opened = true; peer = p; role = 'hub'; code = c; myId = id; members = new Map(); rebuild(); startHub(); resolve(id); });
      p.on('error', e => { if(!opened){ try { p.destroy(); } catch(_) {} reject(e && e.type === 'unavailable-id' ? 'taken' : 'net'); } });
      p.on('disconnected', () => { if(peer === p && !p.destroyed) setTimeout(() => { try { if(peer === p && !p.destroyed) p.reconnect(); } catch(_) {} }, 1000); });
      p.on('connection', conn => {
        conn.on('open', () => { conns.set(conn.peer, conn); heard.set(conn.peer, Date.now()); dirty = true; });
        conn.on('data', d => { if(!d || typeof d !== 'object') return; heard.set(conn.peer, Date.now()); if(d.t === 'p' && d.p && typeof d.p === 'object'){ members.set(conn.peer, d.p); dirty = true; } });
        conn.on('close', () => { if(conns.get(conn.peer) === conn){ conns.delete(conn.peer); } });
        conn.on('error', () => {});
      });
      setTimeout(() => { if(!opened){ try { p.destroy(); } catch(_) {} reject('net'); } }, 12000);
    });
  }
  function startHub(){
    // rimbalza lo stato di tutti circa 30 volte al secondo
    bcast = setInterval(() => {
      const now = Date.now();
      for(const [id, t] of heard) if(now - t > 4500){ heard.delete(id); members.delete(id); const c = conns.get(id); if(c){ try { c.close(); } catch(_) {} conns.delete(id); } dirty = true; }
      if(!dirty) return; dirty = false;
      members.set(myId, pres);
      const msg = { t: 's', m: Object.fromEntries(members) };
      conns.forEach(c => safeSend(c, msg));
      rebuild();
    }, 33);
  }

  // ---------- chi entra con il codice ----------
  function sgJoin(c){
    reset();
    if(!window.Peer) return;
    code = c; role = 'guest';
    const p = new window.Peer(undefined, OPTS);
    peer = p;
    p.on('open', id => { if(peer !== p) return; sigOk = true; myId = id; members = new Map(); rebuild(); connect(); });
    // 'peer-unavailable' = la stanza non risponde (chi l'ha creata ha chiuso o messo in pausa la pagina): si riprova
    p.on('error', e => { lastErr = (e && e.type) || 'error'; });
    p.on('disconnected', () => { if(peer === p && !p.destroyed) setTimeout(() => { try { if(peer === p && !p.destroyed) p.reconnect(); } catch(_) {} }, 1000); });
    watch = setInterval(() => {
      if(peer !== p) return;
      const now = Date.now();
      safeSend(hubConn, { t: 'p', p: pres });                       // battito: "ci sono ancora"
      if(lastSnap && now - lastSnap > 4000){                          // l'host non risponde
        members = new Map(); rebuild(); setConn(false);
      }
      if(!p.open && p.disconnected && !p.destroyed){ try { p.reconnect(); } catch(_) {} }
      if((!hubConn || !hubConn.open || now - lastSnap > 4000) && p.open && joinTries < 200 && now - (connect.t || 0) > 2500) connect();
    }, 1000);
  }
  function connect(){
    if(!peer || role !== 'guest' || Date.now() < dropUntil) return;
    connect.t = Date.now(); joinTries++;
    const conn = peer.connect(PREFIX + code, { reliable: true });
    conn.on('open', () => { if(hubConn && hubConn !== conn){ try { hubConn.close(); } catch(_) {} } hubConn = conn; joinTries = 0; safeSend(conn, { t: 'p', p: pres }); setConn(true); });
    conn.on('data', d => { if(Date.now() < dropUntil) return; if(!d || d.t !== 's' || typeof d.m !== 'object') return; lastSnap = Date.now(); members = new Map(Object.entries(d.m)); rebuild(); });
    conn.on('close', () => { if(hubConn === conn) hubConn = null; });
    conn.on('error', () => {});
  }

  // ---------- interfaccia uguale a quella di Claude ----------
  const room = {
    presence(patch){
      const n = { ...pres };
      for(const k in patch){ if(patch[k] === null) delete n[k]; else n[k] = patch[k]; }
      pres = n;
      if(role === 'hub'){ members.set(myId, pres); dirty = true; }
      else { if(role === 'guest') safeSend(hubConn, { t: 'p', p: pres }); rebuild(); }
      return Promise.resolve();
    },
    peers(){ return snap; },
    onPeers(h){ ph.add(h); setTimeout(rebuild, 0); return () => ph.delete(h); },
    onConnection(h){ ch.add(h); setTimeout(() => h(connected), 0); return () => ch.delete(h); },
    connected(){ return connected; },
    emit(){ return Promise.resolve(); }, on(){ return () => {}; },
    sgHost, sgJoin, sgLeave: reset,
    sgStatus(){ return { sig: sigOk || role === 'hub', err: lastErr, hub: !!(hubConn && hubConn.open) || role === 'hub' }; },
    sgDebug(){ return { role, code, myId, hubOpen: !!(hubConn && hubConn.open), lastSnapAgo: Date.now() - lastSnap, joinTries, peerOpen: !!(peer && peer.open), peerDisc: !!(peer && peer.disconnected), conns: conns.size, members: members.size }; },
    sgDebugDrop(ms){ dropUntil = Date.now() + ms; if(hubConn){ try { hubConn.close(); } catch(_) {} hubConn = null; } },
    get sgCode(){ return code; }, get sgRole(){ return role; }
  };
  window.claude = { use: n => Promise.resolve(n === 'room' ? room : null) };
  // tornando sulla pagina (dopo aver cambiato app o riacceso lo schermo) la stanza si riapre subito
  document.addEventListener('visibilitychange', () => {
    if(document.hidden || !peer || peer.destroyed) return;
    if(peer.disconnected){ try { peer.reconnect(); } catch(_) {} }
    if(role === 'guest' && (!hubConn || !hubConn.open)) setTimeout(connect, 300);
  });
  addEventListener('pagehide', e => { if(peer && !e.persisted){ try { peer.destroy(); } catch(_) {} } });
  rebuild();
})();
