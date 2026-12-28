// =====================================================================
// SALA GIOCHI – calciatori di Impostor Football
// Una riga per calciatore:  nome|ruolo|nazione|giocatore simile
//   ruolo: P portiere, D difensore, C centrocampista, A attaccante; nazione: sigla di NAT
//   il giocatore simile è usato solo come indizio per l'impostore (se manca, ne sceglie uno il gioco)
// I tre gruppi dicono quanto spesso escono: 1 = famosissimi, 2 = conosciuti, 3 = per intenditori.
// Per aggiungere un calciatore basta scrivere una riga nel gruppo giusto.
// =====================================================================
window.SG_PLAYERS = { NAT: {"ALB": "Albania", "ALG": "Algeria", "ANG": "Angola", "ARG": "Argentina", "ARM": "Armenia", "AUS": "Australia", "AUT": "Austria", "BEL": "Belgio", "BFA": "Burkina Faso", "BIH": "Bosnia", "BLR": "Bielorussia", "BRA": "Brasile", "BUL": "Bulgaria", "CAN": "Canada", "CGO": "Congo", "CHI": "Cile", "CIV": "Costa d'Avorio", "CMR": "Camerun", "COD": "RD Congo", "COL": "Colombia", "CPV": "Capo Verde", "CRC": "Costa Rica", "CRO": "Croazia", "CTA": "Rep. Centrafricana", "CYP": "Cipro", "CZE": "Repubblica Ceca", "DEN": "Danimarca", "ECU": "Ecuador", "EGY": "Egitto", "ENG": "Inghilterra", "EQG": "Guinea Equatoriale", "ESP": "Spagna", "EST": "Estonia", "FIN": "Finlandia", "FRA": "Francia", "FRO": "Isole Faroe", "GAB": "Gabon", "GAM": "Gambia", "GEO": "Georgia", "GER": "Germania", "GHA": "Ghana", "GNB": "Guinea-Bissau", "GRE": "Grecia", "GUI": "Guinea", "HON": "Honduras", "HUN": "Ungheria", "IDN": "Indonesia", "IRL": "Irlanda", "IRN": "Iran", "IRQ": "Iraq", "ISL": "Islanda", "ISR": "Israele", "ITA": "Italia", "JAM": "Giamaica", "JPN": "Giappone", "KEN": "Kenya", "KOR": "Corea del Sud", "KVX": "Kosovo", "LBR": "Liberia", "LBY": "Libia", "LIE": "Liechtenstein", "LTU": "Lituania", "MAR": "Marocco", "MDA": "Moldavia", "MEX": "Messico", "MKD": "Macedonia del Nord", "MLI": "Mali", "MNE": "Montenegro", "MTN": "Mauritania", "MTQ": "Martinica", "NED": "Olanda", "NGA": "Nigeria", "NIG": "Niger", "NIR": "Irlanda del Nord", "NOR": "Norvegia", "NZL": "Nuova Zelanda", "PAR": "Paraguay", "PER": "Perù", "POL": "Polonia", "POR": "Portogallo", "ROU": "Romania", "RSA": "Sudafrica", "RUS": "Russia", "SCO": "Scozia", "SEN": "Senegal", "SMR": "San Marino", "SRB": "Serbia", "SUI": "Svizzera", "SUR": "Suriname", "SVK": "Slovacchia", "SVN": "Slovenia", "SWE": "Svezia", "TOG": "Togo", "TRI": "Trinidad e Tobago", "TUN": "Tunisia", "TUR": "Turchia", "UKR": "Ucraina", "URU": "Uruguay", "USA": "Stati Uniti", "UZB": "Uzbekistan", "VEN": "Venezuela", "WAL": "Galles", "ZAM": "Zambia", "ZIM": "Zimbabwe"},
1: `
Ademola Lookman|A|NGA|Alex Iwobi
Adrian Mutu|A|ROU|Adriano
Adriano|A|BRA|Adrian Mutu
Alan Shearer|A|ENG|Andy Cole
Alberto Gilardino|A|ITA|Luca Toni
Alen Bokšić|A|CRO|Fabrizio Ravanelli
Alessandro Altobelli|A|ITA|Pietro Fanna
Alessandro Del Piero|A|ITA|Sebastian Giovinco
Alexander Isak|A|SWE|Mikel Oyarzabal
Alexandre Lacazette|A|FRA|Olivier Giroud
Alexandre Pato|A|BRA|Giuseppe Rossi
Alexis Sánchez|A|CHI|Pierre-Emerick Aubameyang
Alfredo Di Stéfano|A|ARG|Francisco Gento
Allan Simonsen|A|DEN|Hans Krankl
Amantino Mancini|A|BRA|Adriano
Amauri|A|ITA|Alessandro Matri
Anastasios Douvikas|A|GRE|Jesús Rodríguez
Andrea Belotti|A|ITA|Patrick Cutrone
Andriy Shevchenko|A|UKR|Hernán Crespo
Ansu Fati|A|ESP|Raphinha
Ante Rebić|A|CRO|Lucas Ocampos
Anthony Martial|A|FRA|Wissam Ben Yedder
Antoine Griezmann|A|FRA|Luis Suárez
Antonio Candreva|A|ITA|Éder
Antonio Cassano|A|ITA|Giampaolo Pazzini
Antonio Di Natale|A|ITA|Antonio Floro Flores
Antony|A|BRA|Matheus Cunha
Arjen Robben|A|NED|Mario Mandžukić
Arkadiusz Milik|A|POL|Duván Zapata
Attilio Lombardo|A|ITA|Roberto Mancini
Bruno Conti|A|ITA|Roberto Pruzzo
Bruno Giordano|A|ITA|Igor Protti
Bukayo Saka|A|ENG|Noni Madueke
Careca|A|BRA|Andrea Carnevale
Carlos Tevez|A|ARG|Sergio Agüero
Christian Pulisic|A|USA|Tammy Abraham
Christian Vieri|A|ITA|Filippo Inzaghi
Christopher Nkunku|A|FRA|Randal Kolo Muani
Ciro Immobile|A|ITA|Andrea Belotti
Claudio Caniggia|A|ARG|Rudi Völler
Cody Gakpo|A|NED|Luis Díaz
Cristiano Ronaldo|A|POR|Gonzalo Higuaín
Daniele Massaro|A|ITA|Roberto Baggio
Dario Hübner|A|ITA|Simone Inzaghi
David Neres|A|BRA|Rasmus Højlund
David Trezeguet|A|FRA|Thierry Henry
David Villa|A|ESP|Fernando Torres
Davor Šuker|A|CRO|Iván Zamorano
Dejan Savićević|A|MNE|Daniele Massaro
Denis Law|A|SCO|Gigi Meroni
Dennis Bergkamp|A|NED|Marc Overmars
Didier Drogba|A|CIV|Nicolas Anelka
Diego Costa|A|ESP|Fernando Torres
Diego Forlán|A|URU|Lukas Podolski
Diego Milito|A|ARG|Mauro Zárate
Dimitar Berbatov|A|BUL|Robin van Persie
Domenico Berardi|A|ITA|Matteo Politano
Douglas Costa|A|BRA|Kingsley Coman
Dries Mertens|A|BEL|Romelu Lukaku
Duván Zapata|A|COL|Luis Muriel
Dušan Vlahović|A|SRB|Moise Kean
Désiré Doué|A|FRA|Moussa Diaby
Eden Hazard|A|BEL|Gonzalo Higuaín
Edin Džeko|A|BIH|Mario Balotelli
Edinson Cavani|A|URU|Radamel Falcao
Emilio Butragueño|A|ESP|Jorge Valdano
Enrico Chiesa|A|ITA|Christian Vieri
Erling Haaland|A|NOR|Julián Álvarez
Estêvão|A|BRA|João Pedro
Eusébio|A|POR|Denis Law
Evan Ferguson|A|IRL|Artem Dovbyk
Ezequiel Lavezzi|A|ARG|Germán Denis
Fabio Quagliarella|A|ITA|Simone Zaza
Fabrizio Miccoli|A|ITA|Vincenzo Iaquinta
Fabrizio Ravanelli|A|ITA|Pierluigi Casiraghi
Faustino Asprilla|A|COL|Alan Shearer
Federico Bernardeschi|A|ITA|Federico Chiesa
Federico Chiesa|A|ITA|Federico Bernardeschi
Felipe Anderson|A|BRA|Pedro
Ferenc Puskás|A|HUN|Sándor Kocsis
Fernando Llorente|A|ESP|Álvaro Negredo
Fernando Torres|A|ESP|Diego Costa
Filippo Inzaghi|A|ITA|Christian Vieri
Florian Thauvin|A|FRA|Allan Saint-Maximin
Flórián Albert|A|HUN|George Best
Francesco Camarda|A|ITA|Lorenzo Colombo
Francesco Graziani|A|ITA|Paolo Pulici
Francesco Totti|A|ITA|Pablo Osvaldo
Franck Ribéry|A|FRA|Mario Gómez
Gabriel Batistuta|A|ARG|Abel Balbo
Gabriel Jesus|A|BRA|Gabriel Martinelli
Gabriel Martinelli|A|BRA|Gabriel Jesus
Gareth Bale|A|WAL|Ángel Di María
Garrincha|A|BRA|Mário Zagallo
Gary Lineker|A|ENG|Chris Waddle
George Best|A|NIR|Denis Law
George Weah|A|LBR|Marco Simone
Gerd Müller|A|GER|Uli Hoeneß
Gervinho|A|CIV|Olivier Giroud
Giampiero Boniperti|A|ITA|Guglielmo Gabetto
Gianfranco Zola|A|ITA|Benito Carbone
Gianluca Scamacca|A|ITA|Andrea Pinamonti
Gianluca Vialli|A|ITA|Attilio Lombardo
Gianluigi Lentini|A|ITA|Aldo Serena
Gigi Riva|A|ITA|Roberto Boninsegna
Giorgio Chinaglia|A|ITA|Bruno Giordano
Giuseppe Meazza|A|ITA|Raimundo Orsi
Giuseppe Rossi|A|ITA|Amauri
Giuseppe Signori|A|ITA|Roberto Mancini
Gonzalo Higuaín|A|ARG|Fernando Torres
Graziano Pellè|A|ITA|Roberto Inglese
Gunnar Nordahl|A|SWE|Antonio Valentín Angelillo
Hakan Şükür|A|TUR|Álvaro Recoba
Harry Kane|A|ENG|Dominic Solanke
Hernán Crespo|A|ARG|Sérgio Conceição
Hirving Lozano|A|MEX|Khvicha Kvaratskhelia
Hristo Stoichkov|A|BUL|Romário
Igor Belanov|A|UKR|Oleg Blokhin
Igor Protti|A|ITA|Paolo Di Canio
Ivan Perišić|A|CRO|Josip Brekalo
Iván Zamorano|A|CHI|Ronaldo il Fenomeno
Jack Grealish|A|ENG|Jadon Sancho
Jadon Sancho|A|ENG|Marcus Rashford
Jamie Vardy|A|ENG|Ayoze Pérez
Jean-Pierre Papin|A|FRA|Marco van Basten
Joaquín Correa|A|ARG|Lucas Ocampos
Johan Cruijff|A|NED|Johnny Rep
Jonathan David|A|CAN|Loïs Openda
José Callejón|A|ESP|Joaquín
João Félix|A|POR|Rafael Leão
João Mário|A|POR|Marko Arnautović
Julio Baptista|A|BRA|Robinho
Julián Álvarez|A|ARG|Sergio Agüero
Jürgen Klinsmann|A|GER|Gianluca Vialli
Kai Havertz|A|GER|Gabriel Jesus
Karim Benzema|A|FRA|Cristiano Ronaldo
Karl-Heinz Rummenigge|A|GER|Jürgen Klinsmann
Kenan Yıldız|A|TUR|Matìas Soulé
Kevin Keegan|A|ENG|Trevor Francis
Khvicha Kvaratskhelia|A|GEO|Bradley Barcola
Kingsley Coman|A|FRA|Douglas Costa
Kylian Mbappé|A|FRA|Christopher Nkunku
Lamine Yamal|A|ESP|Ansu Fati
Lautaro Martínez|A|ARG|Marcus Thuram
Leroy Sané|A|GER|Serge Gnabry
Lionel Messi|A|ARG|Ángel Di María
Lorenzo Insigne|A|ITA|Fabio Quagliarella
Loïs Openda|A|BEL|Jonathan David
Luca Toni|A|ITA|Alberto Gilardino
Lucas Ocampos|A|ARG|Joaquín Correa
Luis Díaz|A|COL|Cody Gakpo
Luis Muriel|A|COL|Duván Zapata
Luis Suárez|A|URU|Roberto Firmino
Luka Jović|A|SRB|Álvaro Morata
Lukas Podolski|A|GER|Diego Forlán
Luís Fabiano|A|BRA|Julio Baptista
Luís Figo|A|POR|Javier Saviola
Marcelo Salas|A|CHI|Paolo Di Canio
Marco Delvecchio|A|ITA|Vincenzo Montella
Marco Simone|A|ITA|George Weah
Marco van Basten|A|NED|Patrick Kluivert
Marcus Rashford|A|ENG|Jadon Sancho
Marcus Thuram|A|FRA|Lautaro Martínez
Mario Balotelli|A|ITA|Éder
Mario Gómez|A|GER|Mario Mandžukić
Mario Kempes|A|ARG|Roberto Bettega
Mario Mandžukić|A|CRO|Nikola Kalinić
Marko Arnautović|A|AUT|Rodrigo Palacio
Matteo Politano|A|ITA|Domenico Berardi
Mattia Destro|A|ITA|Sergio Floccari
Matìas Soulé|A|ARG|Francisco Conceição
Mauro Icardi|A|ARG|Joaquín Correa
Michael Laudrup|A|DEN|Attilio Lombardo
Michael Olise|A|FRA|Mathys Tel
Michael Owen|A|ENG|Steve McManaman
Mikel Oyarzabal|A|ESP|Alexander Isak
Mirko Vučinić|A|MNE|Luca Toni
Miroslav Klose|A|GER|Julio Ricardo Cruz
Mohamed Salah|A|EGY|Raheem Sterling
Moise Kean|A|ITA|Dušan Vlahović
Moussa Diaby|A|FRA|Leon Bailey
Nani|A|POR|Edinson Cavani
Nicolas Anelka|A|FRA|Loïc Rémy
Nicolas Pépé|A|CIV|Gervinho
Nikola Kalinić|A|CRO|Mattia Destro
Oleg Blokhin|A|UKR|Igor Belanov
Oliver Bierhoff|A|GER|Maurizio Ganz
Olivier Giroud|A|FRA|Alexandre Lacazette
Omar Marmoush|A|EGY|Serhou Guirassy
Omar Sívori|A|ARG|José Altafini
Ousmane Dembélé|A|FRA|Désiré Doué
Pablo Osvaldo|A|ITA|Antonio Cassano
Paco Alcácer|A|ESP|Roberto Soldado
Paolo Di Canio|A|ITA|Igor Protti
Paolo Pulici|A|ITA|Francesco Graziani
Paolo Rossi|A|ITA|Giuseppe Galderisi
Papu Gómez|A|ARG|Diego Perotti
Patrick Kluivert|A|NED|Marc Overmars
Paulo Dybala|A|ARG|Andrea Belotti
Pedro|A|ESP|Iago Falque
Pedro Neto|A|POR|Christian Pulisic
Pelé|A|BRA|Garrincha
Phil Foden|A|ENG|Jack Grealish
Pierluigi Casiraghi|A|ITA|Fabrizio Ravanelli
Pierre-Emerick Aubameyang|A|GAB|Robert Lewandowski
Pio Esposito|A|ITA|Matteo Politano
Radamel Falcao|A|COL|Diego Costa
Rafael Leão|A|POR|João Félix
Raheem Sterling|A|ENG|Mohamed Salah
Randal Kolo Muani|A|FRA|Hugo Ekitike
Raphinha|A|BRA|Ousmane Dembélé
Rasmus Højlund|A|DEN|Duván Zapata
Raúl González|A|ESP|Fernando Morientes
Riccardo Orsolini|A|ITA|Andreas Skov Olsen
Rivaldo|A|BRA|Ronaldo il Fenomeno
Riyad Mahrez|A|ALG|Leroy Sané
Robert Lewandowski|A|POL|Pierre-Emerick Aubameyang
Roberto Baggio|A|ITA|Anselmo Robbiati
Roberto Bettega|A|ITA|Franco Causio
Roberto Firmino|A|BRA|Luis Suárez
Roberto Mancini|A|ITA|Giuseppe Signori
Roberto Pruzzo|A|ITA|Bruno Conti
Robin van Persie|A|NED|Dimitar Berbatov
Robinho|A|BRA|Amantino Mancini
Rodrigo Palacio|A|ARG|Mattia Destro
Rodrygo|A|BRA|Vinicius Júnior
Roger Milla|A|CMR|Salvatore Schillaci
Romelu Lukaku|A|BEL|Alexis Sánchez
Romário|A|BRA|Bebeto
Ronaldinho|A|BRA|Rivaldo
Ronaldo il Fenomeno|A|BRA|Rivaldo
Rudi Völler|A|GER|Claudio Caniggia
Ruud van Nistelrooy|A|NED|Raúl González
Sadio Mané|A|SEN|Ivan Perišić
Salvatore Schillaci|A|ITA|Aldo Serena
Samuel Eto'o|A|CMR|Zlatan Ibrahimović
Santiago Castro|A|ARG|Joshua Zirkzee
Santiago Giménez|A|MEX|Noah Okafor
Sebastian Giovinco|A|ITA|Amauri
Serge Gnabry|A|GER|Kai Havertz
Sergio Agüero|A|ARG|Carlos Tevez
Serhou Guirassy|A|GUI|Omar Marmoush
Silvio Piola|A|ITA|Guglielmo Gabetto
Simone Inzaghi|A|ITA|Enrico Chiesa
Stanley Matthews|A|ENG|Jimmy Greaves
Stephan El Shaarawy|A|ITA|Fabio Borini
Stevan Jovetić|A|MNE|Mario Balotelli
Suso|A|ESP|Pablo Sarabia
Sérgio Conceição|A|POR|Hernán Crespo
Tammy Abraham|A|ENG|Christopher Nkunku
Thierry Henry|A|FRA|David Trezeguet
Thomas Müller|A|GER|Mario Gómez
Timo Werner|A|GER|Ivan Perišić
Victor Osimhen|A|NGA|Jonathan David
Viktor Gyökeres|A|SWE|Gabriel Martinelli
Vincenzo Iaquinta|A|ITA|Fabrizio Miccoli
Vincenzo Montella|A|ITA|Marco Delvecchio
Vinicius Júnior|A|BRA|Rodrygo
Wayne Rooney|A|ENG|Romelu Lukaku
Zbigniew Boniek|A|POL|Alessandro Altobelli
Zlatan Ibrahimović|A|SWE|Samuel Eto'o
Álvaro Morata|A|ESP|Luka Jović
Álvaro Recoba|A|URU|Hakan Şükür
Ángel Di María|A|ARG|Gonzalo Higuaín
Éder|A|ITA|Giampaolo Pazzini
Éric Cantona|A|FRA|Alen Bokšić
Érik Lamela|A|ARG|Diego Perotti
Aaron Ramsey|C|WAL|Claudio Marchisio
Adrien Rabiot|C|FRA|Mattéo Guendouzi
Agostino Di Bartolomei|C|ITA|Carlo Ancelotti
Alessio Tacchinardi|C|ITA|Antonio Conte
Alexis Mac Allister|C|ARG|Curtis Jones
Allan|C|BRA|Jorginho
Anderson (ex Man United)|C|BRA|Bastian Schweinsteiger
Andrea Pirlo|C|ITA|Riccardo Montolivo
Andrés Iniesta|C|ESP|Xavi
Antonio Conte|C|ITA|Alessio Tacchinardi
Arda Güler|C|TUR|Jude Bellingham
Arthur Melo|C|BRA|Douglas Luiz
Arturo Vidal|C|CHI|Miralem Pjanić
Aurélien Tchouaméni|C|FRA|Youssouf Fofana
Bastian Schweinsteiger|C|GER|Anderson (ex Man United)
Bernardo Silva|C|POR|Thomas Lemar
Bernd Schuster|C|GER|Gheorghe Hagi
Blaise Matuidi|C|FRA|Adrien Rabiot
Bobby Charlton|C|ENG|Bryan Robson
Bruno Fernandes|C|POR|Nicolò Zaniolo
Bruno Guimarães|C|BRA|Sandro Tonali
Bryan Cristante|C|ITA|Davide Zappacosta
Carlo Ancelotti|C|ITA|Roberto Donadoni
Carlos Valderrama|C|COL|Freddy Rincón
Casemiro|C|BRA|Aurélien Tchouaméni
Cesc Fàbregas|C|ESP|Santi Cazorla
Christian Eriksen|C|DEN|Dele Alli
Clarence Seedorf|C|NED|Urby Emanuelson
Claude Makélélé|C|FRA|Michael Ballack
Claudio Marchisio|C|ITA|Alberto Aquilani
Cole Palmer|C|ENG|Mason Mount
Cristiano Doni|C|ITA|Sergio Volpi
Damiano Tommasi|C|ITA|Eusebio Di Francesco
Dani Olmo|C|ESP|Fermin López
Daniele De Rossi|C|ITA|Matteo Brighi
David Beckham|C|ENG|Paul Scholes
David Silva|C|ESP|Sergio Canales
Declan Rice|C|ENG|James Ward-Prowse
Deco|C|POR|Costinha
Dejan Kulusevski|C|SWE|Rodrigo Bentancur
Dele Alli|C|ENG|Christian Eriksen
Demetrio Albertini|C|ITA|Diego Fuser
Didier Deschamps|C|FRA|Zinédine Zidane
Diego Armando Maradona|C|ARG|Giuseppe Giannini
Diego Simeone|C|ARG|Juan Sebastián Verón
Dino Baggio|C|ITA|Gabriele Pin
Dominik Szoboszlai|C|HUN|Xavi Simons
Douglas Luiz|C|BRA|Arthur Melo
Edgar Davids|C|NED|Paulo Sousa
Eduardo Camavinga|C|FRA|Enzo Le Fée
Enzo Fernández|C|ARG|Conor Gallagher
Esteban Cambiasso|C|ARG|Felipe Melo
Fabinho|C|BRA|Lucas Leiva
Fabio Capello|C|ITA|Romeo Benetti
Federico Valverde|C|URU|Eduardo Camavinga
Fermin López|C|ESP|Dani Olmo
Fernando Redondo|C|ARG|David Beckham
Filip Kostić|C|SRB|Manuel Locatelli
Florian Wirtz|C|GER|Dominik Szoboszlai
Franck Kessié|C|CIV|Mario Pašalić
Frank Lampard|C|ENG|Cesc Fàbregas
Frank Rijkaard|C|NED|Ruud Gullit
Frenkie de Jong|C|NED|Gavi
Gaizka Mendieta|C|ESP|Pablo Aimar
Gavi|C|ESP|Pedri
Gennaro Gattuso|C|ITA|Antonio Nocerino
Georginio Wijnaldum|C|NED|Kevin Strootman
Gheorghe Hagi|C|ROU|Pep Guardiola
Giacomo Bonaventura|C|ITA|Josip Iličić
Giancarlo Antognoni|C|ITA|Gabriele Oriali
Gianni Rivera|C|ITA|Giovanni Lodetti
Giovanni Trapattoni|C|ITA|Romano Fogli
Giuseppe Giannini|C|ITA|Carlo Ancelotti
Granit Xhaka|C|SUI|Denis Zakaria
Gökhan Inler|C|SUI|Valon Behrami
Hakan Çalhanoğlu|C|TUR|Granit Xhaka
Henrikh Mkhitaryan|C|ARM|Marcel Sabitzer
Hernanes|C|BRA|Felipe Melo
Hidetoshi Nakata|C|JPN|Renato Olive
Houssem Aouar|C|ALG|Nemanja Matić
Isco|C|ESP|Marco Asensio
Ismaël Bennacer|C|ALG|Samuele Ricci
Ivan Rakitić|C|CRO|Saúl Ñíguez
Jamal Musiala|C|GER|Joshua Kimmich
James Rodríguez|C|COL|Toni Kroos
Javier Mascherano|C|ARG|Alex Song
Javier Pastore|C|ARG|Josip Iličić
Jay-Jay Okocha|C|NGA|Youri Djorkaeff
Johan Neeskens|C|NED|Arie Haan
Jordan Henderson|C|ENG|Fabinho
Jorginho|C|ITA|Simone Verdi
Josef Masopust|C|CZE|Luisito Suárez
Joshua Kimmich|C|GER|Leon Goretzka
Josip Iličić|C|SVN|Jasmin Kurtić
João Neves|C|POR|Vitinha
Juan Cuadrado|C|COL|Giacomo Bonaventura
Juan Mata|C|ESP|David Silva
Juan Román Riquelme|C|ARG|Deco
Juan Sebastián Verón|C|ARG|Diego Simeone
Jude Bellingham|C|ENG|Arda Güler
Kaká|C|BRA|Emerson
Kevin De Bruyne|C|BEL|Christian Eriksen
Koke|C|ESP|Saúl Ñíguez
Kwadwo Asamoah|C|GHA|Hernanes
Leandro Paredes|C|ARG|Nemanja Matić
Leon Goretzka|C|GER|Suat Serdar
Lorenzo Pellegrini|C|ITA|Nicolò Zaniolo
Lothar Matthäus|C|GER|Enzo Scifo
Lucas Paquetá|C|BRA|Bruno Guimarães
Lucas Torreira|C|URU|Thomas Partey
Luis Alberto|C|ESP|Isco
Luis Enrique|C|ESP|Pep Guardiola
Luisito Suárez|C|ESP|Humberto Maschio
Luka Modrić|C|CRO|Mateo Kovačić
Manuel Locatelli|C|ITA|Samuele Ricci
Marcelo Brozović|C|CRO|Hakan Çalhanoğlu
Marco Asensio|C|ESP|Isco
Marco Palestra|C|ITA|Raoul Bellanova
Marco Reus|C|GER|Mario Götze
Marco Tardelli|C|ITA|Gabriele Oriali
Marco Verratti|C|ITA|Georginio Wijnaldum
Marek Hamšík|C|SVK|Valon Behrami
Mario Götze|C|GER|Marco Reus
Mark van Bommel|C|NED|Clarence Seedorf
Martin Ødegaard|C|NOR|Martín Zubimendi
Mason Mount|C|ENG|Cole Palmer
Mateo Kovačić|C|CRO|Luka Modrić
Mattéo Guendouzi|C|FRA|Adrien Rabiot
Matías Vecino|C|URU|Piotr Zieliński
Mauro Camoranesi|C|ITA|Andrea Pirlo
Mesut Özil|C|GER|Sami Khedira
Michael Ballack|C|GER|Bernd Schneider
Michel Platini|C|FRA|Massimo Bonini
Miralem Pjanić|C|BIH|Arturo Vidal
Moisés Caicedo|C|ECU|Billy Gilmour
N'Golo Kanté|C|FRA|Danny Drinkwater
Nabil Fekir|C|FRA|Tanguy Ndombele
Naby Keïta|C|GUI|Georginio Wijnaldum
Nemanja Matić|C|SRB|Tiemoué Bakayoko
Neymar|C|BRA|Rafinha Alcántara
Nico Paz|C|ARG|Martin Baturina
Nicola Berti|C|ITA|Alessandro Bianchi
Nicolò Barella|C|ITA|Matías Vecino
Nicolò Zaniolo|C|ITA|Lorenzo Pellegrini
Nigel de Jong|C|NED|Riccardo Montolivo
Nils Liedholm|C|SWE|Juan Alberto Schiaffino
Pablo Aimar|C|ARG|Kily González
Patrick Vieira|C|FRA|Robert Pirès
Paul Gascoigne|C|ENG|Dino Baggio
Paul Pogba|C|FRA|Blaise Matuidi
Paul Scholes|C|ENG|David Beckham
Paulo Roberto Falcão|C|BRA|Toninho Cerezo
Paulo Sousa|C|POR|Dino Baggio
Pavel Nedvěd|C|CZE|Emerson
Pedri|C|ESP|Gavi
Pep Guardiola|C|ESP|Luis Enrique
Philippe Coutinho|C|BRA|Neymar
Piotr Zieliński|C|POL|Matías Vecino
Radja Nainggolan|C|BEL|Kevin Strootman
Raymond Kopa|C|FRA|Didi
Riccardo Montolivo|C|ITA|Massimo Ambrosini
Robert Pirès|C|FRA|Patrick Vieira
Roberto Donadoni|C|ITA|Carlo Ancelotti
Rodri|C|ESP|Thomas Partey
Rodrigo Bentancur|C|URU|Dejan Kulusevski
Rodrigo De Paul|C|ARG|Roberto Pereyra
Roy Keane|C|IRL|Ryan Giggs
Rui Costa|C|POR|Edgar Davids
Ruud Gullit|C|NED|Alberigo Evani
Ryan Giggs|C|WAL|Roy Keane
Ryan Gravenberch|C|NED|Aleksandar Pavlovic
Sami Khedira|C|GER|Toni Kroos
Sandro Mazzola|C|ITA|Gianfranco Bedin
Sandro Tonali|C|ITA|Tommaso Pobega
Saúl Ñíguez|C|ESP|Koke
Scott McTominay|C|SCO|Henrikh Mkhitaryan
Senad Lulić|C|BIH|Lucas Biglia
Sergej Milinković-Savić|C|SRB|Luis Alberto
Sergi Roberto|C|ESP|Thiago Alcántara
Sergio Busquets|C|ESP|Thiago Alcántara
Simone Perrotta|C|ITA|Eugenio Corini
Stanislav Lobotka|C|SVK|Billy Gilmour
Steven Gerrard|C|ENG|Joe Cole
Sócrates|C|BRA|Giancarlo Antognoni
Tanguy Ndombele|C|FRA|Corentin Tolisso
Teun Koopmeiners|C|NED|Dejan Kulusevski
Thiago Alcántara|C|ESP|Cesc Fàbregas
Thomas Lemar|C|FRA|N'Golo Kanté
Tijjani Reijnders|C|NED|Matheus Nunes
Toni Kroos|C|GER|Arturo Vidal
Valentino Mazzola|C|ITA|Ezio Loik
Vitinha|C|POR|Vitinha (Genoa)
Vitinha (Genoa)|C|POR|Vitinha
Wesley Sneijder|C|NED|Rafael van der Vaart
Xabi Alonso|C|ESP|Lassana Diarra
Xavi|C|ESP|Andrés Iniesta
Xavi Simons|C|NED|Justin Kluivert
Yaya Touré|C|CIV|Frank Lampard
Zico|C|BRA|Sócrates
Zinédine Zidane|C|FRA|Christian Karembeu
Zvonimir Boban|C|CRO|Fernando Redondo
Éderson (Atalanta)|C|BRA|Yunus Musah
İlkay Gündoğan|C|GER|Sergi Roberto
Achraf Hakimi|D|MAR|Thomas Meunier
Adam Marušić|D|MNE|Stefan de Vrij
Aldair|D|BRA|Christian Panucci
Aleksandar Kolarov|D|SRB|Davide Santon
Alessandro Bastoni|D|ITA|Federico Dimarco
Alessandro Buongiorno|D|ITA|Sebastiano Luperto
Alessandro Costacurta|D|ITA|Paolo Maldini
Alessandro Florenzi|D|ITA|Alessio Romagnoli
Alessandro Nesta|D|ITA|Salvatore Bocchetti
Alessio Romagnoli|D|ITA|Alessandro Florenzi
Alex Sandro|D|BRA|Danilo
Alphonso Davies|D|CAN|Lucas Hernández
Andrea Barzagli|D|ITA|Giorgio Chiellini
Andrea Ranocchia|D|ITA|Andrea Masiello
Andreas Brehme|D|GER|Jürgen Kohler
Andrew Robertson|D|SCO|Alberto Moreno
Antonio Cabrini|D|ITA|Roberto Tricella
Antonio Rüdiger|D|GER|Mats Hummels
Ashley Young|D|ENG|Kyle Walker
Aymeric Laporte|D|ESP|Iñigo Martínez
Benjamin Pavard|D|FRA|Dayot Upamecano
Bobby Moore|D|ENG|Giacinto Facchetti
Cafu|D|BRA|Serginho
Chris Smalling|D|ENG|Ashley Young
Christian Panucci|D|ITA|Luigi Sartor
Ciro Ferrara|D|ITA|Moreno Torricelli
Claudio Gentile|D|ITA|Gaetano Scirea
Cristian Chivu|D|ROU|Walter Samuel
Cristian Romero|D|ARG|Radu Drăgușin
César Azpilicueta|D|ESP|Sergio Ramos
Dani Alves|D|BRA|Maxwell
Dani Carvajal|D|ESP|Lucas Vázquez
Daniel Passarella|D|ARG|Claudio Gentile
Danilo|D|BRA|Éder Militão
Danilo D'Ambrosio|D|ITA|Matteo Darmian
David Alaba|D|AUT|Niklas Süle
Davide Bartesaghi|D|ITA|Matteo Gabbia
Davinson Sánchez|D|COL|Cristian Romero
Dean Huijsen|D|ESP|Raúl Asencio
Destiny Udogie|D|ITA|Giuseppe Pezzella
Diego Godín|D|URU|Miranda
Elseid Hysaj|D|ALB|Giovanni Di Lorenzo
Emre Can|D|GER|Matthias Ginter
Evan Ndicka|D|CIV|Angeliño
Fabio Cannavaro|D|ITA|Fabio Grosso
Fabio Grosso|D|ITA|Marco Materazzi
Faouzi Ghoulam|D|ALG|Kostas Manolas
Federico Dimarco|D|ITA|Giuseppe Pezzella
Fikayo Tomori|D|ENG|Levi Colwill
Francesco Acerbi|D|ITA|Alessio Romagnoli
Franco Baresi|D|ITA|Mauro Tassotti
Franz Beckenbauer|D|GER|Paul Breitner
Gabriel Magalhães|D|BRA|William Saliba
Gaetano Scirea|D|ITA|Antonio Cabrini
Gerard Piqué|D|ESP|Iñigo Martínez
Giacinto Facchetti|D|ITA|Tarcisio Burgnich
Gianluca Mancini|D|ITA|Leonardo Spinazzola
Gianluca Zambrotta|D|ITA|Massimo Oddo
Giorgio Chiellini|D|ITA|Andrea Barzagli
Giovanni Di Lorenzo|D|ITA|Sebastiano Luperto
Giuseppe Bergomi|D|ITA|Luigi De Agostini
Gleison Bremer|D|BRA|Danilo
Harry Maguire|D|ENG|Matthijs de Ligt
Igor Tudor|D|CRO|Lilian Thuram
Iván Córdoba|D|COL|Roberto Carlos
Jaap Stam|D|NED|Giuseppe Favalli
Javier Zanetti|D|ARG|Lúcio
John Stones|D|ENG|Kyle Walker
John Terry|D|ENG|Gary Cahill
Jordi Alba|D|ESP|Marcos Alonso
José María Giménez|D|URU|Diego Godín
João Cancelo|D|POR|Nélson Semedo
Joško Gvardiol|D|CRO|Rúben Dias
Jérôme Boateng|D|GER|Jonathan Tah
Kakha Kaladze|D|GEO|Marek Jankulovski
Kalidou Koulibaly|D|SEN|Antonio Rüdiger
Kim Min-jae|D|KOR|Mathías Olivera
Kostas Manolas|D|GRE|Juan Jesus
Kyle Walker|D|ENG|Kieran Trippier
Laurent Blanc|D|FRA|Marcel Desailly
Leonardo Bonucci|D|ITA|Giorgio Chiellini
Lilian Thuram|D|FRA|Laurent Blanc
Lucas Hernández|D|FRA|Lucas Digne
Lúcio|D|BRA|Fabio Grosso
Maicon|D|BRA|Leandro Castán
Manuel Akanji|D|SUI|Achraf Hakimi
Marcel Desailly|D|FRA|Laurent Blanc
Marcelo|D|BRA|Fábio Coentrão
Marco Materazzi|D|ITA|Fabio Grosso
Marcos Alonso|D|ESP|Marc Cucurella
Marcos Llorente|D|ESP|Lucas Vázquez
Marek Jankulovski|D|CZE|Roberto Ayala
Marquinhos|D|BRA|Thiago Silva
Massimo Oddo|D|ITA|Gianluca Zambrotta
Mats Hummels|D|GER|Niklas Süle
Matthias Sammer|D|GER|Stefan Reuter
Matthijs de Ligt|D|NED|Daley Blind
Mauro Tassotti|D|ITA|Franco Baresi
Milan Škriniar|D|SVK|Jeison Murillo
Miranda|D|BRA|Diego Godín
Nahuel Molina|D|ARG|Nehuén Pérez
Nemanja Vidić|D|SRB|Rio Ferdinand
Niklas Süle|D|GER|Mats Hummels
Nikola Milenković|D|SRB|Murillo
Paolo Maldini|D|ITA|Alessandro Costacurta
Paolo Montero|D|URU|Ciro Ferrara
Patrice Evra|D|FRA|Mauricio Isla
Pau Cubarsí|D|ESP|Ronald Araújo
Pepe|D|POR|Ricardo Carvalho
Philipp Lahm|D|GER|Holger Badstuber
Pietro Vierchowod|D|ITA|Luca Fusi
Raphaël Varane|D|FRA|David Alaba
Raúl Albiol|D|ESP|Dani Carvajal
Ricardo Rodríguez|D|SUI|Diego Laxalt
Riccardo Calafiori|D|ITA|Nicolò Casale
Rio Ferdinand|D|ENG|Nemanja Vidić
Roberto Carlos|D|BRA|Walter Samuel
Ronald Araújo|D|URU|Pau Cubarsí
Ronald Koeman|D|NED|Frank de Boer
Rúben Dias|D|POR|Joško Gvardiol
Samuel Umtiti|D|FRA|Gerard Piqué
Sergio Ramos|D|ESP|César Azpilicueta
Siniša Mihajlović|D|SRB|Christian Panucci
Stefan Savić|D|MNE|Matija Nastasić
Stefan de Vrij|D|NED|Francesco Acerbi
Stephan Lichtsteiner|D|SUI|Dani Alves
Theo Hernández|D|FRA|Ferland Mendy
Thiago Silva|D|BRA|David Luiz
Toby Alderweireld|D|BEL|Jan Vertonghen
Trent Alexander-Arnold|D|ENG|Marcos Llorente
Vincent Candela|D|FRA|Jonathan Zebina
Vincent Kompany|D|BEL|Jérôme Boateng
Virgil van Dijk|D|NED|Emre Can
Walter Samuel|D|ARG|Cristian Chivu
Wesley França|D|BRA|Bruno Peres
William Saliba|D|FRA|Benjamin Pavard
Éder Militão|D|BRA|Danilo
Alex Meret|P|ITA|Pierluigi Gollini
Alisson|P|BRA|Rui Patrício
André Onana|P|CMR|Josep Martínez
Angelo Peruzzi|P|ITA|Gianluca Pagliuca
David de Gea|P|ESP|Thibaut Courtois
Dida|P|BRA|Jens Lehmann
Dino Zoff|P|ITA|Luciano Castellini
Ederson|P|BRA|Gianluigi Donnarumma
Edwin van der Sar|P|NED|Gianluigi Buffon
Emiliano Martínez|P|ARG|Aaron Ramsdale
Fabien Barthez|P|FRA|Peter Schmeichel
Francesco Toldo|P|ITA|Angelo Peruzzi
Gianluca Pagliuca|P|ITA|Angelo Peruzzi
Gianluigi Buffon|P|ITA|Edwin van der Sar
Gianluigi Donnarumma|P|ITA|Marco Sportiello
Guglielmo Vicario|P|ITA|Ivan Provedel
Hugo Lloris|P|FRA|Mike Maignan
Iker Casillas|P|ESP|Diego López
Ivan Provedel|P|ITA|Guglielmo Vicario
Jan Oblak|P|SVN|David de Gea
Joan García|P|ESP|Pau López
Joe Hart|P|ENG|Salvatore Sirigu
Júlio César|P|BRA|Samir Handanović
Keylor Navas|P|CRC|Kevin Trapp
Lev Yashin|P|RUS|Giuliano Sarti
Manuel Neuer|P|GER|Marc-André ter Stegen
Marc-André ter Stegen|P|GER|Wojciech Szczęsny
Marco Carnesecchi|P|ITA|Ionuț Radu
Mike Maignan|P|FRA|Lucas Chevalier
Mile Svilar|P|SRB|Vanja Milinković-Savić
Oliver Kahn|P|GER|Manuel Neuer
Pepe Reina|P|ESP|Diego López
Peter Schmeichel|P|DEN|Fabien Barthez
Petr Čech|P|CZE|David Ospina
René Higuita|P|COL|Walter Zenga
Salvatore Sirigu|P|ITA|Mattia Perin
Samir Handanović|P|SVN|Orestis Karnezis
Stefano Tacconi|P|ITA|Dino Zoff
Thibaut Courtois|P|BEL|Kepa Arrizabalaga
Vanja Milinković-Savić|P|SRB|Alex Meret
Walter Zenga|P|ITA|Gianluca Pagliuca
Wojciech Szczęsny|P|POL|Neto (portiere)
`,
2: `
Aaron Lennon|A|ENG|Theo Walcott
Abel Balbo|A|ARG|Gabriel Batistuta
Adolfo Pedernera|A|ARG|José Manuel Moreno
Ahn Jung-hwan|A|KOR|Fabio Bazzani
Albert Guðmundsson|A|ISL|Mateo Retegui
Alberto Bigon|A|ITA|Walter Novellino
Alberto Paloschi|A|ITA|Marco Borriello
Alcides Ghiggia|A|URU|John Charles
Aldo Serena|A|ITA|Pietro Paolo Virdis
Alejandro Garnacho|A|ARG|Jadon Sancho
Alessandro Matri|A|ITA|Antonio Floro Flores
Alessandro Melli|A|ITA|Massimo Agostini
Alessandro Rosina|A|ITA|Massimo Maccarone
Alessio Cerci|A|ITA|Alberto Gilardino
Alex Iwobi|A|NGA|Ademola Lookman
Alexander Sørloth|A|NOR|André Silva
Alexis Saelemaekers|A|BEL|Riccardo Orsolini
Ali Daei|A|IRN|Carsten Jancker
Allan Saint-Maximin|A|FRA|Florian Thauvin
Amad Diallo|A|CIV|Anthony Elanga
Amarildo|A|BRA|Jair da Costa
Amedeo Biavati|A|ITA|Angelo Schiavio
Amine Gouiri|A|ALG|Serhou Guirassy
Andrea Adorante|A|ITA|Francesco Camarda
Andrea Carnevale|A|ITA|Ruggiero Rizzitelli
Andrea Petagna|A|ITA|Manolo Gabbiadini
Andrea Pinamonti|A|ITA|Gianluca Scamacca
Andrea Silenzi|A|ITA|Paolo Poggi
Andreas Skov Olsen|A|DEN|Riccardo Orsolini
Andrey Arshavin|A|RUS|Lukas Podolski
André Schürrle|A|GER|Julian Draxler
André Silva|A|POR|Alexander Sørloth
André-Pierre Gignac|A|FRA|Loïc Rémy
Andy Cole|A|ENG|Teddy Sheringham
Ange-Yoan Bonny|A|CIV|Mehdi Taremi
Angelo Domenghini|A|ITA|Roberto Boninsegna
Angelo Schiavio|A|ITA|Amedeo Biavati
Anselmo Robbiati|A|ITA|Roberto Baggio
Anthony Elanga|A|SWE|Amad Diallo
Anthony Gordon|A|ENG|Jack Harrison
Antoine Semenyo|A|GHA|Rayan Cherki
Antonio Floro Flores|A|ITA|Sergio Floccari
Antonio Sanabria|A|PAR|Giovanni Simeone
Antonio Valentín Angelillo|A|ARG|Pedro Manfredini
Arda Turan|A|TUR|David Villa
Aritz Aduriz|A|ESP|Roberto Soldado
Armand Laurienté|A|FRA|Hamed Junior Traorè
Arnaut Danjuma|A|NED|Anthony Gordon
Arnór Guðjohnsen|A|ISL|Rob Rensenbrink
Artem Dovbyk|A|UKR|Evan Ferguson
Assane Diao|A|SEN|Jesús Rodríguez
Ayoze Pérez|A|ESP|Borja Iglesias
Bafétimbi Gomis|A|FRA|André-Pierre Gignac
Bebeto|A|BRA|Romário
Benito Carbone|A|ITA|Francesco Moriero
Benito Lorenzi|A|ITA|Lennart Skoglund
Benjamin Šeško|A|SVN|Rasmus Højlund
Bernardo Corradi|A|ITA|Roberto Muzzi
Beto|A|GNB|Lorenzo Lucca
Bojan Krkić|A|ESP|Jérémy Ménez
Borja Iglesias|A|ESP|Ayoze Pérez
Boudewijn Zenden|A|NED|Patrick Kluivert
Boulaye Dia|A|SEN|Nicolas Jackson
Bradley Barcola|A|FRA|Khvicha Kvaratskhelia
Brahim Díaz|A|MAR|Luka Jović
Brennan Johnson|A|WAL|Michael Olise
Brian Laudrup|A|DEN|Roberto Baggio
Bruno Mora|A|ITA|José Altafini
Bryan Mbeumo|A|CMR|Antony
Bryan Roy|A|NED|Francesco Baiano
Carlos Alberto Aguilera|A|URU|Tomáš Skuhravý
Carlos Bacca|A|COL|Luis Muriel
Carsten Jancker|A|GER|Oliver Bierhoff
Cengiz Ünder|A|TUR|Alexis Saelemaekers
Cha Bum-kun|A|KOR|Kenny Dalglish
Chris Waddle|A|ENG|Gary Lineker
Christian Benteke|A|BEL|Divock Origi
Christian Kouamé|A|CIV|Patrick Cutrone
Christophe Dugarry|A|FRA|Ibrahim Ba
Ché Adams|A|SCO|Antonio Sanabria
Claudio López|A|ARG|Hernán Crespo
Claudio Pizarro|A|PER|Lukas Podolski
Claudio Sala|A|ITA|Paolo Pulici
Cristian Tello|A|ESP|Joaquín
Cuauhtémoc Blanco|A|MEX|Edmundo
Damien Duff|A|IRL|Dimitar Berbatov
Dan Corneliusson|A|SWE|Stefano Borgonovo
Dan Ndoye|A|SUI|Riccardo Orsolini
Daniel Bertoni|A|ARG|Ramón Díaz
Daniel Fonseca|A|URU|Gianfranco Zola
Daniel Sturridge|A|ENG|Fernando Torres
Darko Pančev|A|MKD|Jürgen Klinsmann
Darwin Núñez|A|URU|Hugo Ekitike
Darío Silva|A|URU|Luís Oliveira
David Ginola|A|FRA|George Weah
Demba Ba|A|SEN|Loïc Rémy
Deniz Undav|A|GER|Nick Woltemade
Dennis Man|A|ROU|Matija Frigan
Denílson|A|BRA|Mário Jardel
Diego Perotti|A|ARG|Érik Lamela
Diego Tristán|A|ESP|Roy Makaay
Diogo Jota|A|POR|Pedro Neto
Dirk Kuyt|A|NED|Maxi Rodríguez
Divock Origi|A|BEL|Christian Benteke
Djibril Cissé|A|FRA|Loïc Rémy
Domenico Marocchino|A|ITA|Paolo Rossi
Dominic Calvert-Lewin|A|ENG|Jack Harrison
Dominic Solanke|A|ENG|Jermain Defoe
Dominique Rocheteau|A|FRA|David Ginola
Donyell Malen|A|NED|Matìas Soulé
Dragan Džajić|A|SRB|George Best
Dušan Tadić|A|SRB|Theo Walcott
Dwight Yorke|A|TRI|Ole Gunnar Solskjær
Ebbe Sand|A|DEN|Raúl González
Edmundo|A|BRA|Predrag Mijatović
Edon Zhegrova|A|KVX|Timothy Weah
Eduardo Salvio|A|ARG|Maxi Rodríguez
El Bilal Touré|A|MLI|Folarin Balogun
El-Hadji Diouf|A|SEN|Harry Kewell
Eldor Shomurodov|A|UZB|Gianluca Lapadula
Elif Elmas|A|MKD|Giovanni Simeone
Emil Forsberg|A|SWE|Timo Werner
Emil Kostadinov|A|BUL|Hristo Stoichkov
Emile Heskey|A|ENG|Michael Owen
Emmanuel Adebayor|A|TOG|Fernando Llorente
Endrick|A|BRA|Gift Orban
Eran Zahavi|A|ISR|Mauricio Pinilla
Exequiel Zeballos|A|ARG|Lorenzo Colombo
Ezio Pascutti|A|ITA|Harald Nielsen
Fabio Bazzani|A|ITA|Francesco Flachi
Fabio Borini|A|ITA|Stephan El Shaarawy
Felipe Caicedo|A|ECU|Ciro Immobile
Fernando Chalana|A|POR|João Pinto
Fernando Morientes|A|ESP|Raúl González
Ferran Torres|A|ESP|Paco Alcácer
Filippo Maniero|A|ITA|Marco Delvecchio
Finidi George|A|NGA|Nwankwo Kanu
Florin Răducioiu|A|ROU|Roberto Baggio
Folarin Balogun|A|USA|El Bilal Touré
Francesco Baiano|A|ITA|Roberto Rambaudi
Francesco Caputo|A|ITA|Andrea Pinamonti
Francesco Flachi|A|ITA|Fabio Bazzani
Francesco Moriero|A|ITA|Benito Carbone
Francisco Conceição|A|POR|Matìas Soulé
Francisco Gento|A|ESP|Alfredo Di Stéfano
Francisco Lojacono|A|ITA|Amarildo
Franco Causio|A|ITA|Roberto Bettega
Frédéric Kanouté|A|MLI|Luís Fabiano
Gabigol|A|BRA|Alexandre Pato
Geoff Hurst|A|ENG|Jimmy Greaves
Geovany Quenda|A|POR|Pedro Gonçalves
Gerard Deulofeu|A|ESP|Suso
Gerard Moreno|A|ESP|Samu Castillejo
Germán Denis|A|ARG|Maxi López
Giacomo Raspadori|A|ITA|Gianluca Scamacca
Giampaolo Pazzini|A|ITA|Éder
Gianluca Caprari|A|ITA|Antonio Candreva
Gianluca Lapadula|A|PER|Leonardo Pavoletti
Gift Orban|A|NGA|Endrick
Gigi Meroni|A|ITA|Mario Corso
Giovanni Simeone|A|ARG|Krzysztof Piątek
Giuseppe Galderisi|A|ITA|Pietro Fanna
Giuseppe Savoldi|A|ITA|Luciano Chiarugi
Giuseppe Virgili|A|ITA|Miguel Montuori
Gonzalo García|A|ESP|Álvaro Morata
Gonçalo Ramos|A|POR|Moise Kean
Goran Pandev|A|MKD|Stevan Jovetić
Grafite|A|BRA|Ivica Olić
Grzegorz Lato|A|POL|Zbigniew Boniek
Grégoire Defrel|A|MTQ|Francesco Caputo
Guglielmo Gabetto|A|ITA|Romeo Menti
Guillermo Barros Schelotto|A|ARG|Martín Palermo
Gustav Isaksen|A|DEN|Vedat Muriqi
Gustavo Bartelt|A|ARG|Gabriel Batistuta
Hakim Ziyech|A|MAR|Pedro Neto
Hamed Junior Traorè|A|CIV|Jeremie Boga
Hans Krankl|A|AUT|Allan Simonsen
Harald Nielsen|A|DEN|Ezio Pascutti
Harry Kewell|A|AUS|El-Hadji Diouf
Hatem Ben Arfa|A|FRA|Jérémy Ménez
Helmut Rahn|A|GER|Stanley Matthews
Henrik Larsson|A|SWE|Luís Figo
Hossam Hassan|A|EGY|Niall Quinn
Hugo Ekitike|A|FRA|Randal Kolo Muani
Hugo Sánchez|A|MEX|Paulo Futre
Iago Aspas|A|ESP|Gerard Deulofeu
Iago Falque|A|ESP|Juan Iturbe
Ian Rush|A|WAL|Pietro Paolo Virdis
Ian Wright|A|ENG|Robbie Fowler
Ibrahim Ba|A|FRA|Christophe Dugarry
Igor Jesus|A|BRA|Dan Ndoye
Igor Kolyvanov|A|RUS|Giuseppe Signori
Ilie Dumitrescu|A|ROU|David Ginola
Ishak Belfodil|A|ALG|Vedad Ibišević
Ivan Toney|A|ENG|Dominic Calvert-Lewin
Ivica Olić|A|CRO|Mario Mandžukić
Iñaki Williams|A|GHA|Mohammed Kudus
Jack Harrison|A|ENG|Dominic Calvert-Lewin
Jair da Costa|A|BRA|Joaquín Peiró
Jairzinho|A|BRA|Tostão
Jamie Gittens|A|ENG|Jadon Sancho
Jan Koller|A|CZE|Vladimír Šmicer
Jari Litmanen|A|FIN|Marc Overmars
Jarrod Bowen|A|ENG|Mohammed Kudus
Javier Chevantón|A|URU|Ludovic Giuly
Javier Saviola|A|ARG|Luís Figo
Jeremie Boga|A|CIV|Hamed Junior Traorè
Jeremy Doku|A|BEL|Raphinha
Jermain Defoe|A|ENG|Peter Crouch
Jesús Rodríguez|A|ESP|Assane Diao
Jimmy Floyd Hasselbaink|A|NED|Andriy Shevchenko
Jimmy Greaves|A|ENG|Kurt Hamrin
Joaquín|A|ESP|Samu Castillejo
Joaquín Peiró|A|ESP|Jair da Costa
Joe Jordan|A|SCO|Paolo Rossi
John Charles|A|WAL|Omar Sívori
Johnny Rep|A|NED|Johan Cruijff
Jon Dahl Tomasson|A|DEN|Ronaldinho
Jonathan Biabiany|A|FRA|Antonio Cassano
Jonathan Ikone|A|FRA|Nicolas Pépé
Jorge Valdano|A|ARG|Emilio Butragueño
Josef Martínez|A|VEN|Rolando Bianchi
Joshua Zirkzee|A|NED|Thijs Dallinga
Josip Brekalo|A|CRO|Marko Pjaca
José Altafini|A|ITA|Ângelo Sormani
José Antonio Reyes|A|ESP|Fernando Llorente
José Manuel Moreno|A|ARG|Adolfo Pedernera
João Pedro|A|BRA|Evan Ferguson
João Pedro Galvão|A|ITA|Andrea Petagna
João Pinto|A|POR|Nuno Gomes
Juan Iturbe|A|PAR|Alessio Cerci
Julian Draxler|A|GER|André Schürrle
Julinho|A|BRA|Miguel Montuori
Julio Ricardo Cruz|A|ARG|Mauro Zárate
Just Fontaine|A|FRA|Alfredo Di Stéfano
Jérémy Ménez|A|FRA|Marco Borriello
Kalusha Bwalya|A|ZAM|Romário
Kamaldeen Sulemana|A|GHA|Jeremie Boga
Kaoru Mitoma|A|JPN|Leandro Trossard
Karel Poborský|A|CZE|Kennet Andersson
Karim Adeyemi|A|GER|Donyell Malen
Karl-Heinz Riedle|A|GER|Rubén Sosa
Kazuyoshi Miura|A|JPN|Marco Nappi
Keinan Davis|A|ENG|Ollie Watkins
Keita Baldé|A|SEN|João Mário
Kennet Andersson|A|SWE|Giuseppe Signori
Kenny Dalglish|A|SCO|Ian Rush
Kerim Alajbegović|A|BIH|Kenan Yıldız
Kevin Kurányi|A|GER|Demba Ba
Kevin Lasagna|A|ITA|Gianluca Caprari
Kevin Mirallas|A|BEL|José Callejón
Khouma Babacar|A|SEN|Luis Muriel
Kiko Narváez|A|ESP|Hugo Sánchez
Klaas-Jan Huntelaar|A|NED|Antonio Cassano
Krzysztof Piątek|A|POL|Giovanni Simeone
Kurt Hamrin|A|SWE|Bruno Mora
Ladislao Kubala|A|ESP|Sándor Kocsis
Larbi Benbarek|A|MAR|Romeo Menti
Leandro Trossard|A|BEL|Kaoru Mitoma
Lennart Skoglund|A|SWE|Benito Lorenzi
Leon Bailey|A|JAM|Moussa Diaby
Leonardo Pavoletti|A|ITA|João Pedro Galvão
Leônidas|A|BRA|Amedeo Biavati
Lisandro López|A|ARG|Mauro Zárate
Lorenzo Colombo|A|ITA|Roberto Piccoli
Lorenzo Lucca|A|ITA|Beto
Loïc Rémy|A|FRA|Djibril Cissé
Luca Waldschmidt|A|GER|Max Kruse
Lucas Moura|A|BRA|Érik Lamela
Luciano Chiarugi|A|ITA|Pierino Prati
Ludovic Blas|A|FRA|Ousmane Dembélé
Ludovic Giuly|A|FRA|Thierry Henry
Luís Oliveira|A|BEL|Brian Laudrup
M'Baye Niang|A|SEN|Olivier Giroud
Maghnes Akliouche|A|FRA|Rayan Cherki
Manolo Gabbiadini|A|ITA|Fabio Quagliarella
Manor Solomon|A|ISR|Jack Harrison
Marc Overmars|A|NED|Dennis Bergkamp
Marcelo Otero|A|URU|Pasquale Luiso
Marco Borriello|A|ITA|Alessandro Matri
Marco Di Vaio|A|ITA|Rolando Bianchi
Marco Ferrante|A|ITA|Stefan Schwoch
Marco Nappi|A|ITA|Michele Padovano
Mario Corso|A|ITA|Gigi Meroni
Marius Lăcătuș|A|ROU|Stefano Borgonovo
Mark Hateley|A|ENG|Paolo Rossi
Mark Hughes|A|WAL|Gianluca Vialli
Marko Pjaca|A|CRO|Josip Brekalo
Martin Dahlin|A|SWE|Daniel Fonseca
Martín Palermo|A|ARG|Guillermo Barros Schelotto
Mason Greenwood|A|ENG|Bryan Mbeumo
Massimo Agostini|A|ITA|Alessandro Melli
Massimo Maccarone|A|ITA|Alberto Gilardino
Massimo Marazzina|A|ITA|Bernardo Corradi
Mateja Kežman|A|SRB|Andriy Shevchenko
Mateo Retegui|A|ITA|Gianluca Scamacca
Matheus Cunha|A|BRA|Ademola Lookman
Mathys Tel|A|FRA|Randal Kolo Muani
Matija Frigan|A|CRO|Ange-Yoan Bonny
Matthias Sindelar|A|AUT|Angelo Schiavio
Mattia Zaccagni|A|ITA|Moise Kean
Mauricio Pinilla|A|CHI|Alberto Paloschi
Maurizio Ganz|A|ITA|Nicola Ventola
Mauro Zárate|A|ARG|Tommaso Rocchi
Max Kruse|A|GER|Luca Waldschmidt
Maxi Gómez|A|URU|Santi Mina
Maxi López|A|ARG|Germán Denis
Maxi Rodríguez|A|ARG|Eduardo Salvio
Mehdi Taremi|A|IRN|Ange-Yoan Bonny
Michele Padovano|A|ITA|Sandro Tovalieri
Michy Batshuayi|A|BEL|Paco Alcácer
Miguel Montuori|A|ITA|Giuseppe Virgili
Milan Rapaić|A|CRO|Fabrizio Ravanelli
Milot Rashica|A|KVX|Serge Gnabry
Mohammed Kudus|A|GHA|Jarrod Bowen
Moussa Dembélé|A|FRA|Alexandre Lacazette
Musa Barrow|A|GAM|Jeremie Boga
Márcio Amoroso|A|BRA|Filippo Maniero
Mário Jardel|A|BRA|Sérgio Conceição
Mário Zagallo|A|BRA|Garrincha
Nestor Combin|A|FRA|Pierino Prati
Niall Quinn|A|IRL|Hristo Stoichkov
Nick Woltemade|A|GER|Deniz Undav
Niclas Füllkrug|A|GER|Sébastien Haller
Nico Williams|A|ESP|Ansu Fati
Nicola Amoruso|A|ITA|Michele Padovano
Nicola Caccia|A|ITA|Francesco Moriero
Nicola Sansone|A|ITA|Graziano Pellè
Nicola Ventola|A|ITA|Maurizio Ganz
Nicolas Jackson|A|SEN|Boulaye Dia
Nicolás González|A|ARG|Marko Pjaca
Nikola Krstović|A|MNE|Francesco Camarda
Noa Lang|A|NED|Khvicha Kvaratskhelia
Noah Okafor|A|SUI|Jack Harrison
Noni Madueke|A|ENG|Bukayo Saka
Nuno Gomes|A|POR|Francesco Flachi
Nwankwo Kanu|A|NGA|Dennis Bergkamp
Nándor Hidegkuti|A|HUN|Sándor Kocsis
Ole Gunnar Solskjær|A|NOR|Dwight Yorke
Oliver Neuville|A|GER|Stefan Kießling
Ollie Watkins|A|ENG|Keinan Davis
Pablo Sarabia|A|ESP|Suso
Paolo Poggi|A|ITA|Stefan Schwoch
Pasquale Luiso|A|ITA|Nicola Caccia
Patrick Cutrone|A|ITA|Roberto Piccoli
Patrick M'Boma|A|CMR|Savo Milošević
Patrik Schick|A|CZE|Tammy Abraham
Paul Van Himst|A|BEL|Flórián Albert
Pauleta|A|POR|Ronaldinho
Paulo Futre|A|POR|Jean-Pierre Papin
Pedro Gonçalves|A|POR|Geovany Quenda
Pedro Manfredini|A|ARG|Antonio Valentín Angelillo
Peter Crouch|A|ENG|Jermain Defoe
Phil Masinga|A|RSA|Nicola Ventola
Pierino Prati|A|ITA|Luciano Chiarugi
Pierre Littbarski|A|GER|Karl-Heinz Rummenigge
Pierre van Hooijdonk|A|NED|Jon Dahl Tomasson
Pietro Anastasi|A|ITA|Roberto Boninsegna
Pietro Fanna|A|ITA|Giuseppe Galderisi
Pietro Paolo Virdis|A|ITA|Aldo Serena
Preben Elkjær|A|DEN|Giuseppe Galderisi
Predrag Mijatović|A|MNE|Davor Šuker
Rabah Madjer|A|ALG|Paulo Futre
Raimundo Orsi|A|ITA|Giuseppe Meazza
Ramón Díaz|A|ARG|Daniel Bertoni
Rashidi Yekini|A|NGA|Finidi George
Rayan Cherki|A|FRA|Antoine Semenyo
Raúl Jiménez|A|MEX|Ademola Lookman
Richarlison|A|BRA|Gerard Deulofeu
Rob Rensenbrink|A|NED|Johan Cruijff
Robbie Fowler|A|ENG|Steve McManaman
Robbie Keane|A|IRL|Demba Ba
Roberto Boninsegna|A|ITA|Pietro Anastasi
Roberto Inglese|A|ITA|Graziano Pellè
Roberto Muzzi|A|ITA|Bernardo Corradi
Roberto Piccoli|A|ITA|Lorenzo Colombo
Roberto Rambaudi|A|ITA|Giuseppe Signori
Roberto Soldado|A|ESP|Paco Alcácer
Rodrigo|A|ESP|Santi Mina
Rodrigo Taddei|A|BRA|Mirko Vučinić
Rolando Bianchi|A|ITA|Sergio Floccari
Romeo Menti|A|ITA|Guglielmo Gabetto
Roy Makaay|A|NED|Diego Tristán
Rubén Sosa|A|URU|Roberto Rambaudi
Ruggiero Rizzitelli|A|ITA|Massimo Agostini
Salif Keïta|A|MLI|Gigi Riva
Samu Castillejo|A|ESP|Joaquín
Samuel Chukwueze|A|NGA|Alex Iwobi
Sandro Tovalieri|A|ITA|Nicola Ventola
Santi Mina|A|ESP|Iago Aspas
Santillana|A|ESP|Emilio Butragueño
Savo Milošević|A|SRB|Patrick M'Boma
Sergio Brighenti|A|ITA|Bruno Mora
Sergio Floccari|A|ITA|Alberto Paloschi
Sergio Pellissier|A|ITA|Alberto Paloschi
Serhij Rebrov|A|UKR|Teddy Sheringham
Shaun Wright-Phillips|A|ENG|Emmanuel Adebayor
Simone Pepe|A|ITA|Antonio Floro Flores
Simone Zaza|A|ITA|Fabio Quagliarella
Son Heung-min|A|KOR|Timo Werner
Stefan Kießling|A|GER|André Schürrle
Stefan Schwoch|A|ITA|Paolo Poggi
Stefano Borgonovo|A|ITA|Daniele Massaro
Steve McManaman|A|ENG|Michael Owen
Steven Bergwijn|A|NED|Ivan Perišić
Stéphane Chapuisat|A|SUI|Karl-Heinz Riedle
Sylvain Wiltord|A|FRA|Thierry Henry
Sándor Kocsis|A|HUN|Ferenc Puskás
Sávio|A|BRA|Arnaut Danjuma
Sébastien Haller|A|CIV|Niclas Füllkrug
Takefusa Kubo|A|JPN|Mason Greenwood
Teddy Sheringham|A|ENG|Andy Cole
Telmo Zarra|A|ESP|Ladislao Kubala
Theo Walcott|A|ENG|Aaron Lennon
Thijs Dallinga|A|NED|Joshua Zirkzee
Timothy Weah|A|USA|Edon Zhegrova
Tomas Brolin|A|SWE|Alessandro Melli
Tommaso Rocchi|A|ITA|Mauro Zárate
Tomáš Bobček|A|SVK|Matìas Soulé
Tomáš Skuhravý|A|CZE|Carlos Alberto Aguilera
Toni Polster|A|AUT|Andrea Silenzi
Tony Yeboah|A|GHA|Phil Masinga
Tore André Flo|A|NOR|Enrico Chiesa
Tostão|A|BRA|Jairzinho
Trevor Francis|A|ENG|Pietro Fanna
Troy Deeney|A|ENG|Gerard Deulofeu
Uli Hoeneß|A|GER|Gerd Müller
Uwe Seeler|A|GER|Gerd Müller
Vavá|A|BRA|Garrincha
Vedad Ibišević|A|BIH|Ishak Belfodil
Vedat Muriqi|A|KVX|Boulaye Dia
Victor Boniface|A|NGA|Patrik Schick
Vincent Aboubakar|A|CMR|Antonio Di Natale
Vincenzo Grifo|A|ITA|Serge Gnabry
Vitolo|A|ESP|Papu Gómez
Vladimír Šmicer|A|CZE|Emile Heskey
Víctor Ibarbo|A|COL|Bojan Krkić
Walter Casagrande|A|BRA|Gianluigi Lentini
Walter Novellino|A|ITA|Alberto Bigon
Wilfried Zaha|A|CIV|Michy Batshuayi
Willian|A|BRA|Timo Werner
Wissam Ben Yedder|A|FRA|Anthony Martial
Yakubu Aiyegbeni|A|NGA|Wayne Rooney
Yannick Carrasco|A|BEL|Stephan El Shaarawy
Youssef En-Nesyri|A|MAR|Sébastien Haller
Yussuf Poulsen|A|DEN|André Silva
Álvaro Negredo|A|ESP|Aritz Aduriz
Ángel Correa|A|ARG|Nicolás González
Ângelo Sormani|A|ITA|José Altafini
Abedi Pelé|C|GHA|Marco Osio
Adam Lallana|C|ENG|James Milner
Adam Wharton|C|ENG|Eberechi Eze
Adem Ljajić|C|SRB|Radja Nainggolan
Adrien Silva|C|POR|Dennis Praet
Adrien Tameze|C|CMR|Rolando Mandragora
Al-Musrati|C|LBY|Adrien Tameze
Alain Boghossian|C|FRA|Ariel Ortega
Alain Giresse|C|FRA|Jean Tigana
Alberigo Evani|C|ITA|Fausto Pari
Alberto Aquilani|C|ITA|Massimo Ambrosini
Alberto Grassi|C|ITA|Bryan Cristante
Albin Ekdal|C|SWE|Godfred Donsah
Aleksandar Pavlovic|C|GER|Ryan Gravenberch
Aleksandar Stanković|C|SRB|Nicola Zalewski
Aleksandr Golovin|C|RUS|Bernardo Silva
Aleksandr Mostovoj|C|RUS|Valerij Karpin
Alemão|C|BRA|Igor Shalimov
Alessandro Bianchi|C|ITA|Nicola Berti
Alessandro Diamanti|C|ITA|Franco Brienza
Alex Oxlade-Chamberlain|C|ENG|James Milner
Alex Song|C|CMR|Javier Mascherano
Alfred Duncan|C|GHA|Pedro Obiang
Amadou Diawara|C|GUI|Simone Verdi
Amadou Onana|C|BEL|Idrissa Gana Gueye
Ander Herrera|C|ESP|Gabi Fernández
Andrea Bertolacci|C|ITA|Andrea Poli
Andrea Cambiaso|C|ITA|Fabio Miretti
Andrea Colpani|C|ITA|Gaetano Castrovilli
Andrea Poli|C|ITA|Andrea Bertolacci
Andreas Herzog|C|AUT|Johan Micoud
Andreas Möller|C|GER|Thomas Häßler
Andrej Kramarić|C|CRO|James Maddison
Andrey Santos|C|BRA|Enzo Fernández
Angelo Colombo|C|ITA|Fernando De Napoli
Angelo Di Livio|C|ITA|Sandro Cois
Angelo Palombo|C|ITA|Sergio Volpi
Angelo Stiller|C|GER|Enzo Millot
Antonio Di Gennaro|C|ITA|Domenico Volpati
Antonio Juliano|C|ITA|Giorgio Ferrini
Antonio Nocerino|C|ITA|Luca Rigoni
Antonín Barák|C|CZE|Riccardo Saponara
Antonín Panenka|C|CZE|Giuseppe Furino
Ardon Jashari|C|SUI|Samuele Ricci
Arie Haan|C|NED|Johan Neeskens
Ariel Ortega|C|ARG|Juan Sebastián Verón
Armando Segato|C|ITA|Giancarlo De Sisti
Aron Winter|C|NED|Wim Jonk
Arthur Atta|C|FRA|Sandi Lovrić
Artur Ioniță|C|MDA|Simone Missiroli
Bernd Schneider|C|GER|Michael Ballack
Billy Gilmour|C|SCO|Moisés Caicedo
Blerim Džemaili|C|SUI|Valon Behrami
Borja Valero|C|ESP|Santi Cazorla
Bryan Robson|C|ENG|Ray Wilkins
Carlo Nervo|C|ITA|Renato Olive
Carlos Carmona|C|CHI|Luca Cigarini
Carlos Soler|C|ESP|Mikel Merino
Carlos Sánchez|C|COL|Riccardo Montolivo
Charles De Ketelaere|C|BEL|Teun Koopmeiners
Charlie Adam|C|SCO|Darren Fletcher
Christ Inao Oulaï|C|CIV|Lucas Beltrán
Christian Karembeu|C|FRA|Alain Boghossian
Christian Poulsen|C|DEN|Mohamed Sissoko
Ciriaco Sforza|C|SUI|Wim Jonk
Claudio Merlo|C|ITA|Giancarlo De Sisti
Conor Gallagher|C|ENG|Ruben Loftus-Cheek
Corentin Tolisso|C|FRA|Tanguy Ndombele
Costinha|C|POR|Deco
Cristian Ledesma|C|ITA|Stefano Mauri
Cristiano Zanetti|C|ITA|Patrick Vieira
Curtis Jones|C|ENG|Alexis Mac Allister
Daichi Kamada|C|JPN|Luis Alberto
Dani Ceballos|C|ESP|Mikel Merino
Daniele Baselli|C|ITA|Jasmin Kurtić
Danilo Cataldi|C|ITA|Nicolò Rovella
Danny Drinkwater|C|ENG|N'Golo Kanté
Darko Lazović|C|SRB|Miguel Veloso
Darren Fletcher|C|SCO|Charlie Adam
David Pizarro|C|CHI|Adem Ljajić
David Platt|C|ENG|Vladimir Jugović
Davide Frattesi|C|ITA|Stefano Sensi
Davide Zappacosta|C|ITA|Bryan Cristante
Dejan Stanković|C|SRB|Zdravko Kuzmanović
Denis Zakaria|C|SUI|Granit Xhaka
Dennis Praet|C|BEL|Karol Linetty
Didi|C|BRA|Raymond Kopa
Diego Demme|C|GER|Vlad Chiricheș
Diego Fuser|C|ITA|Demetrio Albertini
Diego Moreira|C|BEL|Andrey Santos
Diego Pérez|C|URU|Jérémy Toulalan
Diego Ribas|C|BRA|Mohamed Sissoko
Dimitri Payet|C|FRA|Mathieu Valbuena
Domenico Volpati|C|ITA|Antonio Di Gennaro
Donny van de Beek|C|NED|Scott McTominay
Dragan Stojković|C|SRB|Pedro Troglio
Dunga|C|BRA|Angelo Di Livio
Eberechi Eze|C|ENG|Emile Smith Rowe
Edoardo Bove|C|ITA|Gaetano Castrovilli
Edson Álvarez|C|MEX|Tomáš Souček
Elliot Anderson|C|ENG|Morgan Gibbs-White
Emanuele Giaccherini|C|ITA|Franco Brienza
Emerson|C|BRA|Kaká
Emil Hallfreðsson|C|ISL|Emmanuel Agyemang-Badu
Emile Smith Rowe|C|ENG|Ethan Nwaneri
Emmanuel Agyemang-Badu|C|GHA|Kwadwo Asamoah
Emmanuel Petit|C|FRA|Iván de la Peña
Emre Belözoğlu|C|TUR|Khalilou Fadiga
Enzo Francescoli|C|URU|Rafael Martín Vázquez
Enzo Le Fée|C|FRA|Mattéo Guendouzi
Enzo Millot|C|FRA|Angelo Stiller
Enzo Scifo|C|BEL|Lothar Matthäus
Eraldo Pecci|C|ITA|Patrizio Sala
Erick Pulgar|C|CHI|Milan Badelj
Ethan Nwaneri|C|ENG|Eberechi Eze
Eugenio Corini|C|ITA|Simone Barone
Eusebio Di Francesco|C|ITA|Damiano Tommasi
Evaristo Beccalossi|C|ITA|Liam Brady
Exequiel Palacios|C|ARG|Enzo Fernández
Ezequiel Schelotto|C|ITA|Francesco Lodi
Ezio Loik|C|ITA|Valentino Mazzola
Fabio Miretti|C|ITA|Andrea Cambiaso
Fabio Pecchia|C|ITA|Lamberto Zauli
Fabio Rossitto|C|ITA|Angelo Di Livio
Fabián O'Neill|C|URU|Jonathan Bachini
Fabián Ruiz|C|ESP|Giovani Lo Celso
Fausto Pari|C|ITA|Fausto Salsano
Fausto Salsano|C|ITA|Giuseppe Giannini
Felipe Melo|C|BRA|Hernanes
Felix Magath|C|GER|Bernd Schuster
Fernandinho|C|BRA|Allan
Fernando De Napoli|C|ITA|Massimo Crippa
Francesco Lodi|C|ITA|Luca Rigoni
Francesco Romano|C|ITA|Salvatore Bagni
Francisco Lima|C|BRA|Marcos Assunção
Franco Brienza|C|ITA|Alessandro Diamanti
Franco Mastantuono|C|ARG|Arda Güler
Franco Vázquez|C|ARG|Javier Pastore
Frank Zambo Anguissa|C|CMR|Scott McTominay
Fred|C|BRA|Casemiro
Freddie Ljungberg|C|SWE|Gilberto Silva
Freddy Rincón|C|COL|Robert Prosinečki
Fredy Guarín|C|COL|Sulley Muntari
Fritz Walter|C|GER|Helmut Haller
Gabi Fernández|C|ESP|Ander Herrera
Gabriele Oriali|C|ITA|Marco Tardelli
Gabriele Pin|C|ITA|Dino Baggio
Gaetano Castrovilli|C|ITA|Andrea Colpani
Gareth Barry|C|ENG|Nigel de Jong
Gastón Ramírez|C|URU|Andrea Poli
Geoffrey Kondogbia|C|CTA|Thomas Lemar
Gerson|C|BRA|Jordan Veretout
Giacomo Bulgarelli|C|ITA|Romano Fogli
Giacomo Calò|C|ITA|Reinier
Giancarlo De Sisti|C|ITA|Claudio Merlo
Giancarlo Marocchi|C|ITA|Fabio Pecchia
Gianfranco Bedin|C|ITA|Sandro Mazzola
Gianfranco Matteoli|C|ITA|Stefano Desideri
Gilberto Silva|C|BRA|Freddie Ljungberg
Giorgio Ferrini|C|ITA|Eraldo Pecci
Giorgio Venturin|C|ITA|Gabriele Pin
Giovani Lo Celso|C|ARG|Leandro Paredes
Giovanni Ferrari|C|ITA|Luisito Monti
Giovanni Lodetti|C|ITA|Gianni Rivera
Giovanni Stroppa|C|ITA|Stefano Eranio
Giuseppe Dossena|C|ITA|Fausto Salsano
Giuseppe Furino|C|ITA|Romeo Benetti
Glenn Hoddle|C|ENG|Paul Gascoigne
Glenn Strömberg|C|SWE|Robert Prytz
Godfred Donsah|C|GHA|Albin Ekdal
Graeme Souness|C|SCO|Liam Brady
Grzegorz Krychowiak|C|POL|Steven Nzonzi
Gunnar Gren|C|SWE|Nils Liedholm
Guti|C|ESP|Claude Makélélé
Gylfi Sigurðsson|C|ISL|James Rodríguez
Günter Netzer|C|GER|Wolfgang Overath
Hansi Müller|C|GER|Herbert Prohaska
Harry Winks|C|ENG|Dennis Praet
Helmut Haller|C|GER|Giacomo Bulgarelli
Herbert Prohaska|C|AUT|Marco Tardelli
Humberto Maschio|C|ARG|Luisito Suárez
Idrissa Gana Gueye|C|SEN|Leandro Paredes
Igor Shalimov|C|RUS|Massimo Crippa
Ioan Lupescu|C|ROU|Gheorghe Hagi
Ivan Ilić|C|SRB|Saša Lukić
Ivan Radovanović|C|SRB|Emanuele Giaccherini
Iván de la Peña|C|ESP|Luis Enrique
Jack Wilshere|C|ENG|Alex Oxlade-Chamberlain
Jakub Błaszczykowski|C|POL|Carlos Sánchez
Jakub Jankto|C|CZE|Alfred Duncan
James Maddison|C|ENG|Harry Winks
James Milner|C|ENG|Adam Lallana
James Ward-Prowse|C|ENG|Jesse Lingard
Jan Ceulemans|C|BEL|Enzo Scifo
Jaroslav Plašil|C|CZE|Sergio Almirón
Jasmin Kurtić|C|SVN|Daniele Baselli
Jean Seri|C|CIV|Morgan Schneiderlin
Jean Tigana|C|FRA|Alain Giresse
Jens Jeremies|C|GER|Stefan Effenberg
Jerdy Schouten|C|NED|Mattias Svanberg
Jesse Lingard|C|ENG|James Ward-Prowse
Joe Cole|C|ENG|Steven Gerrard
Johan Micoud|C|FRA|Stefano Fiore
Johann Vogel|C|SUI|Kaká
John Obi Mikel|C|NGA|Ramires
Jonathan Bachini|C|ITA|Alessio Tacchinardi
Jordan Veretout|C|FRA|Gerson
Jorge Burruchaga|C|ARG|Diego Armando Maradona
João Moutinho|C|POR|Adrien Silva
João Palhinha|C|POR|Ryan Gravenberch
Juan Alberto Schiaffino|C|URU|Nils Liedholm
Julen Guerrero|C|ESP|Iván de la Peña
Julian Brandt|C|GER|Kevin Volland
Juninho Pernambucano|C|BRA|Michael Essien
Juraj Kucka|C|SVK|Andrea Bertolacci
Jurgen Ekkelenkamp|C|NED|Arthur Atta
Justin Kluivert|C|NED|Xavi Simons
Jérémy Toulalan|C|FRA|Yoann Gourcuff
Kalvin Phillips|C|ENG|Weston McKennie
Karol Linetty|C|POL|Dennis Praet
Kazimierz Deyna|C|POL|Teófilo Cubillas
Keisuke Honda|C|JPN|Kevin-Prince Boateng
Kenneth Taylor|C|NED|Tijjani Reijnders
Kevin Strootman|C|NED|Jordan Veretout
Kevin Volland|C|GER|Julian Brandt
Kevin-Prince Boateng|C|GHA|Keisuke Honda
Khalilou Fadiga|C|SEN|Cristiano Zanetti
Khéphren Thuram|C|FRA|Nicolò Fagioli
Kily González|C|ARG|Matías Almeyda
Klas Ingesson|C|SWE|Tomas Locatelli
Klaus Berggreen|C|DEN|Lionello Manfredonia
Kobbie Mainoo|C|ENG|Scott McTominay
Krasimir Balakov|C|BUL|Yordan Lečkov
Kristjan Asllani|C|ALB|Samuele Ricci
Lamberto Zauli|C|ITA|Tomas Locatelli
Lars Bender|C|GER|Kevin Volland
Lassana Coulibaly|C|MLI|Éderson (Atalanta)
Lassana Diarra|C|FRA|Xabi Alonso
Lazar Samardžić|C|SRB|Ruslan Malinovskyi
Lennart Karl|C|GER|Jamal Musiala
Leonardo|C|BRA|Rui Costa
Lewis Ferguson|C|SCO|Tommaso Pobega
Liam Brady|C|IRL|Evaristo Beccalossi
Lionello Manfredonia|C|ITA|Agostino Di Bartolomei
Lorik Cana|C|ALB|Cristian Ledesma
Luca Cigarini|C|ITA|Simone Padoin
Luca Rigoni|C|ITA|Antonio Nocerino
Lucas Beltrán|C|ARG|Andrea Colpani
Lucas Biglia|C|ARG|Senad Lulić
Lucas Castro|C|ARG|Valter Birsa
Lucas Da Cunha|C|FRA|Maxence Caqueret
Lucas Leiva|C|BRA|Fabinho
Lucho González|C|ARG|Sergio Almirón
Luciano Re Cecconi|C|ITA|Mario Frustalupi
Luciano Siqueira|C|BRA|Eugenio Corini
Luigi Di Biagio|C|ITA|Jonathan Bachini
Luis Fernández|C|FRA|Safet Sušić
Luis Henrique|C|BRA|Raoul Bellanova
Luis Milla|C|ESP|Pablo Barrios
Luisito Monti|C|ITA|Giovanni Ferrari
Malcom|C|BRA|Rafinha Alcántara
Manu Koné|C|FRA|Edoardo Bove
Manuel Ugarte|C|URU|Kobbie Mainoo
Marc Albrighton|C|ENG|Danny Drinkwater
Marc Bernal|C|ESP|Marc Casado
Marc Casado|C|ESP|Marc Bernal
Marc Wilmots|C|BEL|Christian Poulsen
Marc-Vivien Foé|C|CMR|Juninho Pernambucano
Marcel Sabitzer|C|AUT|Henrikh Mkhitaryan
Marcelo Gallardo|C|ARG|Ariel Ortega
Marco Benassi|C|ITA|Daniele Baselli
Marco Marchionni|C|ITA|Ezequiel Schelotto
Marco Osio|C|ITA|Giorgio Venturin
Marco Parolo|C|ITA|Ezequiel Schelotto
Marcos Assunção|C|BRA|Francisco Lima
Marcos Senna|C|ESP|Rodri
Mario Frustalupi|C|ITA|Luciano Re Cecconi
Mario Pašalić|C|CRO|Franck Kessié
Marko Rog|C|CRO|Nahitan Nández
Marouane Fellaini|C|BEL|Bastian Schweinsteiger
Marten de Roon|C|NED|Bryan Cristante
Martin Baturina|C|CRO|Nico Paz
Martin Jørgensen|C|DEN|Stefano Fiore
Martín Zubimendi|C|ESP|Mikel Merino
Massimo Ambrosini|C|ITA|Alberto Aquilani
Massimo Bonini|C|SMR|Michel Platini
Massimo Crippa|C|ITA|Fernando De Napoli
Matheus Henrique|C|BRA|Davide Frattesi
Matheus Nunes|C|POR|Vitinha
Mathieu Flamini|C|FRA|Nigel de Jong
Mathieu Valbuena|C|FRA|Dimitri Payet
Matt Le Tissier|C|ENG|Paul Ince
Matteo Brighi|C|ITA|Franco Brienza
Matteo Pessina|C|ITA|Roberto Gagliardini
Mattias Svanberg|C|SWE|Lewis Ferguson
Matuzalém|C|BRA|Lorik Cana
Matías Almeyda|C|ARG|Diego Simeone
Maxence Caqueret|C|FRA|Lucas Da Cunha
Maxime Gonalons|C|FRA|Steven Nzonzi
Maxime Lopez|C|FRA|Yacine Adli
Mehmet Scholl|C|GER|Stefan Effenberg
Michael Bradley|C|USA|David Pizarro
Michael Carrick|C|ENG|Marouane Fellaini
Michael Essien|C|GHA|Gennaro Gattuso
Miguel Veloso|C|POR|Stefano Sturaro
Mikel Arteta|C|ESP|Cesc Fàbregas
Mikel Merino|C|ESP|Carlos Soler
Mikkel Damsgaard|C|DEN|Bruno Fernandes
Milan Badelj|C|CRO|Tomás Rincón
Miloš Krasić|C|SRB|Andrea Pirlo
Mohamed Sissoko|C|MLI|Diego Ribas
Morgan Gibbs-White|C|ENG|Elliot Anderson
Morgan Rogers|C|ENG|Nicolò Zaniolo
Morgan Schneiderlin|C|FRA|Victor Wanyama
Morten Frendrup|C|DEN|Morten Thorsby
Morten Hjulmand|C|DEN|Lassana Coulibaly
Morten Thorsby|C|NOR|Morten Frendrup
Mousa Dembélé|C|BEL|Moussa Sissoko
Moussa Sissoko|C|FRA|Jordan Veretout
Mustapha Hadji|C|MAR|Ľubomír Moravčík
Mário Coluna|C|POR|Josef Masopust
Míchel|C|ESP|Rafael Martín Vázquez
Nahitan Nández|C|URU|Matías Vecino
Nené (Cagliari)|C|BRA|Fabio Capello
Nicola Zalewski|C|POL|Raoul Bellanova
Nicolás Domínguez|C|ARG|Remo Freuler
Nicolò Fagioli|C|ITA|Fabio Miretti
Nicolò Rovella|C|ITA|Danilo Cataldi
Nikola Vlašić|C|CRO|Lucas Paquetá
Nolberto Solano|C|PER|Emre Belözoğlu
Obdulio Varela|C|URU|Juan Alberto Schiaffino
Ogenyi Onazi|C|NGA|Matuzalém
Oihan Sancet|C|ESP|Dani Olmo
Oleksandr Zavarov|C|UKR|Oleksij Mychajlyčenko
Oleksij Mychajlyčenko|C|UKR|Oleksandr Zavarov
Ondrej Duda|C|SVK|Suat Serdar
Oscar dos Santos|C|BRA|Juan Mata
Osvaldo Ardiles|C|ARG|Glenn Hoddle
Pablo Armero|C|COL|Gökhan Inler
Pablo Barrios|C|ESP|Álex Baena
Pape Matar Sarr|C|SEN|Conor Gallagher
Patrik Berger|C|CZE|Paul Ince
Patrizio Sala|C|ITA|Renato Zaccarelli
Paul Ince|C|ENG|Aron Winter
Paulinho|C|BRA|İlkay Gündoğan
Pedro Obiang|C|EQG|Alfred Duncan
Pedro Troglio|C|ARG|Robert Prytz
Phillip Cocu|C|NED|Edgar Davids
Pierpaolo Bisoli|C|ITA|Gianfranco Matteoli
Pierre Højbjerg|C|DEN|Ismaël Bennacer
Përparim Hetemaj|C|FIN|Artur Ioniță
Rade Krunić|C|BIH|Ismaël Bennacer
Rafael Martín Vázquez|C|ESP|Míchel
Rafael van der Vaart|C|NED|Wesley Sneijder
Rafinha Alcántara|C|BRA|Neymar
Ramires|C|BRA|Oscar dos Santos
Raoul Bellanova|C|ITA|Marco Palestra
Ray Wilkins|C|ENG|Ruud Gullit
Reinier|C|BRA|Arthur Melo
Remo Freuler|C|SUI|Nicolás Domínguez
Renato Olive|C|ITA|Hidetoshi Nakata
Renato Zaccarelli|C|ITA|Eraldo Pecci
Riccardo Saponara|C|ITA|Giacomo Bonaventura
Rivelino|C|BRA|Nené (Cagliari)
Robert Prosinečki|C|CRO|Gheorghe Hagi
Robert Prytz|C|SWE|Glenn Strömberg
Roberto Di Matteo|C|ITA|Diego Fuser
Roberto Gagliardini|C|ITA|Matteo Pessina
Roberto Pereyra|C|ARG|Rodrigo De Paul
Roberto Soriano|C|ITA|Simone Verdi
Rodrigo Mora|C|POR|Bruno Fernandes
Rolando Mandragora|C|ITA|Danilo Cataldi
Romano Fogli|C|ITA|Giovanni Trapattoni
Romeo Benetti|C|ITA|Giuseppe Furino
Roméo Lavia|C|BEL|Moisés Caicedo
Ronald de Boer|C|NED|Wim Jonk
Ruben Loftus-Cheek|C|ENG|Conor Gallagher
Ruslan Malinovskyi|C|UKR|Vitinha (Genoa)
Rúben Neves|C|POR|João Moutinho
Răzvan Marin|C|ROU|Alberto Grassi
Safet Sušić|C|BIH|Luis Fernández
Salvatore Bagni|C|ITA|Francesco Romano
Samir Nasri|C|FRA|Mesut Özil
Samuele Ricci|C|ITA|Kristjan Asllani
Sandi Lovrić|C|SVN|Jurgen Ekkelenkamp
Sandro Cois|C|ITA|Fabio Rossitto
Santi Cazorla|C|ESP|Borja Valero
Saša Lukić|C|SRB|Ivan Ilić
Seko Fofana|C|CIV|Rodrigo De Paul
Senny Mayulu|C|FRA|Warren Zaïre-Emery
Sergej Alejnikov|C|BLR|Giancarlo Marocchi
Sergio Almirón|C|ARG|Jaroslav Plašil
Sergio Canales|C|ESP|David Silva
Sergio Volpi|C|ITA|Cristiano Doni
Seydou Keita|C|MLI|Miralem Pjanić
Shinji Kagawa|C|JPN|Juan Mata
Simone Barone|C|ITA|Eugenio Corini
Simone Missiroli|C|ITA|Simone Padoin
Simone Padoin|C|ITA|Luca Cigarini
Simone Verdi|C|ITA|Roberto Soriano
Sofiane Feghouli|C|ALG|Alessandro Diamanti
Sofyan Amrabat|C|MAR|Antonín Barák
Srečko Katanec|C|SVN|Oleksij Mychajlyčenko
Stefan Effenberg|C|GER|Mehmet Scholl
Stefano Desideri|C|ITA|Gianfranco Matteoli
Stefano Eranio|C|ITA|Demetrio Albertini
Stefano Fiore|C|ITA|Martin Jørgensen
Stefano Mauri|C|ITA|Cristian Ledesma
Stefano Sensi|C|ITA|Roberto Gagliardini
Stefano Sturaro|C|ITA|Andrea Bertolacci
Steven Nzonzi|C|FRA|Maxime Gonalons
Suat Serdar|C|GER|Ondrej Duda
Sulley Muntari|C|GHA|Andrea Poli
Sunday Oliseh|C|NGA|Fabio Pecchia
Søren Lerby|C|DEN|Klaus Berggreen
Teófilo Cubillas|C|PER|Willem van Hanegem
Theodoros Zagorakis|C|GRE|Francisco Lima
Thiago Motta|C|ITA|Grzegorz Krychowiak
Thomas Doll|C|GER|Giovanni Stroppa
Thomas Häßler|C|GER|Andreas Möller
Thomas Partey|C|GHA|Lucas Torreira
Thorgan Hazard|C|BEL|Marco Reus
Tiago Mendes|C|POR|Gabi Fernández
Tiemoué Bakayoko|C|FRA|Jorginho
Tim Cahill|C|AUS|Mikel Arteta
Tomas Locatelli|C|ITA|Carlo Nervo
Tommaso Baldanzi|C|ITA|Nicolò Zaniolo
Tommaso Pobega|C|ITA|Sandro Tonali
Tomás Rincón|C|VEN|Albin Ekdal
Tomáš Rosický|C|CZE|Samir Nasri
Tomáš Souček|C|CZE|Edson Álvarez
Toninho Cerezo|C|BRA|Paulo Roberto Falcão
Urby Emanuelson|C|NED|Clarence Seedorf
Valerij Karpin|C|RUS|Aleksandr Mostovoj
Valon Behrami|C|SUI|Blerim Džemaili
Valter Birsa|C|SVN|Lucas Castro
Victor Wanyama|C|KEN|Pierre Højbjerg
Vincenzo D'Amico|C|ITA|Luciano Re Cecconi
Vlad Chiricheș|C|ROU|Diego Demme
Vladimir Jugović|C|SRB|Paulo Sousa
Walter Gargano|C|URU|Gökhan Inler
Warren Zaïre-Emery|C|FRA|Senny Mayulu
Weston McKennie|C|USA|Douglas Luiz
Wilfred Ndidi|C|NGA|Youri Tielemans
Willem van Hanegem|C|NED|Johan Neeskens
Wilson Palacios|C|HON|Rafael van der Vaart
Wim Jonk|C|NED|Aron Winter
Wolfgang Overath|C|GER|Günter Netzer
Xherdan Shaqiri|C|SUI|Philippe Coutinho
Yacine Adli|C|FRA|Maxime Lopez
Yoann Gourcuff|C|FRA|Jérémy Toulalan
Yordan Lečkov|C|BUL|Krasimir Balakov
Youri Djorkaeff|C|FRA|Luigi Di Biagio
Youri Tielemans|C|BEL|Adrien Silva
Youssouf Fofana|C|FRA|Yacine Adli
Yunus Musah|C|USA|Mario Pašalić
Zdravko Kuzmanović|C|SRB|Dejan Stanković
Zlatko Zahovič|C|SVN|Pablo Aimar
Zé Roberto|C|BRA|Michael Ballack
Álex Baena|C|ESP|Pablo Barrios
Álvaro González|C|URU|Marco Parolo
Édgar Barreto|C|PAR|Gastón Ramírez
Éver Banega|C|ARG|Esteban Cambiasso
Ľubomír Moravčík|C|SVK|Emmanuel Petit
Aaron Hickey|D|SCO|Michael Kayode
Aaron Wan-Bissaka|D|COD|Diogo Dalot
Aarón Martín|D|ESP|Marcos Alonso
Abdoulay Konko|D|FRA|Dušan Basta
Abel Xavier|D|POR|John Arne Riise
Adam Masina|D|MAR|William Troost-Ekong
Adil Rami|D|FRA|Philippe Mexès
Alberto Di Chiara|D|ITA|Gianluca Signorini
Alberto Moreno|D|ESP|Raúl Albiol
Aldo Maldera|D|ITA|Fulvio Collovati
Alejandro Balde|D|ESP|Pau Cubarsí
Alessandro Birindelli|D|ITA|Fabio Cannavaro
Alessandro Gamberini|D|ITA|Dario Dainelli
Alessandro Pistone|D|ITA|Massimo Paganin
Alessandro Renica|D|ITA|Luca Fusi
Alex (ex Milan)|D|BRA|David Luiz
Alex Telles|D|BRA|Luke Shaw
Alexi Lalas|D|USA|Antonio Benarrivo
Alfredo Foni|D|ITA|Virginio Rosetta
Amedeo Carboni|D|ITA|Fabio Petruzzi
Amir Rrahmani|D|KVX|Alessandro Buongiorno
Andrea Conti|D|ITA|Matteo Darmian
Andrea Masiello|D|ITA|Andrea Ranocchia
Andreas Christensen|D|DEN|Marcos Alonso
Angeliño|D|ESP|Joško Gvardiol
Angelo Anquilletti|D|ITA|Roberto Rosato
Angelo Ogbonna|D|ITA|Daniele Rugani
Antonello Cuccureddu|D|ITA|Francesco Morini
Antonio Benarrivo|D|ITA|Luigi Apolloni
Antonio Valencia|D|ECU|Ashley Young
António Silva|D|POR|Renato Veiga
Ardian Ismajli|D|ALB|Ethan Ampadu
Aristide Guarneri|D|ITA|Armando Picchi
Armando Izzo|D|ITA|Danilo D'Ambrosio
Armando Picchi|D|ITA|Aristide Guarneri
Armel Bella Kotchap|D|GER|Amir Rrahmani
Arthur Theate|D|BEL|Nayef Aguerd
Ashley Cole|D|ENG|Sol Campbell
Axel Disasi|D|FRA|Benoît Badiashile
Axel Witsel|D|BEL|Manuel Akanji
Bacary Sagna|D|FRA|Gaël Clichy
Bartosz Bereszyński|D|POL|Giovanni Di Lorenzo
Ben Chilwell|D|ENG|Harry Maguire
Ben Davies|D|WAL|Toby Alderweireld
Ben White|D|ENG|Myles Lewis-Skelly
Benjamin Mendy|D|FRA|Aleksandar Kolarov
Benoît Badiashile|D|FRA|Axel Disasi
Berat Djimsiti|D|ALB|Merih Demiral
Berti Vogts|D|GER|Franz Beckenbauer
Bixente Lizarazu|D|FRA|Christian Ziege
Borna Sosa|D|CRO|Gleison Bremer
Boštjan Cesar|D|SVN|Dario Dainelli
Branco|D|BRA|Vincenzo Torrente
Branislav Ivanović|D|SRB|Paulo Ferreira
Bruno Alves|D|POR|José Luis Palomino
Bruno Peres|D|BRA|Leandro Castán
Carles Puyol|D|ESP|Thomas Vermaelen
Carlo Parola|D|ITA|Sergio Cervato
Carlos Alberto Torres|D|BRA|Pierluigi Cera
Carlos Augusto|D|BRA|Alex Telles
Carlos Gamarra|D|PAR|Salvatore Fresi
Castello Lukeba|D|FRA|Ibrahima Konaté
Cesare Bovo|D|ITA|Emiliano Moretti
Cesare Maldini|D|ITA|Roberto Rosato
Christian Günter|D|GER|Matthias Ginter
Christian Maggio|D|ITA|Paolo Cannavaro
Christian Ziege|D|GER|Winston Bogarde
Clément Lenglet|D|FRA|Jules Koundé
Cristian Ansaldi|D|ARG|Cristiano Biraghi
Cristian Zaccardo|D|ITA|Fabio Cannavaro
Cristiano Biraghi|D|ITA|Cristian Ansaldi
Cristián Zapata|D|COL|Daniele Bonera
Daley Blind|D|NED|Matthijs de Ligt
Dan Petrescu|D|ROU|Winston Bogarde
Daniel Agger|D|DEN|Martin Škrtel
Daniele Bonera|D|ITA|Cristián Zapata
Daniele Gastaldello|D|ITA|Andrea Ranocchia
Daniele Rugani|D|ITA|Mattia De Sciglio
Danilo Larangeira|D|BRA|Felipe
Danilo Pereira|D|POR|Nuno Mendes
Danny Rose|D|ENG|Kieran Trippier
Dante Bonfim|D|BRA|Andreas Christensen
Darijo Srna|D|CRO|Bruno Alves
Dario Dainelli|D|ITA|Alessandro Gamberini
Dario Šimić|D|CRO|Giuseppe Favalli
David Luiz|D|BRA|Thiago Silva
David López|D|ESP|Mario Hermoso
Davide Astori|D|ITA|Alessandro Gamberini
Davide Calabria|D|ITA|Andrea Conti
Davide Faraoni|D|ITA|Federico Dimarco
Davide Santon|D|ITA|Yuto Nagatomo
Dayot Upamecano|D|FRA|Benjamin Pavard
Dejan Lovren|D|CRO|Ragnar Klavan
Denis Irwin|D|IRL|Jaap Stam
Denzel Dumfries|D|NED|Achraf Hakimi
Des Walker|D|ENG|Stuart Pearce
Diego Carlos|D|BRA|Clément Lenglet
Diego Laxalt|D|URU|Ricardo Rodríguez
Diego Llorente|D|ESP|Luiz Felipe
Dimas|D|POR|Robert Jarni
Diogo Dalot|D|POR|Aaron Wan-Bissaka
Djalma Santos|D|BRA|Nílton Santos
Djed Spence|D|ENG|Destiny Udogie
Dodô|D|BRA|Michael Kayode
Domenico Criscito|D|ITA|Luca Antonelli
Dušan Basta|D|SRB|Stephan Lichtsteiner
Dávid Hancko|D|SVK|Axel Witsel
Edmond Tapsoba|D|BFA|Piero Hincapié
Eliaquim Mangala|D|FRA|Nicolás Otamendi
Elías Figueroa|D|CHI|Franz Beckenbauer
Emiliano Moretti|D|ITA|Luca Rossettini
Enrico Annoni|D|ITA|Roberto Policano
Eric Bailly|D|CIV|Sead Kolašinac
Eric Dier|D|ENG|Davinson Sánchez
Ernesto Castano|D|ITA|Sergio Cervato
Ervin Zukanović|D|BIH|Andrea Masiello
Ethan Ampadu|D|WAL|Jakub Kiwior
Fabio Petruzzi|D|ITA|Amedeo Carboni
Fabrício Coloccini|D|ARG|Cristian Zaccardo
Federico Balzaretti|D|ITA|Mattia Cassani
Federico Fazio|D|ARG|Nicolás Burdisso
Federico Fernández|D|ARG|David López
Federico Gatti|D|ITA|Lloyd Kelly
Federico Peluso|D|ITA|Andrea Masiello
Felipe|D|BRA|Nenad Tomović
Ferland Mendy|D|FRA|Theo Hernández
Fernando Couto|D|POR|Roberto Sensini
Fernando Hierro|D|ESP|Míchel Salgado
Filipe Luís|D|BRA|Miranda
Filippo Galli|D|ITA|Stefano Carobbi
Francesco Colonnese|D|ITA|Giuseppe Favalli
Francesco Morini|D|ITA|Antonello Cuccureddu
Francesco Rocca|D|ITA|Aldo Maldera
Frank de Boer|D|NED|Michael Reiziger
Fulvio Collovati|D|ITA|Aldo Maldera
Fábio Coentrão|D|POR|Ricardo Carvalho
Gabriel Heinze|D|ARG|Juan (ex Roma)
Gabriel Paletta|D|ITA|Luca Antonelli
Gary Cahill|D|ENG|John Terry
Gary Medel|D|CHI|Martín Cáceres
Gary Neville|D|ENG|Jaap Stam
Gaël Clichy|D|FRA|Bacary Sagna
Germán Pezzella|D|ARG|Lucas Martínez Quarta
Gheorghe Popescu|D|ROU|Fernando Couto
Giacomo Losi|D|ITA|Ernesto Castano
Gian Marco Ferrari|D|ITA|Francesco Acerbi
Giancarlo González|D|CRC|Gary Medel
Gianluca Pessotto|D|ITA|Mark Iuliano
Gianluca Signorini|D|ITA|Roberto Policano
Giorgio Scalvini|D|ITA|Gianluca Mancini
Giovanni Francini|D|ITA|Luca Fusi
Giovanni van Bronckhorst|D|NED|Rafael Márquez
Giuseppe Baresi|D|ITA|Fulvio Collovati
Giuseppe Bruscolotti|D|ITA|Sebastiano Nela
Giuseppe Favalli|D|ITA|Giuseppe Pancaro
Giuseppe Pancaro|D|ITA|Giuseppe Favalli
Giuseppe Pezzella|D|ITA|Federico Dimarco
Glen Johnson|D|ENG|Micah Richards
Gonzalo Rodríguez|D|ARG|Mateo Musacchio
Gonçalo Inácio|D|POR|Ousmane Diomande
Guillermo Maripán|D|CHI|Perr Schuurs
Gustavo Gómez|D|PAR|Adil Rami
Hans Hateboer|D|NED|Timothy Castagne
Hans-Peter Briegel|D|GER|Alessandro Renica
Holger Badstuber|D|GER|Jérôme Boateng
Hong Myung-bo|D|KOR|Jorge Costa
Hugo Campagnaro|D|ARG|Matías Silvestre
Héctor Bellerín|D|ESP|Ricardo Rodríguez
Ibrahima Konaté|D|FRA|Dayot Upamecano
Ignazio Abate|D|ITA|Gabriel Paletta
Isak Hien|D|SWE|Odilon Kossounou
Iván Helguera|D|ESP|Míchel Salgado
Iñigo Martínez|D|ESP|Aymeric Laporte
Jaka Bijol|D|SVN|Oumar Solet
Jakub Kiwior|D|POL|Ardian Ismajli
Jamie Carragher|D|ENG|John Arne Riise
Jan Vertonghen|D|BEL|Toby Alderweireld
Jarrad Branthwaite|D|ENG|Yerry Mina
Javi Martínez|D|ESP|Aymeric Laporte
Jeison Murillo|D|COL|Shkodran Mustafi
Jens Nowotny|D|GER|Matthias Sammer
Jens Stryger Larsen|D|DEN|Davide Faraoni
Jeremie Frimpong|D|NED|Virgil van Dijk
Jesús Navas|D|ESP|Sergio Ramos
Jhon Lucumí|D|COL|Sam Beukema
Joachim Andersen|D|DEN|Castello Lukeba
Joakim Mæhle|D|DEN|Rogério
Joe Gomez|D|ENG|Trent Alexander-Arnold
Johan Vásquez|D|MEX|Radu Drăgușin
John Arne Riise|D|NOR|Abel Xavier
Jonathan Tah|D|GER|Emre Can
Jonathan Zebina|D|FRA|Vincent Candela
Jorge Costa|D|POR|Abel Xavier
José Antonio Camacho|D|ESP|Manolo Sanchís
José Luis Gayà|D|ESP|Unai Núñez
José Luis Palomino|D|ARG|Cristian Romero
José Nasazzi|D|URU|Virginio Rosetta
Joël Matip|D|CMR|Dejan Lovren
Juan (ex Roma)|D|BRA|Maicon
Juan Jesus|D|BRA|Marquinhos
Juan Miranda|D|ESP|Riccardo Calafiori
Juan Zúñiga|D|COL|Miguel Britos
Juanfran|D|ESP|César Azpilicueta
Jules Koundé|D|FRA|Clément Lenglet
Jurriën Timber|D|NED|Ben White
Júnior|D|BRA|Giovanni Francini
Jürgen Kohler|D|GER|Stefan Reuter
Kaiki Bruno|D|BRA|Mërgim Vojvoda
Kamil Glik|D|POL|Andrea Ranocchia
Karl-Heinz Schnellinger|D|GER|Sandro Salvadore
Kieran Trippier|D|ENG|Kyle Walker
Kolo Touré|D|CIV|Vincent Kompany
Koni De Winter|D|BEL|Johan Vásquez
Konrad Laimer|D|AUT|Dayot Upamecano
Kurt Zouma|D|FRA|Wesley Fofana
Kévin Constant|D|GUI|Luca Antonelli
Laurent Koscielny|D|FRA|Bacary Sagna
Leandro Castán|D|BRA|Bruno Peres
Leighton Baines|D|ENG|Phil Jagielka
Leny Yoro|D|FRA|Lisandro Martínez
Leonardo Spinazzola|D|ITA|Gianluca Mancini
Levi Colwill|D|ENG|Fikayo Tomori
Lisandro Martínez|D|ARG|Leny Yoro
Lloyd Kelly|D|ENG|Federico Gatti
Lorenzo Amoruso|D|ITA|Paolo Vanoli
Lorenzo De Silvestri|D|ITA|Nicola Murru
Lorenzo Minotti|D|ITA|Alberto Di Chiara
Luca Antonelli|D|ITA|Manuel Pasqual
Luca Fusi|D|ITA|Pasquale Bruno
Luca Pellegrini|D|ITA|Leonardo Spinazzola
Luca Ranieri|D|ITA|Pietro Comuzzo
Luca Rossettini|D|ITA|Cesare Bovo
Lucas Digne|D|FRA|Lucas Hernández
Lucas Martínez Quarta|D|ARG|Germán Pezzella
Lucas Vázquez|D|ESP|Dani Carvajal
Luigi Apolloni|D|ITA|Lorenzo Minotti
Luigi De Agostini|D|ITA|Stefano Pioli
Luigi Sartor|D|ITA|Christian Panucci
Luiz Felipe|D|ITA|Diego Llorente
Luke Shaw|D|ENG|Chris Smalling
Malick Thiaw|D|GER|Pierre Kalulu
Manolo Sanchís|D|ESP|Oscar Ruggeri
Manuel Lazzari|D|ITA|Luiz Felipe
Manuel Pasqual|D|ITA|Massimo Gobbi
Marash Kumbulla|D|ALB|Mario Hermoso
Marc Cucurella|D|ESP|Marcos Alonso
Marc Guéhi|D|ENG|Trevoh Chalobah
Marco Lanna|D|ITA|Pietro Vierchowod
Mario Gila|D|ESP|Patric Gabarrón
Mario Hermoso|D|ESP|Marash Kumbulla
Mario Yepes|D|COL|Fabrício Coloccini
Marius Trésor|D|FRA|Ruud Krol
Mark Iuliano|D|ITA|Alessandro Birindelli
Martin Škrtel|D|SVK|Kolo Touré
Martín Cáceres|D|URU|Davide Astori
Massimo Gobbi|D|ITA|Mattia Cassani
Massimo Paganin|D|ITA|Alessandro Pistone
Mateo Musacchio|D|ARG|Cristián Zapata
Mathías Olivera|D|URU|Marc Cucurella
Matija Nastasić|D|SRB|Stefan Savić
Matteo Darmian|D|ITA|Danilo D'Ambrosio
Matteo Gabbia|D|ITA|Davide Bartesaghi
Matthias Ginter|D|GER|Nico Schlotterbeck
Mattia Caldara|D|ITA|Rafael Tolói
Mattia Cassani|D|ITA|Massimo Gobbi
Mattia De Sciglio|D|ITA|Daniele Rugani
Matías Silvestre|D|ARG|Nicolás Spolli
Mauricio Isla|D|CHI|Patrice Evra
Maxwell|D|BRA|Dani Alves
Maya Yoshida|D|JPN|Shkodran Mustafi
Medhi Benatia|D|MAR|Mauricio Isla
Merih Demiral|D|TUR|Leonardo Spinazzola
Micah Richards|D|ENG|Kyle Walker
Michael Kayode|D|ITA|Pietro Comuzzo
Michael Reiziger|D|NED|Frank de Boer
Micky van de Ven|D|NED|Cristian Romero
Miguel Britos|D|URU|Juan Zúñiga
Miguel Gutiérrez|D|ESP|Álvaro Carreras
Milos Kerkez|D|HUN|Dean Huijsen
Moreno Mannini|D|ITA|Marco Lanna
Moreno Torricelli|D|ITA|Lorenzo Amoruso
Morten Olsen|D|DEN|Hans-Peter Briegel
Murillo|D|BRA|Nikola Milenković
Myles Lewis-Skelly|D|ENG|Riccardo Calafiori
Mário Rui|D|POR|Elseid Hysaj
Mërgim Vojvoda|D|KVX|Valentino Lazaro
Míchel Salgado|D|ESP|Iván Helguera
Nacho Fernández|D|ESP|Raúl Albiol
Nathan Aké|D|NED|John Stones
Nayef Aguerd|D|MAR|Robin Le Normand
Nehuén Pérez|D|ARG|Nahuel Molina
Nenad Tomović|D|SRB|Felipe
Neven Subotić|D|SRB|Leonardo Bonucci
Nico O'Reilly|D|ENG|Marc Guéhi
Nico Schlotterbeck|D|GER|Matthias Ginter
Nicola Murru|D|ITA|Lorenzo De Silvestri
Nicolas Nkoulou|D|CMR|Kamil Glik
Nicolás Burdisso|D|ARG|Emiliano Moretti
Nicolás Otamendi|D|ARG|Eliaquim Mangala
Nicolás Spolli|D|ARG|Nicolás Burdisso
Nicolò Casale|D|ITA|Luiz Felipe
Nikola Maksimović|D|SRB|Armando Izzo
Nuno Mendes|D|POR|Danilo Pereira
Nuno Tavares|D|POR|Renan Lodi
Nélson Semedo|D|POR|João Cancelo
Nílton Santos|D|BRA|Djalma Santos
Odilon Kossounou|D|CIV|Isak Hien
Ola Aina|D|NGA|Nikola Milenković
Oleksandr Zinchenko|D|UKR|Riccardo Calafiori
Omar Colley|D|GAM|Gian Marco Ferrari
Oscar Ruggeri|D|ARG|Manolo Sanchís
Oumar Solet|D|FRA|Jaka Bijol
Ousmane Diomande|D|CIV|Gonçalo Inácio
Pablo Zabaleta|D|ARG|Jesús Navas
Paolo Cannavaro|D|ITA|Alessandro Gamberini
Paolo Negro|D|ITA|Giuseppe Pancaro
Paolo Vanoli|D|ITA|Lorenzo Amoruso
Pasquale Bruno|D|ITA|Stefano Pioli
Patric Gabarrón|D|ESP|Mario Gila
Patrick Dorgu|D|DEN|Joakim Mæhle
Pau Torres|D|ESP|Axel Disasi
Paul Breitner|D|GER|Franz Beckenbauer
Paulo Ferreira|D|POR|Branislav Ivanović
Pedro Porro|D|ESP|Miguel Gutiérrez
Per Mertesacker|D|GER|Sokratis Papastathopoulos
Perr Schuurs|D|NED|Alessandro Buongiorno
Pervis Estupiñán|D|ECU|Matteo Gabbia
Phil Jagielka|D|ENG|Leighton Baines
Philippe Mexès|D|FRA|Adil Rami
Pierluigi Cera|D|ITA|Angelo Anquilletti
Piero Hincapié|D|ECU|Gabriel Magalhães
Pierre Kalulu|D|FRA|Malick Thiaw
Pietro Comuzzo|D|ITA|Luca Ranieri
Pino Wilson|D|ITA|Francesco Rocca
Pol Lirola|D|ESP|Álvaro Odriozola
Presnel Kimpembe|D|FRA|Marquinhos
Radu Drăgușin|D|ROU|Cristian Romero
Rafael Márquez|D|MEX|Giovanni van Bronckhorst
Rafael Tolói|D|ITA|Mattia Caldara
Ragnar Klavan|D|EST|Luca Rossettini
Raphaël Guerreiro|D|POR|João Cancelo
Raúl Asencio|D|ESP|Dean Huijsen
Reece James|D|ENG|Fikayo Tomori
Renan Lodi|D|BRA|Nuno Tavares
Renato Veiga|D|POR|Federico Gatti
Ricardo Carvalho|D|POR|Pepe
Ricardo Pereira|D|POR|Dante Bonfim
Riccardo Ferri|D|ITA|Pietro Vierchowod
Rick Karsdorp|D|NED|Zeki Çelik
Robert Huth|D|GER|Glen Johnson
Robert Jarni|D|CRO|Gianluca Pessotto
Roberto Ayala|D|ARG|Marek Jankulovski
Roberto Cravero|D|ITA|Roberto Policano
Roberto Policano|D|ITA|Enrico Annoni
Roberto Rosato|D|ITA|Angelo Anquilletti
Roberto Sensini|D|ARG|Fernando Couto
Roberto Tricella|D|ITA|Antonio Cabrini
Robin Gosens|D|GER|Cristiano Biraghi
Robin Le Normand|D|ESP|Mario Hermoso
Roger Ibanez|D|BRA|Marquinhos
Rogério|D|BRA|Joakim Mæhle
Roland Sallai|D|HUN|Matteo Darmian
Ruud Krol|D|NED|Giuseppe Bruscolotti
Salvatore Bocchetti|D|ITA|Alessandro Nesta
Salvatore Fresi|D|ITA|Francesco Colonnese
Sam Beukema|D|NED|Jhon Lucumí
Sandro Salvadore|D|ITA|Roberto Rosato
Saúl Coco|D|EQG|Ardian Ismajli
Sead Kolašinac|D|BIH|Ervin Zukanović
Sebastiano Luperto|D|ITA|Giovanni Di Lorenzo
Sebastiano Nela|D|ITA|Alessandro Renica
Serge Aurier|D|CIV|Alessandro Florenzi
Serginho|D|BRA|Cafu
Sergio Brio|D|ITA|Roberto Tricella
Sergio Cervato|D|ITA|Carlo Parola
Shkodran Mustafi|D|GER|Maya Yoshida
Simon Kjær|D|DEN|Federico Fazio
Sokratis Papastathopoulos|D|GRE|Per Mertesacker
Sol Campbell|D|ENG|Ashley Cole
Stefan Posch|D|AUT|Takehiro Tomiyasu
Stefan Reuter|D|GER|Jürgen Kohler
Stefano Carobbi|D|ITA|Filippo Galli
Stefano Pioli|D|ITA|Luigi De Agostini
Strahinja Pavlović|D|SRB|Koni De Winter
Stuart Pearce|D|ENG|Des Walker
Sven Bender|D|GER|Emre Can
Sven Botman|D|NED|Gabriel Magalhães
Takehiro Tomiyasu|D|JPN|Stefan Posch
Tarcisio Burgnich|D|ITA|Giacinto Facchetti
Taribo West|D|NGA|Thomas Helveg
Thomas Helveg|D|DEN|Taribo West
Thomas Meunier|D|BEL|Achraf Hakimi
Thomas Vermaelen|D|BEL|William Gallas
Timothy Castagne|D|BEL|Ola Aina
Tomáš Řepka|D|CZE|Paolo Vanoli
Tony Adams|D|ENG|Sol Campbell
Trevoh Chalobah|D|ENG|Marc Guéhi
Unai Núñez|D|ESP|Aarón Martín
Valentino Lazaro|D|AUT|Wilfried Singo
Victor Lindelöf|D|SWE|Diego Carlos
Victor Nelsson|D|DEN|Armel Bella Kotchap
Vincenzo Torrente|D|ITA|Gianluca Signorini
Virginio Rosetta|D|ITA|Alfredo Foni
Vittorio Pusceddu|D|ITA|Lorenzo Minotti
Wes Morgan|D|JAM|Robert Huth
Wesley Fofana|D|FRA|William Saliba
Wesley Hoedt|D|NED|Stefan de Vrij
Wilfried Singo|D|CIV|Guillermo Maripán
William Gallas|D|FRA|Laurent Koscielny
William Troost-Ekong|D|NGA|Adam Masina
Willian Pacho|D|ECU|Arthur Theate
Willy Sagnol|D|FRA|Bixente Lizarazu
Winston Bogarde|D|NED|Michael Reiziger
Władysław Żmuda|D|POL|Hans-Peter Briegel
Yann Bisseck|D|GER|Robin Gosens
Yerry Mina|D|COL|Jarrad Branthwaite
Yuto Nagatomo|D|JPN|Davide Santon
Zago|D|BRA|Cafu
Zdeněk Grygera|D|CZE|Lúcio
Zeki Çelik|D|TUR|Rick Karsdorp
Zoumana Camara|D|FRA|Mario Yepes
Zé Maria|D|BRA|Roberto Carlos
Álex Grimaldo|D|ESP|Jeremie Frimpong
Álvaro Arbeloa|D|ESP|Álvaro Odriozola
Álvaro Carreras|D|ESP|Miguel Gutiérrez
Álvaro Odriozola|D|ESP|Pol Lirola
Éric Abidal|D|FRA|Samuel Umtiti
Éric Gerets|D|BEL|Fulvio Collovati
Łukasz Piszczek|D|POL|Neven Subotić
Šime Vrsaljko|D|CRO|Andrea Ranocchia
Ștefan Radu|D|ROU|Aleksandar Kolarov
Aaron Ramsdale|P|ENG|Emiliano Martínez
Alban Lafont|P|FRA|Ciprian Tătărușanu
Alessandro Doni|P|BRA|Alisson
Alessio Cragno|P|ITA|Robin Olsen
Andoni Zubizarreta|P|ESP|Vítor Baía
Andrea Consigli|P|ITA|Marco Sportiello
Antonio Mirante|P|ITA|Morgan De Sanctis
Artur Boruc|P|POL|Maarten Stekelenburg
Bartłomiej Drągowski|P|POL|Ivan Provedel
Bernd Leno|P|GER|Wojciech Szczęsny
Bodo Illgner|P|GER|Harald Schumacher
Christian Abbiati|P|ITA|Marco Amelia
Ciprian Tătărușanu|P|ROU|Alban Lafont
Claudio Bravo|P|CHI|Joe Hart
Claudio Garella|P|ITA|Giuliano Giuliani
David Ospina|P|COL|Petr Čech
David Raya|P|ESP|Emiliano Martínez
David Seaman|P|ENG|Giuseppe Taglialatela
Diego López|P|ESP|Pepe Reina
Diogo Costa|P|POR|Rui Patrício
Edouard Mendy|P|SEN|Robert Sánchez
Emil Audero|P|IDN|Marco Carnesecchi
Emiliano Viviano|P|ITA|Stefano Sorrentino
Enrico Albertosi|P|ITA|Fabio Cudicini
Etrit Berisha|P|ALB|Thomas Strakosha
Fabio Cudicini|P|ITA|Enrico Albertosi
Federico Marchetti|P|ITA|Michael Agazzi
Felice Pulici|P|ITA|Luciano Castellini
Fernando Muslera|P|URU|Federico Marchetti
Francesco Antonioli|P|ITA|Gianluca Pagliuca
Francesco Mancini|P|ITA|Sebastiano Rossi
Franco Tancredi|P|ITA|Luca Marchegiani
Gianpiero Combi|P|ITA|Ricardo Zamora
Gilmar|P|BRA|Lev Yashin
Giorgi Mamardashvili|P|GEO|Alisson
Giorgio Ghezzi|P|ITA|Lorenzo Buffon
Giovanni Galli|P|ITA|Claudio Garella
Giuliano Giuliani|P|ITA|Claudio Garella
Giuliano Sarti|P|ITA|Enrico Albertosi
Giuseppe Taglialatela|P|ITA|Giovanni Galli
Gordon Banks|P|ENG|Fabio Cudicini
Gregor Kobel|P|SUI|Yann Sommer
Guillermo Ochoa|P|MEX|Orestis Karnezis
Harald Schumacher|P|GER|Bodo Illgner
Hugo Gatti|P|ARG|Ubaldo Fillol
Ionuț Radu|P|ROU|Emil Audero
Ivano Bordon|P|ITA|Walter Zenga
Ivo Viktor|P|CZE|Pat Jennings
Jean Butez|P|FRA|Lucas Chevalier
Jean-Marie Pfaff|P|BEL|Michel Preud'homme
Jens Lehmann|P|GER|Dida
Jordan Pickford|P|ENG|Robin Olsen
Jorge Campos|P|MEX|Taffarel
Josep Martínez|P|ESP|André Onana
José Luis Chilavert|P|PAR|Vítor Baía
Juan Musso|P|ARG|Marco Silvestri
Kasper Schmeichel|P|DEN|David Ospina
Kepa Arrizabalaga|P|ESP|Thibaut Courtois
Kevin Trapp|P|GER|Keylor Navas
Lorenzo Buffon|P|ITA|Giorgio Ghezzi
Lorenzo Montipò|P|ITA|Marco Silvestri
Luca Marchegiani|P|ITA|Angelo Peruzzi
Lucas Chevalier|P|FRA|Mike Maignan
Luciano Castellini|P|ITA|Dino Zoff
Luigi Sepe|P|ITA|Marco Silvestri
Maarten Stekelenburg|P|NED|Artur Boruc
Marco Amelia|P|ITA|Christian Abbiati
Marco Ballotta|P|ITA|Angelo Peruzzi
Marco Silvestri|P|ITA|Lorenzo Montipò
Marco Sportiello|P|ITA|Ciprian Tătărușanu
Mattia Perin|P|ITA|Salvatore Sirigu
Michael Agazzi|P|ITA|Stefano Sorrentino
Michel Preud'homme|P|BEL|Jean-Marie Pfaff
Michele Di Gregorio|P|ITA|Marco Carnesecchi
Morgan De Sanctis|P|ITA|Antonio Mirante
Neto (portiere)|P|BRA|Wojciech Szczęsny
Neville Southall|P|WAL|Rinat Dasaev
Orestis Karnezis|P|GRE|Guillermo Ochoa
Pat Jennings|P|NIR|Ivo Viktor
Pau López|P|ESP|Joan García
Peter Shilton|P|ENG|Harald Schumacher
Pierluigi Gollini|P|ITA|Andrea Consigli
Ricardo Zamora|P|ESP|Gianpiero Combi
Rinat Dasaev|P|RUS|Neville Southall
Robert Sánchez|P|ESP|Kepa Arrizabalaga
Robin Olsen|P|SWE|Alessio Cragno
Roman Weidenfeller|P|GER|Jens Lehmann
Rui Patrício|P|POR|Łukasz Skorupski
Rüştü Reçber|P|TUR|Vítor Baía
Santiago Cañizares|P|ESP|Andoni Zubizarreta
Sebastiano Rossi|P|ITA|Francesco Antonioli
Sepp Maier|P|GER|Felice Pulici
Sergio Goycochea|P|ARG|René Higuita
Sergio Romero|P|ARG|Emiliano Viviano
Simon Mignolet|P|BEL|Pepe Reina
Simone Braglia|P|ITA|Stefano Tacconi
Stefano Sorrentino|P|ITA|Emiliano Viviano
Steve Mandanda|P|FRA|Hugo Lloris
Taffarel|P|BRA|Marco Ballotta
Thomas N'Kono|P|CMR|Giuliano Giuliani
Thomas Ravelli|P|SWE|Jorge Campos
Thomas Strakosha|P|ALB|Etrit Berisha
Tim Howard|P|USA|Maarten Stekelenburg
Ubaldo Fillol|P|ARG|Hugo Gatti
Unai Simón|P|ESP|Kepa Arrizabalaga
Valerio Bacigalupo|P|ITA|Giorgio Ghezzi
Víctor Valdés|P|ESP|Claudio Bravo
Vítor Baía|P|POR|Rüştü Reçber
Yann Sommer|P|SUI|Marc-André ter Stegen
Zion Suzuki|P|JPN|Luigi Sepe
Łukasz Skorupski|P|POL|Bartłomiej Drągowski
`,
3: `
Adam Buksa|A|POL|Vakoun Bayo
Adrian Benedyczak|A|POL|Jacob Ondrejka
Akor Adams|A|NGA|Victor Boniface
Alessio Cacciamani|A|ITA|Alieu Njie
Alieu Fadera|A|GAM|Armand Laurienté
Alieu Njie|A|SWE|Alessio Cacciamani
Alisson Santos|A|BRA|Noa Lang
Amin Sarr|A|SWE|Gift Orban
Antonio Raimondo|A|ITA|Mirko Marić
Benjamín Domínguez|A|ARG|Santiago Castro
Brenner|A|BRA|Keinan Davis
Caleb Ekuban|A|GHA|Christian Kouamé
Casper Tengstedt|A|DEN|Daniel Mosquera
Christian Gytkjær|A|DEN|Daniel Fila
Cyril Ngonge|A|BEL|David Neres
Cyril Théréau|A|FRA|Maxi López
Dailon Livramento|A|CPV|Casper Tengstedt
Daniel Fila|A|CZE|Christian Gytkjær
Daniel Mosquera|A|COL|Dailon Livramento
Daniele Verde|A|ITA|Kevin Lasagna
Dany Mota|A|POR|Christian Gytkjær
David Okereke|A|NGA|Jamie Vardy
Dennis Johnsen|A|NOR|Joel Pohjanpalo
Diego Falcinelli|A|ITA|Khouma Babacar
Diego Farias|A|BRA|Federico Di Francesco
Emanuel Vignato|A|ITA|Federico Bernardeschi
Emanuele Calaiò|A|ITA|Massimo Maccarone
Emerson Royal|A|BRA|Richarlison
Farés Ghedjemis|A|FRA|Giorgi Kvernadze
Federico Bonazzoli|A|ITA|Pietro Pellegri
Federico Di Francesco|A|ITA|Nicola Sansone
Federico Santander|A|PAR|Rodrigo Palacio
Filip Stojilković|A|SUI|Rafiu Durosinmi
Filip Đorđević|A|SRB|Felipe Caicedo
Gabriel Charpentier|A|CGO|Anastasios Douvikas
Gabriel Strefezza|A|BRA|Pontus Almqvist
Gennaro Borrelli|A|ITA|Mattia Felici
Giorgi Kvernadze|A|GEO|Farés Ghedjemis
Giovane|A|BRA|Kieron Bowie
Gonzalo Bergessio|A|ARG|Maxi López
Henrik Meister|A|DEN|Filip Stojilković
Idrissa Guèye|A|SEN|Adam Buksa
Ignacio Pussetto|A|ARG|Ángel Correa
Iker Bravo|A|ESP|Brenner
Ilija Nestorovski|A|MKD|Kevin Lasagna
Isaac Success|A|NGA|Stefano Okaka
Jacob Ondrejka|A|SWE|Adrian Benedyczak
Jaime Valdés|A|CHI|Mauricio Pinilla
Jayden Addai|A|NED|Nicolas Kühn
Jeff Ekhator|A|ITA|Mateo Retegui
Jesper Karlsson|A|SWE|Pontus Almqvist
Joel Pohjanpalo|A|FIN|David Okereke
Jonathan Rowe|A|ENG|Nicolò Cambiaghi
Junior Messias|A|BRA|Samuel Chukwueze
Kevin Carlos|A|ESP|Amine Gouiri
Kieron Bowie|A|SCO|Giovane
Konan N'dri|A|NIG|Pontus Almqvist
Ladislav Krejčí|A|CZE|Marko Arnautović
Lameck Banda|A|ZAM|Tete Morente
Loum Tchaouna|A|FRA|Gustav Isaksen
Luca Siligardi|A|ITA|Antonio Candreva
M'Bala Nzola|A|ANG|Roberto Piccoli
Marco Sau|A|ITA|Marco Borriello
Mariusz Stępiński|A|POL|Roberto Inglese
Mateo Pellegrino|A|ARG|Ange-Yoan Bonny
Matteo Cancellieri|A|ITA|Antonio Candreva
Mattia Felici|A|ITA|Riccardo Sottil
Maximiliano Moralez|A|ARG|Papu Gómez
Mehdi Léris|A|ALG|Emanuel Vignato
Milan Đurić|A|BIH|Federico Bonazzoli
Milutin Osmajić|A|MNE|Nikola Krstović
Mirko Marić|A|CRO|Antonio Raimondo
Nicolas Kühn|A|GER|Jayden Addai
Nicolò Cambiaghi|A|ITA|Federico Di Francesco
Nikola Štulić|A|SRB|Francesco Camarda
Ola Solbakken|A|NOR|Matteo Cancellieri
Pietro Pellegri|A|ITA|Francesco Caputo
Pontus Almqvist|A|SWE|Gabriel Strefezza
Rafiu Durosinmi|A|NGA|Henrik Meister
Riccardo Meggiorini|A|ITA|Rolando Bianchi
Riccardo Sottil|A|ITA|Roberto Piccoli
Samuel Mbangula|A|BEL|Kenan Yıldız
Sandro Kulenović|A|CRO|Alieu Njie
Sebastiano Esposito|A|ITA|Roberto Piccoli
Semih Kılıçsoy|A|TUR|Gennaro Borrelli
Seydou Fini|A|ITA|Pio Esposito
Simy|A|NGA|Krzysztof Piątek
Stefano Moreo|A|ITA|Henrik Meister
Stefano Okaka|A|ITA|Antonio Candreva
Tete Morente|A|ESP|Riccardo Sottil
Thiago Ribeiro|A|BRA|Diego Farias
Tijjani Noslin|A|NED|Mattia Zaccagni
Vakoun Bayo|A|CIV|Idrissa Guèye
Valentin Mihaila|A|ROU|Dennis Man
Valentín Castellanos|A|ARG|Sávio
Walid Cheddira|A|MAR|Nikola Krstović
Wilfried Gnonto|A|ITA|Pio Esposito
Willem Geubbels|A|FRA|Randal Kolo Muani
Yann Karamoh|A|FRA|M'Baye Niang
Zakaria Aboukhlal|A|MAR|Cyril Ngonge
Zito Luvumbo|A|ANG|Eldor Shomurodov
Abdou Harroui|C|NED|Aster Vranckx
Adrián Bernabé|C|ESP|Hans Nicolussi Caviglia
Afriyie Acquah|C|GHA|Édgar Barreto
Aleksei Miranchuk|C|RUS|Davide Zappacosta
Alessandro Bianco|C|ITA|Matteo Pessina
Alessandro Deiola|C|ITA|Alberto Grassi
Alessandro Gazzi|C|ITA|Mato Jajalo
Alessandro Romano|C|SUI|Ardon Jashari
Alessio Iovine|C|ITA|Marco Palestra
Alessio Zerbin|C|ITA|Patrick Ciurria
Ali Adnan|C|IRQ|Emil Hallfreðsson
Alphadjo Cissè|C|ITA|Mattia Liberali
Amir Richardson|C|MAR|Youssef Maleh
Andrea Cossu|C|ITA|Daniele Conti
Andrea Lazzari|C|ITA|Marco Marchionni
Andy Diouf|C|FRA|Neil El Aynaoui
Antoine Bernede|C|FRA|Abdou Harroui
Antoine Makoumbou|C|CGO|Ibrahim Sulemana
Antonino Barillà|C|ITA|Alessandro Deiola
Antonio Vergara|C|ITA|Frank Zambo Anguissa
Aster Vranckx|C|BEL|Matheus Henrique
Balthazar Pierret|C|FRA|Ylber Ramadani
Boško Janković|C|SRB|Panagiotis Tachtsidis
Cesare Casadei|C|ITA|Tommaso Pobega
Cheikh Niasse|C|SEN|Al-Musrati
Cher Ndour|C|ITA|Nicolò Fagioli
Christian Ordoñez|C|ARG|Oliver Jensen
Cristian Raimondi|C|ITA|Ezequiel Schelotto
Cristian Volpato|C|AUS|Kristian Thorstvedt
Dani Parejo|C|ESP|Sergio Canales
Daniel Bessa|C|ITA|Stefano Sturaro
Daniel Bragança|C|POR|João Neves
Daniel Maldini|C|ITA|Nicolò Rovella
Daniele Conti|C|ITA|Andrea Cossu
Daniele Croce|C|ITA|Mirko Valdifiori
Daniele Dessena|C|ITA|Davide Biondini
Daniele Galloppa|C|ITA|Antonio Nocerino
Darryl Bakola|C|FRA|Mattéo Tramoni
Davide Biondini|C|ITA|Matteo Brighi
Djibril Sow|C|SUI|Daichi Kamada
Drissa Camara|C|CIV|Adrián Bernabé
Ebenezer Akinsanmiro|C|NGA|İsak Vural
Emirhan İlkhan|C|TUR|Gvidas Gineitis
Emmanuel Gyasi|C|GHA|Răzvan Marin
Faustino Anjorin|C|ENG|Tommaso Baldanzi
Federico Viviani|C|ITA|Jacopo Sala
Felipe Loyola|C|CHI|Idrissa Touré
Filip Đuričić|C|SRB|Stefano Sensi
Filippo Bandinelli|C|ITA|Jacopo Fazzini
Fisayo Dele-Bashiru|C|NGA|Daniel Maldini
Francesco Magnanelli|C|ITA|Simone Missiroli
Gabriele Piccinini|C|ITA|İsak Vural
Gaby Mudingayi|C|BEL|Diego Pérez
Gaetano Oristanio|C|ITA|Gianluca Gaetano
Giampiero Pinzi|C|ITA|Luca Rigoni
Gianluca Busio|C|USA|Kike Pérez
Gianluca Gaetano|C|ITA|Gaetano Oristanio
Giovanni Fabbian|C|ITA|Andrea Colpani
Giovanni Pasquale|C|ITA|Pablo Armero
Giulio Maggiore|C|ITA|Hans Nicolussi Caviglia
Giulio Migliaccio|C|ITA|Alessandro Diamanti
Giuseppe Vives|C|ITA|Alessandro Gazzi
Grigoris Kastanos|C|CYP|Tomáš Suslov
Gvidas Gineitis|C|LTU|Emirhan İlkhan
Hamza Rafia|C|TUN|Balthazar Pierret
Hans Nicolussi Caviglia|C|ITA|Gaetano Oristanio
Hernani|C|BRA|Juraj Kucka
Ibrahim Sulemana|C|GHA|Al-Musrati
Idrissa Touré|C|GER|Marius Marin
Isaac Cofie|C|GHA|Ivan Radovanović
Ismaël Koné|C|CAN|Matheus Henrique
Issa Doumbia|C|ITA|Hans Nicolussi Caviglia
Jacopo Fazzini|C|ITA|Youssef Maleh
Jacopo Sala|C|ITA|Mattia Valoti
Jakub Piotrowski|C|POL|Lennon Miller
Jamiro Monteiro|C|CPV|Kenneth Taylor
Jari Vandeputte|C|BEL|Martín Payero
Jean Onana|C|CMR|Maxime Lopez
Jean-Daniel Akpa-Akpro|C|CIV|Mattia Valoti
Jean-Victor Makengo|C|FRA|Khéphren Thuram
Jens Odgaard|C|DEN|Giovanni Fabbian
Jesper Karlström|C|SWE|Arthur Atta
Joel Obi|C|NGA|Ivan Radovanović
John Yeboah|C|ECU|Gaetano Oristanio
Juan Arizala|C|COL|Franco Mastantuono
Kacper Urbański|C|POL|Alessandro Bianco
Kevin Zeroli|C|ITA|Cher Ndour
Kike Pérez|C|ESP|Gianluca Busio
Kristian Thorstvedt|C|NOR|Cristian Volpato
Leandro Greco|C|ITA|Matteo Brighi
Lennon Miller|C|SCO|Jakub Piotrowski
Liam Henderson|C|SCO|Filippo Bandinelli
Lorenzo Bernasconi|C|ITA|Nicola Zalewski
Lorenzo Crisetig|C|ITA|Luca Cigarini
Luca Lipani|C|ITA|Manuel Locatelli
Luca Mazzitelli|C|ITA|Nicolas Viola
Magnus Kofod Andersen|C|DEN|Issa Doumbia
Malthe Hojholt|C|DEN|Marius Marin
Mandela Keita|C|BEL|Nahuel Estévez
Manuel Pucciarelli|C|ITA|Riccardo Saponara
Marcel Büchel|C|LIE|Jean-Daniel Akpa-Akpro
Marcelo Estigarribia|C|PAR|Édgar Barreto
Marco Brescianini|C|ITA|Michael Folorunsho
Marco D'Alessandro|C|ITA|Pasquale Schiattarella
Mariano Julio Izco|C|ARG|Sergio Almirón
Marius Marin|C|ROU|Malthe Hojholt
Martín Payero|C|ARG|Jurgen Ekkelenkamp
Mato Jajalo|C|BIH|Alessandro Gazzi
Matteo Prati|C|ITA|Raoul Bellanova
Mattia Liberali|C|ITA|Samuele Vignato
Mattia Valoti|C|ITA|Roberto Gagliardini
Mattéo Tramoni|C|FRA|Samuele Angori
Matías Fernández|C|CHI|David Pizarro
Maurício (ex Lazio)|C|BRA|Lucas Leiva
Medon Berisha|C|ALB|Ylber Ramadani
Mehdi Bourabia|C|MAR|Giulio Maggiore
Michael Folorunsho|C|ITA|Marco Brescianini
Michel Aebischer|C|SUI|Simon Sohm
Michel Ndary Adopo|C|FRA|Michael Folorunsho
Michele Collocolo|C|ITA|Kevin Zeroli
Mikael Ellertsson|C|ISL|Patrizio Masini
Mirko Valdifiori|C|ITA|Federico Viviani
Mohamed Kaba|C|GUI|Þórir Jóhann Helgason
Máximo Perrone|C|ARG|Nico Paz
Nahuel Estévez|C|ARG|Christian Ordoñez
Nedim Bajrami|C|ALB|Tommaso Baldanzi
Neil El Aynaoui|C|MAR|Andy Diouf
Nenad Krstičić|C|SRB|Ricky Álvarez
Niccolò Pisilli|C|ITA|Edoardo Bove
Nicola Rigoni|C|ITA|Manuel Pucciarelli
Nicolas Haas|C|SUI|Răzvan Marin
Nicolas Viola|C|ITA|Luca Mazzitelli
Nikola Moro|C|CRO|Jerdy Schouten
Oier Zarraga|C|ESP|Unai Gómez
Oliver Jensen|C|DEN|Drissa Camara
Omar El Kaddouri|C|MAR|Afriyie Acquah
Omari Hutchinson|C|ENG|Morgan Gibbs-White
Omri Gandelman|C|ISR|Oumar Ngom
Oscar Hiljemark|C|SWE|Luca Rigoni
Oumar Ngom|C|MTN|Medon Berisha
Pablo Barrientos|C|ARG|Mariano Julio Izco
Panagiotis Kone|C|GRE|Alessandro Diamanti
Panagiotis Tachtsidis|C|GRE|Miguel Veloso
Paolo Faragò|C|ITA|Nicolò Barella
Pasquale Schiattarella|C|ITA|Marco D'Alessandro
Patrick Ciurria|C|ITA|Alessio Zerbin
Patrizio Masini|C|ITA|Fabio Miretti
Paulo Azzi|C|BRA|Marco Palestra
Petar Sučić|C|CRO|Kristjan Asllani
Rafel Obrador|C|ESP|Matteo Prati
Rafik Belghali|C|ALG|Cheikh Niasse
Raman Chibsah|C|GHA|Alfred Duncan
Reda Belahyane|C|MAR|Sofyan Amrabat
Remi Oudin|C|FRA|Soualiho Meïté
Ricky Álvarez|C|ARG|Éver Banega
Romano Floriani Mussolini|C|ITA|Alessio Zerbin
Romano Schmid|C|AUT|Lazar Samardžić
Ronaldo Vieira|C|GNB|Karol Linetty
Samuele Angori|C|ITA|Gabriele Piccinini
Samuele Vignato|C|ITA|Daniel Maldini
Santiago Pierotti|C|ARG|Medon Berisha
Saphir Taïder|C|ALG|Matteo Brighi
Simon Sohm|C|SUI|Michel Aebischer
Soualiho Meïté|C|FRA|Yacine Adli
Tolgay Arslan|C|GER|Juan Cuadrado
Toma Bašić|C|CRO|Lassana Coulibaly
Tomáš Suslov|C|SVK|Grigoris Kastanos
Unai Gómez|C|ESP|Oihan Sancet
Valentin Carboni|C|ARG|Daniel Maldini
Valerio Verre|C|ITA|Jacopo Sala
Vasilije Adžić|C|MNE|Lennart Karl
Walace|C|BRA|Filip Kostić
Warren Bondo|C|FRA|Alessio Zerbin
Yannik Engelhardt|C|GER|Máximo Perrone
Ylber Ramadani|C|ALB|Morten Hjulmand
Youssef Maleh|C|MAR|Jacopo Fazzini
Ádám Nagy|C|HUN|Erick Pulgar
Þórir Jóhann Helgason|C|ISL|Mohamed Kaba
İsak Vural|C|TUR|Ebenezer Akinsanmiro
Abdoulaye Ndiaye|D|SEN|Alessandro Circati
Adam Obert|D|SVK|Alberto Dossena
Adama Soumaoro|D|FRA|Sebastien De Maio
Alan Matturro|D|URU|Sebastian Otoa
Alberto Costa|D|POR|Danilo Veiga
Alberto Dossena|D|ITA|Andrea Carboni
Aleandro Rosi|D|ITA|Andrea Rispoli
Aleksa Terzić|D|SRB|Nikola Milenković
Alessandro Agostini|D|ITA|Davide Brivio
Alessandro Circati|D|AUS|Mariano Troilo
Alessandro Lucarelli|D|ITA|Paolo De Ceglie
Alessandro Marcandalli|D|ITA|Alessandro Vogliacco
Alessandro Vogliacco|D|ITA|Giovanni Leoni
Alessandro Zanoli|D|ITA|Pasquale Mazzocchi
Alex Ferrari|D|ITA|Matteo Bianchetti
Alfonso Pedraza|D|ESP|Juan Miranda
Ali Dembélé|D|FRA|Marcus Pedersen
Andrea Carboni|D|ITA|Giorgio Altare
Andrea Costa|D|ITA|Lorenzo Tonelli
Andrea Rispoli|D|ITA|Matteo Darmian
Andrias Edmundsson|D|FRO|Nicolás Valentini
André Dias|D|BRA|Michaël Ciani
Anthony Oyono|D|GAB|Nadir Zortea
Antoine Hainaut|D|FRA|Woyo Coulibaly
Antonino Gallo|D|ITA|Patrick Dorgu
Antonio Barreca|D|ITA|Cristian Ansaldi
Antonio Candela|D|ITA|Pasquale Mazzocchi
Antonio Caracciolo|D|ITA|Matteo Bianchetti
Archimede Morleo|D|ITA|Nicolò Cherubin
Arkadiusz Reca|D|POL|Jakub Kiwior
Arturo Calabresi|D|ITA|Nicolò Casale
Arvid Brorsson|D|SWE|Giorgio Cittadini
Bastos|D|ANG|Wesley Hoedt
Bojan Jokić|D|SVN|Kévin Constant
Botond Balogh|D|HUN|Lautaro Valenti
Boukary Dramé|D|SEN|Bojan Jokić
Bram Nuytinck|D|NED|Omar Colley
Brooke Norton-Cuffy|D|ENG|Djed Spence
Bruno Martella|D|ITA|Gian Marco Ferrari
Cesare Natali|D|ITA|Daniele Gastaldello
Charalampos Lykogiannis|D|GRE|Giorgos Kyriakopoulos
Christian Kabasele|D|BEL|William Troost-Ekong
Claudio Terzi|D|ITA|Roberto Vitiello
Corrie Ndaba|D|IRL|Patrick Dorgu
Cristian Molinaro|D|ITA|Aleandro Rosi
Cristiano Del Grosso|D|ITA|Gianpaolo Bellini
Dalbert|D|BRA|Marlon Santos
Daniel Oyegoke|D|ENG|Jackson Tchatchoua
Daniele Ghilardi|D|ITA|Diego Coppola
Daniele Portanova|D|ITA|Marco Motta
Danilho Doekhi|D|NED|Nico Schlotterbeck
Danilo Avelar|D|BRA|Leandro Castán
Danilo Veiga|D|POR|Tiago Gabriel
Davide Biraschi|D|ITA|Mattia Bani
Davide Brivio|D|ITA|Federico Peluso
Devyne Rensch|D|NED|Wesley França
Diego Coppola|D|ITA|Daniele Ghilardi
Dimitris Nikolaou|D|GRE|Martin Erlic
Djamel Mesbah|D|ALG|Luca Antonelli
Domagoj Bradarić|D|CRO|Flavius Daniliuc
Domenico Maietta|D|ITA|Filip Helander
Duje Ćaleta-Car|D|CRO|Nayef Aguerd
Edoardo Goldaniga|D|ITA|Filippo Romagna
Eivind Helland|D|NOR|Torbjørn Heggem
El Hadji Malick Diouf|D|SEN|Davide Bartesaghi
Emanuele Valeri|D|ITA|Giuseppe Pezzella
Emil Holm|D|SWE|Isak Hien
Emil Krafth|D|SWE|Arturo Calabresi
Enrico Delprato|D|ITA|Sascha Britschgi
Enzo Ebosse|D|CMR|Kevin Bonifazi
Eros Pisano|D|ITA|Rômulo
Ezequiel Muñoz|D|ARG|Cesare Bovo
Fabiano Parisi|D|ITA|Riccardo Marchizza
Fabio Depaoli|D|ITA|Davide Faraoni
Fabio Pisacane|D|ITA|Luca Ceppitelli
Fabrizio Cacciatore|D|ITA|Paweł Wszołek
Facundo Roncaglia|D|ARG|Sebastien De Maio
Fali Candé|D|GNB|Jay Idzes
Federico Barba|D|ITA|Fabio Depaoli
Federico Baschirotto|D|ITA|Sebastiano Luperto
Federico Ceccherini|D|ITA|Alex Ferrari
Filip Helander|D|SWE|Domenico Maietta
Filippo Romagna|D|ITA|Edoardo Goldaniga
Filippo Terracciano|D|ITA|Tommaso Barbieri
Flavius Daniliuc|D|AUT|Matteo Lovato
Francesco Coppola|D|ITA|Giovanni Bonfanti
Francesco Folino|D|ITA|Federico Baschirotto
Francesco Pisano|D|ITA|Gabriele Perico
Francesco Vicari|D|ITA|Kevin Bonifazi
Francesco Zampano|D|ITA|Simone Romagnoli
Frederic Guilbert|D|FRA|Jules Koundé
Gabriel Silva|D|BRA|Danilo Larangeira
Gabriele Angella|D|ITA|Maurizio Domizzi
Gabriele Perico|D|ITA|Francesco Pisano
Gabriele Zappa|D|ITA|Nadir Zortea
Gaby Jean|D|FRA|Valentin Gendrey
Gaetano Letizia|D|ITA|Lorenzo Venuti
Gennaro Sardo|D|ITA|Nicolas Frey
Giangiacomo Magnani|D|ITA|Matteo Lovato
Gianpaolo Bellini|D|ITA|Cristiano Del Grosso
Giorgio Altare|D|ITA|Andrea Carboni
Giorgio Cittadini|D|ITA|Arvid Brorsson
Giorgos Kyriakopoulos|D|GRE|Charalampos Lykogiannis
Giovanni Bonfanti|D|ITA|Simone Canestrelli
Giovanni Leoni|D|ITA|Alessandro Vogliacco
Giovanni Marchese|D|ITA|Luca Antonini
Giuseppe Bellusci|D|ITA|Matías Silvestre
Giuseppe Biava|D|ITA|Thomas Manfredini
Guglielmo Stendardo|D|ITA|Giuseppe Biava
György Garics|D|AUT|Abdoulay Konko
Hassane Kamara|D|CIV|Marvin Zeegelaar
Honest Ahanor|D|ITA|Matteo Ruggeri
Ibrahima Mbaye|D|SEN|Lorenzo De Silvestri
Ignace Van Der Brempt|D|BEL|Ivan Smolčić
Ilario Monterisi|D|ITA|Riccardo Marchizza
Ivan Smolčić|D|CRO|Ignace Van Der Brempt
Ivan Strinić|D|CRO|Lorenzo Tonelli
Iván Piris|D|PAR|Medhi Benatia
Jackson Tchatchoua|D|CMR|Filippo Terracciano
Jacobo Ramón|D|ESP|Álex Valle
Jamil Siebert|D|GER|Federico Baschirotto
Jan Ziółkowski|D|POL|Daniele Ghilardi
Jay Idzes|D|IDN|Fali Candé
Jeremy Toljan|D|GER|Niklas Süle
Jonathan Moreira|D|BRA|Maicon
Jordan Lukaku|D|BEL|Mohamed Fares
Jordan Zemura|D|ZIM|Destiny Udogie
Josh Doig|D|SCO|Juan David Cabal
Josip Šutalo|D|CRO|Marin Šverko
Joël Schingtienne|D|BEL|Michael Svoboda
Juan David Cabal|D|COL|Josh Doig
Juan Manuel Vargas|D|PER|Nenad Tomović
Juan Rodríguez|D|URU|Zé Pedro
Julian Chabot|D|GER|Marc-Oliver Kempf
Junior Sambia|D|FRA|Pasquale Mazzocchi
Kevin Bonifazi|D|ITA|Angelo Ogbonna
Kialonda Gaspar|D|ANG|Tiago Gabriel
Kingsley Ehizibue|D|NED|Nahuel Molina
Koffi Djidji|D|CIV|Nikola Maksimović
Konstantinos Koulierakis|D|GRE|Micky van de Ven
Koray Günter|D|GER|Alex Ferrari
Kostas Tsimikas|D|GRE|Evan Ndicka
Lautaro Gianetti|D|ARG|Nahuel Molina
Lautaro Valenti|D|ARG|Mariano Troilo
Leo Østigård|D|NOR|Alessandro Marcandalli
Leonardo Balerdi|D|ARG|Samuel Gigot
Liberato Cacace|D|NZL|Fabiano Parisi
Lorenzo Ariaudo|D|ITA|Marco Capuano
Lorenzo Tonelli|D|ITA|Andrea Costa
Lorenzo Venuti|D|ITA|Fabio Depaoli
Luca Antonini|D|ITA|Luca Antonelli
Luca Caldirola|D|ITA|Armando Izzo
Luca Ceppitelli|D|ITA|Fabio Pisacane
Luca Marianucci|D|ITA|Ardian Ismajli
Luis Cavanda|D|BEL|Stephan Lichtsteiner
Marc-Oliver Kempf|D|GER|Antonio Rüdiger
Marcello Gazzola|D|ITA|Andrea Rispoli
Marco Andreolli|D|ITA|Davide Astori
Marco Capuano|D|ITA|Lorenzo Ariaudo
Marco Motta|D|ITA|Aleandro Rosi
Marcus Pedersen|D|NOR|Ali Dembélé
Mariano Troilo|D|ARG|Lautaro Valenti
Marin Pongračić|D|CRO|Luca Ranieri
Marin Šverko|D|CRO|Joël Schingtienne
Marios Oikonomou|D|GRE|Vasilis Torosidis
Marlon Santos|D|BRA|Dante Bonfim
Martin Erlic|D|CRO|Giangiacomo Magnani
Martin Frese|D|DEN|Tobias Slotsager
Martin Vitík|D|CZE|Eivind Helland
Marvin Zeegelaar|D|NED|Hassane Kamara
Mathias Løvik|D|NOR|Emanuele Valeri
Matias Moreno|D|ARG|Alan Matturro
Matteo Bianchetti|D|ITA|Federico Ceccherini
Matteo Lovato|D|ITA|Antonio Caracciolo
Matteo Ruggeri|D|ITA|Giorgio Scalvini
Mattia Bani|D|ITA|Kevin Bonifazi
Mattia Viti|D|ITA|Sebastian Walukiewicz
Maurizio Domizzi|D|ITA|Gabriele Angella
Mert Müldür|D|TUR|Merih Demiral
Michael Svoboda|D|AUT|Ethan Ampadu
Michaël Ciani|D|FRA|Laurent Koscielny
Michel Morganella|D|SUI|Roberto Vitiello
Michele Canini|D|ITA|Marco Andreolli
Mikael Antonsson|D|SWE|Daniele Gastaldello
Mitchell Dijks|D|NED|Charalampos Lykogiannis
Modibo Diakité|D|FRA|Lorenzo Ariaudo
Mohamed Fares|D|ALG|Manuel Lazzari
Nadir Zortea|D|ITA|Gabriele Zappa
Niccolò Fortini|D|ITA|Fabiano Parisi
Nicola Legrottaglie|D|ITA|Marco Motta
Nicolas Frey|D|FRA|Gennaro Sardo
Nicolás Valentini|D|ARG|Victor Nelsson
Nicolò Bertola|D|ITA|Oumar Solet
Nicolò Cherubin|D|ITA|Guglielmo Stendardo
Nicolò Savona|D|ITA|Luca Pellegrini
Niels Nkounkou|D|FRA|Luca Pellegrini
Norbert Gyömbér|D|SVK|William Troost-Ekong
Oliver Nielsen|D|DEN|Mario Gila
Pablo Marí|D|ESP|Nehuén Pérez
Pablo Álvarez|D|ARG|Nicolás Spolli
Paolo De Ceglie|D|ITA|Luca Antonelli
Pasquale Mazzocchi|D|ITA|Alessandro Zanoli
Paweł Dawidowicz|D|POL|Armel Bella Kotchap
Paweł Wszołek|D|POL|Fabrizio Cacciatore
Pedro Pereira|D|POR|Stefano Sabelli
Petar Stojanović|D|SVN|Bartosz Bereszyński
Riccardo Gagliolo|D|SWE|Simone Iacoponi
Riccardo Marchizza|D|ITA|Emanuele Valeri
Ridgeciano Haps|D|SUR|Djed Spence
Riyad Idrissi|D|ITA|Tommaso Augello
Roberto Vitiello|D|ITA|Eros Pisano
Rodrigo Becão|D|BRA|Samir
Rosen Bozhinov|D|BUL|Francesco Coppola
Rui Modesto|D|ANG|Kingsley Ehizibue
Rômulo|D|ITA|Federico Ceccherini
Saba Goglichidze|D|GEO|Thomas Kristensen
Salvatore Aronica|D|ITA|Claudio Terzi
Samir|D|BRA|Adam Masina
Samuel Gigot|D|FRA|William Saliba
Samuel Souprayen|D|FRA|Thomas Heurtaux
Samuele Birindelli|D|ITA|Pedro Pereira
Sascha Britschgi|D|SUI|Enrico Delprato
Sebastian Otoa|D|DEN|Leo Østigård
Sebastian Walukiewicz|D|POL|Mattia Viti
Sebastien De Maio|D|FRA|Adama Soumaoro
Silvan Widmer|D|SUI|Jens Stryger Larsen
Simone Canestrelli|D|ITA|Francesco Coppola
Simone Iacoponi|D|ITA|Alessandro Bastoni
Simone Romagnoli|D|ITA|Francesco Zampano
Siniša Anđelković|D|SVN|Simon Kjær
Souleymane Touré|D|FRA|Oumar Solet
Stefan Lekovic|D|SRB|Strahinja Pavlović
Stefano Lucchini|D|ITA|Yohan Benalouane
Stefano Sabelli|D|ITA|Alessandro Zanoli
Tarik Muharemović|D|BIH|Jay Idzes
Thiago Cionek|D|POL|Giancarlo González
Thomas Heurtaux|D|FRA|Samuel Souprayen
Thomas Kristensen|D|DEN|Saba Goglichidze
Thomas Manfredini|D|ITA|Michele Canini
Tiago Gabriel|D|POR|Danilo Veiga
Tobias Slotsager|D|DEN|Victor Nelsson
Tommaso Augello|D|ITA|Luca Pellegrini
Tommaso Barbieri|D|ITA|Filippo Terracciano
Tomás Palacios|D|ARG|Pablo Marí
Torbjørn Heggem|D|NOR|Eivind Helland
Ulisses Garcia|D|SUI|Pol Lirola
Valentin Gendrey|D|FRA|Gaby Jean
Vangelis Moras|D|GRE|Domenico Maietta
Vasco Regini|D|ITA|Nicola Murru
Vasilis Torosidis|D|GRE|Kostas Manolas
Vincent Laurini|D|FRA|Andrea Conti
Woyo Coulibaly|D|MLI|Antoine Hainaut
Yan Couto|D|BRA|Pedro Porro
Yohan Benalouane|D|TUN|Stefano Lucchini
Yukinari Sugawara|D|JPN|Ulisses Garcia
Zachary Athekame|D|SUI|Filippo Terracciano
Zé Pedro|D|POR|Riyad Idrissi
Álex Jiménez|D|ESP|Dean Huijsen
Álex Valle|D|ESP|Jacobo Ramón
Adrian Šemper|P|CRO|Simone Scuffet
Albano Bizzarri|P|ARG|Daniele Padelli
Alberto Paleari|P|ITA|Franco Israel
Alen Sherri|P|ALB|Elia Caprile
Alex Cordaz|P|ITA|Luigi Sepe
Angelo Da Costa|P|BRA|Emiliano Viviano
Arijanet Muric|P|KVX|Stefano Turati
Christian Puggioni|P|ITA|Stefano Sorrentino
Christos Mandas|P|GRE|Ivan Provedel
Daniele Padelli|P|ITA|Salvatore Sirigu
Devis Vásquez|P|COL|Elia Caprile
Edoardo Corvi|P|ITA|Zion Suzuki
Edoardo Motta|P|ITA|Ivan Provedel
Elia Caprile|P|ITA|Guglielmo Vicario
Federico Agliardi|P|ITA|Antonio Mirante
Federico Ravaglia|P|ITA|Semuel Pizzignacco
Filip Stanković|P|SRB|Ionuț Radu
Franco Israel|P|URU|Vanja Milinković-Savić
Gianluca Pegolo|P|ITA|Željko Brkić
Jean-François Gillet|P|BEL|Joe Hart
Jesse Joronen|P|FIN|Ionuț Radu
Justin Bijlow|P|NED|Josep Martínez
Lucas Perri|P|BRA|Ederson
Maduka Okoye|P|NGA|Razvan Sava
Marco Storari|P|ITA|Michael Agazzi
Mariano Andújar|P|ARG|Morgan De Sanctis
Massimo Pessina|P|ITA|Edoardo Corvi
Nicola Leali|P|ITA|Pierluigi Gollini
Nícolas Andrade|P|BRA|Pierluigi Gollini
Pietro Terracciano|P|ITA|Bartłomiej Drągowski
Razvan Sava|P|ROU|Maduka Okoye
Semuel Pizzignacco|P|ITA|Michele Di Gregorio
Simone Perilli|P|ITA|Lorenzo Montipò
Simone Scuffet|P|ITA|Alessio Cragno
Stefano Turati|P|ITA|Michele Di Gregorio
Sébastien Frey|P|FRA|Marco Amelia
Wladimiro Falcone|P|ITA|Emil Audero
Željko Brkić|P|SRB|Gianluca Pegolo
`
};
