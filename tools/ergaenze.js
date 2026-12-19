#!/usr/bin/env node
/* =========================================================================
   KRILLIARDE – Recherche-Nachträge in die Antwortlisten eintragen

   node tools/ergaenze.js recherche/2026-12/*.json             Probelauf: zeigt nur, was passieren würde
   node tools/ergaenze.js --schreibe recherche/2026-12/*.json  trägt ein und prüft das Ergebnis
   Zusatz --leise: nur die Zusammenfassung, ohne die einzelnen Meldungen.

   Eingabe je Datei:
     { "fragen": [ { "text": "<Fragetext, genau wie im Spiel>",
                     "neu":    [ { "namen": ["Anzeigename", "Alias", …], "stufe": "rar", "quelle": "https://…" } ],
                     "aliase": [ { "zu": "<bestehende Antwort>", "namen": ["weitere Schreibweise", …] } ] } ] }
   Stufen: plankton | schwarm | rar | tief | krill. Alle anderen Felder (quellen, bedenken, notiz …) sind
   nur zum Nachlesen da und werden hier nicht ausgewertet.

   Was das Werkzeug zusichert (siehe README „Tagespläne bleiben stabil“):
   - Es wird nur ergänzt: neue Antworten ans Ende ihrer Stufe, neue Schreibweisen hinter die bestehende Antwort.
     Nichts wird gestrichen, umgestuft oder umsortiert, Fragetexte bleiben unberührt.
   - Was das Spiel schon genau so kennt, wird übersprungen. Mehr als 8 Krill je Frage gibt es nicht:
     was darüber hinausginge, landet in der Tiefsee.
   - Nach dem Schreiben wird neu geladen und geprüft: dieselben Fragen in derselben Reihenfolge, kein alter
     Eintrag verändert, jede neue Schreibweise trifft genau ihre Antwort. Stimmt etwas nicht, werden die
     Dateien zurückgesetzt. Danach bitte noch `node tools/pruefe-fragen.js` und `node tools/test.js`.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const { lade } = require("./lade.js");

const WURZEL = path.join(__dirname, "..");
const STUFEN = ["plankton", "schwarm", "rar", "tief", "krill"];
const STUFEN_NAME = { plankton: "Plankton", schwarm: "Schwarm", rar: "Rarität", tief: "Tiefsee", krill: "Krill" };
const MAX_KRILL = 8, MAX_ANZEIGE = 40, MAX_NAME = 60;

const args = process.argv.slice(2);
const schreibe = args.includes("--schreibe"), leise = args.includes("--leise");
const eingaben = args.filter(a => !a.startsWith("--"));
if (!eingaben.length) {
  console.log("Aufruf: node tools/ergaenze.js [--schreibe] [--leise] <datei.json> …");
  process.exit(2);
}

const basis = lade();
if (basis.fehler.length) { console.log("Fragen-Dateien laden nicht:", basis.fehler); process.exit(1); }
const K = basis.K;
K.init();
const norm = K._intern.norm;

/* ---------------- Namen prüfen ---------------- */
// Alles, was das Antwort-Format stören würde, fliegt raus (Trenner, Klammern, Backticks, Vorzeichen „!“/„*“)
function nameFehler(n) {
  if (typeof n !== "string") return "kein Text";
  const t = n.trim();
  if (!t) return "leer";
  if (/[;|`(){}\[\]<>\\\u0000-\u001f]/.test(t) || t.includes("${") || /^[!*]/.test(t)) return "verbotenes Zeichen";
  if (t.length > MAX_NAME) return `länger als ${MAX_NAME} Zeichen`;
  if (norm(t).length < 2) return "zu kurz (für das Spiel weniger als zwei Zeichen)";
  return null;
}

/* ---------------- Quelltext einer Frage ---------------- */
const quellen = new Map(); // Datei -> aktueller Text (mit allen bisherigen Nachträgen dieses Laufs)
const original = new Map();
function quelltext(datei) {
  if (!quellen.has(datei)) {
    const t = fs.readFileSync(path.join(WURZEL, datei), "utf8");
    quellen.set(datei, t); original.set(datei, t);
  }
  return quellen.get(datei);
}
// Stelle der Antwortliste (zwischen den Backticks) im Quelltext, oder ein Grund, warum es nicht geht
function findeListe(src, text) {
  const marke = "text: " + JSON.stringify(text);
  const i = src.indexOf(marke);
  if (i < 0) return { grund: "Frage steht nicht als handgeschriebene Frage in der Datei (Vorlage aus listen.js?)" };
  if (src.indexOf(marke, i + 1) >= 0) return { grund: "Fragetext steht mehrfach in der Datei" };
  const m = /^\s*,\s*a:\s*`/.exec(src.slice(i + marke.length, i + marke.length + 40));
  if (!m) return { grund: "nach dem Fragetext folgt keine Antwortliste (a: `…`)" };
  const von = i + marke.length + m[0].length, bis = src.indexOf("`", von);
  if (bis < 0) return { grund: "Antwortliste ist nicht abgeschlossen" };
  const liste = src.slice(von, bis);
  if (liste.includes("\\") || liste.includes("${")) return { grund: "Antwortliste enthält Sonderzeichen (\\ oder ${), bitte von Hand" };
  if (liste.split("||").length !== 5) return { grund: "Antwortliste hat keine fünf festen Stufen (||) – Nachträge würden alte Stufen verschieben" };
  return { von, bis, liste };
}
// Namen eines Listen-Stücks („ !Name|Alias “ -> ["Name", "Alias"])
const namenVon = stueck => stueck.trim().replace(/^!/, "").replace(/^\*/, "").split("|").map(x => x.trim()).filter(Boolean);

/* ---------------- Lauf ---------------- */
const zustand = new Map(); // Frage-ID -> { belegt: norm -> Anzeigename, krill, frage, datei }
const geplant = [];        // { frage, name, anzeige, stufe } – wird nach dem Schreiben nachgeprüft
const bericht = [];        // { text, neu: {stufe: n}, aliase, meldungen: [] }
let nUebersprungen = 0;

function zustandVon(frage, datei) {
  if (!zustand.has(frage.id)) {
    const belegt = new Map();
    for (const [k, e] of frage.index) belegt.set(k, e.anzeige);
    zustand.set(frage.id, { belegt, krill: frage.eintraege.filter(e => e.stufe === "krill").length, frage, datei });
  }
  return zustand.get(frage.id);
}

// Namen einer Meldung säubern: ungültige raus, für das Spiel gleiche nur einmal
function saubereNamen(namen, melde) {
  const gesehen = new Set(), r = [];
  (Array.isArray(namen) ? namen : []).forEach(n => {
    const f = nameFehler(n);
    if (f) { melde(`Schreibweise ${JSON.stringify(n)} ausgelassen: ${f}`); return; }
    const t = n.trim().replace(/\s+/g, " "), k = norm(t);
    if (gesehen.has(k)) return;
    gesehen.add(k); r.push(t);
  });
  return r;
}

function bearbeite(q, herkunft) {
  const b = { text: String(q && q.text), neu: {}, aliase: 0, meldungen: [] };
  bericht.push(b);
  const melde = t => { b.meldungen.push(t); nUebersprungen++; };
  const treffer = K.ALLE_FRAGEN.filter(f => f.text === q.text);
  if (treffer.length !== 1) return melde(treffer.length ? "Fragetext gibt es mehrfach" : "Frage nicht gefunden (Text muss genau stimmen)");
  const frage = treffer[0], datei = basis.dateiVon.get(frage.welt + ":" + frage.text);
  if (!datei) return melde("Datei der Frage unbekannt");
  let src = quelltext(datei);
  const ort = findeListe(src, frage.text);
  if (ort.grund) return melde(ort.grund);
  const Z = zustandVon(frage, datei);

  // Liste zerlegen: Gruppen (Stufen) -> Stücke (Antworten), Leerraum bleibt, wie er ist
  const gruppen = ort.liste.split("||").map(g => {
    const lw = /^\s*/.exec(g)[0], rest = g.slice(lw.length), tw = /\s*$/.exec(rest)[0];
    const koerper = rest.slice(0, rest.length - tw.length);
    return { lw, tw, stuecke: koerper ? koerper.split(";") : [] };
  });
  const stueckVon = anzeige => {
    const k = norm(anzeige);
    for (const g of gruppen) for (let i = 0; i < g.stuecke.length; i++) if (namenVon(g.stuecke[i]).some(n => norm(n) === k)) return { g, i };
    return null;
  };
  const haengeAn = (anzeige, namen) => {
    const ort = stueckVon(anzeige);
    if (!ort) { melde(`„${anzeige}“ steht nicht in der Liste (kommt die Antwort aus einer Vorlage?)`); return false; }
    ort.g.stuecke[ort.i] = ort.g.stuecke[ort.i].replace(/\s*$/, m => "|" + namen.join("|") + m);
    namen.forEach(n => { Z.belegt.set(norm(n), anzeige); geplant.push({ frage, name: n, anzeige, stufe: null }); });
    b.aliase += namen.length;
    return true;
  };
  // nur Schreibweisen, die das Spiel noch nicht kennt; meldet, was schon zu einer anderen Antwort gehört
  const freie = (namen, fuer) => namen.filter(n => {
    const bei = Z.belegt.get(norm(n));
    if (bei === undefined) return true;
    if (bei !== fuer) melde(`Schreibweise „${n}“ ausgelassen: gehört schon zu „${bei}“`);
    return false;
  });

  /* neue Antworten */
  (Array.isArray(q.neu) ? q.neu : []).forEach(x => {
    const roh = x && Array.isArray(x.namen) ? x.namen : [];
    if (!STUFEN.includes(x && x.stufe)) return melde(`${JSON.stringify(roh[0])} ausgelassen: unbekannte Stufe ${JSON.stringify(x && x.stufe)}`);
    if (nameFehler(roh[0])) return melde(`${JSON.stringify(roh[0])} ausgelassen: Anzeigename ${nameFehler(roh[0])}`);
    const namen = saubereNamen(roh, melde), anzeige = namen[0];
    const schonBei = Z.belegt.get(norm(anzeige));
    if (schonBei !== undefined) {
      // Antwort steht schon drin: höchstens ihre übrigen Schreibweisen nachtragen
      const rest = freie(namen.slice(1), schonBei);
      melde(`„${anzeige}“ steht schon drin (bei „${schonBei}“)` + (rest.length ? `, ${rest.length} Schreibweise(n) nachgetragen` : ""));
      if (rest.length) haengeAn(schonBei, rest);
      return;
    }
    if (anzeige.length > MAX_ANZEIGE) return melde(`„${anzeige}“ ausgelassen: Anzeigename länger als ${MAX_ANZEIGE} Zeichen`);
    let stufe = x.stufe;
    if (stufe === "krill" && Z.krill >= MAX_KRILL) { stufe = "tief"; b.meldungen.push(`„${anzeige}“: schon ${MAX_KRILL} Krill, deshalb Tiefsee`); }
    const alle = [anzeige].concat(freie(namen.slice(1), anzeige));
    const g = gruppen[STUFEN.indexOf(stufe)];
    g.stuecke.push((g.stuecke.length ? " " : "") + alle.join("|"));
    if (stufe === "krill") Z.krill++;
    alle.forEach(n => { Z.belegt.set(norm(n), anzeige); geplant.push({ frage, name: n, anzeige, stufe }); });
    b.neu[stufe] = (b.neu[stufe] || 0) + 1;
  });

  /* neue Schreibweisen für bestehende Antworten */
  (Array.isArray(q.aliase) ? q.aliase : []).forEach(x => {
    const zu = x && typeof x.zu === "string" ? x.zu : "";
    const anzeige = Z.belegt.get(norm(zu));
    if (anzeige === undefined) return melde(`Schreibweisen für „${zu}“ ausgelassen: Antwort nicht gefunden`);
    const namen = freie(saubereNamen(x.namen, melde), anzeige);
    if (namen.length) haengeAn(anzeige, namen);
  });

  // wieder zusammensetzen
  const neuListe = gruppen.map((g, gi) => g.stuecke.length ? g.lw + g.stuecke.join(";") + g.tw : (g.lw + g.tw)).join("||");
  if (neuListe !== ort.liste) {
    src = src.slice(0, ort.von) + neuListe + src.slice(ort.bis);
    quellen.set(datei, src);
  }
}

for (const datei of eingaben) {
  let d;
  try { d = JSON.parse(fs.readFileSync(datei, "utf8")); }
  catch (e) { console.log(`✗ ${datei}: ${e.message}`); process.exit(1); }
  (Array.isArray(d.fragen) ? d.fragen : []).forEach(q => bearbeite(q, datei));
}

/* ---------------- Bericht ---------------- */
let sumNeu = 0, sumAlias = 0;
bericht.forEach(b => {
  const n = STUFEN.reduce((s, st) => s + (b.neu[st] || 0), 0);
  sumNeu += n; sumAlias += b.aliase;
  const teile = STUFEN.filter(st => b.neu[st]).map(st => `${b.neu[st]} ${STUFEN_NAME[st]}`).join(", ");
  console.log(`${n || b.aliase ? "+" : "·"} ${b.text}\n    ${n} neue Antworten${teile ? " (" + teile + ")" : ""}, ${b.aliase} neue Schreibweisen`);
  if (!leise) b.meldungen.forEach(m => console.log("      – " + m));
});
const geaendert = [...quellen.keys()].filter(d => quellen.get(d) !== original.get(d));
console.log(`\n${sumNeu} neue Antworten, ${sumAlias} neue Schreibweisen in ${bericht.length} Fragen, ${geaendert.length} Dateien` +
  (nUebersprungen ? `, ${nUebersprungen} Meldungen ausgelassen oder schon vorhanden` : ""));

if (!schreibe) { console.log("Probelauf – nichts geschrieben. Mit --schreibe wird eingetragen."); process.exit(0); }
if (!geaendert.length) { console.log("Nichts zu tun."); process.exit(0); }

/* ---------------- Schreiben und nachprüfen ---------------- */
geaendert.forEach(d => fs.writeFileSync(path.join(WURZEL, d), quellen.get(d)));
const zurueck = () => geaendert.forEach(d => fs.writeFileSync(path.join(WURZEL, d), original.get(d)));

const probleme = [];
try {
  const nach = lade();
  nach.fehler.forEach(f => probleme.push(`${f.datei}: ${f.text}`));
  const N = nach.K;
  N.init();
  const alt = K.ALLE_FRAGEN, neu = N.ALLE_FRAGEN;
  if (alt.length !== neu.length) probleme.push(`Anzahl der Fragen hat sich geändert (${alt.length} -> ${neu.length})`);
  else alt.forEach((f, i) => {
    const g = neu[i];
    if (f.id !== g.id || f.text !== g.text) return probleme.push(`Frage ${i} ist eine andere geworden: „${f.text}“`);
    // jede alte Schreibweise führt zur selben Antwort in derselben Stufe
    for (const [k, e] of f.index) {
      const x = g.index.get(k);
      if (!x || x.anzeige !== e.anzeige || x.stufe !== e.stufe) { probleme.push(`„${f.text}“: „${e.anzeige}“ (${k}) hat sich verändert`); break; }
    }
    // alte Antworten stehen je Stufe unverändert vorn, Neues nur dahinter
    for (const st of Object.keys(N.STUFEN)) {
      const a = f.eintraege.filter(e => e.stufe === st).map(e => e.anzeige), b = g.eintraege.filter(e => e.stufe === st).map(e => e.anzeige);
      if (a.some((n, j) => b[j] !== n)) { probleme.push(`„${f.text}“: Reihenfolge in Stufe ${st} hat sich verändert`); break; }
    }
  });
  if (!probleme.length) {
    const nachId = new Map(neu.map(f => [f.id, f]));
    geplant.forEach(p => {
      const r = N.pruefe(nachId.get(p.frage.id), p.name);
      if (!r.ok || r.korrigiert || r.eintrag.anzeige !== p.anzeige || (p.stufe && r.eintrag.stufe !== p.stufe))
        probleme.push(`„${p.frage.text}“: „${p.name}“ trifft nicht genau „${p.anzeige}“${p.stufe ? " [" + STUFEN_NAME[p.stufe] + "]" : ""}` +
          (r.ok ? ` (sondern „${r.eintrag.anzeige}“ [${r.eintrag.stufe}])` : " (nicht erkannt)"));
    });
  }
} catch (e) { probleme.push("Nachprüfung abgebrochen: " + e.message); }

if (probleme.length) {
  zurueck();
  console.log(`\n✗ Nachprüfung fehlgeschlagen, Dateien zurückgesetzt:`);
  probleme.slice(0, 30).forEach(p => console.log("    " + p));
  process.exit(1);
}
console.log(`✓ Eingetragen und nachgeprüft (${geplant.length} Schreibweisen): ${geaendert.join(", ")}`);
console.log("Jetzt noch: node tools/pruefe-fragen.js && node tools/test.js");
