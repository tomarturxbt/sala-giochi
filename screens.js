// =====================================================================
// SALA GIOCHI – schermi dei cabinati
// Ogni gioco ha una piccola scena animata (come la "demo" dei veri cabinati).
// SG_SCREENS[id](c, t): disegna il fotogramma al secondo t su un canvas 320x240.
// Per un gioco nuovo basta aggiungere una funzione con il suo id; senza, si vede solo il titolo.
// =====================================================================
(() => {
const W = 320, H = 240, TAU = Math.PI*2;
const INK = '#141026';
const rect = (c,x,y,w,h,f) => { c.fillStyle = f; c.fillRect(x,y,w,h); };
const circ = (c,x,y,r,f) => { c.fillStyle = f; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); };
const ell = (c,x,y,a,b,f,rot=0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x,y,a,b,rot,0,TAU); c.fill(); };
const rr = (c,x,y,w,h,r,f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); };
const poly = (c,p,f) => { c.fillStyle = f; c.beginPath(); p.forEach((q,i) => i ? c.lineTo(q[0],q[1]) : c.moveTo(q[0],q[1])); c.closePath(); c.fill(); };
const line = (c,p,s,w) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); p.forEach((q,i) => i ? c.lineTo(q[0],q[1]) : c.moveTo(q[0],q[1])); c.stroke(); };
const grad = (c,y0,y1,a,b) => { const g = c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,a); g.addColorStop(1,b); return g; };
const text = (c,s,x,y,size,f,al='center') => { c.font = `${size}px Bungee, Impact, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = size/4; c.strokeText(s,x,y); c.fillStyle = f; c.fillText(s,x,y); };
const mod = (a,b) => ((a % b) + b) % b;
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x*x*(3 - 2*x);

const S = {};

S['topolino-goloso'] = (c,t) => {
  rect(c,0,0,W,H,grad(c,0,180,'#ffb545','#ffe59a'));
  circ(c,250,62,30,'#fff3c4');
  for(let k=0;k<2;k++){ const s = k ? 34 : 14, y = k ? 190 : 168; for(let i=-1;i<5;i++){ const x = i*110 - mod(t*s,110); ell(c,x+55,y,72,k?46:56, k ? '#e88b2d' : '#f7a83c'); } }
  rect(c,0,182,W,58,'#b5532a'); rect(c,0,182,W,7,'#ffd23f');
  for(let i=0;i<8;i++) rect(c, i*50 - mod(t*110,50), 200, 26, 6, '#8f3d1e');
  // formaggi in arrivo: spariscono quando il topolino li mangia
  const cheese = (x,y) => { poly(c,[[x-15,y+9],[x+15,y+9],[x+15,y-3],[x-6,y-13]],'#ffd93b'); poly(c,[[x-15,y+9],[x+15,y+9],[x+15,y+1],[x-15,y+3]],'#f0a81c'); circ(c,x+5,y-2,2.6,'#c97f0c'); circ(c,x-3,y+4,2,'#c97f0c'); };
  const jump = Math.abs(Math.sin(t*2.2)), my = 160 - jump*48;
  for(let i=0;i<4;i++){ const x = 360 - mod(t*110 + i*100, 400); if(x > 116) cheese(x, i%2 ? 112 : 160); }
  const cx = 420 - mod(t*110, 520);
  if(cx > -30){ c.strokeStyle = '#5b2a1a'; c.lineWidth = 3; c.strokeRect(cx-16,150,32,32); for(let i=1;i<4;i++) line(c,[[cx-16+i*8,150],[cx-16+i*8,182]],'#5b2a1a',2.5); }
  ell(c,86,182,26*(1-jump*.4),5,'#0004');
  c.save(); c.translate(86,my); c.rotate(-.12*Math.cos(t*4.4));
  line(c,[[-24,8],[-40,2+Math.sin(t*9)*5],[-52,-8]],'#e58fa0',4);
  const st = Math.sin(t*16)*7; ell(c,-10+st,19,8,5,'#e58fa0'); ell(c,12-st,19,8,5,'#e58fa0');
  ell(c,0,4,29,18,'#8d8fa8'); ell(c,3,9,20,11,'#c9cbdb');
  circ(c,8,-17,12,'#8d8fa8'); circ(c,8,-17,7.5,'#f5a9b8'); circ(c,28,-15,10,'#8d8fa8'); circ(c,28,-15,6,'#f5a9b8');
  ell(c,24,-1,17,14,'#a5a7bd'); circ(c,41,1,4,'#ff6f86'); circ(c,27,-5,4,'#fff'); circ(c,28.5,-5,2.4,INK);
  c.restore();
  text(c,'x '+(10 + Math.floor(mod(t,20)*2)),28,24,18,'#fff','left');
};

S['il-cameriere'] = (c,t) => {
  const sw = Math.sin(t*.7)*10;
  rect(c,0,0,W,110,grad(c,0,110,'#ff9d6b','#ffe0a3')); circ(c,232-sw,70,20,'#fff6d8');
  poly(c,[[-20-sw*.4,112],[50-sw*.4,52],[104-sw*.4,92],[166-sw*.4,42],[236-sw*.4,94],[290-sw*.4,60],[350,112]],'#7a6aa8');
  poly(c,[[-20-sw*.6,114],[70-sw*.6,84],[150-sw*.6,108],[260-sw*.6,80],[350,114]],'#54508c');
  rect(c,0,108,W,48,grad(c,108,156,'#ffb97f','#3a8fb5'));
  for(let i=0;i<9;i++) rect(c,190-sw+Math.sin(t*2+i)*8,112+i*5,40-i*2,2,'#fff2c8');
  rect(c,0,150,W,90,grad(c,150,240,'#d9b68c','#a97a50'));
  for(let i=-4;i<9;i++) line(c,[[160+(i-2)*34-sw,150],[160+(i-2)*96-sw*2,240]],'#0002',2);
  line(c,[[0,132],[W,132]],'#fff',4); for(let i=0;i<14;i++) line(c,[[i*26-mod(sw,26),132],[i*26-mod(sw,26),156]],'#fff',3);
  const guest = (x,col,hair,ph) => { x -= sw*1.4; ell(c,x,196,30,7,'#0003'); rr(c,x-15,146,30,38,12,col); circ(c,x,134,13,'#f2c39b'); c.fillStyle = hair; c.beginPath(); c.arc(x,131,14,Math.PI,0); c.fill(); circ(c,x-4,135,1.8,INK); circ(c,x+5,135,1.8,INK); const a = -1.1+Math.sin(t*7+ph)*.35; line(c,[[x+12,156],[x+12+Math.cos(a)*24,156+Math.sin(a)*24]],'#f2c39b',6); ell(c,x,184,34,9,'#fff'); ell(c,x,181,34,9,'#e63b2e'); rect(c,x-3,186,6,22,'#6b4a30'); };
  guest(70,'#1fb5a8','#5a2f1c',0); guest(262,'#ff6fa8','#2a1a14',2);
  const by = Math.sin(t*3)*3, bx = 160+Math.sin(t*1.4)*10;
  poly(c,[[bx+14,240],[bx+40,240],[bx+22,214],[bx+4,214]],'#fff'); ell(c,bx,214+by,82,14,'#6e7488'); ell(c,bx,210+by,82,13,'#cfd5e3');
  ell(c,bx-34,203+by,32,10,'#e8a23c'); ell(c,bx-34,201+by,27,8,'#ffd75c'); [[-46,200],[-32,203],[-24,198]].forEach(p => ell(c,bx+p[0],p[1]+by,4.5,2.6,'#e0352b'));
  poly(c,[[bx+16,208+by],[bx+40,208+by],[bx+44,186+by],[bx+12,186+by]],'#e63b2e'); for(let i=0;i<6;i++) rect(c,bx+15+i*4.6,172+by+(i%2)*4,3.4,16,'#ffd23f');
  poly(c,[[bx+53,178+by],[bx+73,178+by],[bx+69,206+by],[bx+57,206+by]],'#ff7a2e'); circ(c,bx+70,178+by,6,'#ffb62e');
  const h = mod(t,3); if(h < 1.6){ c.globalAlpha = 1 - h/1.6; text(c,'+1 mancia',bx,150 - h*22,15,'#ffd23f'); c.globalAlpha = 1; }
};

S.memory = (c,t) => {
  const col = ['#e63b2e','#ffd23f','#1fb5a8','#4fc3f7','#ff6fa8','#8a4fff'], deck = [0,3,1,4,2,5,4,0,5,2,3,1];
  rect(c,0,0,W,H,grad(c,0,H,'#a4201c','#5e0f1e'));
  for(let i=0;i<9;i++) for(let j=0;j<7;j++) if((i+j)%2) rect(c,i*40-20,j*40-20,40,40,'#ffffff0a');
  const T = mod(t,14.4), step = Math.floor(T/2), q = T - step*2;
  const pair = [];
  for(let k=0;k<6;k++) pair.push(deck.map((d,i) => d === k ? i : -1).filter(i => i >= 0));
  deck.forEach((d,i) => {
    const mine = pair[step] && pair[step].includes(i), second = mine && pair[step][1] === i;
    let up = d < step ? 1 : mine ? ease((q - (second ? .7 : .1))/.35) : 0;
    if(step >= 6) up = 1 - ease((T - 13.4)/.5);
    const x = 58 + (i%4)*68, y = 48 + Math.floor(i/4)*72, k = Math.cos(up*Math.PI), won = mine && q > 1.15 ? Math.sin((q-1.15)*8)*4*(2-q) : 0;
    c.save(); c.translate(x,y-won); c.scale(Math.max(.04,Math.abs(k)),1);
    rr(c,-25,-29,54,64,9,'#0005'); rr(c,-27,-32,54,64,9,'#fff4df');
    if(k > 0){ rr(c,-23,-28,46,56,6,'#241a45'); circ(c,0,0,11,'#ffd23f'); circ(c,0,0,5,'#241a45'); }
    else { rr(c,-23,-28,46,56,6,col[d]); c.fillStyle = '#ffffff40'; c.beginPath(); c.moveTo(-23,-28); c.lineTo(10,-28); c.lineTo(-23,14); c.fill(); }
    c.restore();
  });
};

const track = a => [160 + Math.cos(a)*112, 122 + Math.sin(a)*70 + Math.sin(a*2)*12];
S.racers = (c,t) => {
  rect(c,0,0,W,H,'#3f9b46'); for(let i=0;i<10;i++) rect(c,i*32,0,16,H,'#48a84f');
  const path = w => s => { c.strokeStyle = s; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); for(let i=0;i<=60;i++){ const p = track(i/60*TAU); i ? c.lineTo(...p) : c.moveTo(...p); } c.stroke(); };
  path(62)('#f6f1e4'); c.setLineDash([12,12]); path(62)('#e63b2e'); c.setLineDash([]); path(50)('#4a4a57'); c.setLineDash([9,13]); path(2)('#ffffffa0'); c.setLineDash([]);
  for(let i=0;i<10;i++) rect(c,154+(i%2)*6,165+Math.floor(i/2)*9+4,6,4.5,'#fff');
  [[160,112,17],[128,122,12],[194,124,13],[18,20,15],[300,24,17],[302,214,15],[22,216,17]].forEach(p => { circ(c,p[0]+3,p[1]+4,p[2],'#0003'); circ(c,p[0],p[1],p[2],'#1f7a3a'); circ(c,p[0]-3,p[1]-4,p[2]*.6,'#57c063'); });
  ['#e63b2e','#4fc3f7','#ffd23f','#ff6fa8'].forEach((col,i) => {
    const a = t*1.25 - i*.42 + Math.sin(t*.8+i*2)*.22, p = track(a), n = track(a+.03), r = Math.atan2(n[1]-p[1],n[0]-p[0]), off = (i%2 ? 11 : -11);
    for(let k=1;k<5;k++){ const s = track(a-k*.07); circ(c,s[0]-Math.sin(r)*off,s[1]+Math.cos(r)*off,5-k*.8,`rgba(255,255,255,${.28-k*.055})`); }
    c.save(); c.translate(p[0]-Math.sin(r)*off,p[1]+Math.cos(r)*off); c.rotate(r + Math.sin(t*3+i)*.08);
    rr(c,-14,-7,30,18,5,'#0004'); [[-11,-11],[6,-11],[-11,7],[6,7]].forEach(q => rr(c,q[0],q[1],8,5,2,INK));
    rr(c,-16,-9,32,18,6,col); rr(c,-6,-6.5,12,13,4,INK); rr(c,1,-5,4,10,2,'#bfeaff'); rect(c,-16,-2,10,4,'#fff'); rect(c,13,-7,3,4,'#fff6c0'); rect(c,13,3,3,4,'#fff6c0');
    c.restore();
  });
  text(c,'GIRO '+(1+Math.floor(mod(t/5,3)))+'/3',160,18,15,'#fff');
};

S.pong = (c,t) => {
  rect(c,0,0,W,H,grad(c,0,H,'#0a0a30','#2c1160'));
  for(let i=0;i<50;i++){ const x = mod(i*73.7 - t*(4+i%3*5),W); c.globalAlpha = .4+.6*Math.abs(Math.sin(t*2+i)); rect(c,x,(i*47.3)%H,1+i%2,1+i%2,'#fff'); } c.globalAlpha = 1;
  circ(c,250,196,54,'#d9544f'); c.save(); c.beginPath(); c.arc(250,196,54,0,TAU); c.clip(); circ(c,270,212,56,'#8f2b4d'); ell(c,232,178,16,5,'#ff8d6e',-.3); c.restore();
  c.save(); c.translate(250,196); c.rotate(-.35); c.strokeStyle = '#ffd98a'; c.lineWidth = 5; c.beginPath(); c.ellipse(0,0,86,16,0,-.35,Math.PI+.35); c.stroke(); c.restore();
  c.setLineDash([8,10]); line(c,[[160,8],[160,232]],'#ffffff50',3); c.setLineDash([]);
  const tri = (v,p) => { const m = mod(v,2*p); return m < p ? m : 2*p - m; };
  const bx = 48 + tri(t*170,224), byy = u => 34 + tri(u*97+30,172), by = byy(t);
  for(let k=1;k<9;k++) circ(c,48+tri((t-k*.018)*170,224),byy(t-k*.018),7-k*.6,`rgba(120,240,255,${.4-k*.045})`);
  circ(c,bx,by,8,'#fff'); circ(c,bx,by,5,'#7ff3ff');
  const ufo = (x,y,col,d) => { ell(c,x,y,11,34,col); ell(c,x-d*3,y,5,26,'#ffffff50'); ell(c,x-d*7,y,8,15,'#bff2ff'); circ(c,x-d*8,y,5,'#59d86b'); circ(c,x-d*8+d*2,y-2,1.6,INK); circ(c,x-d*8+d*2,y+2,1.6,INK); for(let i=-1;i<2;i++) circ(c,x+d*5,y+i*17,2.6,Math.floor(t*5+i)%2 ? '#ffd23f' : '#fff'); };
  ufo(32, 120+(by-120)*(bx<190?.95:.5), '#ff4a3d', 1); ufo(288, 120+(by-120)*(bx>130?.95:.5), '#2f8bff', -1);
  text(c,'3',124,28,26,'#ff7a6e'); text(c,'2',196,28,26,'#79b6ff');
};

S.timer = (c,t) => {
  const cy = mod(t,7), run = Math.min(cy,5.02), stop = cy > 5.02;
  rect(c,0,0,W,H,'#ff8a2b'); c.save(); c.translate(160,130); c.rotate(t*.12); for(let i=0;i<12;i++) if(i%2) poly(c,[[0,0],[Math.cos(i/12*TAU)*300,Math.sin(i/12*TAU)*300],[Math.cos((i+1)/12*TAU)*300,Math.sin((i+1)/12*TAU)*300]],'#ffa544'); c.restore();
  const sh = stop && cy < 5.4 ? Math.sin(cy*90)*3 : 0;
  c.save(); c.translate(160+sh,132);
  rr(c,-13,-108,26,20,5,'#8f2413'); c.save(); c.rotate(.65); rr(c,-8,-104,16,14,4,'#8f2413'); c.restore();
  circ(c,5,7,88,'#0003'); circ(c,0,0,88,'#c1301f'); circ(c,-3,-4,83,'#ef5239'); circ(c,0,0,72,'#fff6e3');
  for(let i=0;i<60;i++){ const a = i/60*TAU, b = i%5 ? 65 : 58; line(c,[[Math.cos(a)*b,Math.sin(a)*b],[Math.cos(a)*68,Math.sin(a)*68]],INK,i%5?1:3); }
  c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(0,0); c.arc(0,0,54,-Math.PI/2,-Math.PI/2+run/10*TAU); c.fill();
  const a = -Math.PI/2 + run/10*TAU; line(c,[[-Math.cos(a)*14,-Math.sin(a)*14],[Math.cos(a)*56,Math.sin(a)*56]],INK,6); circ(c,0,0,9,INK); circ(c,0,0,4,'#ffd23f');
  c.restore();
  rr(c,98,184,124,40,10,INK); const hide = run > 2.2 && !stop; c.font = '26px Bungee, Impact'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = stop ? '#7dff9a' : '#ffd23f'; c.fillText(hide ? '?.??' : run.toFixed(2),160,206);
  if(stop) text(c,'PRECISO!',160,34,32,'#fff');
};

S.lights = (c,t) => {
  const cy = mod(t,6.4), n = Math.min(5,Math.floor(cy/.7)), out = cy > 4.4;
  rect(c,0,0,W,H,grad(c,0,150,'#191338','#e0563f')); for(let i=0;i<14;i++) rect(c,i*24,104-(i*37%30),22,60,'#120d28');
  poly(c,[[120,146],[200,146],[370,240],[-50,240]],'#3b3848'); rect(c,0,144,W,3,'#6b5a78');
  for(let i=0;i<5;i++){ const k = mod(i/5 + (out ? (cy-4.4)*1.6 : 0),1), y = 146 + k*k*94; rect(c,160-1-k*4,y,2+k*8,3+k*14,'#fff'); }
  rect(c,40,0,6,44,'#0c0a18'); rect(c,274,0,6,44,'#0c0a18'); rr(c,20,38,280,62,14,'#0c0a18'); rr(c,24,42,272,54,11,'#26233a');
  for(let i=0;i<5;i++){ const on = !out && i < n, x = 56+i*52; if(on){ const g = c.createRadialGradient(x,69,8,x,69,40); g.addColorStop(0,'#ff4a3daa'); g.addColorStop(1,'#ff4a3d00'); c.fillStyle = g; c.fillRect(x-40,29,80,80); } circ(c,x,69,20,'#0c0a18'); circ(c,x,69,17,on ? '#ff3b2e' : '#40141c'); if(on) ell(c,x-5,62,6,4,'#ffb0a0',-.5); }
  const z = out ? ease((cy-4.4)/1.1) : 0;
  [['#4fc3f7',-1],['#ffd23f',1]].forEach(([col,d],i) => { const adv = z*(i ? 1 : .8), s = 1 - adv*.72, x = 160 + d*66*s, y = 214 - adv*62; c.save(); c.translate(x,y + (out ? 0 : Math.sin(t*40+i)*.8)); c.scale(s,s);
    ell(c,0,18,46,7,'#0006'); rr(c,-46,-4,20,24,5,INK); rr(c,26,-4,20,24,5,INK); rr(c,-32,-14,64,30,9,col); rr(c,-42,-30,84,9,4,INK); rect(c,-28,-22,5,12,INK); rect(c,23,-22,5,12,INK); circ(c,0,-14,11,'#fff'); rect(c,-10,-16,20,5,INK); rr(c,-10,2,20,8,3,cy*8%1>.5&&!out?'#ff3b2e':'#7a1420');
    if(out && z < 1) poly(c,[[-8,12],[8,12],[0,24+Math.random()*12]],'#ffb62e'); c.restore(); });
  if(out && cy < 5.9) text(c,'VIA!',160,132,38,'#ffd23f');
};

S.pigs = (c,t) => {
  rect(c,0,0,W,H,grad(c,0,190,'#58bff0','#d6f4ff'));
  [[40,36,1],[180,60,.8],[270,28,1.1]].forEach(([x,y,s],i) => { x = mod(x+t*7*(1+i*.3),400)-40; ell(c,x,y,28*s,11*s,'#fff'); ell(c,x-13*s,y-7*s,14*s,11*s,'#fff'); ell(c,x+9*s,y-9*s,16*s,13*s,'#fff'); });
  poly(c,[[0,190],[0,140],[60,120],[130,160],[190,190]],'#4bb36a');
  rect(c,16,70,12,130,'#8a5a30'); rect(c,46,70,12,130,'#8a5a30'); for(let i=0;i<6;i++) rect(c,20,84+i*18,34,5,'#c08a4e');
  const cy = mod(t,3), fly = ease((cy-.7)/.05)*Math.min(1,Math.max(0,(cy-.7)/1.1)), bend = cy < .7 ? Math.sin(cy*13)*4 : 0;
  c.strokeStyle = '#e63b2e'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(14,70); c.quadraticCurveTo(70,68,104,72+bend); c.stroke();
  const px = 96 + fly*124, py = 54 + bend - Math.sin(fly*Math.PI)*42 + fly*fly*140;
  rect(c,0,190,W,50,grad(c,190,240,'#1d8fd1','#0c4f94'));
  const rx = 220; [['#e63b2e',44,11],['#fff',32,8],['#e63b2e',19,5],['#ffd23f',8,2.4]].forEach(q => ell(c,rx,203+Math.sin(t*3)*2,q[1],q[2],q[0]));
  if(cy < 1.8){ c.save(); c.translate(px,py); c.rotate(fly*6.8); ell(c,0,0,24,18,'#ff94b4'); ell(c,3,6,16,9,'#ffb9cf'); poly(c,[[6,-14],[10,-26],[18,-13]],'#e66a92'); poly(c,[[-6,-15],[-3,-27],[5,-16]],'#e66a92'); ell(c,20,0,8,9,'#ff6f9c'); circ(c,21,-3,1.8,'#a3305c'); circ(c,21,3,1.8,'#a3305c'); circ(c,9,-6,4,'#fff'); circ(c,10,-6,2.2,INK); line(c,[[-23,-2],[-30,-6],[-27,2],[-34,0]],'#e66a92',3); rr(c,-2,-12,18,5,2,'#2f6bd6'); c.restore(); }
  else { const k = (cy-1.8)/1.2; for(let i=0;i<14;i++){ const a = -Math.PI*(i+.5)/14, v = 58+(i*31%30); circ(c,rx+Math.cos(a)*v*k,198+Math.sin(a)*v*1.6*k+130*k*k,4.5*(1-k*.7),i%3?'#e8fbff':'#8fdcff'); } text(c,'+100',rx-10,128-k*26,26,'#ffd23f'); }
  c.strokeStyle = '#ffffff90'; c.lineWidth = 2; for(let i=0;i<8;i++){ const x = mod(i*48+t*14,360)-20, y = 214+(i%3)*8; c.beginPath(); c.arc(x,y,9,.2*Math.PI,.8*Math.PI); c.stroke(); }
};

S.sushi = (c,t) => {
  rect(c,0,0,W,H,'#d99a5b'); for(let i=0;i<8;i++) rect(c,0,i*32,W,2,'#b97a3f'); for(let i=0;i<9;i++) rect(c,(i*83)%300,i*28+12,60,1.5,'#c98a4c');
  rect(c,0,72,W,104,'#0003'); rect(c,0,68,W,100,'#8c8fa6'); rect(c,0,74,W,88,'#2b2a40');
  for(let i=0;i<10;i++){ const x = i*40 - mod(t*52,40); line(c,[[x+10,74],[x-2,118],[x+10,162]],'#45445f',3); }
  const g = mod(t,3.2), sp = 52, span = 105, base = mod(t*sp,span*4);
  for(let i=0;i<5;i++){
    const abs = Math.floor((t*sp)/span) + i, kind = mod(abs,4), x = i*span - mod(t*sp,span) + 20; let y = 116;
    ell(c,x+3,y+6,36,24,'#0005'); ell(c,x,y,36,24,['#e63b2e','#4fc3f7','#ffd23f','#1fb5a8'][kind]); ell(c,x,y-2,30,19,'#fff6e6'); y -= 7;
    if(kind === 0){ rr(c,x-21,y-8,42,20,9,'#fff'); rr(c,x-24,y-13,48,17,8,'#ff7d4a'); for(let k=0;k<4;k++) line(c,[[x-16+k*11,y-11],[x-20+k*11,y+1]],'#ffc3a0',3); }
    else if(kind === 1){ [-13,13].forEach(d => { circ(c,x+d,y,13,'#17251f'); circ(c,x+d,y-2,10,'#fff'); circ(c,x+d,y-2,4.6,'#e63b2e'); }); }
    else if(kind === 2){ rr(c,x-21,y-8,42,20,9,'#fff'); rr(c,x-23,y-14,46,17,6,'#ffd23f'); rect(c,x-5,y-14,10,26,'#17251f'); }
    else { rr(c,x-15,y-10,30,24,7,'#17251f'); ell(c,x,y-10,15,8,'#c73a1a'); for(let k=0;k<7;k++) circ(c,x-9+k*3,y-11+(k%2)*4,3,'#ff7a2e'); }
  }
  const stick = (x,down,col,flip) => { c.save(); c.translate(x, flip ? 240 : 0); c.scale(1, flip ? -1 : 1); const y = 20 + down*80, o = 11 - down*5; [-1,1].forEach(d => { line(c,[[d*o,y],[d*20,y-130]],'#0004',10); line(c,[[d*o,y-3],[d*20,y-133]],col,8); line(c,[[d*o,y-3],[d*(o+2),y-22]],'#fff',8); }); c.restore(); };
  const d1 = Math.max(0,Math.sin(t*2.6))**3, d2 = Math.max(0,Math.sin(t*2.1+2))**3;
  stick(104,d1,'#e63b2e',false); stick(218,d2,'#2f8bff',true);
  text(c,String(4+Math.floor(mod(t,24)/2.4)),30,26,24,'#ff7a5e'); text(c,String(3+Math.floor(mod(t,24)/3)),290,216,24,'#8cc6ff');
};

S.impostore = (c,t) => {
  const cy = mod(t,6), dark = ease((cy-3)/.4)*(1-ease((cy-5.5)/.4)), look = Math.sin(t*1.6)*3;
  rect(c,0,0,W,H,grad(c,0,H,'#17a396','#0a4f55'));
  c.save(); c.translate(160,250); for(let i=0;i<9;i+=2) poly(c,[[0,0],[Math.cos(Math.PI+i/9*Math.PI)*330,Math.sin(Math.PI+i/9*Math.PI)*330],[Math.cos(Math.PI+(i+1)/9*Math.PI)*330,Math.sin(Math.PI+(i+1)/9*Math.PI)*330]],'#ffffff12'); c.restore();
  if(dark){ c.globalAlpha = dark*.8; rect(c,0,0,W,H,'#120718'); c.globalAlpha = 1; poly(c,[[150,0],[170,0],[236,240],[84,240]],`rgba(255,226,150,${dark*.38})`); }
  const who = (x,y,s,col,imp,i) => { c.save(); c.translate(x,y+Math.sin(t*3+i*1.7)*2.5); c.scale(s,s);
    if(!imp) c.globalAlpha = 1 - dark*.65;
    rr(c,-30,20,60,90,28,INK); rr(c,-27,23,54,90,25,col); circ(c,0,0,27,INK); circ(c,0,0,24,'#ffe0bd');
    if(imp && dark > .5){ c.fillStyle = '#5a1020'; c.beginPath(); c.moveTo(-32,30); c.quadraticCurveTo(-36,-38,0,-42); c.quadraticCurveTo(36,-38,32,30); c.lineTo(20,22); c.quadraticCurveTo(24,-18,0,-20); c.quadraticCurveTo(-24,-18,-20,22); c.fill(); poly(c,[[-17,-8],[-3,-2],[-15,2]],'#ff3b2e'); poly(c,[[17,-8],[3,-2],[15,2]],'#ff3b2e'); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0,4,10,.15*Math.PI,.85*Math.PI); c.stroke(); }
    else { c.fillStyle = ['#5a2f1c','#ffb62e','#241a45','#a33b1c','#3b2a5c'][i]; c.beginPath(); c.arc(0,-3,25,Math.PI,0); c.quadraticCurveTo(12,-12,-25,-3); c.fill(); circ(c,-8+look,3,3,INK); circ(c,8+look,3,3,INK); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(look*.6,9,6,.1*Math.PI,.9*Math.PI); c.stroke(); }
    c.restore(); };
  who(40,140,.95,'#ffd23f',0,0); who(280,140,.95,'#4fc3f7',0,3); who(98,150,1.05,'#ff8a3d',0,1); who(222,150,1.05,'#8a4fff',0,4); who(160,140,1.25,'#e63b2e',1,2);
  const w = ['PIZZA','PIZZA','???','PIZZA'][Math.floor(cy/.75)%4];
  if(!dark){ rr(c,96,22,128,46,14,'#fff'); poly(c,[[148,66],[172,66],[160,82]],'#fff'); c.font = '24px Bungee, Impact'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = w === '???' ? '#e63b2e' : INK; c.fillText(w,160,47); }
  else if(dark > .9) text(c,'CHI FINGE?',160,40,30,'#ff5a4a');
};

// stadio di notte: gira una figurina, e al posto del calciatore spunta l'impostore
S['impostor-football'] = (c,t) => {
  const cy = mod(t,6), out = ease((cy-3)/.4)*(1-ease((cy-5.5)/.4));
  rect(c,0,0,W,H,grad(c,0,120,'#081c3a','#1d4f7c'));
  for(let r=0;r<4;r++) for(let i=0;i<27;i++) circ(c,i*12.4+(r%2)*6,52+r*13-Math.max(0,Math.sin(t*3-i*.35))*4,5,['#e63b2e','#ffd23f','#f4f1ea','#4fc3f7','#1b2d52'][(i*7+r*3)%5]);
  [[34,18],[286,18]].forEach(([x,y]) => { const g = c.createRadialGradient(x,y,2,x,y,92); g.addColorStop(0,'rgba(255,250,215,.75)'); g.addColorStop(1,'rgba(255,250,215,0)'); c.fillStyle = g; c.fillRect(0,0,W,150); rr(c,x-20,y-9,40,18,4,INK); for(let i=0;i<6;i++) circ(c,x-13+(i%3)*13,y-4+(i>2)*8,3,'#fffbe0'); });
  rect(c,0,104,W,8,'#f4f1ea');
  for(let i=0;i<8;i++) poly(c,[[160+(i-4)*36,112],[160+(i-3)*36,112],[160+(i-3)*92,H],[160+(i-4)*92,H]],i%2?'#2aa653':'#208a45');
  c.strokeStyle = '#ffffffb0'; c.lineWidth = 3; c.beginPath(); c.ellipse(160,216,104,30,0,0,TAU); c.stroke();
  const man = (x,y,s,a,b,n,i) => { c.save(); c.translate(x,y - Math.abs(Math.sin(t*3+i*1.3))*4); c.scale(s,s); ell(c,0,72,26,5,'#0004');
    rect(c,-15,48,11,22,'#ffe0bd'); rect(c,4,48,11,22,'#ffe0bd'); rr(c,-17,60,14,12,4,a); rr(c,3,60,14,12,4,a);
    rr(c,-34,14,68,18,9,INK); rr(c,-31,17,62,12,6,a); rr(c,-21,8,42,46,10,INK); rr(c,-18,11,36,38,8,a); rect(c,-11,11,7,31,b); rect(c,4,11,7,31,b); rr(c,-18,40,36,14,4,'#f4f1ea');
    circ(c,0,-6,19,INK); circ(c,0,-6,16,'#ffe0bd'); c.fillStyle = n; c.beginPath(); c.arc(0,-8,17,Math.PI,0); c.quadraticCurveTo(6,-14,-17,-8); c.fill(); circ(c,-5,-4,2.2,INK); circ(c,5,-4,2.2,INK); c.restore(); };
  man(44,136,1,'#1e5fd0','#141026','#3b2217',0); man(276,136,1,'#e63b2e','#141026','#ffb62e',1);
  // la figurina
  const k = Math.cos(out*Math.PI), back = k < 0;
  c.save(); c.translate(160,128+Math.sin(t*2)*3); c.scale(Math.max(.04,Math.abs(k)),1); c.rotate(Math.sin(t*1.4)*.04);
  rr(c,-59,-83,118,166,12,INK); rr(c,-55,-79,110,158,9,back ? '#e63b2e' : '#ffd23f'); rr(c,-47,-71,94,112,6,back ? '#3a0f1c' : '#7fd0ff');
  c.save(); c.beginPath(); c.roundRect(-47,-71,94,112,6); c.clip();
  if(!back){
    rr(c,-37,6,74,60,22,INK); rr(c,-34,9,68,60,20,'#1e6fd9'); poly(c,[[-10,9],[10,9],[0,22]],'#fff'); circ(c,0,-18,27,INK); circ(c,0,-18,24,'#ffe0bd');
    c.fillStyle = '#4a2a18'; c.beginPath(); c.arc(0,-22,25,Math.PI,0); c.quadraticCurveTo(10,-32,-25,-22); c.fill(); const l = Math.sin(t*1.6)*2; circ(c,-8+l,-15,3,INK); circ(c,8+l,-15,3,INK); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(0,-9,7,.1*Math.PI,.9*Math.PI); c.stroke();
  } else {
    c.fillStyle = '#120718'; c.beginPath(); c.moveTo(-42,46); c.quadraticCurveTo(-40,-58,0,-60); c.quadraticCurveTo(40,-58,42,46); c.fill(); ell(c,0,-14,23,27,'#ffe0bd'); ell(c,0,-34,24,13,'#120718');
    poly(c,[[-18,-20],[-3,-13],[-16,-8]],'#ff3b2e'); poly(c,[[18,-20],[3,-13],[16,-8]],'#ff3b2e'); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0,-4,10,.15*Math.PI,.85*Math.PI); c.stroke();
  }
  c.restore(); c.font = '21px Bungee, Impact'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = back ? '#fff' : INK; c.fillText(back ? '???' : ['BOMBER','CAPITANO','MITO'][Math.floor(t/6)%3],0,61,96);
  c.restore();
  // pallone
  const bx = 160+Math.sin(t*1.5)*118, by = 214-Math.abs(Math.sin(t*4))*26; ell(c,bx,226,13,4,'#0005'); circ(c,bx,by,13,INK); circ(c,bx,by,11,'#fff'); circ(c,bx,by,4,INK); for(let i=0;i<5;i++) circ(c,bx+Math.cos(t*3+i*TAU/5)*9,by+Math.sin(t*3+i*TAU/5)*9,2.2,INK);
};

window.SG_SCREENS = S;
})();
