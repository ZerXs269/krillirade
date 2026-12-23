/* =========================================================================
   KRILLIARDE – Ergebnis als Bild
   Malt die Runde auf eine Karte (1080 × 1350): Zonen, Weg nach unten, Fund für Fund. Antworten stehen nicht
   drauf, das Bild verrät also nichts. Geteilt, kopiert oder gespeichert wird erst, wenn man es antippt.
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";
  if (!K.extras || !K.G || !K.G.male) return;

  const B = 1080, H = 1350, MAX = 7000;
  const FELD = { x: 60, y: 400, b: 960, h: 800 };      // Zonen mit dem Weg
  const $ = id => document.getElementById(id);
  const zahl = n => Number(n).toLocaleString("de-DE");
  const PIXEL = '"Press Start 2P", monospace';
  const UI = '"Klare Ziffern", "Pixelify Sans Variable", "Pixelify Sans", system-ui, sans-serif';

  // Farben der fünf Zonen von 0 aufwärts, je Look
  const FARBEN = {
    tiefe: ["#3fb0e2", "#1a76b0", "#0d4a7c", "#062a4d", "#03101f"],
    mine:  ["#8a5a35", "#6d6d6d", "#46464d", "#a8411a", "#2b2b2f"],
    hoehe: ["#8ddcf7", "#5bb4e6", "#2f6fb5", "#1a2f6b", "#0a0d26"]
  };

  function text(cx, s, x, y, font, farbe, schatten, ausrichtung, versatz) {
    s = K.G.ohneLigatur(s); versatz = versatz || 5;
    cx.font = font; cx.textAlign = ausrichtung || "center"; cx.textBaseline = "alphabetic";
    if (schatten) { cx.fillStyle = schatten; cx.fillText(s, x + versatz, y + versatz); }
    cx.fillStyle = farbe; cx.fillText(s, x, y);
  }
  // Schrift so weit verkleinern, dass der Text in die Breite passt
  function passend(cx, s, breite, groesse, familie, gewicht) {
    let g = groesse;
    do { cx.font = `${gewicht || 400} ${g}px ${familie}`; g -= 2; } while (cx.measureText(s).width > breite && g > 14);
    return cx.font;
  }

  // stückweise lineare Skala wie im Tiefenprofil: jede Zone gleich hoch (0 … 1)
  function anteil(m, zonen) {
    let i = 0;
    zonen.forEach((z, k) => { if (m >= z.ab) i = k; });
    const lo = zonen[i].ab, hi = i + 1 < zonen.length ? zonen[i + 1].ab : MAX;
    return Math.min(1, (i + Math.min(1, (m - lo) / (hi - lo))) / zonen.length);
  }

  function male(cv, d) {
    cv.width = B; cv.height = H;
    const cx = cv.getContext("2d"), hoch = d.hoch, n = d.zonen.length, hz = FELD.h / n;
    cx.imageSmoothingEnabled = false;
    // Hintergrund
    const mine = d.welt === "mine", gold = mine && !hoch ? "#ffcc4d" : "#ffd166", dunkel = mine ? "#120d08" : "#020c18";
    cx.fillStyle = mine ? "#1d1610" : "#04162a"; cx.fillRect(0, 0, B, H);
    for (let y = 0; y < H; y += 30) for (let x = 0; x < B; x += 30) {   // feines Pixelmuster, bei jeder Runde gleich
      const z = ((x * 73856093) ^ (y * 19349663)) >>> 0;
      if (z % 5 === 0) { cx.fillStyle = "rgba(255,255,255,.022)"; cx.fillRect(x, y, 30, 30); }
    }
    // Kopf
    text(cx, d.logo, B / 2, 116, passend(cx, d.logo, B - 140, 68, PIXEL), gold, dunkel);
    text(cx, d.titel, B / 2, 176, passend(cx, d.titel, B - 120, 38, UI, 600), "#b9d6ea");
    text(cx, d.stand, B / 2, 298, passend(cx, d.stand, B - 140, 92, PIXEL), "#ffffff", dunkel);
    const unter = (d.name ? d.name + " · " : "") + d.zone;
    text(cx, unter, B / 2, 362, passend(cx, unter, B - 120, 40, UI, 700), gold);
    // Zonen
    cx.fillStyle = dunkel; cx.fillRect(FELD.x - 8, FELD.y - 8, FELD.b + 16, FELD.h + 16);
    d.zonen.forEach((z, i) => {
      const y = FELD.y + (hoch ? n - 1 - i : i) * hz;
      cx.fillStyle = d.farben[i]; cx.fillRect(FELD.x, y, FELD.b, hz);
      cx.fillStyle = "rgba(0,0,0,.18)";
      for (let k = 0; k < 40; k++) { const r = Math.imul(k * 7919 + i * 104729 + 13, 2654435761) >>> 0; cx.fillRect(FELD.x + (r % 48) * 20, y + ((r >>> 8) % 8) * 20, 20, 20); }
      text(cx, z.name, FELD.x + 18, y + 38, passend(cx, z.name, 290, 28, UI, 700), "#ffffff", "rgba(0,0,0,.55)", "left", 2);
      text(cx, `ab ${zahl(z.ab)} ${d.einheit}`, FELD.x + 18, y + 68, `500 22px ${UI}`, "#ffffff", "rgba(0,0,0,.55)", "left", 2);
    });
    // Weg
    const x0 = FELD.x + 350, dx = (FELD.b - 350 - 70) / Math.max(1, d.stufen.length - 1);
    const yVon = m => { const y = FELD.y + 46 + anteil(m, d.zonen) * (FELD.h - 92); return hoch ? 2 * FELD.y + FELD.h - y : y; };
    let m = 0;
    const punkte = d.stufen.map((s, i) => { m += K.meter(K.STUFEN[s].pts); return { x: x0 + i * dx, y: yVon(m), s }; });
    cx.fillStyle = "#ffffff";
    let vor = { x: x0 - 46, y: yVon(0) };
    punkte.forEach(p => {
      const l = Math.hypot(p.x - vor.x, p.y - vor.y), k = Math.max(1, Math.round(l / 22));
      for (let j = 0; j <= k; j++) cx.fillRect(Math.round((vor.x + (p.x - vor.x) * j / k) / 4) * 4 - 4, Math.round((vor.y + (p.y - vor.y) * j / k) / 4) * 4 - 4, 8, 8);
      vor = p;
    });
    punkte.forEach(p => {
      cx.fillStyle = dunkel; cx.fillRect(p.x - 43, p.y - 43, 86, 86);
      cx.fillStyle = d.stufenFarbe(p.s); cx.fillRect(p.x - 38, p.y - 38, 76, 76);
      cx.fillStyle = dunkel; cx.fillRect(p.x - 32, p.y - 32, 64, 64);
      K.G.male(cx, K.G.spriteName(p.s, d.welt), p.x, p.y, 56);
    });
    // Fuß
    text(cx, "Schaffst du mehr?", B / 2, 1262, `700 36px ${UI}`, "#ffffff");
    text(cx, d.adresse, B / 2, 1312, passend(cx, d.adresse, B - 120, 28, UI, 500), "#b9d6ea");
  }

  function datenVon(runde, meter) {
    const w = K.welt(runde.welt), skin = K.ui.skin(runde.welt), hoch = skin.art === "hoehe", tx = K.ui.texte(runde.welt);
    return {
      welt: runde.welt, hoch, logo: w.logo, einheit: w.einheit, zonen: K.ui.zonen(runde.welt),
      farben: hoch ? FARBEN.hoehe : runde.welt === "mine" ? FARBEN.mine : FARBEN.tiefe,
      titel: runde.modus === "tag" ? `${tx.tag} #${runde.nr} · ${K.datumVon(runde.nr)}` : runde.modus === "duell" ? `Duell #${runde.g.slice(1).toUpperCase()}` : tx.endlos,
      stand: K.ui.fmt(meter, runde.welt), zone: K.ui.zone(meter, runde.welt).name, name: K.ich().name,
      stufen: runde.antworten.map(a => a.stufe), stufenFarbe: s => w.stufen[s].farbe,
      adresse: K.basisUrl().replace(/^https?:\/\//, "").replace(/\/$/, "")
    };
  }
  async function schriften() {
    if (!document.fonts || !document.fonts.load) return;
    const alle = Promise.all([`40px ${PIXEL}`, `700 40px ${UI}`, `500 40px ${UI}`].map(f => document.fonts.load(f, "Aa09")));
    await Promise.race([alle.catch(() => {}), new Promise(r => setTimeout(r, 1500))]); // ohne Netz: dann eben mit Ersatzschrift
  }

  /* ---------------- Dialog mit Vorschau ---------------- */
  let dlg = null, adresse = null;
  function knopf(textInhalt, klasse, fn) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn " + klasse; b.textContent = textInhalt;
    b.addEventListener("click", fn);
    dlg.fuss.appendChild(b);
  }
  async function zeige(runde, meter) {
    if (!dlg) {
      dlg = K.extras.baueDialog("bildDialog", "bild-dialog");
      dlg.dlg.addEventListener("close", () => { if (adresse) URL.revokeObjectURL(adresse); adresse = null; dlg.body.innerHTML = ""; });
    }
    dlg.titel.textContent = "Ergebnis als Bild";
    dlg.fuss.innerHTML = "";
    dlg.body.innerHTML = `<p class="ex-info">Wird gemalt …</p>`;
    K.extras.oeffne(dlg);
    await schriften();
    const d = datenVon(runde, meter), cv = document.createElement("canvas");
    male(cv, d);
    const blob = await new Promise(r => cv.toBlob(r, "image/png"));
    if (!dlg.dlg.open) return;
    if (!blob) { dlg.body.innerHTML = `<p class="ex-info">Dieser Browser kann das Bild leider nicht erzeugen.</p>`; return; }
    if (adresse) URL.revokeObjectURL(adresse);
    adresse = URL.createObjectURL(blob);
    const datei = `${K.welt(runde.welt).name.toLowerCase()}-${runde.modus === "tag" ? "tag-" + runde.nr : "runde"}.png`;
    dlg.body.innerHTML = `<img class="bild-vorschau" width="${B}" height="${H}" alt=""><div class="meldung" id="bildMeldung" aria-live="polite"></div>`;
    const img = dlg.body.querySelector("img");
    img.src = adresse;
    img.alt = `${d.logo}, ${d.titel}: ${d.stand}, ${d.zone}. Funde: ${d.stufen.map(s => K.ui.stufeName(s, runde.welt)).join(", ")}.`;
    const sag = t => { const m = $("bildMeldung"); if (m) m.textContent = t; };
    const files = [new File([blob], datei, { type: "image/png" })];
    const kannTeilen = !!(navigator.canShare && navigator.canShare({ files }));
    const kannKopieren = !!(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
    if (kannTeilen) knopf("Bild teilen", "primaer", async () => {
      try { await navigator.share({ files }); sag("Geteilt! 🦐"); } catch (e) { if (!e || e.name !== "AbortError") sag("Teilen ging nicht. Speichern klappt trotzdem."); }
    });
    if (kannKopieren) knopf("Bild kopieren", kannTeilen ? "" : "primaer", async () => {
      try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); sag("Kopiert! Ab damit in den Gruppenchat 🦐"); } catch (e) { sag("Kopieren ging nicht. Speichern klappt trotzdem."); }
    });
    knopf("Bild speichern", "", () => {
      const a = document.createElement("a");
      a.href = adresse; a.download = datei; document.body.appendChild(a); a.click(); a.remove();
      sag("Gespeichert als " + datei);
    });
  }

  /* ---------------- Knopf auf der Ergebnis-Seite ---------------- */
  let zuletzt = null;
  const b = document.createElement("button");
  b.type = "button"; b.id = "btnBild"; b.className = "btn"; b.textContent = "🖼️ Als Bild";
  b.addEventListener("click", () => { if (!zuletzt) return; try { K.G.ton("klick", zuletzt.runde.welt); } catch (e) { /* stumm */ } zeige(zuletzt.runde, zuletzt.meter); });
  $("btnTeilen").insertAdjacentElement("afterend", b);
  K.an("ergebnis", d => { zuletzt = d.runde && d.runde.antworten && d.runde.antworten.length ? { runde: d.runde, meter: d.meter } : null; b.classList.toggle("versteckt", !zuletzt); });

  K.bild = { zeige, male, datenVon };
})(window.K);
