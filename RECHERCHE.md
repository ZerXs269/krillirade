# Recherche nötig: Antwortlisten sind lückenhaft

**Stand:** 19.12.2026 · **Status:** offen · **Gedacht für:** eine lokale Sitzung mit Web-Zugriff

## Anlass

Bei „Nenne einen alternativen Minecraft-Client oder Launcher." (Krillmirade, `js/fragen-mine-v2-b.js`) wurde
**NoRisk Client** nicht erkannt. Das Spiel schlug stattdessen „Wurst Client" vor. Die Liste hatte 31 Antworten.

Der eine Eintrag ist nachgetragen (`NoRisk Client|NoRisk|NRC|No Risk Client`, vorläufig Stufe Schwarm).
Das Grundproblem ist damit nicht behoben.

## Ursache

Alle Antwortlisten sind **aus dem Gedächtnis des Modells** geschrieben. Die Prüfrunden danach haben nur gegengelesen,
ob Einträge *richtig* sind (falsche Antworten, falsche Stufen, Dubletten) – nicht, ob etwas *fehlt*.
Im Netz nachgeschlagen wurde nichts. Deshalb fehlt vor allem:

* alles aus der **deutschsprachigen Szene** (Clients, Server, YouTuber, Begriffe),
* **Neues** aus den letzten ein, zwei Jahren,
* **Nischen**, die Spieler kennen, die aber selten in Texten stehen.

Für ein Spiel, das seltene Antworten belohnt, ist genau das der Kern: Wer etwas Seltenes weiß, darf nicht „kenn ich nicht" lesen.

## Auftrag

Die Listen **mit Recherche** auf Vollständigkeit prüfen und ergänzen. Quellen nachschlagen, nicht raten.

### Reihenfolge

**1. Krillmirade, offene Listen (Technik und Community)** – hier ist die Lücke am größten, weil die Listen klein sind
und von der Szene leben. Antwortzahl in Klammern:

| Frage | Antworten |
|---|---|
| Nenne einen bekannten Shader (Shaderpack) für Minecraft. | 25 |
| Nenne einen alternativen Minecraft-Client oder Launcher. | 32 |
| Nenne ein Texturenpaket (Resource Pack) für Minecraft. | 32 |
| Nenne eine Plattform, auf der man Minecraft spielen kann. | 33 |
| Nenne ein Modpack oder einen Mod-Loader. | 45 |
| Nenne eine Server-Software oder ein Server-Plugin für Minecraft. | 64 |
| Nenne einen Begriff aus der Technik-Szene von Minecraft. | 66 |
| Nenne eine bekannte Minecraft-Mod. | 104 |
| Nenne einen Kandidaten einer offiziellen Minecraft-Abstimmung. | 22 |
| Nenne eine Person, die an Minecraft mitgewirkt hat. | 27 |
| Nenne ein Minecraft-Meme, eine Legende der Community oder einen Community-Song. | 27 |
| Nenne einen bekannten Minecraft-Server oder ein Servernetzwerk. | 36 |
| Nenne einen Begriff aus dem Minecraft-Speedrunning. | 54 |
| Nenne einen bekannten Minecraft-YouTuber oder -Streamer. | 67 |
| Nenne ein Server-Minigame. | 72 |
| Nenne einen Begriff aus der Minecraft-Community-Sprache. | 79 |

**2. Krillmirade, Spielinhalt** (Mobs, Blöcke, Items, Welt) – gegen das Minecraft-Wiki abgleichen, deutsche *und* englische
Namen, aktueller Spielstand. 31 der 97 Fragen haben unter 30 Antworten; manche Listen sind von Natur aus kurz (Erze, Holzarten),
andere nur unvollständig.

**3. Krilliarde, offene Listen** – alles, was von Popkultur, Marken, Games, Musik, Personen lebt.
Geschlossene Listen (Bundesländer, Länder mit „L") sind unkritisch. Übersicht aller Fragen: `node tools/pruefe-fragen.js --liste`.

### Kandidaten für die Launcher-Frage (ungeprüft!)

Aus dem Gedächtnis, also genau die Sorte Quelle, die hier versagt hat – **erst belegen, dann eintragen**:
Salwyrr Client, Silent Client, Soar Client, Pixel Client, Cosmic Client, PvPLounge, Tecknix, Legacy Launcher,
Helios Launcher, Blazingpack. Zu klären: Zählen OptiFine, Forge, Fabric hier (eher nein: Mod bzw. Mod-Loader, eigene Frage)?

## Vorgehen je Frage

1. Frage ansehen: `node tools/pruefe-fragen.js --zeige "Client oder Launcher"`
2. Recherchieren: Wikis, Übersichtslisten, Download-/Modplattformen, Foren, deutschsprachige Quellen. Was würde ein deutscher Spieler tippen?
3. Fehlendes eintragen, mit Aliasen (deutscher und englischer Name, Abkürzung, Schreibweisen mit und ohne Leerzeichen).
4. Stufe nach Bekanntheit **bei deutschsprachigen Spielern** wählen, nicht nach weltweiter Bekanntheit.
5. Prüfen: `node tools/pruefe-fragen.js <datei>` (0 FEHLER), `node tools/pruefe-fragen.js --teste "<Fragetext>" "<Eingabe>"`, `node tools/test.js` (30 Tests).

### Format

```js
{ kat: "Technik", text: "Nenne …", a: `
    Plankton-Antworten ||
    Schwarm ||
    Rarität ||
    Tiefsee ||
    Krill` },
```

Fünf Stufen, getrennt durch `||`. Antworten mit `;`, Aliase mit `|`. Vorangestelltes `!` = Besserwisser, `*` = erzwingt Krill.

### Stolpersteine

* **Nichts streichen oder umstufen, was schon gespielt wurde.** Ergänzen ist gefahrlos, Umstufen ändert Ergebnisse vergangener Tage.
* **Autokorrektur:** Ein neuer Eintrag kann Tippfehler anderer Antworten an sich ziehen (und umgekehrt). Nach dem Eintragen ähnliche Namen mit `--teste` gegenprüfen.
* **Frage-ID = Hash des Fragetexts.** Den Text einer Frage zu ändern macht daraus eine neue Frage (Archiv, Statistik). Nur Antworten ändern.
* Dateien der Krillmirade-Fragen: `js/fragen-mine.js` (49), `js/fragen-mine-v2-a.js` (24), `js/fragen-mine-v2-b.js` (24).

## Erledigt, wenn

* jede Frage aus Abschnitt 1 mit Quellen abgeglichen ist,
* die Lücken aus Abschnitt 2 und 3 gesichtet und die offenen Listen ergänzt sind,
* dieser Zettel den Stand festhält (welche Fragen geprüft, welche Quellen) oder gelöscht ist.
