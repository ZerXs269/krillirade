/* Krilliarde – Regie: Inszenierung vor der Auflösung.
   „Das Wort sinkt – die Seltenheits-Leiter“: Die Antwort löst sich aus dem Eingabefeld und fällt an den Stufen vorbei
   (Plankton → Schwarm → Rarität → Tiefseefund → Krill); wo sie geschnappt wird, liegt die Stufe.
   Dazu: Fehlversuche purzeln als Buchstaben aus dem Eingabefeld und bleiben als Schutthaufen liegen.
   Andockpunkt: K.regie.vorhang(...) wird von js/spiel.js vor der Auflösung aufgerufen. Alles hier ist nur Schau. */
(function (K) {
  "use strict";

  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const kl = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const aus = p => 1 - Math.pow(1 - kl(p, 0, 1), 3);
  const ein = p => { p = kl(p, 0, 1); return p * p * p; };
  const glatt = p => { p = kl(p, 0, 1); return p * p * (3 - 2 * p); };
  const ausBack = p => { p = kl(p, 0, 1) - 1; return 1 + p * p * (2.9 * p + 1.9); };
  const wahl = a => a[Math.floor(Math.random() * a.length)];
  const hs = (a, b) => { // kleiner Zufallswert 0..1 aus zwei Ganzzahlen
    let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const G = () => K.G;
  const ruhig = () => !!(K.G && K.G.ruhig);

  /* ---------- Klänge (dezent; über die Bausteine von js/grafik.js) ---------- */
  const N = (f, s, d, t, l, b) => { try { G().klang.note(f, s, d, t, l, b); } catch (e) { /* stumm */ } };
  const R = (s, d, l, f) => { try { G().klang.rausch(s, d, l, f); } catch (e) { /* stumm */ } };
  const LEITER = [523.25, 659.25, 783.99, 1046.5, 1318.5];

  const RUNGEN = ["plankton", "schwarm", "rar", "tief", "krill"];
  const FACING = { krill: -1, krillGold: -1 };   // Blickrichtung der Sprites (Standard: rechts)
  const MAX_DUNKEL = { plankton: .04, besser: .08, schwarm: .14, rar: .34, tief: .66, krill: .9 };
  const ERZ = {   // Gesteinsschichten der Mine: Grundfarben, Sprenkel, Erzfarben
    plankton: { a: "#7c5333", b: "#6a4528", s: ["#4c2f19", "#946a3f"], hell: "#9a6e44" },
    schwarm: { a: "#8b8d92", b: "#76787e", s: ["#595b61", "#a9abb1"], hell: "#a4a6ac" },
    rar: { a: "#85878c", b: "#707278", s: ["#595b61", "#a3a5aa"], erz: ["#ffd23f", "#fff08a", "#c9971c"], hell: "#a1a3a8" },
    tief: { a: "#808389", b: "#6c6f75", s: ["#555860", "#9ea1a7"], erz: ["#5ee6e0", "#b8fffb", "#2aa7a2"], hell: "#9c9fa5" },
    krill: { a: "#4a3d52", b: "#3d3245", s: ["#2a2030", "#5d4d68"], erz: ["#6dff9e", "#ffd166", "#ff7bd5"], hell: "#66547a" }
  };

  /* ---------- Fallgeschwindigkeit: Profil je Abschnitt, F = aufsummierter Weg 0..1 ---------- */
  function profil(fn) {
    const n = 140, t = [0]; let s = 0;
    for (let i = 1; i <= n; i++) { s += fn((i - .5) / n) / n; t.push(s); }
    return { v: fn, F(u) { u = kl(u, 0, 1); const x = u * n, i = Math.min(n - 1, Math.floor(x)); return (t[i] + (t[i + 1] - t[i]) * (x - i)) / s; } };
  }
  // Sprosse: schnell, bremst ab („bleibt es hängen?“), sackt wieder weg
  const PASS = profil(u => u < .38 ? 1 : u < .62 ? 1 - .9 * glatt((u - .38) / .24) : u < .82 ? .1 : .1 + .9 * glatt((u - .82) / .18));
  // Endstufe Meer: schnell, bremst bis zum Stillstand
  const FANG = profil(u => u < .3 ? 1 : u < .62 ? 1 - glatt((u - .3) / .32) : 0);
  // Endschicht Mine: schnell, dann harter Aufschlag
  const FANGM = profil(u => u < .55 ? 1 : 0);
  const A_PASS = PASS.F(.64);       // Anteil des Abschnitts, nach dem eine Schicht das Schild berührt

  /* ================================================================
     Eigene Ebene
     ================================================================ */
  let cv = null, cx = null, W = 0, H = 0, dpr = 1, sz = null;

  function anpassen() {
    if (!cv) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = document.documentElement.clientWidth || innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (sz) { sz.wand = null; sz.hud = hudRechteck(); sz.fx = W / 2; sz.fy = H * .42; sz.S = H * .55; sz.yC = sz.fy + sz.wh / 2 - 6 + 28; } // Drehen/Tastatur zu: Brennpunkt mitziehen
  }
  function legeAn() {
    if (!cv) {
      cv = document.createElement("canvas"); cv.id = "regie"; cv.setAttribute("aria-hidden", "true");
      document.body.appendChild(cv); cx = cv.getContext("2d");
      window.addEventListener("resize", anpassen);
    }
    anpassen();
    cv.style.display = "block";
  }
  function hudRechteck() {
    const h = document.querySelector("#spiel .hud");
    if (!h) return null;
    const r = h.getBoundingClientRect();
    return r.width > 0 ? r : null;
  }

  /* ---------- Wort als Bitmap (mit dunkler Pixel-Kontur) ---------- */
  function uiSchrift() {
    const f = getComputedStyle(document.documentElement).getPropertyValue("--ui").trim();
    return f || "'Pixelify Sans', sans-serif";
  }
  function wortBitmap(text, px) {
    text = K.G.ohneLigatur(text);
    const fam = uiSchrift(), m = document.createElement("canvas").getContext("2d");
    const font = s => `800 ${s}px ${fam}`;
    m.font = font(px);
    let b = m.measureText(text).width;
    const maxB = W * .84;
    if (b > maxB) { px = Math.max(14, Math.floor(px * maxB / b)); m.font = font(px); b = m.measureText(text).width; }
    const o = Math.max(2, Math.round(px / 11)), pad = o + 3;
    const w = Math.ceil(b) + pad * 2, h = Math.ceil(px * 1.35) + pad * 2;
    const c = document.createElement("canvas"); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const x = c.getContext("2d"); x.scale(dpr, dpr);
    x.font = font(px); x.textBaseline = "middle"; x.textAlign = "center";
    const mx = w / 2, my = h / 2 + px * .04;
    x.fillStyle = "#06121f";
    for (let dx = -o; dx <= o; dx += o) for (let dy = -o; dy <= o; dy += o) if (dx || dy) x.fillText(text, mx + dx, my + dy);
    x.fillStyle = "#ffffff"; x.fillText(text, mx, my);
    // Punkte fürs Zerplatzen: nur die hellen (Füll-)Pixel
    const pts = [];
    try {
      const d = x.getImageData(0, 0, c.width, c.height).data, st = Math.max(2, Math.round(3 * dpr));
      for (let yy = 0; yy < c.height; yy += st) for (let xx = 0; xx < c.width; xx += st) {
        const i = (yy * c.width + xx) * 4;
        if (d[i + 3] > 128 && d[i] > 200) pts.push([xx / dpr - w / 2, yy / dpr - h / 2]);
      }
    } catch (e) { /* ohne Zerplatzen-Punkte */ }
    return { c, w, h, px, pts };
  }

  /* ================================================================
     Vorhang: die Szene
     ================================================================ */
  function vorhang(o) {
    return new Promise(res => {
      try {
        schuttWeg(false);
        const G_ = K.G;
        if (!G_ || G_.ruhig || G_.skinSzene || !o || o.stufe === "nix" || document.hidden) return res(false);
        const sp = $("spiel");
        if (!sp || sp.classList.contains("versteckt") || sz) return res(false);
        starte(o, res);
      } catch (e) { try { if (sz) aufraeumen(); } catch (e2) { /* egal */ } res(false); }
    });
  }

  function starte(o, res) {
    const welt = o.welt === "mine" ? "mine" : "meer";
    const stufe = o.stufe, besser = stufe === "besser";
    const n = besser ? 0 : RUNGEN.indexOf(stufe);
    if (n < 0) return res(false);
    legeAn();
    const inp = $("antwort"), ir = inp.getBoundingClientRect();
    const text = (o.eintrag && o.eintrag.anzeige) || o.eingabe || "?";
    // Wort-Bitmap und Startpunkt im Eingabefeld (vor dem Zurücktreten der Karte messen)
    const inpStyle = getComputedStyle(inp), inpPx = parseFloat(inpStyle.fontSize) || 21;
    const mc = document.createElement("canvas").getContext("2d"); mc.font = `${inpStyle.fontWeight} ${inpPx}px ${inpStyle.fontFamily}`;
    const wIn = Math.min(ir.width - 30, mc.measureText(text).width);
    const px = W < 600 ? 30 : 40;
    const bm = wortBitmap(text, px);
    const farbe = K.ui.stufe(stufe).farbe;
    const mobil = W < 600;
    sz = {
      o, res, welt, stufe, farbe, n, besser, mobil, mVor: o.mVorher, mNach: o.mNachher, gewinn: o.mNachher - o.mVorher,
      t: 0, wall: 0, halt: 0, last: performance.now(), tStart: performance.now(), raf: 0,
      ev: [], teile: [], wesen: [], zlinien: [], bm, wh: bm.h, ww: bm.w,
      wort: { x: ir.left + 17 + wIn / 2, y: ir.top + ir.height / 2, sx: bm.px ? inpPx / bm.px : .6, vis: true, dy: 0, schief: 0 },
      start: { x: ir.left + 17 + wIn / 2, y: ir.top + ir.height / 2, s: inpPx / bm.px },
      dunkel: 0, shake: 0, stoss: 0, flash: 0, ueT: -1, fund: null, nach: false,
      zname: K.ui.zone(o.mVorher).name, mAnz: -1, hud: hudRechteck(), schildA: 0, dyBiss: 0
    };
    sz.fx = W / 2; sz.fy = H * .42;
    sz.S = H * .55;
    sz.yC = sz.fy + bm.h / 2 - 6 + 28;
    sz.bs = mobil ? 20 : 24;
    // Abschnitte: n Sprossen + Endstufe
    sz.D = []; for (let j = 0; j < n; j++) sz.D.push((stufe === "krill" ? 260 : 290) + (stufe === "krill" ? 40 : 55) * j);
    sz.Dc = besser ? 0 : (welt === "mine" ? 240 : 260);
    sz.DETACH = 180;
    sz.tempo = stufe === "krill" ? .8 : .74; // Zeitlupe-Faktor der Szenenzeit: kleiner = ruhiger
    sz.segStart = []; let tt = sz.DETACH; for (let j = 0; j < n; j++) { sz.segStart.push(tt); tt += sz.D[j]; }
    sz.segStart.push(tt);
    sz.tFangEnde = tt + sz.Dc;
    // Streifen und Blasen der vorbeirauschenden Welt
    const nS = mobil ? 24 : 38, nB = mobil ? 14 : 24;
    sz.streifen = Array.from({ length: nS }, () => ({ x: rnd(0, W), y0: rnd(0, H + 300), len: rnd(40, 150), par: rnd(.55, 1.5), w: wahl([2, 2, 3, 4]), a: rnd(.13, .4) }));
    sz.blasen = Array.from({ length: nB }, () => ({ x: rnd(0, W), y0: rnd(0, H + 300), s: wahl([4, 6, 8, 10]), par: rnd(.9, 1.7), a: rnd(.25, .55), ph: rnd(0, 6) }));
    if (welt === "mine") { sz.schichten = []; for (let j = 0; j <= n; j++) sz.schichten.push({ a: j === n ? 1 : A_PASS, bruch: null, weg: false, stufe: RUNGEN[Math.max(0, Math.min(4, j))] }); }

    // Zähler: laufende Zahlen-Animation aus spiel.js abbrechen, auf Anfangsstand setzen
    try { G().zaehle($("tiefeZahl"), o.mVorher, o.mVorher, 0, K.ui.hudText); } catch (e) { /* egal */ }

    if (besser) planeBesser(); else planeLeiter();
    sz.ev.sort((a, b) => a.t - b.t);

    document.body.classList.add("regie-an");
    window.addEventListener("keydown", taste, true);
    window.addEventListener("pointerdown", zeiger, true);
    document.addEventListener("visibilitychange", versteckt);
    const dies = sz; sz.sicher = setTimeout(() => { if (sz === dies) ende(); }, 9000);
    R(0, .5, .022, 520);
    sz.last = performance.now();
    sz.raf = requestAnimationFrame(rahmen);
  }

  const plane = (t, f) => sz.ev.push({ t, f });
  const NACHHALL = 230;  // Szenenzeit, die der Treffer stehen bleibt, bevor die Karte übernimmt
  const IMPACT = 210;    // ms, die die Impact-Bilder beim Krill stehen

  /* ---------- Ablaufplan: die Leiter ---------- */
  function planeLeiter() {
    const { n, welt } = sz;
    for (let j = 0; j < n; j++) {
      const tB = sz.segStart[j] + .36 * sz.D[j], seite = j % 2 ? 1 : -1, name = RUNGEN[j];
      if (welt === "meer") {
        plane(tB, () => passWesen(name, seite, j));
        plane(tB + 170, () => N(LEITER[j], 0, .11, "square", .04));
      } else {
        const tK = sz.segStart[j] + .64 * sz.D[j];
        plane(tK, () => schichtBruch(j));
      }
    }
    const sc = sz.segStart[n];
    if (welt === "meer") {
      const tC = sc + .2 * sz.Dc;
      plane(tC, () => fangWesen(sz.stufe, n % 2 ? 1 : -1));
      sz.tBiss = tC + 170;
      plane(sz.tBiss, () => gefangen());
    } else {
      const tI = sc + .55 * sz.Dc;
      plane(tI, () => aufschlag());
      plane(tI + 55, () => riss(1));
      plane(tI + 110, () => riss(2));
      plane(tI + 165, () => riss(3));
      sz.tBiss = tI + 225;
      plane(sz.tBiss, () => erzPlatzt());
    }
  }

  /* ---------- Ablaufplan: Besserwisser (Sonderfall) ---------- */
  function planeBesser() {
    const t0 = sz.DETACH, seite = 1;
    sz.bT0 = t0;
    plane(t0 + 80, () => { N(392, 0, .07, "triangle", .03, 330); });
    plane(t0 + 110, () => {
      const nm = sz.welt === "mine" ? "besserMine" : "besser";
      const sp = G()._x.SPRITES[nm], w = Math.max(...sp.px.map(z => z.length));
      let s = sz.mobil ? 6 : 8; while (s > 3 && w * s > W * .42) s--;
      sz.wesen.push({ typ: "besser", name: nm, s, w: w * s, h: sp.px.length * s, t0: sz.t, seite });
      N(1319, 0, .06, "square", .035); N(1760, .07, .06, "square", .035); N(2093, .14, .1, "square", .035, 2700);
      R(0, .1, .05, 3000);
    });
    sz.tBiss = t0 + 110 + 120;
    plane(sz.tBiss, () => {
      sz.halt = 90; R(0, .05, .1, 2400); N(240, 0, .1, "square", .05, 90);
      sz.wort.vis = false; sz.wort.getragen = true;
      // das Wort ist weg – nur ein kleiner Gelb-Knall
      zerplatzen(sz.wort.x, sz.wort.y, "#f6d743", .5);
      sz.shake = 5;
    });
    plane(sz.tBiss + 180, () => { N(520, 0, .22, "triangle", .035, 160); });
    sz.tFangEnde = sz.tBiss + 120 + NACHHALL;
  }

  /* ================================================================
     Ereignisse der Szene
     ================================================================ */
  function spriteMass(name, basis) {
    const sp = G()._x.SPRITES[name], w = Math.max(...sp.px.map(z => z.length));
    let s = basis; while (s > 3 && w * s > W * .46) s--;
    return { s, w: w * s, h: sp.px.length * s };
  }

  // Wesen einer Sprosse, das beim Vorbeifall zuschnappt – und verfehlt
  function passWesen(name, seite, j) {
    const wx = sz.wort.x, wy = sz.wort.y;
    if (name === "plankton") {   // Pünktchenwolke wirbelt auseinander
      for (let i = 0; i < 46; i++) {
        const a = rnd(0, 6.283), r = rnd(6, 26), v = rnd(90, 300), tang = rnd(-1, 1) * 140;
        teil(wx + Math.cos(a) * r, wy + Math.sin(a) * r, Math.cos(a) * v - Math.sin(a) * tang, Math.sin(a) * v + Math.cos(a) * tang - 40,
          wahl([4, 5, 6]), wahl(["#2fcf6a", "#a5f2a0", "#ffffff", "#1f9e57"]), rnd(380, 620), -60);
      }
      R(0, .09, .035, 3200);
    } else if (name === "schwarm") {   // Fischschwarm stiebt um das Wort herum auseinander
      const anz = sz.mobil ? 7 : 10, s = sz.mobil ? 3 : 4;
      for (let i = 0; i < anz; i++) {
        const a = (i / anz) * 6.283 + rnd(-.3, .3);
        sz.wesen.push({ typ: "fisch", name: "schwarm", s, a, r0: 22, r1: rnd(190, 300), t0: sz.t, dauer: rnd(300, 420), spin: rnd(-.7, .7) });
      }
      R(0, .14, .04, 2600); N(880, 0, .1, "triangle", .02, 1500);
    } else {   // Rarität / Tiefseefund: Maul schnappt zu und verfehlt
      sz.wesen.push(biss(name, seite, true));
    }
  }

  function fangWesen(stufe, seite) {
    const wx = sz.wort.x, wy = sz.wort.y;
    if (stufe === "plankton") {   // Wolke zieht sich um das Wort zusammen
      for (let i = 0; i < 40; i++) {
        sz.wesen.push({ typ: "punkt", a: rnd(0, 6.283), r0: rnd(90, 160), r1: rnd(4, 14), t0: sz.t, dauer: 170, spin: rnd(1.5, 3.5) * (i % 2 ? 1 : -1),
          s: wahl([4, 5, 6]), c: wahl(["#2fcf6a", "#a5f2a0", "#ffffff", "#1f9e57"]) });
      }
    } else if (stufe === "schwarm") {   // Schwarm schließt den Ring
      const anz = sz.mobil ? 8 : 11, s = sz.mobil ? 3 : 4;
      for (let i = 0; i < anz; i++) {
        sz.wesen.push({ typ: "fisch", name: "schwarm", s, a: (i / anz) * 6.283, r0: 190 + rnd(0, 60), r1: 14, t0: sz.t, dauer: 170, spin: 0, ein: true });
      }
    } else {
      sz.wesen.push(biss(stufe, seite, false));
    }
    N(180, 0, .2, "triangle", .02, 260);
  }

  function biss(name, seite, verfehlt) {
    const sn = name === "krill" ? "krill" : name;
    const m = spriteMass(sn, name === "krill" ? (sz.mobil ? 6 : 8) : (sz.mobil ? 5 : 7));
    const nativ = FACING[sn] || 1;
    return { typ: "biss", name: sn, s: m.s, w: m.w, h: m.h, seite, verfehlt, t0: sz.t, face: -seite, nativ, fund: false, fest: 0 };
  }

  // Pose eines Biss-Wesens zur Zeit r (ms seit Start). Liefert Position links oben, Öffnung usw.
  function bissPose(c, r) {
    const O = Math.max(c.s * 3, sz.wh * .42), dir = c.seite;
    const ap = aus(r / 90);
    let off = (1 - ap) * (W / 2 + c.w);
    let offen = O * glatt((r - 40) / 50);
    if (r >= 140) offen = O * (1 - ein((r - 140) / 35));
    if (c.verfehlt && r > 195) off = ein((r - 195) / 150) * (W / 2 + c.w + 40);
    const mx = sz.wort.x - c.face * Math.min(sz.ww * .22, 70), my = sz.wort.y + (c.verfehlt ? 0 : sz.stoss);
    const mrel = c.face > 0 ? c.w * .9 : c.w * .1;
    const bob = Math.sin(r / 55) * 2;
    return { x: mx - mrel + dir * off, y: my - c.h / 2 + bob, offen: kl(offen, 0, O), r };
  }

  function lampe(c, p) {
    // Lampe des Tiefseewesens (Sprite „tief“: Spalte 11.5, Zeile 1.5)
    const spiegel = c.face !== c.nativ;
    const col = spiegel ? 16 - 11.5 : 11.5;
    return { x: p.x + col * c.s, y: p.y + 1.5 * c.s - p.offen };
  }

  function gefangen() {
    const { wort } = sz;
    const bx = wort.x, by = wort.y, k = sz.stufe === "krill";
    sz.fangen = true;
    zerplatzen(bx, by, sz.farbe, 1);
    wort.vis = false;
    const c = sz.wesen.find(w => w.typ === "biss");
    if (c) { c.fund = true; c.fest = sz.t; }
    sz.wesen = sz.wesen.filter(w => w.typ === "biss" || w.typ === "fisch" && false);
    if (!c) popFund(sz.stufe === "plankton" ? "plankton" : "schwarm", bx, by);
    sz.halt = k ? IMPACT : 90;
    sz.shake = k ? 9 : 5;
    G().wackeln(k ? 10 : sz.stufe === "tief" ? 7 : 4);
    // Schnapp-Klang
    R(0, .07, .11, 2600); N(210, 0, .16, "square", .055, 80);
    if (sz.stufe === "tief" || k) N(110, 0, .3, "triangle", .06, 50);
    if (k) {
      sz.impact = sz.wall;
      N(1046.5, .08, .35, "square", .035); N(1568, .12, .35, "square", .03); N(2093, .16, .5, "triangle", .03);
      plane(sz.t + 30, () => finale());
    } else {
      plane(sz.t + NACHHALL, () => uebergabe());
    }
  }

  function popFund(name, x, y) {
    const m = spriteMass(name, sz.mobil ? 6 : 8);
    sz.fund = { typ: "fund", name, s: m.s, w: m.w, h: m.h, x, y, t0: sz.t, nativ: 1, face: 1 };
    sz.wesen.push(sz.fund);
  }

  // Funken: Pixel der Wortform fliegen in Stufenfarbe auseinander
  function zerplatzen(bx, by, farbe, menge) {
    const pts = sz.bm.pts, sc = sz.wort.sx || 1;
    const maxN = Math.round(210 * menge), p = Math.min(1, maxN / Math.max(1, pts.length));
    for (const q of pts) {
      if (Math.random() > p) continue;
      const x = sz.wort.x + q[0] * sc, y = sz.wort.y + q[1] * sc;
      let dx = x - bx, dy = y - by; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const v = rnd(110, 430);
      teil(x, y, dx * v + rnd(-50, 50), dy * v + rnd(-170, 20), wahl([3, 4, 4]), Math.random() < .3 ? "#ffffff" : farbe, rnd(420, 780), sz.welt === "mine" ? 700 : -40);
    }
  }

  /* ---------- Krill-Finale ---------- */
  function finale() {
    const s = sz;
    sz.dunkelBoost = 1; sz.tFin = sz.t;
    clearTimeout(sz.sicher); sz.sicher = setTimeout(() => { if (sz === s) ende(); }, 4800); // Notbremse ab hier neu: Finale (höchstens 3 s) plus Übergabe
    const x = W / 2, y = H * .34, breite = Math.min(W * .86, 620);
    const z = $("tiefeZahl"), zr = z ? z.getBoundingClientRect() : null;
    const ziel = zr ? { x: zr.left + zr.width / 2, y: zr.top + zr.height / 2 } : { x: W / 2, y: 30 };
    let p = null;
    try {
      if (K.schwarm && typeof K.schwarm.schreibe === "function") {
        sz.schwarmAktiv = true;
        p = K.schwarm.schreibe("+1.000", { y: H * .34, breite, rein: 650, halten: 1050, raus: 750, ziel });
      }
    } catch (e) { p = null; }
    if (!p || typeof p.then !== "function") p = eigeneSchrift(x, y, breite, ziel);
    const fertig = () => { if (sz === s) { s.schwarmAktiv = false; uebergabe(); } };
    p.then(fertig, fertig);
    sz.netz = setTimeout(() => { if (sz === s && s.ueT < 0) { try { if (K.schwarm && K.schwarm.stopp) K.schwarm.stopp(); } catch (e) { /* egal */ } fertig(); } }, 2950);
  }

  // Ersatz, falls es K.schwarm nicht gibt: Gold-Pixel schießen zur Schrift zusammen
  function eigeneSchrift(mx, my, breite, ziel) {
    return new Promise(res => {
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--pixel").trim() || "monospace";
      let px = 60; const m = document.createElement("canvas").getContext("2d");
      m.font = `${px}px ${fam}`; const w0 = m.measureText("+1.000").width; px = Math.max(18, Math.floor(px * breite / w0));
      const w = Math.ceil(breite) + 8, h = Math.ceil(px * 1.4);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d"); x.font = `${px}px ${fam}`; x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#fff"; x.fillText("+1.000", w / 2, h / 2);
      const d = x.getImageData(0, 0, w, h).data, st = Math.max(3, Math.round(px / 13)), pts = [];
      for (let yy = 0; yy < h; yy += st) for (let xx = 0; xx < w; xx += st) if (d[(yy * w + xx) * 4 + 3] > 128) pts.push([xx - w / 2, yy - h / 2]);
      const cap = 320, pr = Math.min(1, cap / Math.max(1, pts.length));
      const teilchen = [];
      for (const q of pts) {
        if (Math.random() > pr) continue;
        const a = rnd(0, 6.283), r = rnd(W * .5, W * .9);
        teilchen.push({ sx: mx + Math.cos(a) * r, sy: my + Math.sin(a) * r * .7, zx: mx + q[0], zy: my + q[1], d: rnd(0, 140), c: wahl(["#ffd166", "#fff3a3", "#ffffff", "#f08c2e"]), s: st });
      }
      sz.schrift = { t0: sz.t, teilchen, res, ziel, dauer: 450 + 140 + 650 + 280 };
      N(784, 0, .12, "square", .03); N(1046.5, .09, .12, "square", .03); N(1568, .18, .25, "square", .03);
    });
  }

  /* ---------- Mine ---------- */
  function schichtBruch(j) {
    const L = sz.schichten[j]; if (!L || L.bruch != null) return;
    L.bruch = sz.t;
    spawnChunks(j, 26);
    sz.stoss = 7; sz.shake = Math.max(sz.shake, 2.5);
    N(LEITER[j] * .5, 0, .09, "square", .05, LEITER[j] * .4); N(LEITER[j], 0, .07, "triangle", .04);
    R(0, .1, .08, 900);
  }
  function schichtGeometrie() {
    const bs = sz.bs, cols = Math.ceil(W / 2 / bs);
    return { bs, cols, x0: W / 2 - cols * bs };
  }
  function schichtTop(j) { return sz.yC + sz.S * (j + sz.schichten[j].a) - sz.P; }
  function spawnChunks(j, anz) {
    const L = sz.schichten[j], top = schichtTop(j), bs = sz.bs, pal = ERZ[L.stufe];
    const dicke = j === sz.n ? 4 : 2, breit = Math.min(W / 2, sz.ww / 2 + 80);
    for (let i = 0; i < anz; i++) {
      const gx = rnd(-breit, breit), gy = top + rnd(0, dicke * bs - 6), seite = gx < 0 ? -1 : 1;
      const s = Math.round(rnd(bs * .3, bs * .6));
      const c = wahl([pal.a, pal.b, pal.s[0], pal.s[1]].concat(pal.erz && j >= 2 ? pal.erz : []));
      teil(W / 2 + gx, gy, seite * rnd(120, 460), rnd(-420, -40), s, c, rnd(500, 800), 1500);
    }
    for (let i = 0; i < 6; i++) teil(W / 2 + rnd(-breit, breit), top + rnd(0, bs), rnd(-60, 60), rnd(-90, -10), 6, "rgba(190,175,150,.6)", rnd(260, 420), -40);
  }
  function aufschlag() {
    sz.stoss = 9; sz.shake = 6; sz.schlag = true;
    R(0, .12, .12, 500); N(130, 0, .16, "square", .06, 60);
    const top = sz.yC;
    for (let i = 0; i < 12; i++) teil(W / 2 + rnd(-60, 60), top + rnd(-2, 4), rnd(-220, 220), rnd(-260, -40), wahl([4, 6]), wahl(["#c9bda6", "#a99d86", ERZ[sz.stufe].a]), rnd(300, 520), 1300);
  }
  function riss(k) {
    sz.riss = k; sz.shake = 2 + k;
    N(300 + k * 90, 0, .05, "square", .045, 120); R(0, .04, .07, 1800);
  }
  function erzPlatzt() {
    const L = sz.schichten[sz.n]; L.bruch = sz.t;
    const bs = sz.bs, top = schichtTop(sz.n), pal = ERZ[sz.stufe], erz = pal.erz || [sz.farbe, "#ffffff"];
    // Block springt auseinander
    for (let i = 0; i < 30; i++) {
      const gx = rnd(-2 * bs, 2 * bs), gy = top + rnd(0, 4 * bs);
      teil(W / 2 + gx, gy, gx * rnd(2, 5) + rnd(-80, 80), rnd(-480, -90), Math.round(rnd(bs * .25, bs * .55)), wahl([pal.a, pal.s[0], pal.s[1]].concat(erz, erz)), rnd(520, 880), 1500);
    }
    spawnChunks(sz.n, 14);
    zerplatzen(sz.wort.x, sz.wort.y, sz.farbe, .7);
    sz.wort.vis = false; sz.schildAus = sz.t;
    const nm = G().spriteName(sz.stufe, "mine");
    const m = spriteMass(nm, sz.mobil ? 7 : 9);
    sz.fund = { typ: "fund", name: nm, s: m.s, w: m.w, h: m.h, x: W / 2, y: top + 2 * bs, t0: sz.t, nativ: 1, face: 1, spruenge: true, yRuhe: sz.fy + 6 };
    sz.wesen.push(sz.fund);
    const k = sz.stufe === "krill";
    sz.halt = k ? IMPACT : 90; sz.shake = k ? 9 : 6; G().wackeln(k ? 10 : sz.stufe === "tief" ? 7 : 4);
    R(0, .22, .14, 700); N(220, 0, .2, "square", .06, 70);
    N(LEITER[Math.min(4, sz.n)] * 2, .06, .25, "triangle", .04); if (sz.n >= 2) N(LEITER[Math.min(4, sz.n)] * 3, .12, .3, "square", .025);
    if (k) { sz.impact = sz.wall; plane(sz.t + 30, () => finale()); } else plane(sz.t + NACHHALL, () => uebergabe());
    sz.nach = true;
  }

  /* ---------- Übergabe ---------- */
  function uebergabe() {
    if (!sz || sz.ueT >= 0) return;
    sz.ueT = 0;
    const kr = $("frageKarte").getBoundingClientRect();
    sz.kz = { x: kr.left + kr.width / 2, y: kr.top + kr.height / 2 };
    sz.ueDauer = sz.besser ? 160 : 200;
    // letzter Stand des Zählers (falls noch nicht ganz oben)
    setzeMeter(sz.mNach);
  }

  /* ---------- Partikel ---------- */
  const MAXT = 330;
  function teil(x, y, vx, vy, s, c, l, g) {
    if (!sz || sz.teile.length >= MAXT) return;
    sz.teile.push({ x, y, vx, vy, s, c, l, l0: l, g: g || 0 });
  }

  /* ================================================================
     Takt
     ================================================================ */
  function rahmen(now) {
    if (!sz) return;
    const s = sz;
    let wall = Math.min(64, Math.max(0, now - s.last)); s.last = now;
    s.wall += wall;
    let dt = wall * (s.tempo || 1);
    if (s.halt > 0) { s.halt -= wall; dt = 0; }
    try {
      if (document.hidden || $("spiel").classList.contains("versteckt")) return ende();
      schritt(dt);
      if (!sz) return;
      zeichne();
    } catch (e) { return ende(); }
    if (sz) sz.raf = requestAnimationFrame(rahmen);
  }

  function fallZustand(t) {
    const s = sz;
    if (s.besser) return null;
    if (t < s.DETACH) return { P: 0, v: 0, pT: 0, j: 0, u: 0 };
    let j = 0;
    while (j < s.n && t >= s.segStart[j + 1]) j++;
    const D = j < s.n ? s.D[j] : s.Dc, u = kl((t - s.segStart[j]) / D, 0, 1);
    const prof = j < s.n ? PASS : (s.welt === "mine" ? FANGM : FANG);
    const F = prof.F(u);
    return { P: s.S * (j + F), v: prof.v(u), pT: (j + F) / (s.n + 1), j, u };
  }

  function setzeMeter(m) {
    const r = Math.round(m / 5) * 5;
    if (r === sz.mAnz) return;
    sz.mAnz = r;
    try { $("tiefeZahl").innerHTML = K.ui.hudText(r); } catch (e) { /* egal */ }
    const zn = K.ui.zone(r).name;
    if (zn !== sz.zname) {
      sz.zname = zn; $("tiefeZone").textContent = zn;
      if (!sz.besser) { sz.zlinien.push({ t0: sz.t, name: zn }); N(300, 0, .3, "triangle", .035, 1000); R(0, .2, .03, 3000); }
    }
  }

  function schritt(dt) {
    const s = sz;
    s.t += dt;
    // Ablauf-Ereignisse
    while (s.ev.length && s.ev[0].t <= s.t) { const e = s.ev.shift(); try { e.f(); } catch (er) { if (sz === s && s.t >= (s.tBiss || 0) && !s.schwarmAktiv && !s.schrift && s.ueT < 0) { s.ev.push({ t: s.t + 40, f: uebergabe }); s.ev.sort((a, b) => a.t - b.t); } } if (!sz) return; }
    // Fall, Tiefe
    let pT = 0, v = 0;
    if (s.besser) {
      const r = s.t - s.bT0;
      s.vB = r < 0 ? 0 : .5 * glatt(r / 150) * (1 - glatt((r - 150) / 100));
      s.P = (s.P || 0) + s.vB * s.S * dt / 520;
      pT = kl((r - 40) / 460, 0, 1); pT = glatt(pT); v = s.vB * 1.6;
      s.wort.dy = s.wort.getragen ? 0 : 20 * glatt(r / 160);
    } else {
      const f = fallZustand(s.t);
      s.P = f.P; pT = f.pT; v = f.v; s.v = v;
      if (s.t < s.DETACH) pT = 0;
    }
    const m = s.mVor + s.gewinn * pT;
    setzeMeter(s.ueT >= 0 ? s.mNach : m);
    G().setzeTiefe(((s.ueT >= 0 ? s.mNach : m)) / 7000, true);
    // Wort ablösen (Eingabefeld → Brennpunkt)
    const w = s.wort;
    if (s.t < s.DETACH && !w.getragen) {
      const p = aus(s.t / s.DETACH);
      w.x = lerp(s.start.x, s.fx, p); w.y = lerp(s.start.y, s.fy, p); w.sx = lerp(s.start.s, 1, p); w.sy = w.sx;
      s.schildA = p;
    } else if (!w.getragen) {
      w.x = s.fx + Math.sin(s.t / 70) * 1.5 * v; w.y = s.fy + s.stoss * .5;
      w.sx = 1 - .04 * v; w.sy = 1 + .1 * v; s.schildA = 1;
    }
    // Wort in den Fängen des Besserwissers
    if (s.besser) {
      const c = s.wesen.find(q => q.typ === "besser");
      if (c) {
        const r = s.t - c.t0;
        const p = besserPose(c, r);
        if (p.traegt) { w.getragen = true; w.vis = false; }
      }
    }
    s.stoss *= Math.exp(-dt / 70);
    s.shake *= Math.exp(-dt / 90); if (s.shake < .2) s.shake = 0;
    // Dunkelheit (Meer)
    const md = s.welt === "mine" ? .6 : 1, zielD = (MAX_DUNKEL[s.stufe] || 0) * md * Math.pow(pT, 1.4);
    s.dunkel = Math.max(s.dunkel * (1 - dt / 200), zielD) * 1; if (s.dunkelBoost) s.dunkel = Math.min(.96, lerp(s.dunkel, .95 * md, kl(dt / 120, 0, 1)));
    // Partikel
    for (let i = s.teile.length - 1; i >= 0; i--) {
      const p = s.teile[i];
      p.l -= dt; if (p.l <= 0) { s.teile.splice(i, 1); continue; }
      p.vy += p.g * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000;
      p.vx *= Math.exp(-dt / 900);
    }
    // Wesen, die fertig sind, aufräumen
    for (let i = s.wesen.length - 1; i >= 0; i--) {
      const c = s.wesen[i], r = s.t - c.t0;
      if (c.typ === "biss" && !c.fund && c.verfehlt && r > 360) s.wesen.splice(i, 1);
      else if (c.typ === "fisch" && !c.ein && r > c.dauer + 40) s.wesen.splice(i, 1);
      else if (c.typ === "besser" && r > 520) s.wesen.splice(i, 1);
    }
    // Zonenlinien
    for (let i = s.zlinien.length - 1; i >= 0; i--) if (s.t - s.zlinien[i].t0 > 480) s.zlinien.splice(i, 1);
    // Eigene Schrift (Ersatz)
    if (s.schrift && s.t - s.schrift.t0 >= s.schrift.dauer) { const r = s.schrift.res; s.schrift = null; r(); }
    // Übergabe
    if (s.ueT >= 0) { s.ueT += dt; if (s.ueT >= s.ueDauer) ende(); }
    // Notfall: Besser ohne Übergabe
    if (s.besser && s.t > s.tFangEnde && s.ueT < 0) uebergabe();
  }

  /* ================================================================
     Zeichnen
     ================================================================ */
  function zeichne() {
    const s = sz;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    cx.save();
    // Kopfzeile (Tiefenzähler) bleibt frei
    if (s.hud) {
      cx.beginPath(); cx.rect(0, 0, W, H);
      cx.rect(s.hud.left - 4, s.hud.top - 2, s.hud.width + 8, s.hud.height + 4);
      cx.clip("evenodd");
    }
    if (s.impact != null && s.wall - s.impact < IMPACT) { impactFrame((s.wall - s.impact) * 130 / IMPACT); cx.restore(); return; }
    if (s.shake) cx.translate(Math.round(rnd(-s.shake, s.shake)), Math.round(rnd(-s.shake, s.shake)));
    const ueP = s.ueT >= 0 ? kl(s.ueT / s.ueDauer, 0, 1) : 0;
    cx.globalAlpha = 1 - ueP;
    if (s.welt === "mine") zeichneSchacht(); else zeichneStreifen();
    if (s.dunkel > .005) { cx.fillStyle = `rgba(0,4,12,${s.dunkel.toFixed(3)})`; cx.fillRect(0, 0, W, H); }
    zeichneWesen(false);
    zeichneWort();
    zeichneTeile();
    cx.globalAlpha = 1;
    if (s.hud && s.dunkel > .02) { cx.restore(); cx.save(); cx.translate(0, 0); cx.fillStyle = `rgba(0,4,12,${(s.dunkel * .38 * (1 - ueP)).toFixed(3)})`; cx.fillRect(s.hud.left - 4, s.hud.top - 2, s.hud.width + 8, s.hud.height + 4); cx.beginPath(); cx.rect(0, 0, W, H); cx.rect(s.hud.left - 4, s.hud.top - 2, s.hud.width + 8, s.hud.height + 4); cx.clip("evenodd"); }
    zeichneSchrift();
    zeichneZlinien();
    zeichneWesen(true, ueP);
    cx.restore();
  }

  function zeichneStreifen() {
    const s = sz, P = s.P || 0, M = H + 300, vN = s.besser ? kl((s.vB || 0) * 2, 0, 1) : kl(s.v || 0, 0, 1);
    cx.fillStyle = "#cfeeff";
    for (const k of s.streifen) {
      const y = (((k.y0 - P * k.par) % M) + M) % M - 150;
      const h = Math.max(k.w, k.len * (.06 + .94 * vN));
      cx.globalAlpha = k.a * (.4 + .6 * vN) * (1 - (s.ueT >= 0 ? kl(s.ueT / s.ueDauer, 0, 1) : 0));
      cx.fillRect(Math.round(k.x), Math.round(y), k.w, Math.round(h));
    }
    cx.fillStyle = "#e6f8ff";
    for (const b of s.blasen) {
      const y = (((b.y0 - P * b.par * 1.15) % M) + M) % M - 150, x = b.x + Math.sin(s.t / 300 + b.ph) * 6;
      cx.globalAlpha = b.a * (1 - (s.ueT >= 0 ? kl(s.ueT / s.ueDauer, 0, 1) : 0));
      cx.fillRect(Math.round(x), Math.round(y), b.s, b.s);
      cx.fillStyle = "#020c18"; cx.globalAlpha *= .35; cx.fillRect(Math.round(x) + b.s, Math.round(y) + 2, 2, b.s); cx.fillStyle = "#e6f8ff";
    }
    cx.globalAlpha = 1 - (s.ueT >= 0 ? kl(s.ueT / s.ueDauer, 0, 1) : 0);
  }

  /* ---------- Wort ---------- */
  function zeichneWort() {
    const s = sz, w = s.wort;
    if (s.welt === "mine" && s.schildA > 0 && !(s.schildAus != null)) zeichneSchild(w);
    if (!w.vis) return;
    const bw = s.bm.w * w.sx, bh = s.bm.h * (w.sy || w.sx);
    cx.drawImage(s.bm.c, Math.round(w.x - bw / 2), Math.round(w.y + (w.dy || 0) + s.stoss - bh / 2), Math.round(bw), Math.round(bh));
  }
  function zeichneSchild(w) {
    const s = sz, sw = Math.max(130, Math.round(s.ww * .9 / 4) * 4), sh = 28;
    const x = Math.round(w.x - sw / 2), y = Math.round(w.y + (w.dy || 0) + s.stoss + s.wh / 2 - 6);
    const a = cx.globalAlpha; cx.globalAlpha = a * s.schildA;
    cx.fillStyle = "#1a0f08"; cx.fillRect(x - 4, y - 4, sw + 8, sh + 8);
    cx.fillStyle = "#8a5a35"; cx.fillRect(x, y, sw, sh);
    cx.fillStyle = "#b68355"; cx.fillRect(x, y, sw, 4);
    cx.fillStyle = "#5e3b21"; cx.fillRect(x, y + sh - 6, sw, 6);
    cx.fillStyle = "#6b4226";
    for (let px = x + 28; px < x + sw - 8; px += 28) cx.fillRect(px, y + 4, 2, sh - 10);
    cx.fillStyle = "#d5dce3";
    cx.fillRect(x + 6, y + 8, 4, 4); cx.fillRect(x + sw - 10, y + 8, 4, 4); cx.fillRect(x + 6, y + sh - 12, 4, 4); cx.fillRect(x + sw - 10, y + sh - 12, 4, 4);
    cx.globalAlpha = a;
  }

  /* ---------- Teilchen ---------- */
  function zeichneTeile() {
    const a0 = cx.globalAlpha;
    for (const p of sz.teile) {
      cx.globalAlpha = a0 * Math.min(1, (p.l / p.l0) * 2.2);
      cx.fillStyle = p.c;
      cx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
    }
    cx.globalAlpha = a0;
  }

  /* ---------- Sprites (mit Maul-Öffnung) ---------- */
  function spriteZeichnen(name, x, y, s, spiegel, offen) {
    const sp = G()._x.SPRITES[name]; if (!sp || !sp.px) return;
    const px = sp.px, h = px.length, w = Math.max(...px.map(z => z.length)), mid = Math.floor(h / 2);
    x = Math.round(x); y = Math.round(y);
    for (let r = 0; r < h; r++) {
      const yy = y + r * s + (offen ? (r < mid ? -offen : offen) : 0), row = px[r];
      for (let c = 0; c < row.length; c++) {
        const col = sp.pal[row[c]]; if (!col || row[c] === ".") continue;
        cx.fillStyle = col; cx.fillRect(x + (spiegel ? w - 1 - c : c) * s, Math.round(yy), s, s);
      }
    }
  }
  // Leuchten: runde, gerasterte Pixel-Scheibe (4x4-Bayer-Muster), einmal gerendert und wiederverwendet
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const SCHEIBEN = {};
  function scheibe(r, farbe) {
    const B = 5, n = Math.max(3, Math.round(r / B / 2) * 2 + 1), key = n + farbe;
    if (SCHEIBEN[key]) return SCHEIBEN[key];
    const c = document.createElement("canvas"); c.width = n * B; c.height = n * B;
    const x = c.getContext("2d"); x.fillStyle = farbe; const m = (n - 1) / 2;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const d = Math.hypot(i - m, j - m) / (m + .5);
      if (d >= 1) continue;
      const h = (1 - d) * 1.15;
      if (h * 16 > BAYER[(j % 4) * 4 + (i % 4)] + .5) x.fillRect(i * B, j * B, B, B);
    }
    return (SCHEIBEN[key] = c);
  }
  function leuchten(x, y, r, farbe, a) {
    const c = scheibe(r, farbe), a0 = cx.globalAlpha; cx.globalAlpha = a0 * a;
    const w = c.width * (r * 2 / c.width);
    cx.drawImage(c, Math.round(x - w / 2), Math.round(y - w / 2), Math.round(w), Math.round(w));
    cx.globalAlpha = a0;
  }

  function besserPose(c, r) {
    // kommt von rechts, schnappt, trägt das Wort nach rechts davon
    const dir = 1, mx = sz.wort.x, my = sz.wort.y + sz.wort.dy;
    const an = aus(r / 90), weg = ein((r - 150) / 170);
    const traegt = r >= 120;
    let off = (1 - an) * (W / 2 + c.w) + weg * (W / 2 + c.w + 40);
    const offen = r < 100 ? c.s * 3 * glatt((r - 30) / 50) : r < 130 ? c.s * 3 * (1 - ein((r - 100) / 30)) : 0;
    return { x: mx + c.w * .08 - 6 + off, y: my - c.h / 2 + Math.sin(r / 45) * 2, offen: kl(offen, 0, 99), off, traegt, dir };
  }

  function zeichneWesen(fundPass, ueP) {
    const s = sz, fin = s.tFin != null, f = fin ? aus((s.t - s.tFin) / 320) : 0;
    const nick = fin ? (() => { const n = s.t - s.tFin - 1360; return n > 0 && n < 260 ? Math.sin(Math.PI * n / 260) * 14 : 0; })() : 0;
    const grossF = s.mobil ? 1.6 : 2;
    for (const c of s.wesen) {
      const istFund = c === s.fund || (c.typ === "biss" && c.fund);
      if (istFund !== !!fundPass) continue;
      const r = s.t - c.t0;
      if (c.typ === "biss") {
        const p = bissPose(c, c.fund ? Math.min(r, 175 + 0) : r);
        const sp = c.face !== c.nativ;
        const rr = c.fund ? 175 : r;
        const pp = bissPose(c, rr);
        let mx = pp.x + c.w / 2, my = pp.y + c.h / 2, sc = c.s, sk = 1;
        if (fin && c.fund) {
          const gs = Math.min(c.s * grossF, Math.floor(W * .7 / (c.w / c.s)));
          mx = lerp(mx, W / 2, f); my = lerp(my, H * .56, f) + nick * f; sc = lerp(c.s, gs, f);
        }
        if (fundPass && ueP > 0) { const q = aus(ueP); mx = lerp(mx, s.kz.x, q); my = lerp(my, s.kz.y, q); sk = 1 - q; }
        const bw = c.w / c.s * sc * sk, bh = c.h / c.s * sc * sk;
        if (s.stufe === "tief" || c.name === "tief") { const l = lampe(c, pp); leuchten(l.x, l.y, c.s * 7, "#fff3a3", .5); }
        if (c.name === "krill" && c.fund && sk > .05) leuchten(mx, my, Math.max(bw, bh) * .85, "#ffd166", .3 + .08 * Math.sin(s.t / 160));
        const sp2 = Math.max(1, Math.round(sc * sk));
        spriteZeichnen(c.name, mx - c.w / c.s * sp2 / 2, my - c.h / c.s * sp2 / 2, sp2, sp, fin && c.fund ? 0 : pp.offen * sk);
        if (!c.fund && r > 135 && r < 160) { cx.fillStyle = "#ffffff"; cx.globalAlpha = .85; cx.fillRect(Math.round(pp.x + (c.face > 0 ? c.w : 0) - 3), Math.round(pp.y + c.h / 2 - 3), 6, 6); cx.globalAlpha = 1; }
      } else if (c.typ === "besser") {
        const p = besserPose(c, r);
        if (sz.welt === "mine") { cx.globalAlpha = 1; }
        spriteZeichnen(c.name, p.x - c.w * .04, p.y, c.s, sz.welt === "mine" ? false : true, sz.welt === "mine" ? 0 : p.offen);
        if (p.traegt) {   // Wort im Maul, klein
          const k = .55, bw = s.bm.w * k, bh = s.bm.h * k;
          cx.drawImage(s.bm.c, Math.round(p.x - bw * .1), Math.round(p.y + c.h / 2 - bh / 2 + 4), Math.round(bw), Math.round(bh));
          if (sz.welt === "mine") { const sw = 80; cx.fillStyle = "#1a0f08"; cx.fillRect(Math.round(p.x - 8), Math.round(p.y + c.h / 2 + bh / 2), sw + 8, 18); cx.fillStyle = "#8a5a35"; cx.fillRect(Math.round(p.x - 4), Math.round(p.y + c.h / 2 + bh / 2 + 4), sw, 10); }
        }
      } else if (c.typ === "fisch") {
        const q = kl(r / c.dauer, 0, 1);
        let rad, a = c.a + c.spin * q;
        if (c.ein) rad = lerp(c.r0, c.r1, ein(q)); else rad = lerp(c.r0, c.r1, aus(q));
        const fx = s.wort.x + Math.cos(a) * rad, fy = s.wort.y + Math.sin(a) * rad * .8;
        const nach = c.ein ? -Math.cos(a) : Math.cos(a);   // schwimmt nach links/rechts
        const al = cx.globalAlpha; if (!c.ein) cx.globalAlpha = al * (1 - ein(q) * .9);
        spriteZeichnen("schwarm", fx - 8 * c.s, fy - 5 * c.s, c.s, nach < 0, 0);
        cx.globalAlpha = al;
      } else if (c.typ === "punkt") {
        const q = kl(r / c.dauer, 0, 1), rad = lerp(c.r0, c.r1, ein(q)), a = c.a + c.spin * q;
        cx.fillStyle = c.c; cx.fillRect(Math.round(s.wort.x + Math.cos(a) * rad), Math.round(s.wort.y + Math.sin(a) * rad * .7), c.s, c.s);
      } else if (c.typ === "fund") {
        // Fund springt auf (Mine: aus dem Erzblock; Meer: kleiner Fisch/Pflanze)
        const q = ausBack(r / 180);
        let x = c.x, y = c.y, grow = 1;
        if (c.spruenge) { const j = aus(r / 260); y = lerp(c.y, c.yRuhe, j) - Math.sin(kl(r / 260, 0, 1) * Math.PI) * 70; }
        if (fin) {
          const gs = Math.min(grossF, W * .7 / c.w);
          x = lerp(x, W / 2, f); y = lerp(y, H * .56, f) + nick * f; grow = lerp(1, gs, f);
        }
        let sk = q * grow;
        if (fundPass && ueP > 0) { const p = aus(ueP); x = lerp(x, s.kz.x, p); y = lerp(y, s.kz.y, p); sk = sk * (1 - p); }
        if (sk > .02) {
          if (s.welt === "mine") leuchten(x, y, c.w * .8 * sk, s.farbe, .3 + .08 * Math.sin(r / 150));
          spriteSkaliert(c.name, x - c.w / c.s * Math.round(c.s * sk) / 2, y - c.h / c.s * Math.round(c.s * sk) / 2, c.s * sk, false, 0);
        }
      }
    }
  }
  function spriteSkaliert(name, x, y, s, spiegel, offen) {
    // Skalierung in ganzen Pixeln, damit es sauber bleibt
    spriteZeichnen(name, x, y, Math.max(1, Math.round(s)), spiegel, offen);
  }

  /* ---------- Zonenlinie ---------- */
  function zeichneZlinien() {
    for (const z of sz.zlinien) {
      const p = (sz.t - z.t0) / 480, y = Math.round(lerp(H + 8, -16, aus(p)));
      cx.fillStyle = "rgba(255,230,150,.16)"; cx.fillRect(0, y - 22, W, 22);
      cx.fillStyle = "rgba(255,230,150,.3)"; cx.fillRect(0, y - 10, W, 10);
      cx.fillStyle = "#fff3c4"; cx.fillRect(0, y, W, 4);
      cx.font = `800 ${W < 600 ? 15 : 19}px ${uiSchrift()}`; cx.textBaseline = "bottom"; cx.textAlign = "left";
      const t = K.G.ohneLigatur("▼ " + z.name), tx = 14, ty = y - 6;
      cx.fillStyle = "#06121f"; for (let dx = -2; dx <= 2; dx += 2) for (let dy = -2; dy <= 2; dy += 2) cx.fillText(t, tx + dx, ty + dy);
      cx.fillStyle = "#ffe9a0"; cx.fillText(t, tx, ty);
    }
  }

  /* ---------- Ersatzschrift ---------- */
  function zeichneSchrift() {
    const f = sz.schrift; if (!f) return;
    const r = sz.t - f.t0, A = 450, B = A + 650;
    for (const p of f.teilchen) {
      let x, y, a = 1;
      if (r < A + p.d * 0) { const q = aus(kl((r - p.d) / (A - 100), 0, 1)); x = lerp(p.sx, p.zx, q); y = lerp(p.sy, p.zy, q); a = q; }
      else if (r < B) { x = p.zx; y = p.zy; }
      else { const q = ein((r - B) / 280); x = lerp(p.zx, f.ziel.x, q); y = lerp(p.zy, f.ziel.y, q); a = 1 - q * .6; }
      cx.globalAlpha = a; cx.fillStyle = p.c; cx.fillRect(Math.round(x), Math.round(y), p.s, p.s);
    }
    cx.globalAlpha = 1;
  }

  /* ---------- Impact-Frames (Krill) ---------- */
  function impactFrame(k) {
    const hell = k < 65, bx = sz.wort.x, by = sz.wort.y;
    cx.fillStyle = hell ? "#ffffff" : "#05050a"; cx.fillRect(0, 0, W, H);
    cx.fillStyle = hell ? "#0a0a12" : (k < 100 ? "#ffd166" : "#ffffff");
    const n = 22, off = hell ? 0 : .13;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + off + hs(i, 3) * .1, ww = hs(i, 9);
      for (let r = 18; r < Math.hypot(W, H); r += 14) {
        const sc = Math.max(2, Math.round((14 * (1 - r / 900) + 2) * (.6 + ww * .8)));
        cx.fillRect(Math.round(bx + Math.cos(a) * r), Math.round(by + Math.sin(a) * r), sc, sc);
      }
    }
    if (!hell) { cx.fillStyle = "#05050a"; const q = 56; cx.fillRect(bx - q, by - q * .6, q * 2, q * 1.2); }
  }

  /* ---------- Schacht (Mine) ---------- */
  function wandBild() {
    const bs = sz.bs, rows = Math.ceil((H + bs * 2) / bs), Hw = rows * bs;
    const c = document.createElement("canvas"); c.width = Math.ceil(W * dpr); c.height = Math.ceil(Hw * dpr);
    const x = c.getContext("2d"); x.scale(dpr, dpr);
    const cols = Math.ceil(W / bs), sw = Math.min(W * .62, 360), x0 = W / 2 - sw / 2, x1 = W / 2 + sw / 2, q = bs / 4;
    const farben = ["#3a342d", "#443d34", "#2f2a24", "#4b4339"];
    for (let iy = 0; iy < rows; iy++) for (let ix = 0; ix < cols; ix++) {
      const px = ix * bs - ((cols * bs - W) / 2), py = iy * bs;
      if (px + bs > x0 && px < x1) continue;
      const h = hs(ix, iy);
      x.fillStyle = farben[Math.floor(h * 4)]; x.fillRect(px, py, bs, bs);
      x.fillStyle = "#26211c"; x.fillRect(px, py + bs - 2, bs, 2); x.fillRect(px + bs - 2, py, 2, bs);
      x.fillStyle = "#5a5043"; x.fillRect(px + q * (1 + (h * 7 | 0) % 2), py + q * (1 + (h * 13 | 0) % 2), q, q);
    }
    return { c, Hw };
  }

  function zeichneSchacht() {
    const s = sz, bs = s.bs, q = bs / 4, P = s.P || 0;
    if (!s.wand) s.wand = wandBild();
    const sw = Math.min(W * .62, 360);
    s.yC = s.fy + s.wh / 2 - 6 + 28;
    // Innenraum des Schachts abdunkeln
    cx.fillStyle = "rgba(10,6,3,.62)"; cx.fillRect(Math.round(W / 2 - sw / 2), 0, Math.round(sw), H);
    const off = P % s.wand.Hw;
    cx.drawImage(s.wand.c, 0, Math.round(-off), W, s.wand.Hw);
    cx.drawImage(s.wand.c, 0, Math.round(-off + s.wand.Hw), W, s.wand.Hw);
    cx.drawImage(s.wand.c, 0, Math.round(-off - s.wand.Hw), W, s.wand.Hw);
    // Schichten
    const g = schichtGeometrie();
    for (let j = 0; j <= s.n; j++) {
      const L = s.schichten[j]; if (L.weg) continue;
      const top = schichtTop(j), dicke = j === s.n ? 4 : 2;
      if (top > H + 4 || top + dicke * bs < -4) continue;
      const pal = ERZ[L.stufe];
      const rad = L.bruch == null ? -1 : ((s.t - L.bruch) / 160) * (W / 2 + bs * 2);
      if (rad > W / 2 + bs * 2) { L.weg = true; continue; }
      for (let iy = 0; iy < dicke; iy++) for (let ix = 0; ix < g.cols * 2; ix++) {
        const px = g.x0 + ix * bs, py = Math.round(top + iy * bs);
        const cxm = Math.abs(px + bs / 2 - W / 2);
        if (rad >= 0 && cxm < rad) continue;
        const blockMitte = j === s.n && ix >= g.cols - 2 && ix < g.cols + 2;
        if (blockMitte) continue;
        zelle(pal, j, ix, iy, px, py, bs, q, iy === 0, iy === dicke - 1, j >= 2 && L.stufe !== "plankton" && j === s.n ? .05 : (pal.erz ? .13 : 0));
      }
      if (j === s.n && (L.bruch == null || rad < 2 * bs)) erzBlock(pal, W / 2 - 2 * bs, top, bs, q);
    }
  }
  function zelle(pal, j, ix, iy, px, py, bs, q, oben, unten, erzDichte) {
    const h = hs(ix + j * 131, iy + 7), h2 = hs(ix * 7 + j, iy * 13 + 5);
    cx.fillStyle = h < .5 ? pal.a : pal.b; cx.fillRect(px, py, bs, bs);
    cx.fillStyle = pal.s[h2 < .5 ? 0 : 1]; cx.fillRect(px + q * (1 + (h * 7 | 0) % 2), py + q * (1 + (h2 * 5 | 0) % 2), q, q);
    if (h2 > .78) { cx.fillStyle = pal.s[0]; cx.fillRect(px + q * 2, py + q * 2, q, q); }
    if (erzDichte && h < erzDichte) { cx.fillStyle = pal.erz[0]; cx.fillRect(px + q, py + q, q * 2, q * 2); cx.fillStyle = pal.erz[1]; cx.fillRect(px + q, py + q, q, q); cx.fillStyle = pal.erz[2]; cx.fillRect(px + q * 2, py + q * 3 - 1, q, 2); }
    if (oben) { cx.fillStyle = pal.hell; cx.fillRect(px, py, bs, 3); }
    if (unten) { cx.fillStyle = "rgba(0,0,0,.3)"; cx.fillRect(px, py + bs - 3, bs, 3); }
    cx.fillStyle = "rgba(0,0,0,.18)"; cx.fillRect(px + bs - 2, py, 2, bs);
  }
  const RISSE = [
    [[8, 8], [7, 7], [7, 6], [6, 5], [6, 4], [5, 3], [5, 2], [8, 9], [9, 10], [9, 11], [10, 12], [10, 13]],
    [[7, 8], [6, 8], [5, 9], [4, 9], [3, 10], [9, 7], [10, 6], [11, 6], [12, 5], [13, 4], [6, 3], [4, 2], [10, 11], [11, 12], [11, 14]],
    [[2, 8], [1, 8], [3, 7], [2, 6], [1, 5], [12, 8], [13, 8], [14, 9], [13, 10], [14, 11], [8, 5], [8, 4], [8, 3], [7, 11], [6, 12], [6, 13], [4, 12], [3, 13], [12, 12], [13, 13], [9, 8], [10, 8], [11, 9]]
  ];
  function erzBlock(pal, x, y, bs, q) {
    const s = sz, B = bs * 4, erz = pal.erz || [s.farbe, "#ffffff", s.farbe];
    const sch = s.riss ? Math.round((Math.random() - .5) * 2 * (s.riss > 1 ? 1.5 : .6)) : 0;
    x += sch;
    cx.fillStyle = pal.a; cx.fillRect(x, y, B, B);
    for (let iy = 0; iy < 8; iy++) for (let ix = 0; ix < 8; ix++) {
      const h = hs(ix + 50, iy + 90);
      if (h < .55) { cx.fillStyle = erz[h < .2 ? 1 : h < .42 ? 0 : 2]; cx.fillRect(x + ix * q * 2, y + iy * q * 2, q * 2, q * 2); }
      else if (h > .85) { cx.fillStyle = pal.s[0]; cx.fillRect(x + ix * q * 2, y + iy * q * 2, q * 2, q * 2); }
    }
    cx.fillStyle = pal.hell; cx.fillRect(x, y, B, 3); cx.fillStyle = "rgba(0,0,0,.35)"; cx.fillRect(x, y + B - 4, B, 4); cx.fillRect(x + B - 3, y, 3, B);
    cx.fillStyle = "#120b05"; cx.fillRect(x, y, 3, B); cx.fillRect(x, y, B, 2);
    if (s.riss) {
      cx.fillStyle = "#120b05";
      for (let k = 0; k < s.riss; k++) for (const c of RISSE[k]) cx.fillRect(x + c[0] * q, y + c[1] * q, q, q);
    }
  }

  /* ================================================================
     Skip, Ende, Aufräumen
     ================================================================ */
  function taste(ev) {
    if (!sz) return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey || /^(Shift|Control|Alt|AltGraph|Meta|CapsLock|F\d+)$/.test(ev.key)) return;
    if (ev.repeat) { ev.preventDefault(); return; }
    if (performance.now() - sz.tStart < 250) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    ende();
  }
  function zeiger() { if (sz && performance.now() - sz.tStart >= 250) ende(); }
  function versteckt() { if (document.hidden && sz) ende(); }

  function aufraeumen() {
    const s = sz; if (!s) return null;
    sz = null;
    cancelAnimationFrame(s.raf); clearTimeout(s.sicher); clearTimeout(s.netz);
    window.removeEventListener("keydown", taste, true);
    window.removeEventListener("pointerdown", zeiger, true);
    document.removeEventListener("visibilitychange", versteckt);
    if (s.schwarmAktiv) { try { K.schwarm.stopp(); } catch (e) { /* egal */ } }
    if (s.schrift) { try { s.schrift.res(); } catch (e) { /* egal */ } }
    document.body.classList.remove("regie-an");
    if (cv) cv.style.display = "none";
    return s;
  }
  function ende() {
    const s = aufraeumen(); if (!s) return;
    try {
      G().zaehle($("tiefeZahl"), s.mNach, s.mNach, 0, K.ui.hudText);
      $("tiefeZone").textContent = K.ui.zone(s.mNach).name;
      G().setzeTiefe(s.mNach / 7000, true);
    } catch (e) { /* egal */ }
    s.res(true);
  }

  /* ================================================================
     Fehlversuche fallen raus: Buchstaben-Schutt in der Karte
     ================================================================ */
  let sc = null;   // { cv, cx, w, h, buchst: [], raf, hoehe: [], fege: 0 }
  const MAXB = 40;

  function schuttEbene() {
    const karte = $("frageKarte"); if (!karte) return null;
    if (!sc) {
      const c = document.createElement("canvas"); c.className = "regie-schutt"; c.setAttribute("aria-hidden", "true");
      sc = { cv: c, cx: c.getContext("2d"), w: 0, h: 0, b: [], raf: 0, hoehe: [], fege: 0, letzt: 0, dpr: 1 };
    }
    if (sc.cv.parentNode !== karte) karte.appendChild(sc.cv);
    const w = karte.clientWidth, h = karte.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
    if (w !== sc.w || h !== sc.h || d !== sc.dpr) {
      sc.w = w; sc.h = h; sc.dpr = d; sc.cv.width = Math.round(w * d); sc.cv.height = Math.round(h * d);
      for (const b of sc.b) if (b.ruht) { b.y = Math.min(b.y, h - 8); b.x = Math.min(b.x, w - 8); }
    }
    return sc;
  }

  function schuttWeg(sofort) {
    if (!sc || !sc.b.length) return;
    if (sofort || ruhig()) { schuttLeeren(); return; }
    sc.fege = 1; sc.fegeT = 0;
    for (const b of sc.b) { b.ruht = false; b.vx = rnd(700, 1100); b.vy = rnd(-120, 60); b.vr = rnd(-8, 8); b.fegen = true; }
    if (!sc.raf) { sc.letzt = performance.now(); sc.raf = requestAnimationFrame(schuttRahmen); }
  }
  function schuttLeeren() {
    if (!sc) return;
    cancelAnimationFrame(sc.raf); sc.raf = 0; sc.b = []; sc.hoehe = []; sc.fege = 0;
    sc.cx.setTransform(1, 0, 0, 1, 0, 0); sc.cx.clearRect(0, 0, sc.cv.width, sc.cv.height);
    if (sc.cv.parentNode) sc.cv.parentNode.removeChild(sc.cv);
  }

  function purzeln(eingabe) {
    if (ruhig() || document.hidden) return;
    const inp = $("antwort"), karte = $("frageKarte"); if (!inp || !karte || !eingabe) return;
    if (sc && sc.fege) schuttLeeren();
    const e = schuttEbene(); if (!e) return;
    const kr = karte.getBoundingClientRect(), ir = inp.getBoundingClientRect(), cs = getComputedStyle(inp);
    const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, fpx = parseFloat(cs.fontSize) || 21;
    const m = document.createElement("canvas").getContext("2d"); m.font = font;
    const bw = (parseFloat(cs.borderLeftWidth) || 3) + (parseFloat(cs.paddingLeft) || 14);
    const mine = document.body.dataset.welt === "mine";
    const links = ir.left - kr.left + bw - (inp.scrollLeft || 0), unten = ir.bottom - kr.top;
    const text = eingabe.length > 28 ? eingabe.slice(0, 28) : eingabe;
    let k = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i]; if (/\s/.test(ch)) continue;
      const vor = m.measureText(text.slice(0, i)).width, bwid = m.measureText(ch).width;
      const x = kl(links + vor + bwid / 2, 10, e.w - 10);
      sc.b.push({
        ch, x, y: unten - fpx * .6, vx: rnd(-1, 1) * (mine ? 90 : 55), vy: rnd(0, 60), r: rnd(-.3, .3), vr: rnd(-1, 1) * (mine ? 7 : 3),
        w: bwid, fpx, font, t0: k * (mine ? 16 : 24), ph: rnd(0, 6), sprung: 0, ruht: false, alpha: 1, mine, sw: 0
      });
      k++;
    }
    // Älteste verblassen (höchstens ~40 Buchstaben)
    const lebend = sc.b.filter(b => !b.weg);
    for (let i = 0; i < lebend.length - MAXB; i++) lebend[i].weg = true;
    if (!sc.raf) { sc.letzt = performance.now(); sc.raf = requestAnimationFrame(schuttRahmen); }
  }

  function schuttRahmen(now) {
    if (!sc) return;
    const dt = Math.min(48, now - sc.letzt); sc.letzt = now;
    const e = sc, c = e.cx, d = e.dpr;
    const boden = e.h - 7;
    let bewegt = false;
    for (let i = e.b.length - 1; i >= 0; i--) {
      const b = e.b[i];
      if (b.t0 > 0) { b.t0 -= dt; bewegt = true; continue; }
      if (b.weg) { b.alpha -= dt / 350; if (b.alpha <= 0) { e.b.splice(i, 1); continue; } bewegt = true; }
      if (b.ruht) { if (!b.weg && now - b.ruhT < 1000) bewegt = true; continue; }
      bewegt = true;
      const s = dt / 1000;
      if (b.fegen) { b.x += b.vx * s; b.y += b.vy * s; b.r += b.vr * s; b.alpha -= dt / 240; if (b.alpha <= 0 || b.x > e.w + 40) e.b.splice(i, 1); continue; }
      if (b.mine) { b.vy += 2600 * s; b.vx *= Math.exp(-s * .6); }
      else {   // trudelnd im Wasser: Auftrieb bremst, Schaukeln
        b.vy += 560 * s; b.vy = Math.min(b.vy, 230); b.vx += Math.sin(now / 260 + b.ph) * 70 * s; b.vx *= Math.exp(-s * 1.2);
        if (Math.random() < .05) blase(b.x + rnd(-6, 6), b.y - 4);
      }
      b.x += b.vx * s; b.y += b.vy * s; b.r += b.vr * s;
      b.x = kl(b.x, 8, e.w - 8);
      const fl = hoeheBei(b.x, b.w) ;
      const ziel = boden - fl;
      if (b.y >= ziel) {
        if (!b.sprung && b.vy > 40) {
          b.sprung = 1; b.y = ziel; b.vy = -b.vy * (b.mine ? .42 : .3); b.vx *= .6; b.vr *= -.5;
          if (b.mine) staub(b.x, ziel);
        } else {
          b.y = ziel; b.ruht = true; b.ruhT = now; b.r = kl(b.r, -.9, .9); b.vy = 0;
          anhaeufen(b);
          if (b.mine) staub(b.x, ziel, 3);
        }
      }
    }
    // Bläschen / Staub
    if (e.p) for (let i = e.p.length - 1; i >= 0; i--) {
      const p = e.p[i]; p.l -= dt; if (p.l <= 0) { e.p.splice(i, 1); continue; }
      p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000; bewegt = true;
    }
    // zeichnen
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, e.w, e.h);
    c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
    for (const b of e.b) {
      if (b.t0 > 0) continue;
      c.save(); c.globalAlpha = Math.max(0, b.alpha) * (b.ruht && b.ruhT ? 1 - .55 * glatt((now - b.ruhT - 600) / 300) : 1); c.translate(Math.round(b.x), Math.round(b.y)); c.rotate(b.r);
      c.font = b.font; c.lineWidth = 4; c.strokeStyle = "#06121f"; c.strokeText(b.ch, 0, 0);
      c.fillStyle = b.mine ? "#e8dcc4" : "#eaf6ff"; c.fillText(b.ch, 0, 0); c.restore();
    }
    if (e.p) for (const p of e.p) { c.globalAlpha = Math.min(1, p.l / p.l0 * 1.5) * p.a; c.fillStyle = p.c; c.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); }
    c.globalAlpha = 1;
    if (bewegt || (e.p && e.p.length) || e.b.some(b => b.t0 > 0)) e.raf = requestAnimationFrame(schuttRahmen);
    else {
      e.raf = 0;
      if (!e.b.length) { e.hoehe = []; e.fege = 0; if (e.cv.parentNode) e.cv.parentNode.removeChild(e.cv); }
    }
  }
  function hoeheBei(x, w) {
    const e = sc, a = Math.max(0, Math.floor((x - w / 2) / 10)), z = Math.floor((x + w / 2) / 10);
    let m = 0; for (let i = a; i <= z; i++) m = Math.max(m, e.hoehe[i] || 0);
    return m;
  }
  function anhaeufen(b) {
    const e = sc, a = Math.max(0, Math.floor((b.x - b.w / 2) / 10)), z = Math.floor((b.x + b.w / 2) / 10);
    const neu = Math.min(46, hoeheBei(b.x, b.w) + b.fpx * .42);
    for (let i = a; i <= z; i++) e.hoehe[i] = neu;
  }
  function blase(x, y) {
    const e = sc; e.p = e.p || [];
    if (e.p.length > 24) return;
    e.p.push({ x, y, vx: rnd(-10, 10), vy: rnd(-50, -25), s: wahl([3, 4, 5]), c: "#cfeeff", a: .6, l: 700, l0: 700 });
  }
  function staub(x, y, n) {
    const e = sc; e.p = e.p || [];
    for (let i = 0; i < (n || 5); i++) {
      if (e.p.length > 30) break;
      e.p.push({ x: x + rnd(-6, 6), y: y + 2, vx: rnd(-70, 70), vy: rnd(-60, -10), s: wahl([3, 4]), c: wahl(["#9c917c", "#7d7363", "#b8ac95"]), a: .8, l: 320, l0: 320 });
    }
  }

  /* ---------- Anbindung an die Ereignisse ---------- */
  K.an("daneben", d => {
    try { if (d && (d.grund === "unbekannt" || d.grund === "buchstabe")) purzeln(d.eingabe); } catch (e) { /* Schau darf nichts anhalten */ }
  });
  K.an("frage", () => { try { schuttWeg(false); } catch (e) { /* egal */ } });
  K.an("antwort", () => { try { schuttWeg(false); } catch (e) { /* egal */ } });
  K.an("ergebnis", () => { try { schuttWeg(true); } catch (e) { /* egal */ } });
  K.an("start", () => { try { schuttWeg(true); } catch (e) { /* egal */ } });

  K.regie = { vorhang, laeuft: () => !!sz, stopp: () => { try { ende(); } catch (e) { /* egal */ } } };
})(window.K);
