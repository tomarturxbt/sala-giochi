// =====================================================================
// SALA GIOCHI – la sala in 3D (schermata principale)
//   1. Scelta del gioco: striscia in basso, frecce, trascinamento, tasto GIOCA
//   2. Sala 3D (three.js, file three.min.js): un cabinato per ogni gioco del catalogo
//   3. Ciclo di disegno: si ferma quando un gioco è aperto, così non rallenta le partite
// I giochi arrivano dal catalogo in index.html (SG.GAMES), le scene degli schermi da screens.js.
// Se il 3D non è disponibile resta la vista semplice (#flat) con lo schermo del gioco scelto.
// =====================================================================
(() => {
const $ = id => document.getElementById(id);
const VQ = (document.currentScript.src.match(/\?.*$/) || [''])[0];   // stessa versione di hall.js, per non usare file vecchi in memoria
const G = SG.GAMES, SCR = window.SG_SCREENS, N = G.length;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const smooth = x => { x = clamp(x,0,1); return x*x*(3 - 2*x); };
const fx = (k, ms) => { const F = window.SG_FX; if(F){ F.SFX[k] && F.SFX[k](); if(ms) F.buzz(ms); } };

// Colori dei cabinati: mobile, bordo luminoso, fondo dell'insegna
const LOOK = {
  'topolino-goloso':['#f2a516','#ff4a2e','#d8341f'], 'il-cameriere':['#1f86c4','#ffd23f','#0e4f86'],
  memory:['#d8342a','#ffd23f','#7d1420'], racers:['#22964f','#fff3d6','#e63b2e'], pong:['#3a35b8','#5fe0ff','#1a1454'],
  timer:['#ff7a1f','#fff0b8','#a8281a'], lights:['#3a3a4c','#ff3b2e','#16131f'], pigs:['#ff7ba2','#aef0ff','#1d8fd1'],
  sushi:['#c23a26','#ffe2b0','#2b2a40'], impostore:['#12998c','#ff5a4a','#0a4f55'], 'impostor-football':['#1fa84f','#ffffff','#0b5a34']
};
const look = g => LOOK[g.id] || ['#d8342a','#ffd23f','#7d1420'];

// ============================== 1. SCELTA DEL GIOCO ==============================
const saved = (() => { try { return G.findIndex(g => g.id === localStorage.getItem('sg-last')); } catch(_) { return -1; } })();
let cur = saved < 0 ? 0 : saved, target = cur, pos = cur, vel = 0, dive = 0, diving = false;
const thumb = (g, c) => { try { SCR[g.id] && SCR[g.id](c.getContext('2d'), g.id === 'impostore' ? 4.8 : g.id === 'impostor-football' ? 4.6 : 1.35); } catch(_) {} };
const mkCanvas = (w,h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

const rail = $('rail'), hall = $('hall'), play = $('h-play'), flatC = $('flat').querySelector('canvas');
const chips = G.map((g,i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.setAttribute('aria-label', g.title);
  const c = mkCanvas(320,240); b.append(c); b._c = c; b.style.setProperty('--c', look(g)[0]);
  if(i && g.mode !== G[i-1].mode) b.classList.add('gap');
  b.addEventListener('click', () => { if(i !== cur) { go(i); } else launch(); });
  rail.append(b); return b;
});
function paint(first){
  const g = G[cur], ok = g.link || g.url || g.view;
  $('h-title').textContent = g.title; $('h-desc').textContent = g.desc;
  $('h-tags').replaceChildren(...g.tags.map(t => { const s = document.createElement('span'); s.textContent = t; return s; }));
  const web = g.link && g.mode === 'multi';
  $('h-note').textContent = !ok ? '' : web ? 'Si apre sul sito, in una nuova scheda.' : g.link ? 'Si apre in una nuova scheda.' : '';
  if(g.link){ play.href = g.link; play.target = '_blank'; play.rel = 'noopener'; } else { play.href = '#gioco-' + g.id; play.removeAttribute('target'); }
  play.classList.toggle('off', !ok); play.querySelector('span').textContent = ok ? 'Gioca' : 'In arrivo';
  chips.forEach((b,i) => { b.classList.toggle('on', i === cur); if(i === cur) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); });
  const b = chips[cur]; rail.scrollTo({ left: b.offsetLeft - rail.clientWidth/2 + b.offsetWidth/2, behavior: first || calm ? 'auto' : 'smooth' });
  document.querySelectorAll('#modes a').forEach(a => { const on = a.dataset.m === g.mode; a.classList.toggle('on', on); if(on) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
  $('h-prev').disabled = cur === 0; $('h-next').disabled = cur === N - 1;
  if(!first){ const i = $('info'); i.classList.remove('pop'); void i.offsetWidth; i.classList.add('pop'); }
  thumb(g, flatC);
}
function go(i){
  i = clamp(i, 0, N - 1); target = i;
  if(calm) pos = i;
  if(i === cur) return;
  cur = i; try { localStorage.setItem('sg-last', G[i].id); } catch(_) {}
  fx('stop', 8); paint();
}
// GIOCA: i giochi interni si aprono dopo che la telecamera è entrata nello schermo; i link si aprono subito
function launch(){ if(!diving) play.click(); }
play.addEventListener('click', e => {
  const g = G[cur];
  if(!(g.link || g.url || g.view)){ e.preventDefault(); return; }
  fx('score', 30);
  if(g.link) return;
  e.preventDefault(); if(diving) return;
  if(!R || calm){ SG.openGame(g.id); return; }
  diving = true; hall.classList.add('dive');
  setTimeout(() => { SG.openGame(g.id); diving = false; dive = 0; hall.classList.remove('dive'); }, 620);
});
$('h-prev').addEventListener('click', () => go(cur - 1));
$('h-next').addEventListener('click', () => go(cur + 1));
const lastOf = {};
document.querySelectorAll('#modes a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault(); lastOf[G[cur].mode] = cur;
  if(G[cur].mode !== a.dataset.m) go(lastOf[a.dataset.m] ?? G.findIndex(g => g.mode === a.dataset.m));
}));
const covered = () => !!document.querySelector('.view.open,.player.open');
addEventListener('keydown', e => {
  if(covered() || e.target.matches('input,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key === 'ArrowLeft') go(cur - 1); else if(e.key === 'ArrowRight') go(cur + 1);
  else if((e.key === 'Enter' || e.key === ' ') && e.target === document.body){ e.preventDefault(); launch(); }
});
// #single e #multi portano nella zona giusta della sala
const zone = () => { const h = location.hash.slice(1); if((h === 'single' || h === 'multi') && G[cur].mode !== h) go(G.findIndex(g => g.mode === h)); };
addEventListener('hashchange', zone);

// trascinamento e tocco sulla sala
const stage = $('stage'); let drag = null;
stage.addEventListener('pointerdown', e => { if(diving || e.button) return; drag = { id: e.pointerId, x: e.clientX, p: pos, lx: e.clientX, lt: performance.now(), v: 0, moved: false }; try { stage.setPointerCapture(e.pointerId); } catch(_) {} });
stage.addEventListener('pointermove', e => {
  if(!drag || drag.id !== e.pointerId) return;
  const now = performance.now(), dx = e.clientX - drag.x; if(Math.abs(dx) > 8) drag.moved = true;
  drag.v = drag.v*.6 + (e.clientX - drag.lx)/Math.max(1, now - drag.lt)*.4; drag.lx = e.clientX; drag.lt = now;
  if(drag.moved) pos = clamp(drag.p - dx/step(), -.35, N - .65);
});
const drop = e => {
  if(!drag || drag.id !== e.pointerId) return; const d = drag; drag = null;
  if(d.moved){ const fresh = performance.now() - d.lt < 90 ? d.v : 0; let i = Math.round(pos - fresh*160/step()); if(i === Math.round(d.p) && Math.abs(fresh) > .35) i -= Math.sign(fresh); go(i); return; }
  if(e.type !== 'pointerup') return;
  const k = Math.round((e.clientX - centerX())/step()*.95); if(k) go(cur + k); else launch();
};
stage.addEventListener('pointerup', drop); stage.addEventListener('pointercancel', drop);
let wheelT = 0; stage.addEventListener('wheel', e => { e.preventDefault(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if(Math.abs(d) < 8 || performance.now() - wheelT < 260) return; wheelT = performance.now(); go(cur + Math.sign(d)); }, { passive: false });

// audio: lo stesso interruttore dei minigiochi
const snd = $('h-snd'), showSnd = () => { const m = window.SG_FX && window.SG_FX.isMuted(); snd.classList.toggle('off', !!m); snd.setAttribute('aria-label', m ? 'Attiva i suoni' : 'Togli i suoni'); };
snd.addEventListener('click', () => { $('mg-mute').click(); showSnd(); });
hall.addEventListener('pointerdown', () => window.SG_FX && window.SG_FX.unlock());
addEventListener('load', showSnd);

// ============================== 2. SALA 3D ==============================
let R = null;                 // { renderer, scene, camera, ... } quando il 3D è pronto
const SP = 1.2, GAP = .9, SCY = 1.24;
const X = []; G.forEach((g,i) => X.push(i ? X[i-1] + SP + (g.mode !== G[i-1].mode ? GAP : 0) : 0));
const xAt = p => { const i = clamp(Math.floor(p), 0, Math.max(0, N - 2)), f = p - i; return N < 2 ? 0 : X[i] + (X[i+1] - X[i])*f; };
let view = { w: 1, h: 1, cx: .5, cy: .5, rh: 1, rw: 1, dist: 5, px: 200 };
const step = () => R ? view.px*SP : Math.max(160, innerWidth*.5);
const centerX = () => view.cx || innerWidth/2;

function build(){
  const T = window.THREE, canvas = $('gl');
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(34, 1, .1, 40);
  const DARK = '#0b1b24'; scene.background = new T.Color(DARK); scene.fog = new T.Fog(DARK, 6.5, 15);
  const tex = (c, rep) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if(rep){ t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; } return t; };
  const col = h => new T.Color(h);
  const glowC = mkCanvas(128,128); { const c = glowC.getContext('2d'), g = c.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.25,'rgba(255,255,255,.42)'); g.addColorStop(.6,'rgba(255,255,255,.1)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0,0,128,128); }
  const glowT = tex(glowC);
  const add = (map, color, o) => new T.MeshBasicMaterial({ map, color, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, fog: false });

  // --- luci ---
  scene.add(new T.HemisphereLight('#ffe9cc', '#28506a', 1.5));
  const key = new T.DirectionalLight('#fff0d4', 2.1); scene.add(key, key.target);
  const rim = new T.DirectionalLight('#59c8ff', .9); scene.add(rim, rim.target);

  // --- ambiente: pareti delle due zone, pavimento a scacchi, lampade ---
  const x0 = X[0] - 7, x1 = X[N-1] + 7, nS = G.filter(g => g.mode === 'single').length;
  const border = nS && nS < N ? (X[nS-1] + X[nS])/2 : nS ? x1 : x0;
  const wallTex = (a, b, tileA, tileB) => { const c = mkCanvas(512,1024), k = c.getContext('2d');
    const g = k.createLinearGradient(0,0,0,620); g.addColorStop(0,b); g.addColorStop(1,a); k.fillStyle = g; k.fillRect(0,0,512,640);
    k.globalAlpha = .09; k.fillStyle = '#fff'; for(let i=0;i<4;i++) k.fillRect(i*128,0,64,600); k.globalAlpha = 1;
    k.fillStyle = tileB; k.fillRect(0,600,512,424); for(let y=0;y<7;y++) for(let x=0;x<8;x++){ k.fillStyle = tileA; k.fillRect(x*64+2,628+y*57,60,53); k.fillStyle = '#ffffff1c'; k.fillRect(x*64+2,628+y*57,60,9); }
    k.fillStyle = '#ffce5a'; k.fillRect(0,594,512,12); k.fillStyle = '#8a5a1e'; k.fillRect(0,606,512,8); k.fillStyle = '#0a0a12'; k.fillRect(0,1000,512,24); return c; };
  const wall = (xa, xb, c) => { const w = xb - xa, t = tex(c, true); t.repeat.set(w/1.7, 1); const m = new T.Mesh(new T.PlaneGeometry(w, 3.4), new T.MeshLambertMaterial({ map: t })); m.position.set((xa+xb)/2, 1.7, -.95); scene.add(m); };
  if(border > x0) wall(x0, border, wallTex('#c23b2a','#6e1520','#a82a24','#5a1018'));
  if(border < x1) wall(border, x1, wallTex('#17808a','#0c3b4c','#126a75','#08303c'));
  if(border > x0 && border < x1){ const p = new T.Mesh(new T.BoxGeometry(.3,3.4,.3), new T.MeshLambertMaterial({ color: '#f3d9a6' })); p.position.set(border,1.7,-.85); scene.add(p); }
  const floorC = mkCanvas(256,256); { const k = floorC.getContext('2d'); k.fillStyle = '#e8d3ad'; k.fillRect(0,0,256,256); k.fillStyle = '#1d2333'; k.fillRect(0,0,128,128); k.fillRect(128,128,128,128); k.strokeStyle = '#00000055'; k.lineWidth = 3; k.strokeRect(0,0,128,128); k.strokeRect(128,128,128,128); }
  const floorT = tex(floorC, true); floorT.repeat.set((x1-x0)/.9, 10);
  const floor = new T.Mesh(new T.PlaneGeometry(x1-x0, 9), new T.MeshLambertMaterial({ map: floorT, transparent: true, opacity: .74, color: '#8d93a8' }));
  floor.rotation.x = -Math.PI/2; floor.position.set((x0+x1)/2, 0, 3.5); floor.renderOrder = 2; scene.add(floor);

  // insegne al neon sul muro
  const neon = (txt, color, x, w) => { const c = mkCanvas(1024,200), k = c.getContext('2d'); k.textAlign = 'center'; k.textBaseline = 'middle'; let s = 118; do { k.font = `${s}px Bungee, Impact, sans-serif`; s -= 4; } while(k.measureText(txt).width > 900);
    k.lineJoin = 'round'; k.shadowColor = color; k.strokeStyle = color; k.lineWidth = 9; for(const b of [60,30,12]){ k.shadowBlur = b; k.strokeText(txt,512,104); } k.shadowBlur = 0; k.strokeStyle = '#fff'; k.lineWidth = 3; k.strokeText(txt,512,104);
    const m = new T.Mesh(new T.PlaneGeometry(w, w*200/1024), add(tex(c), '#fff', 1)); m.position.set(x, 2.27, -.9); scene.add(m); return m; };
  const signs = [];
  for(let i = 0; i < N; i += 1){ const nx = i + 1 < N && G[i+1].mode === G[i].mode; if(!nx || (G[i].mode === 'multi' && (i - nS) % 2)) continue; signs.push(neon(G[i].mode === 'single' ? 'Da solo' : 'Con gli amici', G[i].mode === 'single' ? '#ffb02e' : '#38e0ff', (X[i]+X[i+1])/2, 1.7)); }

  // lampadine che si rincorrono lungo la parete
  const bulbs = [0,1,2].map(k => { const p = []; for(let x = x0 + k*.17; x < x1; x += .51) if(Math.abs(x - border) > .2) p.push(x, 2.02, -.86); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p,3)); const m = new T.PointsMaterial({ map: glowT, size: .17, color: '#ffd98a', transparent: true, blending: T.AdditiveBlending, depthWrite: false }); scene.add(new T.Points(g, m)); return m; });
  // polvere nella luce
  const dustG = new T.BufferGeometry(), dN = 90, dP = new Float32Array(dN*3); for(let i=0;i<dN;i++){ dP[i*3] = (Math.random()-.5)*6; dP[i*3+1] = Math.random()*2.6; dP[i*3+2] = -.4 + Math.random()*2.6; } dustG.setAttribute('position', new T.BufferAttribute(dP,3));
  const dust = new T.Points(dustG, new T.PointsMaterial({ map: glowT, size: .035, color: '#ffe9c0', transparent: true, opacity: .55, blending: T.AdditiveBlending, depthWrite: false })); scene.add(dust);

  // --- forma del cabinato (profilo laterale: z in avanti, y in alto) ---
  const CW = .92, IN = CW - .1, side = new T.Shape();
  side.moveTo(-.42,.02); side.lineTo(.34,.02); side.lineTo(.36,.66); side.lineTo(.52,.76); side.quadraticCurveTo(.56,.80,.54,.87); side.quadraticCurveTo(.52,.92,.44,.95); side.bezierCurveTo(.24,1.02,.18,1.34,.30,1.50); side.quadraticCurveTo(.38,1.56,.39,1.62); side.lineTo(.39,1.84); side.quadraticCurveTo(.38,1.92,.28,1.93); side.lineTo(-.34,1.93); side.quadraticCurveTo(-.42,1.92,-.42,1.84); side.closePath();
  const sideG = new T.ExtrudeGeometry(side, { depth: .05, bevelEnabled: false, curveSegments: 10 }); { const u = sideG.attributes.uv, p = sideG.attributes.position; for(let i=0;i<u.count;i++) u.setXY(i, (p.getX(i)+.42)/.98, p.getY(i)/1.93); }
  sideG.rotateY(-Math.PI/2);
  const strip = (pts) => { const p = [], n = [], c = [], u = []; for(let i=0;i<pts.length-1;i++){ const [za,ya,sa] = pts[i], [zb,yb] = pts[i+1], sb = pts[i][3] ?? sa, w = IN/2, l = Math.hypot(zb-za,yb-ya), nz = (yb-ya)/l, ny = -(zb-za)/l; [[-w,ya,za,sa],[w,ya,za,sa],[w,yb,zb,sb],[-w,ya,za,sa],[w,yb,zb,sb],[-w,yb,zb,sb]].forEach(q => { p.push(q[0],q[1],q[2]); n.push(0,ny,nz); c.push(q[3],q[3],q[3]); u.push(0,0); }); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p,3)); g.setAttribute('normal', new T.Float32BufferAttribute(n,3)); g.setAttribute('color', new T.Float32BufferAttribute(c,3)); g.setAttribute('uv', new T.Float32BufferAttribute(u,2)); return g; };
  const bodyG = strip([[.31,0,.5],[.32,.66,.6,.4],[.48,.76,1],[.50,.82,1]]);
  const topG = strip([[.35,1.56,.9],[.35,1.88,.9],[.26,1.90,.8],[-.42,1.90,.8]]);
  const inkG = strip([[.50,.82,1],[.14,.945,1,.5],[.02,1.50,.4,.7],[.35,1.56,1]]);
  const onPlane = (w, h, za, ya, zb, yb, k, off) => { const g = new T.PlaneGeometry(w,h), a = Math.atan2(zb-za, yb-ya); g.rotateX(a); const l = Math.hypot(zb-za,yb-ya), nz = (yb-ya)/l, ny = -(zb-za)/l; g.translate(0, ya+(yb-ya)*k+ny*off, za+(zb-za)*k+nz*off); return g; };
  const bezelG = onPlane(.80,.55, .14,.945, .02,1.50, .50, .006), screenG = onPlane(.70,.485, .14,.945, .02,1.50, .5, .012), glassG = onPlane(.70,.485, .14,.945, .02,1.50, .5, .02);
  const marqG = new T.PlaneGeometry(IN,.30); marqG.translate(0,1.72,.362);
  const doorG = onPlane(IN-.02,.60, .31,0, .32,.66, .5, .008), panelG = onPlane(IN,.375, .50,.82, .14,.945, .5, .006);
  // comandi: leva e pulsanti
  const ctl = (two) => { const p = [], n = [], c = [], put = (g, h) => { g = g.toNonIndexed(); const k = col(h), a = g.attributes.position; p.push(...a.array); n.push(...g.attributes.normal.array); for(let i=0;i<a.count;i++) c.push(k.r,k.g,k.b); };
    const at = (g, x, z, up) => { const f = (.50 - z)/.36, y = .82 + .125*f; g.rotateX(.33); g.translate(x, y + up, z); return g; };
    const stick = (x, h) => { put(at(new T.CylinderGeometry(.045,.055,.014,20), x, .32, .01),'#15131f'); put(at(new T.CylinderGeometry(.010,.010,.11,10), x, .32, .06),'#c9ced8'); put(at(new T.SphereGeometry(.036,18,14), x, .335, .125),h); };
    const btn = (x, z, h) => { put(at(new T.CylinderGeometry(.031,.034,.014,20), x, z, .01),'#f4efe4'); put(at(new T.CylinderGeometry(.023,.024,.022,20), x, z, .018),h); };
    if(two){ stick(-.28,'#ff3b2e'); stick(.28,'#2f8bff'); btn(-.15,.30,'#ff3b2e'); btn(-.07,.27,'#ffd23f'); btn(.07,.27,'#ffd23f'); btn(.15,.30,'#2f8bff'); }
    else { stick(-.2,'#ff3b2e'); btn(.02,.33,'#ff3b2e'); btn(.11,.29,'#ffd23f'); btn(.21,.27,'#2ecf7a'); btn(.23,.36,'#2f8bff'); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p,3)); g.setAttribute('normal', new T.Float32BufferAttribute(n,3)); g.setAttribute('color', new T.Float32BufferAttribute(c,3)); return g; };
  const ctl1 = ctl(false), ctl2 = ctl(true), ctlM = new T.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: '#888' });

  // --- grafiche dipinte ---
  const sideArt = g => { const [a,b,d] = look(g), c = mkCanvas(256,512), k = c.getContext('2d'); k.fillStyle = a; k.fillRect(0,0,256,512);
    k.lineWidth = 26; [[b,0],[d,30],['#fff6e3',56]].forEach(([s,o]) => { k.strokeStyle = s; k.beginPath(); k.moveTo(-20,470-o); k.bezierCurveTo(150,430-o,60,250-o,290,190-o); k.stroke(); });
    k.save(); k.beginPath(); k.arc(112,150,74,0,7); k.fillStyle = '#fff6e3'; k.fill(); k.beginPath(); k.arc(112,150,66,0,7); k.clip(); const s = mkCanvas(320,240); thumb(g, s); k.drawImage(s, 12, 75, 200, 150); k.restore();
    const sh = k.createLinearGradient(0,0,0,512); sh.addColorStop(0,'#ffffff26'); sh.addColorStop(.5,'#0000'); sh.addColorStop(1,'#00000066'); k.fillStyle = sh; k.fillRect(0,0,256,512); return c; };
  const marqArt = g => { const [a,b,d] = look(g), c = mkCanvas(768,280), k = c.getContext('2d'); const q = k.createRadialGradient(384,140,20,384,140,420); q.addColorStop(0,a); q.addColorStop(1,d); k.fillStyle = q; k.fillRect(0,0,768,280);
    k.save(); k.translate(384,150); k.fillStyle = '#ffffff1f'; for(let i=0;i<20;i+=2){ k.beginPath(); k.moveTo(0,0); k.arc(0,0,500,i/20*6.283,(i+1)/20*6.283); k.fill(); } k.restore();
    const words = g.title.toUpperCase().split(' '); let L = [words.join(' ')]; if(L[0].length > 9 && words.length > 1){ let best = 1, bd = 99; for(let i=1;i<words.length;i++){ const m = Math.max(words.slice(0,i).join(' ').length, words.slice(i).join(' ').length); if(m < bd){ bd = m; best = i; } } L = [words.slice(0,best).join(' '), words.slice(best).join(' ')]; }
    k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; let s = L.length > 1 ? 116 : 150; const font = () => k.font = `${s}px Bungee, Impact, sans-serif`; font(); while(L.some(l => k.measureText(l).width > 690)){ s -= 4; font(); }
    L.forEach((l,i) => { const y = 146 + (i - (L.length-1)/2)*s*.98; k.strokeStyle = '#140f22'; k.lineWidth = s*.24; k.strokeText(l,384,y+7); k.strokeText(l,384,y); const f = k.createLinearGradient(0,y-s*.4,0,y+s*.4); f.addColorStop(0,'#ffffff'); f.addColorStop(.5,'#fff3c8'); f.addColorStop(1,'#ffc93a'); k.fillStyle = f; k.fillText(l,384,y); });
    k.strokeStyle = b; k.lineWidth = 12; k.strokeRect(6,6,756,268); return c; };
  const doorArt = g => { const [a,b,d] = look(g), c = mkCanvas(384,288), k = c.getContext('2d'); k.fillStyle = d; k.fillRect(0,0,384,288); k.fillStyle = a; k.beginPath(); k.moveTo(0,0); k.lineTo(384,0); k.lineTo(384,90); k.lineTo(192,170); k.lineTo(0,90); k.fill(); k.strokeStyle = b; k.lineWidth = 9; k.beginPath(); k.moveTo(-5,92); k.lineTo(192,174); k.lineTo(389,92); k.stroke();
    k.fillStyle = '#0d0b16'; k.beginPath(); k.roundRect(112,66,160,186,10); k.fill(); k.fillStyle = '#2b2838'; k.beginPath(); k.roundRect(118,72,148,174,8); k.fill(); k.fillStyle = '#14111f'; k.fillRect(136,176,112,54); k.strokeStyle = '#4b4760'; k.lineWidth = 3; k.strokeRect(136,176,112,54);
    [150,206].forEach(x => { const q = k.createRadialGradient(x+14,120,4,x+14,120,44); q.addColorStop(0,'#ff8a2eaa'); q.addColorStop(1,'#ff8a2e00'); k.fillStyle = q; k.fillRect(x-30,76,88,88); k.fillStyle = '#ff9b3a'; k.beginPath(); k.roundRect(x,96,28,46,5); k.fill(); k.fillStyle = '#3a1206'; k.fillRect(x+12,104,4,30); });
    const s = k.createLinearGradient(0,0,0,288); s.addColorStop(0,'#0006'); s.addColorStop(.18,'#0000'); s.addColorStop(1,'#0007'); k.fillStyle = s; k.fillRect(0,0,384,288); return c; };
  const panelArt = g => { const [a,b,d] = look(g), c = mkCanvas(256,112), k = c.getContext('2d'); k.fillStyle = '#17141f'; k.fillRect(0,0,256,112); k.fillStyle = d; k.beginPath(); k.moveTo(0,112); k.lineTo(0,40); k.quadraticCurveTo(128,90,256,40); k.lineTo(256,112); k.fill(); k.strokeStyle = b; k.lineWidth = 4; k.beginPath(); k.moveTo(0,40); k.quadraticCurveTo(128,90,256,40); k.stroke(); return c; };
  const bezelC = mkCanvas(256,176); { const k = bezelC.getContext('2d'); k.fillStyle = '#0c0a13'; k.fillRect(0,0,256,176); k.strokeStyle = '#2f2b3f'; k.lineWidth = 6; k.strokeRect(10,8,236,160); }
  const bezelM = new T.MeshLambertMaterial({ map: tex(bezelC) });
  const glassC = mkCanvas(256,176); { const k = glassC.getContext('2d'); const g = k.createLinearGradient(0,0,200,176); g.addColorStop(0,'rgba(255,255,255,.34)'); g.addColorStop(.32,'rgba(255,255,255,.07)'); g.addColorStop(.33,'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0,0,256,176); }
  const glassM = add(tex(glassC), '#fff', .7);
  const lineC = mkCanvas(4,4); { const k = lineC.getContext('2d'); k.fillStyle = '#000'; k.globalAlpha = .1; k.fillRect(0,0,4,2); }
  const inkM = new T.MeshPhongMaterial({ color: '#17141f', vertexColors: true, shininess: 40 });
  const poolG = new T.PlaneGeometry(2.3,2); poolG.rotateX(-Math.PI/2);
  const shadM = new T.MeshBasicMaterial({ map: glowT, color: '#000', transparent: true, opacity: .75, depthWrite: false });

  const mirror = new T.Group(); mirror.scale.y = -1; scene.add(mirror);
  const cabs = G.map((g,i) => {
    const [a,b] = look(g), o = new T.Group(), M = {};
    const sm = new T.MeshPhongMaterial({ map: tex(sideArt(g)), shininess: 60, specular: '#555' }); M.trim = new T.MeshBasicMaterial({ color: b });
    [-1,1].forEach(s => { const m = new T.Mesh(sideG, [sm, M.trim]); m.position.x = s < 0 ? -CW/2 + .05 : CW/2; o.add(m); });
    const bm = new T.MeshPhongMaterial({ color: a, vertexColors: true, shininess: 60, specular: '#444' });
    o.add(new T.Mesh(bodyG, bm), new T.Mesh(topG, bm), new T.Mesh(inkG, inkM), new T.Mesh(bezelG, bezelM));
    o.add(new T.Mesh(doorG, new T.MeshPhongMaterial({ map: tex(doorArt(g)), shininess: 50, specular: '#333' })), new T.Mesh(panelG, new T.MeshPhongMaterial({ map: tex(panelArt(g)), shininess: 60, specular: '#333' })));
    const sc = mkCanvas(320,240), st = tex(sc); st.generateMipmaps = false; st.minFilter = T.LinearFilter; M.scr = new T.MeshBasicMaterial({ map: st, fog: false }); o.add(new T.Mesh(screenG, M.scr), new T.Mesh(glassG, glassM));
    const mt = tex(marqArt(g)); mt.anisotropy = 4; M.marq = new T.MeshBasicMaterial({ map: mt }); o.add(new T.Mesh(marqG, M.marq));
    o.add(new T.Mesh(g.mode === 'multi' ? ctl2 : ctl1, ctlM));
    const r = o.clone(); mirror.add(r);
    M.halo = add(glowT, b, .5); const h = new T.Mesh(new T.PlaneGeometry(2.1,1.5), M.halo); h.position.set(0,1.72,-.3); o.add(h);
    const sh = new T.Mesh(poolG, shadM); sh.position.set(0,.004,.05); sh.scale.set(.85,1,.95); sh.renderOrder = 3; o.add(sh);
    M.pool = add(glowT, a, .5); const p = new T.Mesh(poolG, M.pool); p.position.set(0,.008,.95); p.renderOrder = 4; o.add(p);
    scene.add(o); return { o, r, M, sc, k: sc.getContext('2d'), st, last: -1 };
  });

  // lampada a sospensione sopra il cabinato scelto, con il suo cono di luce
  const lamp = new T.Group(), shade = new T.Mesh(new T.CylinderGeometry(.05,.24,.2,28,1,true), new T.MeshPhongMaterial({ color: '#d8342a', side: T.DoubleSide, shininess: 80 })), bulb = new T.Mesh(new T.SphereGeometry(.07,16,12), new T.MeshBasicMaterial({ color: '#fff2c4' }));
  bulb.position.y = -.07; const cord = new T.Mesh(new T.CylinderGeometry(.008,.008,2), new T.MeshBasicMaterial({ color: '#0a0a12' })); cord.position.y = 1.08;
  const coneC = mkCanvas(8,128); { const k = coneC.getContext('2d'), g = k.createLinearGradient(0,0,0,128); g.addColorStop(0,'rgba(255,255,255,.62)'); g.addColorStop(1,'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0,0,8,128); }
  const coneM = add(tex(coneC), '#ffdf9a', .3); coneM.side = T.DoubleSide; const cone = new T.Mesh(new T.CylinderGeometry(.2,1.0,2.3,36,1,true), coneM); cone.position.y = -1.22;
  const lg = new T.Sprite(new T.SpriteMaterial({ map: glowT, color: '#ffd98a', blending: T.AdditiveBlending, transparent: true, depthWrite: false })); lg.scale.set(.9,.9,1); lg.position.y = -.06; lamp.add(shade, bulb, cord, cone, lg); lamp.position.set(0,2.44,.62); scene.add(lamp);

  R = { T, renderer, scene, camera, key, rim, cabs, bulbs, signs, dust, lamp, mirror, floor, lineC, c: { a: col(look(G[cur])[0]) } };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); R = null; hall.classList.remove('ready'); hall.classList.add('flat'); });
}

// ============================== 3. CICLO DI DISEGNO ==============================
let dpr = Math.min(devicePixelRatio || 1, 2), slow = 0, frames = 0, on = 0;
function resize(){
  const w = hall.clientWidth, h = hall.clientHeight, r = stage.getBoundingClientRect(), b = hall.getBoundingClientRect();
  const wide = w > h*1.05;
  view.w = w; view.h = h; view.rh = r.height; view.cx = r.left - b.left + r.width/2; view.cy = r.top - b.top + r.height/2;
  // quanti pixel vale un metro alla distanza del cabinato scelto
  view.px = Math.min(r.height/(wide ? 2.16 : 2.2), r.width*.66/.95);
  if(!R) return;
  R.renderer.setPixelRatio(dpr); R.renderer.setSize(w, h, false);
  R.camera.aspect = w/h; view.dist = h/view.px/2/Math.tan(R.camera.fov*Math.PI/360);
  R.camera.setViewOffset(w, h, w/2 - view.cx, h/2 - view.cy, w, h);
}
const tmp = { v: null };
function drawScreen(c, i, t){
  const f = SCR[G[i].id], k = c.k; k.save();
  if(f) f(k, t); else { k.fillStyle = look(G[i])[2]; k.fillRect(0,0,320,240); }
  k.restore(); k.fillStyle = tmp.p || (tmp.p = k.createPattern(R.lineC,'repeat')); k.fillRect(0,0,320,240);
  const v = k.createRadialGradient(160,120,110,160,120,215); v.addColorStop(0,'#0000'); v.addColorStop(1,'#000a'); k.fillStyle = v; k.fillRect(0,0,320,240);
  c.st.needsUpdate = true;
}
let prev = 0, raf = 0;
function frame(now){
  raf = 0; if(!R || covered() || document.hidden) return;
  raf = requestAnimationFrame(frame);
  const raw = now - prev, dt = Math.min(.05, raw/1000 || .016); prev = now;
  // telefoni lenti: si abbassa la risoluzione, poi si tolgono i riflessi
  if(raw < 200 && ++frames > 20){ slow = slow*.95 + raw*.05; if(frames > 80 && slow > 26){ frames = 0; slow = 0; if(dpr > 1){ dpr = Math.max(1, dpr*.7); resize(); } else R.mirror.visible = false; } }
  render(now/1000, dt);
}
function render(t, dt){
  on = Math.min(1, on + dt/(calm ? .01 : 1.5));
  if(!drag){ vel += (target - pos)*110*dt; vel *= Math.exp(-17*dt); pos += vel*dt; if(Math.abs(target-pos) < .0005 && Math.abs(vel) < .001){ pos = target; vel = 0; } } else vel = 0;
  dive = diving ? Math.min(1, dive + dt/.58) : 0;
  const { camera, cabs } = R, z = smooth(dive), cx = xAt(pos), T = t*(calm ? 0 : 1);
  cabs.forEach((c,i) => {
    const d = i - pos, ad = Math.abs(d), f = smooth(1 - ad), vis = ad < 4.2; c.o.visible = c.r.visible = vis; if(!vis) return;
    const lit = on >= 1 ? 1 : smooth((on*1.7 - .12*Math.min(ad,4) - .15)*3)*(on < .75 && Math.sin(t*61 + i*9) > .72 ? .35 : 1);
    c.o.position.set(X[i], 0, f*.62); c.o.rotation.y = -clamp(d,-1,1)*.5 + (1-z)*f*Math.sin(T*.55)*.13;
    c.r.position.copy(c.o.position); c.r.rotation.copy(c.o.rotation);
    const br = (.42 + .58*f)*lit; c.M.scr.color.setScalar(br*1.2); c.M.marq.color.setScalar((.5 + .5*f)*lit);
    c.M.trim.color.set(look(G[i])[1]).multiplyScalar((.4 + f*(.6 + .15*Math.sin(T*4)))*lit); c.M.halo.opacity = (.10 + .34*f)*lit; c.M.pool.opacity = (.10 + .5*f)*lit;
    if(ad < 2.6){ const every = ad < .6 ? 0 : .11; if(c.last < 0 || (!calm && t - c.last > every)){ drawScreen(c, i, calm ? 1.35 : t + i*1.3); c.last = t; } }
  });
  const ch = Math.floor(T*4)%3; R.bulbs.forEach((m,k) => { m.opacity = (k === ch ? 1 : .32)*on; });
  R.signs.forEach((m,i) => { m.visible = view.w > view.h; m.material.opacity = on < 1 ? (Math.sin(t*47+i*3) > 0 ? on : on*.3) : (Math.sin(T*1.3+i*5) > .995 ? .45 : 1); });
  R.dust.position.set(cx, (T*.03)%.3, 0); R.lamp.position.x = cx; R.lamp.rotation.z = clamp(-vel*.035,-.3,.3) + Math.sin(T*.9)*.012; R.lamp.visible = z < .5;
  R.key.position.set(cx + 1.2, 4, 4.5); R.key.target.position.set(cx, .9, 0); R.rim.position.set(cx - 4, 2.2, 1.5); R.rim.target.position.set(cx, 1, 0);
  R.key.intensity = 2.1*smooth(on*1.2);
  const cz = .66 + .1, intro = 1 - smooth(on), D = view.dist*(1 + intro*.16);
  // in partenza la telecamera guarda il centro del cabinato; col tasto GIOCA entra nello schermo
  const ty = 1.02 + (SCY - 1.02)*z, dist = D*(1-z) + .42*z, up = .13*(1-z) + .20*z, sway = (1-z)*Math.sin(T*.35)*.05;
  camera.position.set(cx + sway + clamp(vel*.02,-.2,.2), ty + dist*Math.sin(up), cz + dist*Math.cos(up)); camera.lookAt(cx, ty, cz);
  if(z){ camera.setViewOffset(view.w, view.h, (view.w/2-view.cx)*(1-z), (view.h/2-view.cy)*(1-z), view.w, view.h); tmp.z = 1; } else if(tmp.z){ tmp.z = 0; resize(); }
  R.renderer.render(R.scene, camera);
}
function wake(){ if(R && !raf && !covered() && !document.hidden){ prev = performance.now(); frames = 0; raf = requestAnimationFrame(frame); } }

let loading = false;
function load(){
  if(loading || covered()) return; loading = true;
  const s = document.createElement('script'); s.src = 'three.min.js' + VQ;
  const flat = () => { R = null; hall.classList.add('flat'); };
  s.onerror = flat;
  s.onload = async () => {
    try { await Promise.race([document.fonts.load('40px Bungee'), new Promise(r => setTimeout(r, 2500))]); } catch(_) {}
    try { build(); chips.forEach((b,i) => thumb(G[i], b._c)); resize(); render(performance.now()/1000, .001); hall.classList.add('ready'); wake(); } catch(e){ console.warn('Sala 3D non disponibile', e); flat(); }
  };
  document.head.append(s);
}
chips.forEach((b,i) => thumb(G[i], b._c)); paint(true); zone();
new ResizeObserver(() => { resize(); wake(); }).observe(hall);
new ResizeObserver(resize).observe(stage);
document.addEventListener('visibilitychange', wake);
// quando un gioco si apre la sala si ferma, quando si chiude riparte (chi arriva da un invito non la scarica nemmeno)
const mo = new MutationObserver(() => { if(!covered()){ hall.inert = false; showSnd(); load(); wake(); } else hall.inert = true; });
document.querySelectorAll('.view,.player').forEach(v => mo.observe(v, { attributes: true, attributeFilter: ['class'] }));
setTimeout(() => { hall.inert = covered(); load(); }, 60);
window.SG_HALL = { go, get cur(){ return cur; }, get running(){ return !!raf; }, step(t){ if(raf) cancelAnimationFrame(raf); raf = 0; on = 1; pos = target; vel = 0; render(t, .016); }, get R(){ return R; } };   // per le prove automatiche
})();
