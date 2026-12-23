// =====================================================================
// SALA GIOCHI – minigiochi multiplayer (lobby comune + 6 giochi)
// Come funziona: chi crea la stanza (host) calcola la partita e manda lo stato agli altri circa 20 volte al secondo.
// Per non avere scatti con la rete irregolare:
//   - ogni telefono muove da solo il PROPRIO personaggio (nessun ritardo sul tasto) e ne manda la posizione all'host;
//   - tutto il resto si mostra qualche centesimo di secondo dopo, scorrendo tra stati già ricevuti (vedi 'playout').
// Mappa del file:
//   - utilità di disegno, suoni, vibrazione, particelle
//   - i 6 giochi: ognuno ha init (partenza), step (regole, solo sull'host), rank (classifica),
//     draw (disegno su ogni telefono) e, se serve, frame/input (tempi misurati sul telefono);
//     dove ci si muove anche ent (elenco dei personaggi), local (il proprio personaggio, sul proprio telefono)
//     e mixE (posizione di un personaggio tra due stati ricevuti)
//   - RETE E LOBBY: stanza, colori, pronto, 3-2-1, rivincita, uscite e rientri
//   - schermata di gioco, pulsante, schermata finale, ripresa dopo il ricaricamento
// Per aggiungere un gioco: un nuovo oggetto come 'racers' e una voce in GM e nel catalogo di index.html.
// =====================================================================
(() => {
'use strict';
const SG = window.SG; if(!SG) return;
const LINK = window.SG_WEB ? location.origin + location.pathname : 'https://claude.ai/artifact/HPVAt6aXxABEqjkMJgHZbR';
const W = 960, H = 540, TAU = Math.PI * 2;
const COL = {
  Y:{n:'Giallo', c:'#ffd23f', d:'#b88a00'},
  B:{n:'Blu',    c:'#2f7bff', d:'#163f8f'},
  R:{n:'Rosso',  c:'#ff4a3d', d:'#a3221a'},
  G:{n:'Verde',  c:'#34c26b', d:'#1b6e3c'}
};
const ORD = { 2:['R','B'], 4:['Y','B','R','G'] };
const $ = id => document.getElementById(id);
const rnd = (a,b) => a + Math.random() * (b - a);
const clamp = (v,a,b) => v < a ? a : v > b ? b : v;
const rid = () => Math.random().toString(36).slice(2,8);
const fmt = (v, d=2) => v.toFixed(d).replace('.', ',');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- disegno: utilità ----------
function rr(x, X, Y, w, h, r){ x.beginPath(); x.moveTo(X+r,Y); x.arcTo(X+w,Y,X+w,Y+h,r); x.arcTo(X+w,Y+h,X,Y+h,r); x.arcTo(X,Y+h,X,Y,r); x.arcTo(X,Y,X+w,Y,r); x.closePath(); }
function txt(x, s, X, Y, size, color, align='center', font='Bungee'){ x.font = `${size}px ${font}, Impact, sans-serif`; x.textAlign = align; x.textBaseline = 'middle'; x.fillStyle = color; x.fillText(s, X, Y); }
function outlined(x, s, X, Y, size, color, align='center'){ x.font = `${size}px Bungee, Impact, sans-serif`; x.textAlign = align; x.textBaseline = 'middle'; x.lineWidth = Math.max(3, size/6); x.strokeStyle = '#1b1b2f'; x.lineJoin='round'; x.strokeText(s, X, Y); x.fillStyle = color; x.fillText(s, X, Y); }
function tu(x, X, Y){ x.save(); x.fillStyle = '#fff'; rr(x, X-26, Y-14, 52, 28, 14); x.fill(); x.strokeStyle='#1b1b2f'; x.lineWidth=3; x.stroke(); txt(x, 'TU', X, Y+1, 17, '#1b1b2f'); x.restore(); }
const CHIPS = new Map();
function chip(x, X, Y, w, c, label, value, mine){
  x.save(); x.fillStyle = 'rgba(27,27,47,.85)'; rr(x, X, Y, w, 40, 20); x.fill();
  if(mine){ x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke(); }
  x.fillStyle = COL[c].c; x.beginPath(); x.arc(X+20, Y+20, 11, 0, TAU); x.fill();
  x.font = '600 19px Rubik, sans-serif'; x.textAlign='left'; x.textBaseline='middle'; x.fillStyle='#fff';
  const vw = value ? 70 : 10, key = label + '|' + (w - vw); let s = CHIPS.get(key);
  if(s === undefined){ s = label; while(x.measureText(s).width > w - 42 - vw && s.length > 2) s = s.slice(0,-1); if(s !== label) s += '…'; CHIPS.set(key, s); }
  x.fillText(s, X+38, Y+21);
  if(value) txt(x, value, X+w-12, Y+21, 19, COL[c].c, 'right'); x.restore();
}
// posizioni in classifica: chi ha lo stesso risultato ha la stessa posizione (1, 1, 1, 4)
function places(list, val, txtf){ let prev = null, p = 0; return list.map((it, i) => { const v = val(it); if(i === 0 || v !== prev) p = i + 1; prev = v; return { c: it.c || it, p, v: txtf(it) }; }); }
// eventi (suoni ed effetti): l'host li mette nello stato, ogni telefono li riproduce una volta
function ev(g, t, X, Y, c){ g.fq = (g.fq || 0) + 1; (g.fx || (g.fx = [])).push([g.fq, t, Math.round(X), Math.round(Y), c || '']); if(g.fx.length > 10) g.fx.shift(); }

// ---------- suoni sintetizzati (nessun file da scaricare) ----------
let AC = null, muted = false; try { muted = localStorage.getItem('sg-mute') === '1'; } catch(_) {}
function unlock(){ try { if(!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if(AC.state === 'suspended') AC.resume().catch(() => {}); } catch(_) {} }
function tone(f, d=.12, type='square', v=.12, f2){ if(!AC || muted) return; try { const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if(f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .03); } catch(_) {} }
function noise(d=.3, v=.25, lp=600){ if(!AC || muted) return; try { const t = AC.currentTime, n = AC.sampleRate*d | 0, b = AC.createBuffer(1, n, AC.sampleRate), a = b.getChannelData(0); for(let i = 0; i < n; i++) a[i] = (Math.random()*2 - 1)*(1 - i/n); const s = AC.createBufferSource(); s.buffer = b; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; const g = AC.createGain(); g.gain.value = v; s.connect(f).connect(g).connect(AC.destination); s.start(t); } catch(_) {} }
const later = (ms, fn) => setTimeout(fn, ms);
const SFX = {
  tick:   () => tone(660, .12, 'square', .1),
  go:     () => tone(990, .35, 'square', .12),
  hit:    () => tone(520, .07, 'square', .1, 820),
  wall:   () => tone(320, .05, 'triangle', .08),
  score:  () => { tone(523, .12, 'triangle', .14); later(110, () => tone(784, .2, 'triangle', .14)); },
  lap:    () => { tone(660, .1, 'triangle', .14); later(90, () => tone(990, .16, 'triangle', .14)); },
  grab:   () => tone(880, .09, 'triangle', .14, 1400),
  miss:   () => tone(190, .07, 'square', .07),
  boom:   () => noise(.5, .45, 500),
  splash: () => noise(.4, .28, 1800),
  target: () => tone(700, .12, 'triangle', .14, 1100),
  light:  () => tone(440, .2, 'square', .08),
  out:    () => tone(1100, .18, 'sine', .1),
  stop:   () => tone(620, .08, 'square', .1),
  jump:   () => tone(170, .35, 'sawtooth', .08, 80),
  dive:   () => tone(950, .3, 'sine', .1, 320),
  win:    () => [523, 659, 784, 1047].forEach((f,i) => later(i*120, () => tone(f, .24, 'triangle', .14))),
  lose:   () => [392, 330, 262].forEach((f,i) => later(i*150, () => tone(f, .22, 'triangle', .1)))
};
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch(_) {} };
window.SG_FX = { SFX, buzz, unlock, isMuted: () => muted };   // usati anche dal Memory

// ---------- particelle e scossa (solo locali, non viaggiano in rete) ----------
let PT = [], shake = 0;
function burst(X, Y, col, n=14, sp=220, life=.6, size=5, grav=1){
  for(let i = 0; i < n; i++){ const a = Math.random()*TAU, s = rnd(.3, 1)*sp; PT.push({ x:X, y:Y, vx:Math.cos(a)*s, vy:Math.sin(a)*s, l:life*rnd(.6,1), m:life, c:col, s:size*rnd(.6,1.3), g:grav }); }
  if(PT.length > 500) PT.splice(0, PT.length - 500);
}
function drawPT(x, dt){
  for(const p of PT){ p.l -= dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 420*dt*p.g; p.vx *= .985; }
  PT = PT.filter(p => p.l > 0);
  for(const p of PT){ x.globalAlpha = Math.max(0, Math.min(1, p.l/p.m*1.5)); x.fillStyle = p.c; x.fillRect(p.x - p.s/2, p.y - p.s/2, p.s, p.s); }
  x.globalAlpha = 1;
}
function confetti(){ const cs = ['#ffd23f','#ff4a3d','#2f7bff','#34c26b','#ff9fb8','#fff']; for(let i = 0; i < 6; i++) later(i*120, () => { for(const c of cs) burst(rnd(100, W-100), rnd(40, 200), c, 8, 300, 1.8, 8, .8); }); }

// ---------- movimento fluido ----------
// Gli stati arrivano dalla rete a intervalli irregolari. 'playout' li mette in fila con l'ora di chi li ha mandati e
// li fa scorrere con un orologio regolare, un po' in ritardo: il ritardo si adatta da solo alla rete e l'orologio
// accelera o rallenta poco alla volta, quindi non ci sono mai salti. Se i dati mancano si prosegue per un istante e poi ci si ferma, senza saltare.
// oltre = per quanti ms si può proseguire a intuito quando i dati mancano
function playout(oltre = 120){
  let q = [], d = [], pt = null, last = 0, lo = 0, hi = 0, gap = 45, t0 = 0;
  const P = {
    at: 0,                                   // quando è arrivato l'ultimo stato
    push(ts, s, now){
      if(q.length && ts === q[q.length-1].ts) return;             // stesso stato già ricevuto
      const off = now - ts;
      if(d.length && Math.abs(off - d[d.length-1][1]) > 1500){ q = []; d = []; pt = null; }   // orologio nuovo (pagina ricaricata, telefono in standby)
      if(q.length && ts <= q[q.length-1].ts) return;
      if(!d.length) t0 = now;
      q.push({ ts, s }); d.push([now, off]); P.at = now;
      while(now - d[0][0] > 8000) d.shift();
      while(q.length > 2 && q[1].ts < ts - 1500) q.shift();
      lo = Infinity; hi = -Infinity; for(const e of d){ if(e[1] < lo) lo = e[1]; if(e[1] > hi) hi = e[1]; }
      if(q.length > 1) gap += (clamp(ts - q[q.length-2].ts, 15, 120) - gap)*.1;
    },
    adv(now){
      if(!q.length) return null;
      const nw = q[q.length-1].ts, spread = Math.max(Math.min(hi - lo, 400), now - t0 < 3000 ? 70 : 0), target = now - lo - spread - gap - 15, dt = Math.min(250, now - last); last = now;
      if(pt === null || (target - pt > 700 && nw - pt > 500)) pt = Math.min(target, nw);
      else { const e = target - pt; pt += dt*(1 + clamp(e/600, -.15, .15)); }
      pt = Math.min(pt, nw + oltre);
      return P.look(pt);
    },
    // i due stati attorno all'istante T: a (prima), b (dopo, o null), f (quanto si è vicini a b), age (secondi dopo a)
    look(T){
      let i = q.length - 1; while(i > 0 && q[i].ts > T) i--;
      const a = q[i], b = q[i+1] || null;
      return { a: a.s, b: b && b.s, f: b ? clamp((T - a.ts)/(b.ts - a.ts), 0, 1) : 0, age: Math.max(0, T - a.ts)/1000, late: !b && T > a.ts };
    },
    get pt(){ return pt; }, get newest(){ return q[q.length-1]; }, get lo(){ return lo; }
  };
  return P;
}
const mix = (a, b, f, max=150) => Math.abs(b - a) > max ? (f < .5 ? a : b) : a + (b - a)*f;
const mixA = (a, b, f) => { let d = (b - a) % TAU; if(d > Math.PI) d -= TAU; if(d < -Math.PI) d += TAU; return a + d*f; };

// smorzamento: serve solo quando i dati sono mancati e si è dovuto indovinare (smk < 1), altrimenti non fa niente
const SM = new Map();
let isHostView = false, smk = 1;
function sm(k, v){ if(isHostView) return v; const o = SM.get(k), n = o === undefined || smk >= 1 || Math.abs(o - v) > 150 ? v : o + (v - o)*smk; SM.set(k, n); return n; }
function sma(k, v){ if(isHostView) return v; const o = SM.get(k), n = o === undefined || smk >= 1 ? v : mixA(o, v, smk); SM.set(k, n); return n; }

// ---------- prestazioni ----------
// Gli sfondi fissi (pista, spazio, cielo, semaforo…) si disegnano UNA volta in un'immagine alla risoluzione
// esatta dello schermo e poi si copiano: molto più leggero che ridisegnarli 60 volte al secondo.
let PR = 1;                                  // pixel reali per unità di gioco (si aggiorna quando cambia lo schermo)
const LAYERS = new Map(); let layerPR = 0;
function layer(key, paint){
  if(layerPR !== PR){ LAYERS.clear(); layerPR = PR; }
  let c = LAYERS.get(key);
  if(!c){ c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W*PR)); c.height = Math.max(1, Math.round(H*PR)); const b = c.getContext('2d'); b.scale(PR, PR); paint(b); LAYERS.set(key, c); }
  return c;
}
// disegno già pronto di un oggetto che si ripete (es. i bersagli): si prepara una volta e poi si copia
function sprite(x, key, X, Y, w, h, paint){
  if(layerPR !== PR){ LAYERS.clear(); layerPR = PR; }
  let c = LAYERS.get('s:' + key);
  if(!c){ c = document.createElement('canvas'); c.width = Math.ceil(w*PR); c.height = Math.ceil(h*PR); const b = c.getContext('2d'); b.scale(PR, PR); b.translate(w/2, h/2); paint(b); LAYERS.set('s:' + key, c); }
  x.drawImage(c, X - w/2, Y - h/2, w, h);
}
// bagliore già pronto (al posto di shadowBlur, che sui telefoni rallenta moltissimo)
const GLOWS = new Map();
function glow(x, X, Y, r, color){
  const k = color + r; let c = GLOWS.get(k);
  if(!c){ c = document.createElement('canvas'); c.width = c.height = r*4; const b = c.getContext('2d'), gr = b.createRadialGradient(r*2, r*2, 0, r*2, r*2, r*2);
    gr.addColorStop(0, color); gr.addColorStop(.45, color + '88'); gr.addColorStop(1, color + '00'); b.fillStyle = gr; b.fillRect(0, 0, r*4, r*4); GLOWS.set(k, c); }
  x.drawImage(c, X - r*2, Y - r*2);
}

// =====================================================================
// 1. MICRO SPEED RACERS
// =====================================================================
const TRN = 240, HW = 50, LAPS = 3, RACE_MAX = 180;
const TP = (() => {
  const dense = [];
  for(let i = 0; i < 4000; i++){ const t = i/4000*TAU, c = Math.cos(t), s = Math.sin(t);
    dense.push([480 + 370*Math.sign(c)*Math.abs(c)**.6, 275 + 190*Math.sign(s)*Math.abs(s)**.6]); }
  let L = 0; const acc = [0];
  for(let i = 1; i <= dense.length; i++){ const a = dense[i-1], b = dense[i % dense.length]; L += Math.hypot(b[0]-a[0], b[1]-a[1]); acc.push(L); }
  const out = []; let j = 0;
  for(let k = 0; k < TRN; k++){ const d = k/TRN*L; while(acc[j+1] < d) j++; out.push(dense[j]); }
  return out;
})();
function nearest(x, y, i0){ let bi = i0, bd = 1e12;
  for(let k = -16; k <= 16; k++){ const i = (i0 + k + TRN) % TRN, dx = TP[i][0]-x, dy = TP[i][1]-y, d = dx*dx + dy*dy; if(d < bd){ bd = d; bi = i; } }
  return [bi, Math.sqrt(bd)]; }
function nearestAll(x, y){ let bi = 0, bd = 1e12; for(let i = 0; i < TRN; i++){ const dx = TP[i][0]-x, dy = TP[i][1]-y, d = dx*dx + dy*dy; if(d < bd){ bd = d; bi = i; } } return [bi, Math.sqrt(bd)]; }
// decorazioni fisse: alberi e pile di gomme lontano dalla pista
const DECO = (() => { const out = []; let s = 7; const r = () => (s = (s*16807) % 2147483647) / 2147483647;
  for(let n = 0; n < 400 && out.length < 34; n++){ const X = 20 + r()*(W-40), Y = 20 + r()*(H-40);
    if(nearestAll(X, Y)[1] < HW + 34) continue; if(X > 280 && X < 680 && Y > 150 && Y < 400) continue;
    if(out.some(o => Math.hypot(o[0]-X, o[1]-Y) < 46)) continue; out.push([X, Y, r() < .7 ? 0 : 1, 14 + r()*10]); }
  return out; })();
function tang(i){ const a = TP[(i+TRN-1)%TRN], b = TP[(i+1)%TRN]; return Math.atan2(b[1]-a[1], b[0]-a[0]); }

const racers = {
  title:'Micro Speed Racers', btn:'STERZA',
  help:'La macchina accelera da sola. Tieni premuto per sterzare, rilascia per andare dritto.',
  init(pl){
    const slots = [[0,-17],[0,17],[-36,-17],[-36,17]];
    return { t:0, fin:[], endT:0, k: pl.map((c,n) => {
      const i0 = TRN - 4 + Math.round(slots[n][0]/ (2*Math.PI*290/TRN));
      const idx = (i0 + TRN) % TRN, a = tang(idx), nx = -Math.sin(a), ny = Math.cos(a);
      const base = TP[idx];
      return { c, x: base[0] + nx*slots[n][1] + Math.cos(a)*slots[n][0]*.3, y: base[1] + ny*slots[n][1] + Math.sin(a)*slots[n][0]*.3, a, v:0, i:idx, p: idx - TRN, off:0, done:0 };
    }) };
  },
  ent: 'k',
  // una macchina: la muove il telefono di chi la guida (E = dove vanno suoni ed effetti)
  car(k, dt, b, on, E){
    if(!k.done) k.rt = (k.rt || 0) + dt;
    if(b && !k.done) k.a = (k.a + 3.1*dt) % TAU;
    k.st = b && !k.done ? 1 : 0;
    let [ni, d] = nearest(k.x, k.y, k.i);
    if(d > HW + 30) [ni, d] = nearestAll(k.x, k.y);
    let dd = ni - k.i; if(dd > TRN/2) dd -= TRN; if(dd < -TRN/2) dd += TRN;
    // si conta solo l'avanzamento vero lungo la pista: tagliare il prato non regala giri
    const lapBefore = Math.floor(k.p/TRN);
    if(Math.abs(dd) <= 4) k.p += dd;
    k.i = ni; k.off = d > HW ? 1 : 0;
    const lapNow = Math.floor(k.p/TRN);
    if(!k.done && lapNow > lapBefore && lapNow >= 1 && lapNow < LAPS) E.ev('lap', k.x, k.y);
    const vmax = (k.done || !on) ? 0 : k.off ? 105 : 250;
    k.v += clamp(vmax - k.v, -520*dt, 240*dt);
    k.x = clamp(k.x + Math.cos(k.a)*k.v*dt, 14, W-14);
    k.y = clamp(k.y + Math.sin(k.a)*k.v*dt, 14, H-14);
    if(!k.done && k.p >= LAPS*TRN){ k.done = 1; k.ft = k.rt; E.ev('finish', k.x, k.y); }
    if((k.x <= 14 || k.x >= W-14 || k.y <= 14 || k.y >= H-14) && k.v > 120){ k.v *= .5; E.ev('wall', k.x, k.y); }
  },
  // urto: ogni telefono sposta solo la macchina che sta guidando, di metà
  bump(A, B){ const dx = B.x-A.x, dy = B.y-A.y, d = Math.hypot(dx,dy); if(d > 0 && d < 24){ const p = (24-d)/2; A.x -= dx/d*p; A.y -= dy/d*p; } },
  local(g, k, dt, inp, E){ this.car(k, dt, inp.b, 1, E); for(const q of g.k) if(q.c !== k.c) this.bump(k, q); },
  mixE(k, b, f, age){
    if(b) return { ...k, x: mix(k.x, b.x, f), y: mix(k.y, b.y, f), a: mixA(k.a, b.a, f) };
    const a = k.a + (k.st ? 3.1*age : 0); return { ...k, a, x: k.x + Math.cos(a)*k.v*age, y: k.y + Math.sin(a)*k.v*age };
  },
  step(g, dt, I){
    g.t += dt;
    for(const k of g.k){
      const inp = I[k.c];
      if(inp.la){ if(inp.o) take(g, k, inp); } else this.car(k, dt, inp.b, inp.on, hostE(g, k.c));
      if(k.done && !g.fin.includes(k.c)) g.fin.push(k.c);
    }
    // conta il tempo di gara misurato da chi guida: il ritardo di rete non toglie la vittoria a nessuno
    const ft = c => g.k.find(k => k.c === c).ft || 0; g.fin.sort((a,b) => ft(a) - ft(b));
    g.pos = [...g.k].sort((a,b) => { const ia = g.fin.indexOf(a.c), ib = g.fin.indexOf(b.c);
      if(ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); return b.p - a.p; }).map(k => k.c);
    for(const A of g.k) if(!I[A.c].la) for(const B of g.k) if(A !== B) this.bump(A, B);
    if(g.fin.length && !g.endT) g.endT = g.t + 2;
    if(!g.endT && g.t >= RACE_MAX) g.endT = g.t;
    return g.endT && g.t >= g.endT;
  },
  rank(g){
    const s = [...g.k].sort((a,b) => { const ia = g.fin.indexOf(a.c), ib = g.fin.indexOf(b.c);
      if(ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); return b.p - a.p; });
    return places(s, k => k.done ? 'f' + g.fin.indexOf(k.c) : Math.floor(k.p), k => k.done ? 'Arrivato' : `Giro ${Math.min(LAPS, Math.max(1, Math.floor(k.p/TRN)+1))}/${LAPS}`);
  },
  draw(x, g, C){
    x.drawImage(layer('racers', b => this.paintBg(b)), 0, 0, W, H);
    this.drawLive(x, g, C);
  },
  paintBg(x){
    x.fillStyle = '#4caf50'; x.fillRect(0,0,W,H);
    x.fillStyle = '#45a349'; for(let i = 0; i < W; i += 80) x.fillRect(i, 0, 40, H);
    for(const [X, Y, t, r] of DECO){
      if(t === 0){ x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.arc(X+4, Y+5, r, 0, TAU); x.fill(); x.fillStyle = '#2e7d32'; x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fill(); x.fillStyle = '#43a047'; x.beginPath(); x.arc(X-r*.3, Y-r*.3, r*.55, 0, TAU); x.fill(); }
      else { for(let q = 0; q < 3; q++){ x.fillStyle = '#1b1b2f'; x.beginPath(); x.arc(X + (q-1)*13, Y, 8, 0, TAU); x.fill(); x.fillStyle = q === 1 ? '#e63b2e' : '#fff'; x.beginPath(); x.arc(X + (q-1)*13, Y, 3.5, 0, TAU); x.fill(); } }
    }
    x.lineJoin = 'round'; x.lineCap = 'round';
    const path = () => { x.beginPath(); TP.forEach((p,i) => i ? x.lineTo(p[0],p[1]) : x.moveTo(p[0],p[1])); x.closePath(); };
    path(); x.lineWidth = 2*HW + 16; x.strokeStyle = '#fff'; x.setLineDash([]); x.stroke();
    path(); x.strokeStyle = '#e63b2e'; x.setLineDash([22,22]); x.stroke();
    path(); x.lineWidth = 2*HW; x.strokeStyle = '#5a5a66'; x.setLineDash([]); x.stroke();
    path(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.55)'; x.setLineDash([18,18]); x.stroke(); x.setLineDash([]);
    // traguardo a scacchi
    const a = tang(0), p0 = TP[0]; x.save(); x.translate(p0[0], p0[1]); x.rotate(a);
    for(let r = 0; r < 2; r++) for(let q = -5; q < 5; q++){ x.fillStyle = (r+q) % 2 ? '#fff' : '#1b1b2f'; x.fillRect(r*10 - 10, q*HW/5, 10, HW/5); }
    x.restore();
  },
  drawLive(x, g, C){
    // pannello giri al centro
    const n = g.k.length; x.fillStyle = 'rgba(27,27,47,.35)'; rr(x, 300, 175 - (n-2)*20, 360, 60 + n*46, 20); x.fill();
    const left = Math.max(0, RACE_MAX - g.t), tl = left < 60 ? ` · ${Math.ceil(left)} s` : '';
    txt(x, `${LAPS} GIRI${tl}`, 480, 202 - (n-2)*20, 26, left < 60 ? '#ffd23f' : '#fff');
    const order = g.pos || g.k.map(k => k.c);
    order.forEach((c,i) => { const k = g.k.find(q => q.c === c); chip(x, 315, 226 - (n-2)*20 + i*46, 330, c, `${i+1}° ${C.nm(c)}`, k.done ? 'FINE' : `${Math.min(LAPS, Math.max(1, Math.floor(k.p/TRN)+1))}/${LAPS}`, c === C.me); });
    // macchinine
    for(const k of g.k){
      const A = k.lo ? k.a : sma('ra'+k.c, k.a), X = k.lo ? k.x : sm('rx'+k.c, k.x), Y = k.lo ? k.y : sm('ry'+k.c, k.y);
      if(k.off && k.v > 60 && Math.random() < .5) PT.push({ x:X - Math.cos(A)*16, y:Y - Math.sin(A)*16, vx:rnd(-30,30), vy:rnd(-30,30), l:.5, m:.5, c:'#8d6e3f', s:7, g:0 });
      x.save(); x.translate(X, Y); x.rotate(A);
      x.fillStyle = 'rgba(0,0,0,.25)'; rr(x, -15, -7, 34, 20, 7); x.fill();
      x.fillStyle = COL[k.c].c; rr(x, -18, -10, 36, 20, 7); x.fill(); x.lineWidth = 2.5; x.strokeStyle = COL[k.c].d; x.stroke();
      x.fillStyle = '#1b1b2f'; rr(x, 3, -7, 8, 14, 3); x.fill();
      x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(-15, -2.5, 14, 5);
      x.fillStyle = '#1b1b2f'; x.fillRect(-13, -13, 8, 4); x.fillRect(-13, 9, 8, 4); x.fillRect(8, -13, 8, 4); x.fillRect(8, 9, 8, 4);
      x.restore();
      if(k.c === C.me){ x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.arc(X, Y, 27, 0, TAU); x.stroke(); tu(x, X, Y - 40); }
    }
    // mezzo secondo di attesa: un arrivo quasi contemporaneo può ancora essere in viaggio sulla rete
    if(g.fin.length && g.t > g.endT - 1.5) outlined(x, `${C.nm(g.fin[0]).toUpperCase()} VINCE!`, 480, 120, 40, COL[g.fin[0]].c);
    else if(g.endT && !g.fin.length) outlined(x, 'TEMPO SCADUTO!', 480, 120, 40, '#ffd23f');
  }
};

// =====================================================================
// 2. SPACE PONG
// =====================================================================
const PH = 96, PW = 26, BR = 11, GOAL = 5;
// pallina dopo t secondi, rimbalzi sui bordi alto e basso compresi (stesso calcolo su tutti i telefoni)
function fly(b, t){
  const y0 = BR + 4, y1 = H - BR - 4; let y = b.y + b.vy*t, vy = b.vy;
  for(let n = 0; n < 8 && (y < y0 || y > y1); n++){ y = y < y0 ? 2*y0 - y : 2*y1 - y; vy = -vy; }
  return { x: b.x + b.vx*t, y: clamp(y, y0, y1), vx: b.vx, vy };
}
let BH = [];   // solo host: ultimi istanti della pallina
const faceX = p => p.x + (p.s === 'L' ? 1 : -1)*(PW/2 + BR);
const toward = (p, b) => p.s === 'L' ? b.vx < 0 : b.vx > 0;
const past = (p, x) => p.s === 'L' ? faceX(p) - x : x - faceX(p);      // di quanto x ha superato l'UFO
function bounce(p, b, py){ const sp = Math.min(760, Math.hypot(b.vx, b.vy) * 1.06), ang = clamp((b.y - py)/(PH/2), -1, 1) * .9; return { x: faceX(p), y: b.y, vx: (p.s === 'L' ? 1 : -1)*sp*Math.cos(ang), vy: sp*Math.sin(ang) }; }
const STARS = Array.from({length:90}, (_,i) => [(i*137.5) % W, (i*71.3 + (i*i)%97) % H, 1 + (i%3)*.6]);
const pong = {
  title:'Space Pong', btn:'SALI',
  help:'Tieni premuto: l\'UFO sale. Rilascia: scende. Respingi la pallina!',
  init(pl){
    let left = pl.filter(c => c === 'Y' || c === 'R'), right = pl.filter(c => c === 'B' || c === 'G');
    // rivincita con meno giocatori: se una squadra resta vuota o troppo piccola, si riequilibra
    if(Math.abs(left.length - right.length) > 1 || !left.length || !right.length){ left = pl.filter((_,i) => i % 2 === 0); right = pl.filter((_,i) => i % 2 === 1); }
    const pd = [];
    left.forEach((c,i) => pd.push({ c, s:'L', x: i ? 200 : 60, y:270 }));
    right.forEach((c,i) => pd.push({ c, s:'R', x: i ? 760 : 900, y:270 }));
    return { t:0, pd, b:{x:480,y:270,vx:0,vy:0}, sc:[0,0], sv:1.4, sd: Math.random() < .5 ? -1 : 1, endT:0, L:left, R:right };
  },
  ent: 'pd',
  ufo(p, dt, b, on){ p.vy = on ? (b ? -420 : 420) : 0; p.y = clamp(p.y + p.vy*dt, PH/2 + 6, H - PH/2 - 6); },
  local(g, p, dt, inp){ this.ufo(p, dt, inp.b, 1); },
  mixE(p, b, f, age){ return { ...p, y: b ? mix(p.y, b.y, f) : clamp(p.y + (p.vy || 0)*age, PH/2 + 6, H - PH/2 - 6) }; },
  // La pallina per chi si unisce. È prevedibile finché nessuno la tocca, quindi quando arriva verso di me la mostro
  // in anticipo (così la respingo al momento giusto) e quando si allontana torno piano all'ora degli altri.
  // Se la colpisco lo decide il mio telefono, che manda all'host punto e istante del colpo (o.hit).
  ball(v, me, o, L, P, now, dt, rtt){
    const N = P.newest, own = o && v.g.pd.find(p => p.c === me);
    const at = T => {
      const s = P.look(T), A = s.a; if(A.gid !== v.gid || !A.g) return null;
      const g = A.g, h = L.ph;
      if(h && T >= h.t){ if((g.hq || 0) >= h.q || (g.pn || 0) !== h.pn || N.ts > h.t + 1200) L.ph = null; else return { ...fly(h, (T - h.t)/1000), q: h.q, pn: h.pn }; }
      const base = { q: g.hq || 0, pn: g.pn || 0, sv: g.sv > 0 || !!g.endT };
      // ultimo colpo (o battuta) noto: anche se si è saputo dopo, la pallina è partita da quel punto e in quell'istante
      const z = N.s.gid === v.gid && N.s.g && N.s.g.lh;
      if(z && z.pn === base.pn && T >= z.t && (z.q > base.q || base.sv && !g.endT)) return { ...fly(z, (T - z.t)/1000), q: z.q, pn: z.pn };
      if(base.sv) return { ...g.b, vx: 0, vy: 0, ...base };
      return { ...fly(g.b, Math.min(s.age, .5)), ...base };
    };
    if(L.bt == null) L.bt = P.pt;
    const pre = L.bl, bt0 = L.bt;
    if(!pre || pre.sv) L.bt = P.pt;
    else {
      const mine = own && toward(own, pre), left = v.g.pd.filter(p => toward(p, pre)).map(p => -past(p, pre.x)).filter(d => d > 0);
      const target = mine ? now - P.lo + Math.min(rtt || 80, 500) + 30 : P.pt - (v.g.pd.some(p => p.la && p.c !== me && toward(p, pre)) ? 60 : 0);
      const rem = Math.max(120, (left.length ? Math.max(...left) : 0)/Math.max(100, Math.abs(pre.vx))*1000);
      L.bt = Math.min(L.bt + dt*1000*(1 + clamp((target - L.bt)/rem, -.45, .8)), N.ts + 450);
    }
    let b = at(L.bt);
    if(b && own && pre && !b.sv && !L.ph && b.pn === pre.pn && toward(own, b) && past(own, pre.x) <= 2 && past(own, b.x) > 0 && Math.abs(b.y - o.y) <= PH/2 + BR + 4){
      const n = bounce(own, b, o.y);
      L.ph = o.hit = { q: b.q + 1, pn: b.pn, t: Math.round(L.bt), ...n }; b = { ...n, q: b.q + 1, pn: b.pn };
      onFx([0, 'hit', b.x, b.y, me], me);
    }
    if(b && !L.ph && this.waits(v.g, me, pre, b, L, dt)){ L.bt = bt0; b = pre; }
    else if(b && pre && !pre.sv && !b.sv && b.pn === pre.pn){
      // la credevo passata e invece è stata respinta: riparte dall'UFO, e il piccolo scarto si riassorbe in un decimo di secondo
      const z = N.s.g && N.s.g.lh; if(b.q > pre.q && z && z.q === b.q && !L.ph && L.bt - z.t > 60){ L.bt = z.t + 20; b = at(L.bt) || b; }
      const e = fly(pre, Math.max(0, L.bt - bt0)/1000), k = Math.exp(-dt*12);
      if(Math.hypot(e.x - b.x, e.y - b.y) > 30){ b.ox = pre.x + (pre.ox || 0) - b.x; b.oy = pre.y + (pre.oy || 0) - b.y; } else if(pre.ox){ b.ox = pre.ox*k; b.oy = pre.oy*k; }
    }
    return L.bl = b;
  },
  // La pallina sul telefono dell'host: verso un UFO mosso da un altro telefono rallenta appena (fino a 0,22 s dietro la
  // partita), così la conferma del colpo arriva prima che la si veda passare oltre; tornando verso l'host recupera.
  hostBall(g, L, dt){
    const pre = L.bl; if(!pre || g.sv > 0 || !BH.length){ L.lag = 0; return L.bl = { ...g.b, sv: 1 }; }
    const rem = Math.max(.12, Math.max(0, ...g.pd.filter(p => toward(p, pre)).map(p => -past(p, pre.x)))/Math.max(100, Math.abs(pre.vx)));
    const want = g.pd.some(p => p.la && toward(p, pre)) ? .22 : 0;
    L.lag = clamp((L.lag || 0) + dt*clamp((want - (L.lag || 0))/rem, -.6, .6), 0, .6);
    const T = clk - L.lag*1000; let i = BH.length - 1; while(i > 0 && BH[i].t > T) i--;
    const b = { ...fly(BH[i], Math.max(0, T - BH[i].t)/1000), pn: g.pn || 0 };
    if(this.waits(g, L.me, pre, b, L, dt)){ L.lag += dt; return pre; }
    return L.bl = b;
  },
  // La pallina è arrivata sull'UFO di un altro telefono e il colpo non è ancora confermato: la si fa aspettare lì
  // (al massimo 0,3 s) invece di mostrarla mentre lo attraversa e poi farla saltare indietro.
  waits(g, me, pre, b, L, dt){
    if(!pre || !b || pre.sv || b.sv || (pre.pn || 0) !== (b.pn || 0) || Math.sign(pre.vx) !== Math.sign(b.vx)) return (L.hold = 0, false);
    for(const p of g.pd) if(p.c !== me && toward(p, b) && past(p, pre.x) <= 0 && past(p, b.x) > 0 && Math.abs(b.y - p.y) <= PH/2 + BR + 14 && (L.hold || 0) < .3){ L.hold = (L.hold || 0) + dt; return true; }
    L.hold = 0; return false;
  },
  step(g, dt, I){
    g.t += dt;
    for(const p of g.pd) p.la = I[p.c].la ? 1 : 0;
    for(const p of g.pd){ const i = I[p.c]; if(!i.la) this.ufo(p, dt, i.b, i.on); else if(i.o){ p.y = i.o.y; p.vy = i.o.vy; } }
    if(g.endT) return g.t >= g.endT;
    if(g.sv > 0){ g.sv -= dt; g.b.x = 480; g.b.y = 270; BH = []; if(g.sv <= 0){ g.b.vx = g.sd*340; g.b.vy = rnd(-1,1)*200; g.lh = { t: I.clk, ...g.b, q: g.hq || 0, pn: g.pn || 0 }; } return false; }
    const hit = (p, n, h) => { g.lh = { t: I.clk, ...(h || n), q: (g.hq || 0) + 1, pn: g.pn || 0 }; g.b = n; g.ht = (g.ht || 0) + 1; g.hq = (g.hq || 0) + 1; ev(g, 'hit', n.x, n.y, p.c); };
    const px = g.b.x, vy0 = g.b.vy; g.b = fly(g.b, dt);
    if(Math.sign(vy0) !== Math.sign(g.b.vy) && vy0) ev(g, 'wall', g.b.x, g.b.y);
    for(const p of g.pd){
      const i = I[p.c], b = g.b; if(!toward(p, b)) continue;
      if(i.la){
        // colpo deciso sul telefono di chi gioca: la pallina riparte da quel punto e da quell'istante
        const h = i.raw && i.raw.hit, late = h ? (I.clk - h.t)/1000 : -1;
        if(h && h.q === (g.hq || 0) + 1 && h.pn === (g.pn || 0) && late >= 0 && late < 1){ BH = BH.filter(e => e.t < h.t); BH.push({ ...h }); hit(p, fly(h, late), h); }
      } else if(Math.abs(b.y - p.y) <= PH/2 + BR && past(p, px) <= 2 && past(p, b.x) > 0) hit(p, bounce(p, b, p.y));
    }
    const b = g.b;
    const point = side => { ev(g, 'score', side ? 40 : W-40, clamp(b.y, 40, H-40), (side ? g.R : g.L)[0]); g.sc[side]++; g.pn = (g.pn || 0) + 1; g.sv = 1.3; g.sd = side === 0 ? 1 : -1; g.b = { x:480, y:270, vx:0, vy:0 }; g.ht = 0; if(g.sc[side] >= GOAL) g.endT = g.t + 1.6; };
    BH.push({ t: I.clk, ...b }); if(BH.length > 90) BH.shift();
    // se difende un altro telefono si aspetta un attimo in più: il suo colpo può essere ancora in viaggio
    const wait = g.pd.some(p => I[p.c].la && toward(p, b)) ? Math.abs(b.vx)*.45 : 0;
    if(b.x < -30 - wait) point(1); else if(b.x > W + 30 + wait) point(0);
    return false;
  },
  rank(g){
    const w = g.sc[0] > g.sc[1] ? 0 : 1, sc = `${g.sc[w]} - ${g.sc[1-w]}`;
    return [...(w ? g.R : g.L).map(c => ({c, p:1, v:'Vince ' + sc})), ...(w ? g.L : g.R).map(c => ({c, p:2, v:'Perde'}))];
  },
  draw(x, g, C){
    x.drawImage(layer('pong', b => {
      b.fillStyle = '#0b0b2a'; b.fillRect(0,0,W,H);
      b.fillStyle = '#fff'; for(const s of STARS){ b.globalAlpha = .4 + (s[2]-1)*.4; b.fillRect(s[0], s[1], s[2], s[2]); } b.globalAlpha = 1;
      b.strokeStyle = 'rgba(255,255,255,.25)'; b.lineWidth = 4; b.setLineDash([14,14]); b.beginPath(); b.moveTo(480,0); b.lineTo(480,H); b.stroke(); b.setLineDash([]);
      b.fillStyle = 'rgba(255,74,61,.10)'; b.fillRect(0,0,8,H); b.fillStyle = 'rgba(47,123,255,.10)'; b.fillRect(W-8,0,8,H);
    }), 0, 0, W, H);
    outlined(x, String(g.sc[0]), 400, 50, 56, '#fff'); outlined(x, String(g.sc[1]), 560, 50, 56, '#fff');
    g.L.forEach((c,i) => chip(x, 30, 10 + i*46, 220, c, C.nm(c), '', c === C.me));
    g.R.forEach((c,i) => chip(x, W-250, 10 + i*46, 220, c, C.nm(c), '', c === C.me));
    txt(x, `primo a ${GOAL}`, 480, 96, 18, 'rgba(255,255,255,.6)', 'center', 'Rubik');
    for(const p of g.pd){
      const Y = p.lo ? p.y : sm('py'+p.c, p.y), X = p.x, side = p.s === 'L' ? -1 : 1;
      x.save(); x.translate(X, Y);
      x.fillStyle = 'rgba(205,238,255,.85)'; x.beginPath(); x.ellipse(side*8, 0, 10, 24, 0, 0, TAU); x.fill();
      x.fillStyle = COL[p.c].c; x.beginPath(); x.ellipse(0, 0, PW/2 + 2, PH/2, 0, 0, TAU); x.fill();
      x.lineWidth = 3; x.strokeStyle = COL[p.c].d; x.stroke();
      x.fillStyle = '#fff'; for(let k = -2; k <= 2; k++){ x.beginPath(); x.arc(-side*2, k*15, 3.2, 0, TAU); x.fill(); }
      x.restore();
      if(p.c === C.me){ x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.ellipse(X, Y, PW/2 + 10, PH/2 + 10, 0, 0, TAU); x.stroke(); tu(x, X, Y - PH/2 - 24); }
    }
    const B = C.ball || g.b, bx = B.x + (B.ox || 0), by = B.y + (B.oy || 0), tr = C.L.trail || (C.L.trail = []);
    if(tr.length && Math.abs(tr[tr.length-1][0] - bx) > 150) tr.length = 0;
    if(g.sv > 0) tr.length = 0; else { tr.push([bx, by]); if(tr.length > 10) tr.shift(); }
    tr.forEach(([X, Y], i) => { x.globalAlpha = i/tr.length*.35; x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(X, Y, BR*(.4 + i/tr.length*.6), 0, TAU); x.fill(); }); x.globalAlpha = 1;
    glow(x, bx, by, 14, '#ffd23f'); x.fillStyle = '#ffe98a'; x.beginPath(); x.arc(bx, by, BR, 0, TAU); x.fill();
    if(g.sv > 0 && !g.endT){ x.save(); x.translate(480 + g.sd*40, 270); x.scale(g.sd, 1); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.moveTo(0,-14); x.lineTo(22,0); x.lineTo(0,14); x.fill(); x.restore(); }
    if(g.ht >= 4) txt(x, `scambio ${g.ht}`, 480, H - 24, 18, 'rgba(255,255,255,.7)', 'center', 'Rubik');
    if(g.endT){ const w = g.sc[0] > g.sc[1] ? g.L : g.R; outlined(x, (w.length > 1 ? 'VINCONO ' : 'VINCE ') + w.map(C.nm).join(' E ').toUpperCase(), 480, 270, 34, COL[w[0]].c); }
  }
};

// =====================================================================
// 3. STOP THE TIMER
// =====================================================================
const ROUNDS_T = 3;
const timer = {
  title:'Stop the Timer', btn:'STOP',
  help:'Memorizza l\'obiettivo. Dopo 3 secondi il timer sparisce: premi STOP quando pensi di esserci.',
  init(pl){ const tot = {}; pl.forEach(c => tot[c] = 0); return { pl, r:0, st:'show', t:0, T: 10 + Math.floor(Math.random()*11), rid:'', res:{}, d:{}, tot }; },
  step(g, dt, I){
    g.t += dt;
    const act = g.pl.filter(c => I[c].on);
    if(g.st === 'show' && g.t > 2.6){ g.st = 'run'; g.t = 0; g.rid = rid(); g.res = {}; g.d = {}; }
    else if(g.st === 'run'){
      for(const c of g.pl){ const v = I[c].x; if(v && v.id === g.rid && g.res[c] == null && typeof v.v === 'number') g.res[c] = clamp(v.v, 0, 99); }
      if(act.every(c => g.res[c] != null) || g.t > g.T + 8){
        for(const c of g.pl){ g.d[c] = g.res[c] == null ? g.T : Math.abs(g.res[c] - g.T); g.tot[c] += g.d[c]; }
        g.st = 'res'; g.t = 0; ev(g, 'round', 290, 290);
      }
    } else if(g.st === 'res' && g.t > 4.5){
      g.r++; if(g.r >= ROUNDS_T) return true;
      g.st = 'show'; g.t = 0; g.T = 10 + Math.floor(Math.random()*11); g.res = {}; g.d = {};
    }
    return false;
  },
  rank(g){ return places([...g.pl].sort((a,b) => g.tot[a] - g.tot[b]), c => fmt(g.tot[c]), c => `scarto ${fmt(g.tot[c])} s`); },
  frame(g, L, now){ if(g.st === 'run' && L.rid !== g.rid){ L.rid = g.rid; L.t0 = now; L.stop = null; } },
  input(g, L, type, now){
    if(type !== 'press' || g.st !== 'run' || L.rid !== g.rid || L.stop != null) return;
    L.stop = (now - L.t0)/1000; SFX.stop(); buzz(25); return { id:g.rid, v: L.stop };
  },
  draw(x, g, C){
    const cx = 290, cy = 290, R = 175, L = C.L;
    x.drawImage(layer('timer', b => {
      b.fillStyle = '#ffd23f'; b.fillRect(0,0,W,H);
      b.fillStyle = 'rgba(255,255,255,.25)'; for(let i = 0; i < 12; i++){ b.beginPath(); b.arc(i*90, (i%2)*H, 70, 0, TAU); b.fill(); }
      b.fillStyle = '#1b1b2f'; rr(b, cx-26, cy-R-38, 52, 30, 6); b.fill(); b.fillRect(cx-8, cy-R-12, 16, 16);
      b.fillStyle = '#fff8ee'; b.beginPath(); b.arc(cx, cy, R, 0, TAU); b.fill(); b.lineWidth = 12; b.strokeStyle = '#1b1b2f'; b.stroke();
      for(let i = 0; i < 60; i++){ const a = i/60*TAU - Math.PI/2, l = i%5 ? 10 : 22; b.lineWidth = i%5 ? 2 : 5; b.beginPath(); b.moveTo(cx + Math.cos(a)*(R-14), cy + Math.sin(a)*(R-14)); b.lineTo(cx + Math.cos(a)*(R-14-l), cy + Math.sin(a)*(R-14-l)); b.stroke(); }
    }), 0, 0, W, H);
    let e = null, show = false;
    if(g.st === 'run' && L.rid === g.rid){ e = L.stop != null ? L.stop : (C.now - L.t0)/1000; show = L.stop != null || e < 3; }
    if(g.st === 'res'){ e = g.T; show = true; }
    if(show && e != null){ const a = (e % 60)/60*TAU - Math.PI/2; x.strokeStyle = '#e63b2e'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a)*(R-40), cy + Math.sin(a)*(R-40)); x.stroke(); }
    x.fillStyle = '#1b1b2f'; x.beginPath(); x.arc(cx, cy, 12, 0, TAU); x.fill();
    let big = '', small = '';
    if(g.st === 'show'){ small = 'OBIETTIVO'; big = `${g.T},00 s`; }
    else if(g.st === 'run'){ small = `obiettivo ${g.T} s`; big = L.stop != null ? `${fmt(L.stop)} s` : (show ? `${fmt(e)} s` : '? ? ?'); }
    else { small = 'obiettivo'; big = `${g.T},00 s`; }
    txt(x, small, cx, cy + 60, 22, '#1b1b2f', 'center', 'Rubik'); txt(x, big, cx, cy + 96, 34, '#e63b2e');
    if(g.st === 'run' && L.stop != null) txt(x, 'fermato!', cx, cy - 70, 20, '#1b1b2f', 'center', 'Rubik');
    // pannello destro
    x.fillStyle = 'rgba(27,27,47,.9)'; rr(x, 520, 60, 400, 420, 22); x.fill();
    txt(x, `ROUND ${Math.min(g.r+1, ROUNDS_T)}/${ROUNDS_T}`, 720, 100, 26, '#ffd23f');
    txt(x, g.st === 'show' ? 'Memorizza il tempo…' : g.st === 'run' ? 'Premi STOP al momento giusto' : 'Risultati del round', 720, 138, 21, '#fff', 'center', 'Rubik');
    g.pl.forEach((c,i) => {
      const Y = 180 + i*72; x.fillStyle = c === C.me ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.05)'; rr(x, 540, Y, 360, 60, 14); x.fill();
      x.fillStyle = COL[c].c; x.beginPath(); x.arc(566, Y+30, 11, 0, TAU); x.fill();
      txt(x, C.nm(c) + (c === C.me ? ' (tu)' : ''), 586, Y+19, 20, '#fff', 'left', 'Rubik');
      txt(x, `totale ${fmt(g.tot[c])} s`, 586, Y+44, 16, '#b9b9cc', 'left', 'Rubik');
      let r = '';
      if(g.st === 'run') r = g.res[c] != null ? 'fermato ✓' : '…';
      if(g.st === 'res'){ r = g.res[c] == null ? 'nessuno stop' : `${fmt(g.res[c])} s (±${fmt(g.d[c])})`; const best = Math.min(...g.pl.filter(q => g.res[q] != null).map(q => g.d[q])); if(g.res[c] != null && g.d[c] === best){ txt(x, 'MIGLIORE', 885, Y+10, 13, '#34c26b', 'right'); } }
      txt(x, r, 885, Y+30, 19, '#ffd23f', 'right', 'Rubik');
    });
  }
};

// =====================================================================
// 4. SEMAFORO
// =====================================================================
const semaforo = {
  title:'Semaforo', btn:'TIENI PREMUTO',
  help:'Tenete tutti premuto. Quando le 5 luci rosse si spengono, rilascia per primo. Se rilasci prima sei squalificato dal round.',
  init(pl){ return { pl, r:0, st:'hold', t:0, k:0, dl:0, rid:'', rt:{}, w:{}, win:null, ht:0, h:[] }; },
  step(g, dt, I){
    g.t += dt;
    const act = g.pl.filter(c => I[c].on);
    g.h = act.filter(c => I[c].b);
    if(g.rid) for(const c of g.pl){ const v = I[c].x; if(v && v.id === g.rid && g.rt[c] == null && typeof v.v === 'number'){ g.rt[c] = v.v; if(v.v < 0) ev(g, 'jump', 480, 290, c); } }
    if(g.st === 'hold'){
      g.ht = act.length && g.h.length === act.length ? g.ht + dt : 0;
      // chi non preme non blocca gli altri: dopo 8 secondi si parte con chi tiene premuto
      if(g.ht > .8 || (g.t > 8 && g.h.length >= 1)){ g.st = 'lights'; g.t = 0; g.rid = rid(); g.rt = {}; g.dl = rnd(.5, 2.8); g.k = 0; }
    } else if(g.st === 'lights'){
      const k = Math.min(5, Math.floor(g.t/.8) + 1); if(k !== g.k) ev(g, 'light', 230 + (k-1)*125, 165); g.k = k;
      if(act.every(c => g.rt[c] != null)) this.finish(g, act);
      else if(g.t >= 4 + g.dl){ g.st = 'out'; g.t = 0; g.k = 0; ev(g, 'out', 480, 165); }
    } else if(g.st === 'out'){
      if(act.every(c => g.rt[c] != null) || g.t > 2.5) this.finish(g, act);
    } else if(g.st === 'res' && g.t > 3.4){
      g.r++; const best = Math.max(0, ...Object.values(g.w));
      if(g.r >= 5 || best >= 3) return true;
      g.st = 'hold'; g.t = 0; g.ht = 0; g.rid = ''; g.rt = {}; g.win = null; g.k = 0;
    }
    return false;
  },
  finish(g, act){
    const ok = act.filter(c => g.rt[c] != null && g.rt[c] >= 0).sort((a,b) => g.rt[a] - g.rt[b]);
    g.win = ok[0] || null; if(g.win){ g.w[g.win] = (g.w[g.win] || 0) + 1; ev(g, 'score', 480, 290, g.win); }
    g.st = 'res'; g.t = 0; g.k = 0;
  },
  rank(g){ return places([...g.pl].sort((a,b) => (g.w[b]||0) - (g.w[a]||0)), c => g.w[c]||0, c => `${g.w[c]||0} round vint${(g.w[c]||0) === 1 ? 'o' : 'i'}`); },
  frame(g, L, now){ if(g.st === 'out' && L.oid !== g.rid){ L.oid = g.rid; L.tOut = now; } },
  input(g, L, type, now){
    if(type !== 'release' || !g.rid || L.sent === g.rid) return;
    if(g.st === 'lights'){ L.sent = g.rid; L.jump = g.rid; return { id:g.rid, v:-1 }; }
    if(g.st === 'out' && L.oid === g.rid){ L.sent = g.rid; L.mine = (now - L.tOut)/1000; return { id:g.rid, v: L.mine }; }
  },
  draw(x, g, C){
    x.drawImage(layer('lights', b => {
      b.fillStyle = '#2b2b3a'; b.fillRect(0,0,W,H);
      b.fillStyle = '#34344a'; b.fillRect(0, 400, W, H-400);
      b.fillStyle = '#fff'; for(let i = 0; i < 12; i++) b.fillRect(i*90 + 20, 465, 50, 8);
      b.fillStyle = '#111'; b.fillRect(470, 40, 20, 80); rr(b, 150, 90, 660, 150, 26); b.fill();
      for(let i = 0; i < 5; i++){ const X = 230 + i*125; b.fillStyle = '#000'; b.beginPath(); b.arc(X, 165, 50, 0, TAU); b.fill(); b.fillStyle = '#3a1515'; b.beginPath(); b.arc(X, 165, 40, 0, TAU); b.fill(); }
    }), 0, 0, W, H);
    for(let i = 0; i < 5; i++){
      if(!(g.st === 'lights' && g.k > i)) continue;
      const X = 230 + i*125;
      glow(x, X, 165, 30, '#ff2a1f'); x.fillStyle = '#ff2a1f'; x.beginPath(); x.arc(X, 165, 40, 0, TAU); x.fill();
    }
    let msg = '', col = '#fff';
    if(g.st === 'hold') msg = g.t > 4 && g.h.length < g.pl.length ? 'SI PARTE TRA POCO…' : 'TENETE TUTTI PREMUTO';
    else if(g.st === 'lights') msg = C.L.jump === g.rid ? 'PARTENZA ANTICIPATA!' : 'PRONTI…';
    else if(g.st === 'out'){ msg = 'VIA! RILASCIA!'; col = '#34c26b'; }
    else { msg = g.win ? `ROUND A ${C.nm(g.win).toUpperCase()}` : 'NESSUN VINCITORE'; col = g.win ? COL[g.win].c : '#fff'; }
    outlined(x, msg, 480, 290, 38, col);
    txt(x, `Round ${Math.min(g.r+1, 5)} di 5 · vince chi arriva a 3`, 480, 332, 20, '#cfcfe0', 'center', 'Rubik');
    const n = g.pl.length, w = 210, gap = 12, x0 = 480 - (n*w + (n-1)*gap)/2;
    g.pl.forEach((c,i) => {
      const X = x0 + i*(w+gap), Y = 370;
      x.fillStyle = 'rgba(27,27,47,.92)'; rr(x, X, Y, w, 140, 16); x.fill();
      if(c === C.me){ x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke(); }
      x.fillStyle = COL[c].c; x.beginPath(); x.arc(X + 22, Y + 24, 10, 0, TAU); x.fill();
      txt(x, C.nm(c) + (c === C.me ? ' (tu)' : ''), X + 40, Y + 25, 19, '#fff', 'left', 'Rubik');
      for(let k = 0; k < 3; k++){ x.fillStyle = (g.w[c]||0) > k ? '#ffd23f' : 'rgba(255,255,255,.15)'; x.beginPath(); x.arc(X + 26 + k*26, Y + 58, 9, 0, TAU); x.fill(); }
      let s = '';
      // il proprio riquadro risponde subito al dito, senza aspettare la conferma dell'host
      const mine = c === C.me && !isHostView, sent = mine && C.L.sent === g.rid && g.rid;
      if(g.st === 'hold') s = (mine ? C.b : g.h.includes(c)) ? 'premuto ✓' : 'non preme';
      else if(g.st === 'lights' || g.st === 'out') s = g.rt[c] === -1 || (sent && C.L.jump === g.rid) ? 'squalificato' : g.rt[c] != null || sent ? 'rilasciato' : 'in attesa…';
      else s = g.rt[c] == null ? '—' : g.rt[c] < 0 ? 'squalificato' : `${Math.round(g.rt[c]*1000)} ms`;
      txt(x, s, X + w/2, Y + 105, 20, g.st === 'res' && g.win === c ? '#ffd23f' : '#fff');
    });
  }
};

// =====================================================================
// 5. TUFFO DEI MAIALINI
// =====================================================================
const RAILS = [{y:250, v:120, sp:300}, {y:350, v:-165, sp:340}, {y:450, v:205, sp:380}];
RAILS.forEach(r => { r.span = Math.ceil((W + 160)/r.sp) * r.sp; r.n = r.span / r.sp; });
const TR = 34, DIVES = 5;
const railX = (g, ri, k) => { const r = RAILS[ri]; return ((g.ro[ri] + k*r.sp) % r.span + r.span) % r.span - 80; };
const crateY = (g, i) => 160 + 38*Math.sin(g.t*1.4 + i*2.1);
const CRATES = [250, 710];
const pigs = {
  title:'Tuffo dei maialini', btn:'PREMI E RILASCIA',
  help:'Il maialino vola avanti e indietro. Rilascia il pulsante per tuffarlo: più centri il bersaglio, più punti. Hai 5 tuffi.',
  init(pl){ return { t:0, endT:0, ro:[0, 150, 60], cl:1.4, cr:2.6, cb:[], pp:[],
    p: pl.map((c,i) => ({ c, x: 120 + i*220, y: 88 + (i%2)*24, d: i%2 ? -1 : 1, st:'f', vy:0, vx:0, t:0, u:0, pts:0, ri:0, tk:0, ox:0 })) }; },
  ent: 'p',
  // un maialino: lo muove il telefono di chi gioca, contro i bersagli che vede in quel momento
  pig(g, p, dt, rel, E){
    const respawn = () => { p.st = 'f'; p.y = 88 + (g.p.findIndex(q => q.c === p.c)%2)*24; p.vy = 0; p.x = clamp(p.x, 60, W-60); };
    if(p.st === 'f'){
      p.x += p.d*230*dt; if(p.x < 50){ p.x = 50; p.d = 1; } if(p.x > W-50){ p.x = W-50; p.d = -1; }
      p.id = (p.id || 0) + dt;
      // se un giocatore non tuffa per 9 secondi il maialino si tuffa da solo, così la partita finisce sempre
      if(p.u < DIVES && (rel || p.id > 9)){ p.st = 'v'; p.vy = 80; p.u++; p.id = 0; E.ev('dive', p.x, p.y); }
    } else if(p.st === 'v'){
      const py = p.y; p.vy += 1100*dt; p.y += p.vy*dt;
      if(CRATES.some((cx,i) => Math.abs(p.x - cx) < 40 && Math.abs(p.y - crateY(g,i)) < 40) || g.cb.some(b => Math.hypot(b[0]-p.x, b[1]-p.y) < 30)){
        p.st = 'h'; p.t = 0; p.vx = p.x < W/2 ? -200 : 200; p.vy = -250; E.pp(p.x, p.y, 'BOOM!'); E.ev('boom', p.x, p.y); return;
      }
      for(let ri = 0; ri < RAILS.length && p.st === 'v'; ri++){
        const ry = RAILS[ri].y; if(!(py < ry && p.y >= ry)) continue;
        for(let k = 0; k < RAILS[ri].n; k++){ const tx = railX(g, ri, k), dx = Math.abs(p.x - tx);
          if(dx < TR){ const pts = dx < 7 ? 10 : dx < 16 ? 5 : dx < 26 ? 3 : 1;
            p.pts += pts; p.st = 's'; p.t = 0; p.ri = ri; p.tk = k; p.ox = p.x - tx; p.y = ry - 22; E.pp(p.x, ry - 50, '+' + pts); E.ev(pts >= 10 ? 'score' : 'target', p.x, ry); break; } }
      }
      if(p.st === 'v' && p.y > H - 30){ p.st = 'w'; p.t = 0; E.pp(p.x, H - 60, 'SPLASH'); E.ev('splash', p.x, H - 30); }
    } else if(p.st === 's'){ p.t += dt; p.x = railX(g, p.ri, p.tk) + p.ox; if(p.t > 1) respawn(); }
    else if(p.st === 'h'){ p.t += dt; p.vy += 900*dt; p.x += p.vx*dt; p.y += p.vy*dt; if(p.t > 1.1) respawn(); }
    else if(p.st === 'w'){ p.t += dt; if(p.t > .9) respawn(); }
  },
  // il mondo (bersagli, casse, palle di cannone) 'age' secondi dopo lo stato ricevuto
  world(g, age){ return { ...g, t: g.t + age, ro: g.ro.map((o, i) => o + RAILS[i].v*age), cb: g.cb.map(b => [b[0] + b[2]*age, b[1], b[2]]) }; },
  local(g, p, dt, inp, E){ this.pig(g, p, dt, inp.release, E); },
  mixE(p, b, f, age){
    if(b) return { ...p, x: mix(p.x, b.x, f), y: mix(p.y, b.y, f, 100), t: p.st === b.st ? mix(p.t, b.t, f, .5) : p.t };
    if(p.st === 'f') return { ...p, x: clamp(p.x + p.d*230*age, 50, W-50) };
    if(p.st === 'v') return { ...p, y: p.y + p.vy*age + 550*age*age };
    if(p.st === 'h') return { ...p, x: p.x + p.vx*age, y: p.y + p.vy*age + 450*age*age, t: p.t + age };
    return p;
  },
  step(g, dt, I){
    g.t += dt;
    RAILS.forEach((r,i) => g.ro[i] += r.v*dt);
    g.cl -= dt; g.cr -= dt;
    if(g.cl <= 0){ g.cl = rnd(2, 3); g.cb.push([30, rnd(180, 220), 310]); }
    if(g.cr <= 0){ g.cr = rnd(2, 3); g.cb.push([W-30, rnd(290, 330), -310]); }
    g.cb.forEach(b => b[0] += b[2]*dt); g.cb = g.cb.filter(b => b[0] > -30 && b[0] < W+30);
    g.pp.forEach(p => { p[3] += dt; p[1] -= 40*dt; }); g.pp = g.pp.filter(p => p[3] < 1.2);
    for(const p of g.p){ const inp = I[p.c];
      if(inp.la){ if(inp.o) take(g, p, inp); } else this.pig(g, p, dt, inp.release && inp.on, hostE(g, p.c)); }
    const act = g.p.filter(p => I[p.c].on);
    if(!g.endT && act.every(p => p.u >= DIVES && p.st === 'f')) g.endT = g.t + 1;
    return g.endT && g.t >= g.endT;
  },
  rank(g){ return places([...g.p].sort((a,b) => b.pts - a.pts), p => p.pts, p => `${p.pts} punt${p.pts === 1 ? 'o' : 'i'}`); },
  draw(x, g, C){
    const { t, ro } = g;
    x.drawImage(layer('pigs', b => {
      const sky = b.createLinearGradient(0,0,0,H); sky.addColorStop(0,'#6cc4ff'); sky.addColorStop(1,'#d6f1ff'); b.fillStyle = sky; b.fillRect(0,0,W,H);
      b.fillStyle = 'rgba(255,255,255,.8)'; [[150,120],[520,95],[820,140]].forEach(([a,c]) => { b.beginPath(); b.arc(a,c,26,0,TAU); b.arc(a+30,c-8,32,0,TAU); b.arc(a+62,c,24,0,TAU); b.fill(); });
      b.fillStyle = '#2f7fb8'; b.fillRect(0, H-32, W, 32);
      RAILS.forEach(r => { b.fillStyle = '#8b5a2b'; b.fillRect(0, r.y + TR - 4, W, 10); b.fillStyle = '#6b431f'; b.fillRect(0, r.y + TR + 6, W, 3); });
      b.fillStyle = '#4a4a5a'; rr(b, -10, 180, 62, 40, 10); b.fill(); rr(b, W-52, 290, 62, 40, 10); b.fill();
      b.fillStyle = '#1b1b2f'; b.beginPath(); b.arc(14, 222, 16, 0, TAU); b.arc(W-14, 332, 16, 0, TAU); b.fill();
    }), 0, 0, W, H);
    x.fillStyle = '#4fa3db'; for(let i = 0; i < W; i += 40){ x.beginPath(); x.arc(i + (t*30)%40, H-32, 14, Math.PI, 0); x.fill(); }
    RAILS.forEach((r, ri) => {
      for(let k = 0; k < r.n; k++){ const X = railX(g, ri, k);
        sprite(x, 'target', X, r.y + TR/2, 2*TR + 6, 3*TR + 6, b => {
          b.translate(0, -TR/2);                                   // centro del bersaglio
          b.fillStyle = '#6b431f'; b.fillRect(-4, 0, 8, TR);       // palo sotto il bersaglio
          [[TR,'#e63b2e'],[26,'#fff'],[16,'#e63b2e'],[7,'#ffd23f']].forEach(([rad,cl]) => { b.fillStyle = cl; b.beginPath(); b.arc(0, 0, rad, 0, TAU); b.fill(); });
          b.strokeStyle = '#1b1b2f'; b.lineWidth = 2.5; b.beginPath(); b.arc(0, 0, TR, 0, TAU); b.stroke(); }); }
    });
    CRATES.forEach((cx,i) => { const cy = crateY({ t }, i); x.fillStyle = '#b8783a'; rr(x, cx-22, cy-22, 44, 44, 5); x.fill(); x.strokeStyle = '#6b431f'; x.lineWidth = 4; x.stroke(); x.beginPath(); x.moveTo(cx-18,cy-18); x.lineTo(cx+18,cy+18); x.moveTo(cx+18,cy-18); x.lineTo(cx-18,cy+18); x.stroke(); });
    x.fillStyle = '#1b1b2f'; g.cb.forEach(b => { x.beginPath(); x.arc(b[0], b[1], 12, 0, TAU); x.fill(); });
    const mine = g.p.find(p => p.c === C.me);
    const pigX = p => p.lo ? p.x : p.st === 's' ? railX(g, p.ri, p.tk) + p.ox : sm('px'+p.c, p.x);   // sul bersaglio resta attaccato
    if(mine && mine.st === 'f' && mine.u < DIVES){ const X = pigX(mine); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 3; x.setLineDash([6,10]); x.beginPath(); x.moveTo(X, mine.y + 26); x.lineTo(X, H - 34); x.stroke(); x.setLineDash([]); }
    for(const p of g.p){
      const X = pigX(p), Y = p.lo ? p.y : sm('py'+p.c, p.y);
      x.save(); x.translate(X, Y); x.rotate(p.st === 'v' ? Math.PI/2 : p.st === 'h' ? p.t*12 : 0); x.scale(p.d < 0 && p.st === 'f' ? -1 : 1, 1);
      x.fillStyle = '#ff9fb8'; x.strokeStyle = '#1b1b2f'; x.lineWidth = 3;
      x.beginPath(); x.ellipse(0, 0, 28, 20, 0, 0, TAU); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(8,-16); x.lineTo(16,-28); x.lineTo(20,-14); x.fill(); x.stroke();
      x.fillStyle = '#ff7a9e'; x.beginPath(); x.ellipse(27, 3, 9, 8, 0, 0, TAU); x.fill(); x.stroke();
      x.fillStyle = '#1b1b2f'; x.beginPath(); x.arc(14, -6, 3, 0, TAU); x.arc(25, 2, 1.6, 0, TAU); x.arc(29, 2, 1.6, 0, TAU); x.fill();
      x.fillStyle = COL[p.c].c; rr(x, -16, -4, 20, 10, 4); x.fill(); x.stroke();
      x.restore();
      if(p.c === C.me && p.st !== 'h') tu(x, X, Y - 38);
    }
    g.pp.forEach(p => { x.globalAlpha = Math.max(0, 1 - p[3]/1.2); outlined(x, p[2], p[0], p[1], 26, '#ffd23f'); }); x.globalAlpha = 1;
    const n = g.p.length, w = 220, x0 = 480 - (n*w + (n-1)*8)/2;
    g.p.forEach((p,i) => chip(x, x0 + i*(w+8), 6, w, p.c, C.nm(p.c), `${p.pts} · ${DIVES - p.u}⬇`, p.c === C.me));
  }
};

// =====================================================================
// 6. BACCHETTE (sushi)
// =====================================================================
const SUSHI_T = 60;
const sushi = {
  title:'Bacchette', btn:'AFFERRA',
  help:'Premi quando un pezzo di sushi passa nel tuo cerchio sul nastro. Se manchi, le bacchette ci mettono un attimo a tornare.',
  init(pl, md){
    // In 2: un nastro, uno sopra e uno sotto, ai due lati. In 4: due nastri (uno per chi sta sopra, uno per chi
    // sta sotto); su ogni nastro i due giocatori sono ai due capi e il sushi arriva da entrambe le direzioni,
    // così nessuno è svantaggiato e nessuno deve contendersi lo stesso pezzo nello stesso punto.
    const two = md !== 2;
    const pos4 = { Y:[260,-1], B:[700,-1], R:[260,1], G:[700,1] }, pos2 = [[320,-1],[640,1]];
    const ch = pl.map((c,i) => { const p = two ? pos4[c] : pos2[i]; return { c, x:p[0], s:p[1], b: two && p[1] > 0 ? 1 : 0, cd:0, a:0, sc:0, h:0 }; });
    return { t:SUSHI_T, el:0, ch, pc:[], nid:1, sp:.6, pp:[], ys: two ? [222, 318] : [270], bh: two ? 80 : 100 };
  },
  ent: 'ch',
  // un paio di bacchette: il pezzo afferrato lo decide il telefono di chi gioca, sul sushi che vede (gr = ultimi pezzi presi)
  grab(g, ch, dt, press, E){
    ch.cd = Math.max(0, ch.cd - dt); ch.a = Math.max(0, ch.a - dt*3.5);
    if(!press || ch.cd > 0 || g.t <= 0) return;
    ch.a = 1; let best = null, bd = 34; const gr = ch.gr || (ch.gr = []);
    for(const p of g.pc){ if((p.b || 0) !== ch.b || gr.includes(p.i)) continue; const d = Math.abs(p.x - ch.x); if(d < bd){ bd = d; best = p; } }
    const y = g.ys[ch.b];
    if(best){ gr.push(best.i); if(gr.length > 10) gr.shift(); ch.sc++; ch.h = best.k + 1; ch.cd = .35; E.pp(ch.x, y + ch.s*60, '+1', ch.s); E.ev('grab', ch.x, y); }
    else { ch.h = 0; ch.cd = .65; E.ev('miss', ch.x, y); }
  },
  world(g, age){ return { ...g, el: g.el + age, t: Math.max(0, g.t - age), pc: g.pc.map(p => ({ ...p, x: p.x + p.v*age })) }; },
  local(g, ch, dt, inp, E){ this.grab(g, ch, dt, inp.press, E); },
  mixE(c, b, f, age){ return { ...c, a: b ? (b.a < c.a ? mix(c.a, b.a, f) : c.a) : Math.max(0, c.a - age*3.5) }; },
  step(g, dt, I){
    g.t = Math.max(0, g.t - dt); g.el += dt;
    const nb = g.ys.length;
    g.sp -= dt;
    if(g.sp <= 0 && g.t > 0){
      g.sp = nb > 1 ? rnd(.3, .75) : rnd(.45, 1.15);
      const b = g.nid % nb, dir = Math.floor(g.nid / nb) % 2 ? -1 : 1;     // nastro e direzione si alternano
      g.pc.push({ i: g.nid++, b, x: dir > 0 ? -40 : W + 40, v: dir*rnd(130, 380), k: Math.floor(Math.random()*4) });
    }
    g.pc.forEach(p => p.x += p.v*dt); g.pc = g.pc.filter(p => p.x < W + 50 && p.x > -50);
    g.pp.forEach(p => { p[3] += dt; p[1] += p[4]*30*dt; }); g.pp = g.pp.filter(p => p[3] < 1);
    // ordine casuale: se due giocatori premono nello stesso istante, nessuno è favorito
    for(const ch of [...g.ch].sort(() => Math.random() - .5)){
      const inp = I[ch.c];
      if(!inp.la) this.grab(g, ch, dt, inp.press && inp.on, hostE(g, ch.c));
      else if(inp.o) take(g, ch, inp);
      if(ch.gr && ch.gr.length) g.pc = g.pc.filter(p => !ch.gr.includes(p.i));
    }
    return g.t <= 0 && g.el > SUSHI_T + .8;
  },
  rank(g){ return places([...g.ch].sort((a,b) => b.sc - a.sc), c => c.sc, c => `${c.sc} pezz${c.sc === 1 ? 'o' : 'i'}`); },
  piece(x, X, Y, k, sc=1){
    x.save(); x.translate(X, Y); x.scale(sc, sc); x.strokeStyle = '#1b1b2f'; x.lineWidth = 2.5;
    if(k === 1){ x.fillStyle = '#1b3a2b'; x.beginPath(); x.arc(0,0,22,0,TAU); x.fill(); x.stroke(); x.fillStyle = '#fff8ee'; x.beginPath(); x.arc(0,0,15,0,TAU); x.fill(); x.fillStyle = '#e63b2e'; x.beginPath(); x.arc(0,0,7,0,TAU); x.fill(); }
    else { x.fillStyle = '#fff8ee'; rr(x, -26, -12, 52, 26, 12); x.fill(); x.stroke();
      x.fillStyle = k === 0 ? '#ff8a3d' : k === 2 ? '#d7263d' : '#ffd23f'; rr(x, -28, -18, 56, 22, 10); x.fill(); x.stroke();
      if(k === 0){ x.strokeStyle = '#fff3'; x.lineWidth = 3; for(let i = -16; i <= 16; i += 10){ x.beginPath(); x.moveTo(i-4,-16); x.lineTo(i+4,2); x.stroke(); } }
      if(k === 3){ x.fillStyle = '#1b3a2b'; x.fillRect(-6, -18, 12, 32); } }
    x.restore();
  },
  draw(x, g, C){
    const ys = g.ys || [270], bh = g.bh || 100;
    x.fillStyle = '#c98b4f'; x.fillRect(0,0,W,H);
    x.strokeStyle = 'rgba(110,60,20,.25)'; x.lineWidth = 2; for(let y = 30; y < H; y += 60){ x.beginPath(); x.moveTo(0,y); x.lineTo(W,y); x.stroke(); }
    // nastri (le righe si muovono nelle due direzioni: metà superiore verso destra, metà inferiore verso sinistra)
    const off = (g.el*160) % 40;
    for(const by of ys){
      x.fillStyle = '#2b2b3a'; x.fillRect(0, by - bh/2, W, bh);
      x.fillStyle = '#3a3a4c'; for(let i = -40; i < W; i += 40){ x.fillRect(i + off, by - bh/2 + 6, 4, bh/2 - 10); x.fillRect(i - off + 40, by + 4, 4, bh/2 - 10); }
      x.fillStyle = '#1b1b2f'; x.fillRect(0, by - bh/2 - 6, W, 6); x.fillRect(0, by + bh/2, W, 6);
    }
    for(const ch of g.ch){ x.strokeStyle = COL[ch.c].c; x.lineWidth = 4; x.setLineDash([8,8]); x.beginPath(); x.arc(ch.x, ys[ch.b || 0], 34, 0, TAU); x.stroke(); } x.setLineDash([]);
    const own = g.ch.find(q => q.c === C.me), got = (own && own.gr) || [];
    for(const p of g.pc) if(!got.includes(p.i)) this.piece(x, p.x, ys[p.b || 0], p.k, bh < 100 ? .85 : 1);
    for(const ch of g.ch){
      const a = ch.a;
      const s = ch.s, edge = s < 0 ? 0 : H, by = ys[ch.b || 0];
      const bowlY = s < 0 ? 48 : H - 48;
      x.fillStyle = '#fff8ee'; x.beginPath(); x.ellipse(ch.x - 90, bowlY, 46, 30, 0, 0, TAU); x.fill(); x.lineWidth = 5; x.strokeStyle = COL[ch.c].c; x.stroke();
      txt(x, String(ch.sc), ch.x - 90, bowlY + 2, 26, '#1b1b2f');
      // corona su chi è in testa da solo
      const top = Math.max(...g.ch.map(q => q.sc)); if(ch.sc > 0 && ch.sc === top && g.ch.filter(q => q.sc === top).length === 1){ x.fillStyle = '#ffd23f'; x.strokeStyle = '#1b1b2f'; x.lineWidth = 2.5; const cy = bowlY - 26, X0 = ch.x - 90; x.beginPath(); x.moveTo(X0-16, cy+8); x.lineTo(X0-16, cy-6); x.lineTo(X0-8, cy+1); x.lineTo(X0, cy-10); x.lineTo(X0+8, cy+1); x.lineTo(X0+16, cy-6); x.lineTo(X0+16, cy+8); x.closePath(); x.fill(); x.stroke(); }
      // bacchette: a riposo lontane dal nastro, quando scattano arrivano al centro del proprio nastro
      const reach = Math.abs((s < 0 ? 0 : H) - by) - 60, tipY = by + s*(12 + (1-a)*Math.min(92, reach - 12)), baseY = edge;
      x.lineCap = 'round';
      [-9, 9].forEach(dx => { x.strokeStyle = COL[ch.c].d; x.lineWidth = 11; x.beginPath(); x.moveTo(ch.x + dx*2.2, baseY); x.lineTo(ch.x + dx*(.4 + (1-a)*.6), tipY); x.stroke();
        x.strokeStyle = COL[ch.c].c; x.lineWidth = 7; x.beginPath(); x.moveTo(ch.x + dx*2.2, baseY); x.lineTo(ch.x + dx*(.4 + (1-a)*.6), tipY); x.stroke(); });
      if(a > .3 && ch.h) this.piece(x, ch.x, tipY + s*8, ch.h - 1, .6);
      if(ch.c === C.me) tu(x, ch.x + 70, bowlY);
      x.font = '600 19px Rubik, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#1b1b2f'; x.fillText(C.nm(ch.c), ch.x - 90, bowlY + (s < 0 ? 42 : -42));
    }
    g.pp.forEach(p => { x.globalAlpha = Math.max(0, 1 - p[3]); outlined(x, p[2], p[0] + 40, p[1], 28, '#ffd23f'); }); x.globalAlpha = 1;
    // tempo rimasto (pulsa negli ultimi 10 secondi)
    const secs = Math.ceil(g.t);
    const pulse = secs <= 10 && g.t > 0 ? 1 + .08*Math.sin(g.el*12) : 1;
    x.save(); x.translate(480, 40); x.scale(pulse, pulse); x.fillStyle = 'rgba(27,27,47,.85)'; rr(x, -60, -24, 120, 48, 16); x.fill();
    txt(x, `0:${String(secs).padStart(2,'0')}`, 0, 1, 26, secs <= 10 ? '#ff8a80' : '#fff'); x.restore();
  }
};

const GM = { racers, pong, timer, lights: semaforo, pigs, sushi };
// destinazione di suoni e scritte quando un personaggio lo muove l'host
const hostE = (g, c) => ({ ev: (t, X, Y) => ev(g, t, X, Y, c), pp: (X, Y, s, d) => g.pp.push([X, Y, s, 0, d || 0, c]) });
// l'host copia il personaggio mosso da un altro telefono e gira a tutti i suoi eventi nuovi (una volta sola)
function take(g, k, inp){
  const { e, hit, ...o } = inp.o; Object.assign(k, o);
  const E = hostE(g, k.c);
  for(const x of e || []) if(x[0] > (k.en || 0)){ k.en = x[0]; if(x[1] === 'pp') E.pp(x[2], x[3], x[4], x[5]); else E.ev(x[1], x[2], x[3]); }
}

// =====================================================================
// RETE E LOBBY
// =====================================================================
let room = null, myPeer = null;
let nick = ''; try { nick = localStorage.getItem('sg-nick') || ''; } catch(_) {}
if(!nick) nick = 'Giocatore ' + Math.floor(10 + Math.random()*90);
nick = nick.slice(0,16);
let chosen = 'racers', mode = 2;
let S = null;      // la mia sessione: {code, host, col, rd, b, n, x, t, seen}
let HS = null;     // stato autorevole (solo host)
let V = null;      // ultimo stato visto
let L = {};        // stato locale del gioco (tempi misurati su questo dispositivo)
let Lid = null, fatal = false, dirty = false;
const LI = {}, lastSeen = {};

// o = il mio personaggio, og = in quale partita, ot = quando (con il mio orologio)
function myM(){ return S ? { rm:S.code, h:S.host?1:0, nk:nick, col:S.col, rd:S.rd?1:0, b:S.b, n:S.n, x:S.x, ...(S.host ? {} : { o: (V && V.ph === 'play' && L.o) || 0, og: Lid, ot: L.ot || 0 }) } : null; }
const round2 = (k, v) => typeof v === 'number' ? Math.round(v*100)/100 : v;
function flush(){
  if(L.o && V && V.ph === 'play') dirty = true;
  if(!room || !dirty) return; dirty = false;
  const m = myM();
  // lo stato porta l'ora di gioco (dell'host) a cui si riferisce: così gli altri lo mostrano al momento giusto
  if(m && S.host && HS){ m.s = JSON.parse(JSON.stringify(HS, round2)); m.s.ts = Math.round(clk); }
  else if(m && m.o) m.o = JSON.parse(JSON.stringify(m.o, round2));
  room.presence({ mg: m }).catch(() => {});
}
setInterval(flush, 45);
const push = () => { dirty = true; };
// appena arriva qualcosa dalla rete lo si mette in fila: lo stato dell'host (per chi si unisce) o i personaggi degli altri (per l'host)
let GP = playout();
const RP = new Map();                 // solo host: telefono -> { gid, P, raw, at }
function onNet(){
  if(!S || !room) return;
  const now = performance.now();
  for(const p of room.peers()){
    const m = p.presence && p.presence.mg; if(p.sameTab || !m || m.rm !== S.code) continue;
    if(!S.host){ if(m.h && m.s && typeof m.s.ts === 'number') GP.push(m.s.ts, m.s, now); }
    else if(HS && HS.gid && m.o && m.og === HS.gid){
      let r = RP.get(p.peer); if(!r || r.gid !== HS.gid) RP.set(p.peer, r = { gid: HS.gid, P: playout(0), raw: null });
      if(typeof m.ot === 'number') r.P.push(m.ot, m.o, now); r.raw = m.o;
    }
  }
}

function members(){
  const out = new Map();
  if(!room || !S) return out;
  for(const p of room.peers()){
    if(p.sameTab){ myPeer = p.peer; continue; }
    const m = p.presence && p.presence.mg;
    if(p.kind === 'viewer' && m && m.rm === S.code) out.set(p.peer, m);
  }
  if(myPeer) out.set(myPeer, myM());
  return out;
}

function newCode(){
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ', used = new Set();
  if(room) for(const p of room.peers()){ const m = p.presence && p.presence.mg; if(m && m.h) used.add(m.rm); }
  let c; do { c = Array.from({length:4}, () => A[Math.floor(Math.random()*A.length)]).join(''); } while(used.has(c));
  return c;
}

// ---------- host ----------
let lastT = performance.now(), clk = 0, playT = 0, lowSince = 0, lvT = 0;   // clk: orologio del gioco (ms), avanza solo quando avanza la partita
function bumpLobby(){ HS.lv = (HS.lv || 0) + 1; lvT = performance.now(); S.rd = 0; }
function hostTick(){
  const now = performance.now(), dt = Math.min(.25, (now - lastT)/1000); lastT = now;
  if(!S || !S.host || !HS) return;
  const mem = members(), allowed = ORD[HS.md];
  for(const pe of mem.keys()) lastSeen[pe] = now;
  const inGame = HS.ph === 'count' || HS.ph === 'play';
  // rientri: chi era uscito e torna con lo stesso dispositivo riprende a giocare
  for(const c of [...HS.gone]){ const m = mem.get(HS.cl[c]); if(m){ HS.gone = HS.gone.filter(q => q !== c); LI[c] = { b: m.b ? 1 : 0, n: m.n|0 }; HS.ev = `${HS.nk[c] || COL[c].n} è rientrato`; HS.evT = now; } }
  // uscite: in partita si aspettano 5 secondi (standby, cambio app, segnale debole), in stanza 3
  for(const c of Object.keys(HS.cl)){
    const pe = HS.cl[c];
    if(mem.has(pe)) continue;
    if(!lastSeen[pe]) lastSeen[pe] = now;
    if(now - lastSeen[pe] < (inGame ? 5000 : 3000)) continue;
    if(inGame && HS.pl.includes(c)){
      if(!HS.gone.includes(c)){ HS.gone.push(c); HS.ev = `${HS.nk[c] || COL[c].n} è uscito`; HS.evT = now; }
    } else if(HS.ph === 'end' && HS.pl.includes(c)){
      if(!HS.gone.includes(c)) HS.gone.push(c);
    } else { delete HS.cl[c]; }
  }
  if(HS.ev && now - HS.evT > 4000) HS.ev = '';
  // colori (solo in lobby)
  if(HS.ph === 'lobby'){
    for(const c of Object.keys(HS.cl)) if(!allowed.includes(c)) delete HS.cl[c];
    for(const [pe, m] of [...mem.entries()].sort((a,b) => a[0] < b[0] ? -1 : 1)){
      const cur = Object.keys(HS.cl).find(c => HS.cl[c] === pe), req = m.col;
      if(req === cur) continue;
      if(req && allowed.includes(req) && !HS.cl[req]){ if(cur) delete HS.cl[cur]; HS.cl[req] = pe; }
      else if(!req && cur) delete HS.cl[cur];
    }
  }
  for(const c of Object.keys(HS.cl)){ const m = mem.get(HS.cl[c]); if(m && typeof m.nk === 'string') HS.nk[c] = m.nk.slice(0,16); }
  const readyOf = c => { const m = mem.get(HS.cl[c]); return !!(m && m.rd); };
  if(HS.ph === 'lobby'){
    const pl = allowed.filter(c => HS.cl[c] && mem.has(HS.cl[c]));
    HS.np = pl.length;
    // dopo un cambio di modalità o un ritorno alla stanza i vecchi "Pronto" non valgono
    if(pl.length === HS.md && pl.every(readyOf) && now - (lvT || 0) > 1500) startCount(pl, mem);
  } else if(HS.ph === 'count'){
    HS.cdT -= dt; HS.cd = Math.max(1, Math.ceil(HS.cdT));
    if(HS.cdT <= 0){ HS.ph = 'play'; HS.cd = 0; playT = now;
      // i tocchi fatti durante il 3-2-1 non contano
      for(const c of HS.pl){ const m = mem.get(HS.cl[c]); LI[c] = { b: m && m.b ? 1 : 0, n: m ? (m.n|0) : 0 }; } }
  } else if(HS.ph === 'play'){
    const I = {};
    for(const c of HS.pl){
      const m = mem.get(HS.cl[c]), on = !!m && !HS.gone.includes(c);
      const b = on && m.b ? 1 : 0, n = on ? (m.n|0) : (LI[c] ? LI[c].n : 0);
      const P = LI[c] || (LI[c] = {b:0, n});
      const press = n > P.n, release = (P.b === 1 && b === 0) || (press && b === 0);
      const rm = HS.cl[c] !== myPeer;
      // la: il personaggio lo muove il suo telefono (o = dov'è adesso, raw = ultimo messaggio).
      // Se quel telefono tace per più di un secondo e mezzo lo muove l'host, così la partita non si ferma.
      let la = false, o = null, raw = null;
      const ent = GM[HS.gm].ent;
      if(rm && on && ent && m.o !== undefined){
        const r = RP.get(HS.cl[c]), ok = r && r.gid === HS.gid;
        la = now - Math.max(ok ? r.P.at : 0, playT) < 1500;
        if(la && ok){ const q = r.P.adv(now); raw = r.raw; if(q) o = GM[HS.gm].mixE(q.a, q.b, q.f, q.age); }
      }
      I[c] = { b, on, press, release, x: on ? m.x : null, rm, la, o, raw };
      P.b = b; P.n = n;
    }
    const alive = HS.pl.filter(c => !HS.gone.includes(c));
    // se resta un solo giocatore si aspettano 15 secondi che l'altro rientri prima di chiudere
    lowSince = alive.length < 2 ? (lowSince || now) : 0;
    // se il telefono ha avuto un'incertezza si recupera a piccoli passi, senza rallentare la partita degli altri
    let over = false;
    for(let n = Math.max(1, Math.ceil(dt/.02)), i = 0; i < n && !over; i++){
      clk += dt/n*1000; I.clk = clk; over = GM[HS.gm].step(HS.g, dt/n, I);
      for(const c of HS.pl) I[c].press = I[c].release = false;
    }
    if(over || (lowSince && now - lowSince > 15000)){ HS.ph = 'end'; HS.rk = GM[HS.gm].rank(HS.g); lowSince = 0; }
  } else if(HS.ph === 'end'){
    const act = HS.pl.filter(c => !HS.gone.includes(c) && HS.cl[c] && mem.has(HS.cl[c]));
    HS.np = act.length;
    if(act.length >= 2 && act.every(readyOf) && now - (lvT || 0) > 1500) startCount(act, mem);
  }
  if(HS.ph !== 'play') clk += dt*1000;
  HS.hb = ((HS.hb || 0) + 1) % 100000;
  push();
}
function startCount(pl, mem){
  HS.pl = pl; HS.gone = []; HS.ev = ''; HS.rk = null;
  HS.ph = 'count'; HS.cdT = 3; HS.cd = 3;
  HS.g = GM[HS.gm].init(pl, HS.md); HS.gid = rid();
  for(const c of pl){ const m = mem.get(HS.cl[c]); LI[c] = { b: m && m.b ? 1 : 0, n: m ? (m.n|0) : 0 }; }
}
setInterval(hostTick, 1000/60);

// ---------- tutti ----------
let shown = null;   // stati tra cui ci si trova adesso (solo chi si unisce)
function cur(){
  if(!S) return null;
  if(S.host) return HS;
  const now = performance.now();
  let hs = null;
  if(room) for(const p of room.peers()){ const m = p.presence && p.presence.mg; if(!p.sameTab && m && m.rm === S.code && m.h && m.s){ hs = m.s; break; } }
  if(hs){ S.seen = now; if(!GP.newest) return hs; shown = GP.adv(now); return shown.a; }
  // nella versione con link non si distingue "l'host è uscito" da "ho perso il segnale": si aspetta di più
  if(S.seen && room && room.sgStatus && room.sgStatus().closed && now - S.seen > 8000) return die('L\'host ha lasciato la partita', 'Chi aveva creato la stanza ha chiuso il gioco, quindi la partita è terminata.');
  if(S.seen && now - S.seen > (room && room.sgRole ? 25000 : 8000)) return die('L\'host ha lasciato la partita', 'Chi aveva creato la stanza è uscito, quindi la partita è terminata.');
  // versione con link: si riprova fino a 1 minuto (chi ha creato la stanza potrebbe avere cambiato app un momento)
  const web = !!(room && room.sgStatus), st = web ? room.sgStatus() : null;
  if(!S.seen && web){
    const secs = Math.round((now - S.t)/1000);
    $('mg-rgame').textContent = 'Collegamento alla stanza…'; $('mg-title').textContent = 'Minigiochi';
    $('mg-rmode').textContent = !st.sig ? `Mi collego al server… (${secs} s)`
      : st.err === 'peer-unavailable' ? `La stanza ${S.code} non risponde ancora: chi l'ha creata deve tenere il gioco aperto sullo schermo. Riprovo… (${secs} s)`
      : `Cerco la stanza ${S.code}… (${secs} s)`;
    $('mg-cols').innerHTML = ''; $('mg-plist').innerHTML = ''; $('mg-ready').disabled = true; $('mg-rstat').textContent = ''; roomKey = '';
  }
  if(!S.seen && now - S.t > (web ? 60000 : 7000)){
    const c = S.code; leave(); show('home');
    err(web && !st.sig ? 'Non riesco a raggiungere il server di collegamento: controlla la connessione internet (meglio il Wi-Fi) e riprova.'
      : `Stanza ${c} non trovata. Controlla il codice, e chi l'ha creata deve avere il gioco aperto sullo schermo del telefono.`);
    return null;
  }
  return S.seen ? V : null;
}
function die(t, d){ fatal = true; $('mg-ft').textContent = t; $('mg-fd').textContent = d; leave(); show('fatal'); return null; }

function myCol(v){ return v && v.cl ? Object.keys(v.cl).find(c => v.cl[c] === myPeer) || null : null; }
const nm = c => (V && V.nk && V.nk[c]) || COL[c].n;

// piccola memoria dell'interfaccia: un elemento della pagina si riscrive solo se il suo valore cambia
const UI = new Map();
function setUI(k, val, fn){ if(UI.get(k) === val) return; UI.set(k, val); fn(val); }
let screen = '';
function show(s){
  screen = s; UI.clear();
  ['home','room','play','fatal'].forEach(k => $('mg-' + k).hidden = k !== s);
  $('v-mg').classList.toggle('playing', s === 'play');
}
function err(m){ const e = $('mg-err'); e.textContent = m; e.hidden = !m; }

function leave(){
  try { sessionStorage.removeItem('sg-mg'); } catch(_) {}
  S = null; HS = null; V = null; L = {}; Lid = null; SM.clear(); GP = playout(); RP.clear(); shown = null; lastLv = -1; pointers.clear();
  if(room){ room.presence({ mg: null }).catch(() => {}); if(room.sgLeave) room.sgLeave(); }
}

// ---------- ripresa dopo il ricaricamento della pagina ----------
// Ogni secondo si salva in questa scheda del browser a quale stanza si partecipa (e, per l'host
// della versione con link, tutta la partita). Se la pagina viene ricaricata si rientra da soli.
setInterval(() => {
  if(!S || !room) return;
  const data = { code: S.code, host: S.host, col: S.col, chosen: (HS && HS.gm) || (V && V.gm) || chosen, t: Date.now(), hs: S.host && room.sgHost ? HS : null };
  try { sessionStorage.setItem('sg-mg', JSON.stringify(data)); } catch(_) {}
}, 1000);
async function tryResume(){
  let d = null; try { d = JSON.parse(sessionStorage.getItem('sg-mg') || 'null'); } catch(_) {}
  if(!d || !d.code || Date.now() - d.t > 120000 || S) return;
  const h = location.hash, m = h.match(/^#gioco-([a-z]+)$/);
  if(!(m && GM[m[1]]) && h !== '#stanza-' + d.code.toLowerCase()) return;
  if(GM[d.chosen]) SG.openGame(d.chosen);
  if(d.host && d.hs && room.sgHost){
    // l'host riapre la stessa stanza con lo stesso codice e riprende la partita da dove era
    try { await room.sgHost(d.code); } catch(_) { return; }
    S = { code:d.code, host:true, col:d.col, rd:0, b:0, n:0, x:null, t:performance.now(), seen:0 };
    HS = d.hs; HS.ev = ''; for(const k in LI) delete LI[k];
    const now = performance.now(); for(const c in HS.cl) lastSeen[HS.cl[c]] = now;
    fatal = false; enterRoom();
  } else if(!d.host){
    join(d.code); if(S) S.col = d.col;
  }
}

// ---------- UI casa ----------
$('mg-nick').value = $('mg-nick2').value = nick;
['mg-nick','mg-nick2'].forEach(id => $(id).addEventListener('input', e => {
  nick = e.target.value.trim().slice(0,16) || 'Giocatore';
  $(id === 'mg-nick' ? 'mg-nick2' : 'mg-nick').value = e.target.value;
  try { localStorage.setItem('sg-nick', nick); } catch(_) {} push();
}));
$('mg-mode').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if(!b) return; mode = +b.dataset.m; [...$('mg-mode').children].forEach(x => x.classList.toggle('on', x === b)); });
$('mg-create').addEventListener('click', async () => {
  if(!room){ err('Il gioco online non è disponibile in questa vista. Apri il sito da claude.ai con il tuo account.'); return; }
  err('');
  let code = newCode();
  if(room.sgHost){
    // versione con link: il telefono di chi crea diventa il centro della stanza
    const b = $('mg-create'); b.disabled = true; b.textContent = 'Creo la stanza…';
    let ok = false;
    for(let i = 0; i < 4 && !ok; i++){ try { await room.sgHost(code); ok = true; } catch(e){ if(e === 'taken') code = newCode(); else break; } }
    b.disabled = false; b.textContent = 'Crea partita';
    if(!ok){ err('Non riesco a creare la stanza: controlla la connessione internet e riprova.'); return; }
  }
  S = { code, host:true, col:ORD[mode][0], rd:0, b:0, n:0, x:null, t:performance.now(), seen:0 };
  HS = { gm:chosen, md:mode, ph:'lobby', cl:{}, nk:{}, gone:[], ev:'', np:0, pl:[] };
  fatal = false; enterRoom();
});
$('mg-code').addEventListener('input', e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,4); });
$('mg-code').addEventListener('keydown', e => { if(e.key === 'Enter') $('mg-join').click(); });
$('mg-join').addEventListener('click', () => join($('mg-code').value));
function join(code){
  code = String(code || '').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
  if(code.length !== 4){ err('Il codice ha 4 lettere.'); return; }
  if(!room){ err('Il gioco online non è disponibile in questa vista. Apri il sito da claude.ai con il tuo account.'); return; }
  if(S && S.code === code) return;
  leave(); err('');
  if(room.sgJoin) room.sgJoin(code);
  S = { code, host:false, col:null, rd:0, b:0, n:0, x:null, t:performance.now(), seen:0 };
  fatal = false; enterRoom();
}
let qrDone = '';
function enterRoom(){
  show('room'); push();
  const link = `${LINK}#stanza-${S.code.toLowerCase()}`;
  $('mg-rcode').textContent = S.code; $('mg-link').textContent = link;
  if(qrDone !== S.code){ qrDone = S.code; $('mg-qr').textContent = ''; makeQR($('mg-qr'), link); }
}
$('mg-copy').addEventListener('click', () => {
  const link = $('mg-link').textContent, b = $('mg-copy');
  const ok = () => { b.textContent = 'Copiato!'; setTimeout(() => b.textContent = 'Copia link', 1500); };
  try { navigator.clipboard.writeText(link).then(ok, () => { b.textContent = 'Copia a mano il link'; }); } catch(_) { b.textContent = 'Copia a mano il link'; }
});
function makeQR(el, link){
  const go = () => { try { new window.QRCode(el, { text: link, width: 248, height: 248, correctLevel: window.QRCode.CorrectLevel.M }); } catch(_) {} };
  if(window.QRCode) return go();
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; s.onload = go;
  document.head.appendChild(s);
}
window.SG_qr = makeQR;   // usato anche da Impostore
$('mg-mode2').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if(!b || !HS || HS.ph !== 'lobby') return;
  if(HS.md !== +b.dataset.m) bumpLobby();
  HS.md = +b.dataset.m; if(!ORD[HS.md].includes(S.col)) S.col = ORD[HS.md].find(c => !HS.cl[c] || HS.cl[c] === myPeer) || null;
  push();
});
$('mg-cols').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if(!b || b.disabled || !S) return; S.col = b.dataset.c; S.rd = 0; push(); });
$('mg-ready').addEventListener('click', () => { if(!S) return; S.rd = S.rd ? 0 : 1; push(); });
$('mg-again').addEventListener('click', () => { if(!S) return; S.rd = 1; push(); });
$('mg-lobby').addEventListener('click', () => {
  if(!S || !S.host || !HS || HS.ph !== 'end') return;
  for(const c of HS.gone) delete HS.cl[c];
  HS.ph = 'lobby'; HS.rk = null; HS.g = null; HS.pl = []; HS.gone = []; HS.ev = ''; bumpLobby(); push();
});

let roomKey = '';
function renderRoom(v){
  const g = GM[v.gm], mine = myCol(v), allowed = ORD[v.md];
  const mem = members();
  const key = JSON.stringify([v.gm, v.md, v.cl, v.nk, mine, S.rd, S.host, [...mem.entries()].map(([p,m]) => [p, m.rd, m.nk, m.col])]);
  if(key === roomKey) return; roomKey = key;
  $('mg-title').textContent = g.title;
  $('mg-rgame').textContent = g.title;
  $('mg-mode2').hidden = !S.host;
  [...$('mg-mode2').children].forEach(b => b.classList.toggle('on', +b.dataset.m === v.md));
  $('mg-rmode').textContent = S.host ? g.help : `Modalità ${v.md} giocatori. ${g.help}`;
  $('mg-cols').innerHTML = ['Y','B','R','G'].map(c => {
    const taken = v.cl[c] && v.cl[c] !== myPeer, off = !allowed.includes(c);
    return `<button type="button" data-c="${c}" style="background:${COL[c].c}" class="${mine === c ? 'mine' : ''}" ${taken || off ? 'disabled' : ''}>${COL[c].n}${taken ? ' · preso' : ''}</button>`;
  }).join('');
  const rows = allowed.map(c => {
    const pe = v.cl[c], m = pe ? mem.get(pe) : null;
    return `<li><i style="background:${COL[c].c}"></i><span>${pe ? esc((v.nk[c] || COL[c].n)) + (pe === myPeer ? ' (tu)' : '') : '<span style="opacity:.6">posto libero</span>'}</span><span class="r">${pe ? (m && m.rd ? '✓ Pronto' : 'non pronto') : ''}</span></li>`;
  });
  const waiting = [...mem.entries()].filter(([p]) => !Object.values(v.cl).includes(p)).length;
  $('mg-plist').innerHTML = rows.join('') + (waiting ? `<li><span style="opacity:.7">${waiting} senza colore</span></li>` : '');
  $('mg-ready').textContent = S.rd ? 'Annulla pronto' : 'Pronto';
  $('mg-ready').disabled = !mine;
  const n = allowed.filter(c => v.cl[c]).length;
  const full = allowed.every(c => v.cl[c] && v.cl[c] !== myPeer);
  $('mg-rstat').textContent = !mine ? (full ? 'Stanza piena: puoi restare e guardare la partita.' : 'Scegli un colore libero per partecipare.') : n < v.md ? `Aspettiamo ${v.md - n} giocator${v.md - n > 1 ? 'i' : 'e'}: condividi il codice.` : 'Si parte quando tutti hanno premuto Pronto.';
}

// ---------- pulsante ----------
const btn = $('mg-btn');
function setB(b, now){
  if(!S || (S.b ? 1 : 0) === b) return;
  S.b = b; if(b) S.n++;
  if(V && V.ph === 'play') (L.ed || (L.ed = [])).push(b);   // per il personaggio mosso su questo telefono
  btn.classList.toggle('down', !!b);
  if(V && V.ph === 'play' && V.g && GM[V.gm].input){ const r = GM[V.gm].input(V.g, L, b ? 'press' : 'release', now); if(r) S.x = r; }
  push();
  if(!S.host) flush();   // chi non è host manda subito il tasto, senza aspettare il prossimo invio
}
const pointers = new Set();
btn.addEventListener('pointerdown', e => { e.preventDefault(); unlock(); pointers.add(e.pointerId); try { btn.setPointerCapture(e.pointerId); } catch(_) {} setB(1, performance.now()); });
$('v-mg').addEventListener('pointerdown', unlock);
const muteB = $('mg-mute'); const showMute = () => { muteB.textContent = muted ? 'Audio no' : 'Audio sì'; muteB.setAttribute('aria-pressed', String(!muted)); }; showMute();
muteB.addEventListener('click', () => { muted = !muted; try { localStorage.setItem('sg-mute', muted ? '1' : '0'); } catch(_) {} showMute(); unlock(); if(!muted) SFX.tick(); });
['pointerup','pointercancel','lostpointercapture'].forEach(t => btn.addEventListener(t, e => { pointers.delete(e.pointerId); if(!pointers.size) setB(0, performance.now()); }));
// se il telefono va in standby o si cambia app mentre si tiene premuto, il pulsante viene rilasciato
const releaseAll = () => { pointers.clear(); setB(0, performance.now()); };
document.addEventListener('visibilitychange', () => { if(document.hidden) releaseAll(); });
addEventListener('pagehide', releaseAll);
btn.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if(e.code === 'Space' && screen === 'play' && !e.repeat){ e.preventDefault(); setB(1, performance.now()); } });
addEventListener('keyup', e => { if(e.code === 'Space' && screen === 'play'){ e.preventDefault(); setB(0, performance.now()); } });
addEventListener('blur', releaseAll);

const fsToggle = () => {
  const el = $('v-mg');
  try {
    const p = document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen && el.requestFullscreen();
    if(p && p.then) p.then(() => { try { const o = window.screen.orientation; if(document.fullscreenElement && o && o.lock) o.lock('landscape').catch(() => {}); } catch(_) {} }).catch(() => {});
  } catch(_) {}
};
$('mg-fs').addEventListener('click', fsToggle); $('mg-fs2').addEventListener('click', fsToggle);
if(!document.fullscreenEnabled || !$('v-mg').requestFullscreen){ $('mg-fs').hidden = true; $('mg-fs2').hidden = true; }

// ---------- tela ----------
const cv = $('mg-cv'), cx = cv.getContext('2d'), stage = $('mg-stage');
let sc = 1;
function fit(){
  const r = stage.getBoundingClientRect(); if(!r.width || !r.height) return;
  sc = Math.min(r.width / W, r.height / H);
  const dpr = Math.min(1.5, devicePixelRatio || 1);   // oltre 1,5 sul telefono non si vede differenza, ma pesa molto
  cv.style.width = Math.floor(W*sc) + 'px'; cv.style.height = Math.floor(H*sc) + 'px';
  cv.width = Math.floor(W*sc*dpr); cv.height = Math.floor(H*sc*dpr);
  cx.setTransform(sc*dpr, 0, 0, sc*dpr, 0, 0);
  PR = cv.width / W;
}
new ResizeObserver(fit).observe(stage);

function onFx(e, me){
  const [, t, X, Y, c] = e, col = c && COL[c] ? COL[c].c : '#fff', mine = c && c === me;
  switch(t){
    case 'hit': SFX.hit(); burst(X, Y, col, 12, 220, .4, 4); if(mine) buzz(15); break;
    case 'wall': SFX.wall(); break;
    case 'score': SFX.score(); burst(X, Y, '#ffd23f', 30, 340, .8, 6); burst(X, Y, col, 20, 260, .8, 6); shake = .25; break;
    case 'lap': SFX.lap(); burst(X, Y, col, 18, 220, .6, 5); break;
    case 'finish': SFX.win(); burst(X, Y, col, 50, 360, 1, 7); shake = .2; break;
    case 'grab': SFX.grab(); burst(X, Y, col, 14, 200, .5, 5); if(mine) buzz(20); break;
    case 'miss': if(mine) SFX.miss(); break;
    case 'boom': SFX.boom(); burst(X, Y, '#ff8a3d', 34, 320, .6, 8); burst(X, Y, '#1b1b2f', 16, 200, .7, 6); shake = .35; if(mine) buzz(60); break;
    case 'splash': SFX.splash(); burst(X, Y, '#9fd8ff', 26, 260, .7, 5); break;
    case 'target': SFX.target(); burst(X, Y, '#ffd23f', 18, 240, .6, 5); break;
    case 'dive': if(mine) SFX.dive(); break;
    case 'light': SFX.light(); break;
    case 'out': SFX.out(); break;
    case 'jump': SFX.jump(); break;
    case 'round': SFX.score(); break;
  }
}
// Quello che vede chi si unisce: gli altri a metà strada tra due stati ricevuti, il proprio personaggio mosso qui.
function guestView(v, G, me, now, gapT){
  const q = shown && shown.a === v ? shown : { a: v, b: null, f: 0, age: 0 }, key = G.ent;
  smk = q.late ? .35 : Math.min(1, smk + gapT/400);
  const B = q.b && q.b.gid === v.gid && q.b.g ? q.b.g[key] : null;
  const g = G.world ? G.world(v.g, v.ph === 'play' ? q.age : 0) : { ...v.g };
  g[key] = v.g[key].map((e, i) => G.mixE(e, B && B[i], q.f, v.ph === 'play' ? q.age : 0));
  if(gapT > 1500) L.o = null;                        // si torna da un'altra app: nel frattempo lo ha mosso l'host
  if(me && v.ph === 'play'){
    const i = v.g[key].findIndex(e => e.c === me);
    if(!L.o && i >= 0){ L.o = { ...v.g[key][i] }; L.oe = L.o.en || 0; L.o.e = []; delete L.o.en; L.ph = null; }
    const o = L.o, ed = L.ed || []; L.ed = [];
    if(o && now - GP.at < 700){                      // se l'host non risponde il mondo è fermo: ci si ferma anche qui
      const note = x => { o.e = [...o.e.slice(-7), [++L.oe, ...x]]; };
      const E = { ev(t, X, Y){ onFx([0, t, X, Y, me], me); note([t, Math.round(X), Math.round(Y)]); },
        pp(X, Y, s, d){ (L.pp || (L.pp = [])).push([X, Y, s, 0, d || 0, me]); note(['pp', Math.round(X), Math.round(Y), s, d || 0]); } };
      const dt = Math.min(.25, gapT/1000), n = Math.max(1, Math.ceil(dt/.02));
      for(let k = 0; k < n; k++) G.local(g, o, dt/n, { b: S.b, press: !k && ed.includes(1), release: !k && ed.includes(0) }, E);
      L.ot = Math.round(now*10)/10;
    }
  }
  if(L.o){ const i = g[key].findIndex(e => e.c === me); if(i >= 0) g[key][i] = { ...g[key][i], ...L.o, lo: 1 }; }
  if(G.ball && v.ph === 'play') G.ball(v, me, L.o, L, GP, now, Math.min(.05, gapT/1000), room.sgRtt);
  if(g.pp){   // scritte che salgono: le mie subito, quelle degli altri dallo stato
    for(const p of L.pp || []){ p[3] += gapT/1000; p[1] += (p[4] ? p[4]*30 : -40)*gapT/1000; }
    L.pp = (L.pp || []).filter(p => p[3] < 1);
    g.pp = [...g.pp.filter(p => !L.o || p[5] !== me), ...L.pp];
  }
  return g;
}
let lastLv = -1, endKey = '', lastPh = '', lastCd = 0, goT = 0, lastFrame = performance.now(), lastHb = -1, hbT = 0;
function frame(){
  requestAnimationFrame(frame);
  if(!S || fatal) return;
  if(S.host) hostTick();   // l'host calcola in pari con i fotogrammi (il timer serve quando la pagina non disegna)
  const now = performance.now();
  const v = cur(); if(!v || !S) return;
  V = v; isHostView = S.host;
  if((v.lv || 0) !== lastLv){ if(lastLv !== -1 && S.rd){ S.rd = 0; push(); } lastLv = v.lv || 0; }
  if(v.ph === 'lobby'){ if(screen !== 'room') enterRoom(); renderRoom(v); return; }
  if(screen !== 'play'){ show('play'); fit(); }
  if(v.gid !== Lid){ Lid = v.gid; L = {}; SM.clear(); endKey = ''; PT = []; }
  const gapT = now - lastFrame, fdt = Math.min(.05, gapT/1000); lastFrame = now;
  // suoni di fase
  if(v.ph === 'count' && v.cd !== lastCd){ SFX.tick(); lastCd = v.cd; }
  if(v.ph === 'play' && lastPh === 'count'){ SFX.go(); goT = .8; buzz(40); }
  if(v.ph === 'end' && lastPh !== 'end' && v.rk){ const meC = myCol(v); if(v.rk.some(r => r.p === 1 && r.c === meC)){ SFX.win(); confetti(); } else if(meC) SFX.lose(); }
  if(v.ph !== 'count') lastCd = 0;
  lastPh = v.ph;
  // l'host ha il telefono bloccato o ha cambiato app?
  if(v.hb !== lastHb){ lastHb = v.hb; hbT = now; }
  const frozen = !S.host && (v.ph === 'play' || v.ph === 'count') && now - hbT > 2500;
  if((v.ph === 'count' || v.ph === 'play') && S.rd){ S.rd = 0; push(); }
  const g = GM[v.gm], me = myCol(v), playing = !!me && v.pl && v.pl.includes(me);
  // la pagina (testi, pulsante, messaggi) si aggiorna solo quando qualcosa cambia davvero: riscriverla
  // a ogni fotogramma costringe il telefono a ricalcolare tutto e fa scattare il gioco
  setUI('title', g.title, t => $('mg-title').textContent = t);
  setUI('btn', (playing ? g.btn : 'SPETTATORE') + '|' + (playing ? COL[me].c : '#55556a') + '|' + playing + '|' + (v.ph === 'end'), () => {
    btn.textContent = playing ? g.btn : 'SPETTATORE'; btn.style.background = playing ? COL[me].c : '#55556a';
    btn.disabled = !playing; btn.hidden = v.ph === 'end'; });
  setUI('rot', innerWidth > innerHeight, h => $('mg-rot').hidden = h);
  setUI('cd', v.ph === 'count' ? v.cd : '', c => { const cd = $('mg-cd'); cd.hidden = c === ''; if(c !== '') cd.firstElementChild.textContent = c; });
  const msg = frozen ? 'In attesa dell\'host: deve tenere il gioco aperto' : (v.ev || (!playing && v.ph !== 'end' ? 'Partita in corso: guardi da spettatore' : ''));
  setUI('msg', msg, m => { $('mg-msg').hidden = !m; $('mg-msg').textContent = m; });
  if(v.g){
    if(g.frame) g.frame(v.g, L, now);
    if(S.host && g.hostBall && v.ph === 'play') { L.me = me; g.hostBall(v.g, L, fdt); }
    const view = !S.host && g.ent ? guestView(v, g, playing ? me : null, now, gapT) : v.g;
    if(v.g.fx){ const lf = L.fx || 0; for(const e of v.g.fx) if(e[0] > lf && !(L.o && e[4] === me && e[1] !== (v.gm === 'pong' ? 'score' : ''))) onFx(e, me); L.fx = Math.max(lf, ...v.g.fx.map(e => e[0])); }
    cx.clearRect(0, 0, W, H);
    cx.save();
    if(shake > 0){ shake = Math.max(0, shake - fdt); const a = shake*30; cx.translate(rnd(-a, a), rnd(-a, a)); }
    try { g.draw(cx, view, { me, nm, L, now, b: S.b, ball: v.ph === 'play' ? L.bl : null }); } catch(e) { console.error(e); }
    drawPT(cx, fdt);
    cx.restore();
    if(goT > 0){ goT -= fdt; cx.globalAlpha = Math.min(1, goT*2); outlined(cx, 'VIA!', 480, 270, 110 + (0.8 - goT)*60, '#ffd23f'); cx.globalAlpha = 1; }
    if(v.ph === 'count'){ cx.fillStyle = 'rgba(27,27,47,.55)'; rr(cx, 180, 400, 600, 90, 20); cx.fill();
      cx.font = '600 20px Rubik, sans-serif'; cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      wrap(cx, g.help, 480, 445, 560, 26); }
  }
  setUI('end', v.ph === 'end', e => $('mg-end').hidden = !e);
  if(v.ph === 'end' && v.rk){
    const k = JSON.stringify([v.rk, v.np, S.rd, v.nk]);
    if(k !== endKey){ endKey = k;
      const top = v.rk.filter(r => r.p === 1);
      $('mg-endt').textContent = top.some(r => r.c === me) ? (top.length > 1 && v.gm !== 'pong' ? 'Pari al primo posto!' : 'Hai vinto!') : `Vince ${top.map(r => nm(r.c)).join(' e ')}`;
      $('mg-rank').innerHTML = v.rk.map(r => `<li><span class="pos">${r.p}</span><i style="background:${COL[r.c].c}"></i><span>${esc(nm(r.c))}${r.c === me ? ' (tu)' : ''}</span><span class="v">${esc(r.v)}</span></li>`).join('');
      const mem = members(), ready = (v.pl || []).filter(c => { const m = mem.get(v.cl[c]); return m && m.rd; }).length;
      $('mg-again').textContent = S.rd ? 'In attesa degli altri…' : 'Rivincita';
      $('mg-again').disabled = !playing || !!S.rd;
      $('mg-lobby').hidden = !S.host;
      $('mg-endst').textContent = (v.np < 2 ? 'Non ci sono abbastanza giocatori per la rivincita.' : `Pronti per la rivincita: ${ready} su ${v.np}`)
        + (S.host ? '' : (v.np < 2 ? ' L\'host può riportare tutti nella stanza per far entrare qualcun altro.' : ''));
    }
  }
}
function wrap(x, s, X, Y, maxW, lh){ const w = s.split(' '), lines = []; let l = ''; for(const t of w){ const n = l ? l + ' ' + t : t; if(x.measureText(n).width > maxW && l){ lines.push(l); l = t; } else l = n; } lines.push(l); lines.forEach((t,i) => x.fillText(t, X, Y + (i - (lines.length-1)/2)*lh)); }
requestAnimationFrame(frame);

// ---------- integrazione con il sito ----------
function openFor(g){
  chosen = g && GM[g.id] ? g.id : chosen;
  const G = GM[chosen];
  $('mg-title').textContent = G.title; $('mg-gname').textContent = G.title; $('mg-gdesc').textContent = G.help;
  if(!S){ fatal = false; show('home'); setTimeout(() => window.SG_probe($('mg-net')), 300); }
}
// versione con link: prova subito se questo telefono raggiunge i server di gioco
let probeT = -1e9;
window.SG_probe = el => {
  if(!el || !room || !room.sgProbe || performance.now() - probeT < 3000) return;
  probeT = performance.now();
  el.hidden = false; if(el.parentElement && el.parentElement.id === 'mg-netbox') el.parentElement.hidden = false;
  el.textContent = 'Controllo il collegamento ai server di gioco…'; el.style.color = '';
  room.sgProbe().then(r => {
    el.textContent = r.ok ? `Collegamento ai server di gioco: OK ✓ (${r.ms} ms)` : 'Non riesco a raggiungere i server di gioco da questa rete. Prova a passare dal Wi-Fi ai dati mobili (o al contrario) e ricarica la pagina.';
    el.style.color = r.ok ? '#34c26b' : '#ff8a80';
  });
};
SG.VIEWS.mg = {
  open: openFor,
  close(){ setB(0, performance.now()); leave(); fatal = false; show('home'); },
  // testo della conferma se si prova a uscire durante una partita ('' = si può uscire senza chiedere)
  busy(){
    if(!S || fatal) return '';
    if(V && (V.ph === 'play' || V.ph === 'count')) return S.host ? 'La partita è in corso e sei tu ad aver creato la stanza: se esci, finisce per tutti.' : 'La partita è in corso: se esci, gli altri continueranno senza di te.';
    if(S.host && members().size > 1) return 'Sei tu ad aver creato la stanza: se esci, si chiude per tutti.';
    return '';
  }
};
window.SG_join = code => {
  const g = SG.GAMES.find(x => x.view === 'mg');
  SG.openGame(g.id);
  const tryJoin = (n) => { if(room) join(code); else if(n > 0) setTimeout(() => tryJoin(n-1), 500); else { show('home'); $('mg-code').value = code.toUpperCase(); err('Collegamento non riuscito: premi Entra per riprovare.'); } };
  tryJoin(20);
};
if(location.hash.startsWith('#stanza-')) window.SG_join(location.hash.slice(8));
else { const m = location.hash.match(/^#gioco-([a-z]+)$/); if(m && GM[m[1]] && !$('v-mg').hidden) openFor({ id: m[1] }); }

if(window.claude && typeof window.claude.use === 'function'){
  window.claude.use('room').then(r => { if(!r) return; room = r; r.onPeers(onNet, () => { room = null; }); setTimeout(tryResume, 0); }).catch(() => {});
}

// solo per le prove automatiche
window.__mg = { get V(){ return V; }, get o(){ return L.o; }, get P(){ return GP; }, get me(){ return myCol(V); }, setB, TP, GM, get S(){ return S; } };
})();
