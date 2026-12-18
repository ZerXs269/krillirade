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

  /* ---------------- Speicher (siehe duell.js) ---------------- */
  const speicher = K.speicher;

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
  let countdown = null;
  let lobbyG = null;     // Duell, das gerade in der Lobby angezeigt wird

  const heute = K.heuteNummer();
  const params = new URLSearchParams(location.search);
  const urlTag = parseInt(params.get("tag"), 10);
  let tagNr = urlTag >= 1 && urlTag <= heute ? urlTag : heute;

  // Ergebnis-Link von Freunden? (?d=…)
  let empfang = null, linkKaputt = false;
  if (params.has("d")) {
    empfang = K.empfange(params.get("d"));
    linkKaputt = !empfang;
    if (empfang && K.istTag(empfang.g)) tagNr = K.tagVon(empfang.g);
    // Adresse aufräumen, damit Neuladen nicht wieder den alten Link verarbeitet
    try { history.replaceState(null, "", location.pathname + (tagNr !== heute ? "?tag=" + tagNr : "")); } catch (e) { /* egal */ }
  }

  function zeige(id) {
    ["start", "duell", "spiel", "ergebnis"].forEach(x => $(x).classList.toggle("versteckt", x !== id));
    window.scrollTo(0, 0);
  }

  function summe(antworten) { return antworten.reduce((s, a) => s + K.STUFEN[a.stufe].pts, 0); }
  function emojis(codes) { return [...codes].map(c => K.STUFEN[K.stufeVonCode(c)].emoji).join(""); }
  function namensListe(namen) {
    namen = namen.map(n => n || "Unbekannt");
    if (namen.length <= 1) return namen.join("");
    if (namen.length <= 3) return namen.slice(0, -1).join(", ") + " und " + namen[namen.length - 1];
    return namen.slice(0, 2).join(", ") + ` und ${namen.length - 2} weitere`;
  }
  const MEDAILLE = ["🥇", "🥈", "🥉"];
  const platzText = p => MEDAILLE[p.platz - 1] || p.platz + ".";

  let toastTimer = null;
  function toast(txt) {
    const t = $("toast");
    t.textContent = txt;
    t.classList.remove("versteckt");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("versteckt"), 6000);
  }

  /* ---------------- Startseite ---------------- */
  function legendeHTML() {
    return ["plankton", "besser", "schwarm", "rar", "tief", "krill"].map(k => {
      const s = K.STUFEN[k];
      return `<div class="l">${sprite(k, 3)}<div><b style="color:${s.farbe}">${s.name}</b><span>+${K.meter(s.pts)} m</span></div></div>`;
    }).join("");
  }

  function startseite() {
    stoppeTimer();
    clearInterval(countdown);
    setzeTiefe(0);
    $("logoKrill").innerHTML = sprite("krill", 9);
    $("legende").innerHTML = legendeHTML();
    const st = speicher.lies("tag:" + tagNr);
    const datum = K.datumVon(tagNr);
    const archiv = tagNr < heute ? " (Archiv)" : "";
    if (st && st.fertig) {
      const m = K.meter(summe(st.antworten));
      $("tagesInfo").innerHTML = `Tagestauchgang <b>#${tagNr}</b> · ${datum}${archiv}<span class="gross">${fmt(m)}</span>schon getaucht – ${K.zone(m).name}`;
      $("btnTag").textContent = "Ergebnis & Rangliste";
    } else if (st && st.antworten && st.antworten.length) {
      const n = st.antworten.length + (st.offen === st.antworten.length ? 1 : 0);
      $("tagesInfo").innerHTML = `Tagestauchgang <b>#${tagNr}</b> · ${datum}${archiv}<br>angefangen – ${n}/7 Fragen`;
      $("btnTag").textContent = "Weitertauchen";
    } else {
      $("tagesInfo").innerHTML = `Tagestauchgang <b>#${tagNr}</b> · ${datum}${archiv}<br>7 Fragen · 25 Sekunden Luft pro Frage`;
      $("btnTag").textContent = "Abtauchen!";
    }
    // Freunde, die diesen Tag schon getaucht sind (nur Tiefe, keine Antworten)
    const andere = K.ergebnisse("t" + tagNr).filter(p => !p.ich);
    $("tagesFreunde").innerHTML = andere.length
      ? "Schon getaucht: " + andere.map(p => `<b>${esc(p.n)}</b> ${fmt(p.m)}`).join(" · ")
      : "";
    duellListe();
    zeige("start");
  }

  function duellListe() {
    const duelle = K.duelle().slice(0, 6);
    $("duelle").classList.toggle("versteckt", !duelle.length);
    $("duellListe").innerHTML = duelle.map(({ g, angefangen }) => {
      const erg = K.ergebnisse(g), ich = erg.find(p => p.ich);
      const namen = erg.filter(p => !p.ich).map(p => p.n);
      let status = angefangen ? "angefangen" : "noch nicht getaucht";
      if (ich) status = erg.length < 2 ? "wartet auf Freunde" : (ich.platz === 1 ? "🏆 " : "") + `Platz ${ich.platz}/${erg.length}`;
      const wer = namen.length ? "mit " + namensListe(namen) : "noch ohne Freunde";
      return `<button class="duell-zeile" type="button" data-g="${g}"><span class="d-name">⚔️ ${esc(wer)}</span><span class="d-status">${status}</span></button>`;
    }).join("");
  }

  /* ---------------- Duell-Lobby ---------------- */
  function neuesDuell() {
    const g = K.neuesDuell(K.zufallsFragen());
    lobby(g);
  }

  function lobby(g) {
    stoppeTimer();
    clearInterval(countdown);
    setzeTiefe(0);
    lobbyG = g;
    const fragen = K.fragenVon(g);
    const andere = K.ergebnisse(g).filter(p => !p.ich);
    const st = speicher.lies(K.fortschrittKey(g));
    const fertig = !!(st && st.fertig), angefangen = !!(st && st.antworten && st.antworten.length);
    $("duellCode").textContent = "⚔️ Duell #" + g.slice(1).toUpperCase();
    $("duellMeldung").textContent = "";
    $("nameDuell").value = K.ich().name;

    if (!fragen) {
      $("duellTitel").textContent = "Dieses Duell klappt leider nicht";
      $("duellText").textContent = "Die Fragen aus diesem Duell gibt es in dieser Version des Spiels nicht mehr. Startet einfach ein neues!";
      $("duellLeute").innerHTML = "";
      $("btnDuellStart").classList.add("versteckt");
      $("btnDuellEinladen").classList.add("versteckt");
      return zeige("duell");
    }
    $("btnDuellStart").classList.remove("versteckt");
    $("btnDuellEinladen").classList.remove("versteckt");

    if (!fertig && andere.length) {
      $("duellTitel").textContent = `${namensListe(andere.map(p => p.n))} ${andere.length === 1 ? "fordert" : "fordern"} dich heraus!`;
    } else if (fertig) {
      $("duellTitel").textContent = "Dein Duell";
    } else {
      $("duellTitel").textContent = "Dein Duell ist bereit!";
    }
    $("duellText").textContent = `${fragen.length} Fragen, für alle gleich, ${K.SEKUNDEN} Sekunden Luft pro Frage. Wer am Ende am tiefsten taucht, gewinnt.`;

    if (andere.length) {
      $("duellLeute").innerHTML = `<h3>Schon getaucht</h3><ol class="rang">${andere.map(p => `
        <li><span class="platz">🤿</span><span class="wer">${esc(p.n)}</span>
        <span class="meter">${fmt(p.m)}</span><span class="emo">${emojis(p.s)}</span></li>`).join("")}</ol>
        <p class="rang-tipp">${fertig ? "" : "Die Antworten siehst du erst nach deinem eigenen Tauchgang."}</p>`;
    } else {
      $("duellLeute").innerHTML = `<p class="rang-tipp">Noch ist keiner getaucht. Schick den Einladungslink rum – oder tauch zuerst und leg vor!</p>`;
    }
    $("btnDuellStart").textContent = fertig ? "Ergebnis & Rangliste" : angefangen ? "Weitertauchen" : "Abtauchen!";
    $("btnDuellEinladen").textContent = fertig ? "Ergebnis-Link teilen" : "Einladungslink teilen";
    zeige("duell");
  }

  function brauchName(inputId, meldungId) {
    const name = K.setzeName($(inputId).value);
    $(inputId).value = name;
    if (name) return true;
    $(meldungId).textContent = "Trag erst deinen Namen ein – sonst weiß keiner, wer da so tief war.";
    $(inputId).focus();
    return false;
  }

  function duellStarten() {
    if (!brauchName("nameDuell", "duellMeldung")) return;
    starteRunde(lobbyG);
  }

  async function duellEinladen() {
    const eigen = K.eigenesErgebnis(lobbyG);
    if (eigen && !brauchName("nameDuell", "duellMeldung")) return;
    K.merkeGruppe(lobbyG, { geteilt: true });
    const n = K.fragenVon(lobbyG).length;
    const txt = eigen
      ? `⚔️ KRILLIARDE-Duell: Ich bin ${fmt(K.meterVonCodes(eigen.s))} tief getaucht!\n${emojis(eigen.s)}\nSchaffst du mehr?\n${K.link(lobbyG)}`
      : `⚔️ Ich fordere dich zum KRILLIARDE-Duell heraus! ${n} Fragen, wer taucht tiefer?\n${K.link(lobbyG)}`;
    await teileText(txt, $("duellMeldung"));
  }

  /* ---------------- Runde ---------------- */
  function starteRunde(g) {
    const fragen = K.fragenVon(g);
    if (!fragen) return K.istTag(g) ? startseite() : lobby(g);
    const key = K.fortschrittKey(g);
    const st = speicher.lies(key) || { antworten: [], fertig: false, offen: -1 };
    // Seite neu geladen, während eine Frage lief? Die zählt dann als "Luft alle".
    if (!st.fertig && st.offen === st.antworten.length && st.offen >= 0) {
      st.antworten.push({ eingabe: "", anzeige: "", stufe: "nix" });
      st.offen = -1;
    }
    if (st.antworten.length >= fragen.length) st.fertig = true;
    speicher.schreib(key, st);
    if (!K.istTag(g)) K.merkeGruppe(g);
    S = { modus: K.istTag(g) ? "tag" : "duell", g, key, nr: K.istTag(g) ? K.tagVon(g) : null,
          fragen, antworten: st.antworten, idx: st.antworten.length };
    if (st.fertig) return ergebnis();
    zeige("spiel");
    zeigeFrage();
  }
  function starteTag() { starteRunde("t" + tagNr); }
  function starteEndlos() {
    S = { modus: "endlos", g: null, key: null, fragen: K.zufallsFragen(), antworten: [], idx: 0 };
    zeige("spiel");
    zeigeFrage();
  }
  function sichere(offen) {
    if (!S.key) return;
    speicher.schreib(S.key, { antworten: S.antworten, fertig: S.antworten.length >= S.fragen.length, offen });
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
    $("frageKat").textContent = (S.modus === "duell" ? "⚔️ Duell · " : "") + f.kat;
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
  function ergebnis() {
    stoppeTimer();
    const m = K.meter(summe(S.antworten));
    const z = K.zone(m);
    setzeTiefe(m);
    $("ergTitel").textContent = S.modus === "tag" ? `Tagestauchgang #${S.nr} · ${K.datumVon(S.nr)}`
      : S.modus === "duell" ? `⚔️ Duell #${S.g.slice(1).toUpperCase()}` : "Endlos-Tauchgang";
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
    rangliste();
    $("ergName").value = K.ich().name;
    $("teilenMeldung").textContent = "";
    $("btnTeilen").textContent = S.modus === "endlos" ? "⚔️ Freunde herausfordern" : "Ergebnis teilen";
    $("btnNochmal").textContent = S.modus === "duell" ? "Neues Duell" : S.modus === "tag" ? "Endlos-Tauchgang" : "Nochmal abtauchen";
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

  function rangliste() {
    if (!S.g) { $("rangBox").classList.add("versteckt"); return; }
    const erg = K.ergebnisse(S.g);
    $("rangBox").classList.remove("versteckt");
    $("rangListe").innerHTML = erg.map(p => `
      <li class="${p.ich ? "ich" : ""}"><span class="platz">${platzText(p)}</span>
        <span class="wer">${p.ich ? (p.n ? esc(p.n) + " <small>(du)</small>" : "Du") : esc(p.n)}</span>
        <span class="meter">${fmt(p.m)}</span><span class="emo">${emojis(p.s)}</span></li>`).join("");
    const mehrere = erg.length >= 2;
    if (mehrere) {
      const sieger = erg.filter(p => p.platz === 1);
      const duGewinnst = sieger.some(p => p.ich);
      $("rangSieger").textContent = sieger.length > 1
        ? `🤝 Gleichstand: ${namensListe(sieger.map(p => p.ich ? "du" : p.n))}`
        : duGewinnst ? "🏆 Du tauchst am tiefsten!" : `🏆 ${sieger[0].n} taucht am tiefsten!`;
      $("rangTipp").textContent = "Stand jetzt. Kommt noch wer dazu? Wer fertig ist, schickt seinen Link in die Gruppe – jeder Link bringt alle Ergebnisse mit.";
      $("rangVergleichInhalt").innerHTML = S.fragen.map((f, i) => `
        <div class="v-frage"><div class="v-q">${i + 1}. ${esc(f.text)}</div>
        ${erg.map(p => {
          const s = K.STUFEN[K.stufeVonCode(p.s[i])];
          return `<div class="v-a"><span class="n">${esc(p.ich ? "Du" : p.n)}</span><span class="x" style="color:${s.farbe}">${s.emoji} ${p.w[i] ? esc(p.w[i]) : "—"}</span></div>`;
        }).join("")}</div>`).join("");
    } else {
      $("rangSieger").textContent = "";
      $("rangTipp").textContent = S.modus === "tag"
        ? "Noch keine Freunde hier. Teil deinen Link – wer ihn öffnet, taucht dieselben Fragen. Schicken sie ihren Link zurück, landen sie in deiner Rangliste."
        : "Noch keine Freunde hier. Teil den Link – sobald jemand getaucht ist und seinen Link zurückschickt, steht er hier.";
    }
    $("rangVergleich").classList.toggle("versteckt", !mehrere);
  }

  function teiltext() {
    const m = K.meter(summe(S.antworten));
    const emo = S.antworten.map(a => K.STUFEN[a.stufe].emoji).join("");
    const erg = K.ergebnisse(S.g);
    const stand = erg.length >= 2
      ? "\n" + erg.slice(0, 6).map(p => `${platzText(p)} ${p.n || "Ich"} ${fmt(p.m)}`).join(" · ") + (erg.length > 6 ? " …" : "")
      : "";
    if (S.modus === "tag") {
      return `KRILLIARDE #${S.nr} · ${fmt(m)}\n${emo}\n${K.zone(m).name} erreicht 🌊${stand}\nTauch mit und vergleich dich:\n${K.link(S.g)}`;
    }
    return `⚔️ KRILLIARDE-Duell · ${K.ich().name}: ${fmt(m)}\n${emo}${stand}\nSchaffst du mehr?\n${K.link(S.g)}`;
  }

  async function teilen() {
    if (!brauchName("ergName", "teilenMeldung")) return;
    if (S.modus === "endlos") {
      // Endlos-Runde wird zum Duell: gleiche Fragen, dein Ergebnis legt vor
      const g = K.neuesDuell(S.fragen, { antworten: S.antworten, fertig: true, offen: -1 });
      Object.assign(S, { modus: "duell", g, key: K.fortschrittKey(g) });
      ergebnis();
    }
    if (S.modus === "duell") K.merkeGruppe(S.g, { geteilt: true });
    await teileText(teiltext(), $("teilenMeldung"));
  }

  async function teileText(txt, el) {
    const touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (navigator.share && touch) {
      try { await navigator.share({ text: txt }); el.textContent = "Geteilt! 🦐"; return; } catch (e) {
        if (e && e.name === "AbortError") { el.textContent = ""; return; }
      }
    }
    let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove();
    }
    el.innerHTML = ok ? "Kopiert! Ab damit in den Gruppenchat 🦐"
      : `Kopieren ging nicht – hier zum Selbstkopieren:<textarea class="kopierfeld" readonly>${esc(txt)}</textarea>`;
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  /* ---------------- Verdrahtung ---------------- */
  $("btnTag").addEventListener("click", starteTag);
  $("btnDuell").addEventListener("click", neuesDuell);
  $("btnEndlos").addEventListener("click", starteEndlos);
  $("duellListe").addEventListener("click", ev => {
    const b = ev.target.closest("[data-g]");
    if (b && K.istGruppe(b.dataset.g)) lobby(b.dataset.g);
  });
  $("btnDuellStart").addEventListener("click", duellStarten);
  $("btnDuellEinladen").addEventListener("click", duellEinladen);
  $("btnDuellHome").addEventListener("click", startseite);
  $("nameDuell").addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); duellStarten(); } });
  $("nameDuell").addEventListener("change", () => K.setzeName($("nameDuell").value));
  $("ergName").addEventListener("change", () => { K.setzeName($("ergName").value); if (S && S.g) rangliste(); });
  $("btnNochmal").addEventListener("click", () => (S && S.modus === "duell" ? neuesDuell() : starteEndlos()));
  $("btnHome").addEventListener("click", startseite);
  $("antwortForm").addEventListener("submit", absenden);
  $("btnPassen").addEventListener("click", () => { if (timer) beantwortet(null); });
  $("btnWeiter").addEventListener("click", weiter);
  $("btnTeilen").addEventListener("click", teilen);
  $("btnRegeln").addEventListener("click", () => { $("regelnLegende").innerHTML = legendeHTML(); $("regeln").showModal(); });
  $("btnRegelnZu").addEventListener("click", () => $("regeln").close());
  $("toast").addEventListener("click", () => $("toast").classList.add("versteckt"));
  document.addEventListener("keydown", ev => {
    if (ev.key === "Enter" && !$("aufloesung").classList.contains("versteckt") && !$("spiel").classList.contains("versteckt")) {
      ev.preventDefault(); weiter();
    }
  });

  /* ---------------- Los geht's ---------------- */
  K.init();
  if (linkKaputt) {
    startseite();
    toast("Der Link ist leider kaputt oder unvollständig 🫧");
  } else if (empfang) {
    const wer = empfang.neu.length ? namensListe(empfang.neu) : "";
    const st = speicher.lies(K.fortschrittKey(empfang.g));
    const fertig = !!(st && st.fertig);
    if (fertig) {
      starteRunde(empfang.g);
      toast(wer ? `Rangliste aktualisiert – ${wer} ${empfang.neu.length === 1 ? "ist" : "sind"} jetzt dabei!` : "Rangliste ist auf dem neuesten Stand.");
    } else if (K.istTag(empfang.g)) {
      startseite();
      if (wer) toast(`${wer} ${empfang.neu.length === 1 ? "war" : "waren"} schon tauchen. Jetzt du – danach siehst du, wer tiefer war!`);
    } else {
      lobby(empfang.g);
    }
  } else {
    startseite();
  }
  K._ui = { starteTag, starteEndlos, starteRunde, lobby, neuesDuell, zustand: () => S }; // für Tests
})(window.K);
