/* =========================================================================
   KRILLIARDE / KRILLMIRADE – Skins
   Rein optisch: eigene Hintergrund-Szene, eigene Stufennamen, dumme Sprüche.
   Punkte und Ranglisten bleiben für alle gleich – egal wer welchen Skin spielt.

   Neue Skins: Eintrag in K.SKINS anlegen. "szene" liefert einen Renderer mit
   setze(m, verlauf), schuss(stufe), zeichne(ctx, dt, W, H) – siehe unten.
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";
  const G = K.G, X = G._x;
  const { zeichneMuster, hash2, rauschen, SPRITES, T } = X;
  const rd = Math.round;
  const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const FONT = '"Pixelify Sans Variable", "Pixelify Sans", system-ui, sans-serif';
  const wahl = a => a[Math.floor(Math.random() * a.length)];
  const pktM = s => K.meter(K.STUFEN[s].pts);
  const farbe = (welt, s) => K.welt(welt).stufen[s].farbe;
  function rect(cx, x, y, w, h, f) { cx.fillStyle = f; cx.fillRect(rd(x), rd(y), Math.max(1, rd(w)), Math.max(1, rd(h))); }

  /* ---------------- Helfer ---------------- */
  function partikelSystem() {
    const liste = [];
    return {
      add(p) {
        if (G.ruhig || liste.length > 450) return;
        liste.push(Object.assign({ vx: 0, vy: 0, g: 0, alter: 0, leben: .6, s: 3, farbe: "#fff", art: "q", rot: 0 }, p));
      },
      zeichne(cx, dt, ox, oy) {
        for (let i = liste.length - 1; i >= 0; i--) {
          const p = liste[i]; p.alter += dt;
          if (p.alter >= p.leben) { liste.splice(i, 1); continue; }
          p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 9;
          const a = 1 - p.alter / p.leben, x = p.x + ox, y = p.y + oy;
          cx.globalAlpha = Math.max(0, Math.min(1, a * 1.3));
          if (p.art === "blase") {
            const r = rd(p.s);
            rect(cx, x - r, y - r, r * 2, 2, p.farbe); rect(cx, x - r, y + r - 2, r * 2, 2, p.farbe);
            rect(cx, x - r, y - r, 2, r * 2, p.farbe); rect(cx, x + r - 2, y - r, 2, r * 2, p.farbe);
          } else if (p.art === "rauch") {
            const s = p.s * (1 + (p.alter / p.leben) * 2.2);
            rect(cx, x - s / 2, y - s / 2, s, s, p.farbe);
          } else if (p.art === "funke") {
            rect(cx, x - p.s, y, p.s * 3, p.s, p.farbe); rect(cx, x, y - p.s, p.s, p.s * 3, p.farbe);
          } else if (p.art === "block") {
            cx.save(); cx.translate(rd(x), rd(y)); cx.rotate(p.rot * .4);
            cx.drawImage(p.bild, -p.s / 2, -p.s / 2, p.s, p.s); cx.restore();
          } else rect(cx, x - p.s / 2, y - p.s / 2, p.s, p.s, p.farbe);
        }
        cx.globalAlpha = 1;
      },
      leeren() { liste.length = 0; }
    };
  }

  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function farbeBei(stops, alt) {
    let i = 1;
    while (i < stops.length && alt > stops[i][0]) i++;
    if (i >= stops.length) return stops[stops.length - 1][1];
    if (alt <= stops[0][0]) return stops[0][1];
    const [a0, c0] = stops[i - 1], [a1, c1] = stops[i], t = (alt - a0) / (a1 - a0), A = hex(c0), B = hex(c1);
    return `rgb(${A.map((v, k) => rd(v + (B[k] - v) * t)).join(",")})`;
  }
  function himmel(cx, W, H, altOben, altUnten, stops) {
    const g = cx.createLinearGradient(0, 0, 0, H);
    for (let i = 0; i <= 5; i++) g.addColorStop(i / 5, farbeBei(stops, altOben + (altUnten - altOben) * i / 5));
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  }
  // Hügel-/Felsen-Silhouette mit Treppenstufen (Pixel-Look)
  function silhouette(cx, W, basisY, off, f, hoehe, freq, saat, schritt) {
    cx.fillStyle = f;
    const x0 = -(((off % schritt) + schritt) % schritt);
    for (let x = x0; x < W + schritt; x += schritt) {
      const wx = x + off;
      let h = rauschen(wx * freq, saat) * hoehe + rauschen(wx * freq * 3.1, saat + 7) * hoehe * .3;
      h = Math.floor(h / schritt) * schritt;
      cx.fillRect(rd(x), rd(basisY - h), schritt, rd(h) + 2);
    }
  }
  function pixelKreis(cx, mx, my, r, zelle, f, f2) {
    for (let y = -r; y <= r; y += zelle) for (let x = -r; x <= r; x += zelle) {
      if (x * x + y * y > r * r) continue;
      cx.fillStyle = f2 && hash2(rd(x / zelle) + 99, rd(y / zelle)) < .14 ? f2 : f;
      cx.fillRect(rd(mx + x), rd(my + y), zelle, zelle);
    }
  }
  function schilder(cx, W, by, kam, px, einheit, holz, u) {
    const abst = 500, n0 = Math.max(1, Math.floor(kam / (abst * px))), n1 = Math.ceil((kam + W) / (abst * px));
    cx.font = `600 ${u <= 3 ? 12 : 13}px ${FONT}`; cx.textAlign = "center"; cx.textBaseline = "middle";
    for (let n = n0; n <= n1; n++) {
      const x = rd(n * abst * px - kam), txt = (n * abst).toLocaleString("de-DE") + " " + einheit;
      const w = rd(cx.measureText(txt).width + 12);
      rect(cx, x - 2, by - 26, 4, 26, holz[1]);
      rect(cx, x - w / 2, by - 42, w, 17, holz[0]); rect(cx, x - w / 2, by - 27, w, 2, holz[1]);
      cx.fillStyle = holz[2]; cx.fillText(txt, x, by - 33);
    }
  }

  /* ---------------- Block-Texturen für den Noob-Turm ---------------- */
  const TX = {};
  function blockTextur(art, saat) {
    const c = document.createElement("canvas"); c.width = c.height = 16;
    const x = c.getContext("2d"), r = K._intern.rng(saat);
    const pix = (i, j, f) => { x.fillStyle = f; x.fillRect(i, j, 1, 1); };
    const fuell = fs => { for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) pix(i, j, fs[Math.floor(r() * fs.length)]); };
    const rahmen = (dunkel, hell) => {
      for (let i = 0; i < 16; i++) { pix(i, 15, dunkel); pix(15, i, dunkel); pix(i, 0, hell); pix(0, i, hell); }
    };
    switch (art) {
      case "bruch":
        fuell(["#7d7d7d", "#8c8c8c", "#6e6e6e", "#949494"]);
        for (let k = 0; k < 9; k++) {
          const a = Math.floor(r() * 13), b = Math.floor(r() * 13), w = 2 + Math.floor(r() * 3);
          for (let i = 0; i < w; i++) { pix(a + i, b, "#555"); pix(a + i, b + 3, "#a6a6a6"); }
          pix(a, b + 1, "#555"); pix(a, b + 2, "#555");
        }
        break;
      case "goldblock":
        fuell(["#ffd23f", "#f7c933", "#ffe066", "#ffda4f"]);
        for (let k = 0; k < 8; k++) pix(2 + Math.floor(r() * 12), 2 + Math.floor(r() * 12), "#fff3a0");
        rahmen("#b88a12", "#fff6c2");
        break;
      case "diablock":
        fuell(["#5ee6e0", "#52d8d2", "#8ff5ef", "#6ff0ea"]);
        for (let k = 0; k < 8; k++) pix(2 + Math.floor(r() * 12), 2 + Math.floor(r() * 12), "#ffffff");
        rahmen("#1f8f8a", "#d8fffd");
        break;
      case "buecher": {
        fuell(["#b8945f", "#a8844f"]);
        const farben = ["#a8322d", "#3557a8", "#3a8f4a", "#c9932d", "#6b3a8f", "#2d8f8a"];
        [[3, 7], [9, 13]].forEach(([y0, y1]) => {
          for (let i = 1; i < 15; i += 2) {
            const f = farben[Math.floor(r() * farben.length)], top = y0 + Math.floor(r() * 2);
            for (let j = top; j < y1; j++) { pix(i, j, f); pix(i + 1, j, f); }
            pix(i, top, "#e8d6a8");
          }
        });
        for (let i = 0; i < 16; i++) { pix(i, 0, "#7a5a35"); pix(i, 15, "#7a5a35"); pix(i, 8, "#7a5a35"); }
        break;
      }
      case "krillblock":
        fuell(["#6dff9e", "#5cf08d", "#a8ffc8", "#7affa8"]);
        for (let j = 4; j < 12; j++) for (let i = 4; i < 12; i++) if (Math.abs(i - 7.5) + Math.abs(j - 7.5) < 4) pix(i, j, "#1f9e57");
        pix(6, 6, "#eafff1"); pix(7, 6, "#eafff1");
        rahmen("#12753e", "#eafff1");
        break;
    }
    return c;
  }
  function tex(art) {
    if (T[art]) return T[art];
    if (!TX[art]) TX[art] = blockTextur(art, 4242 + art.length * 31);
    return TX[art];
  }

  /* =====================================================================
     Szene "Weite": Schütze links, Geschoss fliegt nach rechts, Figur folgt
     ===================================================================== */
  const PX = .5; // Bildschirm-Pixel pro Meter bzw. Block
  function weiteSzene(th) {
    const z = { pos: 0, ziel: 0, kam: null, flug: null, fahrt: null, wartend: null, marker: [], zeit: 0, rueck: 0, nix: 0, knie: 0, fx: {} };
    const pt = partikelSystem();
    const bodenY = H => rd(H - Math.max(66, H * .14));
    const einheit = () => (u => u)(K.welt(th.welt).einheit === "m" ? "m" : "Bl.");
    function sofort(m, verlauf) {
      z.pos = z.ziel = m; z.flug = null; z.fahrt = null; z.marker = []; z.kam = null; z.knie = 0; pt.leeren();
      let acc = 0;
      (verlauf || []).forEach(s => { if (s === "nix" || !K.STUFEN[s]) return; acc += pktM(s); z.marker.push({ x: acc * PX, stufe: s, delta: pktM(s), alter: 99 }); });
    }
    function landen() {
      const f = z.flug; z.flug = null;
      z.marker.push({ x: f.x1, stufe: f.stufe, delta: f.delta, alter: 0 });
      if (z.marker.length > 14) z.marker.shift();
      th.einschlag(f.stufe, f.x1 - (z.kam || 0), f.y1, pt, f.x1, z);
      z.fahrt = { von: f.von, bis: z.ziel, t: 0, dauer: G.ruhig ? 0 : .55 + Math.min(1.5, f.delta / 1200) };
    }
    function feuer(stufe, m, H, u) {
      if (z.flug) landen();
      if (z.fahrt) { z.pos = z.fahrt.bis; z.fahrt = null; }
      const von = z.ziel, by = bodenY(H), mz = th.muendung(u), delta = m - von;
      z.ziel = m; z.knie = 0;
      z.flug = { stufe, t: 0, dauer: G.ruhig ? 0 : .8 + Math.sqrt(delta / 1000) * 1.15, von, delta,
        x0: von * PX + mz.x, y0: by + mz.y, x1: m * PX, y1: by - 2, hoch: Math.min(H * .4, 46 + delta * PX * .55) };
      z.rueck = 1;
      th.abschuss(stufe);
    }
    return {
      partikel: !!th.partikel,
      aktiviert() { z.kam = null; },
      setze(m, verlauf) {
        if (z.wartend && m > z.ziel) { const s = z.wartend; z.wartend = null; z.feuerBitte = [s, m]; return; }
        z.wartend = null;
        if (m !== z.ziel) sofort(m, verlauf);
      },
      schuss(stufe) {
        if (stufe === "nix") { z.nix = 1; z.fehl = true; return; }
        z.wartend = stufe;
      },
      zeichne(cx, dt, W, H) {
        z.zeit += dt;
        const u = W < 600 ? 3 : 4, by = bodenY(H);
        if (z.feuerBitte) { const [s, m] = z.feuerBitte; z.feuerBitte = null; feuer(s, m, H, u); }
        if (z.fehl) { z.fehl = false; th.fehlschuss(pt, z.pos * PX, by, u, z); }
        // Geschoss
        let proj = null;
        if (z.flug) {
          const f = z.flug; f.t += dt;
          const p = f.dauer && dt ? Math.min(1, f.t / f.dauer) : 1;
          const x = f.x0 + (f.x1 - f.x0) * p, y = f.y0 + (f.y1 - f.y0) * p - f.hoch * 4 * p * (1 - p);
          const dy = (f.y1 - f.y0) - f.hoch * 4 * (1 - 2 * p);
          proj = { x, y, w: Math.atan2(dy, f.x1 - f.x0), stufe: f.stufe };
          if (p < 1) th.spur(f.stufe, x, y, pt); else { landen(); proj = null; }
        }
        // Figur folgt
        let laeuft = false;
        if (z.fahrt) {
          const fa = z.fahrt; fa.t += dt;
          const p = fa.dauer && dt ? Math.min(1, fa.t / fa.dauer) : 1;
          z.pos = fa.von + (fa.bis - fa.von) * inOut(p);
          laeuft = p < 1;
          if (p >= 1) z.fahrt = null;
        }
        const ax = z.pos * PX;
        // Kamera
        let kz = ax - W * (W < 700 ? .2 : .26);
        if (proj) kz = Math.max(kz, proj.x - W * .64);
        z.kam = z.kam === null || !dt ? kz : z.kam + (kz - z.kam) * (1 - Math.exp(-dt * 4.2));
        const kam = z.kam;
        th.hintergrund(cx, W, H, by, kam, z.zeit, u);
        schilder(cx, W, by, kam, PX, einheit(), th.holz, u);
        // Einschlag-Marker mit aufsteigender Zahl
        cx.textAlign = "center"; cx.textBaseline = "middle";
        z.marker.forEach(mk => {
          mk.alter += dt;
          const mx = mk.x - kam;
          if (mx < -60 || mx > W + 60) return;
          th.marker(cx, mx, by, mk, u);
          if (mk.alter < 1.8 && !G.ruhig) { // ohne Animationen bliebe die Zahl stehen; die Meter zeigt schon die Kopfzeile
            cx.globalAlpha = Math.max(0, 1 - mk.alter / 1.8);
            cx.font = `700 ${u <= 3 ? 16 : 19}px ${FONT}`;
            cx.fillStyle = "#020c18"; cx.fillText("+" + mk.delta.toLocaleString("de-DE"), mx + 2, by - 52 - mk.alter * 26 + 2);
            cx.fillStyle = farbe(th.welt, mk.stufe); cx.fillText("+" + mk.delta.toLocaleString("de-DE"), mx, by - 52 - mk.alter * 26);
            cx.globalAlpha = 1;
          }
        });
        z.rueck = Math.max(0, z.rueck - dt * 4);
        z.nix = Math.max(0, z.nix - dt * 1.2);
        z.knie = Math.max(0, z.knie - dt * .3);
        th.figur(cx, ax - kam, by, { laeuft, rueck: z.rueck, nix: z.nix, knie: z.knie, zeit: z.zeit, u, pt, wx: ax });
        if (proj) th.projektil(cx, proj.x - kam, proj.y, proj.w, proj.stufe, u, z.zeit);
        pt.zeichne(cx, dt, -kam, 0);
        if (th.vordergrund) th.vordergrund(cx, W, H, by, kam, dt, z);
      }
    };
  }

  /* ---------------- Krill-Panzer (Meeresgrund) ---------------- */
  const PANZER = {
    welt: "meer", partikel: true, holz: ["#8a5a35", "#5e3b20", "#fff3c4"],
    muendung: u => ({ x: 3 * u + Math.cos(-.45) * 10 * u, y: -10.5 * u + Math.sin(-.45) * 10 * u }),
    hintergrund(cx, W, H, by, kam, zeit, u) {
      const g = cx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#1173a8"); g.addColorStop(.55, "#0a4a78"); g.addColorStop(1, "#062a48");
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      cx.fillStyle = "rgba(190,235,255,.06)";
      for (let i = 0; i < 6; i++) {
        const span = W + 420, x = ((i * 260 - kam * .08) % span + span) % span - 210;
        cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x + 70, 0); cx.lineTo(x + 260, by); cx.lineTo(x + 150, by); cx.closePath(); cx.fill();
      }
      silhouette(cx, W, by - 6, kam * .15, "#0c3d62", H * .24, .0035, 3, 8);
      silhouette(cx, W, by - 2, kam * .35, "#0a3356", H * .12, .008, 11, 6);
      // Seetang
      const off = kam * .7, abst = 44;
      for (let i = Math.floor(off / abst) - 2; i * abst - off < W + abst; i++) {
        if (hash2(i, 41) > .42) continue;
        const x0 = i * abst - off + hash2(i, 42) * 30, h = 40 + hash2(i, 43) * 130, seg = 8;
        for (let j = 0; j * seg < h; j++) {
          const sway = Math.sin(zeit * 1.3 + i + j * .35) * j * .9;
          rect(cx, x0 + sway, by - (j + 1) * seg, 5, seg + 1, j % 2 ? "#2f8f4e" : "#3aa35a");
          if (j % 3 === 1) rect(cx, x0 + sway + 5, by - (j + 1) * seg + 2, 4, 3, "#4fbf6a");
        }
      }
      // Sand
      rect(cx, 0, by, W, H - by, "#c9a86a");
      rect(cx, 0, by, W, 3, "#e3c98e");
      const t = 8;
      for (let c = Math.floor(kam / t); c * t - kam < W; c++) for (let r = 0; by + 5 + r * t < H; r++) {
        const h = hash2(c, r + 500);
        if (h < .16) rect(cx, c * t - kam, by + 5 + r * t, 3, 3, h < .07 ? "#a8874f" : "#dcc08a");
      }
      for (let c = Math.floor(kam / 60) - 1; c * 60 - kam < W + 60; c++) {
        const h = hash2(c, 77); if (h > .22) continue;
        const x = c * 60 - kam + hash2(c, 78) * 40;
        if (h < .09) { rect(cx, x, by - 3, 9, 3, "#ff8c69"); rect(cx, x + 3, by - 7, 3, 7, "#ff8c69"); rect(cx, x + 4, by - 2, 1, 1, "#ffd1c2"); }
        else { rect(cx, x, by - 4, 8, 4, "#f3e1d3"); rect(cx, x + 1, by - 5, 6, 1, "#f3e1d3"); rect(cx, x + 2, by - 3, 1, 3, "#c9b4a3"); rect(cx, x + 5, by - 3, 1, 3, "#c9b4a3"); }
      }
    },
    figur(cx, x, by, z) {
      const u = z.u, X0 = x - z.rueck * 2 * u + (z.nix ? Math.sin(z.zeit * 60) * z.nix * 3 : 0);
      rect(cx, X0 - 10 * u, by - 4 * u, 20 * u, 4 * u, "#2b1a0e");
      rect(cx, X0 - 9 * u, by - 5 * u, 18 * u, u, "#3d2a1a");
      const phase = z.laeuft ? Math.floor(z.zeit * 14) % 3 : 0;
      for (let i = 0; i < 6; i++) rect(cx, X0 - 9.5 * u + i * 3 * u + phase * u, by - 3 * u, 2 * u, 2 * u, "#7a5a3a");
      rect(cx, X0 - 9 * u, by - 9 * u, 18 * u, 4 * u, "#f08c2e");
      rect(cx, X0 - 9 * u, by - 9 * u, 18 * u, u, "#ffb35c");
      rect(cx, X0 - 9 * u, by - 6 * u, 18 * u, u, "#b85a14");
      rect(cx, X0 + 9 * u, by - 8 * u, u, 3 * u, "#b85a14");
      rect(cx, X0 - 4 * u, by - 12 * u, 8 * u, 3 * u, "#e8590c");
      rect(cx, X0 - 4 * u, by - 12 * u, 8 * u, u, "#ff9a5a");
      cx.save(); cx.translate(rd(X0 + 3 * u), rd(by - 10.5 * u)); cx.rotate(-.45);
      const len = (10 - z.rueck * 2.5) * u;
      rect(cx, 0, -u, len, 2 * u, "#b85a14"); rect(cx, len - u, -1.5 * u, 2 * u, 3 * u, "#7a3a0c");
      cx.restore();
      const ks = Math.max(1, u - 1);
      zeichneMuster(cx, SPRITES.krill.px, X0 - 6 * u, by - 12 * u - 10 * ks + (z.laeuft ? Math.round(Math.sin(z.zeit * 20)) : 0), ks, SPRITES.krill.pal, false);
      rect(cx, X0 - 8 * u, by - 19 * u, u * .7, 7 * u, "#2b1a0e");
      rect(cx, X0 - 8 * u + u * .7, by - 19 * u, 4 * u, 2.5 * u, "#ffd166");
      if (z.laeuft && Math.random() < .5) z.pt.add({ x: z.wx - 10 * u, y: by - 2, vx: -30 - Math.random() * 30, vy: -15 - Math.random() * 20, g: 20, leben: .7, s: 4, farbe: "rgba(227,201,142,.7)", art: "rauch" });
    },
    projektil(cx, x, y, w, stufe, u, zeit) {
      cx.save(); cx.translate(rd(x), rd(y));
      if (stufe === "plankton") {
        cx.rotate(zeit * 10); rect(cx, -1.5 * u, -1.5 * u, 3 * u, 3 * u, "#9aa4ad"); rect(cx, -1.5 * u, -1.5 * u, u, u, "#e6edf2");
        cx.restore(); return;
      }
      if (stufe === "schwarm") {
        const wob = 1 + Math.sin(zeit * 18) * .14; cx.scale(wob, 2 - wob);
        rect(cx, -2.5 * u, -2.5 * u, 5 * u, 5 * u, "#4aa3ff"); rect(cx, -1.5 * u, -1.5 * u, 1.5 * u, 1.5 * u, "#d8f0ff"); rect(cx, -.5 * u, -3.5 * u, u, u, "#2b6cb0");
        cx.restore(); return;
      }
      cx.rotate(w);
      const gr = stufe === "krill" ? 1.6 : stufe === "tief" ? 1.25 : 1, L = 9 * u * gr, D = 2.6 * u * gr;
      const f = { besser: "#f6d743", rar: "#a9b3bc", tief: "#a86bff", krill: "#ffd166" }[stufe] || "#ccc";
      const fl = (2 + Math.random() * 2.5) * u * gr;
      rect(cx, -L / 2 - fl, -D / 3, fl, D * 2 / 3, stufe === "krill" ? `hsl(${(zeit * 500) % 360},100%,62%)` : "#ff9a2e");
      rect(cx, -L / 2 - fl * .5, -D / 5, fl * .5, D * 2 / 5, "#fff3c4");
      rect(cx, -L / 2, -D / 2, L, D, f);
      rect(cx, -L / 2, -D / 2, L, D * .3, "rgba(255,255,255,.4)");
      rect(cx, L / 2, -D / 3, D * .6, D * 2 / 3, "#e8590c");
      rect(cx, -L / 2, -D, 2 * u, D * 2, "#7a3a0c");
      if (stufe === "besser") { rect(cx, -u, -D / 2, 2.2 * u, 1.3 * u, "#111"); rect(cx, 1.7 * u, -D / 2, 2.2 * u, 1.3 * u, "#111"); rect(cx, 1.2 * u, -D / 2 + .3 * u, .5 * u, .4 * u, "#111"); }
      if (stufe === "rar") for (let i = 0; i < 3; i++) rect(cx, -L / 2 - 1.2 * u, -D / 2 + (zeit * 30 + i) % 3 * u, u, u * .8, "#555");
      if (stufe === "krill") zeichneMuster(cx, SPRITES.krill.px, -L / 4, -D / 2 + 2, 1, SPRITES.krill.pal, false);
      cx.restore();
    },
    spur(stufe, x, y, pt) {
      if (Math.random() < .55) pt.add({ x: x + (Math.random() - .5) * 6, y: y + (Math.random() - .5) * 6, vy: -24, leben: .9, s: 2 + Math.random() * 4, farbe: "rgba(210,245,255,.85)", art: "blase" });
      if (stufe === "rar" || stufe === "tief" || stufe === "krill")
        pt.add({ x, y, vx: (Math.random() - .5) * 24, vy: (Math.random() - .5) * 24, leben: .45, s: 4,
          farbe: stufe === "krill" ? `hsl(${(performance.now() / 3) % 360},100%,65%)` : stufe === "tief" ? "#c08cff" : "#ffb347" });
    },
    einschlag(stufe, sx, sy) {
      const n = { plankton: 10, besser: 16, schwarm: 22, rar: 34, tief: 50, krill: 90 }[stufe] || 12;
      G.explosion(sx, sy, { n, farben: ["#e3c98e", "#c9a86a", "#a8874f"], art: "brocken", kraft: .55 + n / 120 });
      G.explosion(sx, sy - 4, { n: rd(n * .6), farben: ["rgba(210,245,255,.9)"], art: "blasen" });
      if (stufe === "schwarm") G.explosion(sx, sy - 6, { n: 26, farben: ["#bfe6ff", "#4aa3ff", "#ffffff"], art: "konfetti", kraft: .7 });
      if (stufe === "tief" || stufe === "krill") G.explosion(sx, sy - 10, { n: stufe === "krill" ? 70 : 26, farben: ["#ffd166", "#ffffff", "#ff7bd5", "#5ee6e0"], art: "funken", kraft: 1.3 });
      G.wackeln({ plankton: 2, besser: 3, schwarm: 4, rar: 6, tief: 10, krill: 18 }[stufe] || 3);
      if (stufe === "krill") G.blitz("rgba(255,209,102,.5)");
      G.ton(stufe === "plankton" ? "plopp" : "einschlag", "meer");
    },
    abschuss(stufe) { G.ton(stufe === "plankton" ? "plopp" : "abschuss", "meer"); },
    fehlschuss(pt, wx, by, u) {
      const mx = wx + 3 * u + 9 * u, my = by - 15 * u;
      for (let i = 0; i < 14; i++) pt.add({ x: mx, y: my, vx: 5 + Math.random() * 40, vy: -20 - Math.random() * 40, g: -8, leben: 1.3, s: 5, farbe: "rgba(30,30,30,.55)", art: "rauch" });
      pt.add({ x: mx, y: my, vx: 25, vy: -50, g: 480, leben: .9, s: 3 * u, farbe: "#9aa4ad" });
      G.ton("rohr", "meer"); G.wackeln(6);
    },
    marker(cx, x, by, mk, u) {
      rect(cx, x - 7, by, 14, 3, "rgba(60,40,20,.35)");
      rect(cx, x - 1, by - 22, 2, 22, "#5e3b20");
      rect(cx, x + 1, by - 22, 10, 7, farbe("meer", mk.stufe));
      rect(cx, x + 1, by - 22, 10, 2, "rgba(255,255,255,.35)");
    }
  };

  /* ---------------- Skelett-Schütze (Oberwelt) ---------------- */
  const SKELETT = {
    welt: "mine", partikel: false, holz: ["#b8945f", "#6b4a2a", "#2b1a0e"],
    muendung: u => ({ x: 6 * u, y: -13 * u }),
    hintergrund(cx, W, H, by, kam, zeit, u) {
      const g = cx.createLinearGradient(0, 0, 0, by);
      g.addColorStop(0, "#4f9ff0"); g.addColorStop(1, "#b2dcff");
      cx.fillStyle = g; cx.fillRect(0, 0, W, by);
      rect(cx, W * .8, H * .08, 44, 44, "#fff6b8"); rect(cx, W * .8 + 7, H * .08 + 7, 30, 30, "#fffbe0");
      const span = W + 420;
      [[0, .13, 6], [300, .25, 4], [640, .09, 5], [930, .31, 3]].forEach(([o, yf, n]) => {
        const x = ((o - kam * .1 - zeit * 6) % span + span) % span - 210, y = rd(H * yf);
        rect(cx, x, y, n * 22, 14, "rgba(255,255,255,.95)"); rect(cx, x + 18, y - 10, (n - 2) * 22, 12, "rgba(255,255,255,.95)");
      });
      const bs = u * 8;
      silhouette(cx, W, by, kam * .2, "#93b9d8", H * .34, .003, 5, bs / 2);
      silhouette(cx, W, by, kam * .45, "#5f9a55", H * .15, .006, 9, bs / 2);
      // Bäume
      for (let c = Math.floor(kam / bs) - 3; c * bs - kam < W + 3 * bs; c++) {
        if (hash2(c, 61) > .08 || c < 6) continue;
        const x = c * bs - kam, stamm = 3 + Math.floor(hash2(c, 62) * 2);
        for (let j = 0; j < stamm; j++) { rect(cx, x, by - (j + 1) * bs, bs, bs, "#6b4a2a"); rect(cx, x + bs * .3, by - (j + 1) * bs, bs * .15, bs, "#4e3520"); }
        for (let j = 0; j < 2; j++) for (let i = -2; i <= 2; i++) {
          const lx = x + i * bs, ly = by - (stamm + j) * bs;
          rect(cx, lx, ly, bs, bs, hash2(c * 7 + i, j) < .5 ? "#3f8f2f" : "#4fa83a");
          rect(cx, lx + bs * .2, ly + bs * .2, bs * .25, bs * .25, "#5fbf3a");
        }
        for (let i = -1; i <= 1; i++) rect(cx, x + i * bs, by - (stamm + 2) * bs, bs, bs, "#4fa83a");
      }
      for (let c = Math.floor(kam / bs); c * bs - kam < W; c++) {
        const x = rd(c * bs - kam);
        cx.drawImage(T.gras, x, by, bs, bs);
        for (let r = 1; by + r * bs < H; r++) cx.drawImage(r > 2 && hash2(c, r) < .55 ? T.stein : T.erde, x, by + r * bs, bs, bs);
        const h = hash2(c, 3);
        if (h < .1) { rect(cx, x + bs * .45, by - bs * .45, 2, bs * .45, "#3f8f2f"); rect(cx, x + bs * .36, by - bs * .55, bs * .26, bs * .2, h < .05 ? "#e53b3b" : "#ffd23f"); }
        else if (h < .32) { rect(cx, x + bs * .2, by - bs * .25, 2, bs * .25, "#4fa83a"); rect(cx, x + bs * .5, by - bs * .35, 2, bs * .35, "#5fbf3a"); rect(cx, x + bs * .7, by - bs * .2, 2, bs * .2, "#4fa83a"); }
      }
    },
    figur(cx, x, by, z) {
      const u = z.u, X0 = rd(x + (z.nix ? Math.sin(z.zeit * 50) * z.nix * 3 : 0));
      const H1 = "#ececec", H2 = "#b0b0b0", D = "#333";
      const s = z.laeuft ? Math.sin(z.zeit * 14) : 0;
      rect(cx, X0 - 2 * u + s * u, by - 7 * u, u, 7 * u, H2);
      rect(cx, X0 + 1 * u - s * u, by - 7 * u, u, 7 * u, H1);
      rect(cx, X0 - 2 * u, by - 8 * u, 4 * u, u, H1);
      rect(cx, X0 - .5 * u, by - 13 * u, u, 5 * u, H1);
      for (let i = 0; i < 3; i++) rect(cx, X0 - 2 * u, by - 12.6 * u + i * 1.5 * u, 4 * u, .8 * u, i % 2 ? H2 : H1);
      rect(cx, X0 - 2.5 * u, by - 18 * u, 5 * u, 5 * u, H1);
      rect(cx, X0 - 2.5 * u, by - 14 * u, 5 * u, u, H2);
      rect(cx, X0 - 1.5 * u, by - 16.6 * u, u, u, D); rect(cx, X0 + .8 * u, by - 16.6 * u, u, u, D);
      rect(cx, X0 - u, by - 14.7 * u, 2.5 * u, .5 * u, D);
      const zug = z.rueck * 1.6 * u, bx = X0 + 5.5 * u;
      rect(cx, X0 + .5 * u, by - 12.4 * u, 4 * u - zug, .8 * u, H2);
      rect(cx, X0 + .5 * u, by - 11.2 * u, 5 * u, .8 * u, H1);
      rect(cx, bx, by - 16 * u, u, 2 * u, "#6b4a2a"); rect(cx, bx + u, by - 14 * u, u, 4 * u, "#8a5a35"); rect(cx, bx, by - 10 * u, u, 2 * u, "#6b4a2a");
      rect(cx, bx - zug, by - 15 * u, 1, 6 * u, "rgba(245,245,245,.85)");
      if (z.knie > 0) {
        cx.save(); cx.translate(rd(X0 + 1.5 * u), rd(by - 4 * u)); cx.rotate(-.55);
        rect(cx, 0, -.4 * u, 5 * u, .8 * u, "#8a5a35"); rect(cx, -1.4 * u, -.8 * u, 1.4 * u, 1.6 * u, "#f2f2f2");
        cx.restore();
      }
    },
    projektil(cx, x, y, w, stufe, u, zeit) {
      cx.save(); cx.translate(rd(x), rd(y));
      if (stufe === "plankton") { cx.rotate(zeit * 14); rect(cx, -3 * u, -.5 * u, 6 * u, u, "#8a5a35"); rect(cx, -3 * u, -.5 * u, u, u, "#5e3b20"); cx.restore(); return; }
      cx.rotate(w);
      if (stufe === "krill") {
        rect(cx, -6 * u, -.5 * u, 9 * u, u, "#2aa7a2");
        rect(cx, 3 * u, -2.5 * u, u, 5 * u, "#5ee6e0");
        rect(cx, 4 * u, -2.5 * u, 2 * u, u, "#b8fffb"); rect(cx, 4 * u, -.5 * u, 3 * u, u, "#b8fffb"); rect(cx, 4 * u, 1.5 * u, 2 * u, u, "#b8fffb");
        cx.restore(); return;
      }
      if (stufe === "tief") {
        rect(cx, -5 * u, -.4 * u, 4 * u, .8 * u, "#8a5a35");
        rect(cx, -1 * u, -1.2 * u, 4 * u, 2.4 * u, "#d81e1e"); rect(cx, -1 * u, -1.2 * u, 4 * u, .7 * u, "#ff6b6b");
        rect(cx, 3 * u, -.8 * u, u, 1.6 * u, "#ffd23f");
        cx.restore(); return;
      }
      if (stufe === "besser") { cx.shadowColor = "#fff27a"; cx.shadowBlur = 12; }
      rect(cx, -4 * u, -.35 * u, 7 * u, .7 * u, stufe === "besser" ? "#f6d743" : "#8a5a35");
      rect(cx, 3 * u, -.9 * u, 1.4 * u, 1.8 * u, "#c9c9c9");
      rect(cx, -4.6 * u, -1 * u, 1.6 * u, .7 * u, "#f2f2f2"); rect(cx, -4.6 * u, .3 * u, 1.6 * u, .7 * u, "#f2f2f2");
      cx.shadowBlur = 0;
      cx.restore();
    },
    spur(stufe, x, y, pt) {
      if (stufe === "besser" && Math.random() < .6) pt.add({ x, y, leben: .5, s: 3, farbe: "#fff27a" });
      if (stufe === "rar") for (let i = 0; i < 2; i++) pt.add({ x: x + (Math.random() - .5) * 8, y: y + (Math.random() - .5) * 8, vy: -40, leben: .5, s: 4, farbe: wahl(["#ff7b1c", "#ffb347", "#ffe08a"]) });
      if (stufe === "tief") pt.add({ x, y, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, leben: .5, s: 2, farbe: wahl(["#ffd23f", "#ffffff", "#ff6b6b"]), art: "funke" });
      if (stufe === "krill" && Math.random() < .7) pt.add({ x, y, leben: .4, s: 3, farbe: wahl(["#8ff5ef", "#ffffff"]) });
    },
    einschlag(stufe, sx, sy, pt, wx, z) {
      const n = { plankton: 8, besser: 14, schwarm: 18, rar: 26, tief: 34, krill: 60 }[stufe] || 10;
      G.explosion(sx, sy, { n, farben: ["#8a5a35", "#6b4226", "#6fd04a", "#96643c"], art: "brocken", kraft: .5 + n / 140 });
      if (stufe === "rar") G.explosion(sx, sy - 4, { n: 26, farben: ["#ff7b1c", "#ffb347", "#ffe08a"], art: "funken", kraft: .8 });
      if (stufe === "tief") { G.explosion(sx, sy - 70, { n: 80, farben: ["#ff3b3b", "#ffd23f", "#5ee6e0", "#ff7bd5", "#ffffff", "#6dff9e"], art: "funken", kraft: 1.4 }); G.ton("feuerwerk", "mine"); }
      if (stufe === "krill") {
        z.fx.blitz = { wx, t: 0 };
        G.blitz("rgba(220,240,255,.75)"); G.ton("donner", "mine");
        G.explosion(sx, sy, { n: 50, farben: ["#ffffff", "#8ff5ef", "#fff3a3"], art: "funken", kraft: 1.5 });
      } else if (stufe !== "tief") G.ton(stufe === "plankton" ? "plopp" : "einschlag", "mine");
      G.wackeln({ plankton: 2, besser: 3, schwarm: 4, rar: 6, tief: 9, krill: 18 }[stufe] || 3);
    },
    vordergrund(cx, W, H, by, kam, dt, z) {
      const b = z.fx.blitz; if (!b) return;
      b.t += dt; if (b.t > .5) { z.fx.blitz = null; return; }
      const x = b.wx - kam;
      cx.strokeStyle = `rgba(235,245,255,${1 - b.t / .5})`; cx.lineWidth = 5;
      cx.beginPath(); let py = 0; cx.moveTo(x + (Math.random() - .5) * 60, 0);
      while (py < by) { py = Math.min(by, py + 22 + Math.random() * 22); cx.lineTo(x + (Math.random() - .5) * 46 * (1 - py / by), py); }
      cx.stroke();
    },
    abschuss(stufe) { G.ton(stufe === "tief" ? "zisch" : stufe === "plankton" ? "plopp" : "bogen", "mine"); },
    fehlschuss(pt, wx, by, u, z) {
      z.knie = 1;
      pt.add({ x: wx + 6 * u, y: by - 12 * u, vx: 15, vy: -40, g: 600, leben: .8, s: 2 * u, farbe: "#8a5a35" });
      G.ton("rohr", "mine"); G.wackeln(5);
    },
    marker(cx, x, by, mk, u) {
      if (mk.stufe === "plankton") { rect(cx, x - 3 * u, by - u, 6 * u, u, "#8a5a35"); return; }
      if (mk.stufe === "tief") { rect(cx, x - 8, by - 2, 16, 3, "#2b2b2b"); rect(cx, x - 1, by - 9, 2, 8, "#8a5a35"); return; }
      cx.save(); cx.translate(rd(x), rd(by)); cx.rotate(mk.stufe === "krill" ? -1.85 : -2.45);
      if (mk.stufe === "krill") { rect(cx, 0, -.5 * u, 9 * u, u, "#2aa7a2"); rect(cx, -u, -2.5 * u, u, 5 * u, "#5ee6e0"); }
      else {
        rect(cx, 0, -.35 * u, 6 * u, .7 * u, mk.stufe === "besser" ? "#f6d743" : "#8a5a35");
        rect(cx, 5 * u, -1 * u, 1.6 * u, .7 * u, mk.stufe === "rar" ? "#ffb347" : "#f2f2f2"); rect(cx, 5 * u, .3 * u, 1.6 * u, .7 * u, mk.stufe === "rar" ? "#ff7b1c" : "#f2f2f2");
      }
      cx.restore();
    }
  };

  /* =====================================================================
     Szene "Krill-Rakete": aus dem Meer bis zum Mond
     ===================================================================== */
  function raketenSzene() {
    const PXH = .55;
    const z = { a: 0, ziel: 0, von: 0, bt: 0, bd: 0, stufe: null, wartend: null, zeit: 0, nix: 0 };
    const pt = partikelSystem();
    const STOPS = [[0, "#8fd3ff"], [900, "#5fb0f0"], [2200, "#3576c9"], [3400, "#1d2f78"], [4400, "#0b1033"], [5200, "#03040c"]];
    const sterne = Array.from({ length: 170 }, (_, i) => ({ x: hash2(i, 1), alt: 2900 + hash2(i, 2) * 5600, s: hash2(i, 3) < .2 ? 3 : 2, ph: hash2(i, 4) * 6 }));
    const dinge = [
      ...Array.from({ length: 8 }, (_, i) => ({ art: "voegel", alt: 140 + i * 95, x: hash2(i, 11), v: hash2(i, 12) < .5 ? 1 : -1 })),
      ...Array.from({ length: 24 }, (_, i) => ({ art: "wolke", alt: 480 + i * 95 + hash2(i, 21) * 60, x: hash2(i, 22), n: 3 + Math.floor(hash2(i, 23) * 4) })),
      { art: "flugzeug", alt: 1650, x: .15, v: 1 }, { art: "ballon", alt: 2250, x: .78 }, { art: "flugzeug", alt: 2850, x: .6, v: -1 },
      { art: "satellit", alt: 4250, x: .18 }, { art: "satellit", alt: 4800, x: .82 }, { art: "station", alt: 5250, x: .25 },
      { art: "ufo", alt: 5900, x: .75 }, { art: "planet", alt: 6450, x: .14 }, { art: "mond", alt: 7350, x: .64 }
    ];
    function ding(cx, d, W, y, zeit, u) {
      const lauf = (v, tempo, breite) => { const span = W + breite * 2; return ((d.x * span + zeit * tempo * v) % span + span) % span - breite; };
      switch (d.art) {
        case "wolke": {
          const x = lauf(1, 7, 160), a = Math.max(0, 1 - Math.max(0, d.alt - 2600) / 500);
          rect(cx, x, y, d.n * 24, 16, `rgba(255,255,255,${.9 * a})`); rect(cx, x + 14, y - 10, (d.n - 1) * 22, 12, `rgba(255,255,255,${.9 * a})`);
          break;
        }
        case "voegel": {
          const x = lauf(d.v, 30, 80), fl = Math.sin(zeit * 10 + d.alt) > 0 ? 2 : -2;
          for (let i = 0; i < 3; i++) { const bx = x + i * 16, by = y + (i % 2) * 7; rect(cx, bx, by + fl, 5, 2, "#1d2b3a"); rect(cx, bx + 5, by - fl + 2, 5, 2, "#1d2b3a"); }
          break;
        }
        case "flugzeug": {
          const x = lauf(d.v, 55, 120), r = d.v > 0;
          rect(cx, x, y, 40, 8, "#eef3f7"); rect(cx, r ? x + 36 : x - 4, y + 2, 8, 5, "#c9d3dc");
          rect(cx, r ? x + 2 : x + 30, y - 8, 8, 9, "#d63a3a"); rect(cx, x + 14, y + 4, 12, 10, "#c9d3dc");
          for (let i = 0; i < 4; i++) rect(cx, x + 8 + i * 7, y + 2, 3, 3, "#3576c9");
          break;
        }
        case "ballon": {
          const x = d.x * W + Math.sin(zeit * .6) * 10;
          pixelKreis(cx, x, y, 22, 4, "#ff7b5a");
          rect(cx, x - 6, y - 22, 12, 44, "#ffd166");
          rect(cx, x - 1, y + 20, 2, 12, "#6b4a2a"); rect(cx, x - 6, y + 30, 12, 9, "#8a5a35");
          break;
        }
        case "satellit": {
          const x = d.x * W + Math.sin(zeit * .4 + d.alt) * 16;
          rect(cx, x - 6, y - 6, 12, 12, "#c9d3dc"); rect(cx, x - 30, y - 4, 22, 8, "#2c4fa8"); rect(cx, x + 8, y - 4, 22, 8, "#2c4fa8");
          rect(cx, x - 1, y - 12, 2, 6, "#9aa4ad"); rect(cx, x - 3, y - 14, 6, 2, "#ff6b6b");
          break;
        }
        case "station": {
          const x = d.x * W + Math.sin(zeit * .3) * 10;
          rect(cx, x - 40, y - 3, 80, 6, "#9aa4ad");
          [-36, -20, 12, 28].forEach(o => rect(cx, x + o, y - 18, 10, 36, "#2c4fa8"));
          rect(cx, x - 10, y - 7, 20, 14, "#eef3f7"); rect(cx, x - 4, y - 3, 8, 6, "#5fb0f0");
          break;
        }
        case "ufo": {
          const x = d.x * W + Math.sin(zeit * 1.2) * 30, yy = y + Math.sin(zeit * 2) * 6;
          rect(cx, x - 10, yy - 12, 20, 10, "rgba(150,255,180,.8)");
          zeichneMuster(cx, SPRITES.krill.px, x - 9, yy - 11, 1, SPRITES.krill.pal, false);
          rect(cx, x - 26, yy - 2, 52, 8, "#9aa4ad"); rect(cx, x - 18, yy + 6, 36, 4, "#5a6570");
          for (let i = 0; i < 5; i++) rect(cx, x - 22 + i * 10, yy + 1, 4, 3, Math.sin(zeit * 8 + i) > 0 ? "#ffd166" : "#6dff9e");
          break;
        }
        case "planet": {
          const x = d.x * W;
          pixelKreis(cx, x, y, 26, 4, "#d9643a", "#a8442a");
          rect(cx, x - 44, y - 2, 88, 4, "rgba(255,220,170,.8)");
          break;
        }
        case "mond": {
          const x = d.x * W;
          pixelKreis(cx, x, y, 110, 6, "#d8dce2", "#a9b0ba");
          [[-30, -20, 14], [34, 18, 20], [-10, 44, 10], [40, -42, 9]].forEach(([dx, dy, r]) => pixelKreis(cx, x + dx, y + dy, r, 6, "#b9c0ca"));
          break;
        }
      }
    }
    function rakete(cx, x, y, u, boost, zeit, nix, stufe) {
      if (boost > .02) {
        const L = (3 + boost * 15 + Math.random() * 3) * u;
        rect(cx, x - 2 * u, y, 4 * u, L * .75, stufe === "krill" ? `hsl(${(zeit * 400) % 360},100%,60%)` : "#ff6a1c");
        rect(cx, x - 1.5 * u, y, 3 * u, L, "#ffb347");
        rect(cx, x - .8 * u, y, 1.6 * u, L * .55, "#fff3c4");
      } else if (!nix) rect(cx, x - u, y, 2 * u, (1 + Math.random()) * u, "#ffb347");
      rect(cx, x - 5 * u, y - 5 * u, 2 * u, 5 * u, "#d63a3a"); rect(cx, x + 3 * u, y - 5 * u, 2 * u, 5 * u, "#d63a3a");
      rect(cx, x - 3 * u, y - 16 * u, 6 * u, 15 * u, "#eef3f7");
      rect(cx, x + 1.5 * u, y - 16 * u, 1.5 * u, 15 * u, "#c9d3dc");
      rect(cx, x - 3 * u, y - 2 * u, 6 * u, u, "#9aa4ad");
      rect(cx, x - 3 * u, y - 7 * u, 6 * u, u, "#ffd166");
      rect(cx, x - 2 * u, y - 18 * u, 4 * u, 2 * u, "#d63a3a"); rect(cx, x - u, y - 20 * u, 2 * u, 2 * u, "#d63a3a"); rect(cx, x - .5 * u, y - 21 * u, u, u, "#ff6b6b");
      rect(cx, x - 2 * u, y - 13.5 * u, 4 * u, 4 * u, "#2b1a0e"); rect(cx, x - 1.5 * u, y - 13 * u, 3 * u, 3 * u, "#7cc7ff");
      rect(cx, x - 1.2 * u, y - 12 * u, 2.4 * u, 1.4 * u, "#f08c2e"); rect(cx, x + .3 * u, y - 12 * u, .6 * u, .6 * u, "#2b1a0e");
    }
    return {
      partikel: false,
      setze(m) {
        if (z.wartend && m > z.ziel) {
          z.stufe = z.wartend; z.wartend = null;
          if (z.bd) z.a = z.ziel;
          z.von = z.a; z.ziel = m; z.bt = 0; z.bd = G.ruhig ? 0 : 1 + Math.sqrt((m - z.von) / 1000) * 1.4;
          if (!z.bd) z.a = m;
          G.ton("zisch", "meer");
          if (z.stufe === "krill") { G.blitz("rgba(255,209,102,.5)"); G.wackeln(14); }
          return;
        }
        z.wartend = null;
        if (m !== z.ziel) { z.a = z.ziel = m; z.bd = 0; pt.leeren(); }
      },
      schuss(stufe) {
        if (stufe === "nix") { z.nix = 1; G.ton("rohr", "meer"); G.wackeln(5); z.qualm = 12; return; }
        z.wartend = stufe;
      },
      zeichne(cx, dt, W, H) {
        z.zeit += dt;
        const u = W < 600 ? 3 : 4;
        let boost = 0;
        if (z.bd) {
          z.bt += dt; const p = dt ? Math.min(1, z.bt / z.bd) : 1;
          z.a = z.von + (z.ziel - z.von) * inOut(p); boost = Math.sin(Math.PI * Math.min(1, p * 1.15));
          if (p >= 1) z.bd = 0;
        }
        z.nix = Math.max(0, z.nix - dt * .9);
        const xR = rd(W * (W < 700 ? .5 : .78)), yR0 = rd(H - Math.max(92, H * .16));
        const yR = yR0 - boost * 16 * u / 3 + (z.nix ? Math.sin(z.zeit * 40) * 2 + z.nix * 8 : 0);
        const sy = alt => yR0 - (alt - z.a) * PXH;
        himmel(cx, W, H, z.a + yR0 / PXH, z.a - (H - yR0) / PXH, STOPS);
        sterne.forEach(s => {
          const y = sy(s.alt); if (y < -4 || y > H) return;
          const a = Math.min(1, Math.max(0, (s.alt - z.a * .2 - 2600) / 1400)) * (.55 + .45 * Math.sin(z.zeit * 2 + s.ph));
          if (a > .02) rect(cx, s.x * W, y, s.s, s.s, `rgba(255,255,255,${a})`);
        });
        dinge.forEach(d => { const y = sy(d.alt); if (y > -130 && y < H + 130) ding(cx, d, W, y, z.zeit, u); });
        // Meer + Startrampe
        const py = sy(0), ys = py + 4 * u;
        if (ys < H + 10) {
          const g = cx.createLinearGradient(0, ys, 0, H + 40); g.addColorStop(0, "#1f86c8"); g.addColorStop(1, "#083a63");
          cx.fillStyle = g; cx.fillRect(0, rd(ys), W, H - ys + 40);
          cx.fillStyle = "#bfe6ff";
          for (let x = 0; x < W; x += 8) cx.fillRect(x, rd(ys + Math.sin(x * .05 + z.zeit * 2) * 2 - 2), 8, 3);
          rect(cx, xR - 10 * u, py, 20 * u, 2 * u, "#5a6570"); rect(cx, xR - 10 * u, py, 20 * u, .7 * u, "#8a96a2");
          rect(cx, xR - 8 * u, py + 2 * u, 2 * u, 3 * u, "#3d4650"); rect(cx, xR + 6 * u, py + 2 * u, 2 * u, 3 * u, "#3d4650");
          for (let i = 0; i < 3; i++) rect(cx, xR - 9 * u + i * 7 * u, py + .3 * u, 3 * u, .6 * u, i % 2 ? "#ffd166" : "#2b1a0e");
        }
        // Abgas in Weltkoordinaten (y nach unten = tiefer)
        const oy = yR0 + z.a * PXH, wy = yR - oy;
        if (boost > .05 && dt) for (let i = 0; i < 3; i++)
          pt.add({ x: xR + (Math.random() - .5) * 4 * u, y: wy + 4 * u, vx: (Math.random() - .5) * 60, vy: 60 + Math.random() * 80, leben: .5 + Math.random() * .6, s: 3 + Math.random() * 4,
            farbe: z.stufe === "krill" ? `hsl(${(z.zeit * 300 + i * 60) % 360},100%,65%)` : wahl(["#ffb347", "#ff7b1c", "rgba(230,230,230,.7)"]), art: i === 2 ? "rauch" : "q" });
        if (z.qualm > 0 && dt) { z.qualm--; pt.add({ x: xR, y: wy + 2 * u, vx: (Math.random() - .5) * 50, vy: -10 - Math.random() * 30, g: -10, leben: 1.2, s: 6, farbe: "rgba(40,40,40,.55)", art: "rauch" }); }
        pt.zeichne(cx, dt, 0, oy);
        rakete(cx, xR, yR, u, boost, z.zeit, z.nix, z.stufe);
      }
    };
  }

  /* =====================================================================
     Szene "Noob-Turm": Block für Block in den Himmel
     ===================================================================== */
  function turmSzene() {
    const PRO_BLOCK = 50;
    const TYP = { plankton: "erde", besser: "buecher", schwarm: "bruch", rar: "goldblock", tief: "diablock", krill: "krillblock" };
    const STOPS = [[0, "#7ec0ff"], [1400, "#5aa0ee"], [2600, "#f29a5c"], [3400, "#7a3f7a"], [4200, "#151a40"], [5600, "#04050c"]];
    const z = { bloecke: [], warte: [], takt: 0, zeit: 0, ziel: 0, wartend: null, sprung: 0, kam: null, nix: 0, gesetzt: 0 };
    const pt = partikelSystem();
    const anzahl = s => Math.max(1, rd(pktM(s) / PRO_BLOCK));
    const sterne = Array.from({ length: 140 }, (_, i) => ({ x: hash2(i, 31), alt: 3800 + hash2(i, 32) * 4400, s: hash2(i, 33) < .2 ? 3 : 2 }));
    const wolken = Array.from({ length: 10 }, (_, i) => ({ x: hash2(i, 51), alt: 1050 + hash2(i, 52) * 420, n: 4 + Math.floor(hash2(i, 53) * 5) }));
    const phantome = Array.from({ length: 6 }, (_, i) => ({ x: hash2(i, 71), alt: 4300 + i * 230, ph: hash2(i, 72) * 6 }));
    function sofort(m, verlauf) {
      z.bloecke = []; z.warte = []; z.kam = null; pt.leeren();
      (verlauf || []).forEach(s => { if (TYP[s]) for (let i = 0; i < anzahl(s); i++) z.bloecke.push(TYP[s]); });
      if (!verlauf || !verlauf.length) for (let i = 0; i < rd(m / PRO_BLOCK); i++) z.bloecke.push("erde");
      z.ziel = m;
    }
    return {
      partikel: false,
      aktiviert() { z.kam = null; },
      setze(m, verlauf) {
        if (z.wartend && m > z.ziel) {
          const s = z.wartend; z.wartend = null;
          for (let i = 0; i < anzahl(s); i++) z.warte.push(TYP[s]);
          z.ziel = m; z.takt = 0; z.gesetzt = 0;
          if (s === "krill") { G.blitz("rgba(109,255,158,.45)"); G.wackeln(10); }
          return;
        }
        z.wartend = null;
        if (m !== z.ziel) sofort(m, verlauf);
      },
      schuss(stufe) {
        if (stufe === "nix") { z.nix = 1.2; z.fall = { t: 0 }; G.ton("rohr", "mine"); return; }
        z.wartend = stufe;
      },
      zeichne(cx, dt, W, H) {
        z.zeit += dt;
        const bs = W < 600 ? 22 : 28, gy = rd(H - Math.max(62, H * .13)), tx = rd(W * (W < 700 ? .5 : .8) - bs / 2);
        // Blöcke nach und nach setzen
        if (z.warte.length) {
          if (!dt) while (z.warte.length) z.bloecke.push(z.warte.shift());
          z.takt -= dt;
          const takt = Math.min(.11, 1.3 / (z.warte.length + 6));
          while (z.takt <= 0 && z.warte.length) {
            z.takt += takt;
            const typ = z.warte.shift(); z.bloecke.push(typ); z.sprung = 1; z.gesetzt++;
            const wy = -(z.bloecke.length - .5) * bs;
            for (let i = 0; i < 5; i++) pt.add({ x: tx + bs / 2 + (Math.random() - .5) * bs, y: wy, vx: (Math.random() - .5) * 90, vy: -30 - Math.random() * 50, g: 300, leben: .5, s: 3, farbe: typ === "krillblock" ? "#6dff9e" : typ === "goldblock" ? "#ffd23f" : typ === "diablock" ? "#8ff5ef" : "#a8754a" });
            if (z.gesetzt % 2 === 1 || z.warte.length < 3) G.ton("plopp", "mine");
          }
        }
        z.sprung = Math.max(0, z.sprung - dt * 6);
        z.nix = Math.max(0, z.nix - dt);
        const h = z.bloecke.length * bs;
        const kz = Math.max(0, h - (gy - H * (W < 700 ? .74 : .58)));
        z.kam = z.kam === null || !dt ? kz : z.kam + (kz - z.kam) * (1 - Math.exp(-dt * 5));
        const oy = gy + z.kam, sy = alt => oy - alt / PRO_BLOCK * bs;
        himmel(cx, W, H, (oy / bs) * PRO_BLOCK, ((oy - H) / bs) * PRO_BLOCK, STOPS);
        sterne.forEach(s => { const y = sy(s.alt); if (y > -4 && y < H) rect(cx, s.x * W, y, s.s, s.s, `rgba(255,255,255,${Math.min(1, (s.alt - 3800) / 800)})`); });
        // Sonne, später eckiger Mond
        const sonne = sy(2300); if (sonne > -60 && sonne < H) { rect(cx, W * .14, sonne, 46, 46, "#ffe08a"); rect(cx, W * .14 + 8, sonne + 8, 30, 30, "#fff6c2"); }
        const mond = sy(6900); if (mond > -140 && mond < H + 40) { rect(cx, W * .62, mond, 110, 110, "#e8ecf2"); [[14, 20, 22], [60, 50, 30], [30, 74, 16]].forEach(([dx, dy, s]) => rect(cx, W * .62 + dx, mond + dy, s, s, "#c3c9d2")); }
        wolken.forEach(w => {
          const y = sy(w.alt); if (y < -30 || y > H + 30) return;
          const span = W + 400, x = ((w.x * span + z.zeit * 9) % span) - 200;
          rect(cx, x, y, w.n * bs, bs * .55, "rgba(255,255,255,.92)"); rect(cx, x + bs, y - bs * .45, (w.n - 2) * bs, bs * .5, "rgba(255,255,255,.92)");
        });
        phantome.forEach(p => {
          const y = sy(p.alt) + Math.sin(z.zeit * 1.5 + p.ph) * 18; if (y < -30 || y > H + 30) return;
          const x = ((p.x * (W + 200) + z.zeit * 40) % (W + 200)) - 100, fl = Math.sin(z.zeit * 6 + p.ph) * 5;
          rect(cx, x, y, 26, 8, "#3d4f7a"); rect(cx, x - 12, y - fl, 12, 4, "#56709e"); rect(cx, x + 26, y - fl, 12, 4, "#56709e"); rect(cx, x + 18, y + 2, 4, 3, "#9dff7a");
        });
        // Bauhöhenlimit
        const lim = sy(3200);
        if (lim > -20 && lim < H + 20) {
          for (let x = 0; x < W; x += 18) rect(cx, x, lim, 10, 3, "#ff4d4d");
          cx.font = `700 ${bs < 24 ? 13 : 15}px ${FONT}`; cx.textAlign = "left"; cx.textBaseline = "bottom";
          cx.fillStyle = "#ff4d4d"; cx.fillText("BAUHÖHENLIMIT", 10, lim - 4);
          cx.fillStyle = "rgba(255,255,255,.75)"; cx.fillText(z.ziel > 3200 ? "(ignoriert lol)" : "", 10, lim + 16);
        }
        // Boden: Gras, Erde, Dirt-Haus, Baum
        if (oy < H + bs) {
          for (let c = 0; c * bs < W + bs; c++) {
            const x = c * bs - ((W / 2) % bs);
            cx.drawImage(T.gras, rd(x), rd(oy), bs, bs);
            for (let r = 1; oy + r * bs < H; r++) cx.drawImage(r > 2 && hash2(c, r) < .5 ? T.stein : T.erde, rd(x), rd(oy + r * bs), bs, bs);
          }
          const hx = tx - 5 * bs;
          for (let i = 0; i < 3; i++) for (let j = 1; j <= 2; j++) cx.drawImage(T.erde, rd(hx + i * bs), rd(oy - j * bs), bs, bs);
          rect(cx, hx + bs * 1.25, oy - bs * 1.6, bs * .5, bs * 1.6, "#5e3b20");
          rect(cx, hx + bs * 1.62, oy - bs * .9, 2, 2, "#d0b080");
          const bx = tx + 3 * bs;
          for (let j = 1; j <= 4; j++) { rect(cx, bx, oy - j * bs, bs, bs, "#6b4a2a"); rect(cx, bx + bs * .3, oy - j * bs, bs * .15, bs, "#4e3520"); }
          for (let j = 4; j <= 5; j++) for (let i = -2; i <= 2; i++) rect(cx, bx + i * bs, oy - (j + 1) * bs, bs, bs, (i + j) % 2 ? "#3f8f2f" : "#4fa83a");
          for (let i = -1; i <= 1; i++) rect(cx, bx + i * bs, oy - 7 * bs, bs, bs, "#4fa83a");
        }
        // Turm
        const zeit = z.zeit;
        for (let i = 0; i < z.bloecke.length; i++) {
          const y = oy - (i + 1) * bs; if (y > H || y < -bs) continue;
          cx.drawImage(tex(z.bloecke[i]), tx, rd(y), bs, bs);
          if (z.bloecke[i] === "krillblock") { cx.fillStyle = `rgba(109,255,158,${.12 + .1 * Math.sin(zeit * 4 + i)})`; cx.fillRect(tx - 4, rd(y) - 4, bs + 8, bs + 8); }
        }
        // Baumeister obendrauf
        const ks = 2, kx = tx + bs / 2 - 9 * ks, ky = oy - h - 10 * ks - z.sprung * 10 + (z.nix ? Math.sin(zeit * 40) * 2 : 0);
        zeichneMuster(cx, SPRITES.krillMine.px, kx, ky, ks, SPRITES.krillMine.pal, z.nix > 0 && Math.sin(zeit * 20) > 0);
        if (z.fall) {
          if (!z.fall.gestartet) { z.fall.gestartet = true; pt.add({ x: tx + bs * 1.4, y: -h - bs, vx: 70, vy: -120, g: 900, leben: 2, s: bs, art: "block", bild: T.erde }); }
          z.fall = null;
        }
        pt.zeichne(cx, dt, 0, oy);
      }
    };
  }

  /* =====================================================================
     Die Skins
     ===================================================================== */
  K.SKINS = {
    meer: [
      { id: "taucher", name: "Tiefseetaucher", emoji: "🤿", art: "tiefe",
        beschreibung: "Der Klassiker: Je seltener die Antwort, desto tiefer tauchst du." },
      { id: "panzer", name: "Krill-Panzer", emoji: "🪖", art: "weite", szene: () => weiteSzene(PANZER),
        beschreibung: "Ein Panzer auf dem Meeresgrund. Je seltener die Antwort, desto weiter fliegt die Rakete – und der Panzer tuckert hinterher.",
        t: { hud: "►", luft: "Nachladen", ziel: "Feuer!", los: "Panzer starten!", weiter: "Weiterballern", endlos: "Endlos-Ballern",
             tag: "Tagesballern", getan: "geballert", tun: "ballern", tiefster: "ballert am weitesten", duTiefster: "Du ballerst am weitesten!", naechster: "Nächstes Tagesballern",
             regelnTitel: "So ballert man", regelnLos: "Alles klar, Feuer frei!", regelZeit: " zum Nachladen",
             imp: "baller", tut: "ballert", sup: "weitesten", komp: "weiter", adj: "weit", mass: "Weite", person: "Panzerfahrer", ersteRunde: "deine erste Ballerrunde",
             tiefer: "Noch weiter wär's gegangen mit", mehr: "weiter fliegt deine Rakete", maxi: "Weiter schießt keiner. Ziel vernichtet. 🦐", untertitel: "Das inoffizielle deutsche Unterwasser-Artillerie-Ratespiel.<br>Je seltener deine Antwort, desto weiter fliegt die Rakete." },
        stufen: {
          plankton: { name: "Knallerbse", text: "Plopp. Das hätte jeder abgefeuert." },
          besser: { name: "Klugscheiß-Rakete", text: "Trägt Brille, fliegt mittel. Die „ausgefallene“ Antwort, die alle kennen." },
          schwarm: { name: "Wasserbombe", text: "Solide Reichweite – aber die ballert jeder." },
          rar: { name: "Torpedo", text: "Zisch! Das feuert nicht jeder ab." },
          tief: { name: "Langstreckenrakete", text: "Landet irgendwo hinterm Horizont." },
          krill: { name: "Interkrillentalrakete", text: "Die seltenste Antwort. Die Rakete ist noch nicht gelandet." },
          nix: { name: "Rohrkrepierer", text: "Keine Antwort – die Rakete plumpst aus dem Rohr." }
        },
        witze: { plankton: ["Furzkanone", "Knallerbse (eher Erbse)"], schwarm: ["Arsch-Wasserbombe", "Pissbombe"], rar: ["Torpedo (Nemo duckt sich)"],
                 krill: ["Interkrillentalrakete (Weltfrieden gefährdet)"], nix: ["Rohrkrepierer (Fahrschule nochmal)", "Ladehemmung im Hirn"], besser: ["Klugscheiß-Rakete (keiner mag sie)"] },
        zonen: [
          { ab: 0, name: "Sandkasten", text: "Hier ballert noch jeder." },
          { ab: 200, name: "Seegraswiese", text: "Die Fische ducken sich schon." },
          { ab: 1000, name: "Korallenriff", text: "So weit fliegt nicht jede Rakete." },
          { ab: 4000, name: "Krillgrenze", text: "Dahinter wohnen nur noch Legenden." },
          { ab: 6000, name: "Ende der Weltkarte", text: "Weiter geht's nicht. Die Karte hört einfach auf." }
        ],
        sprueche: ["Der Panzer ist vegan. Er schießt nur mit Wasser. Meistens.", "Kein Fisch wurde verletzt. Ein paar haben sich erschrocken.", "Fahrschule: Klasse K wie Krill."] },
      { id: "rakete", name: "Krill-Rakete", emoji: "🚀", art: "hoehe", szene: raketenSzene,
        beschreibung: "Raus aus dem Meer, ab ins All. Jede seltene Antwort zündet den Antrieb – mit genug Krilliarden bis zum Mond.",
        t: { hud: "▲", luft: "Treibstoff", ziel: "Zünden!", los: "Countdown starten!", weiter: "Weiterfliegen", endlos: "Endlos-Flug",
             tag: "Tagesflug", getan: "geflogen", tun: "fliegen", tiefster: "fliegt am höchsten", duTiefster: "Du fliegst am höchsten!", naechster: "Nächster Tagesflug",
             regelnTitel: "So fliegt man", regelnLos: "Alles klar, Countdown!", regelZeit: " Treibstoff",
             imp: "flieg", tut: "fliegt", sup: "höchsten", komp: "höher", adj: "hoch", mass: "Höhe", person: "Pilot", ersteRunde: "deinen ersten Flug",
             tiefer: "Noch höher wär's gegangen mit", mehr: "höher fliegt deine Rakete", maxi: "Höher geht's nicht. Houston ist sprachlos. 🦐", untertitel: "Das inoffizielle deutsche Weltraum-Krill-Ratespiel.<br>Je seltener deine Antwort, desto höher fliegst du." },
        stufen: {
          plankton: { name: "Hüpfer", text: "Ein kleiner Hopser. Das hätte jeder gesagt." },
          besser: { name: "Besserwisser-Booster", text: "Klingt schlau, bringt wenig. Die „ausgefallene“ Antwort, die alle kennen." },
          schwarm: { name: "Silvesterrakete", text: "Ganz nett – aber das zündet jeder." },
          rar: { name: "Steigflug", text: "Ab durch die Wolken! Das sagt nicht jeder." },
          tief: { name: "Orbit-Schub", text: "Hallo Satelliten! Da kommt kaum einer drauf." },
          krill: { name: "Krill-Warp", text: "Die seltenste Antwort. Physik ist jetzt optional." },
          nix: { name: "Triebwerk aus", text: "Keine Antwort – die Rakete hustet nur." }
        },
        witze: { plankton: ["Pupsantrieb", "Hüpfer (Oma springt höher)"], nix: ["Houston, wir haben ein Problem", "Triebwerk aus (Tank war leer, Bruder)"],
                 krill: ["Krill-Warp (Physik weint)"], schwarm: ["Silvesterrakete (im Juli)"], tief: ["Orbit-Schub (Satelliten winken)"] },
        zonen: [
          { ab: 0, name: "Startrampe", text: "Noch nass vom Meer." },
          { ab: 200, name: "Möwenhöhe", text: "Die Möwen gucken neidisch." },
          { ab: 1000, name: "Über den Wolken", text: "Die Freiheit soll ja grenzenlos sein." },
          { ab: 4000, name: "Weltall", text: "Schwerelos. Wie deine Gegner." },
          { ab: 6000, name: "Mondlandung", text: "Ein kleiner Schritt für dich, ein großer für den Krill." }
        ],
        sprueche: ["Treibstoff: 100 % Krill-Öl. Bio, natürlich.", "Countdown: 3 … 2 … ach, egal.", "Raketenwissenschaft ist auch nur Raten mit Feuer."] }
    ],
    mine: [
      { id: "graben", name: "Bergbau", emoji: "⛏️", art: "tiefe",
        beschreibung: "Der Klassiker: Je seltener die Antwort, desto tiefer gräbst du." },
      { id: "skelett", name: "Skelett-Schütze", emoji: "🏹", art: "weite", szene: () => weiteSzene(SKELETT),
        beschreibung: "Ein Skelett mit Bogen. Je seltener die Antwort, desto besser der Pfeil: vom Stöckchen bis zum Dreizack mit Blitz.",
        t: { hud: "►", luft: "Bogen", ziel: "Schießen!", los: "Bogen spannen!", weiter: "Weiterschießen", endlos: "Endlos-Schießen",
             tag: "Tagesschießen", getan: "geschossen", tun: "schießen", tiefster: "schießt am weitesten", duTiefster: "Du schießt am weitesten!", naechster: "Nächstes Tagesschießen",
             regelnTitel: "So schießt man", regelnLos: "Alles klar, Bogen spannen!", regelZeit: ", bis der Bogen erschlafft",
             imp: "schieß", tut: "schießt", sup: "weitesten", komp: "weiter", adj: "weit", mass: "Weite", person: "Schütze", ersteRunde: "deine erste Schießrunde",
             tiefer: "Noch weiter wär's gegangen mit", mehr: "weiter fliegt dein Pfeil", maxi: "Weiter fliegt kein Pfeil. Steve hat Angst. 🦐", untertitel: "Das inoffizielle Skelett-Bogenschieß-Ratespiel.<br>Je seltener deine Antwort, desto weiter fliegt der Pfeil." },
        stufen: {
          plankton: { name: "Stöckchen", text: "Es wirft einen Stock. Das hätte jeder gesagt." },
          besser: { name: "Spektralpfeil", text: "Leuchtet angeberisch – die „ausgefallene“ Antwort, die alle kennen." },
          schwarm: { name: "Pfeil", text: "Ein ganz normaler Pfeil. Solide, aber den schießt jeder." },
          rar: { name: "Flammenpfeil", text: "Brennt! Das schießt nicht jeder." },
          tief: { name: "Feuerwerks-Armbrust", text: "BUMM! Da kommt kaum einer drauf." },
          krill: { name: "Dreizack mit Blitz", text: "Kanalisierung! Die seltenste Antwort im ganzen Block-Universum." },
          nix: { name: "Pfeil im Knie", text: "Keine Antwort – früher war es auch mal ein Abenteurer." }
        },
        witze: { plankton: ["Stöckchen (Wolf holt es)", "Stöckchen (peinlich)"], schwarm: ["Pfeil (gähn)", "Pfeil (Standard-Edition)"],
                 nix: ["Pfeil im Knie (wie jeder)", "Skelett hat Rücken"], krill: ["Dreizack mit Blitz (Gott-Modus)"], rar: ["Flammenpfeil (Waldbrand inklusive)"] },
        zonen: [
          { ab: 0, name: "Spawn", text: "Hier schießt noch jeder." },
          { ab: 200, name: "Nachbardorf", text: "Die Dorfbewohner sagen „Hrmm“." },
          { ab: 1000, name: "Hinter den Bergen", text: "Da fliegen nur gute Pfeile hin." },
          { ab: 4000, name: "Weltgrenze in Sicht", text: "Der Pfeil braucht schon ein Visum." },
          { ab: 6000, name: "Far Lands", text: "Hier wird die Welt komisch. Wie du." }
        ],
        sprueche: ["Skelette treffen nie. Dieses schon. Manchmal.", "Pfeile werden nicht eingesammelt. Das Skelett ist faul."] },
      { id: "turm", name: "Noob-Turm", emoji: "🪜", art: "hoehe", szene: turmSzene,
        beschreibung: "Block für Block in den Himmel, direkt neben dem Dirt-Haus. Seltene Antworten bringen bessere Blöcke.",
        t: { hud: "▲", luft: "Hunger", ziel: "Bauen!", los: "Losbauen!", weiter: "Weiterbauen", endlos: "Endlos-Turm",
             tag: "Tagesturm", getan: "gebaut", tun: "bauen", tiefster: "baut am höchsten", duTiefster: "Du baust am höchsten!", naechster: "Nächster Tagesturm",
             regelnTitel: "So baut man", regelnLos: "Alles klar, losbauen!", regelZeit: ", bis der Hunger zuschlägt",
             imp: "bau", tut: "baut", sup: "höchsten", komp: "höher", adj: "hoch", mass: "Höhe", person: "Baumeister", ersteRunde: "deinen ersten Turm",
             tiefer: "Noch höher wär's gegangen mit", mehr: "höher wird dein Turm", maxi: "Höher baut keiner. Bauhöhenlimit? Nie gehört. 🦐", untertitel: "Das inoffizielle Noob-Turm-Ratespiel.<br>Je seltener deine Antwort, desto höher dein Dreckturm." },
        stufen: {
          plankton: { name: "Dreckblock", text: "Erde. Das baut jeder." },
          besser: { name: "Bücherregal", text: "Streber-Block! Die „ausgefallene“ Antwort, die alle kennen." },
          schwarm: { name: "Bruchstein", text: "Solide, aber langweilig. Wie jedes Starter-Haus." },
          rar: { name: "Goldblock", text: "Glänzt! Das baut nicht jeder." },
          tief: { name: "Diamantblock", text: "Protzig! Da kommt kaum einer drauf." },
          krill: { name: "Krillmirade-Block", text: "Leuchtet grün. Die seltenste Antwort im ganzen Block-Universum." },
          nix: { name: "Danebengebaut", text: "Keine Antwort – der Block fällt runter. Peinlich." }
        },
        witze: { plankton: ["Dreckblock (Noob-Material)", "Erde (Mama ist stolz)"], besser: ["Bücherregal (Streber!)"], nix: ["Runtergefallen (alle haben's gesehen)", "Danebengebaut (Skill Issue)"],
                 rar: ["Goldblock (Piglins drehen durch)"], krill: ["Krillmirade-Block (Admin, bann den!)"] },
        zonen: [
          { ab: 0, name: "Dirt-Haus-Niveau", text: "Hier wohnt der Noob." },
          { ab: 200, name: "Baumkronen", text: "Ein Vogel guckt komisch." },
          { ab: 1000, name: "Wolkendecke", text: "Nicht runtergucken!" },
          { ab: 4000, name: "Bauhöhenlimit", text: "Eigentlich verboten. Egal." },
          { ab: 6000, name: "Weltall (gibt's gar nicht)", text: "Du hast das Spiel kaputt gemacht. Glückwunsch." }
        ],
        sprueche: ["Treppe? Nö. Nerdpole!", "Runter kommt man immer. Irgendwie."] }
    ]
  };

  // Zufällige Witznamen für die Standard-Skins (werden ab und zu angezeigt)
  const WITZE = {
    meer: {
      plankton: ["Planktoast", "Plankton (NPC-Antwort)"], besser: ["Klugscheißer", "Besserwisser (keiner mag dich)"],
      schwarm: ["Arschfisch", "Schwarmdummfisch", "Arschfisch (Fachbegriff)"], rar: ["Rarität (Mama wär stolz)", "Rare Ratte"],
      tief: ["Tiefseeschlund", "Tiefsee-Bums"], krill: ["EINS ZU EINER KRILLIARDE?!", "Krilliarden-Gott"], nix: ["Luft alle (wie dein Hirn)", "Blubb. Ertrunken."]
    },
    mine: {
      plankton: ["Dreckklumpen", "Erdklumpen (schmeckt nach nix)"], besser: ["Klugscheiß-Villager", "Hrmm-Besserwisser"],
      schwarm: ["Bruchpilot", "Bruchstein (wie dein Herz)"], rar: ["Goldjunge", "Golderz (Piglins drehen durch)"],
      tief: ["DIAMANTEN!!!", "Dia-Mampf"], krill: ["Krillmirade (Mods, bannt ihn!)", "Eins zu einer Krillmi-was?"], nix: ["Skill Issue", "Von Creeper weggesprengt"]
    }
  };
  const SPRUECHE = {
    meer: ["Jetzt mit 30 % mehr Krill.", "Arschfisch ist kein Fachbegriff. Noch nicht.", "Kein Fisch wurde beim Programmieren verletzt. Fast.",
           "Heute schon Plankton gesagt? Schäm dich.", "Von Krill, für Krill.", "Auch Wale fangen klein an.", "Die Tiefsee urteilt nicht. Die Rangliste schon."],
    mine: ["Jetzt mit noch eckigeren Pixeln.", "Dirt-Haus? Mutig.", "Graben ist das neue Yoga.", "Creeper sind auch nur … nein, sind sie nicht.",
           "Diamanten gibt's nur für seltene Antworten.", "Niemals direkt nach unten graben. Außer hier.", "Hrmm."]
  };

  /* ---------------- Verwaltung ---------------- */
  const instanzen = {};
  let aktiv = null;
  const liste = welt => K.SKINS[welt] || K.SKINS.meer;
  // damit „Spielstand sichern“ (js/profil.js) die Skin-Wahl mitnimmt und beim Einspielen prüft
  K.speicherFormate = K.speicherFormate || {};
  ["meer", "mine"].forEach(w => { K.speicherFormate["skin:" + w] = v => (K.SKINS[w].some(s => s.id === v) ? v : undefined); });
  K.speicherFormate.skinsGesehen = v => (typeof v === "boolean" ? v : undefined);
  K.Skins = {
    liste,
    aktuell(welt) {
      const id = K.speicher.lies("skin:" + welt);
      return liste(welt).find(s => s.id === id) || liste(welt)[0];
    },
    waehle(welt, id) { if (liste(welt).some(s => s.id === id)) K.speicher.schreib("skin:" + welt, id); },
    wende(welt) {
      const sk = this.aktuell(welt);
      document.body.dataset.skin = sk.id;
      document.body.dataset.skinart = sk.art;
      aktiv = sk.szene ? (instanzen[sk.id] || (instanzen[sk.id] = sk.szene())) : null;
      G.setzeSkinSzene(aktiv);
      return sk;
    },
    setze(m, verlauf) { if (aktiv) aktiv.setze(m, verlauf); },
    schuss(stufe) { if (aktiv) aktiv.schuss(stufe); },
    text(welt) { return Object.assign({ mehr: welt === "mine" ? "tiefer gräbst du" : "tiefer tauchst du" }, K.welt(welt).t, this.aktuell(welt).t || {}); },
    stufeName(welt, stufe, mitWitz) {
      const sk = this.aktuell(welt), eigen = sk.stufen && sk.stufen[stufe];
      if (mitWitz && Math.random() < .25) {
        const pool = (sk.witze && sk.witze[stufe]) || (sk.art === "tiefe" ? WITZE[welt][stufe] : null);
        if (pool && pool.length) return wahl(pool);
      }
      return eigen ? eigen.name : K.welt(welt).stufen[stufe].name;
    },
    stufeText(welt, stufe) {
      const sk = this.aktuell(welt), eigen = sk.stufen && sk.stufen[stufe];
      return eigen && eigen.text ? eigen.text : K.welt(welt).stufen[stufe].text;
    },
    zone(m, welt) {
      const sk = this.aktuell(welt);
      if (!sk.zonen) return K.zone(m, welt);
      let z = sk.zonen[0];
      sk.zonen.forEach(x => { if (m >= x.ab) z = x; });
      return z;
    },
    spruch(welt) {
      const sk = this.aktuell(welt);
      // Standard-Sprüche, die vom Graben/Tauchen handeln, passen nicht zu Skins, die in die Weite oder Höhe gehen
      // (beim Skelett gibt es außerdem keine Diamanten-Stufe)
      const raus = sk.id === "skelett" ? /graben|tauch|plankton|tiefsee|diamant/i : /graben|tauch|plankton|tiefsee/i;
      const basis = sk.art === "tiefe" ? SPRUECHE[welt] : SPRUECHE[welt].filter(x => !raus.test(x));
      return wahl(basis.concat(sk.sprueche || []));
    }
  };
})(window.K);
