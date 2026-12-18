/* =========================================================================
   KRILLIARDE – Grafik, Effekte & Sound
   - Pixel-Sprites für beide Welten
   - Hintergründe: Tiefsee (Blasen, Fische, Quallen, Anglerfisch) und
     Krillmirade (Blockwelt zum Durchgraben, Höhlen, Fackeln, Lava)
   - Effekte: Partikel-Explosionen, Blitz, Wackeln, Pixel-Überblendung
   - Zahlen-Animationen und kleine Synthesizer-Sounds (ohne Audiodateien)
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";
  const G = K.G = {};
  const $ = id => document.getElementById(id);
  G.ruhig = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* =================== Pixel-Sprites =================== */
  const SPRITES = {
    krill: { pal: { o: "#f08c2e", y: "#ffd166", w: "#fff3c4", k: "#2b1a0e", r: "#e8590c" }, px: [
      "r.................",
      ".r....oooooo......",
      "..r.ooyyyyyyoo....",
      "...oyyywwyyyyyo...",
      "..okyyyyyyyyyyyo..",
      ".ooyyyyyyyyyyyyoo.",
      "..ooooyyyyyyyoooo.",
      "....o.ooooooo.oooo",
      "....r.r.r.r....o.o",
      "...r.r.r.r.......o"] },
    plankton: { pal: { g: "#2f9e5b", G: "#a5f2a0", w: "#e8ffe6" }, px: [
      "............",
      "..gg........",
      ".gGwg....g..",
      ".gGGg...gGg.",
      "..gg.....g..",
      "......gg....",
      ".....gGwg...",
      "..g..gGGg...",
      ".gGg..gg....",
      "..g........."] },
    schwarm: { pal: { d: "#2c4a6b", b: "#7f9fc0", l: "#d8e6f3", k: "#0b1622" }, px: [
      "................",
      ".......dddd.....",
      "dd...ddbbbbdd...",
      "dbd.dbbbllllbd..",
      "dbbdbbllllllkbd.",
      ".dbbbllllllllbd.",
      "dbbdbbbllllllbd.",
      "dbd.dbbbbbbbbd..",
      "dd...ddbbbbdd...",
      "................"] },
    rar: { pal: { d: "#8f2f0d", b: "#ff7b39", l: "#ffb38a", w: "#fff6ee", k: "#1b0b04" }, px: [
      "................",
      ".......dddd.....",
      "dd...ddbwbbdd...",
      "dbd.dbbwllwlbd..",
      "dbbdbbbwllwlkbd.",
      ".dbbbbbwllwllbd.",
      "dbbdbbbwllwlbd..",
      "dbd.dbbwbbwbd...",
      "dd...ddbwbdd....",
      "................"] },
    besser: { pal: { d: "#8a6d0b", b: "#f6d743", l: "#fff1a8", g: "#1b1b1b", k: "#1b1b1b", w: "#ffffff" }, px: [
      "................",
      ".......dddd.....",
      "dd...ddbbbbdd...",
      "dbd.dbbbllggggd.",
      "dbbdbbllllgwkgd.",
      ".dbbbllllggggbd.",
      "dbbdbbbllllllbd.",
      "dbd.dbbbbbbbbd..",
      "dd...ddbbbbdd...",
      "................"] },
    tief: { pal: { d: "#1a1233", b: "#3a2d63", k: "#ff5c8a", w: "#f2f2f2", y: "#7b68b5", l: "#fff3a3", L: "#ffffff" }, px: [
      "...........ll...",
      "..........lLl...",
      "...........l....",
      ".........yy.....",
      "....dddddy......",
      "..ddbbbbbbdd....",
      ".dbbbbbbbkbbd...",
      "dbbbbbbbbbbbwd..",
      "dbbbbbbbbbbbbbd.",
      "dbbbbbbbbbbwbwd.",
      ".dbbbbbbbbbbbd..",
      "..dddddddddd...."] },
    nix: { pal: { g: "#c9d6df", k: "#10142b" }, px: [
      "................",
      "..g.g.g.g...ggg.",
      ".gggggggggggkgg.",
      "..g.g.g.g...ggg.",
      "................"] },

    /* ---- Krillmirade ---- */
    krillMine: { pal: { o: "#f08c2e", y: "#ffd166", w: "#fff3c4", k: "#2b1a0e", r: "#e8590c", h: "#f2c230", d: "#b8901c", H: "#4a4a4a", L: "#fffbe0" }, px: [
      "....hhhh..........",
      "...hhhhhh.........",
      "LHdddddddd........",
      "..r.ooyyyyyyoo....",
      "...oyyywwyyyyyo...",
      "..okyyyyyyyyyyyo..",
      ".ooyyyyyyyyyyyyoo.",
      "..ooooyyyyyyyoooo.",
      "....o.ooooooo.oooo",
      "....r.r.r.r....o.o",
      "...r.r.r.r.......o"] },
    erde: { pal: { G: "#6fd04a", g: "#3f8f2a", b: "#8a5a35", d: "#6b4226", l: "#a8754a" }, px: [
      "GGGGGGGGGGGG",
      "GgGGGgGGgGGG",
      "gbgGgbbgGgbg",
      "bbdbbbbbdbgb",
      "blbbdbblbbbb",
      "bbbbbbbbbdbb",
      "dbblbbdbbbbl",
      "bbbbbbbbblbb",
      "bdbbbldbbbbb",
      "bbblbbbbbdbb",
      "lbbbbbdbbbbd",
      "bbdbbbbblbbb"] },
    bruch: { pal: { s: "#8d8d8d", S: "#b8b8b8", d: "#5e5e5e", k: "#3f3f3f" }, px: [
      "SSSdsSSSSdss",
      "SsSdsSssSdsS",
      "ddddkddddkdd",
      "sSSSSdsSSSsd",
      "ssSssdsSssSd",
      "dkddddkddddd",
      "SSdsSSSSdsSS",
      "SsdsSssSdsSs",
      "kddkddddkddd",
      "sSSSsdSSSSsd",
      "SssSsdsSsSsd",
      "dddkdddkdddd"] },
    gold: { pal: { s: "#7d7d7d", S: "#9a9a9a", y: "#ffd23f", Y: "#fff3a0", o: "#c9971c" }, px: [
      "ssSsssSsssSs",
      "sSyysSssSsss",
      "syYoysssssSs",
      "ssooSssSyyss",
      "sSsssssyYoys",
      "ssssSsssoosS",
      "sSsyysssssss",
      "ssyYoysSsSss",
      "Sssoosssssys",
      "ssssssSsyYos",
      "sSssssssooss",
      "sssSssSsssSs"] },
    diamant: { pal: { c: "#5ee6e0", C: "#b8fffb", w: "#ffffff", t: "#2aa7a2", d: "#0f5f5c" }, px: [
      "...dddddd...",
      "..dCwCcccd..",
      ".dCwCcccctd.",
      "dCCCcccccttd",
      "dddddddddddd",
      ".dccccctttd.",
      "..dcccctdd..",
      "...dccttd...",
      "....dctd....",
      ".....dd....."] },
    besserMine: { pal: { s: "#8d8d8d", S: "#a9a9a9", k: "#1b1b1b", w: "#e8f6ff", W: "#ffffff", m: "#4a4a4a" }, px: [
      "ssSsssSssssSss",
      "sSsssssSsssssS",
      "skkkkksskkkkks",
      "skwwwkkkkwwwks",
      "skwWwksskwWwks",
      "skkkkksskkkkks",
      "sssssssssssSss",
      "sSsssmmmmsssss",
      "sssssssssssSss",
      "ssSsssssSsssss"] },
    hacke: { pal: { P: "#d5dce3", p: "#8b949e", h: "#a0703f", H: "#6b4a2a" }, px: [
      "..PPPPPPPP..",
      ".PppppppppP.",
      "Pp...hH...pP",
      "P....hH....P",
      ".....hH.....",
      ".....hH.....",
      "............",
      "......hH....",
      "......hH....",
      ".....hH.....",
      ".....hH.....",
      "............"] },
    krillGold: { pal: { o: "#1f9e57", y: "#6dff9e", w: "#eafff1", k: "#08351c", r: "#12753e" }, px: null }
  };
  SPRITES.krillGold.px = SPRITES.krill.px;

  const MINE_SPRITE = { plankton: "erde", besser: "besserMine", schwarm: "bruch", rar: "gold", tief: "diamant", krill: "krillGold", nix: "hacke" };
  G.spriteName = (stufe, weltId) => weltId === "mine" ? MINE_SPRITE[stufe] : stufe;
  G.logoSprite = weltId => weltId === "mine" ? "krillMine" : "krill";

  G.sprite = function (name, groesse) {
    const s = SPRITES[name]; const h = s.px.length, w = s.px[0].length;
    let r = "";
    s.px.forEach((zeile, y) => {
      for (let x = 0; x < w; x++) {
        const c = zeile[x];
        if (c !== "." && s.pal[c]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${s.pal[c]}"/>`;
      }
    });
    const px = groesse || 6;
    return `<svg width="${w * px}" height="${h * px}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  };

  /* =================== Helfer =================== */
  function hash2(a, b) {
    let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function rauschen(x, y) { // glattes 2D-Wertrauschen 0..1
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const s = t => t * t * (3 - 2 * t);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    const u = s(xf), v = s(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  const leicht = t => 1 - Math.pow(1 - t, 3);

  /* =================== Zahlen-Animation =================== */
  const laufend = new WeakMap();
  // format darf HTML liefern (nur für Zahlen/feste Texte benutzen)
  G.zaehle = function (el, von, bis, ms, format) {
    if (laufend.has(el)) cancelAnimationFrame(laufend.get(el));
    if (G.ruhig || von === bis || ms <= 0) { el.innerHTML = format(bis); return; }
    const start = performance.now();
    const schritt = now => {
      const p = Math.min(1, (now - start) / ms);
      el.innerHTML = format(Math.round(von + (bis - von) * leicht(p)));
      if (p < 1) laufend.set(el, requestAnimationFrame(schritt)); else laufend.delete(el);
    };
    laufend.set(el, requestAnimationFrame(schritt));
  };

  /* =================== Zustand der Szene =================== */
  const szene = { welt: "meer", tZiel: 0, t: 0, W: 0, H: 0, dpr: 1, partikel: [], fx: [], kreaturen: [], wechsel: null, wackeln: 0 };
  G.setzeTiefe = function (t) { szene.tZiel = Math.max(0, Math.min(1, t)); };
  G.setzeWelt = function (id) {
    szene.welt = id;
    szene.partikel = [];
    szene.kreaturen = [];
    if (ctxB) ctxB.clearRect(0, 0, szene.W, szene.H);
    fuellePartikel();
    if (id === "meer" && szene.W) for (let i = 0; i < 3; i++) {
      const k = spawnKreatur(); if (!k) continue;
      k.x = szene.W * (i % 2 ? .78 + .15 * Math.random() : .05 + .15 * Math.random());
      if (k.art === "qualle") k.y = szene.H * (.4 + .4 * Math.random());
      szene.kreaturen.push(k);
    }
  };

  /* =================== Canvas-Setup =================== */
  let cvP, ctxP, cvB, ctxB, cvF, ctxF;
  function groesse() {
    szene.dpr = Math.min(2, window.devicePixelRatio || 1);
    szene.W = window.innerWidth; szene.H = window.innerHeight;
    [[cvP, ctxP], [cvB, ctxB], [cvF, ctxF]].forEach(([cv, cx]) => {
      cv.width = Math.round(szene.W * szene.dpr); cv.height = Math.round(szene.H * szene.dpr);
      cv.style.width = szene.W + "px"; cv.style.height = szene.H + "px";
      cx.setTransform(szene.dpr, 0, 0, szene.dpr, 0, 0);
      cx.imageSmoothingEnabled = false;
    });
  }

  /* =================== Hintergrund-Partikel =================== */
  function neuesTeilchen(unten) {
    const W = szene.W, H = szene.H;
    if (szene.welt === "mine") {
      const glut = Math.random() < 0.35;
      return { art: glut ? "glut" : "staub", x: Math.random() * W, y: glut ? (unten ? H + 8 : Math.random() * H) : (unten ? -8 : Math.random() * H),
        v: glut ? 12 + Math.random() * 22 : -(4 + Math.random() * 8), r: glut ? 2 : 1 + Math.random() * 2, ph: Math.random() * 6.28 };
    }
    const blase = Math.random() < .55;
    return { art: blase ? "blase" : "schnee", x: Math.random() * W, y: unten ? H + 10 : Math.random() * H,
      r: blase ? 2 + Math.random() * 5 : 1 + Math.random() * 1.5, v: blase ? 18 + Math.random() * 30 : -(3 + Math.random() * 6), ph: Math.random() * 6.28 };
  }
  function fuellePartikel() {
    if (!szene.W) return;
    const n = szene.W < 600 ? 34 : 50;
    szene.partikel = [];
    for (let i = 0; i < n; i++) szene.partikel.push(neuesTeilchen(false));
  }

  function zeichnePartikel(dt) {
    const cx = ctxP, t = szene.t, W = szene.W, H = szene.H;
    szene.partikel.forEach((p, i) => {
      p.y -= p.v * dt; p.ph += dt * 1.6; p.x += Math.sin(p.ph) * .25;
      if (p.y < -12 || p.y > H + 12) { szene.partikel[i] = neuesTeilchen(p.v > 0 ? true : false); if (p.v < 0) szene.partikel[i].y = -8; return; }
      const px = Math.round(p.x), py = Math.round(p.y), r = Math.round(p.r);
      if (p.art === "blase") {
        cx.fillStyle = `rgba(200,240,255,${.35 - t * .15})`;
        cx.fillRect(px - r, py - r, r * 2, 2); cx.fillRect(px - r, py + r - 2, r * 2, 2);
        cx.fillRect(px - r, py - r, 2, r * 2); cx.fillRect(px + r - 2, py - r, 2, r * 2);
        cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(px - r + 2, py - r + 2, 2, 2);
      } else if (p.art === "schnee") {
        cx.fillStyle = `rgba(220,235,255,${.08 + t * .45})`;
        cx.fillRect(px, py, r + 1, r + 1);
      } else if (p.art === "staub") {
        cx.fillStyle = `rgba(235,225,205,${.18 + t * .15})`;
        cx.fillRect(px, py, r, r);
      } else { // Glut: erst in der Tiefe sichtbar
        const a = Math.max(0, (t - .45) * 1.6) * (.6 + .4 * Math.sin(p.ph * 3));
        if (a <= 0.01) return;
        cx.fillStyle = `rgba(255,${120 + Math.round(80 * Math.sin(p.ph))},40,${a})`;
        cx.fillRect(px, py, 2, 2);
      }
    });
  }

  /* =================== Tiefsee-Kreaturen =================== */
  const FISCH = ["..oo.", "oooob", ".oo.."];
  function zeichneMuster(cx, muster, x, y, s, farben, spiegel) {
    muster.forEach((z, j) => {
      for (let i = 0; i < z.length; i++) {
        const c = z[i]; if (c === "." || !farben[c]) continue;
        cx.fillStyle = farben[c];
        const xi = spiegel ? (z.length - 1 - i) : i;
        cx.fillRect(Math.round(x + xi * s), Math.round(y + j * s), s, s);
      }
    });
  }
  function spawnKreatur() {
    const t = szene.t, W = szene.W, H = szene.H, rechts = Math.random() < .5;
    const r = Math.random();
    if (t < .4 && r < .6) { // Fischschwarm
      const n = 4 + Math.floor(Math.random() * 6), farbe = t < .15 ? ["#ffb347", "#ffd166", "#ff8c69"][Math.floor(Math.random() * 3)] : "#a9c6e8";
      const y0 = H * (.12 + Math.random() * .76);
      return { art: "schwarm", x: rechts ? -60 : W + 60, y: y0, v: (rechts ? 1 : -1) * (26 + Math.random() * 20), farbe,
        fische: Array.from({ length: n }, () => ({ dx: Math.random() * 70, dy: (Math.random() - .5) * 40, ph: Math.random() * 6 })) };
    }
    if (t > .12 && t < .7 && r < .85) { // Qualle
      const rand = Math.random() < .5 ? .04 + Math.random() * .2 : .76 + Math.random() * .2;
      return { art: "qualle", x: W * rand, y: H + 30, v: -(12 + Math.random() * 10), ph: Math.random() * 6,
        farbe: Math.random() < .5 ? "255,140,220" : "140,200,255" };
    }
    if (t > .45) { // Anglerfisch
      return { art: "angler", x: rechts ? -80 : W + 80, y: H * (.25 + Math.random() * .5), v: (rechts ? 1 : -1) * (12 + Math.random() * 8), ph: 0 };
    }
    return null;
  }
  function zeichneKreaturen(dt) {
    const cx = ctxP, W = szene.W, H = szene.H, t = szene.t;
    if (szene.kreaturen.length < (W < 600 ? 4 : 7) && Math.random() < dt * .7) {
      const k = spawnKreatur(); if (k) szene.kreaturen.push(k);
    }
    szene.kreaturen = szene.kreaturen.filter(k => k.x > -160 && k.x < W + 160 && k.y > -80 && k.y < H + 80);
    szene.kreaturen.forEach(k => {
      k.ph += dt;
      if (k.art === "schwarm") {
        k.x += k.v * dt;
        const a = Math.max(0, 1 - Math.max(0, t - .3) * 6);
        if (a <= 0) return;
        cx.globalAlpha = a * .85;
        k.fische.forEach(f => {
          zeichneMuster(cx, FISCH, k.x + f.dx * (k.v > 0 ? -1 : 1), k.y + f.dy + Math.sin(k.ph * 2 + f.ph) * 3, W < 600 ? 3 : 4,
            { o: k.farbe, b: "#1b2b44" }, k.v > 0);
        });
        cx.globalAlpha = 1;
      } else if (k.art === "qualle") {
        k.y += k.v * dt * (0.6 + 0.4 * Math.max(0, Math.sin(k.ph * 2)));
        const s = 3, x = Math.round(k.x), y = Math.round(k.y), puls = Math.sin(k.ph * 2) > 0 ? 1 : 0;
        cx.fillStyle = `rgba(${k.farbe},.45)`;
        cx.fillRect(x - 4 * s, y, 8 * s, s); cx.fillRect(x - 5 * s - puls * s, y + s, (10 + puls * 2) * s, 2 * s);
        cx.fillStyle = `rgba(${k.farbe},.25)`;
        for (let i = -3; i <= 3; i += 2) {
          for (let j = 0; j < 5; j++) cx.fillRect(x + i * s + Math.round(Math.sin(k.ph * 3 + j + i) * 2), y + (3 + j * 1.6) * s, s, s);
        }
        cx.fillStyle = "rgba(255,255,255,.5)"; cx.fillRect(x - 2 * s, y + s, s, s);
      } else if (k.art === "angler") {
        k.x += k.v * dt;
        const s = 4, x = Math.round(k.x), y = Math.round(k.y + Math.sin(k.ph) * 6), dir = k.v > 0 ? 1 : -1;
        const glow = .55 + .45 * Math.sin(k.ph * 4);
        const lx = x + dir * 9 * s, ly = y - 4 * s;
        const g = cx.createRadialGradient(lx, ly, 0, lx, ly, 46);
        g.addColorStop(0, `rgba(255,245,170,${.45 * glow})`); g.addColorStop(1, "rgba(255,245,170,0)");
        cx.fillStyle = g; cx.fillRect(lx - 46, ly - 46, 92, 92);
        zeichneMuster(cx, [
          "....dddd....",
          "..dddddddd..",
          ".ddddddddkdd",
          "dddddddddddw",
          ".dddddddddwd",
          "..dddddddd..",
          "....dddd...."], x - 6 * s, y - 3 * s, s, { d: "#0d0a1a", k: "#ff5c8a", w: "#cfcfcf" }, dir < 0);
        cx.fillStyle = "#2a2140";
        for (let i = 0; i < 4; i++) cx.fillRect(x + dir * (5 + i) * s, y - (1 + i) * s, s, s);
        cx.fillStyle = `rgba(255,250,200,${glow})`; cx.fillRect(lx - 3, ly - 3, 6, 6);
      }
    });
    // Leuchtpunkte in der Tiefe
    if (t > .35) {
      const a = Math.min(1, (t - .35) * 3), zeit = performance.now() / 1000;
      for (let i = 0; i < 18; i++) {
        const x = hash2(i, 7) * W, y = (hash2(i, 9) * H + zeit * 6 * (hash2(i, 3) - .5)) % H;
        const b = Math.max(0, Math.sin(zeit * (1 + hash2(i, 5) * 2) + i));
        cx.fillStyle = `rgba(120,255,230,${a * b * .7})`;
        cx.fillRect(Math.round(x), Math.round(y < 0 ? y + H : y), 2, 2);
      }
    }
  }

  /* =================== Krillmirade: Blockwelt =================== */
  const T = {}; // Texturen
  const ZEILEN = 230;
  function textur(art, saat) {
    const c = document.createElement("canvas"); c.width = c.height = 16;
    const x = c.getContext("2d"), r = K._intern.rng(saat);
    const pix = (i, j, f) => { x.fillStyle = f; x.fillRect(i, j, 1, 1); };
    const fuell = farben => { for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) pix(i, j, farben[Math.floor(r() * farben.length)]); };
    const STEIN = ["#7a7a7a", "#838383", "#8c8c8c", "#717171", "#7d7d7d", "#878787"];
    const TIEF = ["#4a4d55", "#40434a", "#52555d", "#3a3d44", "#464950"];
    const flecken = (farben, n, hell) => {
      for (let k = 0; k < n; k++) {
        const cxx = 2 + Math.floor(r() * 11), cyy = 2 + Math.floor(r() * 11);
        for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) if (r() < .62) pix(cxx + i - 1, cyy + j - 1, farben[Math.floor(r() * farben.length)]);
        if (hell) pix(cxx - 1, cyy - 1, hell);
      }
    };
    switch (art) {
      case "gras":
        fuell(["#7a4f2e", "#8a5a35", "#6b4226", "#96643c"]);
        for (let i = 0; i < 16; i++) { const tiefe = 3 + Math.floor(r() * 3); for (let j = 0; j < tiefe; j++) pix(i, j, ["#5fbf3a", "#6fd04a", "#4fa830"][Math.floor(r() * 3)]); }
        break;
      case "erde": fuell(["#7a4f2e", "#8a5a35", "#6b4226", "#96643c"]); break;
      case "stein": fuell(STEIN); break;
      case "kies": fuell(["#857b74", "#6e6560", "#9a918a", "#5f5752", "#a39b94"]); break;
      case "kohle": fuell(STEIN); flecken(["#1e1e1e", "#2b2b2b", "#3a3a3a"], 4); break;
      case "eisen": fuell(STEIN); flecken(["#d8af93", "#c4936f", "#e5c9b4"], 4, "#f3e1d3"); break;
      case "kupfer": fuell(STEIN); flecken(["#e07a4a", "#c4643a", "#5fb59a"], 4); break;
      case "gold": fuell(TIEF); flecken(["#ffd23f", "#e6b422", "#fff08a"], 4, "#fffbd0"); break;
      case "redstone": fuell(TIEF); flecken(["#d81e1e", "#ff3b3b", "#9e1010"], 4, "#ff9a9a"); break;
      case "lapis": fuell(TIEF); flecken(["#2445c8", "#3a5ee6", "#1a2f8a"], 4); break;
      case "diamant": fuell(TIEF); flecken(["#5ee6e0", "#8ff5ef", "#2aa7a2"], 4, "#ffffff"); break;
      case "tief":
        fuell(TIEF);
        for (let j = 3; j < 16; j += 5) for (let i = 0; i < 16; i++) if (r() < .7) pix(i, j, "#33363c");
        break;
      case "lava0": case "lava1": case "lava2":
        fuell(["#ff7b1c", "#ff9a2e", "#e85a0c", "#ffb347", "#ff6a00"]);
        for (let k = 0; k < 5; k++) pix(Math.floor(r() * 16), Math.floor(r() * 16), "#ffe08a");
        break;
      case "magma":
        fuell(["#3a1608", "#4a1c0a", "#2e1006"]);
        for (let k = 0; k < 22; k++) pix(Math.floor(r() * 16), Math.floor(r() * 16), ["#ff7b1c", "#e85a0c", "#ffb347"][Math.floor(r() * 3)]);
        break;
      case "grund": fuell(["#1a1a1a", "#3a3a3a", "#555555", "#0d0d0d", "#2a2a2a", "#474747"]); break;
      case "wand": fuell(["#3b3b3b", "#343434", "#414141", "#2e2e2e"]); break;
      case "wandTief": fuell(["#24262b", "#1f2125", "#2a2c31", "#1b1d21"]); break;
    }
    return c;
  }
  function baueTexturen() {
    ["gras", "erde", "stein", "kies", "kohle", "eisen", "kupfer", "gold", "redstone", "lapis", "diamant", "tief",
     "lava0", "lava1", "lava2", "magma", "grund", "wand", "wandTief"].forEach((a, i) => { T[a] = textur(a, 1000 + i * 77); });
  }

  function block(col, row) {
    if (row < 0) return null;
    if (row === 0) return "gras";
    const h = hash2(col, row);
    if (row <= 3 + Math.floor(hash2(col, 999) * 2)) return "erde";
    if (row >= ZEILEN - 4) return row >= ZEILEN - 2 || h < .6 ? "grund" : "tief";
    const tiefZone = row > 70 + Math.floor(rauschen(col * .3, 5) * 8);
    const lavaZone = row > 150;
    // Höhlen
    const hoehle = row > 7 && rauschen(col * .16, row * .2) > (lavaZone ? .64 : .66);
    if (hoehle) {
      if (lavaZone && rauschen(col * .16, (row + 1) * .2) <= .64) return "lava"; // Lava am Höhlenboden
      return tiefZone ? "luftTief" : "luft";
    }
    if (lavaZone && rauschen(col * .25 + 40, row * .25) > .72) return "magma";
    if (!tiefZone) {
      if (rauschen(col * .35 + 9, row * .35) > .78) return "kies";
      if (h < .045) return "kohle";
      if (h < .07) return "eisen";
      if (h < .085) return "kupfer";
      return "stein";
    }
    if (h < .018) return "gold";
    if (h < .034) return "redstone";
    if (h < .044) return "lapis";
    if (h < (lavaZone ? .058 : .05)) return "diamant";
    return "tief";
  }

  let wolkenX = 0, lavaFrame = 0, lavaZeit = 0;
  function zeichneBloecke(dt) {
    const cx = ctxB, W = szene.W, H = szene.H, t = szene.t;
    const bs = W < 520 ? 30 : 38;
    const boden0 = H * .44;
    const scroll = t * (ZEILEN * bs - H + boden0);
    cx.clearRect(0, 0, W, H);
    // Himmel
    const bodenY = boden0 - scroll;
    if (bodenY > 0) {
      const g = cx.createLinearGradient(0, 0, 0, bodenY);
      g.addColorStop(0, "#5aa9f5"); g.addColorStop(1, "#a9d8ff");
      cx.fillStyle = g; cx.fillRect(0, 0, W, bodenY);
      // Sonne & Wolken
      cx.fillStyle = "#fff6b8"; cx.fillRect(Math.round(W * .78), Math.round(bodenY * .22 - 20), 40, 40);
      wolkenX = (wolkenX + dt * 8) % (W + 300);
      cx.fillStyle = "rgba(255,255,255,.92)";
      [[0, .18, 5], [260, .38, 4], [520, .12, 6], [760, .3, 3]].forEach(([off, yf, n]) => {
        const x = ((off + wolkenX) % (W + 300)) - 150, y = Math.round(bodenY * yf);
        cx.fillRect(Math.round(x), y, n * 24, 16); cx.fillRect(Math.round(x + 16), y - 10, (n - 1) * 20, 12);
      });
    }
    // Blöcke
    lavaZeit += dt; if (lavaZeit > .45) { lavaZeit = 0; lavaFrame = (lavaFrame + 1) % 3; }
    const ersteZeile = Math.max(0, Math.floor((scroll - boden0) / bs) - 1);
    const letzteZeile = Math.min(ZEILEN - 1, Math.ceil((scroll - boden0 + H) / bs) + 1);
    const spalten = Math.ceil(W / bs) + 1, versatz = Math.floor((W % bs) / 2) - bs / 2;
    const lava = [], fackeln = [];
    for (let row = ersteZeile; row <= letzteZeile; row++) {
      const y = Math.round(boden0 + row * bs - scroll);
      for (let col = 0; col < spalten; col++) {
        const x = Math.round(versatz + col * bs);
        let b = block(col, row);
        if (b === "luft" || b === "luftTief") {
          cx.drawImage(T[b === "luft" ? "wand" : "wandTief"], x, y, bs, bs);
          cx.fillStyle = "rgba(0,0,0,.3)"; cx.fillRect(x, y, bs, bs);
          const unten = block(col, row + 1);
          if (b === "luft" && row < 140 && unten !== "luft" && unten !== "luftTief" && hash2(col * 3, row * 7) < .16) fackeln.push([x, y]);
          continue;
        }
        if (b === "lava") { b = "lava" + lavaFrame; lava.push([x, y]); }
        if (b) cx.drawImage(T[b], x, y, bs, bs);
      }
    }
    // Fackeln
    const zeit = performance.now() / 1000;
    fackeln.forEach(([x, y]) => {
      const fl = .8 + .2 * Math.sin(zeit * 9 + x);
      const fx = x + bs / 2, fy = y + bs * .45;
      const g = cx.createRadialGradient(fx, fy, 0, fx, fy, bs * 2.6);
      g.addColorStop(0, `rgba(255,190,90,${.38 * fl})`); g.addColorStop(1, "rgba(255,190,90,0)");
      cx.fillStyle = g; cx.fillRect(fx - bs * 2.6, fy - bs * 2.6, bs * 5.2, bs * 5.2);
      cx.fillStyle = "#6b4a2a"; cx.fillRect(Math.round(fx - 2), Math.round(y + bs * .45), 4, Math.round(bs * .5));
      cx.fillStyle = `rgba(255,${200 + Math.round(40 * fl)},80,1)`; cx.fillRect(Math.round(fx - 3), Math.round(y + bs * .3), 6, 6);
      cx.fillStyle = "#fff7c2"; cx.fillRect(Math.round(fx - 1), Math.round(y + bs * .33), 2, 2);
    });
    // Dunkelheit mit Helmlampe
    const dunkel = Math.min(.8, Math.max(0, (t - .015) * 2.2));
    if (dunkel > 0) {
      const mx = W / 2, my = H * .42, r0 = Math.min(W, H) * .16, r1 = Math.max(W, H) * .75;
      const g = cx.createRadialGradient(mx, my, r0, mx, my, r1);
      g.addColorStop(0, `rgba(5,4,3,${dunkel * .35})`); g.addColorStop(1, `rgba(5,4,3,${dunkel})`);
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    }
    // Lava leuchtet durch die Dunkelheit
    if (lava.length) {
      cx.globalCompositeOperation = "lighter";
      lava.slice(0, 40).forEach(([x, y]) => {
        const g = cx.createRadialGradient(x + bs / 2, y + bs / 2, 0, x + bs / 2, y + bs / 2, bs * 1.8);
        g.addColorStop(0, "rgba(255,110,20,.32)"); g.addColorStop(1, "rgba(255,110,20,0)");
        cx.fillStyle = g; cx.fillRect(x - bs * 1.3, y - bs * 1.3, bs * 3.6, bs * 3.6);
      });
      cx.globalCompositeOperation = "source-over";
    }
  }

  /* =================== Effekte (oberste Ebene) =================== */
  G.explosion = function (x, y, opt) {
    if (G.ruhig) return;
    opt = Object.assign({ n: 30, farben: ["#ffd166"], art: "konfetti", kraft: 1 }, opt);
    for (let i = 0; i < opt.n; i++) {
      const w = Math.random() * Math.PI * 2, v = (120 + Math.random() * 260) * opt.kraft;
      const p = { x, y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 120 * opt.kraft, g: 520, leben: .9 + Math.random() * .8, alter: 0,
        s: 3 + Math.floor(Math.random() * 4), farbe: opt.farben[Math.floor(Math.random() * opt.farben.length)], art: opt.art, rot: Math.random() * 6 };
      if (opt.art === "blasen") { p.vx *= .5; p.vy = -60 - Math.random() * 180; p.g = -40; p.s = 3 + Math.random() * 6; }
      if (opt.art === "brocken") { p.vy = -160 - Math.random() * 240 * opt.kraft; p.vx *= .7; p.g = 900; p.s = 4 + Math.floor(Math.random() * 6); }
      if (opt.art === "funken") { p.g = 60; p.leben = .6 + Math.random() * .7; p.s = 2 + Math.floor(Math.random() * 3); }
      szene.fx.push(p);
    }
  };
  G.explosionAm = function (el, opt) {
    const r = el.getBoundingClientRect();
    G.explosion(r.left + r.width / 2, r.top + r.height / 2, opt);
  };
  G.wackeln = function (staerke) { if (!G.ruhig) szene.wackeln = Math.max(szene.wackeln, staerke || 8); };
  G.blitz = function (farbe) {
    if (G.ruhig) return;
    const b = $("blitz"); if (!b) return;
    b.style.background = farbe;
    b.classList.remove("an"); void b.offsetWidth; b.classList.add("an");
  };
  // Pixel-Überblendung beim Weltwechsel: deckt zu, ruft mitte() auf, deckt wieder auf
  G.ueberblende = function (farbe, mitte) {
    if (G.ruhig) { mitte(); return; }
    szene.wechsel = { start: performance.now(), farbe, mitte, erledigt: false };
  };

  function zeichneFx(dt) {
    const cx = ctxF, W = szene.W, H = szene.H;
    cx.clearRect(0, 0, W, H);
    szene.fx = szene.fx.filter(p => (p.alter += dt) < p.leben);
    szene.fx.forEach(p => {
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= (1 - dt * 1.2); p.rot += dt * 8;
      const a = 1 - p.alter / p.leben;
      cx.globalAlpha = Math.max(0, a);
      if (p.art === "blasen") {
        const r = Math.round(p.s);
        cx.fillStyle = p.farbe;
        cx.fillRect(Math.round(p.x - r), Math.round(p.y - r), r * 2, 2); cx.fillRect(Math.round(p.x - r), Math.round(p.y + r - 2), r * 2, 2);
        cx.fillRect(Math.round(p.x - r), Math.round(p.y - r), 2, r * 2); cx.fillRect(Math.round(p.x + r - 2), Math.round(p.y - r), 2, r * 2);
      } else if (p.art === "funken") {
        cx.fillStyle = p.farbe;
        const s = p.s, x = Math.round(p.x), y = Math.round(p.y);
        cx.fillRect(x - s, y, s * 3, s); cx.fillRect(x, y - s, s, s * 3);
      } else {
        cx.fillStyle = p.farbe;
        const s = p.art === "konfetti" ? Math.max(2, Math.round(p.s * Math.abs(Math.cos(p.rot)))) : p.s;
        cx.fillRect(Math.round(p.x), Math.round(p.y), s, p.s);
      }
    });
    cx.globalAlpha = 1;
    // Weltwechsel
    const w = szene.wechsel;
    if (w) {
      const dauer = 380, p = (performance.now() - w.start) / dauer;
      const groesse = Math.max(24, Math.round(Math.min(W, H) / 14));
      const spalten = Math.ceil(W / groesse), zeilen = Math.ceil(H / groesse);
      let deckung = p < 1 ? p : 2 - p;
      if (p >= 1 && !w.erledigt) { w.erledigt = true; w.mitte(); }
      if (p >= 2) { szene.wechsel = null; return; }
      cx.fillStyle = w.farbe;
      for (let j = 0; j < zeilen; j++) for (let i = 0; i < spalten; i++) {
        const schwelle = (hash2(i, j) * .6) + (j / zeilen) * .4;
        if (schwelle < deckung * 1.05) cx.fillRect(i * groesse, j * groesse, groesse + 1, groesse + 1);
      }
    }
  }

  /* =================== Skin-Szenen (siehe skins.js) =================== */
  // Eine Skin-Szene zeichnet den kompletten Hintergrund selbst (deckend) auf die Block-Ebene.
  G.skinSzene = null;
  G.setzeSkinSzene = function (r) {
    G.skinSzene = r || null;
    if (ctxB) ctxB.clearRect(0, 0, szene.W, szene.H);
    if (r && r.aktiviert) r.aktiviert();
  };
  G._x = { szene, T, SPRITES, zeichneMuster, hash2, rauschen, leicht };

  /* =================== Hauptschleife =================== */
  let zuletzt = performance.now();
  function schleife(now) {
    const dt = Math.min(.05, (now - zuletzt) / 1000); zuletzt = now;
    // weiche Annäherung an die Zieltiefe (wie die CSS-Transition der Meeressäule)
    szene.t += (szene.tZiel - szene.t) * (1 - Math.exp(-dt * 2.4));
    if (Math.abs(szene.tZiel - szene.t) < 1e-4) szene.t = szene.tZiel;
    ctxP.clearRect(0, 0, szene.W, szene.H);
    const sk = G.skinSzene;
    if (sk) {
      try { sk.zeichne(ctxB, dt, szene.W, szene.H); } catch (e) { console.error(e); G.skinSzene = null; }
      if (sk.partikel) zeichnePartikel(dt);
    } else {
      if (szene.welt === "meer") zeichneKreaturen(dt); else zeichneBloecke(dt);
      zeichnePartikel(dt);
    }
    zeichneFx(dt);
    // Bildschirm wackeln
    if (szene.wackeln > .3) {
      szene.wackeln *= Math.pow(.02, dt);
      const x = (Math.random() - .5) * szene.wackeln, y = (Math.random() - .5) * szene.wackeln;
      document.documentElement.style.setProperty("--wx", x.toFixed(1) + "px");
      document.documentElement.style.setProperty("--wy", y.toFixed(1) + "px");
    } else if (szene.wackeln) {
      szene.wackeln = 0;
      document.documentElement.style.setProperty("--wx", "0px");
      document.documentElement.style.setProperty("--wy", "0px");
    }
    requestAnimationFrame(schleife);
  }

  G.start = function () {
    cvP = $("blasen"); ctxP = cvP.getContext("2d");
    cvB = $("bloecke"); ctxB = cvB.getContext("2d");
    cvF = $("fx"); ctxF = cvF.getContext("2d");
    baueTexturen();
    groesse(); fuellePartikel();
    window.addEventListener("resize", () => { groesse(); fuellePartikel(); });
    if (G.ruhig) {
      // ruhiges Bild ohne Dauer-Animation
      const statisch = () => {
        szene.t = szene.tZiel; ctxP.clearRect(0, 0, szene.W, szene.H);
        if (G.skinSzene) G.skinSzene.zeichne(ctxB, 0, szene.W, szene.H); else if (szene.welt === "mine") zeichneBloecke(0);
        setTimeout(statisch, 500);
      };
      statisch();
    } else requestAnimationFrame(schleife);
  };

  /* =================== Sound (WebAudio-Synth) =================== */
  let ac = null;
  G.tonAn = (K.speicher && K.speicher.lies("ton")) !== false;
  G.setzeTon = function (an) { G.tonAn = an; K.speicher.schreib("ton", an); };
  function audio() {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  function note(f, start, dauer, typ, laut, bis) {
    const a = audio(); if (!a) return;
    const t0 = a.currentTime + start, o = a.createOscillator(), g = a.createGain();
    o.type = typ || "square"; o.frequency.setValueAtTime(f, t0);
    if (bis) o.frequency.exponentialRampToValueAtTime(bis, t0 + dauer);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(laut || .06, t0 + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + dauer);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dauer + .02);
  }
  function rausch(start, dauer, laut, frequenz) {
    const a = audio(); if (!a) return;
    const n = Math.floor(a.sampleRate * dauer), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const q = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t0 = a.currentTime + start;
    q.buffer = buf; f.type = "lowpass"; f.frequency.value = frequenz || 900; g.gain.value = laut || .2;
    q.connect(f).connect(g).connect(a.destination); q.start(t0);
  }
  const TONLEITER = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093];
  const NOTEN = { plankton: 2, besser: 2, schwarm: 3, rar: 4, tief: 5, krill: 7 };
  G.ton = function (name, weltId) {
    if (!G.tonAn) return;
    try {
      const mine = weltId === "mine";
      switch (name) {
        case "klick": note(880, 0, .05, "square", .025); break;
        case "falsch": note(196, 0, .1, "sawtooth", .045); note(147, .07, .14, "sawtooth", .04); break;
        case "tick": note(1320, 0, .035, "square", .025); break;
        case "nix":
          note(392, 0, .5, "triangle", .07, 98);
          if (mine) rausch(0, .25, .25, 500); else note(220, .05, .4, "sine", .05, 80);
          break;
        case "ergebnis": [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * .09, .22, "square", .04)); break;
        case "sieg":
          [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) => note(f, i * .1, .26, "square", .045));
          break;
        case "wechsel": note(330, 0, .12, "triangle", .05, mine ? 165 : 660); break;
        case "abschuss": rausch(0, .22, .32, 1400); note(160, 0, .18, "square", .05, 55); break;
        case "zisch": rausch(0, .5, .18, 2600); note(300, 0, .45, "sawtooth", .025, 900); break;
        case "bogen": note(420, 0, .07, "triangle", .06, 140); rausch(0, .08, .12, 3000); break;
        case "einschlag": rausch(0, .45, .4, 380); note(110, 0, .35, "sine", .09, 40); break;
        case "plopp": note(520, 0, .05, "square", .035, 260); break;
        case "donner": rausch(0, .9, .45, 260); rausch(0, .12, .35, 5000); note(70, 0, .8, "sine", .08, 30); break;
        case "feuerwerk": rausch(0, .35, .3, 1800); for (let i = 0; i < 5; i++) note(1800 + Math.random() * 1500, .12 + i * .06, .08, "square", .02); break;
        case "rohr": note(140, 0, .25, "sawtooth", .05, 60); rausch(.05, .3, .2, 600); note(90, .25, .2, "square", .04, 45); break;
        default:
          if (name.startsWith("stufe:")) {
            const s = name.slice(6), n = NOTEN[s] || 2;
            if (mine) rausch(0, .12, .35, 700); else note(260, 0, .14, "sine", .07, 820);
            const basis = s === "besser" ? 1 : 0;
            for (let i = 0; i < n; i++) note(TONLEITER[Math.min(TONLEITER.length - 1, i + basis)], .06 + i * .07, .16, mine ? "square" : "triangle", .045);
            if (s === "krill") for (let i = 0; i < 6; i++) note(2093 + i * 220, .6 + i * .05, .12, "sine", .03);
          }
      }
    } catch (e) { /* Audio egal */ }
  };
})(window.K);
