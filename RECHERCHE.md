# Recherche: Antwortlisten gegen Quellen prüfen

**Stand:** 19.12.2026 · **Status:** erste Runde eingepflegt (42 Fragen), der größere Teil steht noch aus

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

## Offen: Bedenken zu bestehenden Einträgen

Die Recherche hat Einträge gefunden, die falsch oder schief wirken. Sie stehen noch drin, weil Streichen und Umstufen
vergangene Spieltage verändert und deshalb eine eigene Entscheidung ist. Alle 56 Hinweise stehen im Feld `bedenken` der Dateien.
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

Dazu Eingaben, die per Autokorrektur zählen, obwohl sie falsch sind, und die sich nicht durch Ergänzen beheben lassen:
„Avengers: Secret Wars“ und „Frozen 3“ (noch nicht erschienen), „Indiana Jones 5“ bei Spielberg (Regie: James Mangold),
„Tintenfisch“ beim Angeln (wird zu Tropenfisch), „Netherrack“ in der Netherfestung (wird zu Netherziegel),
„Kuchen“ beim Füttern (wird zu Knochen), „Lohenrute“ beim Brauen (wird zu Böenrute).
Dafür bräuchte das Spiel eine Sperrliste je Frage („das ist bewusst keine Antwort“) – die gibt es noch nicht.

## Offen: noch nicht recherchiert

Die Reihenfolge nach Dringlichkeit. Zahlen in Klammern: Antworten heute.

**1. Krillmirade, Community und Szene** – hier ist die Lücke am größten, und die erste Runde hat diesen Block nicht geschafft:

| Frage | Antworten |
|---|---|
| Nenne einen bekannten Minecraft-Server oder ein Servernetzwerk. | 36 |
| Nenne einen bekannten Minecraft-YouTuber oder -Streamer. | 67 |
| Nenne ein Server-Minigame. | 72 |
| Nenne einen Begriff aus der Minecraft-Community-Sprache. | 79 |
| Nenne ein Minecraft-Meme, eine Legende der Community oder einen Community-Song. | 27 |
| Nenne eine Person, die an Minecraft mitgewirkt hat. | 27 |
| Nenne einen Begriff aus dem Minecraft-Speedrunning. | 54 |

**2. Krillmirade, Technik rund ums Spiel:**

| Frage | Antworten |
|---|---|
| Nenne einen bekannten Shader (Shaderpack) für Minecraft. | 25 |
| Nenne ein Texturenpaket (Resource Pack) für Minecraft. | 32 |
| Nenne eine Plattform, auf der man Minecraft spielen kann. | 33 |
| Nenne eine Server-Software oder ein Server-Plugin für Minecraft. | 64 |
| Nenne einen Begriff aus der Technik-Szene von Minecraft. | 66 |
| Nenne eine bekannte Minecraft-Mod. | 104 |

**3. Krillmirade, Spielinhalt:** Mobs, Biome, Strukturen, Verzauberungen, Tränke, Fortschritte und die übrigen Item-Fragen
gegen das Wiki abgleichen (deutsche und englische Namen, Spielstand 26.4).

**4. Krilliarde, offene Listen:** alles, was von Popkultur, Marken, Games, Musik und Personen lebt. Noch nicht angefasst sind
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
6. Prüfen: `node tools/pruefe-fragen.js` (0 FEHLER) und `node tools/test.js` (43 Tests).
7. Gegenproben: ähnlich klingende alte Antworten mit `--teste` ausprobieren, vor allem dort, wo alle Antworten gleich enden
   („…farm“, „… Client“, „… 2“).

### Stolpersteine

* **Nichts streichen oder umstufen, was schon gespielt wurde.** Ergänzen ist gefahrlos, Umstufen ändert Ergebnisse vergangener Tage.
  Das gilt auch still: Eine neue Schreibweise kann eine Eingabe, die bisher zu Antwort A ergänzt wurde, zu Antwort B umleiten.
* **Frage-ID = Hash des Fragetexts.** Den Text einer Frage zu ändern macht daraus eine neue Frage (Archiv, Statistik). Nur Antworten ändern.
* **Namen:** so, wie man sie tippt. Nicht nötig sind Varianten, die sich nur in Groß-/Kleinschreibung, Umlauten, Akzenten,
  Bindestrichen, Leerzeichen oder einem Artikel davor unterscheiden – das gleicht das Spiel selbst aus.
* **Kurze Schreibweisen** (zwei, drei Buchstaben) und bloße Vornamen ziehen Fehleingaben an. Lieber weglassen.
* **Das eigene Gedächtnis ist keine Quelle** – genau daran sind die Listen gescheitert. Alles aus den letzten zwei Jahren nachschlagen.

## Erledigt, wenn

* die Blöcke 1 und 2 oben mit Quellen abgeglichen sind,
* die Blöcke 3 und 4 gesichtet und die offenen Listen ergänzt sind,
* über die Bedenken zu bestehenden Einträgen entschieden ist,
* dieser Zettel den Stand festhält oder gelöscht ist.
