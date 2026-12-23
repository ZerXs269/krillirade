#!/usr/bin/env node
/* =========================================================================
   KRILLIARDE – Tests für die Spiellogik (ohne Browser)
   node tools/test.js
   ========================================================================= */
"use strict";
const { lade } = require("./lade.js");
const { K, fehler, speicher, localStorage } = lade();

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

/* ---------- Fischzug / Goldrausch (js/fischzug.js) ---------- */
const b64url = s => Buffer.from(s).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

test("Fischzug: jede Antwort zählt einmal, Tiefe wie im Hauptspiel", () => {
  speicher.clear();
  const F = K.fischzug, f = frage("Giftpflanze"), lauf = F.neuerLauf(f);
  gleich(F.wirf(lauf, "Tollkirsche").art, "neu");
  gleich(F.wirf(lauf, "tollkirsche").art, "doppelt");
  gleich(F.wirf(lauf, "Wunderbaum").art, "neu");       // anderer Name für Rizinus
  gleich(F.wirf(lauf, "Rizinus").art, "doppelt");      // … also schon im Netz
  gleich(F.wirf(lauf, "").art, "leer");
  gleich(F.wirf(lauf, "Qwertzuiopü").art, "unbekannt");
  gleich(lauf.daneben, ["Qwertzuiopü"]);
  gleich(lauf.funde.map(x => x.anzeige), ["Tollkirsche", "Rizinus"]);
  gleich(F.meter(lauf), lauf.funde.reduce((sum, x) => sum + K.meter(K.STUFEN[x.stufe].pts), 0));
  gleich(F.meter(F.neuerLauf(f)), 0);
});
test("Fischzug: angenommener Vorschlag zählt als Antwort, nicht als Fehlversuch", () => {
  const F = K.fischzug, lauf = F.neuerLauf(frage("Nenne einen Dinosaurier"));
  const r = F.wirf(lauf, "Wolkensaurus");
  gleich(r.art, "fast");
  wahr(r.vorschlag && r.vorschlag.anzeige, "Vorschlag fehlt");
  gleich(lauf.daneben, ["Wolkensaurus"]);
  const n = F.nimmVorschlag(lauf, r.vorschlag, "Wolkensaurus");
  gleich([n.art, n.fund.anzeige, n.fund.korrigiert], ["neu", r.vorschlag.anzeige, true]);
  gleich(lauf.daneben, []);
  gleich(F.nimmVorschlag(lauf, r.vorschlag, "Wolkensaurus").art, "doppelt");
});
test("Fischzug: Rekord und Stand pro Frage", () => {
  speicher.clear();
  const F = K.fischzug, f = frage("Giftpflanze");
  const a = F.neuerLauf(f); F.wirf(a, "Tollkirsche");
  const i1 = F.verbuche(a);
  gleich([i1.erste, i1.rekord, i1.vorher, i1.a], [true, false, null, 1]);
  const b = F.neuerLauf(f); F.wirf(b, "Tollkirsche"); F.wirf(b, "Rizinus");
  const i2 = F.verbuche(b);
  gleich([i2.erste, i2.rekord, i2.a, i2.vorher], [false, true, 2, { m: i1.m, a: 1 }]);
  wahr(i2.m > i1.m);
  // ein schlechterer Lauf zählt als Runde, überschreibt aber nichts
  const i3 = F.verbuche(F.neuerLauf(f));
  gleich([i3.rekord, i3.m, i3.a], [false, 0, 0]);
  const s = F.stand();
  gleich(s.meer, { n: 3, m: i2.m, a: 2, q: { [f.id]: [i2.m, 2] } });
  gleich(s.mine, { n: 0, m: 0, a: 0, q: {} });
});
test("Fischzug: Fragenwahl – genug Antworten, zuerst die ungespielten", () => {
  speicher.clear();
  const F = K.fischzug;
  ["meer", "mine"].forEach(w => {
    for (let i = 0; i < 25; i++) {
      const f = F.waehleFrage(w, () => i / 25);
      gleich(f.welt, w);
      wahr(f.eintraege.length >= 20, `„${f.text}“ hat zu wenig Antworten für 60 Sekunden`);
    }
  });
  // alles bis auf eine Frage schon gespielt: dann kommt genau die dran
  const kand = K.pool("meer", K.aktuelleVersion("meer")).filter(f => f.eintraege.length >= 40);
  wahr(kand.length >= 10, "zu wenige große Fragen im Pool");
  const offen = kand[7], q = {};
  kand.forEach(f => { if (f !== offen) q[f.id] = [100, 1]; });
  speicher.set("krilliarde:fischzug", JSON.stringify({ v: 1, meer: { n: 5, m: 100, a: 1, q } }));
  for (let i = 0; i < 10; i++) gleich(F.waehleFrage("meer", () => i / 10).id, offen.id);
  // … außer sie lief gerade eben: dann eine andere
  for (let i = 0; i < 10; i++) wahr(F.waehleFrage("meer", () => i / 10, new Set([offen.id])).id !== offen.id);
});
test("Fischzug: was man verpasst hat, sind seltene Antworten, die nicht im Netz sind", () => {
  const F = K.fischzug, f = frage("Giftpflanze"), lauf = F.neuerLauf(f);
  f.eintraege.filter(e => e.stufe === "krill").slice(0, 1).forEach(e => F.wirf(lauf, e.anzeige));
  const v = F.verpasst(lauf, () => 0.5);
  wahr(v.length > 0 && v.length <= 6);
  wahr(v.every(e => e.stufe === "krill" || e.stufe === "tief"));
  wahr(v.every(e => !lauf.gesehen.has(e.nr)), "schon gefangene Antwort als verpasst gezeigt");
});
test("Fischzug: Herausforderungs-Link hin und zurück, Schrott fliegt raus", () => {
  const F = K.fischzug, f = frage("Giftpflanze");
  const url = F.link({ welt: "meer", frageId: f.id, name: "  Max <b> ", m: 1200, a: 6 });
  wahr(url.startsWith(K.basisUrl() + "?f="), "Link beginnt nicht mit der Spieladresse");
  const g = F.liesLink(url.split("?f=")[1]);
  gleich([g.welt, g.frage.id, g.name, g.m, g.a], ["meer", f.id, "Max <b>", 1200, 6]); // wird beim Anzeigen maskiert
  const roh = d => F.liesLink(b64url(JSON.stringify(Object.assign({ v: 1, w: "meer", q: f.id, n: "x", m: 100, a: 1 }, d))));
  wahr(roh({}), "gültiger Link wird abgelehnt");
  gleich(F.liesLink("%%%"), null);
  gleich(F.liesLink(b64url("Unsinn")), null);
  gleich(roh({ v: 2 }), null);               // fremde Version
  gleich(roh({ w: "mine" }), null);          // Frage gehört in die andere Welt
  gleich(roh({ w: "luft" }), null);
  gleich(roh({ q: "<script>" }), null);
  gleich(roh({ q: "gibtsnicht" }), null);
  gleich(roh({ m: -5 }), null);
  gleich(roh({ m: 1e9 }), null);
  gleich(roh({ m: "100" }), null);
  gleich(roh({ a: 1.5 }), null);
  gleich(roh({ n: undefined }).name, "Jemand");
  wahr(roh({ n: "x".repeat(500) }).name.length <= 20);
});
test("Fischzug: kaputter Speicher wird repariert", () => {
  const F = K.fischzug, leer = { n: 0, m: 0, a: 0, q: {} };
  gleich(F.saeubere(null), { v: 1, meer: leer, mine: leer });
  const s = F.saeubere({ meer: { n: "3", m: -4, a: 1e9, q: { abc: [100, 2], "<x>": [1, 1], def: "nö", ghi: [-1, "viel"] } }, mine: "Unsinn" });
  gleich(s.meer, { n: 3, m: 0, a: 999, q: { abc: [100, 2], ghi: [0, 0] } });
  gleich(s.mine, leer);
  speicher.clear();
  speicher.set("krilliarde:fischzug", "{kaputt");
  gleich(F.stand(), { v: 1, meer: leer, mine: leer });
  wahr(typeof K.speicherFormate.fischzug === "function", "Format fürs Sichern/Einspielen fehlt");
});
test("Fischzug: beide Welten haben ihre Texte", () => {
  const F = K.fischzug;
  gleich([F.texte("meer").name, F.texte("mine").name, F.texte("quatsch").name], ["Fischzug", "Goldrausch", "Fischzug"]);
  const felder = Object.keys(F.texte("meer")).sort();
  gleich(Object.keys(F.texte("mine")).sort(), felder);
});

/* ---------- Wochenwertung (js/woche.js) ---------- */
const tagErgebnis = (g, leute) => speicher.set("krilliarde:gruppe:" + g, JSON.stringify({ leute }));
const person = (n, s) => ({ n, s, w: ["a", "b", "c", "d", "e", "f", "g"] });
test("Wochenwertung: Woche geht von Montag bis Sonntag", () => {
  const W = K.woche;
  gleich(W.tageVon(0), [null, null, null, null, 1, 2, 3]);   // Tag #1 war Freitag, der 18.12.2026
  gleich(W.tageVon(1), [4, 5, 6, 7, 8, 9, 10]);
  gleich([1, 3, 4, 10, 11].map(W.wocheVon), [0, 0, 1, 1, 2]);
  gleich(W.zeitraum(1), "21.12. – 27.12.2026");
  gleich(W.zeitraum(2), "28.12. – 03.01.2027");
});
test("Wochenwertung: Summe, Tagessiege, Gleichstand, nur Tage bis heute", () => {
  speicher.clear();
  const ich = K.ich().id;
  tagErgebnis("t4", { lena1: person("Lena", "kkkkkkk"), tom11: person("Tom", "ppppppp") });
  tagErgebnis("t5", { lena1: person("Lena B.", "ppppppp"), tom11: person("Tom", "kkkkkkk") });
  tagErgebnis("t6", { lena1: person("Lena B.", "nnnnnnn") });
  tagErgebnis("t7", { tom11: person("Tom", "kkkkkkk") });   // noch nicht dran
  tagErgebnis("m5", { tom11: person("Tom", "kkkkkkk") });   // andere Welt
  speicher.set("krilliarde:tag:6", JSON.stringify({ antworten: Array(7).fill({ stufe: "rar", anzeige: "x" }), fertig: true }));
  const s = K.woche.stand("meer", 1, 6);
  gleich(s.leute.map(p => [p.id, p.n, p.m, p.gespielt, p.siege, p.platz]),
    [["lena1", "Lena B.", 7700, 3, 1, 1], ["tom11", "Tom", 7700, 2, 1, 1], [ich, "", 4200, 1, 1, 3]]);
  gleich(K.woche.stand("meer", 0, 6).leute, []);
});
test("Wochen-Link: hin und zurück, vorhandene Antworten bleiben, eigenes Ergebnis nicht", () => {
  speicher.clear();
  const ich = K.ich().id;
  tagErgebnis("t4", { lena1: person("Lena", "kkkkkkk"), tom11: person("Tom", "ppppppp") });
  tagErgebnis("t5", { lena1: person("Lena", "sssssss"), [ich]: person("Ich selbst", "kkkkkkk") });
  const code = K.woche.link("meer", 1, 6).split("?woche=")[1];
  wahr(!Buffer.from(code, "base64url").toString().includes('"a"'), "Antworten stehen im Wochen-Link");
  speicher.clear();
  speicher.set("krilliarde:ich", JSON.stringify({ id: "tom11", name: "Tom" }));
  tagErgebnis("t5", { lena1: person("Leni", "sssssss") });
  gleich(K.woche.empfange(code, 6), { welt: "meer", woche: 1, leute: ["Lena"], ergebnisse: 1 });
  gleich(Object.keys(K.gruppe("t4").leute), ["lena1"]);       // Tom bin ich, das gilt nur aus dem eigenen Browser
  gleich(K.gruppe("t5").leute.lena1, { n: "Lena", s: "sssssss", w: ["a", "b", "c", "d", "e", "f", "g"] });
  gleich(K.woche.empfange(code, 6).ergebnisse, 0);             // zweites Öffnen bringt nichts doppelt
});
test("Wochen-Link: 6 Leute, 7 Tage passen in eine Chat-Nachricht", () => {
  speicher.clear();
  for (let t = 4; t <= 10; t++) tagErgebnis("m" + t, Object.fromEntries([..."abcdef"].map(c => [c.repeat(8), person("Mitspieler " + c, "psrtkbn")])));
  const url = K.woche.link("mine", 1, 10);
  wahr(url.length < 1700, "Link ist " + url.length + " Zeichen lang");
  gleich(K.woche.empfange(url.split("?woche=")[1], 10).welt, "mine");
});
test("Wochen-Link: Schrott fliegt raus", () => {
  speicher.clear();
  const ok = { v: 1, w: "meer", l: [["lena1", "Lena"]], t: [[4, [0, "kkkkkkk"]]] };
  const lies = d => K.woche.empfange(b64url(JSON.stringify(Object.assign({}, ok, d))), 6);
  [{ v: 2 }, { w: "luft" }, { w: "constructor" }, { l: "x" }, { t: [] }, { t: "x" }, { t: [[99, [0, "kkkkkkk"]]] }, { t: [[0, [0, "kkkkkkk"]]] }, { t: [["4", [0, "kkkkkkk"]]] }]
    .forEach(d => gleich(lies(d), null, JSON.stringify(d)));
  ["%%%", "", null, "A".repeat(30000)].forEach(c => gleich(K.woche.empfange(c, 6), null));
  // Struktur stimmt, einzelne Einträge nicht: die fallen still weg
  [[[4, [0, "kkk"]]], [[4, [0, "xxxxxxx"]]], [[4, [5, "kkkkkkk"]]], [[4, ["__proto__", "kkkkkkk"]]], [[4, "x", null]]].forEach(t => gleich(lies({ t }).ergebnisse, 0));
  gleich(lies({ l: [["<b>", "x"]] }).ergebnisse, 0);
  gleich(speicher.has("krilliarde:gruppe:t4"), false);
  // Tage aus einer anderen Woche als der ersten werden nicht untergeschoben
  gleich(lies({ t: [[4, [0, "kkkkkkk"]], [3, [0, "kkkkkkk"]]] }).ergebnisse, 1);
  wahr(lies({ l: [["tom11", "T".repeat(300)]] }).leute[0].length <= 20);
});

/* ---------- Vermisste Antworten (js/vermisst.js) ---------- */
test("Vermisste Antworten: merken, nicht doppelt, wieder entfernen", () => {
  speicher.clear();
  const V = K.vermisst, f = frage("Giftpflanze");
  gleich(V.merke(f, "  Krähenbeerenwurz  "), true);
  gleich(V.merke(f, "krähenbeerenwurz"), false);   // steht schon drin
  gleich(V.merke(f, "   "), false);
  gleich(V.merke(null, "x"), false);
  wahr(V.gemerkt(f, "KRÄHENBEERENWURZ"));
  gleich(V.liste().map(x => [x.w, x.q, x.f, x.e]), [["meer", f.id, f.text, "Krähenbeerenwurz"]]);
  V.merke(f, "Zweitkraut");
  gleich(V.liste().map(x => x.e), ["Zweitkraut", "Krähenbeerenwurz"]); // neueste zuerst
  V.entferne(f.id, "krähenbeerenwurz");
  gleich(V.liste().map(x => x.e), ["Zweitkraut"]);
  V.merke(f, "x".repeat(300));
  wahr(V.liste()[0].e.length <= 60, "überlange Eingabe wird nicht gekürzt");
  V.leere();
  gleich(V.liste(), []);
});
test("Vermisste Antworten: nur echte Fehlversuche werden vorgeschlagen", () => {
  const V = K.vermisst, f = frage("Giftpflanze");
  // raus: was die Liste kennt, was am Ende gezählt hat, Einzelbuchstaben
  gleich(V.kandidaten(f, ["Aaa", "x", "Tollkirsche", "Bbb", "Ccc", "Rizinus"], "Rizinus"), ["Aaa", "Bbb", "Ccc"]);
  // doppelt Getipptes einmal, höchstens die letzten drei
  gleich(V.kandidaten(f, ["Aaa", "Bbb", "bbb", "Ccc", "Ddd"], ""), ["bbb", "Ccc", "Ddd"]);
  gleich(V.kandidaten(f, [], "Rizinus"), []);
  // Buchstaben-Fragen: was nicht mit dem Buchstaben anfängt, kann gar nicht fehlen
  const b = K.ALLE_FRAGEN.find(x => x.buchstabe === "B");
  wahr(b, "Buchstaben-Frage nicht gefunden");
  gleich(V.kandidaten(b, ["Zzzland", "Bqqqland"], ""), ["Bqqqland"]);
});
test("Vermisste Antworten: Meldetext, Link und kaputter Speicher", () => {
  speicher.clear();
  const V = K.vermisst, f = frage("Giftpflanze"), g = K.ALLE_FRAGEN.find(x => x.welt === "mine");
  gleich(V.text(), "");
  V.merke(f, "Eins"); V.merke(g, "Zwei"); V.merke(f, "Drei");
  const t = V.text();
  wahr(t.startsWith("Vermisste Antworten\n"));
  wahr(t.includes(`[${K.welt("meer").name}] ${f.text}\n- Drei\n- Eins\n`), "Eingaben stehen nicht nach Fragen gruppiert");
  wahr(t.includes(`[${K.welt("mine").name}] ${g.text}\n- Zwei\n`));
  const url = V.meldeUrl();
  wahr(url.startsWith("https://github.com/ZerXs269/krillirade/issues/new?title="));
  gleich(decodeURIComponent(url.split("&body=")[1]), t);
  // lange Listen: die Adresse bleibt kurz genug für den Browser
  for (let i = 0; i < 150; i++) V.merke(f, "Ganz lange vermisste Antwort mit Umläuten äöü Nummer " + i);
  gleich(V.liste().length, 153);
  wahr(V.meldeUrl().length < 8000, "Melde-Adresse zu lang: " + V.meldeUrl().length);
  wahr(decodeURIComponent(V.meldeUrl()).includes("gekürzt"));
  for (let i = 0; i < 100; i++) V.merke(f, "Noch eine " + i);
  gleich(V.liste().length, 200);                    // Deckel
  gleich(V.liste()[0].e, "Noch eine 99");           // die neuesten bleiben
  // Einspielen fremder Spielstände
  gleich(V.saeubere("Unsinn"), []);
  gleich(V.saeubere([null, 5, { w: "x", q: "abc", f: "Frage?", e: " A\nB ", t: "7" }, { q: "<b>", f: "F", e: "x" },
    { q: "abc", f: "Frage?", e: "a b" }, { q: "abc", f: "", e: "y" }, { w: "mine", q: "abc", f: "Frage?", e: "C" }]),
    [{ w: "meer", q: "abc", f: "Frage?", e: "A B", t: 7 }, { w: "mine", q: "abc", f: "Frage?", e: "C", t: 0 }]);
  wahr(typeof K.speicherFormate.vermisst === "function", "Format fürs Sichern/Einspielen fehlt");
});

/* ---------- Autokorrektur: Schreibung vor Lautschrift ---------- */
test("Tippfehler: bei gleichem Abstand gewinnt die Schreibung, nicht die Lautschrift", () => {
  // „Mohnblume“ klingt für das Spiel fast wie „Konblume“ und steht weiter vorn – gemeint ist trotzdem die Kornblume
  gleich(antwort("Nenne eine Blume, die man im Spiel findet", "Konblume"), "Kornblume");
  gleich(antwort("Nenne eine Blume, die man im Spiel findet", "Mohnblume"), "Mohn");
  gleich(antwort("Nenne eine Art von Farm", "Sinnenfarm"), "Spinnenfarm");
  gleich(antwort("Nenne eine Art von Farm", "Schammfarm"), "Schwammfarm");
  gleich(antwort("Land, das auf „-ien“ endet", "rmenien"), "Armenien");
});

/* ---------- Autokorrektur: was nicht geraten werden darf ---------- */
const zaehltNicht = (teil, eingabe) => wahr(antwort(teil, eingabe).startsWith("✗"), `„${eingabe}“ zählt bei „${teil}“ als „${antwort(teil, eingabe)}“`);

test("Wörter aus dem Fragetext werden nicht zu einer Antwort verbogen", () => {
  zaehltNicht("bekannte Minecraft-Mod", "Minecraft");        // war: Vivecraft
  zaehltNicht("Modpack oder einen Mod-Loader", "Minecraft"); // war: ergänzt zu Forge
  zaehltNicht("Technik-Szene", "Redstone");                  // war: Redstone-Uhr
  zaehltNicht("Plattform, auf der man Minecraft", "Plattform");
  // Steht das Wort selbst in der Liste, zählt es weiter
  gleich(antwort("Figur aus dem Mario-Universum", "Mario"), "Mario");
});
test("ein echtes Wort, das woanders eine Antwort ist, gilt nicht als Vertipper", () => {
  [["man mit der Angel fangen", "Tintenfisch"], ["in einer Netherfestung", "Netherrack"], ["ein Tier füttern", "Kuchen"],
    ["Zutat zum Brauen", "Lohenrute"], ["bekannte Minecraft-Mod", "RLCraft"], ["bekannte Minecraft-Mod", "Crazy Craft"],
    ["bekannte Minecraft-Mod", "Technic"], ["bekannte Minecraft-Mod", "Skyblock"],
    ["Plattform, auf der man Minecraft", "Nintendo"], ["Plattform, auf der man Minecraft", "Nintendo DS"],
    ["Plattform, auf der man Minecraft", "Apple"], ["Shader (Shaderpack)", "Iris Shaders"], ["Shader (Shaderpack)", "GLSL Shaders"],
    ["Texturenpaket", "Default"]].forEach(([teil, eingabe]) => {
    zaehltNicht(teil, eingabe);
    gleich(antwort(teil, eingabe), "✗unbekannt", `keine Rückfrage zu „${eingabe}“`); // sonst: zweimal Enter, doch Punkte
  });
  // „Anfang reicht“ bleibt, wenn das echte Wort im Namen ein ganzes Wort ist (vorher ging „Wither“ an Witchery)
  gleich(antwort("bekannte Minecraft-Mod", "Wither"), "Cracker's Wither Storm Mod");
  gleich(antwort("deutsches Bundesland", "Mecklenburg"), "Mecklenburg-Vorpommern");
  // Kurze Wörter der anderen Welt zählen weiter als Vertipper (der Fluss Eder gegen „Leder“)
  gleich(antwort("in generierten Truhen", "eder"), "Leder");
  // Dort, wo das Wort hingehört, zählt es wie bisher
  gleich(antwort("Modpack oder einen Mod-Loader", "RLCraft"), "RLCraft");
  gleich(antwort("friedlichen Mob", "Tintenfisch"), "Tintenfisch");
});
test("eine Nummer am Ende ist kein Tippfehler", () => {
  zaehltNicht("Disney oder Pixar", "Frozen 3");              // war: Die Eiskönigin
  zaehltNicht("Steven Spielberg", "Indiana Jones 5");        // Regie: James Mangold
  zaehltNicht("Plattform, auf der man Minecraft", "PS55");   // die Lautschrift zog „55“ zu „5“ zusammen
  gleich(antwort("Steven Spielberg", "Indianna Jones 2"), "Indiana Jones und der Tempel des Todes");
  gleich(antwort("Waffe oder Granate aus Counter-Strike", "M4A1"), "M4A1-S"); // Nummer steckt im Namen
});
test("Mauern und Treppen: der Name des Bauteils zählt, die gemeinsame Endung verzeiht keine Vertipper", () => {
  gleich(antwort("Block, den es auch als Mauer", "Bruchsteinmauer"), "Bruchstein");
  gleich(antwort("Block, den es auch als Mauer", "Bruchstienmauer"), "Bruchstein");
  gleich(antwort("Block, den es auch als Mauer", "Ziegelmauer"), "Ziegelsteine");      // nicht die Harzziegelmauer
  gleich(antwort("Block, den es auch als Treppe", "Quarztreppe"), "Quarzblock");
  gleich(antwort("Block, den es auch als Treppe", "Porpurtreppe"), "Purpurblock");
  ["Steinmauer", "Schneemauer", "Quarzziegelmauer"].forEach(x => zaehltNicht("Block, den es auch als Mauer", x));
  ["Eistreppe", "Schneetreppe", "Endsteintreppe"].forEach(x => zaehltNicht("Block, den es auch als Treppe", x));
  gleich(antwort("im Ofen als Brennstoff", "Holtreppe"), "Holztreppe");                 // wenige Treppen: normale Nachsicht
});

test("Versionsangaben zählen, wo die Liste keine nummerierte Reihe führt", () => {
  gleich(antwort("Betriebssystem (auch einzelne", "Windows 11"), "Windows");
  gleich(antwort("Betriebssystem (auch einzelne", "Android 14"), "Android");
  gleich(antwort("Nenne eine Programmiersprache", "Python 3"), "Python");
  gleich(antwort("Nenne eine Programmiersprache", "Java 8"), "Java");
  gleich(antwort("eine Tech-Firma, eine Hardware-Marke", "PlayStation 5"), "PlayStation");
  gleich(antwort("Nenne ein Open-World-Spiel", "Minecraft 1.8"), "Minecraft");
  zaehltNicht("Disney oder Pixar", "Toy Story 9");                  // Reihe mit Nummern: bleibt gesperrt
});
test("ein Titel mit Doppelpunkt wird nicht auf ein einzelnes Wort gekürzt", () => {
  zaehltNicht("Marvel Cinematic Universe", "Avengers: Secret Wars"); // war: The Avengers
  gleich(antwort("„-zeug“ endet", "Feuerzeug von Oma"), "Feuerzeug");
  gleich(antwort("man mit der Angel fangen", "Angel halt"), "Angel"); // Fragewort, das selbst eine Antwort ist
});
test("ein angehängtes „Mod“ stört bei der Mod-Frage nicht", () => {
  gleich(antwort("bekannte Minecraft-Mod", "Ender IO Mod"), "Ender IO");
  gleich(antwort("bekannte Minecraft-Mod", "Thaumcraft-Mod"), "Thaumcraft");
  gleich(antwort("bekannte Minecraft-Mod", "Ender OI Mod"), "Ender IO");
  gleich(antwort("bekannte Minecraft-Mod", "VR Mod"), "Vivecraft"); // so hinterlegt, bleibt
  zaehltNicht("bekannte Minecraft-Mod", "Minecraft Mod");
  zaehltNicht("bekannte Minecraft-Mod", "Netherrack Mod");
  gleich(antwort("bekannte Minecraft-Mod", "Pokemon Mods"), "Pixelmon"); // Mehrzahl einer hinterlegten Schreibweise
  zaehltNicht("Modpack oder einen Mod-Loader", "Create Mod");     // eine Mod ist kein Modpack
});
test("echte Tippfehler zählen neben den Sperren weiter", () => {
  gleich(antwort("bekannte Minecraft-Mod", "Wichery"), "Witchery");
  gleich(antwort("in einer Netherfestung", "Netherzigel"), "Netherziegel");
  gleich(antwort("man mit der Angel fangen", "Tropenfsch"), "Tropenfisch");
  gleich(antwort("Plattform, auf der man Minecraft", "Nintendo 3SD"), "Nintendo 3DS");
  gleich(antwort("Technik-Szene", "RS-Lacth"), "RS-Latch");
});

/* ---------- Recherche-Nachträge (recherche/, eingetragen mit tools/ergaenze.js) ---------- */
test("Recherche-Nachträge stehen in den Listen und treffen genau", () => {
  const fs = require("fs"), path = require("path");
  const wurzel = path.join(__dirname, "..", "recherche");
  const dateien = fs.readdirSync(wurzel).flatMap(o => fs.statSync(path.join(wurzel, o)).isDirectory()
    ? fs.readdirSync(path.join(wurzel, o)).filter(d => d.endsWith(".json")).map(d => path.join(wurzel, o, d)) : []);
  wahr(dateien.length > 0, "keine Recherche-Dateien gefunden");
  const norm = K._intern.norm;
  let nNeu = 0, nAlias = 0;
  dateien.forEach(datei => JSON.parse(fs.readFileSync(datei, "utf8")).fragen.forEach(q => {
    const f = K.ALLE_FRAGEN.find(x => x.text === q.text);
    wahr(f, `${path.basename(datei)}: Frage nicht gefunden: ${q.text}`);
    const genau = (eingabe, soll) => {
      const r = K.pruefe(f, eingabe);
      wahr(r.ok && !r.korrigiert && r.eintrag.anzeige === soll, `„${q.text}“: „${eingabe}“ trifft nicht genau „${soll}“`);
      return r.eintrag;
    };
    (q.neu || []).forEach(x => {
      const e = genau(x.namen[0], x.namen[0]);
      // Stufe wie gemeldet; nur Krill darf wegen der Obergrenze in der Tiefsee gelandet sein
      wahr(e.stufe === x.stufe || (x.stufe === "krill" && e.stufe === "tief"), `„${x.namen[0]}“ hat Stufe ${e.stufe} statt ${x.stufe}`);
      x.namen.slice(1).filter(n => norm(n).length >= 2).forEach(n => genau(n, x.namen[0]));
      nNeu++;
    });
    (q.aliase || []).forEach(a => {
      const ziel = f.index.get(norm(a.zu));
      wahr(ziel, `„${q.text}“: Antwort „${a.zu}“ fehlt`);
      a.namen.filter(n => norm(n).length >= 2).forEach(n => { genau(n, ziel.anzeige); nAlias++; });
    });
    // Manche Listen hatten schon vorher mehr Krill: dann darf die Recherche wenigstens keine dazugelegt haben
    const neueKrill = (q.neu || []).filter(x => f.index.get(norm(x.namen[0])).stufe === "krill").length;
    wahr(neueKrill === 0 || f.eintraege.filter(e => e.stufe === "krill").length <= 13, `„${q.text}“: zu viele Krill-Antworten`);
  }));
  wahr(nNeu >= 600 && nAlias >= 500, `zu wenig geprüft: ${nNeu} Antworten, ${nAlias} Schreibweisen`);
});

/* ---------------- Behobene Fehler ---------------- */
test("Geerbte Namen wie „constructor“ sind weder Welt noch Stufe", () => {
  ["constructor", "toString", "__proto__", "hasOwnProperty"].forEach(x => { wahr(!K.WELTEN[x], "Welt " + x); wahr(!K.STUFEN[x], "Stufe " + x); });
  gleich(K.welt("constructor").name, K.welt("meer").name);
  const b64 = s => Buffer.from(s, "utf8").toString("base64url");
  const q = K.pool("meer", 3).slice(0, 7).map(f => f.id);
  gleich(K.empfange(b64(JSON.stringify({ v: 1, g: "dzzyyx2", q, w: "constructor", e: [] }))).g, "dzzyyx2");
  gleich(K.weltVon("dzzyyx2"), "meer");
});

test("Speicher voll oder gesperrt: Duelle klappen bis zum Schließen der Seite", () => {
  const echt = localStorage.setItem;
  localStorage.setItem = () => { throw new Error("QuotaExceededError"); };
  let g;
  try {
    g = K.neuesDuell(K.pool("meer", 3).slice(0, 7), null, "meer");
    gleich(K.fragenVon(g).length, 7);
    K.merkeGruppe(g, { geteilt: true });
    wahr(K.duelle().some(d => d.g === g), "fehlt in der Duell-Liste");
    wahr(K.speicher.fluechtig().some(x => x[0] === "gruppe:" + g), "Hinweis bliebe aus");
  } finally { localStorage.setItem = echt; }
  K.merkeGruppe(g, { geteilt: true });                                // Speicher geht wieder
  gleich(K.speicher.fluechtig().filter(x => x[0] === "gruppe:" + g).length, 0);
  wahr(K.gruppe(g).geteilt && K.gruppe(g).q.length === 7, "Stand ging beim Übergang verloren");
});

test("Themenrunde als Duell merkt sich ihre Themen, der Link verrät sie nicht", () => {
  const kat = K.pool("meer", 3)[0].kat, g = K.neuesDuell(K.zufallsFragen("meer", { kats: [kat] }), null, "meer", [kat]);
  gleich(K.gruppe(g).kats.join(), kat);
  wahr(!("kats" in K.gruppe(K.neuesDuell(K.zufallsFragen("meer"), null, "meer"))), "Duell ohne Themen hat trotzdem welche");
});

test("Merkliste: ein abgeschnittenes Emoji macht die Meldung nicht kaputt", () => {
  const V = K.vermisst, f = frage("Giftpflanze");
  V.leere();
  V.merke(f, "a".repeat(59) + "🦐🦐");
  wahr(V.meldeUrl().includes("https://"), "keine Adresse");
  gleich(Array.from(V.liste()[0].e).length, 60);
  K.speicher.schreib("vermisst", [{ w: "meer", q: f.id, f: f.text, e: "Tollkirsche\ud83e", t: 1 }]); // Altlast aus der Zeit davor
  gleich(V.liste()[0].e, "Tollkirsche");
  V.meldeUrl();
  V.leere();
});

console.log(`\n${ok} Tests bestanden, ${kaputt} fehlgeschlagen`);
process.exit(kaputt ? 1 : 0);
