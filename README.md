# Sala giochi

Videogiochi da giocare con gli amici dal telefono, semplicemente aprendo il link:
https://tomarturxbt.github.io/sala-giochi/

Multiplayer: Memory, Micro Speed Racers, Space Pong, Stop the Timer, Semaforo, Tuffo dei maialini, Bacchette, Impostore (3-10 persone online, oppure con un solo telefono: file `impostore.js`), Impostor Football (uguale a Impostore, ma con i calciatori di `calciatori.js`).

Come si collegano i telefoni: chi crea la stanza fa da host. Tutti i telefoni parlano con un server
ripetitore pubblico e gratuito (MQTT su WebSocket sicuro: broker.emqx.io, con broker.hivemq.com di
riserva, e public.cloud.shiftr.io sulla porta 443 per le reti che bloccano le altre porte), quindi funziona su Wi-Fi e dati mobili senza collegamenti diretti tra telefoni.
Il server di riserva entra in gioco da solo dopo circa 3 secondi, se la stanza non si trova sugli altri due.
I messaggi passano da server pubblici: non inserire dati personali nei nomi.

Versione 17: server di riserva sulla porta 443; link aggiornato di Topolino goloso.

Versione 16: nuovo gioco Impostor Football.

Versione 15: nuova schermata principale in 3D (`hall.js`, con three.js 0.159 in `three.min.js`); `screens.js` disegna gli schermi animati dei cabinati. Nuova grafica delle stanze.

Versione 13: correzioni a Impostore.

Versione 12: nuovo gioco Impostore.

Versione 6: uscita protetta (tasto indietro), ripresa della partita dopo il ricaricamento, Bacchette a due nastri in 4, Memory adattato allo schermo.

Pubblicazione: ogni push su `main` aggiorna il sito tramite GitHub Pages. Se l'aggiornamento "pages build and deployment" resta in coda nella scheda Actions, annullarlo e fare un nuovo push.
