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

  // dasselbe Sprite auf eine Leinwand, mittig um x/y und so groß, dass es in ein Quadrat mit dieser Kante passt
  G.male = function (cx, name, x, y, kante) {
    const s = SPRITES[name], h = s.px.length, w = s.px[0].length, p = Math.max(1, Math.floor(kante / Math.max(w, h)));
    const x0 = Math.round(x - w * p / 2), y0 = Math.round(y - h * p / 2);
    s.px.forEach((zeile, j) => { for (let i = 0; i < w; i++) { const f = s.pal[zeile[i]]; if (f) { cx.fillStyle = f; cx.fillRect(x0 + i * p, y0 + j * p, p, p); } } });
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
  // sofort = ohne das weiche Nachziehen (die Regie fährt die Tiefe selbst Bild für Bild)
  G.setzeTiefe = function (t, sofort) { szene.tZiel = Math.max(0, Math.min(1, t)); if (sofort) szene.t = szene.tZiel; };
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
    baueDunkel(); baueBoden(); groesseLicht();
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

  /* Vorgerenderte Pixel-Sprites: einmal auf ein kleines Canvas gemalt, danach nur noch drawImage.
     Muster sind rechtsbündig aufgefüllt, damit Spiegeln nie verrutscht. */
  const rast = m => { const w = Math.max(...m.map(z => z.length)); return m.map(z => z.padEnd(w, ".")); };
  const SPRITE_CV = new Map();
  function spriteCv(muster, s, farben, spiegel, schluessel) {
    const key = schluessel + ":" + s + (spiegel ? "m" : "");
    let c = SPRITE_CV.get(key); if (c) return c;
    const w = muster[0].length, h = muster.length;
    c = document.createElement("canvas"); c.width = w * s; c.height = h * s;
    const x = c.getContext("2d");
    muster.forEach((z, j) => {
      for (let i = 0; i < w; i++) {
        const f = farben[z[i]]; if (!f) continue;
        x.fillStyle = f; x.fillRect((spiegel ? w - 1 - i : i) * s, j * s, s, s);
      }
    });
    SPRITE_CV.set(key, c); return c;
  }

  // Muster schauen nach rechts; "spiegel" dreht sie nach links
  const SCHILDKROETE = [rast([
    "......hhhhh.....", "....hhHhhHhhh...", "..hhHhhHhhHhhggg", ".hhhhhhhhhhhhggk", "..ssssssssssgg..", "..ff..ssssss.ff.", ".ff..........ff."]),
    rast(["......hhhhh.....", "....hhHhhHhhh...", "..hhHhhHhhHhhggg", ".hhhhhhhhhhhhggk", "..ssssssssssgg..", "....ssssssss.ff.", "...ff.......f..."])];
  const SCHILDKROETE_F = { h: "#4f8a4a", H: "#6fae5f", g: "#8aa65a", k: "#10201a", s: "#c9b97a", f: "#5e9a52" };
  const DELFIN = rast([
    "..........dd......", ".........ddd......", "..dddddddddddddd..", ".ddddddddddddkddd.", "dd.lllllllllllllll", "dd...ll....ddd....", "d................."]);
  const DELFIN_F = { d: "#5b7f99", l: "#cfe3ee", k: "#0b1a24" };
  const WAL = rast([
    "............dddddddd..........", "..........dddddddddddd........", "d.......dddddddddddddddd......", "dd.....dddddddddddddddddddd...",
    ".ddd.dddddddddddddddddddddddd.", "..dddddddddddddddddddddddddkdd", "...dd.dlllllllllllllllllldddd.", "......dlllllllllllllllld......",
    ".......ddllllllllllddd........", "..............ddddd..........."]);
  const WAL_F = { d: "#062440", l: "#134a74", k: "#7fb8dc" };
  const LATERNE = rast(["..oo.", "oooog", "..oo."]);
  const KALMAR = rast([
    "....mmm....", "...mmmmm...", "..mmmmmmm..", ".ffmmmmmff.", ".fmmmmmmmf.", "..mmmmmmm..", "..mmmmmmm..", "..mmmmmmm..",
    "..mmmmmmm..", ".mmmmmmmmm.", ".mEEmmmEEm.", ".mEEmmmEEm."]);
  const KALMAR_ARME = [rast([".mm.mmm.mm.", ".m..m.m..m.", "m...m.m...m", ".m..m.m..m.", "m..m...m..m", ".m..m.m..m.", "m....m....m"]),
    rast(["..mm.m.mm..", ".m..m.m..m.", ".m..m.m..m.", "m...m.m...m", ".m..m.m..m.", "m...m.m...m", ".m.m...m.m."])];
  const KALMAR_F = { m: "#4a1830", f: "#6a2444", E: "#ffe9a0" };
  const FLEDERMAUS = [rast(["w.......w", "ww.b.b.ww", "wwwbrbwww", ".wwbbbww.", "...b.b..."]),
    rast(["...b.b...", ".wwbrbww.", "wwwbbbwww", "ww.....ww", "w.......w"])];
  const FLEDERMAUS_F = { w: "#4b3f63", b: "#352c47", r: "#ff5a5a" };

  const zaehleArt = art => { let n = 0; for (let i = 0; i < szene.kreaturen.length; i++) if (szene.kreaturen[i].art === art) n++; return n; };
  const zwischen = (x, a, b) => x > a && x < b;

  function spawnKreatur() {
    if (szene.welt === "mine") return spawnMine();
    const t = szene.t, W = szene.W, H = szene.H, rechts = Math.random() < .5, mobil = W < 600;
    const ra = Math.random();
    const richt = rechts ? 1 : -1;
    if (t < .2 && ra < .16 && !zaehleArt("schildkroete")) { // Meeresschildkröte
      return { art: "schildkroete", b: 60, x: rechts ? -50 : W + 50, y: H * (.14 + Math.random() * .5), v: richt * (14 + Math.random() * 8), ph: Math.random() * 6, s: mobil ? 3 : 4 };
    }
    if (t < .12 && ra >= .16 && ra < .28 && !zaehleArt("delfin")) { // Delfin springt in Bögen
      return { art: "delfin", b: 90, x: rechts ? -80 : W + 80, y: H * (.14 + Math.random() * .2), v: richt * (70 + Math.random() * 30), ph: Math.random() * 6, s: mobil ? 3 : 4 };
    }
    if (zwischen(t, .03, .24) && ra >= .28 && ra < .36 && !zaehleArt("wal")) { // große, langsame Silhouette
      const s = mobil ? 5 : 8;
      return { art: "wal", b: 15 * s + 20, x: rechts ? -(15 * s) : W + 15 * s, y: H * (.72 + Math.random() * .16), v: richt * (9 + Math.random() * 5), ph: Math.random() * 6, s };
    }
    if (zwischen(t, .13, .64) && ra >= .36 && ra < .56) { // Laternenfisch-Schwarm: leuchtende Pünktchen
      const n = 7 + Math.floor(Math.random() * 6);
      return { art: "laterne", b: 120, x: rechts ? -90 : W + 90, y: H * (.1 + Math.random() * .8), v: richt * (22 + Math.random() * 14), ph: Math.random() * 6, s: mobil ? 3 : 4,
        fische: Array.from({ length: n }, () => ({ dx: Math.random() * 80, dy: (Math.random() - .5) * 50, ph: Math.random() * 6 })) };
    }
    if (zwischen(t, .2, .66) && ra >= .56 && ra < .6 && !zaehleArt("kalmar")) { // Riesenkalmar am Rand
      const s = mobil ? 5 : 6, links = Math.random() < .5;
      return { art: "kalmar", b: 90, x: links ? W * (.01 + Math.random() * .06) + 30 : W * (.9 + Math.random() * .06) - 30, y: H + 80, v: -(9 + Math.random() * 6), ph: Math.random() * 6, s };
    }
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
  function spawnMine() {
    const t = szene.t, W = szene.W, H = szene.H, rechts = Math.random() < .5;
    if (zwischen(t, .03, .5) && zaehleArt("fledermaus") < (W < 600 ? 2 : 3)) {
      return { art: "fledermaus", b: 40, x: rechts ? -30 : W + 30, y: H * (.15 + Math.random() * .6), v: (rechts ? 1 : -1) * (40 + Math.random() * 40), ph: Math.random() * 6, s: W < 600 ? 3 : 4 };
    }
    return null;
  }

  function zeichneKreaturen(dt) {
    const cx = ctxP, W = szene.W, H = szene.H, t = szene.t;
    const kreaturen = szene.kreaturen;
    if (kreaturen.length < (W < 600 ? 5 : 8) && Math.random() < dt * .7) {
      const k = spawnKreatur(); if (k) kreaturen.push(k);
    }
    szene.kreaturen = szene.kreaturen.filter(k => k.x > -(k.b || 160) - 40 && k.x < W + (k.b || 160) + 40 && k.y > -(k.b || 80) && k.y < H + (k.b || 80));
    reagiere(dt);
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
      } else if (k.art === "schildkroete") {
        k.x += k.v * dt;
        const a = Math.max(0, Math.min(1, (.22 - t) * 12)); if (a <= 0) return;
        const c = spriteCv(SCHILDKROETE[Math.sin(k.ph * 2.2) > 0 ? 0 : 1], k.s, SCHILDKROETE_F, k.v < 0, "sk" + (Math.sin(k.ph * 2.2) > 0 ? 0 : 1));
        cx.globalAlpha = a * .9;
        cx.drawImage(c, Math.round(k.x - c.width / 2), Math.round(k.y + Math.sin(k.ph * .9) * 6));
        cx.globalAlpha = 1;
      } else if (k.art === "delfin") {
        k.x += k.v * dt;
        const a = Math.max(0, Math.min(1, (.14 - t) * 14)); if (a <= 0) return;
        const c = spriteCv(DELFIN, k.s, DELFIN_F, k.v < 0, "df");
        cx.globalAlpha = a * .9;
        cx.drawImage(c, Math.round(k.x - c.width / 2), Math.round(k.y - Math.abs(Math.sin(k.ph * 1.3)) * 46));
        cx.globalAlpha = 1;
      } else if (k.art === "wal") {
        k.x += k.v * dt;
        const a = Math.min(1, (t - .03) * 40, (.26 - t) * 25); if (a <= 0) return;
        const c = spriteCv(WAL, k.s, WAL_F, k.v < 0, "wal");
        cx.globalAlpha = a * .62;
        cx.drawImage(c, Math.round(k.x - c.width / 2), Math.round(k.y + Math.sin(k.ph * .5) * 8));
        cx.globalAlpha = 1;
      } else if (k.art === "laterne") {
        k.x += k.v * dt;
        const a = Math.min(1, (t - .13) * 20, (.68 - t) * 14); if (a <= 0) return;
        const dir = k.v > 0 ? -1 : 1, s = k.s;
        const c = spriteCv(LATERNE, s, { o: "#1f4160", g: "#8dfff0" }, k.v < 0, "lat");
        cx.globalAlpha = a * .9;
        k.fische.forEach(f => {
          const fx = Math.round(k.x + f.dx * dir), fy = Math.round(k.y + f.dy + Math.sin(k.ph * 2 + f.ph) * 3);
          cx.drawImage(c, fx, fy);
          if (Math.sin(k.ph * 3 + f.ph) > -.3) { cx.fillStyle = "rgba(125,255,230,.12)"; cx.fillRect(fx - s, fy - s, s * 7, s * 5); }
        });
        cx.globalAlpha = 1;
      } else if (k.art === "kalmar") {
        k.y += k.v * dt; k.x += Math.sin(k.ph * .4) * dt * 6;
        const a = Math.min(1, (t - .2) * 20, (.68 - t) * 14); if (a <= 0) return;
        const s = k.s, ar = Math.sin(k.ph * 2.4) > 0 ? 0 : 1;
        const kopf = spriteCv(KALMAR, s, KALMAR_F, false, "kal");
        const arme = spriteCv(KALMAR_ARME[ar], s, KALMAR_F, false, "kalarm" + ar);
        const x = Math.round(k.x - kopf.width / 2), y = Math.round(k.y);
        cx.globalAlpha = a * .6;
        cx.drawImage(kopf, x, y); cx.drawImage(arme, x, y + kopf.height);
        cx.globalAlpha = a * (.5 + .3 * Math.sin(k.ph * 3)); // Augen leuchten
        cx.fillStyle = "#ffe9a0"; cx.fillRect(x + 2 * s, y + 10 * s, 2 * s, s); cx.fillRect(x + 7 * s, y + 10 * s, 2 * s, s);
        cx.globalAlpha = 1;
      } else if (k.art === "fledermaus") {
        k.x += k.v * dt;
        const a = Math.min(1, (t - .03) * 30, (.52 - t) * 12); if (a <= 0) return;
        const fr = Math.floor(k.ph * 9) % 2;
        const c = spriteCv(FLEDERMAUS[fr], k.s, FLEDERMAUS_F, false, "fm" + fr);
        cx.globalAlpha = a;
        cx.drawImage(c, Math.round(k.x - c.width / 2), Math.round(k.y + Math.sin(k.ph * 3) * 14));
        cx.globalAlpha = 1;
      } else if (k.art === "qualle") {
        k.y += k.v * dt * (0.6 + 0.4 * Math.max(0, Math.sin(k.ph * 2)));
        const s = 3, x = Math.round(k.x), y = Math.round(k.y), puls = Math.sin(k.ph * 2) > 0 ? 1 : 0;
        const lb = k.leucht > 0 ? k.leucht : 0;
        cx.fillStyle = `rgba(${k.farbe},${.45 + .45 * lb})`;
        cx.fillRect(x - 4 * s, y, 8 * s, s); cx.fillRect(x - 5 * s - puls * s, y + s, (10 + puls * 2) * s, 2 * s);
        cx.fillStyle = `rgba(${k.farbe},${.25 + .5 * lb})`;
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
    if (szene.welt === "meer" && t > .35) {
      const a = Math.min(1, (t - .35) * 3), zeit = performance.now() / 1000;
      for (let i = 0; i < 18; i++) {
        const x = hash2(i, 7) * W, y = (hash2(i, 9) * H + zeit * 6 * (hash2(i, 3) - .5)) % H;
        const b = Math.max(0, Math.sin(zeit * (1 + hash2(i, 5) * 2) + i));
        cx.fillStyle = `rgba(120,255,230,${a * b * .7})`;
        cx.fillRect(Math.round(x), Math.round(y < 0 ? y + H : y), 2, 2);
      }
    }
  }

  /* Wasseroberfläche mit Wellenkamm und Lichtreflexen (nur ganz oben) */
  function zeichneOberflaeche(zeit) {
    const cx = ctxP, W = szene.W, H = szene.H, t = szene.t;
    const a = 1 - t / .16; if (a <= 0) return;
    const ys = Math.round(H * .035 - t * H * 7);
    if (ys > -12) {
      if (ys > 0) { cx.fillStyle = "rgba(236,250,255,.9)"; cx.fillRect(0, 0, W, ys); }
      for (let x = 0; x < W; x += 6) {
        const dy = Math.round(Math.sin(x * .045 + zeit * 1.6) * 2 + Math.sin(x * .11 - zeit * 2.3));
        cx.fillStyle = "rgba(255,255,255,.8)"; cx.fillRect(x, ys + dy, 6, 3);
        cx.fillStyle = "rgba(170,230,255,.4)"; cx.fillRect(x, ys + dy + 3, 6, 4);
      }
    }
    // Lichtreflexe im Wasser (feste Punkte, blinken, wandern langsam)
    for (let i = 0; i < 22; i++) {
      const w = 8 + Math.floor(hash2(i, 31) * 18), x = (hash2(i, 33) * (W + w) + zeit * (5 + hash2(i, 35) * 9)) % (W + w) - w;
      const y = hash2(i, 37) * H * .5, b = .5 + .5 * Math.sin(zeit * (.8 + hash2(i, 39) * 1.6) + i * 2);
      cx.fillStyle = `rgba(255,255,255,${(.05 + .16 * b) * a})`;
      cx.fillRect(Math.round(x), Math.round(y), w, 2);
      if (i % 3 === 0) { cx.fillStyle = `rgba(255,255,255,${.45 * b * a})`; cx.fillRect(Math.round(x + w / 2), Math.round(y) - 2, 2, 2); }
    }
  }

  /* Meeresboden ab t > .84: Ablagerungen, Schwarze Raucher, Röhrenwürmer, Wrack und Schatzkiste.
     Das Standbild wird einmal vorgerendert; nur Rauch, Glut und Würmer sind live. */
  let bodenCv = null, bodenInfo = null;
  const BODEN_OBEN = 130;
  function baueBoden() {
    const W = szene.W, H = szene.H; if (!W) return;
    const hb = Math.round(H * .2), ch = hb + BODEN_OBEN, B = 4;
    const c = bodenCv || (bodenCv = document.createElement("canvas"));
    c.width = W; c.height = ch;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    const oben = col => BODEN_OBEN + Math.round((rauschen(col * .09, 3) * 22 + rauschen(col * .4, 8) * 6) / B) * B;
    const spalten = Math.ceil(W / B);
    const FARBEN = ["#0b0f14", "#10161d", "#0d1218", "#161e27", "#090c10"];
    for (let col = 0; col < spalten; col++) {
      const y0 = oben(col);
      for (let y = y0; y < ch; y += B) {
        const h = hash2(col, y / B);
        x.fillStyle = y === y0 ? "#233140" : FARBEN[Math.floor(h * FARBEN.length)];
        x.fillRect(col * B, y, B, B);
        if (h > .985) { x.fillStyle = "#3a4a5a"; x.fillRect(col * B, y, B, B); }
      }
    }
    const bei = px => oben(Math.floor(px / B));
    const rauch = [], wuermer = [];
    // Wrack (schräg im Sand)
    const WR = rast([
      "........m..........", "........m..........", "........mm.....f...", ".......mmm....ff...", "..hhhhhhhhhhhhhhh..", ".hhpphhpphhpphhhhh.",
      ".hhhhhhhhhhhhhhhhhh", "..hhssshhssshhhhhh.", "...hhhhhhhhhhhhhh..", "......hhhhhhhh....."]);
    const wrs = 5, wx = Math.round(W * .3), wy = bei(wx + 40) - WR.length * wrs + 14;
    x.save(); x.translate(wx + WR[0].length * wrs / 2, wy + WR.length * wrs / 2); x.rotate(-.12); x.translate(-WR[0].length * wrs / 2, -WR.length * wrs / 2);
    x.drawImage(spriteCv(WR, wrs, { h: "#3a2b1f", m: "#2f2218", p: "#4d3a29", s: "#1a130e", f: "#46341f" }, false, "wrack"), 0, 0);
    x.restore();
    // Schatzkiste
    const KI = rast(["..bbbbbbbb..", ".bbddddddbb.", "bbddddddddbb", "bgggggggggb.", "bbbbyybbbbb.", "bbbbbbbbbbb.", "bbbbbbbbbbb."]);
    const kx = Math.round(W * .7), kis = 4;
    x.drawImage(spriteCv(KI, kis, { b: "#5a3d24", d: "#6e4d2e", g: "#9a7830", y: "#ffd166" }, false, "kiste"), kx, bei(kx + 20) - KI.length * kis + 8);
    // Schwarze Raucher + Röhrenwürmer an den Rändern
    [.09, .92].forEach(f => {
      const sx = Math.round(W * f), basis = bei(sx) + 10, hoehe = 100;
      for (let j = 0; j < hoehe; j += B) {
        const breite = 12 + Math.round((1 - j / hoehe) * 6) * B / 2 * 2; // unten breiter
        const bx = sx - breite / 2 + Math.round(Math.sin(j * .09) * 2);
        const gy = basis - j - B;
        x.fillStyle = (j / B) % 3 ? "#1a1a21" : "#26262f"; x.fillRect(bx, gy, breite, B);
        x.fillStyle = "#0e0e13"; x.fillRect(bx + breite - 4, gy, 4, B);
      }
      x.fillStyle = "#b8392a"; x.fillRect(sx - 6, basis - hoehe - 2, 12, 4);
      x.fillStyle = "#e8622c"; x.fillRect(sx - 3, basis - hoehe - 2, 6, 2);
      rauch.push({ x: sx, y: basis - hoehe });
      for (let i = 0; i < 6; i++) wuermer.push({ x: sx + (f < .5 ? 16 : -16) + (i - 3) * 6 * (f < .5 ? 1 : -1), y: basis - 2 + (i % 2) * 3, h: 10 + hash2(i, Math.round(sx)) * 14 });
    });
    bodenInfo = { rauch, wuermer, ch };
  }
  function zeichneBoden(zeit) {
    const t = szene.t; if (t <= .84 || !bodenCv || !bodenInfo) return;
    const cx = ctxP, H = szene.H, p = Math.min(1, (t - .84) / .14), pp = p * p * (3 - 2 * p);
    const oy = Math.round(H - bodenInfo.ch * pp);
    cx.drawImage(bodenCv, 0, oy);
    if (pp < .5) return;
    const a = (pp - .5) * 2;
    bodenInfo.wuermer.forEach((w, i) => {
      const sw = Math.round(Math.sin(zeit * 1.4 + i) * 2);
      cx.globalAlpha = a;
      cx.fillStyle = "#e6dccb"; cx.fillRect(w.x + (sw >> 1), oy + w.y - w.h, 3, w.h);
      cx.fillStyle = "#e0364b"; cx.fillRect(w.x + sw, oy + w.y - w.h - 4, 3, 5);
    });
    bodenInfo.rauch.forEach((r, ri) => {
      cx.globalAlpha = a * (.5 + .5 * Math.sin(zeit * 6 + ri));
      cx.fillStyle = "rgba(255,110,50,.35)"; cx.fillRect(r.x - 12, oy + r.y - 8, 24, 10);
      for (let k = 0; k < 7; k++) {
        const ph = (zeit * .3 + k / 7 + ri * .31) % 1, s = 4 + Math.round(ph * 3) * 4;
        cx.globalAlpha = a * .5 * (1 - ph);
        cx.fillStyle = "#2c2d36";
        cx.fillRect(Math.round(r.x - s / 2 + Math.sin(ph * 7 + k) * 8 * ph), Math.round(oy + r.y - ph * H * .3), s, s);
      }
    });
    cx.globalAlpha = 1;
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

  /* Vorgerenderte Verläufe: Fackel- und Lavaglühen sowie die Dunkelheit werden einmal gemalt
     und danach nur noch mit drawImage (und globalAlpha) aufgetragen. */
  let glutCv = null, lavaGlutCv = null, dunkelCv = null;
  function baueGlow() {
    const mk = (r, g, b) => {
      const c = document.createElement("canvas"); c.width = c.height = 128;
      const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, `rgba(${r},${g},${b},1)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
      x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return c;
    };
    glutCv = mk(255, 190, 90); lavaGlutCv = mk(255, 110, 20);
  }
  function baueDunkel() {
    const W = szene.W, H = szene.H; if (!W) return;
    const c = dunkelCv || (dunkelCv = document.createElement("canvas")); c.width = W; c.height = H;
    const x = c.getContext("2d"), mx = W / 2, my = H * .42, r0 = Math.min(W, H) * .16, r1 = Math.max(W, H) * .75;
    const g = x.createRadialGradient(mx, my, r0, mx, my, r1);
    g.addColorStop(0, "rgba(5,4,3,.35)"); g.addColorStop(1, "rgba(5,4,3,1)");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  }

  // Zwischenspeicher pro Bild (feste Größe, keine neuen Arrays in der Schleife)
  const FK = { n: 0, x: new Float32Array(32), y: new Float32Array(32) };
  const LV = { n: 0, x: new Float32Array(64), y: new Float32Array(64), p: new Float32Array(64) };
  const ER = { n: 0, x: new Float32Array(64), y: new Float32Array(64), p: new Float32Array(64), f: new Array(64) };
  const TR = { n: 0, x: new Float32Array(16), y: new Float32Array(16), p: new Float32Array(16), fall: new Float32Array(16), lava: new Uint8Array(16) };
  const ERZ_FUNKEL = { gold: "#fff3a0", redstone: "#ff8a8a", lapis: "#8aa8ff", diamant: "#d6fffd" };
  const istLuft = b => b === "luft" || b === "luftTief";

  let wolkenX = 0, lavaFrame = 0, lavaZeit = 0;
  function zeichneBloecke(dt) {
    const cx = ctxB, W = szene.W, H = szene.H, t = szene.t;
    const bs = W < 520 ? 30 : 38;
    const boden0 = H * .44;
    const scroll = t * (ZEILEN * bs - H + boden0);
    const zeit = G.ruhig ? 0 : performance.now() / 1000;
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
    FK.n = LV.n = ER.n = TR.n = 0;
    for (let row = ersteZeile; row <= letzteZeile; row++) {
      const y = Math.round(boden0 + row * bs - scroll);
      for (let col = 0; col < spalten; col++) {
        const x = Math.round(versatz + col * bs);
        let b = block(col, row);
        if (b === "luft" || b === "luftTief") {
          cx.drawImage(T[b === "luft" ? "wand" : "wandTief"], x, y, bs, bs);
          cx.fillStyle = "rgba(0,0,0,.3)"; cx.fillRect(x, y, bs, bs);
          const unten = block(col, row + 1);
          if (b === "luft" && row < 140 && unten !== "luft" && unten !== "luftTief" && hash2(col * 3, row * 7) < .16 && FK.n < 32) { FK.x[FK.n] = x; FK.y[FK.n++] = y; }
          // Tropfstellen: Decke darüber, Luft darunter
          if (TR.n < 16 && hash2(col * 5 + 1, row * 11) < .1) {
            const oben = block(col, row - 1);
            if (oben && !istLuft(oben) && oben !== "lava") {
              let k = 1; while (k < 5 && istLuft(block(col, row + k))) k++;
              const i = TR.n++;
              TR.x[i] = x + bs * (.25 + .5 * hash2(col, row * 3)); TR.y[i] = y; TR.p[i] = hash2(col * 9, row * 4); TR.fall[i] = k * bs - 8; TR.lava[i] = row > 120 ? 1 : 0;
            }
          }
          continue;
        }
        if (b === "lava") { b = "lava" + lavaFrame; if (LV.n < 64) { LV.x[LV.n] = x; LV.y[LV.n] = y; LV.p[LV.n++] = hash2(col * 13, row * 17); } }
        else if (ERZ_FUNKEL[b] && ER.n < 64) { ER.x[ER.n] = x; ER.y[ER.n] = y; ER.p[ER.n] = hash2(col * 7, row * 19); ER.f[ER.n++] = ERZ_FUNKEL[b]; }
        if (b) cx.drawImage(T[b], x, y, bs, bs);
      }
    }
    // Fackeln
    for (let i = 0; i < FK.n; i++) {
      const x = FK.x[i], y = FK.y[i];
      const fl = .8 + .2 * Math.sin(zeit * 9 + x);
      const fx = x + bs / 2, fy = y + bs * .45;
      cx.globalAlpha = .38 * fl;
      cx.drawImage(glutCv, fx - bs * 2.6, fy - bs * 2.6, bs * 5.2, bs * 5.2);
      cx.globalAlpha = 1;
      cx.fillStyle = "#6b4a2a"; cx.fillRect(Math.round(fx - 2), Math.round(y + bs * .45), 4, Math.round(bs * .5));
      cx.fillStyle = `rgba(255,${200 + Math.round(40 * fl)},80,1)`; cx.fillRect(Math.round(fx - 3), Math.round(y + bs * .3), 6, 6);
      cx.fillStyle = "#fff7c2"; cx.fillRect(Math.round(fx - 1), Math.round(y + bs * .33), 2, 2);
    }
    // Dunkelheit mit Helmlampe
    const dunkel = Math.min(.18, Math.max(0, (t - .015) * 2.2)); // der Rest kommt aus der Licht-Ebene (ab 1.000 m)
    if (dunkel > 0 && dunkelCv) {
      cx.globalAlpha = dunkel; cx.drawImage(dunkelCv, 0, 0, W, H); cx.globalAlpha = 1;
    }
    // Lava leuchtet durch die Dunkelheit
    if (LV.n) {
      cx.globalCompositeOperation = "lighter"; cx.globalAlpha = .32;
      for (let i = 0; i < LV.n && i < 40; i++) cx.drawImage(lavaGlutCv, LV.x[i] - bs * 1.3, LV.y[i] - bs * 1.3, bs * 3.6, bs * 3.6);
      cx.globalAlpha = 1; cx.globalCompositeOperation = "source-over";
      // Glutfunken steigen aus den Lavaseen
      if (!G.ruhig) for (let i = 0; i < LV.n && i < 14; i++) {
        for (let s = 0; s < 3; s++) {
          const u = (zeit * .45 + LV.p[i] * 3 + s * .33) % 1;
          const px = LV.x[i] + bs * (.15 + .7 * ((LV.p[i] * 7 + s * .37) % 1)) + Math.sin(u * 6 + s + LV.p[i] * 9) * 4;
          cx.fillStyle = `rgba(255,${150 + Math.round(70 * (1 - u))},50,${(1 - u) * .9})`;
          cx.fillRect(Math.round(px), Math.round(LV.y[i] - u * bs * 2.4), s === 1 ? 3 : 4, s === 1 ? 3 : 4);
        }
      }
    }
    // Wasser- und Lavatropfen von der Decke
    if (!G.ruhig) for (let i = 0; i < TR.n; i++) {
      const ph = (zeit / (2.6 + TR.p[i] * 2) + TR.p[i] * 5) % 1, x = Math.round(TR.x[i]), y0 = TR.y[i], lava = TR.lava[i];
      if (ph < .4) { // fällt
        const u = ph / .4, y = Math.round(y0 + 4 + u * u * TR.fall[i]);
        cx.fillStyle = lava ? "rgba(255,150,40,.95)" : "rgba(140,205,255,.9)"; cx.fillRect(x, y, 2, 4);
        cx.fillStyle = lava ? "#ffe08a" : "#e6f6ff"; cx.fillRect(x, y, 1, 1);
      } else if (ph < .5) { // Spritzer
        const u = (ph - .4) / .1, y = Math.round(y0 + 4 + TR.fall[i]);
        cx.fillStyle = lava ? `rgba(255,170,60,${1 - u})` : `rgba(170,220,255,${1 - u})`;
        cx.fillRect(x - 2 - Math.round(u * 4), y - Math.round(u * 4), 2, 2); cx.fillRect(x + 2 + Math.round(u * 4), y - Math.round(u * 3), 2, 2);
      } else if (ph > .86) { // Tropfen hängt und wird dicker
        cx.fillStyle = lava ? "rgba(255,150,40,.9)" : "rgba(140,205,255,.85)"; cx.fillRect(x, Math.round(y0), 2, 2 + Math.round((ph - .86) / .14 * 2));
      }
    }
    // Erzadern funkeln
    for (let i = 0; i < ER.n; i++) {
      const b = Math.sin(zeit * 2.2 + ER.p[i] * 40);
      if (b < .55) continue;
      const px = Math.round(ER.x[i] + bs * (.2 + .6 * ((ER.p[i] * 5) % 1))), py = Math.round(ER.y[i] + bs * (.2 + .6 * ((ER.p[i] * 11) % 1)));
      cx.fillStyle = ER.f[i];
      cx.fillRect(px, py, 2, 2);
      if (b > .85) { cx.fillRect(px - 2, py, 2, 2); cx.fillRect(px + 2, py, 2, 2); cx.fillRect(px, py - 2, 2, 2); cx.fillRect(px, py + 2, 2, 2); }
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
      if (opt.art === "sterne") { p.vx *= .7; p.vy = -90 - Math.random() * 200 * opt.kraft; p.g = 150; p.leben = 1.1 + Math.random() * .9; p.s = 3 + Math.floor(Math.random() * 3); }
      if (opt.art === "funken") { p.g = 60; p.leben = .6 + Math.random() * .7; p.s = 2 + Math.floor(Math.random() * 3); }
      szene.fx.push(p);
    }
  };
  G.explosionAm = function (el, opt) {
    const r = el.getBoundingClientRect();
    G.explosion(r.left + r.width / 2, r.top + r.height / 2, opt);
  };
  // Auf der Leinwand lassen sich Ligaturen nicht abschalten; ein unsichtbares Trennzeichen verhindert sie
  // (Pixelify Sans macht sonst aus „fl“ und „ff“ ein A, siehe style.css)
  G.ohneLigatur = s => String(s).replace(/f(?=[fijlt])/g, "f\u200c");
  G.wackeln = function (staerke) { if (!G.ruhig) szene.wackeln = Math.max(szene.wackeln, staerke || 8); };
  G.blitz = function (farbe) {
    if (G.ruhig) return;
    const b = $("blitz"); if (!b) return;
    b.style.background = farbe;
    b.classList.remove("an"); void b.offsetWidth; b.classList.add("an");
  };
  // Weltwechsel: zudecken → genau einmal mitte() → aufdecken (bei ruhig sofort mitte()).
  // Nach Meer: Fluten (Wasser steigt mit Wellenkrone, löst sich gerastert von unten nach oben auf).
  // In die Mine: Zumauern (Blockreihen krachen herunter, die Mauer bricht von der Mitte her auf).
  // Das Ziel steht in der Farbe (spiel.js: Mine #1c140c, Meer #03162b); sonst zählt die andere Welt als Ziel.
  const WECHSEL_ZU = 520, WECHSEL_AUF = 660;
  G.ueberblende = function (farbe, mitte) {
    if (G.ruhig) { mitte(); return; }
    const alt = szene.wechsel;
    if (alt && !alt.erledigt) { alt.erledigt = true; try { alt.mitte(); } catch (e) { console.error(e); } }
    let mine = szene.welt !== "mine";
    const m = /^#([0-9a-f]{2})[0-9a-f]{2}([0-9a-f]{2})$/i.exec(String(farbe));
    if (m) mine = parseInt(m[1], 16) > parseInt(m[2], 16);
    szene.wechsel = { start: performance.now(), farbe, mitte, erledigt: false, mine, wackelt: false };
  };
  // Der Vorhang schließt sich noch, das Ziel steht noch nicht. Mit Zeitgrenze, falls die Animation einmal hängt.
  G.wechselLaeuft = () => !!(szene.wechsel && !szene.wechsel.erledigt && performance.now() - szene.wechsel.start < 1500);
  const BRICK = { cv: null, w: 0, h: 0 };
  function ziegel(bw, bh) {
    if (BRICK.cv && BRICK.w === bw && BRICK.h === bh) return BRICK.cv;
    const BASIS = ["#5b5148", "#554b43", "#625850", "#4f463e", "#5d544b", "#665b51"];
    const cv = BRICK.cv = BASIS.map((f, v) => {
      const c = document.createElement("canvas"); c.width = bw; c.height = bh;
      const x = c.getContext("2d");
      x.fillStyle = "#1c140c"; x.fillRect(0, 0, bw, bh);                 // Fuge
      x.fillStyle = f; x.fillRect(2, 2, bw - 4, bh - 4);
      x.fillStyle = "rgba(255,240,220,.16)"; x.fillRect(2, 2, bw - 4, 3); x.fillRect(2, 2, 3, bh - 4);
      x.fillStyle = "rgba(0,0,0,.28)"; x.fillRect(2, bh - 5, bw - 4, 3); x.fillRect(bw - 5, 2, 3, bh - 4);
      for (let k = 0; k < 4; k++) { x.fillStyle = hash2(k, v) < .5 ? "rgba(0,0,0,.22)" : "rgba(255,240,220,.12)"; x.fillRect(6 + Math.floor(hash2(k, v + 9) * (bw - 16)), 6 + Math.floor(hash2(k + 7, v) * (bh - 14)), 4, 4); }
      return c;
    });
    BRICK.w = bw; BRICK.h = bh; return cv;
  }
  // Wellenhöhe der Wasserkrone an der Stelle x (auf 4 px gerastert)
  const welle = (x, zeit) => Math.round((Math.sin(x * .045 + zeit * 7) * 8 + Math.sin(x * .11 - zeit * 9) * 4) / 4) * 4;
  function zeichneFlut(cx, W, H, zu, p, zeit) {
    const cw = 8, spalten = Math.ceil(W / cw);
    const blasen = (ytop, n) => {
      cx.fillStyle = "rgba(210,242,255,.85)";
      for (let k = 0; k < n; k++) {
        const x = Math.round(hash2(k, 5) * W / 4) * 4, y = H - ((zeit * 150 * (.5 + hash2(k, 6)) + hash2(k, 7) * H) % (H + 20)), r = 4 + Math.floor(hash2(k, 8) * 3) * 2;
        if (y < ytop(x) + 14 || y > H) continue;
        const yy = Math.round(y);
        cx.fillRect(x, yy, r, 2); cx.fillRect(x, yy + r - 2, r, 2); cx.fillRect(x, yy, 2, r); cx.fillRect(x + r - 2, yy, 2, r);
      }
    };
    if (zu) {
      const lv = (H + 28) * (p * p * (3 - 2 * p));
      const top = x => H - lv + welle(x, zeit);
      for (let i = 0; i < spalten; i++) {
        const x = i * cw, y = Math.round(top(x)); if (y >= H) continue;
        cx.fillStyle = "#eaffff"; cx.fillRect(x, y, cw, 8);
        cx.fillStyle = "#8fdcf6"; cx.fillRect(x, y + 8, cw, 16);
        const y2 = y + 24, c1 = Math.max(y2, Math.round(H * .5)), c2 = Math.max(y2, Math.round(H * .78));
        if (c1 > y2) { cx.fillStyle = "#2c95cf"; cx.fillRect(x, y2, cw, c1 - y2); }
        cx.fillStyle = "#1a78b4"; if (c2 > c1) cx.fillRect(x, c1, cw, c2 - c1);
        cx.fillStyle = "#0f5a92"; cx.fillRect(x, Math.max(c2, y2), cw, H - Math.max(c2, y2));
      }
      for (let k = 0; k < 46; k++) { // Schaumkörner über der Krone
        if (((Math.floor(zeit * 12) + k) & 3) === 0) continue;
        const x = Math.round(hash2(k, 1) * W / 4) * 4, y = Math.round(top(x) - 4 - hash2(k, 2) * 22);
        cx.fillStyle = "#f4ffff"; cx.fillRect(x, y, 4, 4);
      }
      blasen(top, 26);
    } else {
      const cz = 16, sp = Math.ceil(W / cz), ze = Math.ceil(H / cz), e = p * p * (3 - 2 * p);
      const weg = (i, j) => (1 - (j + .5) / ze) < e * 1.3 - hash2(i, j + 77) * .3;
      for (let j = 0; j < ze; j++) {
        const f = (j + .5) / ze;
        cx.fillStyle = f < .5 ? "#2c95cf" : f < .78 ? "#1a78b4" : "#0f5a92";
        let i = 0;
        while (i < sp) {
          if (weg(i, j)) { i++; continue; }
          let k = i; while (k < sp && !weg(k, j)) k++;
          cx.fillRect(i * cz, j * cz, (k - i) * cz + 1, cz + 1); i = k;
        }
        // Wasserkante: sichtbare Zellen über einer aufgelösten Zelle schäumen
        if (j + 1 < ze) {
          cx.fillStyle = "#cdf3ff";
          for (let k = 0; k < sp; k++) if (!weg(k, j) && weg(k, j + 1)) cx.fillRect(k * cz, j * cz + cz - 6, cz, 6);
        }
      }
      const yb = H * (1 - e * 1.0);
      cx.fillStyle = "rgba(220,246,255,.9)";
      for (let k = 0; k < 40; k++) { // Blasen ziehen nach oben ab
        const x = Math.round(hash2(k, 11) * W / 4) * 4, y = yb - (((p * 2.4 + hash2(k, 12)) % 1) * H * .45) - 8, r = 4 + Math.floor(hash2(k, 13) * 3) * 2;
        if (y < 0 || y > H) continue;
        const yy = Math.round(y);
        cx.fillRect(x, yy, r, 2); cx.fillRect(x, yy + r - 2, r, 2); cx.fillRect(x, yy, 2, r); cx.fillRect(x + r - 2, yy, 2, r);
      }
    }
  }
  function zeichneMauer(cx, W, H, zu, p, w) {
    const bw = Math.ceil(W / (W < 600 ? 6 : 16)), bh = Math.round(bw * .55), sp = Math.ceil(W / bw) + 1, ze = Math.ceil(H / bh);
    const cv = ziegel(bw, bh);
    if (zu) {
      if (p > .86 && !w.wackelt) { w.wackelt = true; G.wackeln(7); }
      for (let r = 0; r < ze; r++) {
        const u = klemme((p - r / ze * .62) / .38, 0, 1); if (u <= 0) continue;
        const y = Math.round(r * bh - bh * 5 * (1 - u * u)), off = r & 1 ? -bw / 2 : 0;
        for (let i = 0; i < sp; i++) cx.drawImage(cv[Math.floor(hash2(i, r) * 6)], Math.round(off + i * bw), y);
      }
    } else {
      for (let r = 0; r < ze; r++) {
        const off = r & 1 ? -bw / 2 : 0;
        for (let i = 0; i < sp; i++) {
          const x = off + i * bw, y = r * bh, d = Math.hypot((x + bw / 2 - W / 2) / (W / 2), (y + bh / 2 - H / 2) / (H / 2)) / 1.42;
          const ts = Math.max(0, (p - d * .3 - hash2(i, r + 50) * .05) * WECHSEL_AUF / 1000);
          const fy = y + .5 * 24000 * ts * ts; if (fy > H) continue;
          cx.drawImage(cv[Math.floor(hash2(i, r) * 6)], Math.round(x + (hash2(i, r + 9) - .5) * 160 * ts), Math.round(fy));
        }
      }
    }
  }
  function zeichneWechsel(cx, W, H) {
    const w = szene.wechsel; if (!w) return;
    const el = performance.now() - w.start, zeit = el / 1000;
    if (el >= WECHSEL_ZU && !w.erledigt) { w.erledigt = true; try { w.mitte(); } catch (e) { console.error(e); } }
    if (el >= WECHSEL_ZU + WECHSEL_AUF) { szene.wechsel = null; return; }
    const zu = el < WECHSEL_ZU, p = zu ? el / WECHSEL_ZU : (el - WECHSEL_ZU) / WECHSEL_AUF;
    if (w.mine) zeichneMauer(cx, W, H, zu, p, w); else zeichneFlut(cx, W, H, zu, p, performance.now() / 1000);
  }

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
      } else if (p.art === "sterne") { // kleine Pixel-Sterne, blinken beim Fallen
        const s = p.s, x = Math.round(p.x), y = Math.round(p.y), gross = Math.sin(p.rot * 1.5) > 0;
        cx.fillStyle = p.farbe;
        cx.fillRect(x - s, y, s * 3, s); cx.fillRect(x, y - s, s, s * 3);
        if (gross) { cx.fillRect(x - s * 2, y, s, s); cx.fillRect(x + s * 2, y, s, s); cx.fillRect(x, y - s * 2, s, s); cx.fillRect(x, y + s * 2, s, s); }
        cx.fillStyle = "#ffffff"; cx.fillRect(x, y, s, s);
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
    zeichneWechsel(cx, W, H);
  }

  /* =================== Skin-Szenen (siehe skins.js) =================== */
  // Eine Skin-Szene zeichnet den kompletten Hintergrund selbst (deckend) auf die Block-Ebene.
  // Kreaturen, Oberfläche, Meeresboden, Fledermäuse usw. laufen dann nicht; Banner, Tiefenmesser und Töne schon.
  G.skinSzene = null;
  G.setzeSkinSzene = function (r) {
    G.skinSzene = r || null;
    if (ctxB) ctxB.clearRect(0, 0, szene.W, szene.H);
    if (ctxP) ctxP.clearRect(0, 0, szene.W, szene.H);
    if (r && r.aktiviert) r.aktiviert();
  };
  // Interna für skins.js (Namen und Bedeutung bitte stabil halten)
  G._x = { szene, T, SPRITES, zeichneMuster, hash2, rauschen, leicht };
  // Zeichnet die Skin-Szene; wirft sie, wird sie abgeschaltet und das normale Bild kommt zurück
  function zeichneSkin(sk, dt) {
    try { sk.zeichne(ctxB, dt, szene.W, szene.H); return true; } catch (e) { console.error(e); G.setzeSkinSzene(null); return false; }
  }

  /* =================== Licht, Dunkelheit, Meeresleuchten, Luft-Blende =================== */
  // Drei Ebenen zwischen Szene und Bedienung (DOM-Reihenfolge vor #app, z-index 1):
  //  #licht     grob gerasterte Dunkelheit (Zelle 6-8 px, ohne Glättung hochskaliert, 3 Stufen + Bayer-Dithering)
  //  #leuchten  Meeresleuchten, Augen im Dunkeln, Lichtpulse (volle Auflösung, kleine harte Pixel)
  //  #blende    schließende Pixel-Blende der letzten Sekunden (auch bei Skin-Szenen)
  const LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
  const pack = (r, g, b, a) => (LE ? ((a << 24) | (b << 16) | (g << 8) | r) : ((r << 24) | (g << 16) | (b << 8) | a)) >>> 0;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
  const klemme = (x, a, b) => x < a ? a : x > b ? b : x;
  const LI = { fehler: 0, ok: false, z: 7, cols: 0, rows: 0, feld: null, licht: null, blende: null, leuchten: null, lcx: null };
  const L = { px: 0, py: 0, ppx: 0, ppy: 0, moved: false, touch: false, down: false, bew: false, lx: 0, ly: 0, init: false,
    karte: null, karteZeit: -9, luftZiel: 0, luftP: 0, sek: -1, herz: 0, wellen: [], gAlt: false };
  const MO = { n: 0, x: null, y: null, ph: null, g: null, px: null, py: null, art: null };
  const LA = { n: 0, x: new Float32Array(80), y: new Float32Array(80), r: new Float32Array(80), r2: new Float32Array(80), s: new Float32Array(80) };

  function schicht(id, pix) {
    const cv = document.createElement("canvas");
    cv.id = id; cv.className = "licht-ebene" + (pix ? " pix" : ""); cv.setAttribute("aria-hidden", "true");
    const app = $("app"); if (app && app.parentNode) app.parentNode.insertBefore(cv, app); else document.body.appendChild(cv);
    return { cv, cx: cv.getContext("2d"), img: null, d32: null, an: false };
  }
  function baueLichtEbenen() {
    try {
      LI.licht = schicht("licht", true); LI.leuchten = schicht("leuchten", false); LI.blende = schicht("blende", true);
      LI.ok = true;
      if (LI.leuchten.cx) LI.leuchten.cx.imageSmoothingEnabled = false;
    } catch (e) { LI.ok = false; }
  }
  function groesseLicht() {
    if (!LI.ok) return;
    const W = szene.W, H = szene.H, z = LI.z = W < 600 ? 6 : 8;
    LI.cols = Math.ceil(W / z); LI.rows = Math.ceil(H / z);
    LI.feld = new Float32Array(LI.cols * LI.rows);
    [LI.licht, LI.blende].forEach(l => {
      l.cv.width = LI.cols; l.cv.height = LI.rows;
      l.cv.style.width = LI.cols * z + "px"; l.cv.style.height = LI.rows * z + "px";
      l.img = l.cx.createImageData(LI.cols, LI.rows); l.d32 = new Uint32Array(l.img.data.buffer);
    });
    const lv = LI.leuchten;
    lv.cv.width = W; lv.cv.height = H; lv.cv.classList.add("pix"); // einfache Auflösung reicht: nur harte Pixel, spart bei hoher Pixeldichte viel Fläche
    lv.cv.style.width = W + "px"; lv.cv.style.height = H + "px";
    lv.cx.setTransform(1, 0, 0, 1, 0, 0); lv.cx.imageSmoothingEnabled = false;
    fuelleMotes(); L.karteZeit = -9;
  }
  function ebeneAn(l, an) { if (l.an !== an) { l.an = an; l.cv.style.display = an ? "block" : "none"; } }
  function fuelleMotes() {
    const W = szene.W, H = szene.H; if (!W) return;
    const n = MO.n = W < 600 ? 64 : 104;
    MO.x = new Float32Array(n); MO.y = new Float32Array(n); MO.ph = new Float32Array(n); MO.g = new Float32Array(n);
    MO.px = new Float32Array(n); MO.py = new Float32Array(n); MO.art = new Uint8Array(n);
    for (let i = 0; i < n; i++) { MO.x[i] = Math.random() * W; MO.y[i] = Math.random() * H; MO.ph[i] = Math.random() * 6.28; MO.art[i] = Math.floor(Math.random() * 4); }
  }

  // Dunkelheit (0..1) je Tiefe: Meer und Mine gleich – ab 1.000 m zunehmend, Abyssal ~75 %, Hadal fast schwarz
  function dunkelBasis(m) {
    if (m <= 1000) return 0;
    if (m < 4000) return .72 * Math.pow((m - 1000) / 3000, .85);
    if (m < 6000) return .72 + .16 * (m - 4000) / 2000;
    return .88 + .07 * Math.min(1, (m - 6000) / 1000);
  }

  function karteRect(zeit) {
    if (zeit - L.karteZeit < .3 && zeit >= L.karteZeit) return L.karte;
    L.karteZeit = zeit;
    const el = $("frageKarte"); L.karte = null;
    if (el && el.offsetParent) { const r = el.getBoundingClientRect(); if (r.width > 20 && r.height > 20) L.karte = { x: r.left, y: r.top, w: r.width, h: r.height }; }
    return L.karte;
  }

  // Lichtlage: Zeiger (Maus folgt, Finger nur solange er aufliegt), sonst Ruhelage nahe der Kartenoberkante
  function lichtLage(dt, zeit) {
    const W = szene.W, H = szene.H, k = karteRect(zeit), mine = szene.welt === "mine", ru = G.ruhig;
    const rx = W / 2 + (ru ? 0 : Math.sin(zeit * .55) * Math.min(W * .14, 150));
    const ry = (k ? k.y + Math.min(30, k.h * .12) : H * .3) + (ru ? 0 : Math.sin(zeit * .8) * 10);
    const aktiv = !ru && L.moved && (!L.touch || L.down);
    L.bew = aktiv && (L.px !== L.ppx || L.py !== L.ppy);
    const tx = aktiv ? L.px : rx, ty = aktiv ? L.py : ry;
    if (!L.init || ru) { L.lx = tx; L.ly = ty; L.init = true; }
    else {
      const a = 1 - Math.exp(-dt * (aktiv ? (mine ? 16 : 5.5) : 1.5));
      L.lx += (tx - L.lx) * a; L.ly += (ty - L.ly) * a;
    }
    L.sx0 = L.ppx; L.sy0 = L.ppy; L.ppx = L.px; L.ppy = L.py;
  }
  function lichtDazu(x, y, r, s) {
    if (LA.n >= 80 || r <= 1 || s <= 0) return;
    const i = LA.n++; LA.x[i] = x; LA.y[i] = y; LA.r[i] = r; LA.r2[i] = r * r; LA.s[i] = s;
  }
  function haloAn(x, y) {
    const h = L.halo; if (!h) return 0;
    const ex = Math.max(0, Math.abs(x - h.x) - h.hw), ey = Math.max(0, Math.abs(y - h.y) - h.hh), d = Math.sqrt(ex * ex + ey * ey);
    return d < 80 ? h.s * (1 - d / 80) : 0;
  }
  function lichtAn(x, y) {
    let l = haloAn(x, y);
    for (let i = 0; i < LA.n; i++) {
      const dx = x - LA.x[i], dy = y - LA.y[i], d2 = dx * dx + dy * dy;
      if (d2 < LA.r2[i]) { const v = Math.min(1, (1 - d2 / LA.r2[i]) * 1.5) * LA.s[i]; if (v > l) l = v; }
    }
    return l;
  }
  function baueLichter(zeit, e, mine, bs) {
    const W = szene.W, H = szene.H, ru = G.ruhig;
    LA.n = 0;
    const R0 = Math.max(120, Math.min(W, H) * .3) * (W < 600 ? 1 : 1.1);
    let sc = 1, flick = 1;
    if (mine) {
      sc = 1 - .92 * e;
      if (!ru) {
        flick = .93 + .045 * Math.sin(zeit * 13.1) + .025 * Math.sin(zeit * 29.3 + 1.7);
        if (e > .02) { const fl = Math.floor(zeit * 13); if (hash2(fl, 41) < .2 + .55 * e) sc *= .35 + .45 * hash2(fl, 43); } // Fackel stottert
      }
    }
    lichtDazu(L.lx, L.ly, R0 * sc * flick, 1);
    if (mine) {
      for (let i = 0; i < FK.n; i++) lichtDazu(FK.x[i] + bs / 2, FK.y[i] + bs * .5, bs * 3.2 * (.92 + (ru ? 0 : .08 * Math.sin(zeit * 9 + FK.x[i]))), .9 * (1 - e));
      for (let i = 0; i < LV.n && i < 24; i++) lichtDazu(LV.x[i] + bs / 2, LV.y[i] + bs / 2, bs * 2.5, .85 * (1 - e * .8));
    }
    const k = L.karte;
    L.halo = k ? { x: k.x + k.w / 2, y: k.y + k.h / 2, hw: k.w / 2, hh: k.h / 2, s: .5 * (mine ? 1 - e : 1) } : null;
  }

  function zeichneDunkel(base, zeit, mine, lavaF) {
    const l = LI.licht, z = LI.z, cols = LI.cols, rows = LI.rows, feld = LI.feld, W = szene.W, H = szene.H;
    feld.fill(0);
    for (let k = 0; k < LA.n; k++) {
      const x = LA.x[k], y = LA.y[k], R = LA.r[k], r2 = LA.r2[k], s = LA.s[k];
      const i0 = Math.max(0, Math.floor((x - R) / z)), i1 = Math.min(cols - 1, Math.floor((x + R) / z));
      const j0 = Math.max(0, Math.floor((y - R) / z)), j1 = Math.min(rows - 1, Math.floor((y + R) / z));
      for (let j = j0; j <= j1; j++) {
        const dy = (j + .5) * z - y, dy2 = dy * dy, row = j * cols;
        for (let i = i0; i <= i1; i++) {
          const dx = (i + .5) * z - x, d2 = dx * dx + dy2;
          if (d2 < r2) { let v = (1 - d2 / r2) * 1.5; if (v > 1) v = 1; v *= s; if (v > feld[row + i]) feld[row + i] = v; }
        }
      }
    }
    const h = L.halo;
    if (h) {
      const i0 = Math.max(0, Math.floor((h.x - h.hw - 80) / z)), i1 = Math.min(cols - 1, Math.floor((h.x + h.hw + 80) / z));
      const j0 = Math.max(0, Math.floor((h.y - h.hh - 80) / z)), j1 = Math.min(rows - 1, Math.floor((h.y + h.hh + 80) / z));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const ex = Math.max(0, Math.abs((i + .5) * z - h.x) - h.hw), ey = Math.max(0, Math.abs((j + .5) * z - h.y) - h.hh), d = Math.sqrt(ex * ex + ey * ey);
        if (d < 80) { const v = h.s * (1 - d / 80); if (v > feld[j * cols + i]) feld[j * cols + i] = v; }
      }
    }
    // Lava glüht von unten (Mine, ab den Lavaseen)
    if (lavaF > 0) {
      for (let j = 0; j < rows; j++) {
        const f = ((j + .5) * z - H * .72) / (H * .28); if (f <= 0) continue;
        const rf = lavaF * Math.min(1, f) * .62, row = j * cols;
        for (let i = 0; i < cols; i++) {
          const v = rf * (G.ruhig ? 1 : .8 + .2 * Math.sin(i * .35 + zeit * 2.2 + j * .1));
          if (v > feld[row + i]) feld[row + i] = v;
        }
      }
    }
    // Palette je Welt (Stufe 0 = ganz hell = durchsichtig, Stufe 3 = volle Dunkelheit)
    const lut = LI.lut || (LI.lut = new Uint32Array(4));
    const a = k => Math.round(255 * base * k / 3);
    if (mine) { lut[1] = pack(30, 13, 3, a(1)); lut[2] = pack(14, 7, 2, a(2)); lut[3] = pack(5, 3, 2, a(3)); }
    else { lut[1] = pack(3, 24, 46, a(1)); lut[2] = pack(2, 12, 28, a(2)); lut[3] = pack(1, 5, 12, a(3)); }
    // Kern des Lichtkegels: leicht getönt (kühles Taschenlampenlicht / warmes Fackellicht), je dunkler die Umgebung, desto deutlicher
    const ta = Math.round(255 * (mine ? .13 : .16) * Math.min(1, base * 1.6));
    lut[0] = mine ? pack(255, 170, 70, ta) : pack(120, 200, 235, ta);
    const d32 = l.d32;
    for (let j = 0, idx = 0; j < rows; j++) {
      const br = (j & 3) * 4;
      for (let i = 0; i < cols; i++, idx++) {
        const v = (1 - feld[idx]) * 3, lo = v | 0;
        d32[idx] = lut[lo + (v - lo > BAYER[br + (i & 3)] ? 1 : 0)];
      }
    }
    l.cx.putImageData(l.img, 0, 0);
  }

  // Schließende Blende: Iris um die Fragekarte (Überellipse, gerastert und gedithert), pulsiert wie ein Herzschlag
  function zeichneBlende(e, dt, mine) {
    const l = LI.blende, z = LI.z, cols = LI.cols, rows = LI.rows, W = szene.W, H = szene.H, k = karteRect(performance.now() / 1000);
    const cx0 = k ? k.x + k.w / 2 : W / 2, cy0 = k ? k.y + k.h / 2 : H * .45;
    const amax = Math.max(cx0, W - cx0) * 1.3 + 40, bmax = Math.max(cy0, H - cy0) * 1.3 + 40;
    const amin = k ? k.w / 2 + 28 : Math.min(W, 360) * .45, bmin = k ? k.h / 2 + 28 : 120;
    let a = amax + (amin - amax) * e, b = bmax + (bmin - bmax) * e;
    if (!G.ruhig) {
      L.herz += dt * (1 + e);
      const ph = L.herz % 1, puls = Math.exp(-Math.pow((ph - .05) / .06, 2)) + .6 * Math.exp(-Math.pow((ph - .26) / .06, 2));
      const s = 1 - .075 * puls * (.35 + .65 * e); a *= s; b *= s;
    }
    const lut = LI.lutB || (LI.lutB = new Uint32Array(4)), A = .94;
    const q = n => Math.round(255 * A * n / 3);
    if (mine) { lut[1] = pack(26, 12, 3, q(1)); lut[2] = pack(12, 6, 2, q(2)); lut[3] = pack(4, 2, 1, q(3)); }
    else { lut[1] = pack(4, 26, 52, q(1)); lut[2] = pack(2, 14, 32, q(2)); lut[3] = pack(1, 6, 15, q(3)); }
    lut[0] = 0;
    const d32 = l.d32, ia = 1 / a, ib = 1 / b;
    for (let j = 0, idx = 0; j < rows; j++) {
      const ny = ((j + .5) * z - cy0) * ib, ny4 = ny * ny * ny * ny, br = (j & 3) * 4;
      for (let i = 0; i < cols; i++, idx++) {
        const nx = ((i + .5) * z - cx0) * ia, n4 = nx * nx * nx * nx + ny4;
        if (n4 <= 1) { d32[idx] = 0; continue; }
        const v = Math.min(1, (n4 - 1) / 1.1) * 3, lo = v | 0;
        d32[idx] = lut[lo + (v - lo > BAYER[br + (i & 3)] ? 1 : 0)];
      }
    }
    l.cx.putImageData(l.img, 0, 0);
  }

  // Meeresleuchten, Augen im Dunkeln, Lichtpulse
  function px(cx, x, y, s) { cx.fillRect(Math.round(x), Math.round(y), s, s); }
  function zeichneLeuchten(dt, zeit, mine, basis, staerke) {
    const cx = LI.leuchten.cx, W = szene.W, H = szene.H, ru = G.ruhig, z = LI.z;
    cx.clearRect(0, 0, W, H);
    const n = MO.n; if (!n) return;
    const wellen = L.wellen;
    for (let w = wellen.length - 1; w >= 0; w--) { wellen[w].a += dt; if (wellen[w].a > .9) wellen.splice(w, 1); }
    const kr = szene.kreaturen, zeigerPx = L.px, zeigerPy = L.py;
    const farben = mine ? ["#ffe08a", "#ff9a5a", "#9ff5ef", "#ff7b7b"] : null;
    for (let i = 0; i < n; i++) {
      const ox = MO.x[i] + (ru ? 0 : Math.sin(zeit * .23 + MO.ph[i]) * 9), oy = MO.y[i] + (ru ? 0 : Math.cos(zeit * .19 + MO.ph[i] * 1.3) * 7);
      let g = MO.g[i];
      if (ru) g = .3; else {
        g -= dt * .55; if (g < 0) g = 0;
        if (!mine) {
          if (L.bew) { // Zeiger stört das Wasser (Strecke seit letztem Bild)
            const sx = L.sx0, sy = L.sy0, vx = zeigerPx - sx, vy = zeigerPy - sy, l2 = vx * vx + vy * vy;
            let t = l2 > 0 ? ((ox - sx) * vx + (oy - sy) * vy) / l2 : 0; t = klemme(t, 0, 1);
            const dx = ox - (sx + vx * t), dy = oy - (sy + vy * t);
            if (dx * dx + dy * dy < 3600) g = 1;
          }
          for (let c = 0; c < kr.length; c++) { const k = kr[c]; if (Math.abs(ox - k.x) < 56 && Math.abs(oy - k.y) < 40) { if (g < .85) g = .85; break; } }
        }
        for (let w = 0; w < wellen.length; w++) {
          const dx = ox - wellen[w].x, dy = oy - wellen[w].y, d = Math.sqrt(dx * dx + dy * dy), r = wellen[w].a * 700;
          if (Math.abs(d - r) < 34) { const v = 1 - wellen[w].a / .9; if (v > g) g = v; }
        }
        if (Math.random() < dt * .04) g = Math.max(g, .5);
      }
      MO.g[i] = g;
      let a;
      if (mine) { const l = lichtAn(ox, oy), tw = ru ? .8 : .5 + .5 * Math.sin(zeit * 3 + MO.ph[i] * 10); a = Math.max(g, l * tw * .9); }
      else a = g;
      const idle = !mine && a < .08;
      if (idle) { if (staerke > .35) { cx.globalAlpha = .16 * staerke; cx.fillStyle = "#2fb7a6"; px(cx, ox, oy, 2); } continue; }
      cx.globalAlpha = Math.min(1, staerke * (mine ? 1 : .35 + .65 * Math.min(1, a * 1.3)));
      if (mine) cx.fillStyle = farben[MO.art[i]];
      const lvl = a > .72 ? 3 : a > .38 ? 2 : 1;
      if (!mine) cx.fillStyle = lvl === 3 ? "#d6fff6" : lvl === 2 ? "#5eead0" : "#2bb09f";
      if (lvl === 3) { px(cx, ox - 1, oy - 1, 4); if (!mine || a > .85) { cx.globalAlpha *= .55; px(cx, ox - 4, oy, 2); px(cx, ox + 4, oy, 2); px(cx, ox, oy - 4, 2); px(cx, ox, oy + 4, 2); } }
      else if (lvl === 2) px(cx, ox, oy, 3); else px(cx, ox, oy, 2);
    }
    // Lichtpuls-Ringe vom Eingabefeld (nur Meer)
    if (!mine) for (let w = 0; w < wellen.length; w++) {
      const r = wellen[w].a * 700, al = (1 - wellen[w].a / .9) * .95 * Math.max(.35, staerke), cnt = Math.max(10, Math.floor(6.283 * r / 11));
      cx.fillStyle = "#7ff5de"; cx.globalAlpha = al;
      for (let k = 0; k < cnt; k++) { const an = k / cnt * 6.283; px(cx, Math.round((wellen[w].x + Math.cos(an) * r) / 4) * 4, Math.round((wellen[w].y + Math.sin(an) * r) / 4) * 4, 4); }
    }
    // Kreaturen: außerhalb des Lichts bleiben nur Augen und Leuchtpunkte
    if (!ru && basis > .08) {
      for (let c = 0; c < kr.length; c++) {
        const k = kr[c], dunkel = Math.min(1, basis * (1 - lichtAn(k.x, k.y)) * 1.6); if (dunkel < .05) continue;
        cx.globalAlpha = dunkel; const t = szene.t;
        if (k.art === "kalmar") {
          if (Math.min(1, (t - .2) * 20, (.68 - t) * 14) <= 0) continue;
          const s = k.s, x = k.x - 11 * s / 2, y = k.y; cx.fillStyle = "#ffe9a0";
          cx.fillRect(Math.round(x + 2 * s), Math.round(y + 10 * s), 2 * s, s); cx.fillRect(Math.round(x + 7 * s), Math.round(y + 10 * s), 2 * s, s);
        } else if (k.art === "angler") {
          const s = 4, dir = k.v > 0 ? 1 : -1, x = k.x, y = k.y + Math.sin(k.ph) * 6, lx = x + dir * 9 * s, ly = y - 4 * s, gl = .55 + .45 * Math.sin(k.ph * 4);
          cx.fillStyle = "#fff6c0"; cx.globalAlpha = dunkel * (.6 + .4 * gl); cx.fillRect(Math.round(lx - 4), Math.round(ly - 4), 8, 8);
          cx.globalAlpha = dunkel; cx.fillStyle = "#ff5c8a"; cx.fillRect(Math.round(x - 6 * s + (dir < 0 ? 2 : 9) * s), Math.round(y - s), s, s);
        } else if (k.art === "qualle") {
          const s = 3, lb = k.leucht > 0 ? k.leucht : 0; cx.fillStyle = `rgb(${k.farbe})`; cx.globalAlpha = Math.min(1, dunkel * (.55 + .45 * lb));
          for (let i = -3; i <= 3; i += 2) px(cx, k.x + i * s + Math.round(Math.sin(k.ph * 3 + 4 + i) * 2), k.y + (3 + 4 * 1.6) * s, s);
        } else if (k.art === "schwarm") {
          const a = Math.max(0, 1 - Math.max(0, t - .3) * 6); if (a <= 0) continue; cx.globalAlpha = dunkel * a; cx.fillStyle = "#cfe6ff";
          const s = W < 600 ? 3 : 4;
          for (let i = 0; i < k.fische.length && i < 3; i++) { const f = k.fische[i]; px(cx, k.x + f.dx * (k.v > 0 ? -1 : 1) + (k.v > 0 ? 0 : 4) * s, k.y + f.dy + Math.sin(k.ph * 2 + f.ph) * 3 + s, 2); }
        } else if (k.art === "laterne") {
          const a = Math.min(1, (t - .13) * 20, (.68 - t) * 14); if (a <= 0) continue; cx.globalAlpha = dunkel * a; cx.fillStyle = "#8dfff0";
          const dir = k.v > 0 ? -1 : 1, s = k.s;
          k.fische.forEach(f => px(cx, k.x + f.dx * dir + (k.v < 0 ? 0 : 4) * s, k.y + f.dy + Math.sin(k.ph * 2 + f.ph) * 3 + s, s));
        } else if (k.art === "fledermaus") {
          const fr = Math.floor(k.ph * 9) % 2, s = k.s, y = k.y + Math.sin(k.ph * 3) * 14 + (fr ? 1 : 2) * s, x = k.x - 4.5 * s;
          cx.fillStyle = "#ff5a5a"; cx.fillRect(Math.round(x + 3 * s), Math.round(y), s, s); cx.fillRect(Math.round(x + 5 * s), Math.round(y), s, s);
        }
      }
    }
    cx.globalAlpha = 1;
  }

  /* Gesamtablauf für ein Bild */
  function zeichneLicht(dt, zeit) {
    if (!LI.ok || !szene.W) return;
    const sk = G.skinSzene, mine = szene.welt === "mine", m = szene.t * 7000, ru = G.ruhig;
    // Luft-Anteil glätten (öffnet binnen ~300 ms wieder)
    if (!ru) { if (L.luftP < L.luftZiel) L.luftP = Math.min(L.luftZiel, L.luftP + dt * 4); else L.luftP = Math.max(L.luftZiel, L.luftP - dt / .3); }
    else L.luftP = L.luftZiel;
    const e = L.luftP, an = e > .004;
    if (an !== L.gAlt) { L.gAlt = an; document.body.classList.toggle("luft-aktiv", an); }
    lichtLage(dt, zeit);
    const base = sk ? 0 : dunkelBasis(m);
    const bs = szene.W < 520 ? 30 : 38;
    // Blende (Meer immer, Mine nur bei Skin-Szenen; ohne Skin geht in der Mine die Fackel aus)
    if (an && (!mine || sk)) { ebeneAn(LI.blende, true); zeichneBlende(e, dt, mine); } else ebeneAn(LI.blende, false);
    // Dunkelheit
    let b = base;
    if (!sk && mine && an) b = Math.max(b, .94 * e);
    if (!sk && b > .02) {
      baueLichter(zeit, an && mine ? e : 0, mine, bs);
      ebeneAn(LI.licht, true);
      const lavaF = mine ? klemme((szene.t - .5) / .1, 0, 1) : 0;
      zeichneDunkel(b, zeit, mine, lavaF);
    } else {
      ebeneAn(LI.licht, false);
      if (!sk) baueLichter(zeit, an && mine ? e : 0, mine, bs); else { LA.n = 0; L.halo = null; }
    }
    // Leuchten
    const meerAktiv = !sk && !mine && m > 500, mineAktiv = !sk && mine && szene.t > .04;
    if (meerAktiv || mineAktiv) {
      ebeneAn(LI.leuchten, true);
      const staerke = mine ? 1 : .1 + .9 * klemme((m - 800) / 900, 0, 1);
      zeichneLeuchten(dt, zeit, mine, b, staerke);
    } else ebeneAn(LI.leuchten, false);
  }

  // Zeit wird zu Licht: anteil = verbleibender Zeitanteil 1 → 0, null = Uhr steht
  G.luft = function (anteil) {
    try {
      if (G.ruhig || anteil == null || !isFinite(anteil)) { L.luftZiel = 0; L.sek = -1; } // ruhig: keine Blende, keine verlöschende Fackel
      else {
        const q = klemme((.32 - anteil) / .24, 0, 1);
        L.luftZiel = Math.pow(q, 1.3);
        const s = Math.floor(anteil * (K.SEKUNDEN || 25));
        if (L.sek !== -1 && s < L.sek && anteil < .32 && szene.welt === "meer") { // jede volle Sekunde: Bläschen vom Eingabefeld
          const f = $("antwort"), r = f && f.getBoundingClientRect();
          if (r && r.width) G.explosion(r.left + r.width * (.3 + Math.random() * .4), r.top, { n: 3 + Math.floor(Math.random() * 3), farben: ["rgba(205,240,255,.85)"], art: "blasen", kraft: .5 });
        }
        L.sek = s;
      }
    } catch (err) { /* Schau */ }
  };

  /* Eingaben für Licht und Szene */
  function freierHintergrund(t) {
    if (!t) return false;
    if (t === document.documentElement || t === document.body) return true;
    return t.id === "app" || (t.classList && t.classList.contains("screen"));
  }
  function schrecke(x, y) {
    if (G.ruhig || szene.welt !== "meer" || G.skinSzene) return;
    szene.kreaturen.forEach(k => {
      const dx = k.x - x, dy = k.y - y, d = Math.sqrt(dx * dx + dy * dy) || 1;
      if (d > 280) return;
      const f = 1 - d / 280;
      k.sx = (k.sx || 0) + dx / d * 340 * f; k.sy = (k.sy || 0) + dy / d * 260 * f;
      if (k.art === "qualle") k.leucht = 1;
      if (f > .3 && szene.fx.length < 220) G.explosion(k.x, k.y, { n: 3, farben: ["rgba(205,240,255,.8)"], art: "blasen", kraft: .45 });
    });
  }
  function reagiere(dt) {
    if (G.ruhig || szene.welt !== "meer" || G.skinSzene) return;
    const aktiv = L.moved && (!L.touch || L.down), ex = Math.exp(-dt * 2.2);
    szene.kreaturen.forEach(k => {
      if (k.sx || k.sy) { k.x += k.sx * dt; k.y += k.sy * dt; k.sx *= ex; k.sy *= ex; if (Math.abs(k.sx) < 1 && Math.abs(k.sy) < 1) k.sx = k.sy = 0; }
      if (k.leucht > 0) k.leucht = Math.max(0, k.leucht - dt * 1.3);
      if (!aktiv) return;
      const dx = k.x - L.px, dy = k.y - L.py, d2 = dx * dx + dy * dy;
      if (d2 < 22500 && d2 > 1) { // 150 px
        const d = Math.sqrt(d2), f = 1 - d / 150;
        k.y += dy / d * f * 170 * dt; k.x += dx / d * f * (k.art === "qualle" ? 110 : 45) * dt;
        if (k.art === "qualle" && d < 50) k.leucht = 1;
      }
    });
  }
  function startLichtEingaben() {
    const setze = e => { L.px = e.clientX; L.py = e.clientY; L.touch = e.pointerType === "touch"; if (!L.moved) { L.ppx = L.px; L.ppy = L.py; } L.moved = true; };
    window.addEventListener("pointermove", setze, { passive: true });
    window.addEventListener("pointerdown", e => {
      setze(e); if (L.touch) { L.down = true; L.ppx = L.px; L.ppy = L.py; }
      try { if (freierHintergrund(e.target)) schrecke(e.clientX, e.clientY); } catch (err) { /* Schau */ }
    }, { passive: true });
    const hoch = () => { L.down = false; };
    window.addEventListener("pointerup", hoch, { passive: true }); window.addEventListener("pointercancel", hoch, { passive: true });
    document.documentElement.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") L.moved = false; }, { passive: true });
    const feld = $("antwort");
    if (feld) feld.addEventListener("keydown", e => {
      if (G.ruhig || e.ctrlKey || e.metaKey || e.altKey) return;
      try {
        const r = feld.getBoundingClientRect(); if (!r.width) return;
        L.wellen.push({ x: r.left + r.width / 2, y: r.top + r.height / 2, a: 0 }); if (L.wellen.length > 4) L.wellen.shift();
      } catch (err) { /* Schau */ }
    });
  }

  /* =================== Hauptschleife =================== */
  let zuletzt = performance.now();
  function schleife(now) {
    const dt = Math.min(.05, (now - zuletzt) / 1000); zuletzt = now;
    // weiche Annäherung an die Zieltiefe (wie die CSS-Transition der Meeressäule)
    szene.t += (szene.tZiel - szene.t) * (1 - Math.exp(-dt * 2.4));
    if (Math.abs(szene.tZiel - szene.t) < 1e-4) szene.t = szene.tZiel;
    ctxP.clearRect(0, 0, szene.W, szene.H);
    const zeit = performance.now() / 1000, sk = G.skinSzene;
    if (sk && zeichneSkin(sk, dt)) {
      if (sk.partikel) zeichnePartikel(dt);
    } else {
      if (szene.welt === "meer") { zeichneOberflaeche(zeit); zeichneBoden(zeit); } else zeichneBloecke(dt);
      zeichneKreaturen(dt);
      zeichnePartikel(dt);
    }
    try { zeichneLicht(dt, zeit); } catch (e) { if (!LI.fehler++) console.error(e); }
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
    baueTexturen(); baueGlow(); baueLichtEbenen();
    groesse(); fuellePartikel(); startLichtEingaben();
    window.addEventListener("resize", () => { groesse(); fuellePartikel(); });
    if (G.ruhig) {
      // ruhiges Bild ohne Dauer-Animation
      const statisch = () => {
        szene.t = szene.tZiel; ctxP.clearRect(0, 0, szene.W, szene.H);
        const sk = G.skinSzene;
        if (!(sk && zeichneSkin(sk, 0))) {
          if (szene.welt === "mine") zeichneBloecke(0); else { zeichneOberflaeche(0); zeichneBoden(0); }
        }
        try { zeichneLicht(0, performance.now() / 1000); } catch (e) { /* Schau */ }
        setTimeout(statisch, 500);
      };
      statisch();
    } else requestAnimationFrame(schleife);
  };

  /* =================== Zonenwechsel-Banner =================== */
  const ZONENFARBE = {
    meer: ["#8ddcf7", "#39abdf", "#5a6bd0", "#8a4bc0", "#d04b7a"],
    mine: ["#6fd04a", "#c9a066", "#8d8d8d", "#ff7b1c", "#b0b0b0"]
  };
  let banner = null, bannerTimer = 0, bannerLauf = 0;
  function bannerWeg() {
    clearTimeout(bannerTimer); clearTimeout(bannerLauf);
    if (banner) banner.classList.remove("an", "ruhig");
  }
  function bauBanner() {
    if (banner) return banner;
    banner = document.createElement("div");
    banner.id = "zonenBanner"; banner.className = "zonen-banner";
    banner.setAttribute("role", "status"); banner.setAttribute("aria-live", "polite"); banner.setAttribute("aria-atomic", "true");
    banner.innerHTML = '<div class="zb-bild"></div><div class="zb-inhalt"><div class="zb-kopf"><span class="zb-name"></span><span class="zb-tiefe"></span></div><div class="zb-text"></div></div>';
    document.body.appendChild(banner);
    return banner;
  }
  // zone = { ab, name, text }
  G.zonenwechsel = function (zone, weltId) {
    if (!zone) return;
    try {
      const mine = weltId === "mine", w = K.welt(weltId), el = bauBanner();
      const farben = ZONENFARBE[mine ? "mine" : "meer"];
      const idx = Math.max(0, w.zonen.findIndex(z => z.ab === zone.ab));
      el.style.setProperty("--zb-farbe", farben[idx] || farben[0]);
      el.querySelector(".zb-bild").innerHTML = G.sprite(mine ? "hacke" : "krill", mine ? 3 : 2);
      // Richtungspfeil wie in der Kopfzeile (▼ tauchen, ⛏ graben, ► weit, ▲ hoch – je nach Skin)
      let pfeil = mine ? "⛏" : "▼";
      try { pfeil = (K.ui && K.ui.texte && K.ui.texte(weltId).hud) || pfeil; } catch (e) { /* Standard bleibt */ }
      el.querySelector(".zb-name").textContent = pfeil + " " + String(zone.name);
      el.querySelector(".zb-tiefe").textContent = "ab " + Number(zone.ab).toLocaleString("de-DE") + " " + w.einheit;
      el.querySelector(".zb-text").textContent = zone.text || "";
      bannerWeg();
      // Der Zonen-Banner hat Vorrang (liegt über #erfolgBanner) und wartet auf nichts.
      const zeige = () => {
        const offen = id => { const el = $(id); return !!el && !el.classList.contains("versteckt"); };
        if (!offen("spiel") && !offen("fischzug")) return; // Runde schon verlassen
        void el.offsetWidth;
        el.classList.add("an"); if (G.ruhig) el.classList.add("ruhig");
        bannerTimer = setTimeout(() => el.classList.remove("an", "ruhig"), G.ruhig ? 2400 : 2900);
        G.ton("zone", weltId);
      };
      bannerLauf = setTimeout(zeige, G.ruhig ? 300 : 650); // erst die Auflösung wirken lassen
    } catch (e) { /* Banner ist nur Zierde */ }
  };

  /* =================== Tiefenmesser (rechter Rand, nur in der Runde) =================== */
  const MAX_METER = 7000;
  const messer = { el: null, welt: null, zonen: [], m: 0 };
  function bauMesser() {
    if (messer.el) return;
    const el = messer.el = document.createElement("div");
    el.id = "tiefenmesser"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<div class="tm-schiene"><div class="tm-fuell"></div><div class="tm-zonen"></div><div class="tm-marker"></div></div>';
    document.body.appendChild(el);
    messer.fuell = el.querySelector(".tm-fuell"); messer.marker = el.querySelector(".tm-marker"); messer.liste = el.querySelector(".tm-zonen");
  }
  // Einzige Quelle für die Zonen des Messers: zuerst der Kern/Skin (K.ui.zonen, Reihenfolge von oben
  // nach unten), sonst die festen Welt-Daten. Nur Einträge mit Zahl "ab" und Namen zählen.
  function zonenNamen(weltId) {
    let z = null;
    try { z = K.ui && K.ui.zonen && K.ui.zonen(weltId); } catch (e) { z = null; }
    if (!Array.isArray(z) || !z.length || !z.every(x => x && isFinite(x.ab))) z = K.welt(weltId).zonen;
    // Skins, die nach oben gehen (Rakete, Turm): höchste Zone oben, die Schiene füllt sich von unten
    let hoch = false;
    try { hoch = !!(K.ui && K.ui.skin && K.ui.skin(weltId).art === "hoehe"); } catch (e) { hoch = false; }
    if (hoch && z.length > 1 && z[0].ab < z[z.length - 1].ab) z = z.slice().reverse();
    return z;
  }
  function beschrifteMesser(weltId, immer) {
    weltId = weltId === "mine" ? "mine" : "meer";
    const zonen = zonenNamen(weltId), schluessel = weltId + "|" + zonen.map(z => z.ab + ":" + z.name).join("|");
    if (!immer && messer.schluessel === schluessel) return;
    messer.welt = weltId; messer.schluessel = schluessel;
    // "hoch": Liste beginnt oben mit der höchsten Zone (z. B. Raketen-Skin) – dann füllt sich die Schiene von unten
    messer.hoch = zonen.length > 1 && zonen[0].ab > zonen[zonen.length - 1].ab;
    messer.el.classList.toggle("hoch", messer.hoch);
    messer.daten = zonen;
    messer.liste.innerHTML = "";
    messer.zonen = zonen.map(z => {
      const d = document.createElement("div"); d.className = "tm-zone";
      const n = document.createElement("span"); n.className = "tm-name"; n.textContent = String(z.name || "");
      d.appendChild(n); messer.liste.appendChild(d); return d;
    });
    messer.marker.innerHTML = G.sprite(weltId === "mine" ? "hacke" : "krill", 3);
  }
  function setzeMesser(m, sofort) {
    if (!messer.el || !messer.daten) return;
    const zonen = messer.daten, n = zonen.length;
    const auf = messer.hoch ? zonen.slice().reverse() : zonen; // aufsteigend nach "ab"
    m = Math.max(0, Math.min(MAX_METER, Number(m) || 0));
    let i = 0; auf.forEach((z, k) => { if (m >= z.ab) i = k; });
    const von = auf[i].ab, bis = i + 1 < n ? auf[i + 1].ab : MAX_METER;
    const anteil = (i + (bis > von ? Math.min(1, (m - von) / (bis - von)) : 1)) / n;
    if (sofort) messer.el.classList.add("sofort");
    messer.fuell.style.height = (anteil * 100).toFixed(2) + "%";
    messer.marker.style.top = ((messer.hoch ? 1 - anteil : anteil) * 100).toFixed(2) + "%";
    const jetzt = messer.hoch ? n - 1 - i : i;
    messer.zonen.forEach((d, k) => { d.classList.toggle("jetzt", k === jetzt); d.classList.toggle("tief", messer.hoch ? k > jetzt : k < jetzt); });
    messer.m = m;
    if (sofort) { void messer.el.offsetWidth; messer.el.classList.remove("sofort"); }
  }
  function messerSichtbar() {
    const sp = $("spiel"); if (!sp || !messer.el) return;
    const inRunde = !sp.classList.contains("versteckt");
    messer.el.classList.toggle("an", inRunde);
    if (!inRunde) bannerWeg(); // Banner nie über Ergebnis- oder Startseite hängen lassen
  }
  function startMesser() {
    bauMesser();
    beschrifteMesser(document.body.dataset.welt);
    setzeMesser(0, true);
    const sp = $("spiel");
    if (sp && window.MutationObserver) new MutationObserver(messerSichtbar).observe(sp, { attributes: true, attributeFilter: ["class"] });
    messerSichtbar();
  }
  startMesser();
  K.an("welt", d => { beschrifteMesser(d && d.welt); setzeMesser(messer.m, true); });
  K.an("skin", d => { beschrifteMesser((d && d.welt) || document.body.dataset.welt, true); setzeMesser(messer.m, true); });
  K.an("start", () => { beschrifteMesser(document.body.dataset.welt); setzeMesser(0, true); messer.el.classList.remove("an"); bannerWeg(); });
  K.an("frage", d => {
    beschrifteMesser(d.runde && d.runde.welt || document.body.dataset.welt);
    setzeMesser(d.runde ? d.runde.m : 0, d.nr === 0);
    messerSichtbar();
  });
  K.an("antwort", d => { beschrifteMesser(d.runde && d.runde.welt || document.body.dataset.welt); setzeMesser(d.runde ? d.runde.m : messer.m); messerSichtbar(); });
  K.an("ergebnis", () => { messer.el.classList.remove("an"); bannerWeg(); });

  /* =================== Sound (WebAudio-Synth) =================== */
  let ac = null;
  G.tonAn = (K.speicher && K.speicher.lies("ton")) !== false;
  G.setzeTon = function (an) { G.tonAn = an; K.speicher.schreib("ton", an); };
  function audio() {
    // Vor der ersten Nutzergeste bleibt der AudioContext gesperrt; dann eingeplante Töne würden sich
    // stauen und beim ersten Klick alle auf einmal losplärren. Also lieber stumm bleiben.
    const ua = navigator.userActivation;
    if (ua && !ua.hasBeenActive) return null;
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
  // Bausteine für eigene Klänge der anderen Module (achten selbst auf den Ton-Schalter)
  G.klang = {
    note(f, start, dauer, typ, laut, bis) { if (G.tonAn) try { note(f, start, dauer, typ, laut, bis); } catch (e) { /* stumm */ } },
    rausch(start, dauer, laut, frequenz) { if (G.tonAn) try { rausch(start, dauer, laut, frequenz); } catch (e) { /* stumm */ } }
  };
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
        // Skin-Töne (skins.js)
        case "abschuss": rausch(0, .22, .32, 1400); note(160, 0, .18, "square", .05, 55); break;
        case "zisch": rausch(0, .5, .18, 2600); note(300, 0, .45, "sawtooth", .025, 900); break;
        case "bogen": note(420, 0, .07, "triangle", .06, 140); rausch(0, .08, .12, 3000); break;
        case "einschlag": rausch(0, .45, .4, 380); note(110, 0, .35, "sine", .09, 40); break;
        case "plopp": note(520, 0, .05, "square", .035, 260); break;
        case "donner": rausch(0, .9, .45, 260); rausch(0, .12, .35, 5000); note(70, 0, .8, "sine", .08, 30); break;
        case "feuerwerk": rausch(0, .35, .3, 1800); for (let i = 0; i < 5; i++) note(1800 + Math.random() * 1500, .12 + i * .06, .08, "square", .02); break;
        case "rohr": note(140, 0, .25, "sawtooth", .05, 60); rausch(.05, .3, .2, 600); note(90, .25, .2, "square", .04, 45); break;
        case "zone": // absteigend: es geht tiefer
          [mine ? 392 : 523.25, mine ? 330 : 440, mine ? 262 : 349.23, mine ? 196 : 261.63].forEach((f, i) => note(f, i * .13, .22, mine ? "square" : "triangle", mine ? .035 : .06, f * .92));
          if (mine) rausch(.42, .22, .22, 420); else note(130.81, .4, .5, "sine", .06, 98);
          break;
        case "erfolg": // kurze, fröhliche Fanfare
          [659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * .08, .1, mine ? "square" : "triangle", mine ? .035 : .055));
          note(1318.5, .26, .4, mine ? "square" : "triangle", mine ? .04 : .06);
          note(2637, .3, .3, "sine", .02);
          if (mine) rausch(0, .06, .2, 2600);
          break;
        case "rekord": // größer, triumphaler
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => note(f, i * .08, .14, mine ? "square" : "triangle", mine ? .04 : .06));
          // Schlussakkord: Einzelstimmen leiser, damit die Summe nicht lauter wird als "sieg"
          [1046.5, 1318.5, 1568].forEach(f => note(f, .46, .55, mine ? "square" : "triangle", mine ? .02 : .032));
          note(523.25, .46, .55, "sine", .04);
          for (let i = 0; i < 4; i++) note(2093 + i * 330, .52 + i * .07, .12, "sine", .025);
          break;
        case "serie": { // kleines Flämmchen-Geklimper
          rausch(0, .1, mine ? .22 : .14, 2800);
          [1318.5, 1568, 1760, 2093, 2637].forEach((f, i) => note(f, .05 + i * .06, .1, mine ? "square" : "sine", mine ? .022 : .035));
          break;
        }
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
