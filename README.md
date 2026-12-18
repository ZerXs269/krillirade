# 🦐 Krilliarde

Das **inoffizielle deutsche Tiefsee-Ratespiel**: ein kleines Fan-Projekt, inspiriert von *Krillion*.

Jeden Tag gibt's 7 Fragen, und pro Frage hast du 25 Sekunden.
Je **seltener** deine Antwort ist, desto **tiefer** tauchst du.
Alle bekommen am selben Tag dieselben Fragen. Am Ende kopierst du dein Ergebnis in den Gruppenchat.

| Stufe | Tiefe |
|---|---|
| 🦠 Plankton | +100 m |
| 🤓 Besserwisser (die „ausgefallene“ Antwort, die eh jeder kennt) | +150 m |
| 🐟 Schwarmfisch | +300 m |
| 🐠 Rarität | +600 m |
| 🐙 Tiefseefund | +850 m |
| 🦐 Eins zu einer Krilliarde | +1.000 m |

Es läuft **ohne Server**: nur HTML, CSS und JavaScript. Darum passt es perfekt auf GitHub Pages.

---

## Auf GitHub Pages stellen

### Variante A: im Browser, ohne Git (ca. 3 Minuten)
1. Auf github.com oben rechts **+ → New repository** wählen.
   Als Name z. B. `krilliarde` eintragen und **Public** auswählen (beim kostenlosen Account muss das Repo öffentlich sein, damit Pages geht).
2. Im neuen, leeren Repo auf **„uploading an existing file“** klicken.
   Dann den **Inhalt** des Ordners reinziehen, also `index.html`, `style.css`, `.nojekyll`, `README.md` und den Ordner `js`.
   Nicht den äußeren Ordner selbst, denn `index.html` muss ganz oben liegen.
   Danach auf **Commit changes** klicken.
3. Unter **Settings → Pages** stellst du bei *Source* „Deploy from a branch“ ein, dazu Branch `main` und Ordner `/ (root)`. Dann **Save**.
4. Nach ungefähr einer Minute läuft das Spiel unter
   `https://DEIN-NAME.github.io/krilliarde/`.

### Variante B: Terminal
```bash
cd krilliarde
git init && git add . && git commit -m "Krilliarde 🦐"
git branch -M main

# mit GitHub CLI (gh):
gh repo create krilliarde --public --source=. --push
gh api -X POST repos/DEIN-NAME/krilliarde/pages -f "source[branch]=main" -f "source[path]=/"

# oder klassisch:
# git remote add origin https://github.com/DEIN-NAME/krilliarde.git && git push -u origin main
# dann Pages wie in Schritt 3 oben einschalten
```

Lokal testen geht auch: Doppelklick auf `index.html` reicht.
Alternativ `python3 -m http.server` im Ordner starten und `localhost:8000` öffnen.

---

## Eigene Fragen hinzufügen

Alles steht in **`js/fragen.js`**, unten in `K.EIGENE`. Eine neue Frage sieht so aus:

```js
{ kat: "Essen", text: "Nenne eine Brotsorte.", a: `
    Vollkornbrot; Toast; Baguette ||
    Roggenbrot; Ciabatta; Pumpernickel; Brezel ||
    Fladenbrot; Knäckebrot; Dinkelbrot; Bauernbrot ||
    Schwarzbrot; Zwiebelbrot; Kürbiskernbrot ||
    Vinschgauer; Schüttelbrot` },
```

* `;` trennt die Antworten.
* `||` trennt die Stufen, in dieser Reihenfolge: **Plankton || Schwarmfisch || Rarität || Tiefseefund || Krilliarde**.
* `|` steht für gleichwertige Schreibweisen, z. B. `Karotte|Möhre|Mohrrübe`.
* `!` vor einer Antwort macht sie zur Besserwisser-Antwort, z. B. `!Pluto`.
* Lässt du die `||` weg, kommt die Liste einfach von „sagt jeder“ bis „sagt keiner“. Die Stufen werden dann automatisch berechnet.

Groß-/Kleinschreibung, Umlaute (`ae`/`ä`), Bindestriche, Leerzeichen, Artikel („der Rhein“) und kleine Tippfehler werden automatisch toleriert.

Die großen Listen (Länder, Hauptstädte, Städte, Tiere, Elemente, Obst/Gemüse) liegen in **`js/listen.js`**. Sie sind nach Bekanntheit sortiert, und daraus entstehen über die Vorlagen in `fragen.js` automatisch Fragen wie „Land mit B“ oder „Stadt auf -heim“.

> ⚠️ Neue Fragen verändern den Tagesplan der **kommenden** Tage. Das ist egal, solange ihr nicht gerade mittendrin seid.

---

## Gut zu wissen

* **Seltenheit** heißt hier: so selten, wie die Liste es einschätzt. Was ihr wirklich eingebt, wird nicht gezählt, dafür bräuchte man einen Server.
  Kennt das Spiel eine richtige Antwort nicht, kostet das nur Zeit, und man kann einfach was anderes probieren.
* **Tagestauchgang #1 = 18.12.2026.** Danach gibt's jeden Tag einen neuen.
  Die rund 100 Fragen reichen für etwa 14 Tage ohne Wiederholung, danach wird neu gemischt.
* **Archiv:** Mit `…/krilliarde/?tag=3` spielt man einen verpassten Tag nach.
* Der Fortschritt wird nur im eigenen Browser gespeichert (localStorage). Neu laden während einer Frage zählt als „Luft alle“. 😉
* Kein Tracking, keine Cookies. Nur die Pixel-Schriften kommen von jsDelivr. Ohne Internet gibt's eben die Standardschrift.

Inoffiziell, nur zum Spaß und ohne Verbindung zu Krillion.
