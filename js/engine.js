/* =========================================================================
   KRILLIARDE – Spiellogik (ohne Oberfläche)
   Normalisierung, Tippfehler-Toleranz, Seltenheitsstufen, Tagesplan.
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  K.STUFEN = {
    plankton: { name: "Plankton",                 pts: 10,  emoji: "🦠", farbe: "#7bd389", text: "Das hätte jeder gesagt." },
    besser:   { name: "Besserwisser",             pts: 15,  emoji: "🤓", farbe: "#f6d743", text: "Die „ausgefallene“ Antwort, die alle kennen." },
    schwarm:  { name: "Schwarmfisch",             pts: 30,  emoji: "🐟", farbe: "#9ec5ea", text: "Solide – aber du schwimmst mit der Masse." },
    rar:      { name: "Rarität",                  pts: 60,  emoji: "🐠", farbe: "#ff9a5a", text: "Das sagt nicht jeder." },
    tief:     { name: "Tiefseefund",              pts: 85,  emoji: "🐙", farbe: "#c08cff", text: "Da unten war lange keiner mehr." },
    krill:    { name: "Eins zu einer Krilliarde", pts: 100, emoji: "🦐", farbe: "#ffd166", text: "Die seltenste Antwort, die es gibt." },
    nix:      { name: "Luft alle",                pts: 0,   emoji: "❌", farbe: "#ff6b6b", text: "Keine Antwort – zurück an die Oberfläche." }
  };
  const REIHE = ["plankton", "schwarm", "rar", "tief", "krill"];
  K.SEKUNDEN = 25;
  K.FRAGEN_PRO_TAG = 7;
  K.START = Date.UTC(2026, 11, 18); // Tag #1 = 18.12.2026

  /* ---------------- Text-Helfer ---------------- */
  const ARTIKEL = /^(der|die|das|den|dem|des|ein|eine|einen|the)\s+/;
  function norm(s) {
    s = String(s || "").normalize("NFC").toLowerCase().trim();
    s = s.replace(/&/g, " und ");
    s = s.replace(ARTIKEL, "");
    s = s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
    s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/[^a-z0-9]/g, "");
  }
  function buchstaben(s) { return String(s).normalize("NFC").replace(/[^\p{L}]/gu, "").length; }

  // Tippfehler-Distanz (Levenshtein + Buchstabendreher), bricht früh ab
  function lev(a, b, max) {
    if (a === b) return 0;
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    let pp = null, prev = new Array(lb + 1);
    for (let j = 0; j <= lb; j++) prev[j] = j;
    for (let i = 1; i <= la; i++) {
      const cur = new Array(lb + 1); cur[0] = i; let rowMin = i;
      for (let j = 1; j <= lb; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1);
        cur[j] = v; if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      pp = prev; prev = cur;
    }
    return prev[lb];
  }

  /* ---------------- Zufall (reproduzierbar) ---------------- */
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function mische(arr, r) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* ---------------- Listen einlesen ---------------- */
  function eintrag(str) {
    const teile = str.split(";");
    let namen = teile[0].trim(), bw = false;
    if (namen.startsWith("!")) { bw = true; namen = namen.slice(1); }
    return {
      names: namen.split("|").map(s => s.trim()).filter(Boolean),
      tags: (teile[1] || "").trim().split(/\s+/).filter(Boolean),
      extra: teile.slice(2).map(s => s.trim()),
      bw
    };
  }
  function baueDaten() {
    const D = {};
    D.laender = K.LAENDER.map(eintrag);
    const gesehen = new Set();
    D.hauptstaedte = [];
    D.laender.forEach(l => {
      const hs = (l.extra[0] || "").split("|").map(s => s.trim()).filter(Boolean);
      if (!hs.length) return;
      const key = norm(hs[0]);
      if (gesehen.has(key)) return;
      gesehen.add(key);
      D.hauptstaedte.push({ names: hs, tags: l.tags, bw: false });
    });
    D.staedte = K.STAEDTE.map(eintrag);
    D.tiere = K.TIERE.map(eintrag);
    D.elemente = K.ELEMENTE.map(eintrag);
    D.obstgemuese = K.OBSTGEMUESE.map(e => {
      const x = eintrag(e);
      const bwx = x.extra.find(s => s.startsWith("bw:"));
      x.bwTags = bwx ? bwx.slice(3).split(/\s+/) : [];
      return x;
    });
    return D;
  }

  /* ---------------- Stufen verteilen ---------------- */
  function stufenAuto(eintraege) {
    const normal = eintraege.filter(e => !e.bw);
    let krill = normal.filter(e => e.forceKrill);
    let rest = normal.filter(e => !e.forceKrill);
    if (!krill.length && rest.length > 1) {
      const k = rest.length >= 30 ? 2 : 1;
      krill = rest.slice(rest.length - k);
      rest = rest.slice(0, rest.length - k);
    }
    const n = rest.length;
    const cP = Math.max(1, Math.round(Math.pow(n, 0.6)));
    const cS = Math.max(cP, Math.round(Math.pow(n, 0.75)));
    const cR = Math.max(cS, Math.round(Math.pow(n, 0.88)));
    rest.forEach((e, i) => { e.stufe = i < cP ? "plankton" : i < cS ? "schwarm" : i < cR ? "rar" : "tief"; });
    krill.forEach(e => { e.stufe = "krill"; });
    eintraege.filter(e => e.bw).forEach(e => { e.stufe = "besser"; });
  }

  function parseAntwort(s) {
    s = s.trim();
    let bw = false, forceKrill = false;
    if (s.startsWith("!")) { bw = true; s = s.slice(1); }
    if (s.startsWith("*")) { forceKrill = true; s = s.slice(1); }
    return { names: s.split("|").map(x => x.trim()).filter(Boolean), bw, forceKrill };
  }

  function fertigeFrage(f) {
    f.index = new Map();
    f.eintraege.forEach(e => {
      e.anzeige = e.names[0];
      e.names.forEach(n => { const k = norm(n); if (k && !f.index.has(k)) f.index.set(k, e); });
    });
    f.id = hash(f.text).toString(36);
    return f;
  }

  function nameOk(n, v) {
    const nn = norm(n);
    if (v.buchstabe && !nn.startsWith(norm(v.buchstabe))) return false;
    if (v.endung && !nn.endsWith(norm(v.endung))) return false;
    if (v.laenge && buchstaben(n) !== v.laenge) return false;
    if (v.praefix && !n.startsWith(v.praefix)) return false;
    return true;
  }

  function baueVorlage(v, D) {
    const tags = v.tag ? [].concat(v.tag) : null;
    const eintraege = [];
    for (const it of D[v.quelle]) {
      if (tags && !tags.some(t => it.tags.includes(t))) continue;
      const names = it.names.filter(n => nameOk(n, v));
      if (!names.length) continue;
      const bw = it.bw || !!(tags && it.bwTags && tags.some(t => it.bwTags.includes(t)));
      eintraege.push({ names, bw, forceKrill: false });
    }
    stufenAuto(eintraege);
    return fertigeFrage({ kat: v.kat, text: v.text, buchstabe: v.buchstabe || null, eintraege });
  }

  function baueEigene(q) {
    const roh = q.a.replace(/\s+/g, " ").trim();
    const gruppen = roh.split("||");
    let eintraege = [];
    if (gruppen.length > 1) {
      gruppen.forEach((g, gi) => {
        const stufe = REIHE[Math.min(gi, REIHE.length - 1)];
        g.split(";").map(s => s.trim()).filter(Boolean).forEach(s => {
          const e = parseAntwort(s);
          e.stufe = e.bw ? "besser" : (e.forceKrill ? "krill" : stufe);
          eintraege.push(e);
        });
      });
    } else {
      eintraege = roh.split(";").map(s => s.trim()).filter(Boolean).map(parseAntwort);
      stufenAuto(eintraege);
    }
    return fertigeFrage({ kat: q.kat, text: q.text, buchstabe: q.buchstabe || null, eintraege });
  }

  K.init = function () {
    if (K.ALLE_FRAGEN) return K.ALLE_FRAGEN;
    const D = baueDaten();
    K.DATEN = D;
    const alle = [];
    K.VORLAGEN.forEach(v => { const f = baueVorlage(v, D); if (f.eintraege.length >= 5) alle.push(f); else console.warn("Zu wenig Antworten:", v.text); });
    K.EIGENE.forEach(q => alle.push(baueEigene(q)));
    K.ALLE_FRAGEN = alle;
    return alle;
  };

  /* ---------------- Antwort prüfen ---------------- */
  K.pruefe = function (frage, eingabe) {
    const n = norm(eingabe);
    if (!n) return { ok: false, grund: "leer" };
    if (frage.buchstabe && !n.startsWith(norm(frage.buchstabe))) return { ok: false, grund: "buchstabe" };
    let e = frage.index.get(n);
    if (e) return { ok: true, eintrag: e };
    // einfache Mehrzahl: Affen -> Affe, Bären -> Bär, Tomaten -> Tomate
    for (const end of ["en", "n", "e", "s", "er"]) {
      if (n.length - end.length >= 3 && n.endsWith(end)) {
        e = frage.index.get(n.slice(0, -end.length));
        if (e) return { ok: true, eintrag: e, tippfehler: true };
      }
    }
    // Tippfehler: ab 5 Zeichen 1 Fehler, ab 8 Zeichen 2 Fehler
    let best = null, bestD = 99;
    for (const [key, ent] of frage.index) {
      const max = key.length <= 4 ? 0 : key.length <= 7 ? 1 : 2;
      if (!max || Math.abs(key.length - n.length) > max) continue;
      const d = lev(n, key, max);
      if (d <= max && d < bestD) { best = ent; bestD = d; }
    }
    if (best) return { ok: true, eintrag: best, tippfehler: true };
    return { ok: false, grund: "unbekannt" };
  };

  /* Beispiele für "noch tiefer wäre gewesen" */
  K.tiefereBeispiele = function (frage, ausser, r) {
    r = r || Math.random;
    const krill = frage.eintraege.filter(e => e.stufe === "krill" && e !== ausser);
    const tief = mische(frage.eintraege.filter(e => e.stufe === "tief" && e !== ausser), r);
    return krill.slice(0, 3).concat(tief.slice(0, Math.max(0, 4 - Math.min(3, krill.length))));
  };

  /* ---------------- Tagesplan ---------------- */
  K.heuteNummer = function (d) {
    d = d || new Date();
    const t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.max(1, Math.floor((t - K.START) / 86400000) + 1);
  };
  K.datumVon = function (nr) {
    const d = new Date(K.START + (nr - 1) * 86400000);
    return d.toLocaleDateString("de-DE", { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric" });
  };

  // verteilt die Kategorien gleichmäßig über den Zyklus
  function reihenfolge(alle, r) {
    const proKat = {};
    alle.forEach(q => { (proKat[q.kat] = proKat[q.kat] || []).push(q); });
    const liste = [];
    Object.keys(proKat).sort().forEach(kat => {
      const l = mische(proKat[kat], r), n = l.length;
      l.forEach((q, i) => liste.push({ q, key: (i + r()) / n }));
    });
    liste.sort((a, b) => a.key - b.key);
    return liste.map(x => x.q);
  }
  // keine zwei gleichen Kategorien direkt hintereinander, wenn's sich vermeiden lässt
  function entzerre(tag) {
    for (let i = 1; i < tag.length; i++) {
      if (tag[i].kat === tag[i - 1].kat) {
        const j = tag.findIndex((q, k) => k > i && q.kat !== tag[i - 1].kat && (k + 1 >= tag.length || tag[k + 1].kat !== tag[i].kat));
        if (j > 0) [tag[i], tag[j]] = [tag[j], tag[i]];
      }
    }
    return tag;
  }

  K.tagesFragen = function (nr) {
    const alle = K.init();
    const proZyklus = Math.floor(alle.length / K.FRAGEN_PRO_TAG);
    const z = Math.floor((nr - 1) / proZyklus), pos = (nr - 1) % proZyklus;
    const reihe = reihenfolge(alle, rng(hash("krilliarde-zyklus-" + z)));
    return entzerre(reihe.slice(pos * K.FRAGEN_PRO_TAG, (pos + 1) * K.FRAGEN_PRO_TAG));
  };
  K.zufallsFragen = function () {
    const alle = K.init();
    const r = rng((Math.random() * 4294967296) >>> 0);
    return entzerre(reihenfolge(alle, r).slice(0, K.FRAGEN_PRO_TAG));
  };

  /* ---------------- Tiefe & Zonen ---------------- */
  K.ZONEN = [
    { ab: 0,    name: "Sonnenlichtzone",  text: "Hier planscht noch jeder." },
    { ab: 200,  name: "Dämmerzone",       text: "Das Licht wird knapp, die Antworten seltener." },
    { ab: 1000, name: "Mitternachtszone", text: "Stockdunkel. Nur noch leuchtende Gestalten." },
    { ab: 4000, name: "Abyssal",          text: "Die Tiefseeebene. Hier wohnen Anglerfische und Nerds." },
    { ab: 6000, name: "Hadal",            text: "Tiefseegraben. Weiter runter geht's kaum." }
  ];
  K.zone = function (m) { let z = K.ZONEN[0]; K.ZONEN.forEach(x => { if (m >= x.ab) z = x; }); return z; };
  K.meter = function (pts) { return pts * 10; };

  K._intern = { norm, lev, hash, rng, mische, buchstaben };
})(window.K);
