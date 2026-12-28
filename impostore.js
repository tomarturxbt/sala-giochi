// =====================================================================
// SALA GIOCHI – IMPOSTORE
// Tutti ricevono la stessa parola segreta, tranne l'impostore. Due modi di giocare:
//   - UN SOLO TELEFONO: si imposta la partita e il telefono passa di mano in mano
//   - ONLINE: una stanza con codice, da 3 a 10 persone; chi la crea (admin) decide le impostazioni
// Lo stesso codice fa anche IMPOSTOR FOOTBALL (FB = true): stesse regole, ma al posto della parola
// c'è un calciatore, preso da calciatori.js. tx(a, b) sceglie il testo: a per Impostore, b per Impostor Football.
// Mappa del file:
//   1. Parole (con categoria e parola simile, usate solo come indizio per l'impostore)
//   2. Utilità e impostazioni comuni
//   3. Un solo telefono
//   4. Online, parte dell'admin (il suo telefono calcola tutta la partita)
//   5. Online, parte di tutti (invio delle azioni e schermate)
//   6. Collegamento con il sito, ripresa dopo il ricaricamento
// =====================================================================
(() => {
'use strict';
const SG = window.SG; if(!SG) return;
const WEB = !!window.SG_WEB, SITE = 'https://tomarturxbt.github.io/sala-giochi/';
const root = document.getElementById('i-body');

// ============================== 1. PAROLE ==============================
// "parola:parola simile". Per aggiungerne basta scriverle qui.
const WORDS = {
  'Animali': 'gatto:lince,cane:lupo,leone:tigre,elefante:rinoceronte,giraffa:cammello,delfino:orca,squalo:balena,pinguino:gabbiano,aquila:falco,gufo:pipistrello,coniglio:lepre,topo:criceto,cavallo:zebra,mucca:toro,maiale:cinghiale,pecora:capra,gallina:oca,serpente:lucertola,coccodrillo:iguana,tartaruga:lumaca,rana:rospo,ape:vespa,farfalla:libellula,ragno:scorpione,formica:termite,zanzara:mosca,polpo:calamaro,medusa:corallo,scimmia:gorilla,orso:panda,volpe:tasso,riccio:istrice,canguro:koala,pavone:tacchino,pappagallo:canarino,cigno:fenicottero,scoiattolo:castoro,granchio:aragosta',
  'Cibo': 'pizza:focaccia,lasagne:cannelloni,carbonara:amatriciana,risotto:minestrone,gnocchi:ravioli,polenta:purè,hamburger:hot dog,patatine:popcorn,insalata:spinaci,pomodoro:peperone,carota:zucca,cipolla:aglio,melanzana:zucchina,mela:pera,banana:ananas,fragola:ciliegia,anguria:melone,limone:arancia,uva:mirtillo,pesca:albicocca,cocco:mandorla,gelato:granita,tiramisù:cheesecake,cioccolato:caramello,biscotto:cracker,cornetto:ciambella,panettone:pandoro,miele:marmellata,formaggio:burro,uovo:maionese,prosciutto:salame,salsiccia:cotoletta,sushi:kebab,tonno:salmone,pane:grissino,ketchup:senape,nocciola:pistacchio,frittata:pancake',
  'Bevande': 'caffè:tè,vino:birra,acqua:ghiaccio,latte:yogurt,aranciata:limonata,spritz:prosecco,cioccolata calda:camomilla,frullato:spremuta',
  'Casa': 'divano:poltrona,letto:amaca,tavolo:scrivania,sedia:sgabello,lampada:candela,specchio:finestra,tappeto:tenda,cuscino:coperta,frigorifero:congelatore,forno:microonde,lavatrice:lavastoviglie,aspirapolvere:scopa,ferro da stiro:asciugacapelli,doccia:vasca,rubinetto:fontana,porta:cancello,chiave:lucchetto,scala:ascensore,camino:termosifone,armadio:cassetto,forchetta:cucchiaio,coltello:forbici,bicchiere:tazza,pentola:padella,frullatore:grattugia,sveglia:orologio,balcone:terrazza,cantina:soffitta',
  'Oggetti': 'telefono:tablet,computer:televisione,cuffie:microfono,zaino:valigia,ombrello:impermeabile,occhiali:binocolo,penna:matita,libro:giornale,quaderno:agenda,gomma:righello,martello:cacciavite,chiodo:vite,ago:spilla,corda:catena,spazzolino:pettine,sapone:shampoo,profumo:deodorante,rossetto:smalto,portafoglio:borsa,moneta:banconota,busta:pacco,bussola:mappa,torcia:accendino,telecomando:joystick,batteria:presa elettrica,palloncino:bolla di sapone,ventaglio:ventilatore,bilancia:termometro,calamita:molla,secchio:annaffiatoio,macchina fotografica:telescopio,dado:carta da gioco,trofeo:medaglia,aquilone:paracadute',
  'Vestiti': 'maglietta:camicia,pantaloni:gonna,giacca:cappotto,scarpe:stivali,ciabatte:sandali,calzini:guanti,cappello:casco,sciarpa:cravatta,cintura:bretelle,pigiama:accappatoio,costume da bagno:mutande,anello:collana,orecchini:braccialetto,felpa:maglione',
  'Luoghi': 'scuola:università,ospedale:farmacia,spiaggia:piscina,montagna:collina,deserto:savana,isola:scoglio,foresta:giungla,lago:fiume,mare:oceano,vulcano:geyser,grotta:miniera,cinema:teatro,museo:biblioteca,ristorante:mensa,bar:pub,discoteca:karaoke,supermercato:mercato,palestra:stadio,aeroporto:stazione,porto:faro,castello:palazzo,chiesa:cimitero,prigione:caserma,zoo:acquario,circo:luna park,parco giochi:giardino,hotel:campeggio,fattoria:stalla,banca:posta,panetteria:pasticceria,ponte:galleria,piazza:incrocio',
  'Città e Paesi': 'Roma:Atene,Milano:Torino,Venezia:Amsterdam,Napoli:Palermo,Parigi:Londra,New York:Los Angeles,Egitto:Marocco,Giappone:Cina,Brasile:Argentina,Australia:Nuova Zelanda,Svizzera:Austria,Spagna:Portogallo,Russia:Polonia,India:Thailandia,Islanda:Norvegia,Messico:Cuba',
  'Mestieri': 'medico:infermiere,insegnante:preside,cuoco:pasticcere,cameriere:barista,poliziotto:carabiniere,pompiere:bagnino,avvocato:giudice,dentista:veterinario,parrucchiere:truccatore,idraulico:elettricista,meccanico:benzinaio,contadino:giardiniere,pescatore:cacciatore,pilota:autista,astronauta:scienziato,attore:regista,cantante:ballerino,pittore:scultore,fotografo:giornalista,calciatore:allenatore,mago:clown,postino:corriere,muratore:architetto,sarto:calzolaio,macellaio:pescivendolo,detective:spia',
  'Sport e giochi': 'calcio:rugby,pallavolo:pallacanestro,tennis:ping pong,nuoto:tuffi,sci:snowboard,ciclismo:motociclismo,pugilato:karate,golf:bowling,surf:vela,equitazione:polo,scherma:tiro con l\'arco,atletica:maratona,ginnastica:danza,pattinaggio:hockey,arrampicata:trekking,scacchi:dama,tombola:lotteria,poker:briscola,nascondino:mosca cieca,puzzle:cruciverba,biliardo:freccette,videogioco:flipper',
  'Mezzi di trasporto': 'automobile:taxi,bicicletta:monopattino,motocicletta:scooter,autobus:tram,treno:metropolitana,aereo:elicottero,nave:traghetto,barca:canoa,camion:furgone,trattore:ruspa,ambulanza:camion dei pompieri,razzo:astronave,mongolfiera:dirigibile,sottomarino:motoscafo,funivia:seggiovia,slitta:carrozza,camper:roulotte',
  'Natura': 'sole:luna,stella:pianeta,pioggia:grandine,neve:ghiaccio,vento:tornado,fulmine:tuono,arcobaleno:aurora boreale,nuvola:nebbia,terremoto:valanga,fuoco:lava,albero:cespuglio,fiore:foglia,rosa:tulipano,girasole:margherita,cactus:palma,fungo:muschio,sabbia:terra,onda:cascata,tramonto:alba,estate:primavera,inverno:autunno,diamante:oro',
  'Musica e arte': 'chitarra:violino,pianoforte:fisarmonica,tamburo:batteria,flauto:tromba,concerto:festival,canzone:poesia,quadro:statua,film:serie tv,fumetto:cartone animato,ballo:canto,fotografia:selfie,tatuaggio:piercing',
  'Personaggi e fantasia': 'drago:dinosauro,unicorno:pegaso,fantasma:zombie,vampiro:lupo mannaro,strega:fata,sirena:tritone,robot:alieno,pirata:vichingo,principessa:regina,cavaliere:gladiatore,ninja:samurai,Babbo Natale:Befana,Batman:Superman,Spider-Man:Hulk,Topolino:Paperino,Pinocchio:Peter Pan,Harry Potter:Gandalf,Biancaneve:Cenerentola,Shrek:Hulk,Sherlock Holmes:James Bond,Cleopatra:Giulio Cesare,Leonardo da Vinci:Michelangelo,Super Mario:Sonic,gigante:nano,angelo:diavolo,mummia:scheletro',
  'Feste e momenti': 'Natale:Capodanno,Pasqua:Epifania,Carnevale:Halloween,compleanno:anniversario,matrimonio:battesimo,vacanza:gita,laurea:diploma,esame:interrogazione,ferragosto:San Valentino,pigiama party:falò,picnic:grigliata,appuntamento:colloquio di lavoro',
  'Corpo': 'mano:piede,naso:orecchio,occhio:bocca,dente:lingua,capelli:barba,ginocchio:gomito,cuore:cervello,pancia:schiena,unghia:dito,sopracciglia:baffi,osso:muscolo',
  'Tecnologia': 'WhatsApp:Telegram,Instagram:TikTok,YouTube:Netflix,password:codice PIN,Wi-Fi:Bluetooth,email:lettera,emoji:adesivo,drone:satellite,stampante:scanner,intelligenza artificiale:robot,navigatore:cartina stradale',
  'Azioni e idee': 'dormire:sognare,ridere:piangere,correre:saltare,cucinare:mangiare,nuotare:galleggiare,volare:cadere,bacio:abbraccio,segreto:bugia,sogno:incubo,scherzo:barzelletta,paura:ansia,amore:amicizia,tempo:spazio,starnuto:tosse,solletico:prurito,russare:sbadigliare,litigio:guerra,fortuna:destino'
};
const LIST = [];
for(const c in WORDS) for(const s of WORDS[c].split(',')){ const [w, k] = s.split(':'); LIST.push({ w, k, c }); }

// ---------- calciatori (Impostor Football) ----------
let FB = false;
const tx = (a, b) => FB ? b : a;
const FLIST = [];
const PL = window.SG_PLAYERS, RUOLO = { P: 'Portiere', D: 'Difensore', C: 'Centrocampista', A: 'Attaccante' };
if(PL) for(const t of [1, 2, 3]) for(const s of PL[t].trim().split('\n')){ const [w, r, n, k] = s.split('|'); FLIST.push({ w, k, r, t, c: `${RUOLO[r]}, ${PL.NAT[n] || n}` }); }
const pool = () => FB ? FLIST : LIST;
const gameId = () => tx('impostore', 'impostor-football');

// ============================== 2. UTILITÀ ==============================
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rid = () => Math.random().toString(36).slice(2, 9);
const shuffle = a => { for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const get = (k, st) => { try { return JSON.parse((st || localStorage).getItem(k) || 'null'); } catch(_) { return null; } };
const set = (k, v, st) => { try { (st || localStorage).setItem(k, JSON.stringify(v)); } catch(_) {} };
const del = k => { try { sessionStorage.removeItem(k); } catch(_) {} };
const clean = (s, n) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n);
const mmss = s => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2, '0');
const sfx = (k, ms) => { const F = window.SG_FX; if(F){ F.SFX[k] && F.SFX[k](); if(ms) F.buzz(ms); } };
const MINP = 3, MAXL = 20, MAXO = 10;
const maxImp = n => Math.max(1, Math.floor((n - 1)/2));     // gli innocenti sono sempre la maggioranza

// confronto tra parole: senza maiuscole, accenti e articoli
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
  .replace(/^(il|lo|la|i|gli|le|l|un|uno|una) (?=.)/, '');
const KNOWN = new Set(LIST.flatMap(x => [norm(x.w), norm(x.k)]));
function near(a, b){                                          // al massimo una lettera sbagliata, mancante o in più
  if(Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while(i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
// la risposta dell'impostore vale anche al plurale o, nelle parole lunghe, con un piccolo errore di battitura
function same(guess, word){
  if(FB) return sameP(guess, word);
  const g = norm(guess), w = norm(word);
  if(!g) return false;
  if(g === w) return true;
  if(KNOWN.has(g)) return false;                              // è un'altra parola del gioco: sbagliata
  if(w.length > 3 && g.slice(0, -1) === w.slice(0, -1) && /[ie]$/.test(g)) return true;
  return w.length >= 6 && near(g, w);
}
// Nomi dei calciatori: senza accenti, lettere straniere, apostrofi e note tra parentesi
const LET = { 'ø': 'o', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'ı': 'i', 'ß': 'ss', 'æ': 'ae', 'þ': 'th' };
const fnorm = s => String(s).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[øłđðıßæþ]/g, c => LET[c]).normalize('NFD').replace(/[\u0300-\u036f'’`.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const PART = new Set('van von der den dos del della des di de da do la le el al il jr junior ter ten st mac bin ben'.split(' '));
const ALIAS = { 'Cristiano Ronaldo': 'cr7', 'Khvicha Kvaratskhelia': 'kvara', 'Ronaldo il Fenomeno': 'ronaldo,ronaldo nazario', 'Diego Armando Maradona': 'diego maradona', 'Zlatan Ibrahimović': 'ibra',
  'Pio Esposito': 'francesco pio esposito', 'Son Heung-min': 'son', 'Kim Min-jae': 'kim', 'Neymar': 'neymar jr', 'Vinicius Júnior': 'vinicius,vini,vini jr', 'Papu Gómez': 'alejandro gomez', 'Luisito Suárez': 'luis suarez',
  'Sergej Milinković-Savić': 'milinkovic,sms', 'Vanja Milinković-Savić': 'milinkovic', 'Frank Zambo Anguissa': 'zambo', 'Andriy Shevchenko': 'sheva', 'Salvatore Schillaci': 'toto schillaci', 'Gianluigi Buffon': 'gigi buffon',
  'Gianluigi Donnarumma': 'gigio donnarumma,gigio', 'Pablo Osvaldo': 'dani osvaldo', 'Trent Alexander-Arnold': 'trent,taa', 'Nico Paz': 'nicolas paz', 'Evan Ndicka': 'obite ndicka' };
const tails = w => { const t = fnorm(w).split(' '); return t.map((_, i) => t.slice(i).join(' ')).filter((x, i) => !i || !PART.has(x)); };
const FKNOWN = new Set(FLIST.flatMap(x => tails(x.w)));
// per l'impostore che indovina basta il cognome; vale anche con una lettera sbagliata, se non è il nome di un altro calciatore
function sameP(guess, name){
  const g = fnorm(guess), ok = [...tails(name), ...(ALIAS[name] || '').split(',').filter(Boolean)];
  if(!g) return false;
  if(ok.includes(g)) return true;
  if(FKNOWN.has(g)) return false;
  return ok.some(x => x.length >= 5 && near(g, x));
}
// chi conosce il calciatore non può scriverne il nome o il cognome, nemmeno dentro una frase
const spoils = (w, name) => { const t = fnorm(name).split(' ').filter(x => x.length > 2 && !PART.has(x)); return fnorm(w).split(' ').some(x => t.includes(x)); };
// prima si sceglie il gruppo (i più famosi escono più spesso), poi un calciatore non uscito di recente
function pickP(){
  const used = get('sg-fb-used') || [], q = Math.random(), t = q < .52 ? 1 : q < .9 ? 2 : 3;
  const free = FLIST.filter(x => x.t === t && !used.includes(x.w)), x = free[Math.floor(Math.random()*free.length)];
  set('sg-fb-used', [...used, x.w].slice(-500));
  if(x.k) return x;
  const like = FLIST.filter(z => z !== x && z.r === x.r && z.t < 3);
  return { ...x, k: like[Math.floor(Math.random()*like.length)].w };
}
// una parola a caso, evitando le ultime uscite su questo telefono
function pick(){
  if(FB) return pickP();
  const used = get('sg-imp-used') || [], free = LIST.filter(x => !used.includes(x.w));
  const x = free[Math.floor(Math.random()*free.length)] || LIST[0];
  set('sg-imp-used', [...used, x.w].slice(-Math.floor(LIST.length*.6)));
  return x;
}
const hintOf = (x, h) => h === 'cat' ? [tx('Categoria', 'Ruolo e nazione'), x.c] : h === 'sim' ? [tx('Parola simile', 'Giocatore simile'), x.k] : null;

// ---------- impostazioni (le stesse righe per le due modalità) ----------
const DEF = { imp: 1, hint: 'cat', comp: true, time: 0, rounds: 1, wt: 0, chat: 120 };
const HN = h => ({ no: 'Nessuno', cat: tx('La categoria', 'Ruolo e nazione'), sim: tx('Una parola simile', 'Un giocatore simile') })[h] || '';
const seg = (k, cur, opts) => `<div class="seg">${opts.map(([v, t]) => `<button type="button" data-cfg="${k}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}" aria-pressed="${String(cur) === String(v)}">${t}</button>`).join('')}</div>`;
const step = (k, v, lo, hi, name) => `<div class="i-step"><button type="button" data-step="${k}" data-d="-1" aria-label="Diminuisci: ${name}" ${v <= lo ? 'disabled' : ''}>−</button><b>${v}</b><button type="button" data-step="${k}" data-d="1" aria-label="Aumenta: ${name}" ${v >= hi ? 'disabled' : ''}>+</button></div>`;
const rowS = (t, d, c) => `<div class="i-set"><div><b>${t}</b>${d ? `<small>${d}</small>` : ''}</div>${c}</div>`;
function settings(c, n, online){
  return rowS('Impostori', n < 5 ? 'Con 5 o più giocatori possono essere più di uno' : `Al massimo ${maxImp(n)} con ${n} giocatori`, step('imp', c.imp, 1, maxImp(n), 'impostori'))
    + rowS('Indizio per l\'impostore', 'L\'impostore sa sempre di esserlo', seg('hint', c.hint, [['no', 'Nessuno'], ['cat', tx('Categoria', 'Ruolo e nazione')], ['sim', tx('Parola simile', 'Giocatore simile')]]))
    + (online
      ? rowS('Giri di parole', 'Quante parole scrive ognuno prima della chat', seg('rounds', c.rounds, [[1, '1'], [2, '2'], [3, '3']]))
        + rowS('Tempo per scrivere', '', seg('wt', c.wt, [[0, 'Senza limite'], [30, '30 s'], [60, '60 s']]))
        + rowS('Tempo della chat', 'Finisce prima se tutti sono pronti a votare', seg('chat', c.chat, [[30, '30 s'], [60, '1 min'], [120, '2 min']]))
      : rowS('Tempo del round', '', seg('time', c.time, [[0, 'Senza limite'], [120, '2 min'], [300, '5 min']])))
    + rowS('Competizione', 'Classifica a punti: 1 agli innocenti, 2 agli impostori', seg('comp', c.comp, [[true, 'Sì'], [false, 'No']]));
}
function applyCfg(c, b, n){
  if(b.dataset.step === 'imp') c.imp = clamp(c.imp + +b.dataset.d, 1, maxImp(n));
  const k = b.dataset.cfg, v = b.dataset.v;
  if(k) c[k] = k === 'hint' ? v : k === 'comp' ? v === 'true' : +v;
}
// cognomi molto lunghi (Kvaratskhelia): carattere più piccolo, così non si spezzano
const fit = w => { const n = Math.max(...w.split(/[ -]/).map(x => x.length)); return n > 10 ? ` style="font-size:clamp(17px,${(78/n).toFixed(1)}vw,40px)"` : ''; };
// la scheda ha lo stesso aspetto per tutti: chi è vicino non deve capire il ruolo dal colore o dalla forma
function secretCard(s, tot){
  if(!s) return '';
  return s.i ? `<div class="i-secret"><small>Il tuo ruolo</small><strong>Sei l'impostore!</strong>${s.h ? `<p>${esc(s.h[0])}: <b>${esc(s.h[1])}</b></p>` : '<p>Nessun indizio: ascolta gli altri e fingi.</p>'}${tot > 1 ? `<p>Gli impostori sono ${tot}, ma non sai chi sono gli altri.</p>` : ''}</div>`
    : `<div class="i-secret"><small>${tx('La tua parola', 'Il tuo calciatore')}</small><strong${FB ? fit(s.w) : ''}>${esc(s.w.replace(/ \(.*/, ''))}</strong>${/\(/.test(s.w) ? `<p>${esc(s.w.replace(/^.*\(|\)$/g, ''))}</p>` : ''}<p>${tot > 1 ? `Tra voi ci sono ${tot} impostori.` : 'Tra voi c\'è un impostore.'}</p></div>`;
}
function board(rows){   // classifica: [[nome, punti]]
  const r = [...rows].sort((a, b) => b[1] - a[1]);
  return `<h2>Classifica</h2><ol class="rank">${r.map(x => `<li><span class="pos">${1 + r.filter(y => y[1] > x[1]).length}</span><span>${esc(x[0])}</span><span class="v">${x[1]} ${x[1] === 1 ? 'punto' : 'punti'}</span></li>`).join('')}</ol>`;
}

let nick = '';
let view = 'home';         // home | local | net | dead
let errMsg = '', busyMk = false;
let paintKey = '', calmT = 0;
// riscrive tutta la schermata solo quando cambia davvero; per un attimo i pulsanti nuovi non rispondono,
// così un doppio tocco non scopre per sbaglio la parola del giocatore dopo
function paint(key, html, calm){
  if(key === paintKey) return false;
  paintKey = key; root.innerHTML = html; $('v-impostore').scrollTop = 0; SUB.clear();
  if(calm) calmT = performance.now() + 450;
  return true;
}
const SUB = new Map();
function sub(id, html){ const e = $(id); if(!e || SUB.get(id) === html) return; SUB.set(id, html); e.innerHTML = html; }

// ============================== HOME ==============================
function home(){
  view = 'home';
  paint('home' + errMsg + busyMk, `
    <div class="mgp"><h2>${tx('Impostore', 'Impostor Football')}</h2>
      <p>${tx('Tutti leggono la stessa parola, tranne l\'impostore. A turno si dice una parola collegata: scoprite chi sta fingendo!', `Tutti leggono lo stesso calciatore, tranne l'impostore. A turno si dice una parola su di lui: scoprite chi sta fingendo! In gioco ci sono ${FLIST.length} calciatori, dalle leggende alla Serie A di oggi.`)}</p></div>
    <div class="mgp"><h2>Un solo telefono</h2><p>Da 3 a ${MAXL} giocatori: il telefono passa di mano in mano.</p>
      <button class="btn b1" type="button" data-a="local">Gioca con questo telefono</button></div>
    ${WEB ? `<div class="mgp"><h2>Online, ognuno col suo</h2><p>Da 3 a ${MAXO} persone nella stessa stanza.</p>
      <label>Il tuo nome<input id="i-nick" maxlength="16" autocomplete="nickname" value="${esc(nick)}"></label>
      <button class="btn b1" type="button" data-a="create" ${busyMk ? 'disabled' : ''}>${busyMk ? 'Creo la stanza…' : 'Crea una stanza'}</button>
      <label>Oppure entra con un codice<input id="i-code" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false"></label>
      <button class="btn b2" type="button" data-a="join">Entra</button>
      <p class="err" role="alert">${esc(errMsg)}</p><p id="i-net" hidden></p></div>`
    : `<div class="mgp"><h2>Online, ognuno col suo</h2><p>Da 3 a ${MAXO} persone. Le stanze si creano sul sito della Sala Giochi: il link e il QR funzionano per chiunque.</p>
      <a class="btn b1" href="${SITE}#gioco-${gameId()}" target="_blank" rel="noopener">Apri il sito ↗</a></div>`}`);
}

// ============================== 3. UN SOLO TELEFONO ==============================
let L = null;   // {ph:'setup'|'pass'|'show'|'play'|'who'|'end', cfg, n, names, sc, i, roles, x, start, tEnd}
function lNew(){
  const s = get('sg-imp-local') || {};
  const n = clamp(s.n | 0 || 4, MINP, MAXL);
  L = { ph: 'setup', n, names: Array.isArray(s.names) ? s.names.map(x => clean(x, 16)) : [], cfg: Object.assign({}, DEF, s.cfg), sc: {} };
  L.cfg.imp = clamp(L.cfg.imp, 1, maxImp(n));
}
const lName = i => clean(L.names[i], 16) || 'Giocatore ' + (i + 1);
const lSave = () => set('sg-imp-local', { n: L.n, names: L.names, cfg: L.cfg });
function lStart(){
  const names = Array.from({ length: L.n }, (_, i) => lName(i));
  if(new Set(names.map(x => x.toLowerCase())).size < names.length){ L.err = 'Due giocatori hanno lo stesso nome: cambiane uno.'; return; }
  L.err = ''; lSave();
  const imps = shuffle([...names.keys()]).slice(0, L.cfg.imp);
  Object.assign(L, { play: names, x: pick(), imps, i: 0, ph: 'pass', start: Math.floor(Math.random()*names.length), tEnd: 0, rung: false, win: '', gid: rid() });
}
function lWin(w){
  L.win = w;
  L.play.forEach((p, i) => { const imp = L.imps.includes(i); if(w === (imp ? 'imp' : 'crew')) L.sc[p] = (L.sc[p] || 0) + (imp ? 2 : 1); });
  sfx('win');
}
function local(){
  view = 'local';
  const c = L.cfg, tot = L.imps ? L.imps.length : 0;
  if(L.ph === 'setup'){
    paint('L' + JSON.stringify([L.n, c, L.err]), `
      <div class="mgp"><h2>Impostazioni</h2>
        ${rowS('Partecipanti', '', step('n', L.n, MINP, MAXL, 'partecipanti'))}${settings(c, L.n, false)}</div>
      <div class="mgp"><h2>Nomi</h2><div class="i-names">${Array.from({ length: L.n }, (_, i) => `<label>Giocatore ${i + 1}<input data-name="${i}" maxlength="16" autocomplete="off" placeholder="Giocatore ${i + 1}" value="${esc(L.names[i] || '')}"></label>`).join('')}</div>
        <p class="err" role="alert">${esc(L.err || '')}</p></div>
      <button class="btn i-go" type="button" data-a="lstart">Avvia gioco</button>
      <button class="btn dark" type="button" data-a="home">Indietro</button>`);
  } else if(L.ph === 'pass'){
    paint('Lp' + L.gid + L.i, `<div class="mgp i-mid"><p>Giocatore ${L.i + 1} di ${L.play.length}</p><p>Passa il telefono a</p><div class="i-big">${esc(L.play[L.i])}</div>
      <p>Assicurati che nessun altro guardi lo schermo.</p><button class="btn b1" type="button" data-a="lshow">${tx('Mostra la mia parola', 'Mostra il mio calciatore')}</button></div>`, true);
  } else if(L.ph === 'show'){
    const imp = L.imps.includes(L.i);
    paint('Ls' + L.gid + L.i, `<div class="mgp i-mid"><p>${esc(L.play[L.i])}</p>${secretCard(imp ? { i: 1, h: hintOf(L.x, c.hint) } : { w: L.x.w }, tot)}
      <button class="btn b1" type="button" data-a="lnext">Ho letto, nascondi</button></div>`, true);
  } else if(L.ph === 'play'){
    paint('Lg' + L.gid, `<div class="mgp i-mid"><p>${tx('Tutti hanno letto la parola.', 'Tutti hanno letto il calciatore.')} Comincia</p><div class="i-big">${esc(L.play[L.start])}</div>
      <p>A turno, dite una parola collegata ${tx('alla vostra', 'al vostro calciatore')}. Poi discutete e votate chi è l'impostore. Se lo scoprite, può ancora vincere indovinando ${tx('la parola', 'il calciatore')}.</p>
      <div class="i-time" id="i-time" ${c.time ? '' : 'hidden'}></div>
      <button class="btn i-go" type="button" data-a="lend">Scopri l'impostore</button></div>`, true);
    if(c.time){
      const left = Math.max(0, Math.ceil((L.tEnd - Date.now())/1000));
      sub('i-time', left ? mmss(left) : 'Tempo scaduto: votate!');
      if(!left && !L.rung){ L.rung = true; sfx('lap', 300); }
    }
  } else if(L.ph === 'who'){
    // prima solo il nome: l'impostore scoperto deve poter tentare la parola, che si vede nella schermata dopo
    paint('Lw' + L.gid, `<div class="mgp i-mid"><p>${tot > 1 ? 'Gli impostori erano' : 'L\'impostore era'}</p><div class="i-big bad">${L.imps.map(i => esc(L.play[i])).join(', ')}</div>
      <p>Lo avevate scoperto? Allora ha un solo tentativo per indovinare ${tx('la parola', 'il calciatore (basta il cognome)')}, a voce alta. Se ci riesce, vince lo stesso.</p>
      <button class="btn b1" type="button" data-a="lword">${tx('Mostra la parola', 'Mostra il calciatore')}</button></div>`, true);
  } else {
    paint('Le' + L.gid + L.win, `<div class="mgp i-mid"><p>${tot > 1 ? 'Gli impostori erano' : 'L\'impostore era'}</p><div class="i-big bad">${L.imps.map(i => esc(L.play[i])).join(', ')}</div>
      <p>${tx('La parola', 'Il calciatore')} era <b>${esc(L.x.w)}</b></p></div>
      ${c.comp && !L.win ? `<div class="mgp i-mid"><h2>Chi ha vinto?</h2><p>Gli innocenti vincono se hanno scoperto l'impostore e lui non ha indovinato ${tx('la parola', 'il calciatore')}.</p><div class="row"><button class="btn b1" type="button" data-a="lcrew">Gli innocenti</button><button class="btn i-go" type="button" data-a="limp">${tot > 1 ? 'Gli impostori' : 'L\'impostore'}</button></div></div>` : ''}
      ${c.comp && L.win ? `<div class="mgp">${board(L.play.map(p => [p, L.sc[p] || 0]))}</div>` : ''}
      <button class="btn b1" type="button" data-a="lstart">Nuova partita</button>
      <button class="btn dark" type="button" data-a="lsetup">Cambia impostazioni</button>`, true);
  }
  if(L.ph !== 'setup') set('sg-imp-l', { t: Date.now(), fb: FB, L }, sessionStorage); else del('sg-imp-l');
}

// ============================== 4. ONLINE: ADMIN ==============================
let room = null, me = null;
let S = null;       // {code, host, t, seen, acts, n}
let HS = null;      // stato che vedono tutti (solo admin)
let HX = null;      // cose segrete dell'admin: parola, impostori, voti. Non viaggiano in rete fino alla fine
let V = null, lastJ = '', tickT = performance.now(), lastAt = {};
// La parola di ciascuno viaggia mescolata, solo per non leggerla per caso: non è una vera cifratura.
const enc = o => btoa(encodeURIComponent(JSON.stringify(o))).split('').reverse().join('');
const dec = s => { try { return JSON.parse(decodeURIComponent(atob(String(s).split('').reverse().join('')))); } catch(_) { return null; } };

function members(){
  const out = new Map(); if(!room || !S) return out;
  for(const p of room.peers()){
    if(p.isMe){ me = p.peer; continue; }
    const m = p.presence && p.presence.im; if(m && m.rm === S.code) out.set(p.peer, m);
  }
  if(me) out.set(me, { nk: nick, a: S.acts });
  return out;
}
const playing = () => HS.ph !== 'lobby' && HS.ph !== 'end';
const here = () => HS.ord.filter(p => !HS.gone.includes(p));
const phase = (ph, secs) => { HS.ph = ph; HX.tl = secs || 0; HS.dl = secs || 0; };
function startGame(){
  const now = performance.now(), pl = HS.pl.filter(p => now - (lastAt[p] || 0) < 6000);
  if(pl.length < MINP) return;
  const c = HS.cfg; c.imp = clamp(c.imp, 1, maxImp(pl.length));
  const x = pick(), imps = shuffle([...pl]).slice(0, c.imp);
  HX = { x, imps, votes: {}, tl: 0 };
  Object.assign(HS, { gid: rid(), ord: shuffle([...pl]), gone: [], ok: [], ti: 0, words: [], msgs: [], rdy: [], vd: [], cand: null, rn: 0, out: null, res: null, tot: c.imp, sec: {} });
  for(const p of pl) HS.sec[p] = enc(imps.includes(p) ? { i: 1, h: hintOf(x, c.hint) } : { w: x.w });
  phase('read');
}
function finish(win, why, guess){
  const c = HX;
  if(win) for(const p of HS.ord){ const imp = c.imps.includes(p); if(win === (imp ? 'imp' : 'crew')) HS.sc[p] = (HS.sc[p] || 0) + (imp ? 2 : 1); }
  HS.res = { win, why, w: c.x.w, imps: c.imps, votes: c.votes, guess: guess || '' };
  phase('end');
}
function nextTurn(){
  HS.ti++;
  const tot = HS.ord.length*HS.cfg.rounds;
  while(HS.ti < tot && HS.gone.includes(HS.ord[HS.ti % HS.ord.length])) HS.ti++;
  if(HS.ti >= tot) phase('chat', HS.cfg.chat); else phase('write', HS.cfg.wt);
}
function startVote(cand){ HS.cand = cand; HS.rn++; HS.vd = []; HX.votes = {}; phase('vote', 60); }
function tally(){
  const n = {}; for(const v of Object.values(HX.votes)) n[v] = (n[v] || 0) + 1;
  const top = Math.max(0, ...Object.values(n)), best = Object.keys(n).filter(p => n[p] === top);
  // un solo nome, oppure un pareggio tutto tra impostori: in entrambi i casi un impostore è scoperto
  if(best.length === 1 || (best.length && best.every(p => HX.imps.includes(p)))){
    HS.out = best[Math.floor(Math.random()*best.length)];
    if(HX.imps.includes(HS.out)) phase('guess', 60); else finish('imp', 'wrong');
  } else if(best.length && !HS.cand) startVote(best);         // pareggio: un solo ballottaggio
  else finish('imp', 'tie');
}
const wordErr = (w, isImp, secret, words) => !norm(w) ? 'Scrivi una parola.' : FB && !isImp && spoils(w, secret) ? 'Non puoi scrivere il nome del calciatore!' : !isImp && norm(w) === norm(secret) ? 'Non puoi scrivere la parola segreta!' : words.some(x => norm(x.w) === norm(w)) ? 'Questa parola è già stata scritta.' : '';
function handle(p, a){
  if(!a || a.g !== HS.gid || !HS.ord || !HS.ord.includes(p)) return;
  if(a.k === 'ok' && HS.ph === 'read'){ if(!HS.ok.includes(p)) HS.ok.push(p); }
  else if(a.k === 'w' && HS.ph === 'write' && HS.ord[HS.ti % HS.ord.length] === p && a.i === HS.ti){
    const w = clean(a.v, 30); if(wordErr(w, HX.imps.includes(p), HX.x.w, HS.words)) return;
    HS.words.push({ p, w }); nextTurn();
  }
  else if(a.k === 'm' && HS.ph === 'chat'){ const t = clean(a.v, 200); if(t){ HS.mq = (HS.mq || 0) + 1; HS.msgs.push({ p, t, q: HS.mq }); if(HS.msgs.length > 60) HS.msgs.shift(); } }
  else if(a.k === 'r' && HS.ph === 'chat'){ HS.rdy = HS.rdy.filter(q => q !== p); if(a.v) HS.rdy.push(p); }
  else if(a.k === 'v' && HS.ph === 'vote' && a.i === HS.rn && a.v !== p && HS.ord.includes(a.v) && (!HS.cand || HS.cand.includes(a.v))){ HX.votes[p] = a.v; if(!HS.vd.includes(p)) HS.vd.push(p); }
  else if(a.k === 'g' && HS.ph === 'guess' && p === HS.out && norm(a.v)){ const g = clean(a.v, 40), ok = same(g, HX.x.w); finish(ok ? 'imp' : 'crew', ok ? 'yes' : 'no', g); }
}
function hostTick(){
  const now = performance.now(), gap = now - tickT; tickT = now;
  if(!S || !S.host || !HS) return;
  // telefono dell'admin bloccato o in un'altra app: quel tempo non conta, né per i timer né per le uscite
  if(gap > 2500) for(const p in lastAt) lastAt[p] += gap;
  const mem = members();
  for(const [p, m] of mem){
    lastAt[p] = now;
    if(!HS.pl.includes(p) && HS.pl.length < MAXO) HS.pl.push(p);
    if(HS.pl.includes(p)){
      const b = clean(m.nk, 16) || 'Giocatore'; let n = b, k = 2;
      while(HS.pl.some(q => q !== p && HS.nk[q] === n && HS.pl.indexOf(q) < HS.pl.indexOf(p))) n = b.slice(0, 13) + ' ' + k++;
      HS.nk[p] = n;
    }
    for(const a of Array.isArray(m.a) ? m.a : []) if(a && typeof a.n === 'number' && a.n > (HS.ack[p] || 0)){ HS.ack[p] = a.n; handle(p, a); }
  }
  for(const p of [...HS.pl]){
    if(lastAt[p] === undefined) lastAt[p] = now;
    const away = now - lastAt[p], inG = playing() && HS.ord.includes(p);
    if(inG){
      if(away > 25000 && !HS.gone.includes(p)) HS.gone.push(p);
      else if(away < 1000 && HS.gone.includes(p)) HS.gone = HS.gone.filter(q => q !== p);
    } else if(away > 8000) HS.pl = HS.pl.filter(q => q !== p);
  }
  if(HS.ph === 'lobby') HS.cfg.imp = clamp(HS.cfg.imp, 1, maxImp(Math.max(HS.pl.length, MINP)));
  if(playing()){
    const on = here(), all = l => on.every(p => l.includes(p));
    const timed = HX.tl > 0; if(timed){ HX.tl = Math.max(0, HX.tl - Math.min(gap, 1500)/1000); HS.dl = Math.ceil(HX.tl); }
    const over = timed && HX.tl <= 0;
    if(on.length < MINP || !on.some(p => HX.imps.includes(p))) finish('', on.length < MINP ? 'few' : 'quit');
    else if(HS.ph === 'read'){ if(all(HS.ok)){ HS.ti = -1; nextTurn(); } }
    else if(HS.ph === 'write'){ const p = HS.ord[HS.ti % HS.ord.length]; if(over || HS.gone.includes(p)){ HS.words.push({ p, w: '' }); nextTurn(); } }
    else if(HS.ph === 'chat'){ if(over || all(HS.rdy)) startVote(null); }
    else if(HS.ph === 'vote'){ if(over || all(HS.vd)) tally(); }
    else if(HS.ph === 'guess'){ if(over || HS.gone.includes(HS.out)) finish('crew', 'no'); }
  }
  S.acts = S.acts.filter(a => a.n > (HS.ack[me] || 0));
  pushHost();
}
function pushHost(){
  const j = JSON.stringify(HS); if(j === lastJ) return; lastJ = j;
  room.presence({ im: { rm: S.code, h: 1, nk: nick, s: JSON.parse(j) } }).catch(() => {});
  save();   // subito, così un ricaricamento della pagina non fa tornare indietro la partita
}
setInterval(hostTick, 150);
function save(){ if(S) set('sg-imp', { t: Date.now(), fb: FB, code: S.code, host: S.host, hs: HS, hx: HX }, sessionStorage); }

// ============================== 5. ONLINE: TUTTI ==============================
// Ogni azione ha un numero e resta nel messaggio finché l'admin non conferma di averla ricevuta:
// così non si perde niente anche se il segnale va e viene.
function act(k, v, i){
  if(!S || !V) return;
  S.n = Math.max((S.n || 0) + 1, Date.now());
  S.acts.push({ n: S.n, g: V.gid, k, v, i });
  if(S.host) hostTick(); else pushGuest();
}
function pushGuest(){ if(S && !S.host && room) room.presence({ im: { rm: S.code, nk: nick, a: S.acts } }).catch(() => {}); }
function netLeave(){
  del('sg-imp'); if(!S) return;
  S = null; HS = HX = V = null; lastJ = ''; lastAt = {};
  if(room){ room.presence({ im: null }).catch(() => {}); if(room.sgLeave) room.sgLeave(); }
}
function dead(t, d){ netLeave(); view = 'dead'; paint('dead', `<div class="mgp i-mid"><h2>${esc(t)}</h2><p>${esc(d)}</p><button class="btn b1" type="button" data-a="home">Torna all'inizio</button></div>`); }
const newCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');
const session = (code, host) => { S = { code, host, t: performance.now(), seen: 0, acts: [], n: 0 }; V = null; lastJ = ''; lastAt = {}; view = 'net'; paintKey = ''; };
async function create(){
  if(busyMk) return; if(!room){ errMsg = 'Il collegamento non è ancora pronto: riprova tra un attimo.'; return home(); }
  busyMk = true; errMsg = ''; home();
  let code = '', ok = false;
  for(let i = 0; i < 4 && !ok; i++){ code = newCode(); try { await room.sgHost(code, { quiet: true }); ok = true; } catch(e){ if(e !== 'taken') break; } }
  busyMk = false;
  if(!isOpen || view !== 'home'){ if(ok) room.sgLeave(); return; }     // nel frattempo ha cambiato schermata
  if(!ok){ errMsg = 'Non riesco a creare la stanza: controlla la connessione internet e riprova.'; return home(); }
  session(code, true);
  HS = { fb: FB, ph: 'lobby', gid: '', cfg: Object.assign({}, DEF, get('sg-imp-cfg')), pl: [], nk: {}, sc: {}, ack: {}, ord: [], gone: [], dl: 0 };
  hostTick(); render();
}
function join(code){
  code = String(code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  if(code.length !== 4){ errMsg = 'Il codice ha 4 lettere.'; return home(); }
  if(!room){ errMsg = 'Il collegamento non è ancora pronto: riprova tra un attimo.'; return home(); }
  if(S && S.code === code) return;
  netLeave(); errMsg = ''; room.sgJoin(code); session(code, false); pushGuest(); render();
}
let lost = false;
function current(){
  if(S.host) return HS;
  const now = performance.now(); let hs = null;
  for(const p of room.peers()){ const m = p.presence && p.presence.im; if(p.isMe) me = p.peer; else if(m && m.h && m.rm === S.code && m.s) hs = m.s; }
  lost = !hs && !!S.seen;
  if(hs){
    if(!!hs.fb !== FB) setGame(!!hs.fb);                      // codice dell'altro gioco: si passa a quello della stanza
    S.seen = now; const n = S.acts.length, k = (hs.ack && hs.ack[me]) || 0;
    S.acts = S.acts.filter(a => a.n > k); if(S.acts.length !== n) pushGuest();
    return hs;
  }
  const st = room.sgStatus();
  if(S.seen){
    if(now - S.seen > (st.closed ? 15000 : 60000)){ dead('La stanza è chiusa', 'Chi l\'aveva creata è uscito dal gioco.'); return null; }
    return V;
  }
  if(now - S.t > 60000){ const c = S.code; netLeave(); errMsg = st.sig ? `Stanza ${c} non trovata. Controlla il codice: chi l'ha creata deve avere il gioco aperto.` : 'Non riesco a raggiungere il server di gioco: controlla la connessione e riprova.'; home(); return null; }
  paint('wait', `<div class="mgp i-mid"><h2>Cerco la stanza ${esc(S.code)}…</h2><p>Chi l'ha creata deve tenere il gioco aperto sullo schermo.</p><div class="dots"><span></span><span></span><span></span></div></div>`);
  return null;
}
const nm = p => (V.nk && V.nk[p]) || 'Giocatore';
const you = p => esc(nm(p)) + (p === me ? ' (tu)' : '');
const list = a => a.map(p => esc(nm(p))).join(', ');
function wordsTable(v){
  const cur = v.ph === 'write' ? v.ti % v.ord.length : -1;
  return `<ol class="plist">${v.ord.map((p, i) => `<li class="${i === cur ? 'i-now' : ''}"><b>${i + 1}</b><span>${you(p)}${v.gone.includes(p) ? ' · uscito' : ''}</span><span class="r">${v.words.filter(w => w.p === p).map(w => w.w ? `<em>${esc(w.w)}</em>` : '<em class="no">saltato</em>').join('')}${i === cur ? '<em class="no">scrive…</em>' : ''}</span></li>`).join('')}</ol>`;
}
const status = (v, done, all, t) => { const w = all.filter(p => !done.includes(p)); return w.length ? `${t} ${done.filter(p => all.includes(p)).length} su ${all.length}. Mancano: ${list(w)}` : 'Ci siamo tutti!'; };
let sawPh = '', peek = false, shown = '';
function net(){
  const v = current(); if(!v || !S) return; V = v;
  const inG = v.ord && v.ord.includes(me), on = (v.ord || []).filter(p => !(v.gone || []).includes(p)), adm = S.host;
  const sec = inG && v.sec ? dec(v.sec[me]) : null;
  const turn = v.ph === 'write' ? v.ord[v.ti % v.ord.length] : null, mine = turn === me;
  // suoni al cambio di fase
  const pk = [v.gid, v.ph, turn, v.rn].join();
  if(pk !== sawPh){
    const first = !sawPh; sawPh = pk; if(v.ph !== 'read') shown = '';
    peek = false;
    if(!first){ if(v.ph === 'end'){ const imp = v.res.imps.includes(me); sfx(!v.res.win ? 'lap' : v.res.win === (imp ? 'imp' : 'crew') ? 'win' : 'lose'); } else if(mine) sfx('score', 120); else if(v.ph !== 'lobby' && v.ph !== 'write') sfx('lap', 60); }
  }
  const spect = !inG && v.ph !== 'lobby' && v.ph !== 'end' ? '<div class="mgp"><p>Partita in corso: puoi guardare, giocherai dalla prossima.</p></div>' : '';
  const word = inG ? '<div id="i-peek"></div>' : '';
  const time = '<div class="i-time" id="i-time"></div>';
  const key = 'N' + [v.gid, v.ph, mine ? v.ti : '', v.rn, inG, v.ph === 'guess' && v.out === me].join();

  if(v.ph === 'lobby'){
    if(paint(key, `
      <div class="mgp share"><div><span>Codice stanza</span><div class="code">${esc(S.code)}</div><small id="i-link">${esc(linkOf(S.code))}</small>
        <div class="row" style="margin-top:10px"><button class="btn b2" type="button" data-a="copy">Copia link</button></div></div><div id="i-qr"></div></div>
      <div class="mgp"><h2>Giocatori</h2><label>Il tuo nome<input id="i-nick" maxlength="16" autocomplete="nickname" value="${esc(nick)}"></label><div id="i-pl" style="width:100%"></div><p id="i-st"></p></div>
      <div class="mgp"><h2>Impostazioni</h2><div id="i-cfg" style="width:100%"></div></div>
      ${adm ? '<button class="btn i-go" type="button" data-a="start" id="i-start">Avvia gioco</button>' : ''}`)) window.SG_qr && window.SG_qr($('i-qr'), linkOf(S.code));
    sub('i-pl', `<ul class="plist">${v.pl.map((p, i) => `<li><b>${i + 1}</b><span>${you(p)}</span><span class="r">${v.cfg.comp && v.sc[p] ? v.sc[p] + ' pt' : ''}</span></li>`).join('')}</ul>`);
    const miss = MINP - v.pl.length;
    sub('i-st', !v.pl.includes(me) && v.pl.length >= MAXO ? `La stanza è piena (${MAXO} persone).` : miss > 0 ? `Per iniziare ${miss === 1 ? 'manca ancora 1 giocatore' : `mancano ancora ${miss} giocatori`}.` : adm ? `Siete in ${v.pl.length}: puoi avviare il gioco.` : 'L\'admin può avviare il gioco.');
    const c = v.cfg;
    sub('i-cfg', adm ? settings(c, Math.max(v.pl.length, MINP), true) : `<ul class="i-sum"><li>Impostori <b>${+c.imp}</b></li><li>Indizio per l'impostore <b>${HN(c.hint)}</b></li><li>Giri di parole <b>${+c.rounds}</b></li><li>Tempo per scrivere <b>${c.wt ? +c.wt + ' s' : 'Senza limite'}</b></li><li>Tempo della chat <b>${mmss(+c.chat)}</b></li><li>Competizione <b>${c.comp ? 'Sì' : 'No'}</b></li></ul>`);
    if(adm) $('i-start').disabled = miss > 0;
  } else if(v.ph === 'read'){
    paint(key, `${spect}<div class="mgp i-mid"><div id="i-card" style="width:100%"></div><p id="i-st"></p></div>${adm ? '<button class="btn dark" type="button" data-a="abort">Annulla la partita</button>' : ''}`);
    if(inG){
      const done = v.ok.includes(me);
      sub('i-card', `<div class="i-mid">${done ? `<h2>${tx('Parola letta', 'Calciatore letto')} ✓</h2><p>Potrai ${tx('rivederla', 'rivederlo')} quando vuoi durante la partita.</p>` : shown === v.gid ? secretCard(sec, v.tot) + `<button class="btn b1" type="button" data-a="ok">${tx('Ho letto la mia parola', 'Ho letto')}</button>` : `<h2>${tx('La tua parola è pronta', 'Il tuo calciatore è pronto')}</h2><p>Non farti vedere dagli altri.</p><button class="btn b1" type="button" data-a="show">${tx('Mostra la mia parola', 'Mostra il mio calciatore')}</button>`}</div>`);
    }
    sub('i-st', status(v, v.ok, on, 'Hanno letto:'));
  } else if(v.ph === 'write'){
    paint(key, `${spect}${word}<div class="mgp i-mid">${mine ? `<h2>Tocca a te!</h2><p>Scrivi una parola collegata ${sec && sec.i ? tx('a quella che pensi abbiano gli altri', 'al calciatore che pensi abbiano gli altri') : tx('alla tua', 'al tuo calciatore') + ', senza farti capire troppo dall\'impostore'}.</p>
        <form data-f="w" class="i-form"><input id="i-in" maxlength="30" autocomplete="off" aria-label="La tua parola" placeholder="La tua parola"><button class="btn b1">Invia</button></form><p class="err" id="i-err" role="alert"></p>` : '<h2 id="i-turn"></h2>'}${time}</div>
      <div class="mgp"><h2>Parole</h2><p id="i-rd"></p><div id="i-words" style="width:100%"></div></div>${adm && !mine ? '<button class="btn dark" type="button" data-a="skip">Salta questo turno</button>' : ''}`);
    sub('i-turn', `Tocca a ${esc(nm(turn))}`);
    sub('i-rd', v.cfg.rounds > 1 ? `Giro ${Math.floor(v.ti/v.ord.length) + 1} di ${+v.cfg.rounds}` : 'L\'ordine è stato scelto a caso.');
  } else if(v.ph === 'chat'){
    paint(key, `${spect}${word}<div class="mgp"><div class="i-top"><h2>Chat</h2>${time}</div><div id="i-chat" role="log"></div>
      ${inG ? '<form data-f="m" class="i-form"><input id="i-in" maxlength="200" autocomplete="off" aria-label="Messaggio" placeholder="Chi è l\'impostore?"><button class="btn b1">Invia</button></form><button class="btn b2" type="button" data-a="ready" id="i-rb"></button>' : ''}<p id="i-st"></p></div>
      <div class="mgp"><h2>Parole</h2><div id="i-words" style="width:100%"></div></div>`);
    const b = $('i-chat'), low = b.scrollHeight - b.scrollTop - b.clientHeight < 60, had = SUB.get('i-chat');
    sub('i-chat', v.msgs.map(m => `<p class="${m.p === me ? 'my' : ''}"><b>${esc(nm(m.p))}</b>${esc(m.t)}</p>`).join('') || '<small>Ancora nessun messaggio: chi vi sembra sospetto?</small>');
    if(SUB.get('i-chat') !== had && low) b.scrollTop = b.scrollHeight;
    sub('i-rb', v.rdy.includes(me) ? 'Aspetta, non sono pronto' : 'Sono pronto a votare');
    sub('i-st', `Pronti a votare: ${v.rdy.filter(p => on.includes(p)).length} su ${on.length}`);
  } else if(v.ph === 'vote'){
    paint(key, `${spect}${word}<div class="mgp"><div class="i-top"><h2>${v.cand ? 'Ballottaggio' : 'Chi è l\'impostore?'}</h2>${time}</div>
      ${v.cand ? '<p>Pareggio! Si rivota solo tra questi. Un altro pareggio fa vincere l\'impostore.</p>' : v.tot > 1 ? `<p>Gli impostori sono ${+v.tot}: basta scoprirne uno.</p>` : ''}
      <div id="i-vote" class="i-vote"></div><p id="i-st"></p></div><div class="mgp"><h2>Parole</h2><div id="i-words" style="width:100%"></div></div>`);
    const my = S.vote && S.vote.k === v.gid + v.rn ? S.vote.p : v.vd.includes(me) ? '?' : '';
    sub('i-vote', (v.cand || v.ord).filter(p => p !== me).map(p => `<button type="button" data-vote="${esc(p)}" class="${my === p ? 'on' : ''}" aria-pressed="${my === p}" ${inG ? '' : 'disabled'}>${esc(nm(p))}${my === p ? ' ✓' : ''}</button>`).join(''));
    sub('i-st', status(v, v.vd, on, 'Hanno votato:'));
  } else if(v.ph === 'guess'){
    const m = v.out === me;
    paint(key, `${spect}<div class="mgp i-mid"><p>Avete scoperto un impostore:</p><div class="i-big bad">${esc(nm(v.out))}</div>${time}
      ${m ? `<h2>Ultima possibilità!</h2><p>Indovina ${tx('la parola', 'il calciatore')} degli altri e vinci lo stesso. Hai un solo tentativo.</p><form data-f="g" class="i-form"><input id="i-in" maxlength="40" autocomplete="off" aria-label="${tx('La parola segreta', 'Il calciatore segreto')}" placeholder="${tx('La parola segreta', 'Basta il cognome')}"><button class="btn b1">Rispondi</button></form><p class="err" id="i-err" role="alert"></p>` : `<p>Ora prova a indovinare ${tx('la vostra parola', 'il vostro calciatore')}. Se sbaglia, vincono gli innocenti.</p>`}</div>
      <div class="mgp"><h2>Parole</h2><div id="i-words" style="width:100%"></div></div>`);
  } else if(v.ph === 'end' && v.res){
    const r = v.res, many = r.imps.length > 1;
    const why = { wrong: `Avete votato ${esc(nm(v.out))}, che era innocente.`, tie: 'Il voto non ha indicato un colpevole.', yes: `${esc(nm(v.out))} ha indovinato ${tx('la parola', 'il calciatore')} con “${esc(r.guess)}”.`, no: r.guess ? `${esc(nm(v.out))} ha risposto “${esc(r.guess)}”: sbagliato.` : `${esc(nm(v.out))} non ha risposto in tempo.`, quit: 'Non ci sono più impostori in gioco.', few: 'Siete rimasti in meno di 3.' }[r.why] || '';
    paint(key, `<div class="mgp i-mid"><h2>${r.win === 'crew' ? 'Vincono gli innocenti!' : r.win === 'imp' ? (many ? 'Vincono gli impostori!' : 'Vince l\'impostore!') : 'Partita annullata'}</h2><p>${why}</p>
        <p>${many ? 'Gli impostori erano' : 'L\'impostore era'}</p><div class="i-big bad">${list(r.imps)}</div><p>${tx('La parola', 'Il calciatore')} era <b>${esc(r.w)}</b></p></div>
      ${Object.keys(r.votes).length ? `<div class="mgp"><h2>Voti</h2><ul class="plist">${Object.entries(r.votes).map(([a, b]) => `<li><span>${you(a)}</span><span class="r">ha votato ${esc(nm(b))}</span></li>`).join('')}</ul></div>` : ''}
      ${v.cfg.comp ? `<div class="mgp">${board(v.ord.map(p => [nm(p), v.sc[p] || 0]))}</div>` : ''}
      <div class="mgp"><h2>Parole</h2><div id="i-words" style="width:100%"></div></div>
      ${adm ? '<button class="btn b1" type="button" data-a="start" id="i-start">Nuova partita</button><button class="btn dark" type="button" data-a="lobby">Torna alla stanza</button>' : '<p style="margin:0">L\'admin può avviare una nuova partita.</p>'}<p id="i-st" style="margin:0"></p>`);
    if(adm){ $('i-start').disabled = v.pl.length < MINP; }
    sub('i-st', `Nella stanza: ${v.pl.length} ${v.pl.length === 1 ? 'persona' : 'persone'}`);
  }
  if(v.ph !== 'lobby' && v.ph !== 'read') sub('i-words', wordsTable(v));
  sub('i-peek', peek ? `<div class="mgp i-mid">${secretCard(sec, v.tot)}<button class="btn dark" type="button" data-a="peek">Nascondi</button></div>` : `<button class="btn dark" type="button" data-a="peek">${tx('Rivedi la mia parola', 'Rivedi il mio calciatore')}</button>`);
  sub('i-time', v.dl ? mmss(v.dl) : '');
}
const linkOf = c => location.origin + location.pathname + tx('#impostore-', '#football-') + c.toLowerCase();

// lo schermo resta acceso durante la partita (se il telefono dell'admin si blocca, si fermano tutti)
let lock = null, lockWait = false, lockT = -1e9;
function keepAwake(){
  const want = isOpen && !document.hidden && !!(S || (view === 'local' && L && L.ph !== 'setup'));
  if(!want){ if(lock){ lock.release().catch(() => {}); lock = null; } return; }
  if(lock || lockWait || !navigator.wakeLock || performance.now() - lockT < 3000) return;
  lockWait = true; lockT = performance.now();
  navigator.wakeLock.request('screen').then(l => { lock = l; l.addEventListener('release', () => { if(lock === l) lock = null; }); }).catch(() => {}).finally(() => { lockWait = false; });
}

// ============================== PULSANTI ==============================
function render(){
  if(!isOpen) return;
  if(S) net(); else if(view === 'local') local(); else if(view !== 'dead') home();
  $('i-lost').hidden = !(S && lost);
}
const A = {
  home(){ errMsg = ''; view = 'home'; },
  local(){ lNew(); view = 'local'; },
  lstart(){ lStart(); }, lsetup(){ L.ph = 'setup'; },
  lshow(){ L.ph = 'show'; },
  lnext(){ L.i++; if(L.i < L.play.length) L.ph = 'pass'; else { L.ph = 'play'; L.tEnd = Date.now() + L.cfg.time*1000; sfx('score', 80); } },
  lend(){ L.ph = 'who'; }, lword(){ L.ph = 'end'; if(!L.cfg.comp) sfx('win'); }, lcrew(){ lWin('crew'); }, limp(){ lWin('imp'); },
  create, join(){ join($('i-code').value); },
  copy(b){
    const no = () => { b.textContent = 'Copia a mano il link'; };
    try { navigator.clipboard.writeText($('i-link').textContent).then(() => { b.textContent = 'Copiato!'; setTimeout(() => b.textContent = 'Copia link', 1500); }, no); } catch(_) { no(); }
  },
  start(){ if(S && S.host && !playing()){ startGame(); hostTick(); } },
  lobby(){ if(S && S.host && HS.ph === 'end'){ HS.ph = 'lobby'; HS.gid = rid(); hostTick(); } },
  abort(){ if(S && S.host && HS.ph === 'read'){ HS.ph = 'lobby'; HS.gid = rid(); hostTick(); } },
  skip(){ if(S && S.host && HS.ph === 'write' && V.ti === HS.ti){ HS.words.push({ p: HS.ord[HS.ti % HS.ord.length], w: '' }); nextTurn(); hostTick(); } },
  show(){ shown = V.gid; }, ok(){ act('ok'); }, peek(){ peek = !peek; },
  ready(){ act('r', V.rdy.includes(me) ? 0 : 1); }
};
root.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b || b.disabled) return;
  window.SG_FX && window.SG_FX.unlock();
  if(performance.now() < calmT) return;
  const d = b.dataset;
  if(d.a && A[d.a]) A[d.a](b);
  else if(d.vote){ S.vote = { k: V.gid + V.rn, p: d.vote }; act('v', d.vote, V.rn); }
  else if(d.step || d.cfg){
    if(S){ if(!S.host || HS.ph !== 'lobby') return; applyCfg(HS.cfg, b, Math.max(HS.pl.length, MINP)); set('sg-imp-cfg', HS.cfg); hostTick(); }
    else {
      if(d.step === 'n'){ L.n = clamp(L.n + +d.d, MINP, MAXL); L.cfg.imp = clamp(L.cfg.imp, 1, maxImp(L.n)); } else applyCfg(L.cfg, b, L.n);
      lSave(); const top = $('v-impostore').scrollTop; local(); $('v-impostore').scrollTop = top;
    }
  } else return;
  render();
});
root.addEventListener('submit', e => {
  e.preventDefault(); const k = e.target.dataset.f, i = $('i-in'), t = i.value.trim(); if(!V || !S) return;
  if(k === 'w'){
    const s = dec(V.sec[me]) || {}, er = wordErr(t, !!s.i, s.w || '', V.words);
    $('i-err').textContent = er; if(er) return;
    act('w', t, V.ti);
  } else if(k === 'g'){ if(!norm(t)){ $('i-err').textContent = tx('Scrivi una parola.', 'Scrivi un calciatore.'); return; } act('g', t); }
  else if(t){ act('m', t); i.value = ''; i.focus(); }
  render();
});
root.addEventListener('input', e => {
  const t = e.target;
  if(t.dataset.name !== undefined){ L.names[+t.dataset.name] = t.value; lSave(); }
  else if(t.id === 'i-code') t.value = t.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  else if(t.id === 'i-nick'){ nick = clean(t.value, 16) || 'Giocatore'; try { localStorage.setItem('sg-nick', nick); } catch(_) {} pushGuest(); }
});
root.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target.id === 'i-code') A.join(); });

// ============================== 6. COLLEGAMENTO CON IL SITO ==============================
let isOpen = false;
function setGame(fb){
  FB = fb; paintKey = '';
  const t = tx('Impostore', 'Impostor Football'), v = $('v-impostore');
  v.setAttribute('aria-label', t); v.querySelector('.bar h3').textContent = t;
}
setInterval(() => { render(); keepAwake(); }, 200);
setInterval(save, 1000);
SG.VIEWS.impostore = {
  open(g){
    isOpen = true; errMsg = ''; setGame(!!g && g.id === 'impostor-football');
    try { nick = localStorage.getItem('sg-nick') || nick; } catch(_) {}
    if(!nick) nick = 'Giocatore ' + Math.floor(10 + Math.random()*90);
    nick = nick.slice(0, 16);
    if(FB && !FLIST.length) return dead('Calciatori non caricati', 'Controlla la connessione e ricarica la pagina.');
    if(!S){ view = 'home'; const s = get('sg-imp-l', sessionStorage); if(s && s.L && !!s.fb === FB && Date.now() - s.t < 3600000){ L = s.L; if(L.ph === 'show') L.ph = 'pass'; view = 'local'; } }
    render();
    if(WEB && !S && view === 'home') setTimeout(() => window.SG_probe && window.SG_probe($('i-net')), 300);
  },
  close(){ isOpen = false; netLeave(); L = null; view = 'home'; del('sg-imp-l'); root.innerHTML = ''; paintKey = ''; },
  // indirizzo dell'altro gioco mentre questo è già aperto: si cambia solo se non c'è niente in corso
  same(g){ if(!S && !this.busy() && (g.id === 'impostor-football') !== FB){ this.close(); this.open(g); } },
  busy(){
    if(S && V && S.host && (V.ph !== 'lobby' || V.pl.length > 1)) return 'Sei l\'admin della stanza: se esci, si chiude per tutti.';
    if(S && V && V.ph !== 'lobby' && V.ph !== 'end' && V.ord.includes(me)) return 'La partita è in corso: se esci, gli altri continueranno senza di te.';
    if(!S && L && view === 'local' && L.ph !== 'setup' && L.ph !== 'end') return 'La partita è in corso: se esci, si perde.';
    return '';
  }
};
async function resume(){
  const d = get('sg-imp', sessionStorage), h = location.hash;
  if(!d || !d.code || Date.now() - d.t > 120000 || S || (!/^#gioco-impostor(e|-football)$/.test(h) && !new RegExp('^#(impostore|football)-' + d.code + '$', 'i').test(h))) return false;
  SG.openGame(d.fb ? 'impostor-football' : 'impostore');
  if(!d.host){ join(d.code); return true; }
  try { await room.sgHost(d.code, { quiet: true }); } catch(_) { errMsg = 'Non riesco a riaprire la stanza: creane una nuova.'; home(); return true; }
  session(d.code, true); HS = d.hs; HX = d.hx; hostTick(); render(); return true;
}
window.SG_ijoin = (code, fb) => {
  SG.openGame(fb ? 'impostor-football' : 'impostore');
  if(!WEB) return;
  const go = n => { if(room){ if(!S) join(code); } else if(n > 0) setTimeout(() => go(n - 1), 300); }; go(20);
};
const h0 = location.hash.match(/^#gioco-(impostore|impostor-football)$/);
if(h0) SG.VIEWS.impostore.open({ id: h0[1] });
const m = location.hash.match(/^#(impostore|football)-([a-z]+)$/i), mFb = !!m && m[1].toLowerCase() === 'football';
if(WEB) window.claude.use('room').then(async r => { room = r; if(!(await resume()) && m) window.SG_ijoin(m[2], mFb); }).catch(() => {});
else if(m) window.SG_ijoin(m[2], mFb);
if(WEB) window.SG_impTest = () => ({ S, HS, HX, V, me, FB, FLIST, same, wordErr, pick, setGame });   // solo per le prove automatiche
})();
