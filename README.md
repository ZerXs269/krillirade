# 🦐 Krilliarde

Das **inoffizielle deutsche Tiefsee-Ratespiel**: ein kleines Fan-Projekt, inspiriert von *Krillion*.

Jeden Tag gibt's 7 Fragen, und pro Frage hast du 25 Sekunden.
Je **seltener** deine Antwort ist, desto **tiefer** tauchst du.
Alle bekommen am selben Tag dieselben Fragen. Am Ende teilst du deinen Ergebnis-Link, und die Rangliste zeigt, wer am tiefsten war.

| Stufe | Tiefe |
|---|---|
| 🦠 Plankton | +100 m |
| 🤓 Besserwisser (die „ausgefallene“ Antwort, die eh jeder kennt) | +150 m |
| 🐟 Schwarmfisch | +300 m |
| 🐠 Rarität | +600 m |
| 🐙 Tiefseefund | +850 m |
| 🦐 Eins zu einer Krilliarde | +1.000 m |

Es läuft **ohne Server**: nur HTML, CSS und JavaScript, gehostet auf GitHub Pages.

👉 **Spielen:** https://zerxs269.github.io/krillirade/

---

## Mit Freunden spielen

Jeder spielt für sich auf der Webseite (Handy oder PC). Wer am Ende am tiefsten getaucht ist, gewinnt.
Die Rangliste läuft komplett über **Links**: Jeder Ergebnis-Link enthält alle Ergebnisse, die der Absender kennt.
Wer ihn öffnet, übernimmt sie in seinen Browser.

### Tagestauchgang (jeden Tag, für alle gleich)
1. Du spielst den Tagestauchgang und tippst auf **Ergebnis teilen**. Beim ersten Mal fragt das Spiel nach deinem Namen.
2. Den Link schickst du in die Gruppe.
3. Deine Freunde öffnen ihn und sehen „Lena war schon tauchen (4.200 m)“. Die Antworten bleiben versteckt, bis sie selbst gespielt haben.
4. Danach sehen sie die **Rangliste** inklusive Antwortvergleich und schicken ihren Link zurück.
   Jeder neue Link bringt alle Ergebnisse mit, so ist am Ende bei allen die komplette Rangliste da.

### ⚔️ Duell (eigene Runde mit 7 Zufallsfragen)
* Auf der Startseite auf **Duell mit Freunden** tippen. Du kannst sofort den **Einladungslink** verschicken oder erst selbst tauchen und vorlegen.
* Wer den Link öffnet, sieht „Lena fordert dich heraus!“ samt Lenas Tiefe, spielt dieselben 7 Fragen und bekommt danach die Rangliste.
* Auch eine Endlos-Runde kann man nachträglich mit **Freunde herausfordern** zum Duell machen.
* Unter **Deine Duelle** auf der Startseite findest du alle laufenden Duelle mit deinem aktuellen Platz.

> Einziger Haken ohne Server: Die Rangliste aktualisiert sich nur, wenn jemand seinen Link teilt.
> Ergebnisse werden pro Browser gespeichert. Wer auf dem Handy spielt, sieht am PC also nichts davon.

---

## GitHub Pages einrichten (einmalig)

Die Pages-Einstellung kann nur der Repo-Besitzer im Browser setzen:

1. Im Repo auf **Settings → Pages** gehen.
2. Bei *Build and deployment → Source* **Deploy from a branch** auswählen, dann Branch **`main`** und Ordner **`/ (root)`** einstellen und auf **Save** klicken.
3. Nach ein bis zwei Minuten läuft das Spiel unter **https://zerxs269.github.io/krillirade/**.
   Jeder Push auf `main` aktualisiert die Seite danach automatisch.

Lokal testen: `python3 -m http.server` im Ordner starten und `localhost:8000` öffnen.
Doppelklick auf `index.html` geht auch, die Links funktionieren dann aber nur auf deinem Rechner.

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
* Fortschritt, Name und Ranglisten werden nur im eigenen Browser gespeichert (localStorage). Neu laden während einer Frage zählt als „Luft alle“. 😉
* Duelle merken sich ihre Fragen über deren Text. Änderst du eine Frage, die in einem laufenden Duell steckt, lässt sich dieses Duell nicht mehr spielen.
* Kein Tracking, keine Cookies. Nur die Pixel-Schriften kommen von jsDelivr. Ohne Internet gibt's eben die Standardschrift.

Inoffiziell, nur zum Spaß und ohne Verbindung zu Krillion.
