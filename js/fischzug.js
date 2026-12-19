/* =========================================================================
   KRILLIARDE – Fischzug (Krillmirade: Goldrausch)
   Eine Frage, 60 Sekunden, so viele verschiedene Antworten wie möglich. Jede Antwort zählt einmal
   und bringt so viel wie im Hauptspiel (Plankton +100 … Krill +1.000). Wer mag, schickt sein Ergebnis
   als Link weiter: Der Empfänger bekommt dieselbe Frage und sieht danach, wer mehr geholt hat.

   Speicher-Schlüssel `fischzug`: { v: 1, meer|mine: { n: Runden, m: bester Stand, a: meiste Antworten,
                                                      q: { Frage-ID: [Stand, Antworten] } } }
   Der obere Teil kommt ohne Browser aus (Tests in tools/test.js), der untere baut die Oberfläche.
   Meldet am Ende das Ereignis „fischzug“ (für Erfolge und Sammlung im Logbuch).
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  const SCHLUESSEL = "fischzug";
  const SEKUNDEN = 60;
  const WELTEN = ["meer", "mine"];
  const MIN_ANTWORTEN = 40;      // Fragen mit kleineren Listen sind nach ein paar Antworten leergefischt
  const MAX_STAND = 500000, MAX_ANZAHL = 999;

  const TEXTE = {
    meer: {
      name: "Fischzug", icon: "🎣", los: "Netz auswerfen!", rein: "Ins Netz ↵", aufhoeren: "Netz einholen",
      wo: "im Netz", fang: "Dein Fang", getan: "gefischt",
      leer: "Das Netz blieb leer. Nächstes Mal beißt was an.", doppelt: "Zappelt schon im Netz!", mehr: "Das schwamm auch noch herum",
      sieg: "Du hast mehr gefischt!", niederlage: n => `${n} hat mehr gefischt.`,
      unbekannt: ["Kenn ich nicht – weiter!", "Das Sonar findet nix.", "Laut meiner Liste gibt's das nicht.", "Daneben. Nächster Wurf!"]
    },
    mine: {
      name: "Goldrausch", icon: "💰", los: "Loshacken!", rein: "Abbauen ↵", aufhoeren: "Schicht beenden",
      wo: "in der Lore", fang: "Deine Ausbeute", getan: "geschürft",
      leer: "Die Lore blieb leer. Nächstes Mal glitzert was.", doppelt: "Liegt schon in der Lore!", mehr: "Das steckte auch noch im Stein",
      sieg: "Du hast mehr geschürft!", niederlage: n => `${n} hat mehr geschürft.`,
      unbekannt: ["Kenn ich nicht – weiter!", "Nur Bruchstein gefunden.", "Laut meiner Liste gibt's das nicht.", "Da war nix im Block."]
    }
  };
  const texte = weltId => TEXTE[weltId === "mine" ? "mine" : "meer"];

  const objekt = x => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
  const zahl = (x, max) => { x = Number(x); return isFinite(x) && x > 0 ? Math.min(Math.floor(x), max) : 0; };

  /* ---------------- Speicher ---------------- */
  function saeubere(roh) {
    roh = objekt(roh);
    const s = { v: 1 };
    WELTEN.forEach(w => {
      const r = objekt(roh[w]), x = { n: zahl(r.n, 1e7), m: zahl(r.m, MAX_STAND), a: zahl(r.a, MAX_ANZAHL), q: {} };
      Object.keys(objekt(r.q)).slice(0, 5000).forEach(id => {
        const v = r.q[id];
        if (/^[a-z0-9]{1,16}$/.test(id) && Array.isArray(v)) x.q[id] = [zahl(v[0], MAX_STAND), zahl(v[1], MAX_ANZAHL)];
      });
      s[w] = x;
    });
    return s;
  }
  const stand = () => saeubere(K.speicher.lies(SCHLUESSEL));

  /* ---------------- Ein Lauf ---------------- */
  // Zufallsfrage mit genug Antworten. Zuerst kommen Fragen dran, die noch nie im Fischzug waren.
  function waehleFrage(weltId, r, zuletzt) {
    r = r || Math.random;
    const pool = K.pool(weltId, K.aktuelleVersion(weltId));
    let kand = pool.filter(f => f.eintraege.length >= MIN_ANTWORTEN);
    if (kand.length < 10) kand = pool.filter(f => f.eintraege.length >= 20);
    if (!kand.length) kand = pool;
    const gespielt = stand()[weltId === "mine" ? "mine" : "meer"].q;
    const neu = kand.filter(f => !gespielt[f.id] && !(zuletzt && zuletzt.has(f.id)));
    const frisch = neu.length ? neu : kand.filter(f => !(zuletzt && zuletzt.has(f.id)));
    const l = frisch.length ? frisch : kand;
    return l[Math.floor(r() * l.length)];
  }
  function neuerLauf(frage) {
    return { frage, welt: frage.welt === "mine" ? "mine" : "meer", funde: [], gesehen: new Set(), daneben: [] };
  }
  const meter = lauf => K.meter(lauf.funde.reduce((s, f) => s + K.STUFEN[f.stufe].pts, 0));

  // Eintrag ins Netz legen (einmal pro Antwort)
  function nimm(lauf, eintrag, eingabe, korrigiert) {
    if (lauf.gesehen.has(eintrag.nr)) return { art: "doppelt", eintrag };
    lauf.gesehen.add(eintrag.nr);
    const fund = { anzeige: eintrag.anzeige, stufe: eintrag.stufe, eingabe: String(eingabe || ""), korrigiert: !!korrigiert };
    lauf.funde.push(fund);
    return { art: "neu", eintrag, fund };
  }
  // Eingabe prüfen: { art: "neu" | "doppelt" | "leer" | "buchstabe" | "fast" | "unbekannt", … }
  function wirf(lauf, eingabe) {
    const r = K.pruefe(lauf.frage, eingabe);
    if (r.ok) return nimm(lauf, r.eintrag, eingabe, r.tippfehler);
    if (r.grund === "unbekannt" || r.grund === "fast") lauf.daneben.push(String(eingabe || ""));
    return { art: r.grund, vorschlag: r.vorschlag || null };
  }
  // „Meintest du …?“ angenommen: zählt als Antwort und nicht mehr als Fehlversuch
  function nimmVorschlag(lauf, eintrag, eingabe) {
    const i = lauf.daneben.lastIndexOf(String(eingabe || ""));
    if (i >= 0) lauf.daneben.splice(i, 1);
    return nimm(lauf, eintrag, eingabe, true);
  }
  // Was man hätte holen können: bis zu drei der seltensten und drei aus der Stufe darunter
  function verpasst(lauf, r) {
    const frei = lauf.frage.eintraege.filter(e => !lauf.gesehen.has(e.nr));
    const krill = frei.filter(e => e.stufe === "krill").slice(0, 3);
    const tief = K._intern.mische(frei.filter(e => e.stufe === "tief"), r || Math.random).slice(0, 3);
    return krill.concat(tief);
  }

  // Lauf ins Logbuch des Modus eintragen; sagt, ob es ein Rekord war
  function verbuche(lauf) {
    const s = stand(), W = s[lauf.welt], m = meter(lauf), a = lauf.funde.length;
    const alt = W.q[lauf.frage.id] || null;
    const info = { m, a, erste: W.n === 0, rekord: W.n > 0 && m > W.m, vorher: alt ? { m: alt[0], a: alt[1] } : null };
    W.n++;
    if (m > W.m) W.m = m;
    if (a > W.a) W.a = a;
    if (!alt || m > alt[0]) W.q[lauf.frage.id] = [m, a];
    K.speicher.schreib(SCHLUESSEL, s);
    return info;
  }

  /* ---------------- Herausforderung per Link ---------------- */
  function link(d) {
    const daten = { v: 1, w: d.welt, q: d.frageId, n: K._duellIntern.sauber(d.name, 20), m: d.m, a: d.a };
    return K.basisUrl() + "?f=" + K._duellIntern.b64(JSON.stringify(daten));
  }
  // gibt { welt, frage, name, m, a } zurück oder null, wenn der Link kaputt ist
  function liesLink(code) {
    let d;
    try { d = JSON.parse(K._duellIntern.unb64(code)); } catch (e) { return null; }
    if (!d || d.v !== 1 || !WELTEN.includes(d.w) || typeof d.q !== "string" || !/^[a-z0-9]{1,10}$/.test(d.q)) return null;
    K.init();
    const frage = K.NACH_ID.get(d.q);
    if (!frage || frage.welt !== d.w) return null;
    if (!Number.isInteger(d.m) || d.m < 0 || d.m > MAX_STAND || !Number.isInteger(d.a) || d.a < 0 || d.a > MAX_ANZAHL) return null;
    return { welt: d.w, frage, name: K._duellIntern.sauber(d.n, 20) || "Jemand", m: d.m, a: d.a };
  }

  K.fischzug = { SEKUNDEN, texte, stand, saeubere, waehleFrage, neuerLauf, wirf, nimmVorschlag, meter, verpasst, verbuche, link, liesLink };
  K.speicherFormate = K.speicherFormate || {};
  K.speicherFormate[SCHLUESSEL] = saeubere;

  /* =======================================================================
     Oberfläche (nur im Browser)
     ======================================================================= */
  if (typeof document === "undefined") return;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = K.G;
  const ton = (name, w) => { try { G.ton(name, w); } catch (e) { /* stumm */ } };
  const MAX_M = 7000; // so tief reicht der Hintergrund

  // Link mit Herausforderung? Merken, bevor der Kern die Adresse aufräumt.
  let wartenderLink = null;
  try { wartenderLink = new URLSearchParams(location.search).get("f"); } catch (e) { wartenderLink = null; }

  /* ---------------- Aufbau ---------------- */
  const sektion = document.createElement("section");
  sektion.id = "fischzug";
  sektion.className = "screen versteckt";
  sektion.innerHTML = `
    <header class="hud versteckt" id="fzHud">
      <div class="tiefe"><span class="tiefe-zahl" id="fzMeter"></span><span class="tiefe-zone" id="fzZone"></span></div>
      <div class="fortschritt"><span id="fzZahl"></span></div>
    </header>
    <div class="karte fz-karte" id="fzKarte">
      <div id="fzLobby" class="fz-mitte">
        <div class="kat" id="fzKopf"></div>
        <h2 class="duell-titel" id="fzTitel"></h2>
        <p class="duell-text" id="fzText"></p>
        <div class="fz-best" id="fzBest"></div>
        <button id="fzStart" class="btn primaer" type="button"></button>
        <button id="fzHome" class="btn link" type="button">Zur Startseite</button>
      </div>
      <div id="fzLauf" class="versteckt">
        <div class="kat" id="fzKat"></div>
        <h2 class="frage" id="fzFrage"></h2>
        <div class="luft" aria-hidden="true"><div class="luft-balken" id="fzBalken"></div></div>
        <div class="luft-text"><span>Zeit</span><span id="fzSek"></span></div>
        <form id="fzForm" autocomplete="off">
          <input id="fzEingabe" class="fz-eingabe" type="text" inputmode="text" autocomplete="off" autocorrect="off"
                 autocapitalize="off" spellcheck="false" placeholder="Antwort, Enter, nächste …" aria-label="Deine Antwort">
          <button class="btn primaer" type="submit" id="fzRein"></button>
        </form>
        <div class="meldung" id="fzMeldung" aria-live="polite"></div>
        <ul class="fz-fang" id="fzFang"></ul>
        <button id="fzAufhoeren" class="btn link klein" type="button"></button>
      </div>
      <div id="fzEnde" class="fz-mitte versteckt">
        <div class="erg-titel" id="fzETitel"></div>
        <div class="fz-efrage" id="fzEFrage"></div>
        <div class="erg-tiefe" id="fzEMeter"></div>
        <div class="erg-zone" id="fzEZahl"></div>
        <div class="fz-abz" id="fzEAbz"></div>
        <div id="fzEGegner"></div>
        <div class="fz-gruppen" id="fzEFang"></div>
        <div class="aufl-tiefer" id="fzEMehr"></div>
        <div id="fzEExtras"></div>
        <label class="name-zeile">Dein Name
          <input id="fzName" type="text" maxlength="20" autocomplete="nickname" spellcheck="false" placeholder="z. B. Lena">
        </label>
        <button id="fzTeilen" class="btn primaer" type="button">⚔️ Freunde herausfordern</button>
        <div class="meldung" id="fzTeilMeldung" aria-live="polite"></div>
        <div class="erg-knoepfe">
          <button id="fzNochmal" class="btn" type="button">Nochmal mit neuer Frage</button>
          <button id="fzEHome" class="btn link" type="button">Zur Startseite</button>
        </div>
      </div>
    </div>`;
  document.getElementById("app").appendChild(sektion);

  /* ---------------- Zustand ---------------- */
  let weltId = "meer";      // Welt des angezeigten Fischzugs
  let gegner = null;        // { name, m, a, frage } aus einem Link
  let lauf = null;          // läuft gerade oder ist eben zu Ende gegangen
  let timer = null, ende = 0, letzteSek = 99;
  let vorschlag = null;     // { eintrag, eingabe } für „Meintest du …?“
  const zuletzt = new Set(); // in dieser Sitzung schon gespielte Fragen

  const T = () => texte(weltId);
  const fmt = m => K.ui.fmt(m, weltId);
  const stufe = s => K.ui.stufe(s, weltId);
  const sichtbar = () => !sektion.classList.contains("versteckt");

  function zeige(teil) {
    ["start", "duell", "spiel", "ergebnis"].forEach(id => $(id).classList.add("versteckt"));
    sektion.classList.remove("versteckt");
    ["fzLobby", "fzLauf", "fzEnde"].forEach(id => $(id).classList.toggle("versteckt", id !== teil));
    $("fzHud").classList.toggle("versteckt", teil !== "fzLauf");
    window.scrollTo(0, 0);
  }
  function verlasse() {
    stoppeTimer();
    lauf = null; gegner = null;
    sektion.classList.add("versteckt");
  }
  // Der Kern zeigt wieder etwas Eigenes: unser Bildschirm muss weg (auch wenn wir nicht selbst gegangen sind)
  ["start", "frage", "ergebnis"].forEach(name => K.an(name, () => { if (sichtbar()) verlasse(); }));

  /* ---------------- Lobby ---------------- */
  function oeffne(opt) {
    stoppeTimer();
    opt = opt || {};
    gegner = opt.gegner || null;
    weltId = K.ui.welt();
    lauf = null;
    const t = T(), s = stand()[weltId];
    K.ui.setzeTiefe(0);
    $("fzKopf").textContent = `${t.icon} ${t.name}`;
    $("fzStart").textContent = t.los;
    if (gegner) {
      const alt = s.q[gegner.frage.id];
      $("fzTitel").textContent = `${gegner.name} fordert dich heraus!`;
      $("fzText").innerHTML = `${esc(gegner.name)} hat in ${SEKUNDEN} Sekunden <b>${gegner.a} ${gegner.a === 1 ? "Antwort" : "Antworten"}</b> ${t.getan}: <b>${esc(fmt(gegner.m))}</b>.<br>
        Thema: <b>${esc(gegner.frage.kat)}</b>. Die Frage siehst du erst, wenn die Zeit läuft.`;
      $("fzBest").innerHTML = alt ? `Die Frage hattest du schon einmal: ${esc(fmt(alt[0]))} mit ${alt[1]} ${alt[1] === 1 ? "Antwort" : "Antworten"}.` : "";
    } else {
      $("fzTitel").textContent = `Eine Frage, ${SEKUNDEN} Sekunden`;
      $("fzText").innerHTML = `Nenn so viele Antworten, wie dir einfallen. Jede zählt nur einmal. Je seltener sie ist, desto mehr bringt sie – wie im Hauptspiel.`;
      $("fzBest").innerHTML = s.n
        ? `Dein Rekord: <b>${esc(fmt(s.m))}</b> · meiste Antworten: <b>${s.a}</b> · Runden: ${s.n}`
        : "";
    }
    zeige("fzLobby");
    $("fzStart").focus();
  }

  /* ---------------- Lauf ---------------- */
  function starte() {
    const frage = gegner ? gegner.frage : waehleFrage(weltId, null, zuletzt);
    if (!frage) return K.ui.startseite();
    zuletzt.add(frage.id);
    lauf = neuerLauf(frage);
    vorschlag = null;
    const t = T();
    $("fzKat").textContent = `${t.icon} ${t.name} · ${frage.kat}`;
    $("fzFrage").innerHTML = esc(frage.text).replace(/„[^“]{1,24}“/g, m => `<span class="nw">${m}</span>`);
    $("fzRein").textContent = t.rein;
    $("fzAufhoeren").textContent = t.aufhoeren;
    $("fzFang").innerHTML = "";
    $("fzFang").setAttribute("aria-label", t.fang);
    $("fzMeldung").textContent = "";
    const inp = $("fzEingabe");
    inp.value = "";
    zeichneHud(0, 0);
    zeige("fzLauf");
    const karte = $("fzKarte");
    karte.classList.remove("rein"); void karte.offsetWidth; karte.classList.add("frage-karte", "rein");
    setTimeout(() => inp.focus(), 30);
    ton("klick", weltId);
    starteTimer();
  }

  function zeichneHud(alt, neu) {
    G.zaehle($("fzMeter"), alt, neu, 500, x => K.ui.hudText(x));
    $("fzZone").textContent = K.ui.zone(Math.min(neu, MAX_M), weltId).name;
    const n = lauf ? lauf.funde.length : 0;
    $("fzZahl").innerHTML = `${n} ${n === 1 ? "Antwort" : "Antworten"}<span class="fz-wo"> ${esc(T().wo)}</span>`;
    K.ui.setzeTiefe(Math.min(neu, MAX_M), lauf ? lauf.funde.map(f => f.stufe) : []);
  }

  function starteTimer() {
    stoppeTimer();
    letzteSek = 99;
    ende = performance.now() + SEKUNDEN * 1000;
    const balken = $("fzBalken"), sek = $("fzSek");
    function tick(now) {
      const rest = Math.max(0, ende - now), anteil = rest / (SEKUNDEN * 1000);
      balken.style.transform = `scaleX(${anteil})`;
      const knapp = rest < 10000;
      balken.classList.toggle("knapp", knapp);
      document.body.classList.toggle("knapp", knapp && rest > 0);
      const s = Math.ceil(rest / 1000);
      if (s !== letzteSek) {
        letzteSek = s;
        sek.textContent = s;
        if (s <= 5 && s > 0) { ton("tick", weltId); sek.classList.remove("fz-puls"); void sek.offsetWidth; sek.classList.add("fz-puls"); }
      }
      if (rest <= 0) { timer = null; return fertig(); }
      timer = requestAnimationFrame(tick);
    }
    timer = requestAnimationFrame(tick);
  }
  function stoppeTimer() {
    if (timer) cancelAnimationFrame(timer);
    timer = null;
    document.body.classList.remove("knapp");
  }

  function meldung(html) { $("fzMeldung").innerHTML = html; }
  function wackle() {
    const inp = $("fzEingabe");
    inp.classList.remove("fz-wackeln"); void inp.offsetWidth; inp.classList.add("fz-wackeln");
    inp.select();
  }

  function absenden(ev) {
    ev.preventDefault();
    if (!timer || !lauf) return;
    const inp = $("fzEingabe");
    // „Meintest du …?“ steht da und die Eingabe ist unverändert: nochmal Enter übernimmt den Vorschlag
    if (vorschlag && vorschlag.eingabe === inp.value) return gefangen(nimmVorschlag(lauf, vorschlag.eintrag, vorschlag.eingabe));
    vorschlag = null;
    const r = wirf(lauf, inp.value);
    if (r.art === "neu" || r.art === "doppelt") return gefangen(r);
    const t = T();
    let txt = esc(t.unbekannt[Math.floor(Math.random() * t.unbekannt.length)]);
    if (r.art === "leer") txt = "Erst was eintippen 😉";
    if (r.art === "buchstabe") txt = `Muss mit „${esc(lauf.frage.buchstabe)}“ anfangen!`;
    if (r.art === "fast") {
      txt = `Fast! Meintest du <button type="button" class="vorschlag" id="fzVorschlag">${esc(r.vorschlag.anzeige)}</button>? <small class="hinweis">(nochmal ↵ übernimmt)</small>`;
      vorschlag = { eintrag: r.vorschlag, eingabe: inp.value };
    }
    meldung(txt);
    ton("falsch", weltId);
    wackle();
  }

  function gefangen(r) {
    vorschlag = null;
    const inp = $("fzEingabe");
    if (r.art === "doppelt") {
      meldung(`${esc(T().doppelt)} <small class="hinweis">(${esc(r.eintrag.anzeige)})</small>`);
      ton("falsch", weltId);
      return wackle();
    }
    const f = r.fund, s = stufe(f.stufe), plus = K.meter(K.STUFEN[f.stufe].pts);
    const neu = meter(lauf), alt = neu - plus;
    inp.value = "";
    inp.focus();
    // Netz: neueste Antwort vorn
    const li = document.createElement("li");
    li.className = "fz-chip";
    li.style.setProperty("--sf", s.farbe);
    li.innerHTML = `<span class="fz-emo" aria-hidden="true">${s.emoji}</span><span class="fz-wort">${esc(f.anzeige)}</span><small>+${plus.toLocaleString("de-DE")}</small>`;
    $("fzFang").prepend(li);
    meldung(`<span style="color:${s.farbe}">${s.emoji} ${esc(K.ui.stufeName(f.stufe, weltId))}</span> · +${esc(fmt(plus))}` +
      (f.korrigiert ? ` <small class="hinweis">✏️ ${esc(f.eingabe.trim())} → ${esc(f.anzeige)}</small>` : ""));
    const zoneVorher = K.ui.zone(Math.min(alt, MAX_M), weltId);
    zeichneHud(alt, neu);
    const zoneJetzt = K.ui.zone(Math.min(neu, MAX_M), weltId);
    if (zoneJetzt !== zoneVorher && G.zonenwechsel) { try { G.zonenwechsel(zoneJetzt, weltId); } catch (e) { /* nur Schau */ } }
    ton("stufe:" + f.stufe, weltId);
    if (!G.ruhig) {
      try {
        const selten = f.stufe === "rar" || f.stufe === "tief" || f.stufe === "krill";
        G.explosionAm(li, { n: f.stufe === "krill" ? 60 : selten ? 24 : 10, farben: [s.farbe, "#ffffff"], art: weltId === "mine" ? "brocken" : "konfetti", kraft: selten ? 1 : .7 });
        if (f.stufe === "krill") { G.wackeln(9); G.blitz(weltId === "mine" ? "rgba(109,255,158,.4)" : "rgba(255,209,102,.45)"); }
      } catch (e) { /* nur Schau */ }
    }
  }

  /* ---------------- Ende ---------------- */
  function fertig() {
    // wer vorher aufhört, bekommt die Zeit angezeigt, die er wirklich gebraucht hat
    const gebraucht = Math.min(SEKUNDEN, Math.max(1, Math.round(SEKUNDEN - Math.max(0, ende - performance.now()) / 1000)));
    stoppeTimer();
    if (!lauf) return;
    const l = lauf, t = T(), info = verbuche(l);
    const m = info.m, a = info.a;
    K.ui.setzeTiefe(Math.min(m, MAX_M), l.funde.map(f => f.stufe));
    $("fzETitel").textContent = `${t.icon} ${t.name} · ${l.frage.kat}`;
    $("fzEFrage").textContent = l.frage.text;
    G.zaehle($("fzEMeter"), 0, m, 1200, x => `${x.toLocaleString("de-DE")}<small> ${esc(K.welt(weltId).einheit)}</small>`);
    $("fzEZahl").innerHTML = a ? `<b>${a} ${a === 1 ? "Antwort" : "Antworten"}</b> in ${gebraucht} Sekunden` : esc(t.leer);
    // Abzeichen
    const abz = [];
    if (info.rekord) abz.push("🏅 Neuer Rekord!");
    else if (info.vorher && m > info.vorher.m) abz.push(`📈 Besser als beim letzten Mal (${fmt(info.vorher.m)})`);
    $("fzEAbz").innerHTML = abz.map(x => `<span class="pf-abz pf-rekord">${esc(x)}</span>`).join("");
    // Vergleich mit dem, der herausgefordert hat
    let gewonnen = false;
    if (gegner) {
      const leute = [{ n: "Du", m, a, ich: true }, { n: gegner.name, m: gegner.m, a: gegner.a, ich: false }].sort((x, y) => y.m - x.m || (x.ich ? -1 : 1));
      const gleich = m === gegner.m;
      gewonnen = m > gegner.m;
      $("fzEGegner").innerHTML = `<div class="rang-box"><div class="sieger">${gleich ? "🤝 Gleichstand!" : gewonnen ? "🏆 " + esc(t.sieg) : "🏆 " + esc(t.niederlage(gegner.name))}</div>
        <ol class="rang">${leute.map((p, i) => `<li class="${p.ich ? "ich" : ""}" style="--i:${i}"><span class="platz">${gleich ? "🤝" : i ? "🥈" : "🥇"}</span>
          <span class="wer">${esc(p.n)}</span><span class="meter">${esc(fmt(p.m))}</span><span class="emo">${p.a} ${p.a === 1 ? "Antwort" : "Antworten"}</span></li>`).join("")}</ol></div>`;
    } else $("fzEGegner").innerHTML = "";
    // Fang nach Stufen, das Seltenste oben
    $("fzEFang").innerHTML = K.REIHENFOLGE.map(st => {
      const liste = l.funde.filter(f => f.stufe === st);
      if (!liste.length) return "";
      const s = stufe(st);
      return `<div class="fz-gruppe" style="--sf:${s.farbe}"><div class="fz-gkopf"><span>${s.emoji} ${esc(K.ui.stufeName(st, weltId))}</span><span>${liste.length}× +${esc(fmt(K.meter(K.STUFEN[st].pts)))}</span></div>
        <div class="fz-gliste">${liste.map(f => `<span class="fz-chip">${esc(f.anzeige)}</span>`).join("")}</div></div>`;
    }).join("");
    const mehr = verpasst(l);
    $("fzEMehr").innerHTML = mehr.length ? `${esc(t.mehr)}: <b>${mehr.map(e => esc(e.anzeige)).join("</b>, <b>")}</b>` : "";
    // Alle Antworten ansehen (js/extras.js) und nicht erkannte Eingaben merken (js/vermisst.js)
    const extras = $("fzEExtras");
    extras.innerHTML = "";
    if (K.extras && K.extras.zeigeAlleAntworten) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "ex-alle fz-alle";
      b.textContent = `Alle ${l.frage.eintraege.length} Antworten ansehen`;
      b.addEventListener("click", () => K.extras.zeigeAlleAntworten(l.frage, weltId, l.funde.map(f => ({ anzeige: f.anzeige, stufe: f.stufe }))));
      extras.appendChild(b);
    }
    if (K.vermisst && K.vermisst.kasten) {
      const box = K.vermisst.kasten(l.frage, l.daneben, null);
      if (box) extras.appendChild(box);
    }
    $("fzName").value = K.ich().name;
    $("fzTeilMeldung").textContent = "";
    $("fzTeilen").textContent = gegner ? "⚔️ Ergebnis zurückschicken" : "⚔️ Freunde herausfordern";
    zeige("fzEnde");
    K.melde("fischzug", { welt: weltId, frage: l.frage, funde: l.funde, meter: m, anzahl: a, rekord: info.rekord, erste: info.erste, gewonnen });
    setTimeout(() => {
      if (!sichtbar()) return;
      if (gewonnen || info.rekord) {
        ton(gewonnen ? "sieg" : "rekord", weltId);
        if (!G.ruhig) G.explosion(window.innerWidth / 2, window.innerHeight * .25, { n: 90, farben: ["#ffd166", "#6dff9e", "#5ee6e0", "#ff7bd5", "#ffffff"], art: "konfetti", kraft: 1.2 });
      } else ton(a ? "ergebnis" : "nix", weltId);
    }, 300);
  }

  async function teilen() {
    if (!lauf) return;
    const name = K.setzeName($("fzName").value);
    $("fzName").value = name;
    if (!name) {
      $("fzTeilMeldung").textContent = "Trag erst deinen Namen ein – sonst weiß keiner, wer da herausfordert.";
      $("fzName").focus();
      return ton("falsch", weltId);
    }
    ton("klick", weltId);
    const t = T(), m = meter(lauf), a = lauf.funde.length;
    const emo = lauf.funde.slice(0, 24).map(f => stufe(f.stufe).emoji).join("") + (a > 24 ? "…" : "");
    const txt = `${t.icon} ${K.welt(weltId).logo}-${t.name} · ${name}: ${a} ${a === 1 ? "Antwort" : "Antworten"} in ${SEKUNDEN} Sekunden, ${fmt(m)}\n${emo}\nThema: ${lauf.frage.kat}. Schaffst du mehr?\n` +
      link({ welt: weltId, frageId: lauf.frage.id, name, m, a });
    await K.ui.teileText(txt, $("fzTeilMeldung"));
  }

  /* ---------------- Verdrahtung ---------------- */
  $("fzStart").addEventListener("click", starte);
  $("fzForm").addEventListener("submit", absenden);
  $("fzMeldung").addEventListener("click", ev => {
    if (ev.target.id === "fzVorschlag" && timer && lauf && vorschlag) gefangen(nimmVorschlag(lauf, vorschlag.eintrag, vorschlag.eingabe));
  });
  $("fzAufhoeren").addEventListener("click", () => { if (timer) fertig(); });
  $("fzTeilen").addEventListener("click", teilen);
  $("fzName").addEventListener("change", () => K.setzeName($("fzName").value));
  $("fzNochmal").addEventListener("click", () => { gegner = null; weltId = K.ui.welt(); starte(); });
  const heim = () => { ton("klick", weltId); K.ui.startseite(); };
  $("fzHome").addEventListener("click", heim);
  $("fzEHome").addEventListener("click", heim);

  /* ---------------- Kachel auf der Startseite ---------------- */
  let kachel = null;
  function beschrifteKachel() {
    if (!kachel) return;
    const w = K.ui && K.ui.welt ? K.ui.welt() : document.body.dataset.welt, t = texte(w), s = stand();
    const neu = !s.meer.n && !s.mine.n;
    kachel.innerHTML = `<span class="se-ico" aria-hidden="true">${t.icon}</span><span class="se-txt">${t.name}</span>${neu ? '<span class="neu fz-neu">NEU</span>' : ""}`;
    kachel.setAttribute("aria-label", `${t.name}: eine Frage, ${SEKUNDEN} Sekunden, so viele Antworten wie möglich`);
  }
  (function baueKachel() {
    const host = $("startExtras");
    if (!host || $("btnFischzug")) return;
    kachel = document.createElement("button");
    kachel.type = "button"; kachel.id = "btnFischzug"; kachel.className = "btn";
    kachel.addEventListener("click", () => { ton("klick", K.ui.welt()); oeffne(); });
    host.appendChild(kachel);
  })();
  // Logbuch: eine Zeile je Welt, sobald dort eine Runde gespielt ist
  K.an("logbuch", d => {
    const host = d && d.host;
    if (!host) return;
    let el = host.querySelector(".fz-logbuch");
    if (!el) { el = document.createElement("div"); el.className = "fz-logbuch"; host.prepend(el); }
    const st = stand();
    el.innerHTML = WELTEN.filter(w => st[w].n).map(w => {
      const t = texte(w), x = st[w];
      return `<p><span aria-hidden="true">${t.icon}</span> <b>${esc(t.name)}</b> · Rekord <b>${esc(K.ui.fmt(x.m, w))}</b> · meiste Antworten <b>${x.a}</b> · ${x.n} ${x.n === 1 ? "Runde" : "Runden"}</p>`;
    }).join("");
    el.hidden = !el.innerHTML;
  });

  K.an("welt", beschrifteKachel);
  K.an("skin", beschrifteKachel);

  // Erste Startseite nach dem Laden: Wartet ein Herausforderungs-Link? Dann geht es direkt in die Lobby.
  K.an("start", () => {
    beschrifteKachel();
    if (wartenderLink == null) return;
    const code = wartenderLink;
    wartenderLink = null;
    try { history.replaceState(null, "", location.pathname); } catch (e) { /* egal */ }
    setTimeout(async () => {
      const g = liesLink(code);
      if (!g) return K.ui.toast("Der Link ist leider kaputt oder unvollständig 🫧");
      await K.ui.setzeWelt(g.welt, false);
      oeffne({ gegner: g });
    }, 0);
  });

  K.fischzug.oeffne = oeffne;
})(window.K);
