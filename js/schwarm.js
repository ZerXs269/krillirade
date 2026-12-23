/* Krilliarde – Der Schwarm schreibt.
   Hunderte winzige Pixel-Krill, die sich wie ein Fischschwarm bewegen und sich zu Schrift und Piktogrammen formen.

   Öffentlich:
     K.schwarm.schreibe(text, opt)  → Promise (löst auf, wenn alles vorbei ist)
        opt: { x, y, breite, halten, farben, ziel: {x, y}, beiAnkunft(anteil), n }
     K.schwarm.stopp()              → bricht sofort ab, räumt auf, löst ein offenes Promise auf
     K.schwarm.aktiv()              → läuft gerade eine Schrift?
   Außerdem lebt auf der Startseite ein kleiner Schwarm, der zeigt, was man vorhat (Piktogramme zu den Knöpfen).

   Alles auf einer einzigen Canvas (#schwarm): auf der Startseite direkt über dem Meer und unter dem Inhalt,
   während einer Schrift ganz oben. Ohne Aufgabe: display:none und keine Animationsschleife. */
(function (K) {
  "use strict";

  const $ = id => document.getElementById(id);
  const TAU = Math.PI * 2;
  const zufall = Math.random;
  const klemme = (v, a, b) => v < a ? a : v > b ? b : v;
  const ruhig = () => !!(K.G && K.G.ruhig);
  const weltId = () => { try { return K.ui.welt(); } catch (e) { return document.body.dataset.welt || "meer"; } };
  const handy = () => innerWidth < 640 || (window.matchMedia && matchMedia("(pointer: coarse)").matches);

  /* =================== Leinwand =================== */
  let cv = null, cx = null, W = 0, H = 0, dpr = 1;

  function leinwand() {
    if (cv) return;
    cv = document.createElement("canvas");
    cv.id = "schwarm";
    cv.setAttribute("aria-hidden", "true");
    const meer = $("meer");
    if (meer && meer.parentNode) meer.parentNode.insertBefore(cv, meer.nextSibling); // direkt über dem Hintergrund, unter dem Inhalt
    else document.body.appendChild(cv);
    cx = cv.getContext("2d");
    groesse();
  }
  function groesse() {
    W = innerWidth; H = innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!cv) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cx.imageSmoothingEnabled = false;
  }

  /* =================== Der Krill (Pixel-Art, zwei Bewegungsphasen) =================== */
  // b = Körper, h = Rücken heller, e = Auge. Schwimmrichtung: nach rechts; links wird gespiegelt.
  const KRILL = [
    [".bhh.", "bbbbe", ".b.b."],
    ["b.hh.", ".bbbe", "..b.b"]
  ];
  const FARBEN = {
    meer: ["#ff9a62", "#ff7f5c", "#ffb07a", "#ffd070", "#ff8f78"],
    mine: ["#6dff6b", "#33d95a", "#ffd84a", "#b4ff55", "#58f0a0"]
  };
  const AUGE = "#2b0f1a", KONTUR = "rgba(3,18,36,.5)";

  function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mische(h, mit, a) {
    const p = hexRgb(h), q = hexRgb(mit);
    return "rgb(" + [0, 1, 2].map(i => Math.round(p[i] + (q[i] - p[i]) * a)).join(",") + ")";
  }

  // Sprites: [farbe][hell 0|1][phase][blick 0 = links, 1 = rechts] → Canvas. Die letzte Farbe ist Weiß (für Wellen/Funkeln).
  const spriteCache = {};
  function sprites(einheit, farben) {
    const key = einheit + "|" + farben.join(",");
    if (spriteCache[key]) return spriteCache[key];
    const liste = farben.concat("#ffffff"), satz = [];
    liste.forEach((f, ci) => {
      const hell = [0, 1].map(h => {
        const koerper = ci === farben.length ? "#ffffff" : (h ? mische(f, "#ffffff", .55) : f);
        const rueck = ci === farben.length ? "#ffffff" : mische(f, "#ffffff", h ? .85 : .5);
        return [0, 1].map(ph => [0, 1].map(blick => {
          const c = document.createElement("canvas");
          c.width = 7 * einheit; c.height = 5 * einheit; // 1 Pixel Rand für die dunkle Kontur
          const k = c.getContext("2d");
          const zeichne = (ox, oy, farbeFn) => KRILL[ph].forEach((zeile, y) => {
            for (let x = 0; x < 5; x++) {
              const z = zeile[x];
              if (z === ".") continue;
              k.fillStyle = farbeFn(z);
              k.fillRect(((blick ? x : 4 - x) + 1 + ox) * einheit, (y + 1 + oy) * einheit, einheit, einheit);
            }
          });
          [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(o => zeichne(o[0], o[1], () => KONTUR));
          zeichne(0, 0, z => z === "b" ? koerper : z === "h" ? rueck : AUGE);
          return c;
        }));
      });
      satz.push(hell);
    });
    spriteCache[key] = satz;
    return satz;
  }
  function stempel(sp, c, hell, ph, blick, x, y, alpha) {
    const s = sp[c][hell][ph][blick];
    if (alpha < 1) cx.globalAlpha = alpha;
    cx.drawImage(s, Math.round(x * dpr) - (s.width >> 1), Math.round(y * dpr) - (s.height >> 1));
    if (alpha < 1) cx.globalAlpha = 1;
  }

  /* =================== Schrift → Zielpunkte =================== */
  // Eine eigene 5×7-Pixelschrift als Ersatz, falls „Press Start 2P“ nicht bereit ist.
  const F57 = {
    "0": "01110 10001 10011 10101 11001 10001 01110", "1": "00100 01100 00100 00100 00100 00100 01110",
    "2": "01110 10001 00001 00010 00100 01000 11111", "3": "11110 00001 00001 01110 00001 00001 11110",
    "4": "00010 00110 01010 10010 11111 00010 00010", "5": "11111 10000 11110 00001 00001 10001 01110",
    "6": "00110 01000 10000 11110 10001 10001 01110", "7": "11111 00001 00010 00100 01000 01000 01000",
    "8": "01110 10001 10001 01110 10001 10001 01110", "9": "01110 10001 10001 01111 00001 00010 01100",
    "+": "00000 00100 00100 11111 00100 00100 00000", ".": "00000 00000 00000 00000 00000 01100 01100",
    ",": "00000 00000 00000 00000 01100 00100 01000", "-": "00000 00000 00000 11111 00000 00000 00000",
    ":": "00000 01100 01100 00000 01100 01100 00000", "!": "00100 00100 00100 00100 00100 00000 00100",
    "A": "01110 10001 10001 11111 10001 10001 10001", "B": "11110 10001 10001 11110 10001 10001 11110",
    "C": "01110 10001 10000 10000 10000 10001 01110", "D": "11110 10001 10001 10001 10001 10001 11110",
    "E": "11111 10000 10000 11110 10000 10000 11111", "F": "11111 10000 10000 11110 10000 10000 10000",
    "G": "01110 10001 10000 10111 10001 10001 01111", "H": "10001 10001 10001 11111 10001 10001 10001",
    "I": "01110 00100 00100 00100 00100 00100 01110", "J": "00111 00010 00010 00010 00010 10010 01100",
    "K": "10001 10010 10100 11000 10100 10010 10001", "L": "10000 10000 10000 10000 10000 10000 11111",
    "M": "10001 11011 10101 10101 10001 10001 10001", "N": "10001 10001 11001 10101 10011 10001 10001",
    "O": "01110 10001 10001 10001 10001 10001 01110", "P": "11110 10001 10001 11110 10000 10000 10000",
    "Q": "01110 10001 10001 10001 10101 10010 01101", "R": "11110 10001 10001 11110 10100 10010 10001",
    "S": "01111 10000 10000 01110 00001 00001 11110", "T": "11111 00100 00100 00100 00100 00100 00100",
    "U": "10001 10001 10001 10001 10001 10001 01110", "V": "10001 10001 10001 10001 10001 01010 00100",
    "W": "10001 10001 10001 10101 10101 10101 01010", "X": "10001 10001 01010 00100 01010 10001 10001",
    "Y": "10001 10001 01010 00100 00100 00100 00100", "Z": "11111 00001 00010 00100 01000 10000 11111",
    " ": "00000 00000 00000 00000 00000 00000 00000"
  };
  const M = 6; // Leinwand-Pixel je Schrift-Pixel in der Zwischenbitmap
  const FETT = [[0, 0]]; // (zum Ausprobieren: Strich verdoppeln)
  let schriftOk = null; // null = unbekannt, true/false = Press Start 2P bereit?

  function schriftLaden() {
    if (schriftOk !== null) return Promise.resolve(schriftOk);
    if (!document.fonts || !document.fonts.load) { schriftOk = false; return Promise.resolve(false); }
    return Promise.race([
      document.fonts.load('16px "Press Start 2P"').then(l => (schriftOk = !!(l && l.length) && document.fonts.check('16px "Press Start 2P"'))),
      new Promise(r => setTimeout(() => r(false), 450))
    ]).catch(() => false).then(ok => { if (ok) schriftOk = true; return !!ok; });
  }

  // Zeichnet den Text in eine unsichtbare Leinwand; liefert die gefüllten Schrift-Pixel als { b, h, z } (Raster, abgeschnitten).
  function textBitmap(text, mitSchrift) {
    const t = String(text).toUpperCase();
    const c = document.createElement("canvas");
    const k = c.getContext("2d");
    if (mitSchrift) {
      const fs = 8 * M;
      c.width = Math.ceil(t.length * fs + 3 * M); c.height = fs + 3 * M;
      k.font = fs + 'px "Press Start 2P"'; k.textBaseline = "top"; k.fillStyle = "#000";
      FETT.forEach(o => k.fillText(t, M + o[0], M + o[1]));
    } else {
      c.width = t.length * 6 * M + 3 * M; c.height = 10 * M;
      k.fillStyle = "#000";
      [...t].forEach((ch, i) => {
        const g = (F57[ch] || F57[" "]).split(" ");
        g.forEach((zeile, y) => { for (let x = 0; x < 5; x++) if (zeile[x] === "1") FETT.forEach(o => k.fillRect((i * 6 + x) * M + M + o[0], y * M + M + o[1], M, M)); });
      });
    }
    const d = k.getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 110) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    return { d, w, x0, y0, bw: x1 - x0 + 1, bh: y1 - y0 + 1 };
  }

  // Tastet das Raster ab. Teilung k je Schrift-Pixel; Muster "voll" oder "schach" (jede zweite Zelle).
  function abtasten(bm, k, schach) {
    const pts = [], st = M / k;
    for (let gy = 0; gy * st < bm.bh; gy++) for (let gx = 0; gx * st < bm.bw; gx++) {
      if (schach && ((gx + gy) & 1)) continue;
      const px = Math.floor(bm.x0 + (gx + .5) * st), py = Math.floor(bm.y0 + (gy + .5) * st);
      if (px >= bm.w) continue;
      if (bm.d[(py * bm.w + px) * 4 + 3] > 110) pts.push({ x: bm.x0 + (gx + .5) * st, y: bm.y0 + (gy + .5) * st });
    }
    return { pts, st };
  }

  function mischeHex(h, mit, a) {
    const p = hexRgb(h), q = hexRgb(mit);
    return "#" + [0, 1, 2].map(i => Math.round(p[i] + (q[i] - p[i]) * a).toString(16).padStart(2, "0")).join("");
  }

  function zielpunkte(text, breite, n, mitSchrift, dick) {
    const bm = textBitmap(text, mitSchrift);
    if (!bm) return null;
    const wunsch = n ? [n * .85, n * 1.15] : (handy() ? [150, 300] : [250, 450]);
    const optionen = dick && !n ? [[1, false]] : [[1, false], [2, true], [2, false], [3, true], [3, false]];
    // das dichteste Raster, das noch in die Obergrenze passt (sonst das dünnste)
    const alle = optionen.map(([k, schach]) => abtasten(bm, k, schach)).sort((p, q) => p.pts.length - q.pts.length);
    let wahl = alle[0];
    alle.forEach(a => { if (a.pts.length <= wunsch[1]) wahl = a; });
    if (n && wahl.pts.length > n * 1.1) { // zu viele: zufällig ausdünnen
      for (let i = wahl.pts.length - 1; i > 0; i--) { const j = (zufall() * (i + 1)) | 0; const t = wahl.pts[i]; wahl.pts[i] = wahl.pts[j]; wahl.pts[j] = t; }
      wahl.pts.length = Math.round(n * 1.1);
    }
    const sk = breite / bm.bw;
    const mx = bm.x0 + bm.bw / 2, my = bm.y0 + bm.bh / 2;
    return { pts: wahl.pts.map(p => ({ x: (p.x - mx) * sk, y: (p.y - my) * sk })), zelle: wahl.st * sk, sk, bw: bm.bw * sk, bh: bm.bh * sk };
  }

  /* =================== Lenkung (gemeinsam) =================== */
  // Geschwindigkeit folgt einer Wunschgeschwindigkeit mit Verzögerung → gedämpfte Feder mit leichtem Überschwingen, plus Wirbel.
  function lenke(p, tx, ty, dt, vmax, rate, gain, wirbel, vmin) {
    const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1e-6;
    const sp = Math.max(vmin || 0, Math.min(vmax, d * gain));
    let wx = dx / d * sp, wy = dy / d * sp;
    if (wirbel) { const s = p.wirbel * wirbel * Math.min(1, d / 420) * sp; wx += -dy / d * s; wy += dx / d * s; }
    const k = 1 - Math.exp(-rate * dt);
    p.vx += (wx - p.vx) * k; p.vy += (wy - p.vy) * k;
    p.x += p.vx * dt; p.y += p.vy * dt;
    return d;
  }

  /* =================== Schrift: schreibe() =================== */
  let schrift = null; // läuft gerade eine Schrift?

  function randpunkt(zweiSeiten) {
    if (zweiSeiten) { const aus = 30 + zufall() * 50; return { x: zufall() < .5 ? -aus : W + aus, y: -H * .1 + zufall() * H * 1.2 }; }
    const u = (W + H) * 2, r = zufall() * u, aus = 34 + zufall() * 50;
    if (r < W) return { x: r, y: -aus };
    if (r < W + H) return { x: W + aus, y: r - W };
    if (r < 2 * W + H) return { x: r - W - H, y: H + aus };
    return { x: -aus, y: r - 2 * W - H };
  }

  function schreibe(text, opt) {
    opt = opt || {};
    stopp(); // ein neuer Aufruf beendet den alten sauber
    return new Promise(aufloesen => {
      const s = schrift = {
        aufloesen, opt, text: String(text == null ? "" : text), p: [], phase: "laden", t0: performance.now(), tPhase: 0,
        halten: opt.halten != null ? Math.max(0, +opt.halten) : 900,
        rein: opt.rein > 0 ? Math.max(150, +opt.rein) : 600,   // ms, bis die Schrift steht
        raus: opt.raus > 0 ? Math.max(150, +opt.raus) : 700,   // ms für den Abgang
        ziel: opt.ziel && isFinite(opt.ziel.x) && isFinite(opt.ziel.y) ? { x: +opt.ziel.x, y: +opt.ziel.y } : null,
        statisch: ruhig(), ankunft: 0, funken: [], ende: false, sicher: 0, letzterAnteil: -1
      };
      leinwand();
      s.sicher = setTimeout(() => { if (schrift === s) beende(s, true); }, Math.max(5000, s.rein + s.halten + s.raus + 4000));
      const los = ok => {
        if (schrift !== s) return;
        try { baue(s, ok); } catch (e) { beende(s, true); return; }
        if (!s.p.length) { beende(s, true); return; }
        ansteuern();
        if (s.statisch) { zeichneStatisch(s); s.tm = setTimeout(() => { if (schrift === s) beende(s, true); }, s.halten); }
      };
      if (schriftOk !== null) los(schriftOk); else schriftLaden().then(los, () => los(false));
    });
  }

  function baue(s, mitSchrift) {
    groesse();
    const opt = s.opt, hdy = handy(), vb = Math.max(80, Math.min(opt.breite > 0 ? opt.breite : 560, W - 20));
    const zp = zielpunkte(s.text, vb, opt.n > 0 ? opt.n | 0 : 0, mitSchrift, hdy);
    if (!zp || !zp.pts.length) return;
    let f = 1;
    if (zp.bh > H * .42) f = H * .42 / zp.bh;
    const farben = Array.isArray(opt.farben) && opt.farben.length ? opt.farben.filter(c => /^#[0-9a-f]{6}$/i.test(c)) : null;
    s.farben = farben && farben.length ? farben : FARBEN[weltId()] || FARBEN.meer;
    // Handy: kräftigere, hellere Kernfarben (die Schrift ist der Höhepunkt und muss auf einen Blick lesbar sein)
    if (hdy) s.farben = s.farben.map(c => mischeHex(c, "#ffffff", weltId() === "mine" ? .5 : .38));
    s.zelle = zp.zelle * f;
    // Handy: weniger, dafür größere Krill (mindestens ~2 Krill breite Striche); Desktop wie gehabt
    s.einheit = hdy ? Math.max(2, Math.round(s.zelle * dpr * 1.5 / 5)) : Math.max(1, Math.round(s.zelle * dpr / 2.6));
    // Die vorgegebene Breite ist die harte Gesamtbreite: Krillgröße, Zappeln und Hüpfwelle gehören dazu, Rand ≥ 10 px
    const rand = 3.5 * s.einheit / dpr + s.zelle * .12 + 5;
    f = Math.min(f, (vb - 2 * rand) / zp.bw);
    s.zelle = zp.zelle * f;
    const halbB = zp.bw * f / 2 + rand, halbH = zp.bh * f / 2 + rand;
    const mx = klemme(isFinite(opt.x) ? +opt.x : W / 2, halbB + 10, Math.max(halbB + 10, W - halbB - 10));
    const my = klemme(isFinite(opt.y) ? +opt.y : H * .38, halbH + 10, Math.max(halbH + 10, H - halbH - 10));
    s.rand = rand;
    s.sp = sprites(s.einheit, s.farben);
    const nf = s.farben.length;
    const pts = zp.pts;
    pts.forEach(pt => {
      const q = {
        tx: mx + pt.x * f, ty: my + pt.y * f, c: (zufall() * nf) | 0, ph: zufall() * TAU, wirbel: (zufall() < .8 ? 1 : -.6) * (.35 + zufall() * .6),
        del: zufall() * .32 * s.rein, blick: zufall() < .5 ? 0 : 1, da: false, glanz: 0, vx: 0, vy: 0, x: 0, y: 0, tot: false, adel: 0, alpha: 1
      };
      const r = randpunkt(s.rein < 700); q.x = r.x; q.y = r.y;
      q.vx = (mx - q.x) * .25; q.vy = (my - q.y) * .25;
      s.p.push(q);
    });
    // ein paar Streuner, die um die Schrift kreisen und mit abziehen
    const nStreuner = hdy ? 0 : Math.round(pts.length * .1);
    for (let i = 0; i < nStreuner; i++) {
      const r = randpunkt(s.rein < 700), w = zufall() * TAU;
      s.p.push({ tx: mx + Math.cos(w) * (zp.bw * f * .5), ty: my + Math.sin(w) * (zp.bh * f * .5 + 22 + zufall() * 26),
        c: (zufall() * nf) | 0, ph: zufall() * TAU, wirbel: .5 + zufall() * .5, del: zufall() * .32 * s.rein, blick: 1, da: true, glanz: 0, vx: 0, vy: 0,
        x: r.x, y: r.y, tot: false, adel: 0, alpha: 1, streuner: true, kreis: w, rad: 1 });
    }
    s.mx = mx; s.my = my; s.bw = zp.bw * f; s.bh = zp.bh * f;
    s.n = s.p.length; s.nText = pts.length;
    s.phase = s.statisch ? "halt" : "ein";
    s.t0 = performance.now(); s.tPhase = s.t0;
    if (s.statisch) s.p.forEach(q => { q.x = q.tx; q.y = q.ty; q.del = 0; });
  }

  function zeichneStatisch(s) {
    cx.clearRect(0, 0, cv.width, cv.height);
    s.p.forEach(q => { if (!q.streuner) stempel(s.sp, q.c, 0, 0, 1, q.x, q.y, 1); });
  }

  function beende(s, normal) {
    if (!s || s.ende) return;
    s.ende = true;
    clearTimeout(s.sicher); clearTimeout(s.tm);
    if (schrift === s) schrift = null;
    if (normal && s.ziel && s.opt.beiAnkunft && s.letzterAnteil < 1) { try { s.opt.beiAnkunft(1); } catch (e) { /* egal */ } }
    ansteuern();
    try { s.aufloesen(); } catch (e) { /* egal */ }
  }

  function stopp() {
    const s = schrift;
    if (!s) return;
    beende(s, false);
  }

  function bildSchrift(dt, now) {
    const s = schrift;
    if (!s || s.phase === "laden" || s.statisch) return;
    const t = now - s.t0, sp = s.sp, p = s.p, n = p.length;
    let tp = now - s.tPhase;
    let sichtbar = 0;

    if (s.phase === "ein") {
      let da = 0;
      for (let i = 0; i < n; i++) {
        const q = p[i];
        if (t < q.del) continue;
        const wx = q.streuner ? klemme(s.mx + Math.cos(q.kreis + now * .0011) * (s.bw * .5 - 8), 10, W - 10) : q.tx + Math.sin(now * .011 + q.ph * 3) * s.zelle * .1;
        const wy = q.streuner ? s.my + Math.sin(q.kreis + now * .0011) * (s.bh * .5 + 30) : q.ty + Math.cos(now * .009 + q.ph * 2) * s.zelle * .1;
        // gegen Ende des Zustroms zieht die Feder kräftig an, damit die Schrift pünktlich steht
        const ende = t > s.rein * .78, kurz = 600 / s.rein;
        const d = lenke(q, wx, wy, dt, 2.0e6 / s.rein, klemme(10 * kurz, 9, 20) * (ende ? 1.6 : 1), klemme(9 * kurz, 9, 20) * (ende ? 1.8 : 1), s.rein < 700 ? .7 : 1);
        if (!q.da && d < s.zelle * .9 + 2 && Math.hypot(q.vx, q.vy) < 260) { q.da = true; q.glanz = 1; }
        if (q.da) da++;
      }
      if (t >= s.rein) {
        // Nachzügler setzen sich auf ihren Platz, die Schrift steht
        p.forEach(q => { if (!q.streuner && Math.hypot(q.tx - q.x, q.ty - q.y) > s.zelle * 2) { q.x = q.tx + (zufall() - .5) * s.zelle; q.y = q.ty + (zufall() - .5) * s.zelle; q.vx = q.vy = 0; } if (!q.da) { q.da = true; q.glanz = 1; } });
        s.phase = "halt"; s.tPhase = s.t0 + s.rein;
      }
    } else if (s.phase === "halt") {
      for (let i = 0; i < n; i++) {
        const q = p[i];
        let wx, wy;
        if (q.streuner) { wx = klemme(s.mx + Math.cos(q.kreis + now * .0011) * (s.bw * .5 - 8), 10, W - 10); wy = s.my + Math.sin(q.kreis + now * .0011) * (s.bh * .5 + 30); }
        else {
          wx = q.tx + Math.sin(now * .011 + q.ph * 3) * s.zelle * .1; wy = q.ty + Math.cos(now * .009 + q.ph * 2) * s.zelle * .1;
          if (zufall() < .006) { q.vx += (zufall() - .5) * 70; q.vy += (zufall() - .5) * 70; } // kleines Zappeln
        }
        lenke(q, wx, wy, dt, 900, 12, 11, 0);
        q.da = true;
      }
      if (tp >= s.halten) { starteAbgang(s, s.tPhase + s.halten); tp = now - s.tPhase; }
    }
    if (s.phase === "aus") bildAbgang(s, dt, now, tp);

    /* ---- zeichnen ---- */
    const halt = s.phase === "halt";
    // helle Welle (schräg über die Schrift), wiederholt sich während des Haltens
    const wb = Math.max(s.bw * .2, 40), wl = s.bw + s.bh * .6 + wb * 2;
    let wx = -1e9;
    if (halt) { const per = Math.max(380, Math.min(760, s.halten * .9)), ph = (tp % per) / per; wx = s.mx - s.bw / 2 - wb + ph * wl; }
    for (let i = 0; i < n; i++) {
      const q = p[i];
      if (q.tot || (s.phase === "ein" && t < q.del)) continue;
      let hell = 0, c = q.c, y = q.y;
      if (q.glanz > 0) { hell = 1; q.glanz -= dt * 4; }
      if (halt && !q.streuner) {
        const dd = Math.abs(q.tx + (q.ty - s.my) * .6 - wx);
        if (dd < wb) { const a = 1 - dd / wb; if (a > .6) c = sp.length - 1; hell = 1; y -= a * 3.5 * (s.zelle > 7 ? 1 : .6); }
      }
      if (Math.abs(q.vx) > 14) q.blick = q.vx > 0 ? 1 : 0;
      const rate = 6 + Math.hypot(q.vx, q.vy) / 40;
      stempel(sp, c, hell, ((now * .001 * rate + q.ph) | 0) & 1, q.blick, q.x, y, q.alpha);
      sichtbar++;
    }
    // Funken im Ziel
    if (s.funken.length) {
      const e = Math.max(2, Math.round(dpr * 2));
      for (let i = s.funken.length - 1; i >= 0; i--) {
        const f = s.funken[i];
        f.l -= dt;
        if (f.l <= 0) { s.funken.splice(i, 1); continue; }
        f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 160 * dt;
        cx.fillStyle = f.l > .12 ? "#ffffff" : s.farben[0];
        cx.globalAlpha = Math.min(1, f.l * 5);
        cx.fillRect(Math.round(f.x * dpr), Math.round(f.y * dpr), e, e);
        cx.globalAlpha = 1;
      }
    }
    if (s.phase === "aus" && tp >= s.raus) beende(s, true);
  }

  function starteAbgang(s, now) {
    s.phase = "aus"; s.tPhase = now; s.fertig = false;
    const p = s.p, n = p.length;
    if (s.ziel) {
      // Reihenfolge: nahe am Ziel zuerst, mit etwas Streuung → ein geschwungenes Band entsteht
      const z = s.ziel, ord = p.map((q, i) => ({ i, k: Math.hypot(q.x - z.x, q.y - z.y) * (.8 + zufall() * .4) })).sort((a, b) => a.k - b.k);
      ord.forEach((o, r) => { const q = p[o.i]; q.adel = r / n * .4 * s.raus; q.los = false; q.wirbel = .55 + zufall() * .25; });
    } else {
      p.forEach(q => {
        const dx = q.x - s.mx, dy = q.y - s.my, d = Math.hypot(dx, dy) || 1, sp = 330 + zufall() * 560;
        q.adel = zufall() * .2 * s.raus;
        q.avx = dx / d * sp - dy / d * 90 * (zufall() - .3); q.avy = dy / d * sp + dx / d * 90 * (zufall() - .3);
        q.los = false;
      });
    }
  }

  function bildAbgang(s, dt, now, tp) {
    const p = s.p, n = p.length;
    let weg = 0;
    if (s.ziel) {
      const z = s.ziel;
      for (let i = 0; i < n; i++) {
        const q = p[i];
        if (q.tot) { weg++; continue; }
        if (tp < q.adel) { // wartet noch: zappelt am Platz
          lenke(q, q.streuner ? q.x : q.tx + Math.sin(now * .011 + q.ph * 3) * s.zelle * .12, q.streuner ? q.y : q.ty, dt, 900, 12, 11, 0);
          continue;
        }
        if (!q.los) { q.los = true; q.t1 = now; }
        const kz = 700 / s.raus;
        const d = lenke(q, z.x, z.y, dt, 1.7e6 / s.raus, 9 * Math.max(.8, kz), 3.4 * kz, 1, 700 * kz);
        if (d < 26 + (now - q.t1) * .01 || tp >= s.raus * .97) {
          q.tot = true; weg++; s.ankunft++;
          if (s.funken.length < 40 && zufall() < .6) s.funken.push({ x: z.x, y: z.y, vx: (zufall() - .5) * 220, vy: -60 - zufall() * 140, l: .16 + zufall() * .2 });
        }
      }
      const anteil = klemme(s.ankunft / n, 0, 1);
      if (anteil !== s.letzterAnteil && s.opt.beiAnkunft) { s.letzterAnteil = anteil; try { s.opt.beiAnkunft(anteil); } catch (e) { /* egal */ } }
      if (weg >= n) s.fertig = true;
    } else {
      for (let i = 0; i < n; i++) {
        const q = p[i];
        if (q.tot) { weg++; continue; }
        if (tp < q.adel) continue;
        if (!q.los) { q.los = true; q.t1 = now; q.vx = q.avx; q.vy = q.avy; }
        const k = Math.exp(-2.2 * dt);
        q.vx *= k; q.vy *= k;
        q.x += q.vx * dt; q.y += q.vy * dt;
        const a = 1 - (now - q.t1) / (s.raus * .8);
        if (a <= 0) { q.tot = true; weg++; } else q.alpha = a > .5 ? 1 : a * 2;
      }
      if (weg >= n) s.fertig = true;
    }
  }

  /* =================== Piktogramme =================== */
  function gitter(w, h) {
    const z = new Uint8Array(w * h);
    const g = {
      w, h, z,
      s(x, y) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) z[y * w + x] = 1; return g; },
      linie(x0, y0, x1, y1, d) {
        const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) || 1;
        for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; g.s(x, y); if (d > 1) g.s(x + 1, y); if (d > 2) g.s(x, y + 1); }
        return g;
      },
      rechteck(x, y, b, hh, voll) { for (let j = 0; j < hh; j++) for (let i = 0; i < b; i++) if (voll || i === 0 || j === 0 || i === b - 1 || j === hh - 1) g.s(x + i, y + j); return g; },
      kreis(mx, my, r, voll, dick) {
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const d = Math.hypot(x - mx, y - my);
          if (voll ? d <= r : Math.abs(d - r) <= (dick || 1) / 2) z[y * w + x] = 1;
        }
        return g;
      }
    };
    return g;
  }
  function spiegelY(g) { const n = gitter(g.w, g.h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.z[y * g.w + x]) n.z[(g.h - 1 - y) * g.w + x] = 1; return n; }
  function dreheRechts(g) { const n = gitter(g.h, g.w); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.z[y * g.w + x]) n.z[(g.w - 1 - x) * n.w + y] = 1; return n; }

  function pfeilRunter() { const g = gitter(13, 13); g.rechteck(5, 0, 3, 6, 1); for (let i = 0; i < 7; i++) g.rechteck(i, 6 + i, 13 - 2 * i, 1, 1); return g; }

  const PIKTOS = {
    pfeil: { bau: pfeilRunter, bob: [0, 1] },
    pfeilHoch: { bau: () => spiegelY(pfeilRunter()), bob: [0, -1] },
    pfeilRechts: { bau: () => dreheRechts(pfeilRunter()), bob: [1, 0] },
    schwerter: { bau() {
      // zwei gekreuzte Schwerter: Klinge, Parierstange, Griff, Knauf
      const g = gitter(21, 21);
      const schwert = sp => {
        const X = x => sp ? 20 - x : x, dx = 9, dy = 11, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
        g.linie(X(1), 0, X(10), 11, 2);
        g.linie(X(10 - uy * 6), 11 + ux * 6, X(10 + uy * 6), 11 - ux * 6, 2);           // Parierstange
        g.linie(X(10 + ux), 11 + uy, X(10 + ux * 5), 11 + uy * 5, 2);                    // Griff
        g.kreis(X(10 + ux * 6.8), 11 + uy * 6.8, 1.8, true);                              // Knauf
      };
      schwert(0); schwert(1);
      return g;
    }, wackel: true },
    unendlich: { bau() {
      const g = gitter(25, 15);
      for (let t = 0; t < TAU; t += .012) {
        const si = Math.sin(t), d = 1 + si * si;
        const x = 12 + 11.4 * Math.cos(t) / d, y = 7 + 21 * si * Math.cos(t) / d;
        g.s(x, y);
      }
      return g;
    } },
    frage: { bau() {
      const g = gitter(11, 15), z = [
        "...#####...", ".#########.", "###.....###", "###.....###", "........###", ".......###.", "......###..", ".....###...",
        "....###....", "....###....", "...........", "...........", "....###....", "....###....", "....###...."];
      z.forEach((r, y) => { for (let x = 0; x < 11; x++) if (r[x] === "#") g.s(x, y); });
      return g;
    } },
    buch: { bau() {
      // geschlossenes Buch von vorn: Rücken, Titelzeilen, Lesezeichen
      const g = gitter(13, 16);
      g.rechteck(0, 0, 13, 14).linie(3, 1, 3, 12, 1).linie(5, 4, 10, 4, 1).linie(5, 6, 9, 6, 1);
      g.linie(1, 15, 12, 15, 1).linie(9, 14, 9, 15, 1).linie(10, 8, 10, 8, 1);
      g.rechteck(8, 9, 2, 3, 1);
      return g;
    } },
    kalender: { bau() {
      const g = gitter(15, 15);
      g.rechteck(0, 2, 15, 13).rechteck(0, 2, 15, 3, 1);
      g.rechteck(3, 0, 1, 4, 1).rechteck(11, 0, 1, 4, 1);
      [8, 11].forEach((y, j) => [2, 6, 10].forEach((x, i) => { if (j === 1 && i === 1) g.rechteck(x, y - 1, 3, 2, 1); else g.linie(x, y, x + 1, y, 1); }));
      return g;
    } },
    fisch: { bau() {
      const g = gitter(19, 13);
      g.kreis(7, 6, 5.2, false, 1.1).kreis(5, 5, .6, true);
      g.linie(12, 6, 17, 2, 1).linie(12, 6, 17, 10, 1).linie(17, 2, 17, 10, 1);
      return g;
    } },
    ziel: { bau() {
      const g = gitter(19, 19);
      g.kreis(8, 10, 7.5, false, 1.1).kreis(8, 10, 3.9, false, 1.1).kreis(8, 10, .9, true);
      g.linie(9, 9, 17, 1, 1).linie(14, 1, 17, 1, 1).linie(17, 1, 17, 4, 1);
      return g;
    } },
    note: { bau() {
      const g = gitter(15, 15);
      g.rechteck(4, 2, 1, 10, 1).rechteck(12, 2, 1, 10, 1).linie(4, 2, 12, 2, 1).linie(4, 3, 12, 3, 1).linie(4, 4, 12, 4, 1);
      g.kreis(2.5, 12, 2.4, true).kreis(10.5, 12, 2.4, true);
      return g;
    }, huepf: true },
    palette: { bau() {
      // Pinsel mit einem Klecks Farbe
      const g = gitter(19, 19);
      g.linie(17, 1, 8, 10, 2);                 // Stiel
      g.linie(10, 11, 7, 8, 1).linie(9, 12, 6, 9, 1).linie(8, 13, 5, 10, 1); // Zwinge
      g.kreis(4.2, 14.2, 3.4, true);             // Borsten
      g.s(1, 17).s(2, 17).s(1, 18);
      g.kreis(15, 14.5, 1.7, true).kreis(11.5, 17, 1.2, true);
      return g;
    } },
    welle: { bau() {
      const g = gitter(23, 11);
      for (let x = 0; x < 23; x++) {
        const y = 3 + 2.4 * Math.sin(x * TAU / 11.5);
        g.s(x, y - 1).s(x, y).s(x, y + 1);
        const y2 = 8 + 2.4 * Math.sin(x * TAU / 11.5 + 1.6);
        g.s(x, y2);
      }
      return g;
    }, welle: true },
    hacke: { bau() {
      const g = gitter(19, 19);
      g.linie(9, 3, 9, 18, 2);
      for (let t = 0; t <= 1; t += .02) {
        const x = (1 - t) * (1 - t) * 1 + 2 * t * (1 - t) * 9 + t * t * 17, y = (1 - t) * (1 - t) * 9 + 2 * t * (1 - t) * (-2) + t * t * 9;
        g.s(x, y).s(x, y + 1);
      }
      g.linie(1, 10, 1, 12, 1).linie(17, 10, 17, 12, 1);
      return g;
    }, wackel: true }
  };
  const PIKTO_CACHE = {};
  function pikto(name) {
    if (PIKTO_CACHE[name]) return PIKTO_CACHE[name];
    const def = PIKTOS[name];
    if (!def) return null;
    const g = def.bau(), zellen = [];
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.z[y * g.w + x]) zellen.push({ x: x - g.w / 2 + .5, y: y - g.h / 2 + .5, gx: x, gy: y });
    return (PIKTO_CACHE[name] = { name, def, w: g.w, h: g.h, zellen });
  }

  /* =================== Startseite: der lebende Schwarm =================== */
  const S = {
    aktiv: false, boids: [], form: null, wunsch: null, hover: null, fokus: null, demo: null, demoAb: 0, nachDemo: 0,
    intro: 0, schock: [], dirty: true, anker: null, sp: null, spWelt: "", spEinheit: 0, letzteWelt: ""
  };
  const ZEIGER = { x: -999, y: -999, an: false, maus: false };

  function startSichtbar() { const e = $("start"); return !!e && !e.classList.contains("versteckt"); }

  function ankerRechnen() {
    const lk = $("logoKrill"), r = lk ? lk.getBoundingClientRect() : null;
    const hdy = handy();
    let cy = r && r.height ? r.top + r.height / 2 : 190;
    cy = klemme(cy, 70, H - 110);
    const cxm = W / 2, seite = (W - 620) / 2 - 8;
    const a = { cx: cxm, cy, rx: hdy ? W * .42 : Math.min(W * .4, 500), ry: hdy ? 80 : 105, pic: null };
    a.frei = seite >= 150;
    if (seite >= 150) a.pic = { x: seite / 2 + 4, y: cy + 8, groesse: Math.min(seite - 16, 240) };
    else a.pic = { x: cxm, y: cy, groesse: Math.min(W * .36, 130) };
    S.anker = a; S.dirty = false;
  }

  function boidsBauen() {
    const n = handy() ? 92 : 120, b = [];
    for (let i = 0; i < n; i++) {
      b.push({ x: 0, y: 0, vx: 0, vy: 0, c: (zufall() * 5) | 0, ph: zufall() * 1.7, a: zufall() * 4, sp: .86 + zufall() * .3, blick: 1, akt: false, del: 0,
        has: false, zx: 0, zy: 0, ring: zufall() * TAU, panik: 0, wirbel: zufall() < .5 ? 1 : -1, hell: 0 });
    }
    S.boids = b;
  }
  function einstrom() {
    if (!S.boids.length) boidsBauen();
    const jetzt = performance.now();
    S.boids.forEach(b => {
      const r = randpunkt(); b.x = r.x; b.y = r.y;
      const a = S.anker || { cx: W / 2, cy: 190 };
      b.vx = (a.cx - b.x) * .3; b.vy = (a.cy - b.y) * .3;
      b.akt = false; b.del = jetzt + zufall() * 1100; b.has = false;
    });
    S.intro = jetzt + 3200;
    S.form = null;
  }

  function startSprites() {
    const w = weltId();
    const einheit = Math.max(1, Math.round(1.8 * dpr));
    if (S.sp && S.spWelt === w && S.spEinheit === einheit) return S.sp;
    S.spWelt = w; S.spEinheit = einheit;
    return (S.sp = sprites(einheit, FARBEN[w] || FARBEN.meer));
  }

  // Die Form (Piktogramm) einrichten: Zellen → Bildschirmpunkte, Krill zuordnen (nächster freier Punkt)
  function formWechsel(name) {
    const jetzt = performance.now();
    S.boids.forEach(b => { if (b.has) { b.vx += (zufall() - .5) * 160; b.vy += (zufall() - .5) * 160; } b.has = false; });
    S.form = null;
    if (!name) return;
    const pk = pikto(name), a = S.anker;
    if (!pk || !a) return;
    const gr = a.pic.groesse, zelle = gr / Math.max(pk.w, pk.h);
    let zellen = pk.zellen.slice();
    const N = S.boids.length;
    if (zellen.length > N * .94) { // zu viele Punkte: gleichmäßig ausdünnen
      const ziel = Math.floor(N * .94), keep = [];
      let acc = 0;
      zellen.forEach(c => { acc += ziel / zellen.length; if (acc >= 1) { acc -= 1; keep.push(c); } });
      zellen = keep;
    }
    const frei = S.boids.slice(), pts = zellen.map(c => ({ c, x: a.pic.x + c.x * zelle, y: a.pic.y + c.y * zelle }));
    // Zuordnung: Punkte der Reihe nach (von links nach rechts gemischt) bekommen den nächsten freien Krill
    pts.sort((p, q) => (p.x + zufall() * 30) - (q.x + zufall() * 30));
    pts.forEach(pt => {
      let bi = -1, bd = 1e12;
      for (let i = 0; i < frei.length; i++) { const d = (frei[i].x - pt.x) * (frei[i].x - pt.x) + (frei[i].y - pt.y) * (frei[i].y - pt.y); if (d < bd) { bd = d; bi = i; } }
      const b = frei.splice(bi, 1)[0];
      b.has = true; b.cell = pt.c; b.zx = pt.c.x * zelle; b.zy = pt.c.y * zelle; b.hell = 0;
    });
    S.form = { name, pk, zelle, x: a.pic.x, y: a.pic.y, def: pk.def, t0: jetzt, gr };
  }

  function bildStart(dt, now) {
    if (S.dirty || !S.anker) ankerRechnen();
    const a = S.anker, t = now / 1000, sp = startSprites(), B = S.boids, n = B.length;

    // gewünschtes Piktogramm
    let w = S.hover || S.fokus || S.demo;
    if (w !== (S.form ? S.form.name : null)) formWechsel(w);
    // Anker-Änderung (z. B. Scrollen) bei stehender Form nachziehen
    const form = S.form;
    if (form && (Math.abs(form.x - a.pic.x) > .5 || Math.abs(form.y - a.pic.y) > .5)) { form.x = a.pic.x; form.y = a.pic.y; }

    const maxV = (handy() ? 118 : 150), intro = now < S.intro;
    const mx = ZEIGER.x, my = ZEIGER.y, fluchtR = handy() ? 70 : 95, flucht = ZEIGER.an;

    // Nachbarschaft (Zusammenhalt, Abstand, gleiche Richtung)
    const R = 62, R2 = R * R, SEP = 17, SEP2 = SEP * SEP;
    for (let i = 0; i < n; i++) { const b = B[i]; b.ax = 0; b.ay = 0; b.nx = 0; b.ny = 0; b.nvx = 0; b.nvy = 0; b.nn = 0; }
    for (let i = 0; i < n; i++) {
      const b = B[i];
      if (!b.akt) continue;
      for (let j = i + 1; j < n; j++) {
        const c = B[j];
        if (!c.akt) continue;
        const dx = c.x - b.x, dy = c.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 > R2 || d2 < 1e-6) continue;
        if (d2 < SEP2) { // Abstand halten
          const d = Math.sqrt(d2), f = (1 - d / SEP) * 260;
          b.ax -= dx / d * f; b.ay -= dy / d * f; c.ax += dx / d * f; c.ay += dy / d * f;
        }
        b.nx += c.x; b.ny += c.y; b.nvx += c.vx; b.nvy += c.vy; b.nn++;
        c.nx += b.x; c.ny += b.y; c.nvx += b.vx; c.nvy += b.vy; c.nn++;
      }
    }

    // Weg des Schwarms: eine Schleife um die Logo-Figur
    const pcx = form ? a.pic.x : a.cx, pcy = form ? a.pic.y : a.cy;
    const th0 = t * .5;
    for (let i = 0; i < n; i++) {
      const b = B[i];
      if (!b.akt) { if (now >= b.del) b.akt = true; else continue; }
      let ziX, ziY, zug = 1;
      if (b.has) {
        // Platz im Piktogramm
        let ox = b.zx, oy = b.zy;
        const sk = 1 + .03 * Math.sin(t * 2.4), df = form.def;
        ox *= sk; oy *= sk;
        if (df.bob) { const bo = Math.sin(t * 5.2) * form.zelle * .55; ox += df.bob[0] * bo; oy += df.bob[1] * bo; }
        if (df.welle) oy += Math.sin(b.cell.gx * .55 - t * 3.6) * form.zelle * .45;
        if (df.huepf) oy += Math.abs(Math.sin(t * 4.2 + b.cell.gx * .35)) * -form.zelle * .5;
        if (df.wackel) { const wa = Math.sin(t * 3.2) * .05; const cs = Math.cos(wa), sn = Math.sin(wa); const rx = ox * cs - oy * sn, ry = ox * sn + oy * cs; ox = rx; oy = ry; }
        ziX = form.x + ox + Math.sin(t * 9 + b.a * 5) * 1.1; ziY = form.y + oy + Math.cos(t * 8 + b.a * 4) * 1.1;
        // schnelle, gedämpfte Feder zum Platz
        const k = 1 - Math.exp(-9 * dt), dx = ziX - b.x, dy = ziY - b.y, d = Math.hypot(dx, dy) || 1e-6;
        const spd = Math.min(maxV * 3.4, d * 7.5) * (now < b.panik ? .25 : 1);
        b.vx += (dx / d * spd - b.vx) * k + b.ax * dt; b.vy += (dy / d * spd - b.vy) * k + b.ay * dt * .3;
        b.hell = d < 6 ? (handy() ? 2 : 1) : 0;
      } else {
        b.hell = 0;
        // eigener Punkt auf der Schleife; frei Schwimmende kreisen um die Form, wenn eine da ist
        const th = th0 - b.ph * 1.9;
        if (form) {
          const r = form.gr * .72 + 24 + (b.a % 1) * 26, ang = b.ring + t * (.7 * b.wirbel);
          ziX = pcx + Math.cos(ang) * r; ziY = pcy + Math.sin(ang) * r * .85;
        } else {
          ziX = a.cx + a.rx * (Math.cos(th) * .78 + .22 * Math.cos(th * 2.7 + 1.1)) + Math.sin(t * .13 + b.a) * 22;
          ziY = a.cy + a.ry * (Math.sin(th * 1.3) * .75 + .3 * Math.sin(th * 3.1)) + Math.cos(t * .17 + b.a) * 14;
        }
        const dx = ziX - b.x, dy = ziY - b.y, d = Math.hypot(dx, dy) || 1e-6;
        const spd = Math.min(maxV * (intro ? 2.6 : 1.3) * b.sp, d * 2.6) * (now < b.panik ? .2 : 1);
        const k = 1 - Math.exp(-(intro ? 3.4 : 2.4) * dt);
        let wvx = dx / d * spd, wvy = dy / d * spd;
        if (b.nn) { // gleiche Richtung + Zusammenhalt
          wvx += ((b.nvx / b.nn) - b.vx) * .55 + ((b.nx / b.nn) - b.x) * .28;
          wvy += ((b.nvy / b.nn) - b.vy) * .55 + ((b.ny / b.nn) - b.y) * .28;
        }
        // leichtes Rauschen quer zur Flugrichtung
        const sv = Math.hypot(b.vx, b.vy) || 1, ws = Math.sin(t * 2.1 + b.a * 9) * 18;
        wvx += -b.vy / sv * ws; wvy += b.vx / sv * ws;
        b.vx += (wvx - b.vx) * k + b.ax * dt; b.vy += (wvy - b.vy) * k + b.ay * dt;
        const v = Math.hypot(b.vx, b.vy), lim = maxV * (intro ? 2.8 : 1.45) * b.sp;
        if (v > lim && now >= b.panik) { b.vx *= lim / v; b.vy *= lim / v; }
      }
      // Zeiger scheucht auf
      if (flucht) {
        const dx = b.x - mx, dy = b.y - my, d2 = dx * dx + dy * dy;
        if (d2 < fluchtR * fluchtR && d2 > 1) {
          const d = Math.sqrt(d2), f = (1 - d / fluchtR) * (b.has ? 700 : 1500);
          b.vx += dx / d * f * dt; b.vy += dy / d * f * dt;
        }
      }
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (Math.abs(b.vx) > 10) b.blick = b.vx > 0 ? 1 : 0;
    }

    // Schockwellen
    for (let i = S.schock.length - 1; i >= 0; i--) {
      const sw = S.schock[i], q = (now - sw.t) / 1000;
      if (q > .75) { S.schock.splice(i, 1); continue; }
      const r = q * 1150, br = 70;
      for (let j = 0; j < n; j++) {
        const b = B[j];
        if (!b.akt) continue;
        const dx = b.x - sw.x, dy = b.y - sw.y, d = Math.hypot(dx, dy) || 1;
        if (Math.abs(d - r) < br && !(sw.hit && sw.hit[j])) {
          (sw.hit || (sw.hit = {}))[j] = 1;
          const f = (1 - d / (W * .8)) > 0 ? 330 + 680 * Math.max(0, 1 - d / (W * .7)) : 330;
          b.vx += dx / d * f; b.vy += dy / d * f; b.panik = now + 850 + zufall() * 400;
        }
      }
    }

    /* ---- zeichnen ---- */
    // Wo neben der Spalte kein Platz ist (Handy), formt der Schwarm das Piktogramm über der Logo-Figur; die blendet dafür ab
    const oben = !!form && !a.frei;
    if (oben !== S.oben) { S.oben = oben; document.body.classList.toggle("schwarm-ersetzt-logo", oben); }
    for (let i = 0; i < n; i++) {
      const b = B[i];
      if (!b.akt) continue;
      const v = Math.hypot(b.vx, b.vy), rate = 4.5 + v / 32;
      stempel(sp, b.hell === 2 ? sp.length - 1 : b.c, b.hell ? 1 : 0, ((t * rate + b.a) | 0) & 1, b.blick, b.x, b.y, 1);
    }
    // Schockwelle sichtbar machen: zwei Ringe aus Pixeln
    if (S.schock.length) {
      const e = Math.max(3, Math.round(dpr * 4)), pal = FARBEN[weltId()] || FARBEN.meer;
      S.schock.forEach(sw => {
        const q = (now - sw.t) / 1000;
        [[1150, "#ffffff", 1], [930, pal[3], .8]].forEach(([vr, farbe, st]) => {
          const r = q * vr, al = Math.max(0, 1 - q / .75) * st;
          if (r < 4) return;
          cx.fillStyle = farbe; cx.globalAlpha = al;
          const m = Math.max(24, Math.round(r / 5));
          for (let j = 0; j < m; j++) { const ag = j / m * TAU; cx.fillRect(Math.round((sw.x + Math.cos(ag) * r) * dpr), Math.round((sw.y + Math.sin(ag) * r) * dpr), e, e); }
        });
        cx.globalAlpha = 1;
      });
    }

    // Selbsttätige Vorführung (Handy / ohne Zeiger): alle ~7 s kurz ein Piktogramm
    if (!S.hover && !S.fokus) {
      if (S.demo) { if (now > S.demoAb) { S.demo = null; S.nachDemo = now + 7000 + zufall() * 800; } }
      else if (!ZEIGER.maus && now > S.nachDemo) {
        const m = weltId() === "mine", art = (function () { try { return K.ui.skin().art; } catch (e) { return "tiefe"; } })();
        const haupt = art === "hoehe" ? "pfeilHoch" : art === "weite" ? "pfeilRechts" : "pfeil";
        const wahl = zufall() < .55 ? haupt : ["schwerter", "unendlich", "frage", "buch", "kalender", "ziel", m ? "hacke" : "welle"][(zufall() * 8) | 0];
        S.demo = wahl; S.demoAb = now + 2300;
      }
    }
  }

  /* ---------- Zeiger, Fokus, Schockwelle ---------- */
  const KNOEPFE = "#btnTag,#btnDuell,#btnEndlos,#btnFischzug,#btnRegeln,#btnLogbuch,#btnArchiv,#btnThemen,#btnTon,#btnSkin,.welt-tab";
  function piktoFuer(el) {
    if (!el || !el.closest) return null;
    const k = el.closest(KNOEPFE);
    if (!k) return null;
    if (k.matches(".welt-tab")) return k.dataset.welt === "mine" ? "hacke" : "welle";
    switch (k.id) {
      case "btnTag": { let art = "tiefe"; try { art = K.ui.skin().art; } catch (e) { /* Vorgabe */ } return art === "hoehe" ? "pfeilHoch" : art === "weite" ? "pfeilRechts" : "pfeil"; }
      case "btnDuell": return "schwerter";
      case "btnEndlos": return "unendlich";
      case "btnFischzug": return weltId() === "mine" ? "hacke" : "fisch";
      case "btnRegeln": return "frage";
      case "btnLogbuch": return "buch";
      case "btnArchiv": return "kalender";
      case "btnThemen": return "ziel";
      case "btnTon": return "note";
      case "btnSkin": return "palette";
    }
    return null;
  }

  let hoverZeit = 0;
  function zeigerEreignisse() {
    document.addEventListener("pointermove", e => {
      ZEIGER.x = e.clientX; ZEIGER.y = e.clientY; ZEIGER.an = true;
      if (e.pointerType === "mouse" || e.pointerType === "pen") ZEIGER.maus = true;
    }, { passive: true });
    document.addEventListener("pointerdown", e => {
      ZEIGER.x = e.clientX; ZEIGER.y = e.clientY; ZEIGER.an = true;
      if (e.pointerType === "touch") { ZEIGER.maus = false; }
      if (!S.aktiv || ruhig() || schrift) return;
      if (e.target && e.target.closest && e.target.closest("button, a, input, label, select, textarea, dialog, summary, .karte, [role=tab]")) return;
      S.schock.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      ansteuern();
    }, { passive: true, capture: true });
    const aus = e => { if (e.pointerType === "touch") setTimeout(() => { ZEIGER.an = false; }, 350); };
    document.addEventListener("pointerup", aus, { passive: true });
    document.addEventListener("pointercancel", aus, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { ZEIGER.an = false; });
    document.addEventListener("pointerover", e => {
      if (e.pointerType === "touch") return;
      const p = piktoFuer(e.target);
      clearTimeout(hoverZeit);
      if (p) S.hover = p; else hoverZeit = setTimeout(() => { S.hover = null; }, 140);
    }, { passive: true });
    document.addEventListener("pointerout", e => {
      if (e.pointerType === "touch") return;
      clearTimeout(hoverZeit);
      hoverZeit = setTimeout(() => { S.hover = null; }, 140);
    }, { passive: true });
    document.addEventListener("focusin", e => {
      let sichtbar = false;
      try { sichtbar = e.target.matches(":focus-visible"); } catch (x) { /* alt */ }
      S.fokus = sichtbar ? piktoFuer(e.target) : null;
    });
    document.addEventListener("focusout", () => { S.fokus = null; });
  }

  /* =================== Steuerung: Schleife an/aus =================== */
  let raf = 0, letzt = 0;
  const stat = { bilder: 0, ms: 0 };

  function ansteuern() {
    const start = S.aktiv && !ruhig();
    const loop = schrift ? (!schrift.statisch && schrift.phase !== "laden") : (start && !document.hidden);
    const zeigen = !!schrift || start;
    if (zeigen) leinwand();
    if (cv) {
      cv.classList.toggle("an", zeigen);
      cv.classList.toggle("vorn", !!schrift);
      if (!zeigen) cx.clearRect(0, 0, cv.width, cv.height);
    }
    if (loop && !raf) { letzt = performance.now(); raf = requestAnimationFrame(bild); }
    else if (!loop && raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  function bild(now) {
    raf = requestAnimationFrame(bild);
    const t0 = performance.now();
    let dt = (now - letzt) / 1000; letzt = now;
    if (!(dt > 0)) dt = .016;
    dt = Math.min(dt, .05);
    cx.clearRect(0, 0, cv.width, cv.height);
    try {
      if (schrift) bildSchrift(dt, performance.now());
      else if (S.aktiv) bildStart(dt, performance.now());
    } catch (e) {
      if (schrift) beende(schrift, true); else { S.aktiv = false; ansteuern(); }
      if (window.console) console.error("Schwarm:", e);
    }
    stat.bilder++; stat.ms += performance.now() - t0;
  }

  function startPruefen() {
    const an = startSichtbar();
    if (an === S.aktiv) { ansteuern(); return; }
    S.aktiv = an;
    if (an) {
      leinwand(); S.dirty = true; ankerRechnen();
      if (!ruhig()) einstrom();
      S.nachDemo = performance.now() + 3600;
    } else { S.hover = S.fokus = S.demo = null; S.form = null; S.schock.length = 0; S.oben = false; document.body.classList.remove("schwarm-ersetzt-logo"); }
    ansteuern();
  }

  /* =================== Anbindung =================== */
  K.schwarm = {
    schreibe, stopp,
    aktiv: () => !!schrift,
    _phase: () => schrift && schrift.phase,
    _stat: stat, _pikto: name => { const p = pikto(name); return p ? p.zellen.length : 0; },
    _zeige: name => { S.demo = name; S.demoAb = performance.now() + 1e9; },
    _alleNamen: () => Object.keys(PIKTOS)
  };

  function start() {
    zeigerEreignisse();
    const st = $("start");
    if (st && window.MutationObserver) new MutationObserver(startPruefen).observe(st, { attributes: true, attributeFilter: ["class"] });
    K.an("start", () => { startPruefen(); S.dirty = true; });
    K.an("welt", () => { S.sp = null; });
    K.an("skin", () => { S.sp = null; });
    addEventListener("resize", () => { groesse(); S.dirty = true; S.sp = null; });
    addEventListener("scroll", () => { S.dirty = true; }, { passive: true });
    document.addEventListener("visibilitychange", ansteuern);
    if (document.fonts && document.fonts.load) schriftLaden(); // früh vorwärmen, damit schreibe() nicht warten muss
    startPruefen();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})(window.K);
