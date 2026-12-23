# Recherche: Antwortlisten gegen Quellen prüfen

**Stand:** 23.12.2026 · **Status:** drei Runden (77 Fragen geprüft, 69 davon ergänzt); 34 Fragen zum Spielinhalt der Krillmirade und die offenen Listen der Krilliarde stehen noch aus

## Worum es geht

Bei „Nenne einen alternativen Minecraft-Client oder Launcher.“ wurde **NoRisk Client** nicht erkannt, das Spiel schlug
stattdessen „Wurst Client“ vor. Der Grund liegt nicht in dieser einen Liste: Alle Antwortlisten sind **aus dem Gedächtnis**
geschrieben. Die Prüfrunden danach haben gegengelesen, ob Einträge *richtig* sind – nicht, ob etwas *fehlt*.
Deshalb fehlt vor allem:

* alles aus der **deutschsprachigen Szene** (Clients, Server, YouTuber, Begriffe),
* **Neues** aus den letzten ein, zwei Jahren,
* **Nischen**, die Spieler kennen, die aber selten in Texten stehen.

Für ein Spiel, das seltene Antworten belohnt, ist das der Kern: Wer etwas Seltenes weiß, darf nicht „kenn ich nicht“ lesen.

## Erledigt: Runde 1 (Dezember 2026)

42 Fragen sind mit Web-Recherche abgeglichen und ergänzt: **624 neue Antworten und 580 neue Schreibweisen**, jede neue
Antwort mit Quelle. Krilliarde wächst damit von 37.599 auf 37.799 Antworten, Krillmirade von 4.089 auf 4.513.

Die Daten liegen in [`recherche/2026-12/`](recherche/2026-12/), eine Datei je Themenblock. Zu jeder Frage stehen dort die
Quellen, die neuen Antworten mit Stufe, die neuen Schreibweisen, was gestrichen wurde und warum, und offene Bedenken.

| Datei | Fragen | neue Antworten | Inhalt |
|---|---|---|---|
| `film.json` | 6 | 38 | MCU, Oscar „Bester Film“, James Bond, Spielberg, Tarantino/Nolan, Disney/Pixar |
| `games.json` | 7 | 29 | League of Legends, Valorant, Overwatch, Apex Legends, Brawl Stars, Smash Bros., Zelda |
| `youtuber.json` | 1 | 133 | deutschsprachige YouTuber, Streamer und Kanäle |
| `minecraft-clients.json` | 1 | 62 | Clients und Launcher (von 32 auf 94 Antworten) |
| `minecraft-modpacks.json` | 1 | 93 | Modpacks und Mod-Loader (von 45 auf 138) |
| `minecraft-bloecke.json` | 7 | 26 | Erze, Gestein, Lichtquellen, Blumen, Blöcke mit Menü, Behutsamkeit, Schaufel |
| `minecraft-items.json` | 8 | 72 | Schallplatten, Rüstung, Farbstoff, Brauen, Werfen, Eisenbarren, Füttern, Ofen |
| `minecraft-welt-technik.json` | 10 | 171 | Berufe, Arbeitsblöcke, Netherfestung, Mine, Angeln, Gemälde, Redstone, Befehle, Gamerules, Farmen |
| `minecraft-abstimmungen.json` | 1 | 0 | Mob-Vote-Kandidaten: kein fehlender Kandidat gefunden, nur offizielle Namen als Schreibweisen |
| `nachpruefung.json` | 5 | 0 | Schreibweisen, die erst die Nachprüfung (siehe unten) aufgedeckt hat |

Eingetragen wird mit `tools/ergaenze.js` (Beschreibung im README unter „Antworten nachtragen“). Ein Test in `tools/test.js`
gleicht bei jedem Lauf ab, dass alles aus `recherche/` in den Listen steht und genau trifft.

### Wie gearbeitet wurde

* **Nur Belegtes.** Jede neue Antwort hat eine Quelle, die bei der Recherche wirklich aufgerufen wurde. Im Zweifel weggelassen:
  Eine falsche Antwort in der Liste ist schlimmer als eine fehlende.
* **Nur ergänzt.** Kein bestehender Eintrag wurde gestrichen oder umgestuft, kein Fragetext angefasst.
* **Stufe = Bekanntheit bei deutschsprachigen Spielern**, nicht weltweit. Nachträge sind fast nie Plankton.
  Die seltenste Stufe bleibt sparsam: Stehen in einer Frage schon acht oder mehr Krill-Antworten, landen Nachträge in der Tiefsee.
* **Minecraft-Spielinhalt:** Anzeigename ist der offizielle deutsche Name laut de.minecraft.wiki, der englische ist Schreibweise.
* **Alles Neue nachgeschlagen.** Stichproben von 15 Angaben aus 2026 wurden einzeln gegengeprüft und stimmten, darunter
  der LoL-Champion Locke, die Valorant-Agenten Miks und Hush, fünf neue Overwatch-Helden, Disneys „Wie verhext“,
  die Eishöhlen aus Minecraft 26.4 und die Umbenennung von Feather Client in Dawn.

### Was gestrichen wurde

33 Vorschläge sind beim Gegenlesen herausgefallen, jeweils mit Grund im Feld `gestrichen` der Datei. Die Muster:

* **zu kurz oder verwechselbar:** Zelda-Kürzel aus zwei Buchstaben (MM, TP, WW …), Befehle aus einem Buchstaben (`/g`, `/l`, `/p`),
  bloße Vornamen als Schreibweise eines YouTubers (Sascha, Hugo, Luca …);
* **passt nicht zur Frage:** Kirschlaub als Blume, Glasflasche beim Angeln (geangelt wird eine Wasserflasche);
* **tippt niemand:** „Mob A“ bis „Mob D“ der Abstimmung 2017, bürgerliche Namen von YouTubern;
* **würde anderes verschieben:** siehe Nachprüfung.

### Nachprüfung: Was machen die Nachträge mit der Autokorrektur?

Jede neue Antwort kann Tippfehler ihrer Nachbarn an sich ziehen. Deshalb liefen nach dem Einpflegen zwei Vergleiche
alter Stand gegen neuer Stand:

1. **Alle 1.863 neuen Schreibweisen:** Was hat das Spiel *vorher* bei genau dieser Eingabe gemacht? 253 davon wurden bisher
   als *andere* Antwort gewertet – fast immer zu Unrecht („Thor 3“ zählte als erster Thor-Film, „Bienenfarm“ als Eisenfarm,
   „Tarzan 2“ als Tarzan). Das ist jetzt richtig. Drei Fälle wären eine stille Umstufung gewesen und wurden zurückgenommen:
   „Schnee“ bleibt beim Schneeblock (die Schicht heißt in der Liste „Schneeschicht“), „Fackellilie“ und „Torchflower“
   bleiben bei den Fackelliliensamen statt bei „Blume“.
2. **Rund 85.000 Tippfehler der alten Antworten** (ein Buchstabe fehlt, zwei vertauscht, Mehrzahl, nur das erste Wort):
   18 landen jetzt woanders als vorher. Das sind echte Mehrdeutigkeiten: Die Eingabe liegt gleich nah an einer neuen
   Antwort („Spone Farm“ zwischen Sponge Farm und Stone Farm, „De Pate“ zwischen Der Pate und Departed) oder ist ein
   Wortanfang, der jetzt zu mehreren Antworten passt.

Dabei aufgefallen und behoben:

* **„Name + Client“ und „Name + Launcher“** landeten bei 27 Antworten der Client-Frage per Tippfehler-Korrektur woanders
  („Konas Client“ → Koks Client, „Prism Client“ → Rise Client). Die Formen sind jetzt als Schreibweisen eingetragen.
* **Wortanfänge, die nicht mehr eindeutig waren:** „Quartz“, „Zombie“ (Farm), „Amethyst“ sind jetzt Schreibweisen der Antwort,
  zu der sie vorher ergänzt wurden.
* **„The New Avengers“** als Kurzform von Thunderbolts ist wieder draußen: Sie zog Tippfehler von „The Avengers“ an und hätte
  sie als seltenste Stufe gewertet.
* **Eine Regel im Spielkern** (`js/engine.js`): Liegen zwei Antworten gleich nah an der Eingabe, gewinnt jetzt die Schreibung
  vor der Lautschrift. Vorher gewann die Antwort, die weiter vorn in der Liste steht – so wurde „Konblume“ zur Mohnblume.
  Auf einer Stichprobe von 146.000 Tippfehlern über alle Fragen trifft die neue Regel 134-mal die gemeinte Antwort,
  wo die alte danebenlag, und 9-mal umgekehrt.

Bewusst so gelassen: Wortanfänge, die jetzt wirklich mehrdeutig sind („Goldener“, „Weiße“, „Netheritener“, „Geschnittener“).
Dort fragt das Spiel nach oder erkennt nichts, statt zu raten.

## Erledigt: Runde 2 (Dezember 2026)

Community, Szene und Technik der Krillmirade, 13 Fragen: **1.332 neue Antworten und 359 neue Schreibweisen** zu schon
vorhandenen. Die Krillmirade wächst von 4.513 auf 5.845 Antworten, die Krilliarde ist unverändert. Die Dateien liegen
ebenfalls in [`recherche/2026-12/`](recherche/2026-12/).

| Datei | Antworten vorher → nachher | Inhalt |
|---|---|---|
| `minecraft-server.json` | 36 → 93 | Server und Netzwerke |
| `minecraft-youtuber.json` | 67 → 166 | YouTuber und Streamer |
| `minecraft-minigames.json` | 72 → 171 | Server-Minigames |
| `minecraft-community-sprache.json` | 79 → 223 | Community-Begriffe |
| `minecraft-memes.json` | 27 → 63 | Memes, Legenden, Community-Songs |
| `minecraft-personen.json` | 27 → 74 | Personen hinter Minecraft |
| `minecraft-speedrunning.json` | 54 → 203 | Speedrunning |
| `minecraft-shader.json` | 25 → 64 | Shaderpacks |
| `minecraft-texturenpakete.json` | 32 → 78 | Texturenpakete |
| `minecraft-plattformen.json` | 33 → 35 | Plattformen |
| `minecraft-server-software.json` | 64 → 357 | Server-Software und Plugins |
| `minecraft-technik-szene.json` | 66 → 143 | Technik-Szene |
| `minecraft-mods.json` | 104 → 348 | Mods |
| `nachpruefung-runde2.json` | – | 18 Schreibweisen, die erst die Nachprüfung aufgedeckt hat |

### Wie in Runde 2 gearbeitet wurde

* Regeln wie in Runde 1: nur ergänzt, Stufe nach Bekanntheit bei deutschsprachigen Spielern. Von den neuen Antworten liegen 1.151 in der Tiefsee, 122 in der Rarität, 46 bei Krill und 13 im Schwarm.
* **Belege:** Ein Ausschnitt aus der Suchmaschine reicht nicht. 75 Antworten standen zunächst nur darauf; ihre Seiten wurden
  nachträglich geöffnet. Fünf weitere Quellen hatten den Abruf abgewiesen und wurden genauso nachgeprüft. Wo sich keine tragfähige Seite fand,
  ist die Antwort gestrichen (Kohi, Choke, Thin BT, 2 Week Minecraft Phase, Giant Alex, Origins SMP). Schwach belegt bleiben
  „Minecraft Loot Drop“ (nur ein Videotitel) und „Like an Enderman“ (eine Nutzer-Playlist).
* **Seiten, die automatische Abrufe verweigern** (knowyourmeme.com, Fandom, speedrun.com, tvtropes.org, fanlore.org,
  texture-packs.com, sportskeeda.com u. a.), wurden nicht umgangen. Ein erster, abgebrochener Lauf hatte das mit dem
  eingebauten Browser getan; dieses Material ist verworfen.
* Bei Server-Software stammen die meisten Namen aus den öffentlichen Schnittstellen von Spiget, Modrinth und Hangar
  (Rangliste nach Downloads). Die Stufen dort sind geschätzt: Deutsche Zahlen dazu gibt es nicht.
* 222 Vorschläge sind herausgefallen, jeweils mit Grund im Feld `gestrichen`.

* **Stichprobe danach:** 16 zufällig gezogene neue Antworten wurden unabhängig gegen ihre Quelle gehalten. 12 standen klar
  auf der Seite, „Enchanten“ nicht (die Quelle ist eine englische Wortliste), „Wichtiger Pack“ heißt dort „Wichtiger 5K [64x]“,
  zwei Seiten („Uppercut“, „SethBling“) waren zu lang, um sie ganz zu lesen. Wer die Belege härten will, fängt bei den
  Community-Begriffen an.

* **Ein alter Fehler ist behoben:** „Kingbdogz“ stand bei Nir Vaknin und zählt jetzt als Brandon Pearce (gleiche Stufe, gleiche Punkte).

### Nachprüfung in Runde 2

1. **Alle 2.632 neuen Schreibweisen:** 122 davon zählten vorher als andere Antwort, keine davon exakt oder per
   Ergänzung – nur per Tippfehler oder Einzelwort.
2. **Rund 28.000 Tippfehler der alten Antworten:** 273 landen jetzt anders: 146 waren vorher unbekannt und werden jetzt erkannt, 57 sind
   nicht mehr eindeutig, 70 gehen an eine andere Antwort.

Daraus folgte:

* **Zurückgenommen, weil sie ein Allerweltswort oder eine alte Ergänzung an sich zogen:** „Minceraft“ und „In Minecraft“
  (das bloße „Minecraft“), „Movecraft“, „EmpireCraft“, „PlugMan“ (das bloße „Plugin“), „Red Steve“ („Redstone“), „4rena“
  („Arena“), dazu die Schreibweisen „Minecraft Guy“, „MineZ“, „MinecraftChick“, „Minecraft Forge“, „Serverteam“.
* **Als Schreibweise festgehalten, damit sie weiter gleich zählen:** „Creeper“, „Survival“, „Capture“, „Inventory“,
  „Just Enough“, „Not Enough“, „Industrial“, „Lucky“, „Glitch“, „RS NOR“, „Oculus“, „Discord“. Neu dazu, weil sie sonst
  falsch gezählt hätten: „Construct“, „Agriculture“, „XOR“, „Quasi“.
* **Bewusst so gelassen:** abgebrochene Wörter („build ba“, „xaeros w“, „chunkl“, „craftb“) und jetzt wirklich
  mehrdeutige Anfänge („Speed“, „Battle“, „Dragon“, „Automatische“, „Block“).

## Erledigt: Runde 3 (23. Dezember 2026)

Spielinhalt der Krillmirade gegen das deutsche Minecraft Wiki gehalten: **74 neue Antworten und 707 neue Schreibweisen** in
17 Fragen. Die Krillmirade wächst von 5.845 auf 5.919 Antworten. Alles steht in
[`minecraft-spielinhalt.json`](recherche/2026-12/minecraft-spielinhalt.json).

Das Ergebnis der Abgleiche: Die Listen selbst waren fast vollständig. Gefehlt haben **Schreibweisen**, die jeder tippt:

* **„Bruchsteinmauer“, „Quarztreppe“** bei den Fragen nach Blöcken, die es auch als Mauer oder Treppe gibt.
* **Holzarten:** „Eichenholztür“, „Fichtenholzbretter“ oder „Birkensetzling“, wo nur „Tür“, „Holzbretter“ und „Setzling“ standen.
* **Farben:** „Weißer Farbstoff“ oder „Rote Keramik“ wurden abgelehnt, „Hellblauer Farbstoff“ zählte.

Neue Antworten gab es vor allem bei den Mob-Drops (Bogen, Goldschwert, Armbrust, Trank …), Umhängen, der Antiken Stadt und den Brennstoffen.

Verglichen und ohne echte Lücke: Verzauberungen, Statuseffekte, Biome, Strukturen, friedliche Mobs, Essen, Hintergrundmusik.

**Nachprüfung:** Rund 155.000 Eingaben in den 17 Fragen, alter Stand gegen neuer Stand: Keine wechselt die Stufe. Fünf Wörter wären
mehrdeutig geworden und sind als Schreibweise festgehalten („Pale Oak“, „Poplar“, „Mangrove“, „Unheilvolle“, „Ominous“). Nicht mehr
gewertet werden drei bloße Wortreste („Braune“, „Brauner“, „Potion of“). Englische Namen, die bisher eine andere Stufe trafen, blieben
weg („Zombie Horseman“, „Chest Boat“, „Smooth Quartz Slab“). In allen übrigen Fragen ergab der Vergleich mit rund 103.000 Eingaben null Unterschiede.

**Neue Regel im Spielkern:** Weil jetzt viele Antworten auf „…mauer“ und „…treppe“ enden, hätte die Tippfehler-Hilfe zu viel verziehen
(„Schneetreppe“ als Schwefel in der seltensten Stufe). In diesen beiden Fragen zählt nur noch der Teil davor.

## Offen: Bedenken zu bestehenden Einträgen

Die Recherche hat Einträge gefunden, die falsch oder schief wirken. Sie stehen noch drin, weil Streichen und Umstufen
vergangene Spieltage verändert und deshalb eine eigene Entscheidung ist. Alle Hinweise stehen im Feld `bedenken` der Dateien
(56 aus Runde 1, 36 aus Runde 2, 2 aus Runde 3).
Die wichtigsten:

| Frage | Eintrag | Bedenken |
|---|---|---|
| Block nur mit Behutsamkeit | Befallener Stein | laut Wiki falsch: Mit Behutsamkeit fällt der normale Block |
| Rüstungsteil | Elytren | kein Rüstungsschutz, streng genommen kein Rüstungsteil |
| Verlassene Mine | Truhe | in Minen stehen Güterloren, keine Truhen |
| Client oder Launcher | Essential | ist eine Mod, kein Client |
| YouTuber | Hänno und HandOfBlood | dieselbe Person in zwei Stufen |
| MCU-Film | Spider-Man: Brand New Day, Avengers: Doomsday | stehen in der Tiefsee, sind inzwischen sehr bekannt |
| Client oder Launcher | PojavLauncher | eingestellt (Nachfolger Amethyst), Stufe wirkt zu hoch |
| Brauzutat, Wurf-Item | Eiskugel | heißt im Spiel „Eisball“ (als Schreibweise ergänzt, Anzeigename noch der alte) |
| Gesteinsblock | Gemeißelter Seelenfels | heißt im Spiel „Gemeißelter Seelenschiefer“ (als Schreibweise ergänzt) |
| Community-Sprache | Dirt-Haus, Noob-Hütte | dasselbe, zählt als zwei Antworten |
| Server-Software | HolographicDisplays / DecentHolograms | zwei eigenständige Plugins in einem Eintrag |
| YouTuber | Bastighg | steht in der Tiefsee, ist laut Streamscharts aber sehr bekannt |
| Technik-Szene | Spawn-Chunks | mit 1.21.9 entfernt, nur noch historisch |

Dazu Eingaben, die per Autokorrektur zählen, obwohl sie falsch sind, und die sich nicht durch Ergänzen beheben lassen:
„Avengers: Secret Wars“ und „Frozen 3“ (noch nicht erschienen), „Indiana Jones 5“ bei Spielberg (Regie: James Mangold),
„Tintenfisch“ beim Angeln (wird zu Tropenfisch), „Netherrack“ in der Netherfestung (wird zu Netherziegel),
„Kuchen“ beim Füttern (wird zu Knochen), „Lohenrute“ beim Brauen (wird zu Böenrute).
Aus Runde 2 dazu: „RLCraft“ (wird zu Railcraft), „Minecraft“ bei den Mods (Vivecraft), „Crazy Craft“ (JurassiCraft),
„Wither“ (Witchery), „Technic“ (Tectonic), „Skyblock“ (Skyblocker), „Nintendo DS“ und „Nintendo“ (3DS), „Apple“ (Apple TV),
„Iris Shaders“ (Bliss Shaders), „GLSL Shaders“ (BSL Shaders), „Default“ (Default 3D), „Redstone“ bei der Technik
(Redstone-Uhr), „D-Latch“ (RS-Latch).

**Behoben im Spielkern** (`js/engine.js`, Beschreibung im README unter „Autokorrektur“): Geraten wird nicht mehr bei Wörtern
aus dem Fragetext, bei echten Wörtern, die anderswo eine Antwort sind, an der Nummer einer Reihe vorbei und bei Titeln mit
Doppelpunkt per Einzelwort. Ein angehängtes „Mod“ stört bei den Mods nicht mehr. Die Beispiele oben zählen damit nicht
mehr, bis auf zwei, die bewusst so bleiben:

* „Wither“ wird nicht mehr zu Witchery, sondern über „Anfang reicht“ zu Cracker's Wither Storm Mod („Wither Storm“).
  Dieselbe Ergänzung trägt „Mecklenburg“ oder „Copper“ (Farm).
* „D-Latch“ zählt weiter als RS-Latch. Es ist selbst ein Technik-Begriff; sauber wäre ein eigener Eintrag mit Quelle.

Ohne Doppelpunkt („Avengers Secret Wars“) greift weiter die Regel für ganze Sätze und zählt „The Avengers“.

## Offen: noch nicht recherchiert

Die Reihenfolge nach Dringlichkeit.

**1. Krillmirade, Spielinhalt:** die restlichen 34 Fragen gegen das Wiki abgleichen, darunter die Mob-Eigenschaften (zwei Beine,
züchtbar, untot, fliegend), Nether, End, Ozean, Dorf und Höhlen, Truhenfunde, Optionen und Steuerung, Updates, Editionen sowie die Figuren
aus dem Film und aus Story Mode.

**2. Krilliarde, offene Listen:** alles, was von Popkultur, Marken, Games, Musik und Personen lebt. Noch nicht angefasst sind
unter anderem die deutsche Szene jenseits von YouTube (Rapper, Bands, Fernsehen, Memes, Jugendwörter), weitere Spiele
(Pokémon, Mario Kart, Fortnite …), Serien und Streaming, K-Pop, ESC, Formel 1, Bundesliga, Politik.
Geschlossene Listen (Bundesländer, Länder mit „L“) sind unkritisch.

Dazu kommt, was Spieler selbst melden: Im Logbuch unter **Vermisste Antworten** sammelt das Spiel Eingaben, die es nicht kannte.

## Vorgehen für die nächste Runde

1. Frage ansehen: `node tools/pruefe-fragen.js --zeige "Client oder Launcher"`
2. Recherchieren: Wikis, Übersichtslisten, Download- und Modplattformen, offizielle Seiten, deutschsprachige Quellen.
   Leitfrage: Was würde ein deutschsprachiger Spieler tippen, das noch fehlt?
3. Jeden Kandidaten gegen das Spiel halten: `node tools/pruefe-fragen.js --teste "<Fragetext>" "<Eingabe>"`
   * trifft genau → steht schon drin;
   * Autokorrektur auf die *richtige* Antwort → höchstens als Schreibweise melden;
   * Autokorrektur auf eine *andere* Antwort oder nicht erkannt → Kandidat.
4. Ergebnis als JSON in `recherche/<Jahr-Monat>/` ablegen, gleiches Format wie die vorhandenen Dateien
   (`neu` mit `namen`, `stufe`, `quelle`; `aliase` mit `zu`, `namen`; dazu `quellen`, `bedenken`, `gestrichen`).
5. Trockenlauf ansehen, dann eintragen:
   `node tools/ergaenze.js recherche/<Ordner>/*.json`, danach mit `--schreibe`.
6. Prüfen: `node tools/pruefe-fragen.js` (0 FEHLER) und `node tools/test.js` (60 Tests).
7. Gegenproben: ähnlich klingende alte Antworten mit `--teste` ausprobieren, vor allem dort, wo alle Antworten gleich enden
   („…farm“, „… Client“, „… 2“). Außerdem die Wörter aus dem Fragetext („Minecraft“, „Server“, „Plugin“) eingeben:
   Neue Antworten ziehen sie leicht an sich.

### Stolpersteine

* **Nichts streichen oder umstufen, was schon gespielt wurde.** Ergänzen ist gefahrlos, Umstufen ändert Ergebnisse vergangener Tage.
  Das gilt auch still: Eine neue Schreibweise kann eine Eingabe, die bisher zu Antwort A ergänzt wurde, zu Antwort B umleiten.
* **Frage-ID = Hash des Fragetexts.** Den Text einer Frage zu ändern macht daraus eine neue Frage (Archiv, Statistik). Nur Antworten ändern.
* **Namen:** so, wie man sie tippt. Nicht nötig sind Varianten, die sich nur in Groß-/Kleinschreibung, Umlauten, Akzenten,
  Bindestrichen, Leerzeichen oder einem Artikel davor unterscheiden – das gleicht das Spiel selbst aus.
* **Kurze Schreibweisen** (zwei, drei Buchstaben) und bloße Vornamen ziehen Fehleingaben an. Lieber weglassen.
* **Das eigene Gedächtnis ist keine Quelle** – genau daran sind die Listen gescheitert. Alles aus den letzten zwei Jahren nachschlagen.
  Ein Suchtreffer-Ausschnitt ist auch keine: die Seite öffnen.
* **Verweigert eine Website den Abruf, eine andere Quelle nehmen** – keine Spiegelseiten, Proxys oder der Browser als Umweg.

## Erledigt, wenn

* die Blöcke „Community und Szene“ und „Technik rund ums Spiel“ mit Quellen abgeglichen sind (erledigt in Runde 2),
* die beiden offenen Blöcke gesichtet und die offenen Listen ergänzt sind,
* über die Bedenken zu bestehenden Einträgen entschieden ist,
* dieser Zettel den Stand festhält oder gelöscht ist.
