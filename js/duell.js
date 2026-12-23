/* =========================================================================
   KRILLIARDE – Duelle & Ranglisten (ganz ohne Server)

   Idee: Ergebnisse reisen in Links. Jeder Link enthält alle Ergebnisse,
   die der Absender kennt. Wer einen Link öffnet, übernimmt sie in seinen
   Browser (localStorage). So wächst die Rangliste, je mehr Links in der
   Gruppe herumgehen.

   Gruppen-Schlüssel:  "t12"    = Tagestauchgang #12 (Krilliarde, für alle gleich)
                       "m12"    = Tagesgrabung #12 (Krillmirade, für alle gleich)
                       "dk3x9a" = Duell k3x9a (Zufallsfragen, Fragen-IDs + Welt im Link)
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  /* ---------------- Speicher ---------------- */
  const PRAEFIX = "krilliarde:";
  // Ist der Speicher gesperrt oder voll, liegt das Neueste hier: Dann klappen Runden, Duelle und Links bis zum
  // Schließen der Seite. js/spiel.js sagt dazu einmal Bescheid (speicher.fluechtig).
  const notlager = new Map();
  const speicher = {
    lies(k) { try { return JSON.parse(notlager.has(k) ? notlager.get(k) : localStorage.getItem(PRAEFIX + k)); } catch (e) { return null; } },
    schreib(k, v) {
      const t = JSON.stringify(v);
      if (t === undefined) return;
      try { localStorage.setItem(PRAEFIX + k, t); notlager.delete(k); } catch (e) { notlager.set(k, t); }
    },
    fluechtig: () => [...notlager],   // [[Schlüssel, JSON-Text], …], was nicht dauerhaft gespeichert werden konnte
    schluessel(anfang) {
      const r = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(PRAEFIX + anfang)) r.push(k.slice(PRAEFIX.length));
        }
      } catch (e) { /* kein localStorage */ }
      notlager.forEach((v, k) => { if (k.startsWith(anfang) && !r.includes(k)) r.push(k); });
      return r;
    }
  };
  K.speicher = speicher;

  /* ---------------- Stufen <-> Kürzel ---------------- */
  const CODE = { plankton: "p", besser: "b", schwarm: "s", rar: "r", tief: "t", krill: "k", nix: "n" };
  const STUFE = {};
  Object.keys(CODE).forEach(k => { STUFE[CODE[k]] = k; });
  K.stufeVonCode = c => STUFE[c] || "nix";
  K.codeVonStufe = s => CODE[s] || "n";
  K.meterVonCodes = function (s) {
    let p = 0;
    for (const c of s) p += K.STUFEN[K.stufeVonCode(c)].pts;
    return K.meter(p);
  };

  /* ---------------- Helfer ---------------- */
  const ZEICHEN = "abcdefghijkmnpqrstuvwxyz23456789"; // ohne l, o, 0, 1 (Verwechslungsgefahr)
  function zufallsId(n) {
    const r = new Uint8Array(n);
    window.crypto.getRandomValues(r);
    let s = "";
    r.forEach(x => { s += ZEICHEN[x % ZEICHEN.length]; });
    return s;
  }
  function sauber(s, max) {
    s = String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
    return Array.from(s).slice(0, max).join("").trim(); // nach Zeichen kürzen, nicht mitten durch ein Emoji
  }
  function b64(str) {
    let bin = "";
    new TextEncoder().encode(str).forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64(s) {
    s = String(s).replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/]/g, "");
    while (s.length % 4) s += "=";
    return new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)));
  }

  /* ---------------- Ich (zufällige ID pro Browser + Name) ---------------- */
  K.ich = function () {
    let me = speicher.lies("ich");
    if (!me || typeof me.id !== "string" || !/^[a-z0-9]{4,16}$/.test(me.id)) {
      me = { id: zufallsId(8), name: "" };
      speicher.schreib("ich", me);
    }
    me.name = sauber(me.name, 20);
    return me;
  };
  K.setzeName = function (name) {
    const me = K.ich();
    me.name = sauber(name, 20);
    speicher.schreib("ich", me);
    return me.name;
  };

  /* ---------------- Gruppen ---------------- */
  const G_RE = /^([tm][1-9]\d{0,4}|d[a-z0-9]{4,12})$/;
  K.istGruppe = g => typeof g === "string" && G_RE.test(g);
  K.istTag = g => g[0] === "t" || g[0] === "m";
  K.tagVon = g => parseInt(g.slice(1), 10);
  K.tagGruppe = (weltId, nr) => K.welt(weltId).tagKuerzel + nr;
  K.weltVon = function (g) {
    if (g[0] === "t") return "meer";
    if (g[0] === "m") return "mine";
    const w = K.gruppe(g).w;
    return K.WELTEN[w] ? w : "meer";
  };
  K.fortschrittKey = g => ({ t: "tag:", m: "mtag:", d: "duell:" })[g[0]] + g.slice(1);
  // Gespeicherter Rundenstand in der Form, die das Spiel erwartet – oder null.
  // Kaputte Einträge (z. B. von Hand geänderter Speicher) zählen als „keine Antwort“, statt das Spiel lahmzulegen.
  K.liesFortschritt = function (key) {
    const fs = speicher.lies(key);
    if (!fs || typeof fs !== "object" || !Array.isArray(fs.antworten)) return null;
    fs.antworten = fs.antworten.slice(0, 50).map(a => {
      a = a && typeof a === "object" ? a : {};
      a.eingabe = typeof a.eingabe === "string" ? a.eingabe : "";
      a.anzeige = typeof a.anzeige === "string" ? a.anzeige : "";
      a.stufe = K.STUFEN[a.stufe] ? a.stufe : "nix";
      return a;
    });
    fs.fertig = !!fs.fertig;
    if (typeof fs.offen !== "number") fs.offen = -1;
    return fs;
  };

  K.gruppe = function (g) {
    const gr = speicher.lies("gruppe:" + g);
    const r = gr && typeof gr === "object" ? gr : {};
    if (!r.leute || typeof r.leute !== "object") r.leute = {};
    return r;
  };
  K.speichereGruppe = (g, gr) => speicher.schreib("gruppe:" + g, gr);
  K.merkeGruppe = function (g, extra) {
    const gr = K.gruppe(g);
    Object.assign(gr, extra || {}, { zeit: Date.now() });
    K.speichereGruppe(g, gr);
  };

  // kats: gewählte Themen einer Themenrunde. Bleibt im eigenen Browser (für „Nochmal“ und den Erfolg), nicht im Link.
  K.neuesDuell = function (fragen, fortschritt, weltId, kats) {
    let g;
    do { g = "d" + zufallsId(6); } while (speicher.lies("gruppe:" + g));
    const jetzt = Date.now();
    const gr = { q: fragen.map(f => f.id), w: weltId || "meer", erstellt: jetzt, zeit: jetzt, leute: {} };
    if (Array.isArray(kats) && kats.length) gr.kats = kats.slice();
    K.speichereGruppe(g, gr);
    if (fortschritt) speicher.schreib(K.fortschrittKey(g), fortschritt);
    return g;
  };

  K.fragenVon = function (g) {
    if (K.istTag(g)) return K.tagesFragen(K.tagVon(g), K.weltVon(g));
    const gr = K.gruppe(g);
    if (!Array.isArray(gr.q) || !gr.q.length) return null;
    K.init();
    const fragen = gr.q.map(id => K.NACH_ID.get(id));
    return fragen.every(Boolean) ? fragen : null;
  };

  /* ---------------- Ergebnisse ---------------- */
  K.eigenesErgebnis = function (g) {
    const st = K.liesFortschritt(K.fortschrittKey(g));
    if (!st || !st.fertig) return null;
    const me = K.ich();
    return {
      id: me.id, n: me.name, ich: true,
      s: st.antworten.map(a => K.codeVonStufe(a.stufe)).join(""),
      w: st.antworten.map(a => a.anzeige || "")
    };
  };

  // alle bekannten Ergebnisse, sortiert, mit Platz (gleiche Tiefe = gleicher Platz)
  K.ergebnisse = function (g) {
    const gr = K.gruppe(g), me = K.ich(), liste = [];
    Object.keys(gr.leute).forEach(id => {
      if (id === me.id) return;
      const p = gr.leute[id];
      if (!p || typeof p !== "object" || typeof p.s !== "string") return; // kaputter Eintrag im Speicher
      liste.push({
        id, ich: false,
        n: sauber(p.n, 20) || "Unbekannt",
        s: p.s.slice(0, 50).replace(/[^pbsrtkn]/g, "n"),
        w: (Array.isArray(p.w) ? p.w : []).slice(0, 50).map(v => sauber(v, 40))
      });
    });
    const eigen = K.eigenesErgebnis(g);
    if (eigen) liste.push(eigen);
    liste.forEach(p => { p.m = K.meterVonCodes(p.s); });
    liste.sort((a, b) => b.m - a.m || (a.ich ? -1 : b.ich ? 1 : a.n.localeCompare(b.n, "de")));
    liste.forEach((p, i) => { p.platz = i && liste[i - 1].m === p.m ? liste[i - 1].platz : i + 1; });
    return liste;
  };

  /* ---------------- Links ---------------- */
  K.basisUrl = function () {
    return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : location.href.split(/[?#]/)[0];
  };
  K.link = function (g) {
    const daten = { v: 1, g, e: K.ergebnisse(g).map(p => [p.id, p.n, p.s, p.w]) };
    if (!K.istTag(g)) { const gr = K.gruppe(g); daten.q = gr.q; if (gr.w && gr.w !== "meer") daten.w = gr.w; }
    return K.basisUrl() + "?d=" + b64(JSON.stringify(daten));
  };

  // übernimmt Ergebnisse aus einem Link; gibt {g, neu:[Namen]} zurück oder null, wenn kaputt
  K.empfange = function (code) {
    let d;
    try { d = JSON.parse(unb64(code)); } catch (e) { return null; }
    if (!d || d.v !== 1 || !K.istGruppe(d.g)) return null;
    const g = d.g, gr = K.gruppe(g);
    if (K.istTag(g)) {
      if (K.tagVon(g) > K.heuteNummer() + 1) return null; // +1: Freunde in anderer Zeitzone
    } else {
      const ok = Array.isArray(d.q) && d.q.length >= 1 && d.q.length <= 20 &&
        d.q.every(x => typeof x === "string" && /^[a-z0-9]{1,10}$/.test(x));
      if (!ok) return null;
      if (!Array.isArray(gr.q)) { gr.q = d.q; gr.erstellt = Date.now(); }
      else if (gr.q.join() !== d.q.join()) return null;
      if (!gr.w) gr.w = K.WELTEN[d.w] ? d.w : "meer";
    }
    const anzahl = K.istTag(g) ? K.FRAGEN_PRO_TAG : gr.q.length;
    const me = K.ich(), neu = [];
    (Array.isArray(d.e) ? d.e : []).slice(0, 50).forEach(x => {
      if (!Array.isArray(x)) return;
      const id = x[0], s = x[2];
      if (typeof id !== "string" || !/^[a-z0-9]{4,16}$/.test(id) || id === me.id) return;
      if (typeof s !== "string" || s.length !== anzahl || !/^[pbsrtkn]+$/.test(s)) return;
      const w = (Array.isArray(x[3]) ? x[3] : []).slice(0, anzahl).map(v => sauber(v, 40));
      while (w.length < anzahl) w.push("");
      const alt = gr.leute[id];
      const name = sauber(x[1], 20) || (alt && alt.n) || "Unbekannt";
      if (!alt) neu.push(name);
      gr.leute[id] = { n: name, s, w };
    });
    gr.zeit = Date.now();
    K.speichereGruppe(g, gr);
    return { g, neu };
  };

  /* ---------------- Duell-Liste für die Startseite ---------------- */
  K.duelle = function () {
    return speicher.schluessel("gruppe:d")
      .map(k => k.slice("gruppe:".length))
      .filter(K.istGruppe)
      .map(g => {
        const gr = K.gruppe(g), st = speicher.lies(K.fortschrittKey(g));
        return { g, gr, angefangen: !!(st && st.antworten && st.antworten.length) };
      })
      .filter(x => Array.isArray(x.gr.q) && (x.angefangen || x.gr.geteilt || Object.keys(x.gr.leute).length))
      .sort((a, b) => (b.gr.zeit || 0) - (a.gr.zeit || 0));
  };

  K._duellIntern = { b64, unb64, sauber, zufallsId };
})(window.K);
