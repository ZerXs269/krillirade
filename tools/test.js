#!/usr/bin/env node
/* =========================================================================
   KRILLIARDE – Tests für die Spiellogik (ohne Browser)
   node tools/test.js
   ========================================================================= */
"use strict";
const { lade } = require("./lade.js");
const { K, fehler, speicher } = lade();

let ok = 0, kaputt = 0;
function test(name, fn) {
  try { fn(); ok++; }
  catch (e) { kaputt++; console.log("✗ " + name + "\n    " + e.message); }
}
function gleich(a, b, was) {
  const x = JSON.stringify(a), y = JSON.stringify(b);
  if (x !== y) throw new Error((was ? was + ": " : "") + "erwartet " + y + ", bekommen " + x);
}
function wahr(x, was) { if (!x) throw new Error(was || "Bedingung nicht erfüllt"); }

K.init();
const frage = teil => {
  const f = K.ALLE_FRAGEN.find(x => x.text.includes(teil));
  if (!f) throw new Error("Frage nicht gefunden: " + teil);
  return f;
};
const antwort = (teil, eingabe) => { const r = K.pruefe(frage(teil), eingabe); return r.ok ? r.eintrag.anzeige : "✗" + r.grund; };

test("alle Fragen-Dateien laden", () => gleich(fehler, []));

/* ---------- Tagespläne: schon gespielte Tage dürfen sich NIE ändern ---------- */
const FEST = {
  meer1: ["1wloxkf", "10tmsb1", "1a2a7rr", "dkawzo", "1jcfhwg", "bvabcb", "1tqztl7"],
  meer2: ["1m9lf5a", "1n7diev", "1r1hywv", "z11wax", "22ex12", "92pc7a", "10ahdfc"],
  mine1: ["1ixqcmb", "dw0qmy", "10pzixg", "1s0am0c", "b41v9l", "1nr7b0l", "19w0984"],
  mine2: ["1nfu589", "e8vg7i", "1lxzdlq", "1riqjo0", "17ngwsu", "ux74kg", "114bbgm"],
  meer3: ["1f6rj3h", "ywkaw7", "1ntazh6", "mrhtg1", "1gp035w", "4nm14w", "1c0u1xc"],
  mine3: ["nwztm8", "1rxxvoc", "1h52wc8", "z2b10f", "1l7lgok", "bpq940", "1jp7uoe"],
  // ab Tag 4 (21.12.2026): Krilliarde-Version 3 und Krillmirade-Version 2
  meer4: ["vri3n7", "15m1ace", "1juh4cl", "7s69cy", "grffxc", "19e0uc8", "k4q9dv"],
  meer5: ["1gfd6j", "jswllz", "ljz11a", "tzzp8k", "1igxkho", "l0etz5", "1mo3uxw"],
  mine4: ["1mwvuf7", "sqn4p1", "l830y1", "pa88na", "1jt01gq", "nsezpu", "crs141"],
  mine5: ["1bqyda7", "180iy3", "ip8sxj", "s908z9", "10j3wgf", "1layyg6", "11zd4zw"]
};
for (const w of ["meer", "mine"]) for (const tag of [1, 2, 3, 4, 5]) {
  test(`Tagesplan ${w} #${tag} ist unverändert`, () => gleich(K.tagesFragen(tag, w).map(f => f.id), FEST[w + tag]));
}
test("neuer Plan bringt die Fragen der letzten Tage nicht gleich wieder", () => {
  for (const w of ["meer", "mine"]) K.welt(w).plaene.filter(p => p.schone).forEach(p => {
    const alt = new Set();
    for (let t = Math.max(1, p.ab - p.schone); t < p.ab; t++) K.tagesFragen(t, w).forEach(f => alt.add(f.id));
    for (let t = p.ab; t < p.ab + 7; t++) K.tagesFragen(t, w).forEach(f => wahr(!alt.has(f.id), `${w} #${t}: „${f.text}“ war gerade erst dran`));
  });
});
test("Tagespläne sind reproduzierbar und haben 7 verschiedene Fragen", () => {
  for (const w of ["meer", "mine"]) for (let tag = 1; tag <= 400; tag++) {
    const a = K.tagesFragen(tag, w).map(f => f.id), b = K.tagesFragen(tag, w).map(f => f.id);
    gleich(a, b, w + " #" + tag);
    wahr(new Set(a).size === 7, `${w} #${tag}: ${a.length} Fragen / Dublette`);
  }
});
test("innerhalb eines Zyklus kommt keine Frage zweimal", () => {
  for (const w of ["meer", "mine"]) {
    const p = K.welt(w).plaene[K.welt(w).plaene.length - 1];
    const tage = Math.floor(K.pool(w, p.v).length / 7), gesehen = new Set();
    for (let d = 0; d < tage; d++) K.tagesFragen(p.ab + d, w).forEach(f => { wahr(!gesehen.has(f.id), w + ": doppelt " + f.text); gesehen.add(f.id); });
  }
});
test("neue Fragen kommen erst mit ihrem Plan in den Tagesgang", () => {
  for (const w of ["meer", "mine"]) K.welt(w).plaene.forEach(p => {
    for (const tag of [p.ab, p.ab + 1]) K.tagesFragen(tag, w).forEach(f => {
      const gilt = K.planFuer(tag, w);
      wahr(f.v <= gilt.v, `${w} #${tag}: Frage aus Version ${f.v} in Plan ${gilt.v}`);
    });
  });
});
test("Datum und Tagesnummer", () => {
  gleich(K.heuteNummer(new Date(2026, 11, 18)), 1);
  gleich(K.heuteNummer(new Date(2026, 11, 20, 23, 59)), 3);
  gleich(K.heuteNummer(new Date(2027, 0, 1)), 15);
  gleich(K.datumVon(1), "18.12.2026");
});

/* ---------- Autokorrektur ---------- */
test("exakt, Groß/Klein, Umlaute, Artikel", () => {
  gleich(antwort("Nudelsorte", "spaghetti"), "Spaghetti");
  gleich(antwort("deutsches Bundesland", "THUERINGEN"), "Thüringen");
  gleich(antwort("Fluss in Deutschland", "der Rhein"), "Rhein");
  gleich(antwort("deutsches Bundesland", "baden württemberg"), "Baden-Württemberg");
});
test("Lautschrift und Tippfehler", () => {
  gleich(antwort("Sternbild", "Kasiopeia"), "Kassiopeia");
  gleich(antwort("deutsches Bundesland", "Brandenbrug"), "Brandenburg");
  gleich(antwort("Nudelsorte", "Spagetti"), "Spaghetti");
});
test("Mehrzahl, Anfang reicht, ganzer Satz", () => {
  gleich(antwort("Werkzeug oder eine Waffe", "Spitzhacken"), "Spitzhacke");
  gleich(antwort("deutsches Bundesland", "Mecklenburg"), "Mecklenburg-Vorpommern");
  gleich(antwort("„-zeug“ endet", "Feuerzeug von Oma"), "Feuerzeug");
});
test("Unsinn wird abgelehnt, knapp daneben gibt einen Vorschlag", () => {
  gleich(antwort("Nudelsorte", "xyzzy"), "✗unbekannt");
  gleich(antwort("Nudelsorte", ""), "✗leer");
  gleich(antwort("Nudelsorte", "   "), "✗leer");
  const r = K.pruefe(frage("deutsches Bundesland"), "Hesxxn");
  wahr(!r.ok && r.grund === "fast" && r.vorschlag.anzeige === "Hessen", "erwartet: Vorschlag Hessen");
});
test("kurze Wörter werden nicht still verbogen, mehrdeutige Anfänge nicht ergänzt", () => {
  // Nemo ist nicht Nero: bei 4 Buchstaben gibt es nur die Rückfrage, keine stillen Punkte
  const r = K.pruefe(frage("Bösewicht aus einem Disney"), "Nemo");
  wahr(!r.ok && r.grund === "fast" && r.vorschlag, "Nemo darf nicht als Nero durchgehen");
  gleich(antwort("Nenne eine Insel.", "Sült"), "✗fast");
  // „Golden“ kann Golden Retriever oder Goldendoodle sein – zählt nur, weil es als Kurzform eingetragen ist
  gleich(antwort("Nenne eine Hunderasse.", "Golden"), "Golden Retriever");
  gleich(antwort("Nenne eine Hunderasse.", "Tibet"), "✗unbekannt");
  gleich(antwort("deutsches Bundesland", "Mecklenburg"), "Mecklenburg-Vorpommern");
});
test("Buchstaben-Fragen lehnen falsche Anfangsbuchstaben ab", () => {
  gleich(antwort("Land, das mit „B“ beginnt", "Deutschland"), "✗buchstabe");
  gleich(antwort("Land, das mit „B“ beginnt", "Belgien"), "Belgien");
});
test("jede Antwort jeder Frage wird als sie selbst erkannt", () => {
  K.ALLE_FRAGEN.forEach(f => f.eintraege.forEach(e => {
    const r = K.pruefe(f, e.anzeige);
    wahr(r.ok && r.eintrag === e, `„${e.anzeige}“ in „${f.text}“`);
  }));
});

/* ---------- Themenrunden ---------- */
test("Themenrunde nimmt nur die gewählten Kategorien", () => {
  for (let i = 0; i < 20; i++) {
    const fragen = K.zufallsFragen("meer", { kats: ["Games", "Anime"] });
    gleich(fragen.length, 7);
    wahr(fragen.every(f => f.kat === "Games" || f.kat === "Anime"), "fremde Kategorie dabei");
    wahr(new Set(fragen.map(f => f.id)).size === 7, "Dublette");
  }
});
test("Themenrunde mit zu kleiner Kategorie wird aufgefüllt", () => {
  const klein = K.kategorien("meer").slice(-1)[0];
  const fragen = K.zufallsFragen("meer", { kats: [klein.kat] });
  gleich(fragen.length, 7);
  wahr(fragen.filter(f => f.kat === klein.kat).length === Math.min(7, klein.n), "die kleine Kategorie soll komplett drin sein");
  wahr(new Set(fragen.map(f => f.id)).size === 7, "Dublette");
});
test("Zufallsrunde ohne Themen", () => {
  for (const w of ["meer", "mine"]) {
    const fragen = K.zufallsFragen(w);
    gleich(fragen.length, 7);
    wahr(fragen.every(f => f.welt === w), "falsche Welt");
  }
});

/* ---------- Ereignisse ---------- */
test("Ereignisse: ein kaputtes Modul hält die anderen nicht auf", () => {
  const alt = console.error; console.error = () => {};
  let n = 0;
  K.an("probe", () => { throw new Error("absichtlich"); });
  K.an("probe", d => { n += d.x; });
  K.melde("probe", { x: 2 });
  K.melde("gibtsNicht");
  console.error = alt;
  gleich(n, 2);
});

/* ---------- Links & Ranglisten ---------- */
test("Ergebnis-Link: hin und zurück", () => {
  K.setzeName("Lena");
  const fragen = K.zufallsFragen("mine");
  const g = K.neuesDuell(fragen, { antworten: fragen.map((f, i) => ({ eingabe: "x", anzeige: f.eintraege[0].anzeige, stufe: i % 2 ? "krill" : "plankton" })), fertig: true, offen: -1 }, "mine");
  const link = K.link(g);
  const code = link.split("?d=")[1];
  wahr(code && !/[+/=]/.test(code), "Link-Code muss URL-sicher sein");
  // anderer Browser: Speicher leeren, Link öffnen
  const meins = K.ergebnisse(g)[0];
  speicher.clear();
  const emp = K.empfange(code);
  wahr(emp && emp.g === g, "Link wird nicht angenommen");
  gleich(emp.neu, ["Lena"]);
  gleich(K.weltVon(g), "mine");
  gleich(K.fragenVon(g).map(f => f.id), fragen.map(f => f.id));
  const erg = K.ergebnisse(g);
  gleich(erg.length, 1);
  gleich([erg[0].n, erg[0].m, erg[0].ich], ["Lena", meins.m, false]);
});
test("kaputte Links werden abgelehnt", () => {
  gleich(K.empfange("kaputt"), null);
  gleich(K.empfange(""), null);
  const b64 = s => Buffer.from(s).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  gleich(K.empfange(b64(JSON.stringify({ v: 1, g: "t99999" }))), null);                 // Tag weit in der Zukunft
  gleich(K.empfange(b64(JSON.stringify({ v: 1, g: "dabcdef", q: ["<script>"] }))), null); // unsaubere Frage-ID
  gleich(K.empfange(b64(JSON.stringify({ v: 2, g: "t1" }))), null);                     // fremde Version
  // Schrott-Einträge werden übersprungen, der Link bleibt aber gültig
  const r = K.empfange(b64(JSON.stringify({ v: 1, g: "t1", e: [["ab", "x", "ppppppp", []], ["abcdefgh", "<b>Max</b>", "ppppppp", ["a"]], 5, null] })));
  wahr(r && r.g === "t1");
  gleich(r.neu, ["<b>Max</b>"]); // wird beim Anzeigen maskiert (esc), nicht beim Speichern
});
test("kaputter Speicher legt Rundenstand und Rangliste nicht lahm", () => {
  speicher.clear();
  speicher.set("krilliarde:tag:1", JSON.stringify({ antworten: [null, { stufe: "gibtsnicht", anzeige: 5 }, { stufe: "krill", anzeige: "X" }], fertig: 1 }));
  const fs = K.liesFortschritt("tag:1");
  gleich(fs.antworten.map(a => a.stufe), ["nix", "nix", "krill"]);
  gleich(fs.antworten.map(a => a.anzeige), ["", "", "X"]);
  gleich(fs.fertig, true);
  gleich(K.liesFortschritt("tag:2"), null);
  speicher.set("krilliarde:tag:3", JSON.stringify("Unsinn"));
  gleich(K.liesFortschritt("tag:3"), null);
  speicher.set("krilliarde:gruppe:t1", JSON.stringify({ leute: { abcdefgh: { n: 7, s: 12345, w: "x" }, bcdefghi: { n: "Max", s: "kkxk", w: [1, null] }, cdefghij: null } }));
  const erg = K.ergebnisse("t1");
  const max = erg.find(p => p.n === "Max");
  wahr(max, "gültiger Eintrag fehlt");
  gleich([max.s, max.w], ["kknk", ["1", ""]]);
  wahr(!erg.some(p => p.id === "abcdefgh" || p.id === "cdefghij"), "kaputter Eintrag wurde übernommen");
  wahr(erg.every(p => typeof p.m === "number" && p.m >= 0), "Tiefe muss eine Zahl sein");
});

console.log(`\n${ok} Tests bestanden, ${kaputt} fehlgeschlagen`);
process.exit(kaputt ? 1 : 0);
