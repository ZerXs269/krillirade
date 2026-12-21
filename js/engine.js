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
  K.REIHENFOLGE = ["krill", "tief", "rar", "schwarm", "besser", "plankton", "nix"]; // von selten nach häufig
  K.SEKUNDEN = 25;
  K.FRAGEN_PRO_TAG = 7;
  K.START = Date.UTC(2026, 11, 18); // Tag #1 = 18.12.2026

  /* ---------------- Welten ----------------
     Jede Welt hat eigene Fragen, eigenen Tagesplan, eigene Stufen-Namen und eigenen Look.
     plaene: ab welchem Tag welche Fragen-Version gilt. Neue Fragen (Feld v) kommen erst mit einem
     neuen Plan-Eintrag ins Spiel – so bleiben schon gespielte Tage für immer gleich.
     schone: n (optional) = Fragen aus den n Tagen vor dem Planwechsel kommen im ersten Durchlauf zuletzt. */
  K.WELTEN = {
    meer: {
      id: "meer", name: "Krilliarde", logo: "KRILLIARDE", einheit: "m", icon: "🌊", tagKuerzel: "t",
      plaene: [
        { ab: 1, v: 1, seed: "krilliarde" },    // 18.12.2026: Startfragen
        { ab: 2, v: 2, seed: "krilliarde-v2" }, // 19.12.2026: großer Ausbau, weniger Länder
        { ab: 4, v: 3, seed: "krilliarde-v3", schone: 14 }  // 21.12.2026: Themenpakete (js/fragen-v3-*.js)
      ],
      stufen: K.STUFEN,
      zonen: [
        { ab: 0,    name: "Sonnenlichtzone",  text: "Hier planscht noch jeder." },
        { ab: 200,  name: "Dämmerzone",       text: "Das Licht wird knapp, die Antworten seltener." },
        { ab: 1000, name: "Mitternachtszone", text: "Stockdunkel. Nur noch leuchtende Gestalten." },
        { ab: 4000, name: "Abyssal",          text: "Die Tiefseeebene. Hier wohnen Anglerfische und Nerds." },
        { ab: 6000, name: "Hadal",            text: "Tiefseegraben. Weiter runter geht's kaum." }
      ],
      t: {
        untertitel: "Das inoffizielle deutsche Tiefsee-Ratespiel.<br>Je seltener deine Antwort, desto tiefer tauchst du.",
        tag: "Tagestauchgang", runde: "Tauchgang", endlos: "Endlos-Tauchgang", los: "Abtauchen!", weiter: "Weitertauchen",
        getan: "getaucht", tun: "tauchen", tiefster: "taucht am tiefsten", duTiefster: "Du tauchst am tiefsten!",
        luft: "Luft", hud: "▼", ziel: "Abtauchen", tiefer: "Noch tiefer wär's gegangen mit",
        // Wortfamilie des Grundspiels; jeder Skin (js/skins.js) überschreibt, was bei ihm anders heißt
        naechster: "Nächster Tagestauchgang", regelnTitel: "So taucht man", regelnLos: "Alles klar, abtauchen!", regelZeit: " Luft",
        imp: "tauch", tut: "taucht", sup: "tiefsten", komp: "tiefer", adj: "tief", mass: "Tiefe", person: "Taucher", ersteRunde: "deinen ersten Tauchgang",
        footer: "Inoffizielles Fan-Projekt, inspiriert von <i>Krillion</i>. Nur zum Spaß, keine Verbindung zum Original."
      }
    },
    mine: {
      id: "mine", name: "Krillmirade", logo: "KRILLMIRADE", einheit: "Blöcke", icon: "⛏️", tagKuerzel: "m",
      plaene: [
        { ab: 1, v: 1, seed: "krillmirade" },
        { ab: 4, v: 2, seed: "krillmirade-v2", schone: 14 } // 21.12.2026: zweites Fragenpaket (js/fragen-mine-v2-*.js)
      ],
      stufen: {
        plankton: { name: "Erdklumpen",                pts: 10,  emoji: "🟫", farbe: "#d2935f", text: "Das hätte jeder gesagt." },
        besser:   { name: "Besserwisser",              pts: 15,  emoji: "🤓", farbe: "#f6d743", text: "Die „ausgefallene“ Antwort, die alle kennen." },
        schwarm:  { name: "Bruchstein",                pts: 30,  emoji: "🪨", farbe: "#c3cbd3", text: "Solide – aber das buddelt jeder aus." },
        rar:      { name: "Golderz",                   pts: 60,  emoji: "🟨", farbe: "#ffd23f", text: "Nicht schlecht, das findet nicht jeder." },
        tief:     { name: "Diamant",                   pts: 85,  emoji: "💎", farbe: "#5ee6e0", text: "Tief gegraben! Da kommt kaum einer drauf." },
        krill:    { name: "Eins zu einer Krillmirade", pts: 100, emoji: "🦐", farbe: "#6dff9e", text: "Die seltenste Antwort im ganzen Block-Universum." },
        nix:      { name: "Spitzhacke kaputt",         pts: 0,   emoji: "❌", farbe: "#ff6b6b", text: "Keine Antwort – zurück an die Oberfläche." }
      },
      zonen: [
        { ab: 0,    name: "Oberfläche",     text: "Hier buddelt noch jeder." },
        { ab: 200,  name: "Höhlensystem",   text: "Fackeln raus, ab hier wird's dunkel." },
        { ab: 1000, name: "Tiefenschiefer", text: "Hartes Gestein, seltene Funde." },
        { ab: 4000, name: "Lavaseen",       text: "Heiß hier. Die Diamanten sind nah." },
        { ab: 6000, name: "Grundgestein",   text: "Weiter runter geht's nur mit Cheats." }
      ],
      t: {
        untertitel: "Das inoffizielle Minecraft-Ratespiel.<br>Je seltener deine Antwort, desto tiefer gräbst du.",
        tag: "Tagesgrabung", runde: "Grabung", endlos: "Endlos-Grabung", los: "Losgraben!", weiter: "Weitergraben",
        getan: "gegraben", tun: "graben", tiefster: "gräbt am tiefsten", duTiefster: "Du gräbst am tiefsten!",
        luft: "Fackel", hud: "⛏", ziel: "Graben", tiefer: "Noch tiefer wär's gegangen mit",
        naechster: "Nächste Tagesgrabung", regelnTitel: "So gräbt man", regelnLos: "Alles klar, losgraben!", regelZeit: ", bis die Fackel ausgeht",
        imp: "grab", tut: "gräbt", sup: "tiefsten", komp: "tiefer", adj: "tief", mass: "Tiefe", person: "Gräber", ersteRunde: "deine erste Grabung",
        footer: "Inoffizielles Fan-Projekt. Kein offizielles Minecraft-Produkt, nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden."
      }
    }
  };
  K.welt = id => K.WELTEN[id] || K.WELTEN.meer;

  /* ---------------- Ereignisse ----------------
     Zusatz-Module (Logbuch, Archiv, …) hängen sich hier ein, statt die Oberfläche umzubauen.
     K.an("antwort", daten => …) abonniert, K.melde("antwort", daten) löst aus.
     Ein Fehler in einem Modul darf das Spiel nie anhalten, deshalb try/catch. */
  const HOERER = {};
  K.an = function (name, fn) { (HOERER[name] = HOERER[name] || []).push(fn); };
  K.melde = function (name, daten) {
    (HOERER[name] || []).forEach(fn => {
      try { fn(daten || {}); } catch (e) { if (window.console) console.error("Modul-Fehler bei „" + name + "“:", e); }
    });
  };

  /* ---------------- Text-Helfer ---------------- */
  const ARTIKEL = /^(der|die|das|den|dem|des|ein|eine|einen|the)\s+/;
  function norm(s) {
    s = String(s || "").normalize("NFC").toLowerCase().trim();
    s = s.replace(/\+\+/g, " plusplus ").replace(/#/g, " sharp "); // C++ / C# / F# nicht zu „c“ zerkürzen
    s = s.replace(/&/g, " und ");
    s = s.replace(ARTIKEL, "");
    s = s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
    s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/[^a-z0-9]/g, "");
  }
  function buchstaben(s) { return String(s).normalize("NFC").replace(/[^\p{L}]/gu, "").length; }
  const endzahl = k => (/\d+$/.exec(k) || [""])[0];
  const zahlen = k => k.match(/\d+/g) || [];
  // Hört die Eingabe an einer Wortgrenze eines Namens auf? („Mecklenburg|-Vorpommern“, nicht „Skyblock|er“)
  const wortanfang = (e, n) => e.names.some(x => {
    const w = x.split(/[\s\-]+/);
    return w.some((_, i) => i > 0 && norm(w.slice(0, i).join(" ")) === n);
  });
  // Wörter eines Fragetexts, bei Bindestrich-Wörtern auch die Teile („Minecraft-Mod“: minecraftmod, minecraft, mod)
  function fragewoerter(text) {
    const w = new Set();
    String(text).split(/[^\p{L}\p{N}-]+/u).forEach(t => [t, ...t.split("-")].forEach(x => { const k = norm(x); if (k.length >= 3) w.add(k); }));
    return w;
  }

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

  function fertigeFrage(f, q) {
    f.welt = (q && q.welt) || "meer";
    f.v = (q && q.v) || 1;
    f.aus = (q && q.aus) || 0;
    f.index = new Map();
    f.fragewoerter = fragewoerter(f.text);
    if (f.welt === "mine") f.fragewoerter.add("minecraft"); // steckt in jeder Krillmirade-Frage, auch ungeschrieben
    f.modFrage = /\bMod\b(?!-)/.test(f.text);               // „Minecraft-Mod“, nicht „Mod-Loader“ oder „Modell“
    f.locker = new Map();
    f.eintraege.forEach((e, i) => {
      e.anzeige = e.names[0];
      e.nr = i;
      e.names.forEach(n => {
        const k = norm(n);
        if (!k) return;
        if (!f.index.has(k)) f.index.set(k, e);
        const l = locker(k);
        if (l && !f.locker.has(l)) f.locker.set(l, e);
      });
    });
    // Welt "meer" behält die alten IDs (Duell-Links & Tagespläne bleiben gültig)
    f.id = hash(f.welt === "meer" ? f.text : f.welt + ":" + f.text).toString(36);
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
    return fertigeFrage({ kat: v.kat, text: v.text, buchstabe: v.buchstabe || null, eintraege }, v);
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
    return fertigeFrage({ kat: q.kat, text: q.text, buchstabe: q.buchstabe || null, eintraege }, q);
  }

  // Reihenfolge ist wichtig: Vorlagen, dann eigene Fragen, dann Minecraft.
  // Neue Fragen immer HINTEN anhängen (mit v: neue Version), sonst ändern sich alte Tagespläne.
  K.init = function () {
    if (K.ALLE_FRAGEN) return K.ALLE_FRAGEN;
    const D = baueDaten();
    K.DATEN = D;
    const alle = [];
    K.VORLAGEN.forEach(v => { const f = baueVorlage(v, D); if (f.eintraege.length >= 5) alle.push(f); else console.warn("Zu wenig Antworten:", v.text); });
    K.EIGENE.forEach(q => alle.push(baueEigene(q)));
    (K.MINE_FRAGEN || []).forEach(q => alle.push(baueEigene(Object.assign({ welt: "mine" }, q))));
    K.ALLE_FRAGEN = alle;
    // Jede Schreibweise → alle Schreibweisen derselben Sache und die Welten, in denen sie vorkommt.
    // Damit weiß K.pruefe, dass „Netherrack“ ein echtes Wort ist und kein vertipptes „Netherziegel“.
    K.BEKANNT = new Map();
    alle.forEach(f => f.eintraege.forEach(e => {
      const schreibweisen = e.names.map(norm).filter(Boolean);
      schreibweisen.forEach(k => {
        let b = K.BEKANNT.get(k);
        if (!b) K.BEKANNT.set(k, b = { namen: new Set(), welten: new Set() });
        b.welten.add(f.welt);
        schreibweisen.forEach(x => b.namen.add(x));
      });
    }));
    K.NACH_ID = new Map();
    alle.forEach(f => { if (!K.NACH_ID.has(f.id)) K.NACH_ID.set(f.id, f); });
    return alle;
  };
  // alle Fragen einer Welt, die in Version v im Spiel sind
  K.pool = function (weltId, v) {
    return K.init().filter(f => f.welt === weltId && f.v <= v && !(f.aus && f.aus <= v));
  };
  K.aktuelleVersion = weltId => Math.max(...K.welt(weltId).plaene.map(p => p.v));

  /* ---------------- Antwort prüfen (mit Autokorrektur) ----------------
     Stufen: exakt → Lautschrift (ph/f, ck/k, y/i, Doppelbuchstaben …) → Mehrzahl/Endungen
     → Tippfehler (Levenshtein + Buchstabendreher) → Autovervollständigen → einzelnes Wort.
     Knapp daneben gibt's ein „Meintest du …?“. Bei Gleichstand gewinnt die häufigere Antwort.
     Die letzten drei Stufen raten. Geraten wird nicht bei Wörtern aus dem Fragetext, bei Eingaben, die
     anderswo im Spiel genau so eine Antwort sind, und an einer Nummer am Ende vorbei. */
  function locker(n) {
    return n
      .replace(/sch/g, "sh").replace(/ph/g, "f").replace(/th/g, "t").replace(/ck/g, "k").replace(/qu/g, "kw")
      .replace(/c(?!h)/g, "k").replace(/tz/g, "z").replace(/dt/g, "t").replace(/x/g, "ks").replace(/v/g, "f")
      .replace(/ey|ay|ai/g, "ei").replace(/ie/g, "i").replace(/y/g, "i")
      .replace(/ae/g, "e").replace(/oe/g, "o").replace(/ue/g, "u")
      .replace(/([aeiou])h(?![aeiou])/g, "$1")
      .replace(/(\D)\1+/g, "$1"); // Ziffern bleiben: „PS55“ ist nicht „PS5“
  }
  const ENDUNGEN = ["innen", "in", "en", "es", "er", "n", "e", "s"];
  // Kurze Wörter (bis 4 Buchstaben) werden nicht still korrigiert: ein Buchstabe daneben ist dort meist ein
  // anderes Wort (Nemo/Nero, Gras/Glas). Bei 4 Buchstaben gibt es stattdessen die Rückfrage „Meintest du …?“.
  function maxFehler(len) { return len <= 4 ? 0 : len <= 6 ? 1 : len <= 10 ? 2 : 3; }
  function besser(a, b) { return !b || a.d < b.d || (a.d === b.d && a.e.nr < b.e.nr); }

  // Steht die Eingabe anderswo als Antwort, ist sie ein echtes Wort. Aus der anderen Welt zählt das erst
  // ab 6 Zeichen: Wer in Minecraft „eder“ tippt, meint Leder und nicht den Fluss.
  function echtesWort(frage, n) {
    const b = K.BEKANNT && K.BEKANNT.get(n);
    return b && (b.welten.has(frage.welt) || n.length >= 6) ? b.namen : null;
  }

  K.pruefe = function (frage, eingabe) {
    const voll = String(eingabe || "").trim();
    // „Ender IO Mod“ bei den Mods: ohne das angehängte Wort vergleichen, wenn die lange Form nicht in der Liste steht
    const ohne = frage.modFrage ? voll.replace(/[\s-]+mods?$/i, "") : voll;
    const b = suche(frage, voll);
    if (ohne === voll || (b.ok && (!b.art || b.art === "laut" || b.art === "mehrzahl"))) return b;
    const a = suche(frage, ohne), kern = norm(ohne);
    // Ist schon der Kern ein echtes anderes Wort („Wither Mod“), wird auch an der langen Form nicht geraten
    if (a.ok || (kern && (frage.fragewoerter.has(kern) || echtesWort(frage, kern)))) return a;
    return b.ok || a.grund !== "fast" ? b : a;
  };
  function suche(frage, eingabe) {
    const n = norm(eingabe);
    if (!n) return { ok: false, grund: "leer" };
    if (frage.buchstabe && !n.startsWith(norm(frage.buchstabe))) return { ok: false, grund: "buchstabe" };
    const treffer = (e, art) => ({ ok: true, eintrag: e, korrigiert: !!art, art: art || null,
      tippfehler: !!art && !e.names.some(x => norm(x) === n) });
    // 1. exakt
    let e = frage.index.get(n);
    if (e) return treffer(e, null);
    // 2. Lautschrift
    const l = locker(n);
    e = frage.locker.get(l);
    if (e) return treffer(e, "laut");
    // 3. Mehrzahl & Endungen: Affen -> Affe, Bären -> Bär, Tomaten -> Tomate
    for (const end of ENDUNGEN) {
      if (n.length - end.length >= 3 && n.endsWith(end)) {
        const kurz = n.slice(0, -end.length);
        e = frage.index.get(kurz) || frage.locker.get(locker(kurz));
        if (e) return treffer(e, "mehrzahl");
      }
    }
    // Ab hier wird geraten – und nicht alles darf geraten werden:
    const fragewort = frage.fragewoerter.has(n);          // „Minecraft“ bei den Mods ist kein vertipptes „Vivecraft“
    const bekannt = echtesWort(frage, n);                 // gesetzt: die Eingabe ist anderswo genau so eine Antwort …
    const nr = endzahl(n);
    const gleicheSache = e => !bekannt || e.names.some(x => bekannt.has(norm(x))); // … dann nur für dieselbe Sache
    const darf = e => !fragewort && gleicheSache(e)
      && (!nr || e.names.some(x => zahlen(norm(x)).includes(nr))); // „Frozen 3“ ist nicht „Frozen“
    // 4. Tippfehler (auf normaler Schreibung und auf Lautschrift, das Bessere zählt)
    let best = null, knapp = null;
    const pruefeMap = (map, wort) => {
      for (const [key, ent] of map) {
        const max = maxFehler(key.length);
        if (Math.abs(key.length - wort.length) > max + 1) continue;
        const d = lev(wort, key, max + 1);
        if (d <= max) { if (besser({ d, e: ent }, best) && darf(ent)) best = { d, e: ent }; }
        else if (d === max + 1 && key.length >= 4 && besser({ d, e: ent }, knapp)) knapp = { d, e: ent };
      }
    };
    pruefeMap(frage.index, n);
    const genau = best;
    best = null;
    pruefeMap(frage.locker, l);
    // Bei gleichem Abstand zählt die Schreibung mehr als die Lautschrift: „Konblume“ ist die Kornblume,
    // auch wenn „Mohnblume“ gleich klingt und weiter vorn in der Liste steht.
    if (genau && (!best || genau.d <= best.d)) best = genau;
    if (best) return treffer(best.e, "tippfehler");
    // 5. Autovervollständigen: eindeutiger Anfang eines langen Namens („Mecklenburg“ → Mecklenburg-Vorpommern)
    if (n.length >= 5 && !fragewort) {
      // Nur wenn der Anfang eindeutig ist: „Golden“ kann Golden Retriever oder Goldendoodle sein, da wird nichts ergänzt.
      // Eindeutig heißt: Alles, was so anfängt, ist dieselbe Antwort oder bloß eine Verlängerung ihres Namens
      // („Black Panth“ → Black Panther, auch wenn es „Black Panther: Wakanda Forever“ gibt).
      let basis = null, bKey = null;
      const passend = [];
      for (const [key, ent] of frage.index) if (key.startsWith(n)) { passend.push([key, ent]); if (!bKey || key.length < bKey.length) { bKey = key; basis = ent; } }
      // Ein echtes Wort wird nur ergänzt, wenn es im Namen ein ganzes Wort ist
      if (basis && n.length >= bKey.length * 0.5 && (gleicheSache(basis) || wortanfang(basis, n)) && passend.every(([key, ent]) => ent === basis || key.startsWith(bKey))) return treffer(basis, "ergaenzt");
    }
    // 6. Mehrere Wörter: ein Wort ist eine gültige Antwort („Super Mario“ → Mario)
    const roh = String(eingabe).split(/[\s\-\/,+]+/).filter(Boolean);
    // Ein Fragewort zählt auch hier nur, wenn es selbst in der Liste steht. Titel mit Doppelpunkt sind ein Ganzes:
    // „Avengers: Secret Wars“ ist nicht „The Avengers“.
    const woerter = roh.map(norm).filter(w => w.length >= 4 && (!frage.fragewoerter.has(w) || frage.index.has(w)));
    if (roh.length > 1 && woerter.length && !/:\s/.test(eingabe)) {
      let wb = null;
      woerter.forEach(w => { const x = frage.index.get(w) || frage.locker.get(locker(w)); if (x && darf(x) && (!wb || x.nr < wb.nr)) wb = x; });
      if (wb) return treffer(wb, "wort");
    }
    // Keine Rückfrage zu echten Wörtern. Nur bei ganz kurzen bleibt sie („Nemo“ – meintest du Nero?).
    if (knapp && (n.length <= 4 || darf(knapp.e))) return { ok: false, grund: "fast", vorschlag: knapp.e };
    return { ok: false, grund: "unbekannt" };
  }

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

  K.planFuer = function (nr, weltId) {
    const plaene = K.welt(weltId).plaene;
    let p = plaene[0];
    plaene.forEach(x => { if (nr >= x.ab) p = x; });
    return p;
  };
  K.tagesFragen = function (nr, weltId) {
    weltId = weltId || "meer";
    const p = K.planFuer(nr, weltId);
    const pool = K.pool(weltId, p.v);
    const d = nr - p.ab + 1; // Tag innerhalb dieses Plans
    const proZyklus = Math.max(1, Math.floor(pool.length / K.FRAGEN_PRO_TAG));
    const z = Math.floor((d - 1) / proZyklus), pos = (d - 1) % proZyklus;
    let reihe = reihenfolge(pool, rng(hash(p.seed + "-zyklus-" + z)));
    // Plan mit „schone: n“: Was in den n Tagen vor dem Planwechsel schon dran war, kommt im ersten
    // Durchlauf zuletzt – sonst sähe man direkt nach neuen Fragen die von gestern wieder.
    if (z === 0 && p.schone) {
      if (!p._kuerzlich) {
        p._kuerzlich = new Set();
        for (let t = Math.max(1, p.ab - p.schone); t < p.ab; t++) K.tagesFragen(t, weltId).forEach(f => p._kuerzlich.add(f.id));
      }
      const alt = p._kuerzlich;
      reihe = reihe.filter(f => !alt.has(f.id)).concat(reihe.filter(f => alt.has(f.id)));
    }
    return entzerre(reihe.slice(pos * K.FRAGEN_PRO_TAG, (pos + 1) * K.FRAGEN_PRO_TAG));
  };
  // opt.kats: nur Fragen aus diesen Kategorien (Themenrunde). Zu wenige? Dann wird mit dem Rest aufgefüllt.
  K.zufallsFragen = function (weltId, opt) {
    weltId = weltId || "meer";
    const alle = K.pool(weltId, K.aktuelleVersion(weltId));
    const kats = opt && Array.isArray(opt.kats) && opt.kats.length ? opt.kats : null;
    const r = rng((Math.random() * 4294967296) >>> 0);
    if (!kats) return entzerre(reihenfolge(alle, r).slice(0, K.FRAGEN_PRO_TAG));
    // Themenrunde: die gewählten Kategorien gleichmäßig gemischt
    const fragen = reihenfolge(alle.filter(f => kats.includes(f.kat)), r).slice(0, K.FRAGEN_PRO_TAG);
    if (fragen.length < K.FRAGEN_PRO_TAG) {
      const rest = mische(alle.filter(f => !kats.includes(f.kat)), r);
      while (fragen.length < K.FRAGEN_PRO_TAG && rest.length) fragen.push(rest.pop());
    }
    return entzerre(fragen);
  };
  // Kategorien einer Welt mit Fragenzahl, häufigste zuerst: [{ kat, n }]
  K.kategorien = function (weltId) {
    const z = {};
    K.pool(weltId || "meer", K.aktuelleVersion(weltId || "meer")).forEach(f => { z[f.kat] = (z[f.kat] || 0) + 1; });
    return Object.keys(z).map(kat => ({ kat, n: z[kat] })).sort((a, b) => b.n - a.n || a.kat.localeCompare(b.kat, "de"));
  };

  /* ---------------- Tiefe & Zonen ---------------- */
  K.ZONEN = [
    { ab: 0,    name: "Sonnenlichtzone",  text: "Hier planscht noch jeder." },
    { ab: 200,  name: "Dämmerzone",       text: "Das Licht wird knapp, die Antworten seltener." },
    { ab: 1000, name: "Mitternachtszone", text: "Stockdunkel. Nur noch leuchtende Gestalten." },
    { ab: 4000, name: "Abyssal",          text: "Die Tiefseeebene. Hier wohnen Anglerfische und Nerds." },
    { ab: 6000, name: "Hadal",            text: "Tiefseegraben. Weiter runter geht's kaum." }
  ];
  K.zone = function (m, weltId) {
    const zonen = weltId ? K.welt(weltId).zonen : K.ZONEN;
    let z = zonen[0]; zonen.forEach(x => { if (m >= x.ab) z = x; }); return z;
  };
  K.meter = function (pts) { return pts * 10; };

  K._intern = { norm, lev, hash, rng, mische, buchstaben, locker, baueEigene };
})(window.K);
