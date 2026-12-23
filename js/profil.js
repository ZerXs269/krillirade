/* =========================================================================
   KRILLIARDE – Logbuch: Statistik, Serie, Erfolge, Sammlung, Spielstand sichern

   Speicher-Schlüssel `profil` (v: 1), alles pro Welt (meer/mine), außer Erfolge und Duell-Liste:
   { v, erstellt, laengste, erfolge: { id: zeit }, duelle: { id: 1 },
     welten: { meer|mine: { runden: {tag, duell, endlos}, tiefsteM, gesamtM, fragen, korr, stufen: {…},
                            kats: { kat: n }, tage: { nr: meter }, puenkt: [nr], sammlung: { frageId: { k: [], t: [] } } } } }
   Serie = aufeinanderfolgende Tage mit einem Tagesgang, der an seinem eigenen Tag beendet wurde (`puenkt`, beide Welten).
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  const SCHLUESSEL = "profil";
  const WELTEN = ["meer", "mine"];
  const STUFEN = ["krill", "tief", "rar", "schwarm", "besser", "plankton", "nix"];
  const CODE_PRAEFIX = "KRILLIARDE1:";
  const MAX_WERT = 2000000;       // Größenlimit beim Import (Zeichen)
  const MAX_CODE = 2900000;
  const BANNER_MS = 3500;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => K._intern.norm(s);
  const zahl = (x, max) => { x = Number(x); return isFinite(x) && x > 0 ? Math.min(Math.floor(x), max || 1e12) : 0; };
  const objekt = x => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
  const deZahl = n => Math.round(n).toLocaleString("de-DE");
  const gueltigeWelt = w => (w === "mine" ? "mine" : "meer");
  const weltDaten = w => K.welt(w);
  // Texte der Welt mit dem Skin dieser Welt (Fallback: nur Welt-Texte, falls die Oberfläche noch fehlt)
  const weltTexte = w => (K.ui && K.ui.texte ? K.ui.texte(w) : K.welt(w).t);

  /* ---------------- Datenmodell ---------------- */
  function leereWelt() {
    const stufen = {}; STUFEN.forEach(s => { stufen[s] = 0; });
    return { runden: { tag: 0, duell: 0, endlos: 0 }, tiefsteM: 0, gesamtM: 0, fragen: 0, korr: 0, stufen, kats: {}, tage: {}, puenkt: [], sammlung: {} };
  }

  const zaehlK = { meer: 0, mine: 0 };   // Zahl gefundener Krill- bzw. Tief-Antworten pro Welt (nicht gespeichert)
  const zaehlT = { meer: 0, mine: 0 };

  // liest ein beliebiges Objekt und macht daraus ein gültiges Profil (fehlende/kaputte Felder werden ergänzt)
  function bereinige(roh) {
    roh = objekt(roh);
    const p = { v: 1, erstellt: zahl(roh.erstellt, 1e14) || Date.now(), laengste: zahl(roh.laengste, 100000), erfolge: {}, duelle: {}, welten: {} };
    const bekannt = new Set(ERFOLGE.map(e => e.id));
    Object.keys(objekt(roh.erfolge)).forEach(id => { if (bekannt.has(id)) p.erfolge[id] = zahl(roh.erfolge[id], 1e14) || Date.now(); });
    Object.keys(objekt(roh.duelle)).slice(0, 5000).forEach(id => { if (/^[a-z0-9]{1,16}$/.test(id)) p.duelle[id] = 1; });
    WELTEN.forEach(w => {
      const r = objekt(objekt(roh.welten)[w]), W = leereWelt();
      const rr = objekt(r.runden);
      W.runden = { tag: zahl(rr.tag), duell: zahl(rr.duell), endlos: zahl(rr.endlos) };
      W.tiefsteM = zahl(r.tiefsteM, 7000); W.gesamtM = zahl(r.gesamtM); W.fragen = zahl(r.fragen); W.korr = zahl(r.korr);
      STUFEN.forEach(s => { W.stufen[s] = zahl(objekt(r.stufen)[s]); });
      Object.keys(objekt(r.kats)).slice(0, 500).forEach(k => { W.kats[String(k).slice(0, 60)] = zahl(r.kats[k]) || 1; });
      Object.keys(objekt(r.tage)).slice(0, 100000).forEach(nr => {
        const n = parseInt(nr, 10);
        if (n >= 1 && n < 100000 && r.tage[nr] != null) W.tage[n] = zahl(r.tage[nr], 7000);
      });
      const pu = new Set();
      (Array.isArray(r.puenkt) ? r.puenkt : []).forEach(n => { n = parseInt(n, 10); if (n >= 1 && n < 100000) pu.add(n); });
      W.puenkt = [...pu].sort((a, b) => a - b);
      zaehlK[w] = 0; zaehlT[w] = 0;
      Object.keys(objekt(r.sammlung)).slice(0, 20000).forEach(id => {
        if (!/^[a-z0-9]{1,16}$/.test(id)) return;
        const s = objekt(r.sammlung[id]), eintrag = { k: [], t: [] };
        ["k", "t"].forEach(st => {
          const gesehen = new Set();
          (Array.isArray(s[st]) ? s[st] : []).slice(0, 300).forEach(a => {
            if (typeof a !== "string" || !a || a.length > 120) return;
            const n = norm(a);
            if (!n || gesehen.has(n)) return;
            gesehen.add(n); eintrag[st].push(a);
          });
        });
        if (eintrag.k.length || eintrag.t.length) {
          W.sammlung[id] = eintrag; zaehlK[w] += eintrag.k.length; zaehlT[w] += eintrag.t.length;
        }
      });
      p.welten[w] = W;
    });
    return p;
  }

  /* Zwei Tabs können gleichzeitig spielen. Deshalb liest jedes Ereignis den Speicher frisch, bevor es zählt
     und schreibt (lesen → ändern → schreiben läuft ohne Unterbrechung). Damit das billig bleibt, merken wir
     uns den zuletzt gelesenen/geschriebenen Text: Ist er unverändert, gilt der Zwischenspeicher weiter.
     Klappt das Schreiben nicht (Speicher voll/gesperrt), bleibt cacheRoh beim alten Stand – dann zählt
     wenigstens diese Seite im Arbeitsspeicher weiter, statt bei jedem Ereignis von vorn anzufangen. */
  const ROH_KEY = "krilliarde:" + SCHLUESSEL;
  let cache = null, cacheRoh = null, gesperrt = false;
  function rohLesen() { try { return localStorage.getItem(ROH_KEY); } catch (e) { return null; } }
  function lade() {
    const roh = rohLesen();
    if (cache && roh === cacheRoh) return cache;
    let obj = null;
    try { obj = JSON.parse(roh); } catch (e) { obj = null; }
    cacheRoh = roh;
    cache = bereinige(obj);
    if (!obj || typeof obj !== "object" || obj.v !== 1) {
      uebernehmeAlt(cache);
      speichere();
    }
    return cache;
  }
  function speichere() {
    if (!cache || gesperrt) return;
    const text = JSON.stringify(cache);
    try { localStorage.setItem(ROH_KEY, text); cacheRoh = text; } catch (e) { /* voll oder gesperrt */ }
  }

  /* ---------------- Zählen ---------------- */
  // eine beantwortete Frage verbuchen (live oder aus altem Spielstand)
  function antwortZaehlen(p, welt, frage, stufe, anzeige, korrigiert) {
    const W = p.welten[welt];
    if (!STUFEN.includes(stufe)) stufe = "nix";
    W.fragen++; W.stufen[stufe]++;
    if (korrigiert) W.korr++;
    if (stufe === "nix" || !anzeige) return;
    if (frage && frage.kat) {
      const kat = String(frage.kat).slice(0, 60);
      if (W.kats[kat] || Object.keys(W.kats).length < 500) W.kats[kat] = (W.kats[kat] || 0) + 1;
    }
    sammle(p, welt, frage, stufe, anzeige);
  }
  // seltene Antwort (zwei oberste Stufen) in die Sammlung legen; gibt true zurück, wenn sie neu war
  function sammle(p, welt, frage, stufe, anzeige) {
    if ((stufe !== "krill" && stufe !== "tief") || !anzeige || !frage || !/^[a-z0-9]{1,16}$/.test(String(frage.id))) return false;
    const W = p.welten[welt], feld = stufe === "krill" ? "k" : "t";
    const e = W.sammlung[frage.id] || (W.sammlung[frage.id] = { k: [], t: [] });
    const n = norm(anzeige);
    if (!n || e[feld].some(a => norm(a) === n)) return false;
    e[feld].push(String(anzeige).slice(0, 120));
    if (stufe === "krill") zaehlK[welt]++; else zaehlT[welt]++;
    return true;
  }

  // Serie neu berechnen und längste merken
  function tageMenge(p) {
    const set = new Set();
    WELTEN.forEach(w => p.welten[w].puenkt.forEach(n => set.add(n)));
    return set;
  }
  function serieBerechnen(p) {
    const set = tageMenge(p), heute = K.heuteNummer();
    const heuteGespielt = set.has(heute);
    const start = heuteGespielt ? heute : (set.has(heute - 1) ? heute - 1 : 0);
    let aktuell = 0;
    while (start && set.has(start - aktuell)) aktuell++;
    // längste Reihe überhaupt
    const tage = [...set].sort((a, b) => a - b);
    let best = 0, lauf = 0, vor = -5;
    tage.forEach(n => { lauf = n === vor + 1 ? lauf + 1 : 1; vor = n; if (lauf > best) best = lauf; });
    const laengste = Math.max(p.laengste, best, aktuell);
    return { aktuell, laengste, heuteGespielt };
  }

  // verbucht eine fertige Runde; gibt null zurück, wenn sie schon gezählt war
  function rundeAnrechnen(p, r) {
    const W = p.welten[r.welt], m = zahl(r.m, 7000);
    if (r.modus === "tag") {
      if (!(r.nr >= 1) || W.tage[r.nr] !== undefined) return null;
    } else if (r.modus === "duell") {
      const id = String(r.g || "").slice(1);
      if (!id || p.duelle[id]) return null;
      p.duelle[id] = 1;
    }
    const modus = r.modus === "tag" || r.modus === "duell" ? r.modus : "endlos";
    const vorher = W.runden.tag + W.runden.duell + W.runden.endlos;
    const info = { erste: vorher === 0, rekord: vorher > 0 && m > W.tiefsteM };
    W.runden[modus]++;
    W.gesamtM += m;
    if (m > W.tiefsteM) W.tiefsteM = m;
    if (modus === "tag") {
      W.tage[r.nr] = m;
      if (r.puenktlich && !W.puenkt.includes(r.nr)) { W.puenkt.push(r.nr); W.puenkt.sort((a, b) => a - b); }
    }
    p.laengste = serieBerechnen(p).laengste;
    return info;
  }

  /* ---------------- Erfolge ---------------- */
  const sumW = (p, f) => WELTEN.reduce((s, w) => s + f(p.welten[w], w), 0);
  const rundenGesamt = p => sumW(p, W => W.runden.tag + W.runden.duell + W.runden.endlos);
  const stufeGesamt = (p, s) => sumW(p, W => W.stufen[s]);
  const tiefste = p => Math.max(p.welten.meer.tiefsteM, p.welten.mine.tiefsteM);
  const katsGesamt = p => new Set([].concat(Object.keys(p.welten.meer.kats), Object.keys(p.welten.mine.kats))).size;
  const krillGefunden = p => zaehlK.meer + zaehlK.mine;

  // Fortschritt-Helfer: [aktuell, ziel]
  const fz = (ist, ziel) => [Math.min(ist, ziel), ziel];
  const ERFOLGE = [
    { id: "erster-tauchgang", symbol: "🤿", name: "Nasse Füße", text: "Beende deinen ersten Tauchgang (egal welcher Modus).",
      test: p => rundenGesamt(p) >= 1 },
    { id: "erste-krill", symbol: "🦐", name: "Krill gesichtet", text: "Finde deine erste Antwort der seltensten Stufe.",
      test: p => stufeGesamt(p, "krill") >= 1 },
    { id: "sammler-10", symbol: "📒", name: "Krümelsammler", text: "Sammle 10 verschiedene Antworten der seltensten Stufe.",
      test: p => krillGefunden(p) >= 10, fort: p => fz(krillGefunden(p), 10) },
    { id: "sammler-50", symbol: "🗃️", name: "Krill-Archivar", text: "Sammle 50 verschiedene Antworten der seltensten Stufe.",
      test: p => krillGefunden(p) >= 50, fort: p => fz(krillGefunden(p), 50) },
    { id: "sammler-150", symbol: "🏛️", name: "Kurator der Tiefe", text: "Sammle 150 verschiedene Antworten der seltensten Stufe.",
      test: p => krillGefunden(p) >= 150, fort: p => fz(krillGefunden(p), 150) },
    { id: "abyssal", symbol: "🌑", name: "Abyssal-Anhänger", text: "Erreiche in einer Runde mindestens 4.000 Meter (Blöcke).",
      test: p => tiefste(p) >= 4000, fort: p => fz(tiefste(p), 4000) },
    { id: "hadal", symbol: "🕳️", name: "Hadal-Held", text: "Erreiche in einer Runde mindestens 6.000 Meter (Blöcke).",
      test: p => tiefste(p) >= 6000, fort: p => fz(tiefste(p), 6000) },
    { id: "perfekt", symbol: "💎", name: "Mr. Perfekt", text: "Hol in einer Runde genau 7.000: sieben Mal die seltenste Stufe.",
      test: p => tiefste(p) >= 7000 },
    { id: "sauber", symbol: "✨", name: "Sauber geblieben", text: "Beende eine Runde ganz ohne Plankton, Besserwisser und „Luft alle“.",
      test: (p, c) => !!(c.runde && c.runde.antworten.length >= 7 && c.runde.antworten.every(a => !["plankton", "besser", "nix"].includes(a.stufe))) },
    { id: "luft-alle", symbol: "🫧", name: "Totalausfall", text: "Beende eine Runde mit siebenmal „Luft alle“. Respekt, irgendwie.", geheim: true,
      test: (p, c) => !!(c.runde && c.runde.antworten.length >= 7 && c.runde.antworten.every(a => a.stufe === "nix")) },
    { id: "besserwisser-5", symbol: "🤓", name: "Klugscheißer", text: "Gib insgesamt 5 Besserwisser-Antworten ab.",
      test: p => stufeGesamt(p, "besser") >= 5, fort: p => fz(stufeGesamt(p, "besser"), 5) },
    { id: "serie-3", symbol: "🔥", name: "Warmgetaucht", text: "Spiele 3 Tage in Folge einen Tagesgang an seinem eigenen Tag.",
      test: p => p.laengste >= 3, fort: p => fz(p.laengste, 3) },
    { id: "serie-7", symbol: "📆", name: "Wochenroutine", text: "Halte eine Serie von 7 Tagen.",
      test: p => p.laengste >= 7, fort: p => fz(p.laengste, 7) },
    { id: "serie-30", symbol: "🗓️", name: "Monatsmonster", text: "Halte eine Serie von 30 Tagen.",
      test: p => p.laengste >= 30, fort: p => fz(p.laengste, 30) },
    { id: "serie-100", symbol: "🏆", name: "Hundert Tage Tiefe", text: "Halte eine Serie von 100 Tagen. Geh mal an die frische Luft.",
      test: p => p.laengste >= 100, fort: p => fz(p.laengste, 100) },
    { id: "beide-welten", symbol: "🌍", name: "Zwei-Welten-Taucher", text: "Spiele am selben Tag den Tagesgang in Krilliarde und in Krillmirade.",
      test: p => { const m = new Set(p.welten.meer.puenkt); return p.welten.mine.puenkt.some(n => m.has(n)); } },
    { id: "tag-meer-10", symbol: "🌊", name: "Stammtaucher", text: "Beende 10 Tagesgänge in Krilliarde.",
      test: p => p.welten.meer.runden.tag >= 10, fort: p => fz(p.welten.meer.runden.tag, 10) },
    { id: "tag-mine-10", symbol: "⛏️", name: "Stammgräber", text: "Beende 10 Tagesgänge in Krillmirade.",
      test: p => p.welten.mine.runden.tag >= 10, fort: p => fz(p.welten.mine.runden.tag, 10) },
    { id: "duell-1", symbol: "⚔️", name: "Herausforderer", text: "Beende dein erstes Duell.",
      test: p => sumW(p, W => W.runden.duell) >= 1 },
    { id: "sieg", symbol: "🥇", name: "Platz an der Sonne", text: "Gewinne ein Duell oder einen Tagesgang gegen mindestens einen Freund.",
      test: (p, c) => !!c.gewonnen },
    { id: "themenrunde", symbol: "🎯", name: "Spezialist", text: "Beende eine Themenrunde.",
      test: (p, c) => !!(c.runde && c.runde.kats && c.runde.kats.length) },
    { id: "archiv", symbol: "🕰️", name: "Zeitreisender", text: "Spiele einen Tagesgang aus dem Archiv nach.",
      test: (p, c) => !!c.archiv },
    { id: "blitz", symbol: "⚡", name: "Blitzmerker", text: "Finde eine Antwort der Stufe Rarität oder besser in unter 4 Sekunden.",
      test: (p, c) => c.dt != null && c.dt < 4000 && ["rar", "tief", "krill"].includes(c.stufe) },
    { id: "letzte-sekunden", symbol: "⏱️", name: "Auf den letzten Drücker", text: "Gib eine richtige Antwort in den letzten 3 Sekunden ab.",
      test: (p, c) => c.dt != null && !!c.eintrag && c.dt >= (K.SEKUNDEN - 3) * 1000 && c.dt <= K.SEKUNDEN * 1000 + 500 },
    { id: "autokorrektur", symbol: "🛟", name: "Tippfehler-Retter", text: "Lass dir 10 Antworten von der Autokorrektur retten.",
      test: p => sumW(p, W => W.korr) >= 10, fort: p => fz(sumW(p, W => W.korr), 10) },
    { id: "allrounder", symbol: "🧭", name: "Allrounder", text: "Beantworte Fragen aus 20 verschiedenen Kategorien.",
      test: p => katsGesamt(p) >= 20, fort: p => fz(katsGesamt(p), 20) },
    { id: "fragen-50", symbol: "📝", name: "Warmgeraten", text: "Beantworte 50 Fragen.",
      test: p => sumW(p, W => W.fragen) >= 50, fort: p => fz(sumW(p, W => W.fragen), 50) },
    { id: "fragen-250", symbol: "🧠", name: "Quizmaschine", text: "Beantworte 250 Fragen.",
      test: p => sumW(p, W => W.fragen) >= 250, fort: p => fz(sumW(p, W => W.fragen), 250) },
    { id: "fragen-1000", symbol: "🐙", name: "Tausendsassa", text: "Beantworte 1.000 Fragen.",
      test: p => sumW(p, W => W.fragen) >= 1000, fort: p => fz(sumW(p, W => W.fragen), 1000) },
    { id: "nachteule", symbol: "🌙", name: "Nachteule", text: "Beantworte nachts zwischen 0 und 4 Uhr eine Frage.", geheim: true,
      test: (p, c) => c.nacht === true },
    { id: "dreifach", symbol: "🎰", name: "Dreifach-Krill", text: "Finde in einer Runde dreimal die seltenste Stufe.",
      test: (p, c) => !!(c.runde && c.runde.antworten.filter(a => a.stufe === "krill").length >= 3) },
    // Fischzug / Goldrausch (js/fischzug.js): c.fz = { anzahl, meter, krill, gewonnen }
    { id: "fz-erster", symbol: "🎣", name: "Petri Heil", text: "Beende deinen ersten Fischzug.",
      test: (p, c) => !!c.fz },
    { id: "fz-15", symbol: "🧺", name: "Volles Netz", text: "Hol in einem Fischzug 15 Antworten.",
      test: (p, c) => !!(c.fz && c.fz.anzahl >= 15) },
    { id: "fz-krill-3", symbol: "🍤", name: "Krillschwarm", text: "Finde in einem Fischzug dreimal die seltenste Stufe.",
      test: (p, c) => !!(c.fz && c.fz.krill >= 3) },
    { id: "fz-leer", symbol: "🥾", name: "Alter Stiefel", text: "Beende einen Fischzug, ohne dass etwas im Netz landet.", geheim: true,
      test: (p, c) => !!(c.fz && c.fz.anzahl === 0) }
  ];
  const ERFOLG = {}; ERFOLGE.forEach(e => { ERFOLG[e.id] = e; });

  /* Anzeige der Erfolge: Name und Text richten sich nach Welt und Skin (nur die Anzeige – IDs und Bedingungen
     bleiben, gespeicherte Spielstände ändern sich nicht). Ohne Eintrag hier gilt Name/Text von oben. */
  const sn = (welt, stufe) => (K.ui && K.ui.stufeName ? K.ui.stufeName(stufe, welt) : stufe);
  const zonenVon = welt => (K.ui && K.ui.zonen ? K.ui.zonen(welt) : K.welt(welt).zonen);
  const zahlM = (n, welt) => deZahl(n) + (welt === "mine" ? " Blöcken" : " m");
  const aktWelt = () => gueltigeWelt(K.ui && K.ui.welt ? K.ui.welt() : document.body.dataset.welt);
  const ZONEN_NAMEN = { // Erfolge für Zone 4 und 5, je nach Skin-Art und Welt
    "meer/tiefe": ["Abyssal-Anhänger", "Hadal-Held"], "mine/tiefe": ["Lavaseen-Schwimmer", "Grundgestein-Knacker"],
    "meer/weite": ["Fernkämpfer", "Weltkarten-Sprenger"], "mine/weite": ["Weitschütze", "Far-Lands-Pfeil"],
    "meer/hoehe": ["Weltraumfan", "Mondfahrer"], "mine/hoehe": ["Höhenbauer", "Weltall-Baumeister"]
  };
  const ANZEIGE = {
    "erster-tauchgang": (w, tx) => ({ name: w === "mine" ? "Erster Spatenstich" : "Nasse Füße", text: `Beende ${tx.ersteRunde} (egal welcher Modus).` }),
    "sammler-150": (w, tx, sk) => (sk.art === "tiefe" ? {} : { name: "Kurator der Seltenheiten" }),
    "abyssal": (w, tx, sk) => zonenErfolg(w, sk, 3, 4000),
    "hadal": (w, tx, sk) => zonenErfolg(w, sk, 4, 6000),
    "sauber": w => ({ text: `Beende eine Runde ganz ohne „${sn(w, "plankton")}“, „${sn(w, "besser")}“ und „${sn(w, "nix")}“.` }),
    "luft-alle": w => ({ text: `Beende eine Runde mit siebenmal „${sn(w, "nix")}“. Respekt, irgendwie.` }),
    "besserwisser-5": w => ({ text: `Gib insgesamt 5 Antworten der Stufe „${sn(w, "besser")}“ ab.` }),
    "serie-3": (w, tx) => ({ name: "Warm" + tx.getan }),
    "serie-100": (w, tx) => ({ name: "Hundert Tage " + tx.mass }),
    "beide-welten": (w, tx) => ({ name: "Zwei-Welten-" + tx.person }),
    "blitz": w => ({ text: `Finde eine Antwort der Stufe „${sn(w, "rar")}“ oder besser in unter 4 Sekunden.` }),
    "fz-erster": w => (w === "mine" ? { name: "Glück auf", text: "Beende deinen ersten Goldrausch." } : {}),
    "fz-15": w => (w === "mine" ? { name: "Volle Lore", text: "Hol in einem Goldrausch 15 Antworten." } : {}),
    "fz-krill-3": w => ({ text: `Finde in einem ${fzName(w)} dreimal die Stufe „${sn(w, "krill")}“.` }),
    "fz-leer": w => (w === "mine" ? { name: "Taubes Gestein", text: "Beende einen Goldrausch, ohne dass etwas in der Lore landet." } : {})
  };
  const fzName = w => (K.fischzug ? K.fischzug.texte(w).name : "Fischzug");
  function zonenErfolg(w, sk, idx, ab) {
    const z = zonenVon(w)[idx], n = ZONEN_NAMEN[w + "/" + sk.art] || ZONEN_NAMEN["meer/tiefe"];
    return { name: n[idx - 3], text: `Erreiche in einer Runde die Zone „${z.name}“ (ab ${zahlM(ab, w)}).` };
  }
  // Die Stammspieler-Erfolge gehören zu einer festen Welt, alle anderen zeigen die gerade gespielte
  const ERFOLG_WELT = { "tag-meer-10": "meer", "tag-mine-10": "mine" };
  function erfolgAnzeige(e, welt) {
    const w = ERFOLG_WELT[e.id] || gueltigeWelt(welt || aktWelt());
    let a = {};
    try {
      if (e.id === "tag-meer-10" || e.id === "tag-mine-10") a = { name: "Stamm" + K.ui.texte(w).person.toLowerCase() };
      else if (ANZEIGE[e.id] && K.ui && K.ui.texte) a = ANZEIGE[e.id](w, K.ui.texte(w), K.ui.skin(w)) || {};
    } catch (err) { a = {}; }
    return { name: a.name || e.name, text: a.text || e.text };
  }

  // prüft alle noch gesperrten Erfolge; gibt die neu freigeschalteten zurück
  function pruefeErfolge(p, ctx) {
    const neu = [];
    ERFOLGE.forEach(e => {
      if (p.erfolge[e.id]) return;
      let ok = false;
      try { ok = !!e.test(p, ctx || {}); } catch (err) { ok = false; }
      if (ok) { p.erfolge[e.id] = Date.now(); neu.push(e); }
    });
    return neu;
  }

  /* ---------------- Info pro Runde (nur im Speicher) ---------------- */
  const rundenInfo = new WeakMap();
  const gezaehlt = new WeakSet();
  function infoVon(runde) {
    let i = rundenInfo.get(runde);
    if (!i) { i = { erste: false, rekord: false, neu: [], ton: false, startTag: 0, frisch: false }; rundenInfo.set(runde, i); }
    return i;
  }
  let frageStart = null;

  /* ---------------- Alte Spielstände übernehmen ---------------- */
  function uebernehmeAlt(p) {
    try {
      if (!K.init) return;
      K.init();
      const heute = K.heuteNummer();
      const aufnehmen = (g, welt, st, modus, nr) => {
        if (!st || !st.fertig || !Array.isArray(st.antworten) || !st.antworten.length) return;
        let fragen = null;
        try { fragen = K.fragenVon(g); } catch (e) { fragen = null; }
        const antworten = st.antworten.map(a => ({ eingabe: String(objekt(a).eingabe || ""), anzeige: String(objekt(a).anzeige || ""), stufe: STUFEN.includes(objekt(a).stufe) ? a.stufe : "nix" }));
        const m = antworten.reduce((s, a) => s + K.meter(K.STUFEN[a.stufe].pts), 0);
        const info = rundeAnrechnen(p, { modus, welt, nr, g, m, puenktlich: modus === "tag" && nr <= heute });
        if (!info) return;
        antworten.forEach((a, i) => antwortZaehlen(p, welt, fragen && fragen[i], a.stufe, a.anzeige, false));
        pruefeErfolge(p, { typ: "runde", runde: { modus, nr, antworten, kats: [] }, alt: true });
      };
      WELTEN.forEach(welt => {
        const praefix = welt === "mine" ? "mtag:" : "tag:";
        K.speicher.schluessel(praefix).forEach(k => {
          const nr = parseInt(k.slice(praefix.length), 10);
          if (nr >= 1 && nr <= heute) aufnehmen(K.tagGruppe(welt, nr), welt, K.speicher.lies(k), "tag", nr);
        });
      });
      K.speicher.schluessel("duell:").forEach(k => {
        const id = k.slice("duell:".length), g = "d" + id;
        let welt = "meer";
        try { welt = gueltigeWelt(K.weltVon(g)); } catch (e) { /* meer */ }
        aufnehmen(g, welt, K.speicher.lies(k), "duell", null);
      });
      p.laengste = serieBerechnen(p).laengste;
      pruefeErfolge(p, { alt: true });
    } catch (e) {
      if (window.console) console.error("Logbuch: Übernahme alter Spielstände fehlgeschlagen:", e);
    }
  }

  /* ---------------- Ereignisse ---------------- */
  K.an("frage", d => {
    frageStart = { runde: d.runde, nr: d.nr, t: performance.now() };
    // an welchem Tag lief die Runde zuerst? (Tagesgang vor Mitternacht begonnen, danach beendet = pünktlich)
    if (d.runde) { const i = infoVon(d.runde); if (!i.startTag) i.startTag = K.heuteNummer(); }
  });

  K.an("antwort", d => {
    const p = lade(), r = d.runde || {}, frage = d.frage || {};
    const welt = gueltigeWelt(r.welt || frage.welt);
    const stufe = STUFEN.includes(d.stufe) ? d.stufe : "nix";
    let dt = null;
    if (!d.nachgeholt && frageStart && frageStart.runde === d.runde && frageStart.nr === d.nr) dt = performance.now() - frageStart.t;
    const eintrag = d.eintrag || null;
    antwortZaehlen(p, welt, frage, stufe, eintrag ? eintrag.anzeige : "", !!d.korrigiert);
    const stunde = new Date().getHours();
    const neu = pruefeErfolge(p, { typ: "antwort", dt, stufe, eintrag, runde: null, nacht: !d.nachgeholt && stunde >= 0 && stunde < 4 });
    speichere();
    meldeNeu(r, neu, welt);
  });

  K.an("rundeFertig", d => {
    const r = d.runde;
    if (!r || gezaehlt.has(r)) return;
    gezaehlt.add(r);
    const p = lade(), welt = gueltigeWelt(r.welt);
    const antworten = Array.isArray(r.antworten) ? r.antworten : [];
    const m = Number.isFinite(d.meter) ? d.meter : antworten.reduce((s, a) => s + K.meter(K.STUFEN[a.stufe] ? K.STUFEN[a.stufe].pts : 0), 0);
    const i = infoVon(r);
    const puenktlich = r.modus === "tag" && (r.nr === K.heuteNummer() || r.nr === i.startTag);
    const info = rundeAnrechnen(p, { modus: r.modus, welt, nr: r.nr, g: r.g, m, puenktlich });
    if (!info) return;
    i.erste = info.erste; i.rekord = info.rekord;
    const neu = pruefeErfolge(p, { typ: "runde", runde: { modus: r.modus, nr: r.nr, antworten, kats: r.kats || [] }, archiv: r.modus === "tag" && !puenktlich });
    speichere();
    meldeNeu(r, neu, welt);
  });

  K.an("ergebnis", d => {
    const r = d.runde;
    if (!r) return;
    const p = lade(), welt = gueltigeWelt(r.welt), i = infoVon(r);
    // Auch beim Wiederöffnen gewollt: Freunde schicken ihre Ergebnisse oft erst später, dann führst du eben jetzt.
    if (d.gewonnen) {
      const neu = pruefeErfolge(p, { typ: "ergebnis", gewonnen: true });
      if (neu.length) { speichere(); meldeNeu(r, neu, welt); }
    }
    // Dieselbe Runde wird neu gezeichnet (Endlos → Duell): Abzeichen der frischen Runde bleiben stehen.
    if (d.frisch) i.frisch = true;
    zeichneErgebnis(p, r, i, welt, i.frisch);
  });

  K.an("start", d => { zeichneStart(d.welt); });
  K.an("welt", d => { zeichneStart(d.welt); });

  // Fischzug / Goldrausch: zählt nicht in die Rundenstatistik, aber seltene Funde wandern in die Sammlung
  K.an("fischzug", d => {
    const p = lade(), welt = gueltigeWelt(d.welt), funde = Array.isArray(d.funde) ? d.funde : [];
    funde.forEach(f => { if (f && STUFEN.includes(f.stufe)) sammle(p, welt, d.frage, f.stufe, f.anzeige); });
    // (ein gewonnener Fischzug zählt nicht für „Platz an der Sonne“ – der gehört Duell und Tagesgang)
    const neu = pruefeErfolge(p, { typ: "fischzug",
      fz: { anzahl: funde.length, meter: zahl(d.meter), krill: funde.filter(f => f && f.stufe === "krill").length, gewonnen: !!d.gewonnen } });
    speichere();
    meldeNeu(null, neu, welt);
  });

  function meldeNeu(runde, neu, welt) {
    if (!neu.length) return;
    if (runde) { const i = infoVon(runde); neu.forEach(e => i.neu.push(e.id)); }
    neu.forEach(e => banner(e, welt));
  }

  /* ---------------- Erfolgs-Banner ----------------
     Warteschlange, ein Banner nach dem anderen. Der Zonen-Banner der Grafik (#zonenBanner, gleiche Stelle)
     hat Vorrang: Kommt „zone“, pausieren wir ZONEN_PAUSE ms (und solange er noch sichtbar ist). Ein gerade
     sichtbarer Erfolg wird ausgeblendet und danach für die Restzeit (mind. 2 s) noch einmal gezeigt. */
  const ZONEN_PAUSE = 3200, REST_MIN = 2000;
  const warteschlange = [];
  let bannerEl = null, bannerTimer = null, bannerAktiv = false, sperreBis = 0, aktuell = null, warteZone = 0;
  function bannerBauen() {
    if (bannerEl || !document.body) return;
    bannerEl = document.createElement("div");
    bannerEl.id = "erfolgBanner";
    bannerEl.className = "pf-banner pf-aus";
    bannerEl.setAttribute("role", "status");
    bannerEl.setAttribute("aria-live", "polite");
    bannerEl.addEventListener("click", () => { aktuell = null; naechstesBanner(); });
    // Wegtippen darf den Fokus nicht aus dem Eingabefeld nehmen (sonst klappt am Handy die Tastatur zu)
    bannerEl.addEventListener("mousedown", ev => ev.preventDefault());
    document.body.appendChild(bannerEl);
  }
  function banner(e, welt) {
    bannerBauen();
    warteschlange.push({ e, welt, ms: BANNER_MS, ton: false });
    if (!bannerAktiv) naechstesBanner();
  }
  const zonenBannerSichtbar = () => { const z = document.getElementById("zonenBanner"); return !!z && z.classList.contains("an"); };
  function naechstesBanner() {
    clearTimeout(bannerTimer);
    if (!bannerEl) { bannerAktiv = false; return; }
    aktuell = null;
    bannerEl.classList.add("pf-aus");
    if (!warteschlange.length) { bannerAktiv = false; warteZone = 0; return; }
    bannerAktiv = true;
    // Zonen-Banner hat Vorrang: erst die Sperre abwarten, dann solange er noch zu sehen ist (höchstens ~3 s)
    const rest = sperreBis - Date.now();
    if (rest > 0) { bannerTimer = setTimeout(naechstesBanner, rest + 20); return; }
    if (zonenBannerSichtbar() && warteZone++ < 15) { bannerTimer = setTimeout(naechstesBanner, 200); return; }
    warteZone = 0;
    const n = aktuell = warteschlange.shift();
    n.seit = Date.now();
    if (warteschlange.length >= 2) n.ms = Math.min(n.ms, 2200);   // lange Schlange (Rundenende): zügiger durch
    const an = erfolgAnzeige(n.e, n.welt);
    bannerEl.innerHTML = `<span class="pf-b-symbol" aria-hidden="true">${n.e.symbol}</span><span class="pf-b-text"><span class="pf-b-kopf">🏅 Erfolg: ${esc(an.name)}</span><span class="pf-b-text2">${esc(an.text)}</span></span>`;
    bannerEl.classList.remove("pf-aus");
    bannerEl.classList.remove("pf-rein"); void bannerEl.offsetWidth; bannerEl.classList.add("pf-rein");
    if (!n.ton) { n.ton = true; try { K.G.ton("erfolg", n.welt); } catch (err) { /* stumm */ } }
    bannerTimer = setTimeout(naechstesBanner, n.ms);
  }
  // Der Kern meldet „zone“ vor dem zugehörigen „antwort“
  K.an("zone", () => {
    sperreBis = Date.now() + ZONEN_PAUSE;
    if (aktuell && bannerEl) {
      aktuell.ms = Math.max(REST_MIN, aktuell.ms - (Date.now() - aktuell.seit));
      warteschlange.unshift(aktuell);
    }
    if (bannerAktiv) naechstesBanner();
  });

  /* ---------------- Startseite ---------------- */
  function zeichneStart(welt) {
    const el = document.getElementById("startProfil");
    if (!el) return;
    welt = gueltigeWelt(welt);
    const p = lade(), s = serieBerechnen(p), W = p.welten[welt];
    // Erfolge, deren Bedingung schon erfüllt ist (z. B. nach dem Einspielen), still nachtragen
    if (pruefeErfolge(p, { alt: true }).length) speichere();
    const runden = W.runden.tag + W.runden.duell + W.runden.endlos;
    let html = "";
    if (s.aktuell >= 1) {
      html += `<button type="button" class="pf-serie" data-reiter="statistik" aria-label="Serie: ${s.aktuell} ${s.aktuell === 1 ? "Tag" : "Tage"}. Logbuch öffnen"><span class="pf-flamme" aria-hidden="true">🔥</span> ${s.aktuell} ${s.aktuell === 1 ? "Tag" : "Tage"}</button>`;
      if (!s.heuteGespielt) html += `<span class="pf-warnung">Heute noch ${esc(weltTexte(welt).tun)}, sonst reißt die Serie!</span>`;
    }
    if (runden > 0 && W.tiefsteM > 0) {
      html += `<span class="pf-rekord-chip">Rekord: <b>${esc(fmt(W.tiefsteM, welt))}</b></span>`;
    }
    el.innerHTML = html ? `<div class="pf-start">${html}</div>` : "";
    const b = el.querySelector(".pf-serie");
    if (b) b.addEventListener("click", () => oeffne("statistik"));
  }
  const fmt = (m, welt) => deZahl(m) + " " + weltDaten(welt).einheit;

  /* ---------------- Ergebnis-Seite ---------------- */
  function abzeichen(klasse, text) {
    const s = document.createElement("span");
    s.className = "pf-abz " + klasse;
    s.textContent = text;
    return s;
  }
  function zeichneErgebnis(p, r, i, welt, frisch) {
    const ziel = document.getElementById("ergExtras");
    if (!ziel) return;
    const box = document.createElement("div");
    box.className = "pf-erg";
    if (frisch) {
      if (i.erste) box.appendChild(abzeichen("pf-erste", "📖 Erster Eintrag im Logbuch"));
      else if (i.rekord) box.appendChild(abzeichen("pf-rekord", "🏅 Neuer Rekord!"));
      if (i.rekord && !i.ton) { i.ton = true; try { K.G.ton("rekord", welt); } catch (e) { /* stumm */ } }
    }
    if (r.modus === "tag") {
      const s = serieBerechnen(p);
      if (s.aktuell >= 1) box.appendChild(abzeichen(frisch ? "pf-serie-abz" : "pf-serie-abz pf-leise", `🔥 Serie: ${s.aktuell} ${s.aktuell === 1 ? "Tag" : "Tage"}`));
    }
    if (frisch) {
      i.neu.forEach(id => { const e = ERFOLG[id]; if (e) box.appendChild(abzeichen("pf-erfolg-abz", `${e.symbol} ${erfolgAnzeige(e, welt).name}`)); });
    }
    if (box.childNodes.length) ziel.appendChild(box);
  }

  /* ---------------- Öffentliche Schnittstelle ---------------- */
  function erfolgeListe() {
    const p = lade();
    return ERFOLGE.map(e => erfolgAnzeige(e)).map((a, i) => { const e = ERFOLGE[i]; return ({
      id: e.id, name: a.name, beschreibung: a.text, symbol: e.symbol, geheim: !!e.geheim,
      freigeschaltet: p.erfolge[e.id] || null,
      fortschritt: e.fort ? e.fort(p) : null
    }); });
  }
  K.profil = {
    serie() { const s = serieBerechnen(lade()); return { aktuell: s.aktuell, laengste: s.laengste, heuteGespielt: s.heuteGespielt }; },
    erfolge: erfolgeListe,
    oeffne
  };

  /* =======================================================================
     Logbuch-Dialog
     ======================================================================= */
  let dlg = null;
  const zust = { reiter: "statistik", welt: "meer" };
  const REITER = [["statistik", "Statistik"], ["erfolge", "Erfolge"], ["sammlung", "Sammlung"]];
  const poolCache = {};

  function oeffne(reiter) {
    if (!dlg) baueDialog();
    zust.welt = gueltigeWelt(K.ui && K.ui.welt ? K.ui.welt() : document.body.dataset.welt);
    zeigeReiter(REITER.some(r => r[0] === reiter) ? reiter : zust.reiter, false);
    if (dlg.querySelector("#lbSichern").open) fuelleCode(); // noch aufgeklappt vom letzten Mal: der Code dort wäre sonst alt
    if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); } }
    const t = dlg.querySelector('[role="tab"][aria-selected="true"]');
    if (t) t.focus();
    // Andockstelle für andere Module (z. B. die Liste vermisster Antworten aus js/vermisst.js)
    K.melde("logbuch", { host: dlg.querySelector("#lbExtras"), welt: zust.welt });
  }

  function baueDialog() {
    dlg = document.createElement("dialog");
    dlg.id = "logbuch";
    dlg.className = "lb";
    dlg.setAttribute("aria-labelledby", "lbTitel");
    dlg.innerHTML = `
      <div class="lb-kopf"><h2 id="lbTitel">📖 Logbuch</h2><button type="button" class="lb-zu" aria-label="Logbuch schließen">✕</button></div>
      <div class="lb-welten" role="group" aria-label="Welt wählen">
        <button type="button" class="lb-welt" data-welt="meer" aria-pressed="true">🌊 Krilliarde</button>
        <button type="button" class="lb-welt" data-welt="mine" aria-pressed="false">⛏️ Krillmirade</button>
      </div>
      <div class="lb-reiter" role="tablist" aria-label="Bereiche des Logbuchs">
        ${REITER.map(([id, name]) => `<button type="button" role="tab" class="lb-tab" id="lb-tab-${id}" data-reiter="${id}" aria-controls="lb-p-${id}" aria-selected="false" tabindex="-1">${name}</button>`).join("")}
      </div>
      ${REITER.map(([id]) => `<div role="tabpanel" class="lb-panel" id="lb-p-${id}" aria-labelledby="lb-tab-${id}" tabindex="0" hidden></div>`).join("")}
      <details class="lb-sichern" id="lbSichern">
        <summary>💾 Spielstand sichern</summary>
        <div class="lb-sichern-inhalt">
          <p>Dein Spielstand liegt nur in diesem Browser. Mit einem Code ziehst du ihn z. B. vom Handy auf den PC um.</p>
          <h3>Sichern</h3>
          <label class="lb-label" for="lbCode">Dein Code</label>
          <textarea id="lbCode" class="lb-feld" readonly rows="3" spellcheck="false"></textarea>
          <div class="lb-zeile">
            <button type="button" class="btn lb-btn" id="lbKopieren">📋 Kopieren</button>
            <button type="button" class="btn lb-btn" id="lbDatei">⬇️ Als Datei</button>
          </div>
          <h3>Einspielen</h3>
          <label class="lb-label" for="lbImport">Code hier einfügen</label>
          <textarea id="lbImport" class="lb-feld" rows="3" spellcheck="false" placeholder="KRILLIARDE1:…"></textarea>
          <div class="lb-zeile">
            <button type="button" class="btn lb-btn" id="lbDateiKnopf">📂 Datei wählen</button><input type="file" id="lbDateiWahl" accept=".txt,.krill,text/plain" hidden>
            <button type="button" class="btn lb-btn" id="lbPruefen">Einspielen</button>
          </div>
          <div class="lb-rueckfrage versteckt" id="lbRueckfrage" role="alertdialog" aria-labelledby="lbRueckText">
            <p id="lbRueckText"></p>
            <div class="lb-zeile">
              <button type="button" class="btn primaer lb-btn" id="lbJa">Ja, ersetzen</button>
              <button type="button" class="btn lb-btn" id="lbNein">Abbrechen</button>
            </div>
          </div>
          <div class="lb-meldung" id="lbMeldung" role="status" aria-live="polite"></div>
        </div>
      </details>
      <div class="lb-extras" id="lbExtras"></div>`;
    document.body.appendChild(dlg);

    dlg.querySelector(".lb-zu").addEventListener("click", () => dlg.close());
    // Klick auf den Hintergrund schließt; Klicks auf den Innenabstand des Dialogs selbst nicht
    dlg.addEventListener("click", ev => {
      if (ev.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) dlg.close();
    });
    dlg.querySelectorAll(".lb-welt").forEach(b => b.addEventListener("click", () => {
      zust.welt = b.dataset.welt; zeichneWeltschalter(); dirty.statistik = dirty.sammlung = true; zeichnePanel();
    }));
    const liste = dlg.querySelector(".lb-reiter");
    liste.addEventListener("click", ev => { const b = ev.target.closest("[role=tab]"); if (b) zeigeReiter(b.dataset.reiter, true); });
    liste.addEventListener("keydown", ev => {
      const tabs = [...liste.querySelectorAll("[role=tab]")];
      let i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (ev.key === "ArrowRight") i = (i + 1) % tabs.length;
      else if (ev.key === "ArrowLeft") i = (i - 1 + tabs.length) % tabs.length;
      else if (ev.key === "Home") i = 0;
      else if (ev.key === "End") i = tabs.length - 1;
      else return;
      ev.preventDefault();
      zeigeReiter(tabs[i].dataset.reiter, true);
      tabs[i].focus();
    });
    dlg.querySelector("#lbSichern").addEventListener("toggle", ev => { if (ev.target.open) fuelleCode(); });
    dlg.querySelector("#lbKopieren").addEventListener("click", kopiereCode);
    dlg.querySelector("#lbDatei").addEventListener("click", ladeCodeHerunter);
    dlg.querySelector("#lbDateiWahl").addEventListener("change", dateiGewaehlt);
    dlg.querySelector("#lbDateiKnopf").addEventListener("click", () => dlg.querySelector("#lbDateiWahl").click());
    dlg.querySelector("#lbPruefen").addEventListener("click", importPruefen);
    dlg.querySelector("#lbJa").addEventListener("click", importAusfuehren);
    dlg.querySelector("#lbNein").addEventListener("click", () => { zeigeRueckfrage(null); meldung("Abgebrochen. Dein Spielstand bleibt, wie er ist."); });
    dlg.addEventListener("close", () => { zeigeRueckfrage(null); });
  }

  const dirty = { statistik: true, erfolge: true, sammlung: true };
  function zeichneWeltschalter() {
    dlg.querySelectorAll(".lb-welt").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.welt === zust.welt)));
  }
  function zeigeReiter(id, vomNutzer) {
    zust.reiter = id;
    dlg.querySelectorAll("[role=tab]").forEach(t => {
      const an = t.dataset.reiter === id;
      t.setAttribute("aria-selected", String(an)); t.tabIndex = an ? 0 : -1;
    });
    dlg.querySelectorAll("[role=tabpanel]").forEach(pn => { pn.hidden = pn.id !== "lb-p-" + id; });
    dlg.querySelector(".lb-welten").hidden = id === "erfolge";
    zeichneWeltschalter();
    // beim Öffnen immer frisch zeichnen (Daten können sich geändert haben)
    if (!vomNutzer) dirty.statistik = dirty.erfolge = dirty.sammlung = true;
    zeichnePanel();
  }
  function zeichnePanel() {
    const id = zust.reiter, el = dlg.querySelector("#lb-p-" + id);
    if (!dirty[id]) return;
    dirty[id] = false;
    const p = lade();
    try {
      if (id === "statistik") el.innerHTML = statistikHtml(p, zust.welt);
      else if (id === "erfolge") el.innerHTML = erfolgeHtml(p);
      else sammlungZeichnen(p, zust.welt, el);
    } catch (e) {
      el.textContent = "Hoppla, das Logbuch klemmt gerade.";
      if (window.console) console.error("Logbuch:", e);
    }
  }

  /* ---------- Statistik ---------- */
  function statistikHtml(p, welt) {
    const W = p.welten[welt], w = weltDaten(welt), s = serieBerechnen(p);
    const runden = W.runden.tag + W.runden.duell + W.runden.endlos;
    if (!runden && !W.fragen) {
      return `<p class="lb-leer">Noch nichts im Logbuch. ${esc(weltTexte(welt).los)}</p>`;
    }
    const tageNr = Object.keys(W.tage).map(Number).sort((a, b) => a - b);
    const schnitt = tageNr.length ? tageNr.reduce((x, n) => x + W.tage[n], 0) / tageNr.length : 0;
    const kachel = (z, name) => `<div class="lb-kachel"><b>${z}</b><span>${name}</span></div>`;
    let h = `<div class="lb-kacheln">` +
      kachel(deZahl(tageNr.length), tageNr.length === 1 ? "Tagesgang gespielt" : "Tagesgänge gespielt") +
      kachel(deZahl(runden), "Runden gesamt") +
      kachel(`🔥 ${s.aktuell}`, "Serie aktuell") +
      kachel(`🏅 ${s.laengste}`, "Längste Serie") +
      kachel(esc(fmt(W.tiefsteM, welt)), "Beste Runde") +
      kachel(tageNr.length ? esc(fmt(schnitt, welt)) : "–", "Ø Tagesgang") +
      kachel(esc(W.gesamtM >= 1e6 ? (W.gesamtM / 1e6).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " Mio. " + w.einheit : fmt(W.gesamtM, welt)), "Insgesamt") +
      kachel(deZahl(W.fragen), "Fragen beantwortet") +
      `</div><p class="lb-hinweis">Die Serie zählt für beide Welten zusammen.</p>`;

    const max = Math.max(1, ...STUFEN.map(st => W.stufen[st]));
    h += `<h3 class="lb-h">Deine Antworten</h3><ul class="lb-stufen">` + STUFEN.map(st => {
      const sd = K.ui.stufe(st, welt), n = W.stufen[st];
      const anteil = W.fragen ? Math.min(100, Math.round(n / W.fragen * 100)) : 0;
      return `<li><span class="lb-sp">${K.G.sprite(K.G.spriteName(st, welt), 3)}</span>` +
        `<span class="lb-sn" style="color:${sd.farbe}">${esc(K.ui.stufeName(st, welt))}</span>` +
        `<span class="lb-bar" aria-hidden="true"><i style="width:${n ? Math.max(3, Math.round(n / max * 100)) : 0}%;background:${sd.farbe}"></i></span>` +
        `<span class="lb-sz">${deZahl(n)}<small> · ${anteil} %</small></span></li>`;
    }).join("") + `</ul>`;

    if (tageNr.length) {
      const letzte = tageNr.slice(-14);
      h += `<h3 class="lb-h">Die letzten Tagesgänge</h3><ol class="lb-tage" aria-label="Ergebnis pro Tagesgang">` +
        letzte.map(n => {
          const m = W.tage[n], hoch = Math.max(4, Math.round(m / 7000 * 100));
          return `<li title="${esc(weltTexte(welt).tag)} #${n} · ${esc(K.datumVon(n))}: ${esc(fmt(m, welt))}" aria-label="${esc(weltTexte(welt).tag)} ${n}: ${esc(fmt(m, welt))}"><i style="height:${hoch}%"></i><span>${n}</span></li>`;
        }).join("") + `</ol><p class="lb-hinweis">Zahl unter dem Balken = Tagesnummer. Ganz oben wären 7.000.</p>`;
    }
    return h;
  }

  /* ---------- Erfolge ---------- */
  function erfolgeHtml(p) {
    const anz = ERFOLGE.filter(e => p.erfolge[e.id]).length;
    let h = `<p class="lb-zaehler"><b>${anz}</b> / ${ERFOLGE.length} Erfolge</p><ul class="lb-erfolge">`;
    ERFOLGE.forEach(e0 => {
      const e = Object.assign({}, e0, erfolgAnzeige(e0)), ts = p.erfolge[e.id];
      if (ts) {
        h += `<li class="lb-erfolg an"><span class="lb-es" aria-hidden="true">${e.symbol}</span><span class="lb-et"><b>${esc(e.name)}</b><span>${esc(e.text)}</span><small>freigeschaltet am ${esc(new Date(ts).toLocaleDateString("de-DE"))}</small></span></li>`;
      } else if (e.geheim) {
        h += `<li class="lb-erfolg aus geheim"><span class="lb-es" aria-hidden="true">❓</span><span class="lb-et"><b>???</b><span>Geheimer Erfolg. Vielleicht kommst du von selbst drauf.</span></span></li>`;
      } else {
        const f = e.fort ? e.fort(p) : null;
        const bar = f ? `<span class="lb-fort"><span class="lb-bar" aria-hidden="true"><i style="width:${Math.round(f[0] / f[1] * 100)}%"></i></span><small>${deZahl(f[0])} / ${deZahl(f[1])}</small></span>` : "";
        h += `<li class="lb-erfolg aus"><span class="lb-es" aria-hidden="true">${e.symbol}</span><span class="lb-et"><b>${esc(e.name)}</b><span>${esc(e.text)}</span>${bar}</span></li>`;
      }
    });
    return h + `</ul>`;
  }

  /* ---------- Sammlung ---------- */
  // Y: Zahl aller Krill-/Tief-Antworten im aktuellen Pool (einmal berechnen)
  function poolInfo(welt) {
    if (poolCache[welt]) return poolCache[welt];
    const fragen = K.pool(welt, K.aktuelleVersion(welt)), ids = new Set();
    let k = 0, t = 0;
    fragen.forEach(f => {
      ids.add(f.id);
      f.eintraege.forEach(e => { if (e.stufe === "krill") k++; else if (e.stufe === "tief") t++; });
    });
    return (poolCache[welt] = { ids, k, t });
  }

  // gültige Funde pro Frage: nur Antworten, die es im aktuellen Pool noch mit dieser Stufe gibt
  function funde(p, welt) {
    const info = poolInfo(welt), W = p.welten[welt], liste = [];
    let xk = 0, xt = 0;
    Object.keys(W.sammlung).forEach(id => {
      const f = K.NACH_ID && K.NACH_ID.get(id);
      if (!f || f.welt !== welt || !info.ids.has(id)) return;
      const s = W.sammlung[id], eintrag = { f, k: [], t: [] };
      [["k", "krill"], ["t", "tief"]].forEach(([feld, stufe]) => {
        const gueltig = new Set(f.eintraege.filter(e => e.stufe === stufe).map(e => norm(e.anzeige)));
        s[feld].forEach(a => { if (gueltig.has(norm(a))) eintrag[feld].push(a); });
      });
      xk += eintrag.k.length; xt += eintrag.t.length;
      if (eintrag.k.length || eintrag.t.length) liste.push(eintrag);
    });
    return { liste, xk, xt, info };
  }

  function sammlungZeichnen(p, welt, el) {
    const { liste, xk, xt, info } = funde(p, welt), w = weltDaten(welt);
    const sk = K.ui.stufe("krill", welt), st = K.ui.stufe("tief", welt);
    // Stufennamen folgen dem Skin; ohne eigenen Skin-Namen heißt die seltenste Stufe wie die Welt („Krilliarde-Antworten“)
    const eigen = K.ui.skin(welt).stufen || {};
    const nk = eigen.krill ? eigen.krill.name : w.name, nt = K.ui.stufeName("tief", welt);
    const zeile = (sd, x, y, name) => `<div class="lb-samm"><div class="lb-samm-t"><span style="color:${sd.farbe}">${sd.emoji} <b>${deZahl(x)}</b> von ${deZahl(y)} ${esc(name)}-Antworten gefunden</span></div>` +
      `<span class="lb-bar" aria-hidden="true"><i style="width:${y ? Math.max(x ? 2 : 0, Math.round(x / y * 100)) : 0}%;background:${sd.farbe}"></i></span></div>`;
    let h = zeile(sk, xk, info.k, nk) + zeile(st, xt, info.t, nt);
    if (!liste.length) {
      el.innerHTML = h + `<p class="lb-leer">Noch keine Funde. Sobald du Antworten der Stufen „${esc(nk)}“ oder „${esc(nt)}“ findest, landen sie hier.</p>`;
      return;
    }
    const nachKat = {};
    liste.forEach(e => { (nachKat[e.f.kat] = nachKat[e.f.kat] || []).push(e); });
    const kats = Object.keys(nachKat).sort((a, b) => {
      const za = nachKat[a].reduce((s, e) => s + e.k.length + e.t.length, 0), zb = nachKat[b].reduce((s, e) => s + e.k.length + e.t.length, 0);
      return zb - za || a.localeCompare(b, "de");
    });
    h += `<p class="lb-hinweis">Tippe auf eine Kategorie, um die Funde zu sehen.</p><div class="lb-kats">` +
      kats.map((k, i) => {
        const n = nachKat[k].reduce((s, e) => s + e.k.length + e.t.length, 0);
        return `<details class="lb-kat" data-i="${i}"><summary><span class="lb-kat-n">${esc(k)}</span><span class="lb-kat-z">${n}</span></summary><div class="lb-kat-in"></div></details>`;
      }).join("") + `</div>`;
    el.innerHTML = h;
    // Inhalt einer Kategorie erst beim Aufklappen bauen
    el.querySelectorAll(".lb-kat").forEach(d => d.addEventListener("toggle", () => {
      const inhalt = d.querySelector(".lb-kat-in");
      if (!d.open || inhalt.dataset.fertig) return;
      inhalt.dataset.fertig = "1";
      const fragen = nachKat[kats[+d.dataset.i]].slice().sort((a, b) => a.f.text.localeCompare(b.f.text, "de"));
      inhalt.innerHTML = fragen.map(e => `<div class="lb-fr"><div class="lb-fq">${esc(e.f.text)}</div><div class="lb-fa">` +
        e.k.map(a => `<span class="lb-chip" style="color:${sk.farbe};border-color:${sk.farbe}" title="${esc(nk)}">${esc(a)}</span>`).join("") +
        e.t.map(a => `<span class="lb-chip" style="color:${st.farbe};border-color:${st.farbe}" title="${esc(nt)}">${esc(a)}</span>`).join("") +
        `</div></div>`).join("");
    }));
  }

  /* ---------- Spielstand sichern ---------- */
  function utf8Base64(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function base64Utf8(b64) {
    const bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  }
  function alleKeys() {
    const r = [];
    try {
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("krilliarde:")) r.push(k); }
    } catch (e) { /* kein Speicher */ }
    return r;
  }
  function erzeugeCode() {
    const d = {};
    alleKeys().forEach(k => { try { const v = localStorage.getItem(k); if (v != null) { JSON.parse(v); d[k] = v; } } catch (e) { /* kaputte Einträge lassen wir weg */ } });
    K.speicher.fluechtig().forEach(([k, v]) => { d["krilliarde:" + k] = v; }); // Speicher voll: der Code ist dann die Rettung
    return CODE_PRAEFIX + utf8Base64(JSON.stringify({ f: "krilliarde", v: 1, t: Date.now(), d }));
  }
  function meldung(text, fehler) {
    const m = dlg.querySelector("#lbMeldung");
    m.textContent = text; m.classList.toggle("fehler", !!fehler);
  }
  function fuelleCode() {
    try { dlg.querySelector("#lbCode").value = erzeugeCode(); }
    catch (e) { dlg.querySelector("#lbCode").value = ""; meldung("Der Code konnte nicht erzeugt werden.", true); }
  }
  async function kopiereCode() {
    fuelleCode();
    const feld = dlg.querySelector("#lbCode");
    try {
      await navigator.clipboard.writeText(feld.value);
      meldung("Code kopiert. Füg ihn im anderen Browser unter „Einspielen“ ein.");
    } catch (e) {
      feld.focus(); feld.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e2) { /* egal */ }
      meldung(ok ? "Code kopiert. Füg ihn im anderen Browser unter „Einspielen“ ein." : "Kopieren ging nicht. Der Code ist markiert, kopier ihn von Hand.", !ok);
    }
  }
  function ladeCodeHerunter() {
    try {
      const code = erzeugeCode();
      const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "krilliarde-spielstand.txt";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      meldung("Datei „krilliarde-spielstand.txt“ gespeichert.");
    } catch (e) { meldung("Die Datei konnte nicht gespeichert werden.", true); }
  }
  function dateiGewaehlt(ev) {
    const f = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if (!f) return;
    if (f.size > MAX_CODE) { meldung("Die Datei ist zu groß für einen Spielstand.", true); return; }
    const rd = new FileReader();
    rd.onload = () => { dlg.querySelector("#lbImport").value = String(rd.result || ""); importPruefen(); };
    rd.onerror = () => meldung("Die Datei konnte nicht gelesen werden.", true);
    rd.readAsText(f);
  }

  /* Beim Einspielen nur Schlüssel, die das Spiel kennt, und jeden Wert in der Form, die der Kern erwartet.
     Sonst könnte ein manipulierter Code fremde Schlüssel schreiben oder z. B. mit einer Zahl statt
     Stufen-Kürzeln die Startseite abstürzen lassen. Texte werden nur gekürzt; maskiert wird beim Anzeigen. */
  const SCHLUESSEL_RE = /^krilliarde:(ich|welt|ton|profil|themen:(meer|mine)|(tag|mtag):[1-9]\d{0,4}|duell:[a-z0-9]{4,12}|gruppe:([tm][1-9]\d{0,4}|d[a-z0-9]{4,12}))$/;
  const kurz = (x, max) => (typeof x === "string" ? Array.from(x.replace(/[\u0000-\u001f\u007f]/g, "")).slice(0, max).join("") : ""); // nach Zeichen, nicht mitten durch ein Emoji
  const zeitpunkt = x => zahl(x, 1e14) || undefined;
  function saeubereFortschritt(v) {
    v = objekt(v);
    const antworten = (Array.isArray(v.antworten) ? v.antworten : []).slice(0, 20).map(a => {
      a = objekt(a);
      return { eingabe: kurz(a.eingabe, 200), anzeige: kurz(a.anzeige, 120), stufe: STUFEN.includes(a.stufe) ? a.stufe : "nix" };
    });
    const offen = Number.isInteger(v.offen) && v.offen >= 0 && v.offen <= 20 ? v.offen : -1;
    return { antworten, fertig: v.fertig === true, offen };
  }
  function saeubereGruppe(v) {
    v = objekt(v);
    const g = { leute: {} };
    if (Array.isArray(v.q)) g.q = v.q.filter(x => typeof x === "string" && /^[a-z0-9]{1,10}$/.test(x)).slice(0, 20);
    if (v.w === "meer" || v.w === "mine") g.w = v.w;
    if (zeitpunkt(v.erstellt)) g.erstellt = zeitpunkt(v.erstellt);
    if (zeitpunkt(v.zeit)) g.zeit = zeitpunkt(v.zeit);
    if (v.geteilt === true) g.geteilt = true;
    if (Array.isArray(v.kats)) g.kats = v.kats.filter(x => typeof x === "string").slice(0, 200).map(x => kurz(x, 60));
    const leute = objekt(v.leute);
    Object.keys(leute).slice(0, 500).forEach(id => {
      const x = objekt(leute[id]);
      if (!/^[a-z0-9]{4,16}$/.test(id) || typeof x.s !== "string" || !/^[pbsrtkn]{1,20}$/.test(x.s)) return;
      g.leute[id] = { n: kurz(x.n, 20) || "Unbekannt", s: x.s, w: (Array.isArray(x.w) ? x.w : []).slice(0, 20).map(a => kurz(a, 40)) };
    });
    return g;
  }
  // gibt den bereinigten Wert zurück oder undefined (Eintrag wird weggelassen)
  // Andere Module melden ihre Speicher-Schlüssel samt Prüf-Funktion in K.speicherFormate an (js/fischzug.js, js/vermisst.js)
  const fremdFormat = k => {
    const name = k.slice("krilliarde:".length), f = K.speicherFormate;
    return f && Object.prototype.hasOwnProperty.call(f, name) && typeof f[name] === "function" ? f[name] : null;
  };
  function saeubereWert(k, v) {
    const name = k.slice("krilliarde:".length);
    const fremd = fremdFormat(k);
    if (fremd) return fremd(v);
    if (name === "ich") { v = objekt(v); return /^[a-z0-9]{4,16}$/.test(v.id) ? { id: v.id, name: kurz(v.name, 20) } : undefined; }
    if (name === "welt") return v === "meer" || v === "mine" ? v : undefined;
    if (name === "ton") return typeof v === "boolean" ? v : undefined;
    if (name === "profil") { const p = bereinige(v); cache = null; return p; }  // bereinige setzt die Zähler um → danach neu laden
    if (name.startsWith("themen:")) return Array.isArray(v) ? v.filter(x => typeof x === "string").slice(0, 200).map(x => x.slice(0, 60)) : undefined;
    if (name.startsWith("gruppe:")) return saeubereGruppe(v);
    return saeubereFortschritt(v);   // tag:, mtag:, duell:
  }

  // strenge Prüfung: gibt { ok, fehler, daten, anzahl, ignoriert } zurück
  function pruefeCode(eingabe) {
    const nein = fehler => ({ ok: false, fehler });
    if (typeof eingabe === "string" && eingabe.length > MAX_CODE * 2) return nein("Der Code ist zu groß (mehr als etwa 2 MB).");
    const t = String(eingabe || "").replace(/\s+/g, "");
    if (!t) return nein("Da ist noch kein Code.");
    if (t.length > MAX_CODE) return nein("Der Code ist zu groß (mehr als etwa 2 MB).");
    if (!t.startsWith(CODE_PRAEFIX)) return nein("Das ist kein Krilliarde-Code. Er beginnt mit „KRILLIARDE1:“.");
    const b64 = t.slice(CODE_PRAEFIX.length);
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64)) return nein("Der Code ist beschädigt (ungültige Zeichen).");
    let json;
    try { json = base64Utf8(b64); } catch (e) { return nein("Der Code ist beschädigt und lässt sich nicht lesen."); }
    if (json.length > MAX_WERT) return nein("Der Spielstand ist zu groß (mehr als etwa 2 MB).");
    let obj;
    try { obj = JSON.parse(json); } catch (e) { return nein("Der Code ist beschädigt (kein gültiges Format)."); }
    if (!obj || typeof obj !== "object" || Array.isArray(obj) || obj.f !== "krilliarde" || obj.v !== 1) return nein("Der Code gehört nicht zu diesem Spiel oder ist von einer anderen Version.");
    const d = obj.d;
    if (!d || typeof d !== "object" || Array.isArray(d)) return nein("Im Code fehlt der Spielstand.");
    const keys = Object.keys(d);
    if (!keys.length) return nein("Der Code enthält keinen Spielstand.");
    if (keys.length > 5000) return nein("Der Code enthält zu viele Einträge.");
    let summe = 0, ignoriert = 0;
    const daten = {};
    for (const k of keys) {
      const v = d[k];
      if (typeof v !== "string") return nein("Der Code enthält einen kaputten Eintrag.");
      summe += v.length + k.length;
      if (summe > MAX_WERT) return nein("Der Spielstand ist zu groß (mehr als etwa 2 MB).");
      let wert;
      try { wert = JSON.parse(v); } catch (e) { return nein("Der Code enthält einen kaputten Eintrag."); }
      if (!SCHLUESSEL_RE.test(k) && !fremdFormat(k)) { ignoriert++; continue; }   // unbekannt (z. B. aus einer neueren Version): weglassen
      const sauber = saeubereWert(k, wert);
      if (sauber === undefined) { ignoriert++; continue; }
      daten[k] = JSON.stringify(sauber);
    }
    const anzahl = Object.keys(daten).length;
    if (!anzahl) return nein("Der Code enthält keinen brauchbaren Spielstand.");
    return { ok: true, daten, anzahl, ignoriert };
  }

  let wartenderImport = null;
  function zeigeRueckfrage(daten, anzahl, ignoriert) {
    wartenderImport = daten;
    const box = dlg.querySelector("#lbRueckfrage");
    box.classList.toggle("versteckt", !daten);
    if (daten) {
      dlg.querySelector("#lbRueckText").textContent = `Der Code ist gültig (${anzahl} Einträge${ignoriert ? `, ${ignoriert} unbekannte lasse ich weg` : ""}). Das ersetzt den Spielstand in diesem Browser. Wirklich fortfahren?`;
      dlg.querySelector("#lbNein").focus();
    }
  }
  function importPruefen() {
    zeigeRueckfrage(null);
    const r = pruefeCode(dlg.querySelector("#lbImport").value);
    if (!r.ok) { meldung(r.fehler, true); return; }
    meldung("");
    zeigeRueckfrage(r.daten, r.anzahl, r.ignoriert);
  }
  function importAusfuehren() {
    if (!wartenderImport) return;
    const neu = wartenderImport, alt = {};
    alleKeys().forEach(k => { try { alt[k] = localStorage.getItem(k); } catch (e) { /* weiter */ } });
    try {
      gesperrt = true; cache = null;
      Object.keys(alt).forEach(k => localStorage.removeItem(k));
      Object.keys(neu).forEach(k => localStorage.setItem(k, neu[k]));
    } catch (e) {
      // zurückrollen
      try {
        alleKeys().forEach(k => localStorage.removeItem(k));
        Object.keys(alt).forEach(k => { if (alt[k] != null) localStorage.setItem(k, alt[k]); });
      } catch (e2) { /* nichts mehr zu retten */ }
      gesperrt = false;
      zeigeRueckfrage(null);
      meldung("Das Einspielen hat nicht geklappt (Speicher voll oder gesperrt). Dein alter Spielstand ist unverändert.", true);
      return;
    }
    meldung("Spielstand eingespielt. Die Seite lädt neu …");
    setTimeout(() => location.reload(), 350);
  }

  /* ---------------- Knopf auf der Startseite ---------------- */
  // Kachel wie die der anderen Module; dass sie als letzte steht, regelt css/profil.css (order),
  // egal ob extras.js seine Knöpfe vor oder nach uns anhängt.
  function knopf() {
    const ziel = document.getElementById("startExtras");
    if (!ziel || document.getElementById("btnLogbuch")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.id = "btnLogbuch";
    b.innerHTML = `<span class="se-ico" aria-hidden="true">📖</span><span class="se-txt">Logbuch</span>`;
    b.addEventListener("click", () => { try { K.G.ton("klick", K.ui.welt()); } catch (e) { /* stumm */ } oeffne(); });
    ziel.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { knopf(); bannerBauen(); });
  else { knopf(); bannerBauen(); }
})(window.K);
