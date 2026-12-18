/* =========================================================================
   KRILLIARDE – Oberfläche
   ========================================================================= */
(function (K) {
  "use strict";
  const $ = id => document.getElementById(id);
  const fmt = m => m.toLocaleString("de-DE") + " m";

  /* ---------------- Pixel-Sprites ---------------- */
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
      "................"] }
  };
  function sprite(name, groesse) {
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
  }

  /* ---------------- Speicher (falls erlaubt) ---------------- */
  const speicher = {
    lies(k) { try { return JSON.parse(localStorage.getItem("krilliarde:" + k)); } catch (e) { return null; } },
    schreib(k, v) { try { localStorage.setItem("krilliarde:" + k, JSON.stringify(v)); } catch (e) { /* egal */ } }
  };

  /* ---------------- Meer-Hintergrund ---------------- */
  const MAX_M = 7000;
  function setzeTiefe(m) {
    const t = Math.min(1, m / MAX_M);
    document.documentElement.style.setProperty("--t", t.toFixed(4));
    document.documentElement.style.setProperty("--licht", Math.max(0, 1 - t * 4).toFixed(3));
    blasen.tiefe = t;
  }
  const blasen = { tiefe: 0 };
  (function starteBlasen() {
    const cv = $("blasen"), ctx = cv.getContext("2d");
    let W, H, teile = [];
    function groesse() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function neu(unten) {
      const blase = Math.random() < .55;
      return { x: Math.random() * W, y: unten ? H + 10 : Math.random() * H, r: blase ? 2 + Math.random() * 5 : 1 + Math.random() * 1.5,
               v: blase ? 18 + Math.random() * 30 : -(3 + Math.random() * 6), blase, ph: Math.random() * 6.28 };
    }
    groesse(); for (let i = 0; i < 46; i++) teile.push(neu(false));
    window.addEventListener("resize", groesse);
    let last = performance.now();
    const ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function schritt(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, W, H);
      const t = blasen.tiefe;
      teile.forEach((p, i) => {
        p.y -= p.v * dt; p.ph += dt * 1.6; p.x += Math.sin(p.ph) * .25;
        if (p.y < -12 || p.y > H + 12) teile[i] = neu(p.v > 0);
        const px = Math.round(p.x), py = Math.round(p.y), r = Math.round(p.r);
        if (p.blase) {
          ctx.fillStyle = `rgba(200,240,255,${.35 - t * .15})`;
          ctx.fillRect(px - r, py - r, r * 2, 2); ctx.fillRect(px - r, py + r - 2, r * 2, 2);
          ctx.fillRect(px - r, py - r, 2, r * 2); ctx.fillRect(px + r - 2, py - r, 2, r * 2);
          ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(px - r + 2, py - r + 2, 2, 2);
        } else {
          // Meeresschnee: wird mit der Tiefe sichtbarer
          ctx.fillStyle = `rgba(220,235,255,${.08 + t * .45})`;
          ctx.fillRect(px, py, r + 1, r + 1);
        }
      });
      if (!ruhig) requestAnimationFrame(schritt);
    }
    requestAnimationFrame(schritt);
  })();

  /* ---------------- Zustand ---------------- */
  let S = null;          // aktuelle Runde
  let timer = null;      // rAF-Handle
  let weiterSperre = 0;  // verhindert, dass ein Enter zwei Schritte macht

  const heute = K.heuteNummer();
  const urlTag = parseInt(new URLSearchParams(location.search).get("tag"), 10);
  const tagNr = urlTag >= 1 && urlTag <= heute ? urlTag : heute;

  function zeige(id) {
    ["start", "spiel", "ergebnis"].forEach(x => $(x).classList.toggle("versteckt", x !== id));
    window.scrollTo(0, 0);
  }

  function summe(antworten) { return antworten.reduce((s, a) => s + K.STUFEN[a.stufe].pts, 0); }

  /* ---------------- Startseite ---------------- */
  function legendeHTML() {
    return ["plankton", "besser", "schwarm", "rar", "tief", "krill"].map(k => {
      const s = K.STUFEN[k];
      return `<div class="l">${sprite(k, 3)}<div><b style="color:${s.farbe}">${s.name}</b><span>+${K.meter(s.pts)} m</span></div></div>`;
    }).join("");
  }

  function startseite() {
    stoppeTimer();
    setzeTiefe(0);
    $("logoKrill").innerHTML = sprite("krill", 9);
    $("legende").innerHTML = legendeHTML();
    const st = speicher.lies("tag:" + tagNr);
    const datum = K.datumVon(tagNr);
    const archiv = tagNr !== heute ? " (Archiv)" : "";
    if (st && st.fertig) {
      const m = K.meter(summe(st.antworten));
      $("tagesInfo").innerHTML = `Tagestauchgang <b>#${tagNr}</b> · ${datum}${archiv}<span class="gross">${fmt(m)}</span>schon getaucht – ${K.zone(m).name}`;
      $("btnTag").textContent = "Ergebnis ansehen";
    } else if (st && st.antworten && st.antworten.length) {
      const n = st.antworten.length + (st.offen === st.antworten.length ? 1 : 0);
      $("tagesInfo").innerHTML = `Tagestauchgang <b>#${tagNr}</b> · ${datum}${archiv}<br>angefangen – ${n}/7 Fragen`;
      $("btnTag").textContent = "Weitertauchen";
    } else {
      $("tagesInfo").innerHTML = `Tagestauchgang <b>#${tagNr}</b> · ${datum}${archiv}<br>7 Fragen · 25 Sekunden Luft pro Frage`;
      $("btnTag").textContent = "Abtauchen!";
    }
    zeige("start");
  }

  /* ---------------- Runde ---------------- */
  function starteTag() {
    const fragen = K.tagesFragen(tagNr);
    let st = speicher.lies("tag:" + tagNr) || { antworten: [], fertig: false, offen: -1 };
    // Seite neu geladen, während eine Frage lief? Die zählt dann als "Luft alle".
    if (!st.fertig && st.offen === st.antworten.length && st.offen >= 0) {
      st.antworten.push({ eingabe: "", anzeige: "", stufe: "nix" });
      st.offen = -1;
    }
    if (st.antworten.length >= fragen.length) st.fertig = true;
    speicher.schreib("tag:" + tagNr, st);
    S = { modus: "tag", nr: tagNr, fragen, antworten: st.antworten, idx: st.antworten.length };
    if (st.fertig) return ergebnis();
    zeige("spiel");
    zeigeFrage();
  }
  function starteEndlos() {
    S = { modus: "endlos", fragen: K.zufallsFragen(), antworten: [], idx: 0 };
    zeige("spiel");
    zeigeFrage();
  }
  function sichere(offen) {
    if (S.modus !== "tag") return;
    speicher.schreib("tag:" + S.nr, { antworten: S.antworten, fertig: S.antworten.length >= S.fragen.length, offen });
  }

  function hudAktualisieren() {
    const m = K.meter(summe(S.antworten));
    $("tiefeZahl").textContent = "▼ " + fmt(m);
    $("tiefeZone").textContent = K.zone(m).name;
    $("frageNr").textContent = `Frage ${Math.min(S.idx + 1, S.fragen.length)}/${S.fragen.length}`;
    $("punkte").innerHTML = S.fragen.map((_, i) => {
      const a = S.antworten[i];
      if (a) return `<div class="punkt" style="background:${K.STUFEN[a.stufe].farbe}" title="${K.STUFEN[a.stufe].name}"></div>`;
      return `<div class="punkt${i === S.idx ? " jetzt" : ""}"></div>`;
    }).join("");
    setzeTiefe(m);
  }

  function zeigeFrage() {
    const f = S.fragen[S.idx];
    hudAktualisieren();
    $("frageKat").textContent = f.kat;
    $("frageText").textContent = f.text;
    $("eingabeBereich").classList.remove("versteckt");
    $("aufloesung").classList.add("versteckt");
    $("meldung").textContent = "";
    const inp = $("antwort");
    inp.value = ""; inp.disabled = false;
    setTimeout(() => inp.focus(), 30);
    sichere(S.idx);
    starteTimer();
  }

  function starteTimer() {
    stoppeTimer();
    const ende = performance.now() + K.SEKUNDEN * 1000;
    const balken = $("luftBalken"), sek = $("luftSek");
    function tick(now) {
      const rest = Math.max(0, ende - now);
      balken.style.transform = `scaleX(${rest / (K.SEKUNDEN * 1000)})`;
      balken.classList.toggle("knapp", rest < 8000);
      sek.textContent = Math.ceil(rest / 1000);
      if (rest <= 0) { timer = null; return beantwortet(null); }
      timer = requestAnimationFrame(tick);
    }
    timer = requestAnimationFrame(tick);
  }
  function stoppeTimer() { if (timer) cancelAnimationFrame(timer); timer = null; }

  const SPRUECHE_UNBEKANNT = ["Kenn ich nicht – nochmal!", "Hmm, nie gehört. Nächster Versuch!", "Das Sonar findet nix. Probier was anderes!", "Gibt's das? Laut meiner Liste nicht."];
  function absenden(ev) {
    ev.preventDefault();
    if (!timer) return;
    const inp = $("antwort");
    const r = K.pruefe(S.fragen[S.idx], inp.value);
    if (r.ok) return beantwortet(r.eintrag, inp.value);
    let txt = SPRUECHE_UNBEKANNT[Math.floor(Math.random() * SPRUECHE_UNBEKANNT.length)];
    if (r.grund === "leer") txt = "Erst was eintippen 😉";
    if (r.grund === "buchstabe") txt = `Muss mit „${S.fragen[S.idx].buchstabe}“ anfangen!`;
    $("meldung").textContent = txt;
    inp.classList.remove("wackeln"); void inp.offsetWidth; inp.classList.add("wackeln");
    inp.select();
  }

  function beantwortet(eintrag, eingabe) {
    stoppeTimer();
    const f = S.fragen[S.idx];
    const stufe = eintrag ? eintrag.stufe : "nix";
    S.antworten.push({ eingabe: eingabe || "", anzeige: eintrag ? eintrag.anzeige : "", stufe });
    sichere(-1);
    S.idx++;
    hudAktualisieren();

    const s = K.STUFEN[stufe];
    $("antwort").disabled = true;
    $("eingabeBereich").classList.add("versteckt");
    $("aufloesung").classList.remove("versteckt");
    $("auflSprite").innerHTML = sprite(stufe === "nix" ? "nix" : stufe, stufe === "nix" ? 8 : 7);
    $("auflStufe").innerHTML = `<span style="color:${s.farbe}">${s.emoji} ${s.name}</span>`;
    $("auflMeter").textContent = stufe === "nix" ? "+0 m" : "+" + fmt(K.meter(s.pts));
    $("auflAntwort").innerHTML = eintrag ? `„${esc(eintrag.anzeige)}“ – ${s.text}` : s.text;
    const tiefer = K.tiefereBeispiele(f, eintrag);
    $("auflTiefer").innerHTML = tiefer.length && stufe !== "krill"
      ? `Noch tiefer wär's gegangen mit: <b>${tiefer.map(e => esc(e.anzeige)).join("</b>, <b>")}</b>`
      : (stufe === "krill" ? "Tiefer geht's nicht. Respekt. 🦐" : "");
    $("btnWeiter").textContent = S.idx >= S.fragen.length ? "Zum Ergebnis ↵" : "Weiter ↵";
    weiterSperre = performance.now() + 450;
    setTimeout(() => $("btnWeiter").focus(), 460);
  }

  function weiter() {
    if (performance.now() < weiterSperre) return;
    if (S.idx >= S.fragen.length) ergebnis(); else zeigeFrage();
  }

  /* ---------------- Ergebnis ---------------- */
  let countdown = null;
  function ergebnis() {
    stoppeTimer();
    const m = K.meter(summe(S.antworten));
    const z = K.zone(m);
    setzeTiefe(m);
    $("ergTitel").textContent = S.modus === "tag" ? `Tagestauchgang #${S.nr} · ${K.datumVon(S.nr)}` : "Endlos-Tauchgang";
    const beste = ["krill", "tief", "rar", "schwarm", "besser", "plankton", "nix"].find(k => S.antworten.some(a => a.stufe === k)) || "nix";
    $("ergSprite").innerHTML = sprite(beste, 7);
    $("ergTiefe").textContent = fmt(m);
    $("ergZone").innerHTML = `<b>${z.name}</b> – ${z.text}`;
    $("ergEmojis").textContent = S.antworten.map(a => K.STUFEN[a.stufe].emoji).join("");
    $("ergListe").innerHTML = S.antworten.map((a, i) => {
      const s = K.STUFEN[a.stufe];
      return `<li><span class="e">${s.emoji}</span><span class="q">${esc(S.fragen[i].text)}</span>
        <span class="m" style="color:${s.farbe}">+${K.meter(s.pts)}</span>
        <span class="a">${a.anzeige ? esc(a.anzeige) : "—"} <small style="color:${s.farbe}">· ${s.name}</small></span></li>`;
    }).join("");
    $("teilenMeldung").textContent = "";
    $("btnNochmal").textContent = S.modus === "tag" ? "Endlos-Tauchgang" : "Nochmal abtauchen";
    clearInterval(countdown);
    if (S.modus === "tag" && S.nr === heute) {
      const upd = () => {
        const jetzt = new Date(), morgen = new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + 1);
        const s = Math.max(0, Math.floor((morgen - jetzt) / 1000));
        const p = n => String(n).padStart(2, "0");
        $("naechster").textContent = `Nächster Tagestauchgang in ${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
      };
      upd(); countdown = setInterval(upd, 1000);
    } else $("naechster").textContent = "";
    zeige("ergebnis");
  }

  function teiltext() {
    const m = K.meter(summe(S.antworten));
    const kopf = S.modus === "tag" ? `KRILLIARDE #${S.nr} · ${fmt(m)}` : `KRILLIARDE Endlos · ${fmt(m)}`;
    const url = /^https?:/.test(location.protocol) ? "\n" + location.origin + location.pathname : "";
    return `${kopf}\n${S.antworten.map(a => K.STUFEN[a.stufe].emoji).join("")}\n${K.zone(m).name} erreicht 🌊${url}`;
  }
  async function teilen() {
    const txt = teiltext();
    let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove();
    }
    $("teilenMeldung").textContent = ok ? "Kopiert! Ab damit in den Gruppenchat 🦐" : "Kopieren ging nicht – markier den Text oben.";
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  /* ---------------- Verdrahtung ---------------- */
  $("btnTag").addEventListener("click", starteTag);
  $("btnEndlos").addEventListener("click", starteEndlos);
  $("btnNochmal").addEventListener("click", starteEndlos);
  $("btnHome").addEventListener("click", () => { clearInterval(countdown); startseite(); });
  $("antwortForm").addEventListener("submit", absenden);
  $("btnPassen").addEventListener("click", () => { if (timer) beantwortet(null); });
  $("btnWeiter").addEventListener("click", weiter);
  $("btnTeilen").addEventListener("click", teilen);
  $("btnRegeln").addEventListener("click", () => { $("regelnLegende").innerHTML = legendeHTML(); $("regeln").showModal(); });
  $("btnRegelnZu").addEventListener("click", () => $("regeln").close());
  document.addEventListener("keydown", ev => {
    if (ev.key === "Enter" && !$("aufloesung").classList.contains("versteckt") && !$("spiel").classList.contains("versteckt")) {
      ev.preventDefault(); weiter();
    }
  });

  K.init();
  startseite();
  K._ui = { starteTag, starteEndlos, zustand: () => S }; // für Tests
})(window.K);
