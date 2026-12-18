#!/usr/bin/env node
/* =========================================================================
   KRILLIARDE – Fragen-Prüfer

   node tools/pruefe-fragen.js                     alle Fragen prüfen
   node tools/pruefe-fragen.js js/fragen-v3-geo.js nur diese Datei(en) anzeigen
   node tools/pruefe-fragen.js --zeige "Käsesorte" Frage(n) mit diesem Text ausgeben
   node tools/pruefe-fragen.js --teste "Käsesorte" "Guda"   was macht die Autokorrektur daraus?
   node tools/pruefe-fragen.js --liste             alle Fragen als Liste (Welt | Kategorie | Text)

   FEHLER  = muss behoben werden (Antwort unerreichbar, Stufe leer, Dublette …)
   Hinweis = bitte ansehen, kann aber Absicht sein
   Alte Fragen (Krilliarde v1/v2, Krillmirade v1) werden nur auf harte Fehler geprüft.
   Ende mit Code 1, wenn es FEHLER gibt.
   ========================================================================= */
"use strict";
const { lade } = require("./lade.js");

const args = process.argv.slice(2);
const flag = name => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 1).length > 0 : false; };
const wert = (name, n) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, n + 1).slice(1) : null; };
const zeige = wert("--zeige", 1);
const teste = wert("--teste", 2);
const liste = flag("--liste");
const nurDateien = args.filter(a => !a.startsWith("--")).map(a => a.replace(/^\.\//, ""));

const { K, fehler: ladeFehler, dateiVon, dateien } = lade();
const alle = K.init();
const { norm, locker } = K._intern;
const STUFEN = ["plankton", "schwarm", "rar", "tief", "krill"];
const STUFEN_NAME = { plankton: "Plankton", besser: "Besserwisser", schwarm: "Schwarm", rar: "Rarität", tief: "Tiefsee", krill: "Krill" };
const dateiFuer = f => dateiVon.get(f.welt + ":" + f.text) || "?";
const istNeu = f => (f.welt === "meer" ? f.v >= 3 : f.v >= 2);

/* ---------- kleine Abfragen ---------- */
if (liste) {
  alle.forEach(f => console.log(`${f.welt === "mine" ? "Minecraft" : "Krilliarde"} | ${f.kat} | ${f.text}`));
  process.exit(0);
}
if (zeige || teste) {
  const teil = norm((zeige || teste)[0]);
  const treffer = alle.filter(f => norm(f.text).includes(teil));
  if (!treffer.length) { console.log("Keine Frage gefunden, die „" + (zeige || teste)[0] + "“ enthält."); process.exit(1); }
  treffer.forEach(f => {
    console.log(`\n[${f.welt}] ${f.kat} · ${f.text}   (${dateiFuer(f)}, ${f.eintraege.length} Antworten)`);
    if (teste) {
      const r = K.pruefe(f, teste[1]);
      console.log(r.ok
        ? `  „${teste[1]}“ → ${r.eintrag.anzeige}  [${STUFEN_NAME[r.eintrag.stufe]}]${r.art ? "  (Autokorrektur: " + r.art + ")" : "  (exakt)"}`
        : `  „${teste[1]}“ → nicht erkannt (${r.grund}${r.vorschlag ? ", Vorschlag: " + r.vorschlag.anzeige : ""})`);
    } else {
      ["plankton", "besser", "schwarm", "rar", "tief", "krill"].forEach(s => {
        const e = f.eintraege.filter(x => x.stufe === s);
        if (e.length) console.log(`  ${STUFEN_NAME[s].padEnd(12)} (${String(e.length).padStart(3)}): ${e.map(x => x.names.join("|")).join("; ")}`);
      });
    }
  });
  process.exit(0);
}

/* ---------- Prüfung ---------- */
const meldungen = []; // { datei, frage, art: "F"|"H", text }
const F = (f, text) => meldungen.push({ datei: dateiFuer(f), frage: f.text, art: "F", text });
const H = (f, text) => meldungen.push({ datei: dateiFuer(f), frage: f.text, art: "H", text });
ladeFehler.forEach(x => meldungen.push({ datei: x.datei, frage: "", art: "F", text: x.text }));

// Roh-Fragen (für die Zahl der „||“-Gruppen)
const roh = new Map();
(K.EIGENE || []).forEach(q => roh.set("meer:" + q.text, q));
(K.MINE_FRAGEN || []).forEach(q => roh.set("mine:" + q.text, q));

const ids = new Map(), texte = new Map();
alle.forEach(f => {
  const neu = istNeu(f);

  // --- Dubletten über alle Fragen ---
  if (ids.has(f.id)) F(f, `gleiche Fragen-ID wie „${ids.get(f.id).text}“ (${dateiFuer(ids.get(f.id))}) – Text ändern`);
  else ids.set(f.id, f);
  const tk = f.welt + ":" + norm(f.text);
  if (texte.has(tk) && texte.get(tk) !== f) F(f, `Frage gibt es schon (${dateiFuer(texte.get(tk))})`);
  else texte.set(tk, f);

  if (!f.kat || !f.text) F(f, "kat oder text fehlt");

  // --- Antworten ---
  const gesehen = new Map(), lockerGesehen = new Map();
  f.eintraege.forEach(e => {
    const eigene = new Set();
    e.names.forEach(n => {
      const k = norm(n);
      if (!k) { F(f, `Antwort „${n}“ besteht nur aus Sonderzeichen`); return; }
      if (/^[!*]/.test(n)) F(f, `Antwort „${n}“ beginnt mit ! oder * (Reihenfolge der Markierungen: erst !, dann *)`);
      if (gesehen.has(k) && gesehen.get(k) !== e) {
        const a = gesehen.get(k);
        F(f, `„${n}“ [${STUFEN_NAME[e.stufe]}] ist doppelt: steht schon bei „${a.names.join("|")}“ [${STUFEN_NAME[a.stufe]}]`);
      } else if (eigene.has(k)) {
        if (neu) H(f, `überflüssige Schreibweise „${n}“ bei „${e.anzeige}“ (ist für das Spiel dasselbe Wort)`);
      }
      eigene.add(k);
      if (!gesehen.has(k)) gesehen.set(k, e);
      const l = locker(k);
      if (l && lockerGesehen.has(l) && lockerGesehen.get(l).e !== e && neu) {
        const a = lockerGesehen.get(l);
        H(f, `„${n}“ klingt fürs Spiel wie „${a.n}“ (Lautschrift gleich) – bei Tippfehlern gewinnt „${a.e.anzeige}“`);
      }
      if (l && !lockerGesehen.has(l)) lockerGesehen.set(l, { e, n });
      if (f.buchstabe && !k.startsWith(norm(f.buchstabe))) F(f, `„${n}“ beginnt nicht mit „${f.buchstabe}“ und kann nie eingegeben werden`);
      if (neu && /[()[\]]/.test(n)) H(f, `Klammern in „${n}“ – müsste man genau so eintippen. Besser als eigene Schreibweise mit | notieren.`);
      // wird die Antwort auch wirklich als sie selbst erkannt?
      const r = K.pruefe(f, n);
      if (!r.ok) F(f, `„${n}“ wird vom Spiel nicht erkannt (${r.grund})`);
      else if (r.eintrag !== e && !(gesehen.get(k) !== e)) F(f, `„${n}“ landet bei „${r.eintrag.anzeige}“ statt bei „${e.anzeige}“`);
    });
    if (neu && e.anzeige.length > 40) H(f, `„${e.anzeige}“ ist länger als 40 Zeichen (wird in Ergebnis-Links abgeschnitten)`);
  });

  // --- Stufen ---
  const anzahl = {}; f.eintraege.forEach(e => { anzahl[e.stufe] = (anzahl[e.stufe] || 0) + 1; });
  const q = roh.get(f.welt + ":" + f.text);
  if (q && typeof q.a === "string") {
    const gruppen = q.a.split("||").length;
    if (gruppen !== 1 && gruppen !== 5) F(f, `${gruppen} Stufen-Gruppen statt 5 („||“ trennt Plankton || Schwarm || Rarität || Tiefsee || Krill)`);
  }
  STUFEN.forEach(s => { if (!anzahl[s]) (neu ? F : H)(f, `Stufe ${STUFEN_NAME[s]} ist leer`); });
  const n = f.eintraege.length;
  if (n < 12) (neu ? F : H)(f, `nur ${n} Antworten (mindestens 12)`);
  else if (neu && n < 25) H(f, `nur ${n} Antworten – in Ordnung, wenn die Menge wirklich abgeschlossen ist`);
  if (neu) {
    if ((anzahl.plankton || 0) > 8) H(f, `${anzahl.plankton} Plankton-Antworten – Plankton sind nur die 3 bis 6 Antworten, die fast jeder zuerst sagt`);
    if ((anzahl.krill || 0) > 8) H(f, `${anzahl.krill} Krill-Antworten – Krill sind nur die 2 bis 6 allerseltensten`);
    if ((anzahl.besser || 0) > 2) H(f, `${anzahl.besser} Besserwisser-Antworten – höchstens 1 bis 2 pro Frage`);
    if (!/^Nenne /.test(f.text)) H(f, "Fragetext beginnt nicht mit „Nenne …“");
    if (!/[.!?)]$/.test(f.text)) H(f, "Fragetext endet ohne Satzzeichen");
    if (/"/.test(f.text)) H(f, "gerade Anführungszeichen im Fragetext – bitte „so“ schreiben");
  }
});

/* ---------- Tagespläne durchspielen ---------- */
for (const w of ["meer", "mine"]) {
  for (let tag = 1; tag <= 800; tag++) {
    let fragen;
    try { fragen = K.tagesFragen(tag, w); } catch (e) { meldungen.push({ datei: "Tagesplan", frage: "", art: "F", text: `${w} Tag ${tag}: ${e.message}` }); break; }
    if (fragen.length !== K.FRAGEN_PRO_TAG || new Set(fragen.map(f => f.id)).size !== fragen.length) {
      meldungen.push({ datei: "Tagesplan", frage: "", art: "F", text: `${w} Tag ${tag}: ${fragen.length} Fragen oder doppelte Frage` });
      break;
    }
  }
}

/* ---------- Ausgabe ---------- */
const sichtbar = meldungen.filter(m => !nurDateien.length || nurDateien.includes(m.datei) || m.datei === "Tagesplan");
const proDatei = new Map();
sichtbar.forEach(m => { if (!proDatei.has(m.datei)) proDatei.set(m.datei, []); proDatei.get(m.datei).push(m); });
for (const [datei, ms] of proDatei) {
  console.log(`\n=== ${datei} ===`);
  let letzte = null;
  ms.sort((a, b) => (a.frage === b.frage ? a.art.localeCompare(b.art) : 0)).forEach(m => {
    if (m.frage !== letzte) { if (m.frage) console.log(`\n  ${m.frage}`); letzte = m.frage; }
    console.log(`    ${m.art === "F" ? "FEHLER " : "Hinweis"}  ${m.text}`);
  });
}

console.log("\n--- Übersicht ---");
const zeigeDateien = nurDateien.length ? nurDateien : dateien.filter(d => /fragen/.test(d));
zeigeDateien.forEach(d => {
  const fs_ = alle.filter(f => dateiFuer(f) === d);
  if (!fs_.length) { console.log(`${d}: keine Fragen`); return; }
  const antworten = fs_.reduce((s, f) => s + f.eintraege.length, 0);
  const kats = {}; fs_.forEach(f => { kats[f.kat] = (kats[f.kat] || 0) + 1; });
  console.log(`${d}: ${fs_.length} Fragen, ${antworten} Antworten (Ø ${Math.round(antworten / fs_.length)}), ` +
    Object.keys(kats).map(k => `${k} ${kats[k]}`).join(", "));
});
if (!nurDateien.length) {
  for (const w of ["meer", "mine"]) {
    const v = K.aktuelleVersion(w), pool = K.pool(w, v);
    console.log(`${K.welt(w).name}: ${pool.length} Fragen im Spiel (Version ${v}), ${pool.reduce((s, f) => s + f.eintraege.length, 0)} Antworten, ` +
      `${K.kategorien(w).length} Kategorien`);
  }
}
const nF = sichtbar.filter(m => m.art === "F").length, nH = sichtbar.length - nF;
console.log(`\n${nF} FEHLER, ${nH} Hinweise${nurDateien.length ? " (nur " + nurDateien.join(", ") + ")" : ""}`);
process.exit(nF ? 1 : 0);
