/* =========================================================================
   KRILLIARDE / KRILLMIRADE – Oberfläche
   ========================================================================= */
(function (K) {
  "use strict";
  const $ = id => document.getElementById(id);
  const G = K.G;
  const SK = K.Skins;
  const speicher = K.speicher;

  /* ---------------- Welt ---------------- */
  let welt = "meer";                       // gerade angezeigte Welt
  const W = () => K.welt(welt);
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const TX = () => SK.text(welt);            // Texte der Welt, vom Skin überschrieben
  const zone = m => SK.zone(m, welt);
  const st = (stufe, weltId) => K.welt(weltId || welt).stufen[stufe];
  const fmt = (m, weltId) => m.toLocaleString("de-DE") + " " + K.welt(weltId || welt).einheit;
  const emojis = (codes, weltId) => [...codes].map(c => st(K.stufeVonCode(c), weltId).emoji).join("");

  /* ---------------- Zustand ---------------- */
  let S = null;          // aktuelle Runde
  let timer = null;      // rAF-Handle
  let weiterSperre = 0;  // verhindert, dass ein Enter zwei Schritte macht
  let countdown = null;
  let lobbyG = null;     // Duell, das gerade in der Lobby angezeigt wird
  let letzteSekunde = 99;

  let heute = K.heuteNummer();
  const params = new URLSearchParams(location.search);
  const urlTag = parseInt(params.get("tag"), 10);
  let tagNr = urlTag >= 1 && urlTag <= heute ? urlTag : heute;
  const startWelt = K.WELTEN[params.get("welt")] ? params.get("welt") : (K.WELTEN[speicher.lies("welt")] ? speicher.lies("welt") : "meer");

  // Ergebnis-Link von Freunden? (?d=…)
  let empfang = null, linkKaputt = false, zuFrueh = null;
  if (params.has("d")) {
    empfang = K.empfange(params.get("d"));
    linkKaputt = !empfang;
    if (empfang && K.istTag(empfang.g)) {
      // Tag, der hier erst morgen beginnt (Freunde in anderer Zeitzone): Ergebnis ist gemerkt, gespielt wird erst morgen
      if (K.tagVon(empfang.g) > heute) { zuFrueh = empfang; empfang = null; }
      else tagNr = K.tagVon(empfang.g);
    }
  }
  if (params.has("d") || params.has("welt") || params.has("skin")) {
    try { history.replaceState(null, "", location.pathname + (tagNr !== heute ? "?tag=" + tagNr : "")); } catch (e) { /* egal */ }
  }

  function setzeUrl() {
    try { history.replaceState(null, "", location.pathname + (tagNr !== heute ? "?tag=" + tagNr : "")); } catch (e) { /* egal */ }
  }
  // Archiv: einen anderen Tag auf die Startseite holen (1 … heute)
  function geheZuTag(nr) {
    nr = parseInt(nr, 10);
    tagNr = nr >= 1 && nr <= heute ? nr : heute;
    setzeUrl();
    startseite();
  }

  function zeige(id) {
    ["start", "duell", "spiel", "ergebnis"].forEach(x => $(x).classList.toggle("versteckt", x !== id));
    window.scrollTo(0, 0);
  }
  function summe(antworten) { return antworten.reduce((s, a) => s + (K.STUFEN[a && a.stufe] || K.STUFEN.nix).pts, 0); }
  function namensListe(namen) {
    namen = namen.map(n => n || "Unbekannt");
    if (namen.length <= 1) return namen.join("");
    if (namen.length <= 3) return namen.slice(0, -1).join(", ") + " und " + namen[namen.length - 1];
    return namen.slice(0, 2).join(", ") + ` und ${namen.length - 2} weitere`;
  }
  const MEDAILLE = ["🥇", "🥈", "🥉"];
  const platzText = p => MEDAILLE[p.platz - 1] || p.platz + ".";
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  let toastTimer = null;
  function toast(txt) {
    const t = $("toast");
    t.textContent = txt;
    t.classList.remove("versteckt");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("versteckt"), 6000);
  }

  /* ---------------- Tiefe & Welt anwenden ---------------- */
  const MAX_M = 7000;
  function setzeTiefe(m, verlauf) {
    SK.setze(m, verlauf || []);
    const t = Math.min(1, m / MAX_M);
    document.documentElement.style.setProperty("--t", t.toFixed(4));
    document.documentElement.style.setProperty("--licht", Math.max(0, 1 - t * 4).toFixed(3));
    G.setzeTiefe(t);
  }

  function logoHTML(text) {
    return [...text].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
  }
  // Trennstellen für die langen Stufennamen, sonst passen sie am Handy nicht in den Kasten
  const trennbar = s => s.replace("Interkrillentalrakete", "Interkrillen&shy;tal&shy;rakete").replace("Langstreckenrakete", "Langstre&shy;cken&shy;rakete").replace("Wasserbombe", "Wasser&shy;bombe");
  function legendeHTML() {
    return ["plankton", "besser", "schwarm", "rar", "tief", "krill"].map(k => {
      const s = st(k);
      return `<div class="l">${G.sprite(G.spriteName(k, welt), 3)}<div><b style="color:${s.farbe}">${trennbar(esc(SK.stufeName(welt, k)))}</b><span>+${K.meter(K.STUFEN[k].pts).toLocaleString("de-DE")} ${welt === "mine" ? "Bl." : "m"}</span></div></div>`;
    }).join("");
  }
  function wendeWeltAn(id) {
    welt = id;
    speicher.schreib("welt", id);
    document.body.dataset.welt = id;
    G.setzeWelt(id);
    const w = W();
    $("logo").innerHTML = logoHTML(w.logo);
    $("logoKrill").innerHTML = G.sprite(G.logoSprite(id), 9);
    $("fusszeile").innerHTML = w.t.footer;
    wendeSkinAn();
    document.title = id === "mine" ? "Krillmirade – das inoffizielle Minecraft-Ratespiel" : "Krilliarde – das inoffizielle deutsche Tiefsee-Ratespiel";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", id === "mine" ? "#2a2119" : "#05223d");
    document.querySelectorAll(".welt-tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.welt === id)));
    K.melde("welt", { welt: id });
  }
  function wendeSkinAn() {
    const sk = SK.wende(welt), tx = TX();
    $("legende").innerHTML = legendeHTML();
    $("unterzeile").innerHTML = tx.untertitel;
    $("luftLabel").textContent = tx.luft;
    $("btnAbsenden").textContent = tx.ziel + " ↵";
    $("btnSkin").innerHTML = `🎨 Skin: <b>${sk.emoji} ${esc(sk.name)}</b>${speicher.lies("skinsGesehen") ? "" : ' <span class="neu">NEU</span>'}`;
  }

  let weltZiel = null, weltLauf = null, weltNr = 0; // Ziel einer laufenden Überblendung
  function setzeWelt(id, animiert) {
    const da = () => id === welt && document.body.dataset.welt === id;
    if (!animiert) { weltNr++; weltZiel = null; if (!da()) wendeWeltAn(id); return Promise.resolve(); } // sofort; eine laufende Überblendung stellt dann nichts mehr um
    if (weltZiel) return id === weltZiel ? weltLauf : weltLauf.then(() => setzeWelt(id, true));     // läuft schon bzw. danach nachholen
    if (da()) return Promise.resolve();
    G.ton("wechsel", id); weltZiel = id; const nr = ++weltNr;
    return weltLauf = new Promise(res => G.ueberblende(id === "mine" ? "#1c140c" : "#03162b", () => { if (nr === weltNr) { weltZiel = null; wendeWeltAn(id); } res(); }));
  }

  // Speicher gesperrt oder voll? Einmal sagen, sonst wundert man sich beim nächsten Besuch
  let speicherGesagt = false;
  function speicherHinweis() {
    if (speicherGesagt || !speicher.fluechtig || !speicher.fluechtig().length) return;
    speicherGesagt = true;
    toast("Dein Browser lässt das Spiel gerade nichts speichern. Du kannst spielen, aber beim Schließen ist dein Stand weg.");
  }

  /* ---------------- Startseite ---------------- */
  function startseite() {
    stoppeTimer();
    clearInterval(countdown);
    document.body.classList.remove("knapp");
    setzeTiefe(0);
    // Seite über Mitternacht offen gelassen? Dann auf den neuen Tag springen.
    const jetzt = K.heuteNummer();
    if (jetzt !== heute) { if (tagNr === heute) tagNr = jetzt; heute = jetzt; setzeUrl(); }
    const w = W(), tx = TX(), g = K.tagGruppe(welt, tagNr);
    const fs = K.liesFortschritt(K.fortschrittKey(g));
    const datum = K.datumVon(tagNr);
    const archiv = tagNr < heute ? " (Archiv)" : "";
    const kopf = `${tx.tag} <b>#${tagNr}</b> · ${datum}${archiv}`;
    if (fs && fs.fertig) {
      const m = K.meter(summe(fs.antworten));
      $("tagesInfo").innerHTML = `${kopf}<span class="gross">${fmt(m)}</span>schon ${tx.getan} – ${esc(zone(m).name)}`;
      $("btnTag").textContent = "Ergebnis & Rangliste";
    } else if (fs && fs.antworten && fs.antworten.length) {
      const n = fs.antworten.length + (fs.offen === fs.antworten.length ? 1 : 0);
      $("tagesInfo").innerHTML = `${kopf}<br>angefangen – ${n}/7 Fragen`;
      $("btnTag").textContent = TX().weiter;
    } else {
      $("tagesInfo").innerHTML = `${kopf}<br>7 Fragen · ${K.SEKUNDEN} Sekunden pro Frage`;
      $("btnTag").textContent = TX().los;
    }
    $("btnEndlos").textContent = TX().endlos;
    $("witz").textContent = SK.spruch(welt);
    const andere = K.ergebnisse(g).filter(p => !p.ich);
    $("tagesFreunde").innerHTML = andere.length
      ? `Schon ${tx.getan}: ` + andere.map(p => `<b>${esc(p.n)}</b> ${fmt(p.m)}`).join(" · ")
      : "";
    // ✓ an den Welt-Tabs, wenn der heutige Tagesgang dort schon erledigt ist
    document.querySelectorAll(".welt-tab").forEach(b => {
      const f = K.liesFortschritt(K.fortschrittKey(K.tagGruppe(b.dataset.welt, tagNr)));
      b.classList.toggle("erledigt", !!(f && f.fertig));
    });
    duellListe();
    zeige("start");
    speicherHinweis();
    K.melde("start", { welt, tagNr, heute });
  }

  const DUELLE_KURZ = 8;
  let alleDuelle = false; // „weitere anzeigen“ angetippt
  function duellListe() {
    const alle = K.duelle(), duelle = alleDuelle ? alle : alle.slice(0, DUELLE_KURZ);
    $("duelle").classList.toggle("versteckt", !duelle.length);
    $("duellListe").innerHTML = duelle.map(({ g, angefangen }) => {
      const erg = K.ergebnisse(g), ich = erg.find(p => p.ich), wid = K.weltVon(g);
      const namen = erg.filter(p => !p.ich).map(p => p.n);
      let status = angefangen ? "angefangen" : "noch nicht gespielt";
      if (ich) status = erg.length < 2 ? "wartet auf Freunde" : (ich.platz === 1 ? "🏆 " : "") + `Platz ${ich.platz}/${erg.length}`;
      const wer = namen.length ? "mit " + namensListe(namen) : "noch ohne Freunde";
      return `<button class="duell-zeile" type="button" data-g="${g}"><span class="d-name">${K.welt(wid).icon} ${esc(wer)}</span><span class="d-status">${status}</span></button>`;
    }).join("") + (alle.length > duelle.length ? `<button class="btn klein" type="button" data-mehr>${alle.length - duelle.length === 1 ? "1 weiteres" : (alle.length - duelle.length) + " weitere"} anzeigen</button>` : "");
  }

  /* ---------------- Duell-Lobby ---------------- */
  // opt.kats: Themenrunde (nur diese Kategorien)
  function neuesDuell(opt) {
    G.ton("klick", welt);
    lobby(K.neuesDuell(K.zufallsFragen(welt, opt), null, welt, opt && opt.kats));
  }

  async function lobby(g) {
    stoppeTimer();
    clearInterval(countdown);
    document.body.classList.remove("knapp");
    await setzeWelt(K.weltVon(g), true);
    stoppeTimer(); // falls während des Übergangs doch noch etwas losgelaufen ist
    setzeTiefe(0);
    lobbyG = g;
    const w = W();
    const fragen = K.fragenVon(g);
    const andere = K.ergebnisse(g).filter(p => !p.ich);
    const fs = K.liesFortschritt(K.fortschrittKey(g));
    const fertig = !!(fs && fs.fertig), angefangen = !!(fs && fs.antworten && fs.antworten.length);
    $("duellCode").textContent = `⚔️ ${w.name}-Duell #` + g.slice(1).toUpperCase();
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
    } else {
      $("duellTitel").textContent = fertig ? "Dein Duell" : "Dein Duell ist bereit!";
    }
    $("duellText").textContent = `${fragen.length} Fragen, für alle gleich, ${K.SEKUNDEN} Sekunden pro Frage. Wer am Ende am ${TX().sup} ${TX().tut}, gewinnt.`;

    if (andere.length) {
      $("duellLeute").innerHTML = `<h3>Schon ${TX().getan}</h3><ol class="rang">${andere.map((p, i) => `
        <li style="--i:${i}"><span class="platz">${welt === "mine" ? "⛏️" : "🤿"}</span><span class="wer">${esc(p.n)}</span>
        <span class="meter">${fmt(p.m)}</span><span class="emo">${emojis(p.s)}</span></li>`).join("")}</ol>
        <p class="rang-tipp">${fertig ? "" : "Die Antworten siehst du erst nach deiner eigenen Runde."}</p>`;
    } else {
      $("duellLeute").innerHTML = `<p class="rang-tipp">Noch hat keiner gespielt. Schick den Einladungslink rum – oder spiel zuerst und leg vor!</p>`;
    }
    $("btnDuellStart").textContent = fertig ? "Ergebnis & Rangliste" : angefangen ? TX().weiter : TX().los;
    $("btnDuellEinladen").textContent = fertig ? "Ergebnis-Link teilen" : "Einladungslink teilen";
    zeige("duell");
    speicherHinweis();
  }

  function brauchName(inputId, meldungId) {
    const name = K.setzeName($(inputId).value);
    $(inputId).value = name;
    if (name) return true;
    $(meldungId).textContent = "Trag erst deinen Namen ein – sonst weiß keiner, wer da so tief war.";
    $(inputId).focus();
    G.ton("falsch", welt);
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
    const n = K.fragenVon(lobbyG).length, w = W();
    const txt = eigen
      ? `⚔️ ${w.logo}-Duell: Ich bin ${fmt(K.meterVonCodes(eigen.s))} ${TX().adj}!\n${emojis(eigen.s)}\nSchaffst du mehr?\n${K.link(lobbyG)}`
      : `⚔️ Ich fordere dich zum ${w.logo}-Duell heraus! ${n} Fragen, wer kommt ${TX().komp}?\n${K.link(lobbyG)}`;
    await teileText(txt, $("duellMeldung"));
  }

  /* ---------------- Runde ---------------- */
  const themenVon = g => { const k = K.gruppe(g).kats; return Array.isArray(k) && k.length ? k : null; };
  async function starteRunde(g) {
    await setzeWelt(K.weltVon(g), true);
    const fragen = K.fragenVon(g);
    if (!fragen) return K.istTag(g) ? startseite() : lobby(g);
    const key = K.fortschrittKey(g);
    const fs = K.liesFortschritt(key) || { antworten: [], fertig: false, offen: -1 };
    // Seite neu geladen, während eine Frage lief? Die zählt dann als "Luft alle".
    let nachgeholt = false;
    if (!fs.fertig && fs.offen === fs.antworten.length && fs.offen >= 0 && fs.antworten.length < fragen.length) {
      fs.antworten.push({ eingabe: "", anzeige: "", stufe: "nix" });
      fs.offen = -1;
      nachgeholt = true;
    }
    const warFertig = !!fs.fertig;
    if (fs.antworten.length >= fragen.length) fs.fertig = true;
    speicher.schreib(key, fs);
    if (!K.istTag(g)) K.merkeGruppe(g);
    S = { modus: K.istTag(g) ? "tag" : "duell", g, key, welt: K.weltVon(g), nr: K.istTag(g) ? K.tagVon(g) : null,
          kats: K.istTag(g) ? null : themenVon(g), fragen, antworten: fs.antworten, idx: fs.antworten.length, m: K.meter(summe(fs.antworten)), gesichert: fs.antworten.length };
    if (nachgeholt) {
      const nr = fs.antworten.length - 1;
      K.melde("antwort", { runde: S, frage: fragen[nr], nr, eintrag: null, stufe: "nix", eingabe: "", korrigiert: false, nachgeholt: true });
    }
    if (fs.fertig && !warFertig) K.melde("rundeFertig", { runde: S, meter: S.m });
    if (nachgeholt) toast(`Frage ${fs.antworten.length} lief beim Verlassen weiter und zählt als „${SK.stufeName(welt, "nix")}“.`);
    if (fs.fertig) return ergebnis();
    zeige("spiel");
    zeigeFrage();
  }
  function starteTag() {
    G.ton("klick", welt);
    // Startseite über Mitternacht offen gelassen? Dann nicht still den Tag von gestern starten.
    if (K.heuteNummer() !== heute) {
      const warHeute = tagNr === heute;
      startseite();
      if (warHeute) return toast("Ein neuer Tag hat angefangen – hier ist der von heute.");
    }
    starteRunde(K.tagGruppe(welt, tagNr));
  }
  function starteEndlos(opt) {
    G.ton("klick", welt);
    const kats = opt && Array.isArray(opt.kats) && opt.kats.length ? opt.kats.slice() : null;
    S = { modus: "endlos", g: null, key: null, welt, kats, fragen: K.zufallsFragen(welt, { kats }), antworten: [], idx: 0, m: 0 };
    zeige("spiel");
    zeigeFrage();
  }
  function sichere(offen) {
    if (!S.key) return;
    speicher.schreib(S.key, { antworten: S.antworten, fertig: S.antworten.length >= S.fragen.length, offen });
    S.gesichert = S.antworten.length;
  }
  // Dieselbe Runde in zwei Tabs: Es gilt der Stand, der schon weiter ist. Der andere Tab steigt aus,
  // statt ihn zu überschreiben.
  function andererTab() {
    if (!S || !S.key) return false;
    const fs = K.liesFortschritt(S.key);
    return !!fs && (fs.antworten.length > S.gesichert || (fs.fertig && S.gesichert < S.fragen.length));
  }
  function rundeWoanders() {
    stoppeTimer();
    S = null;
    startseite();
    toast("Diese Runde läuft in einem anderen Tab weiter – dort geht es weiter.");
  }

  const hudText = x => `${TX().hud} ${x.toLocaleString("de-DE")}<small> ${W().einheit}</small>`;
  // sofort = die Regie hat den Zähler schon selbst hochlaufen lassen
  function hudAktualisieren(sofort) {
    const m = K.meter(summe(S.antworten)), alt = sofort ? m : S.m;
    S.m = m;
    G.zaehle($("tiefeZahl"), alt, m, 900, hudText);
    $("tiefeZone").textContent = zone(m).name;
    $("frageNr").textContent = `Frage ${Math.min(S.idx + 1, S.fragen.length)}/${S.fragen.length}`;
    $("punkte").innerHTML = S.fragen.map((_, i) => {
      const a = S.antworten[i];
      if (a) return `<div class="punkt voll" style="background:${st(a.stufe).farbe}" title="${esc(SK.stufeName(welt, a.stufe))}"></div>`;
      return `<div class="punkt${i === S.idx ? " jetzt" : ""}"></div>`;
    }).join("");
    setzeTiefe(m, S.antworten.map(a => a.stufe));
  }

  function zeigeFrage() {
    if (andererTab()) return rundeWoanders();
    const f = S.fragen[S.idx];
    hudAktualisieren();
    $("frageKat").textContent = (S.modus === "duell" ? "⚔️ Duell · " : "") + f.kat;
    $("frageText").innerHTML = esc(f.text).replace(/„[^“]{1,24}“/g, m => `<span class="nw">${m}</span>`); // Zitate nicht umbrechen
    $("eingabeBereich").classList.remove("versteckt");
    $("aufloesung").classList.add("versteckt");
    $("meldung").textContent = "";
    const karte = $("frageKarte");
    karte.classList.remove("rein", "ruetteln"); void karte.offsetWidth; karte.classList.add("rein");
    const inp = $("antwort");
    inp.value = ""; inp.disabled = false;
    setTimeout(() => inp.focus(), 30);
    vorschlag = null;
    sichere(S.idx);
    starteTimer();
    K.melde("frage", { runde: S, frage: f, nr: S.idx });
  }

  function starteTimer() {
    stoppeTimer();
    letzteSekunde = 99;
    const ende = performance.now() + K.SEKUNDEN * 1000;
    const balken = $("luftBalken"), sek = $("luftSek");
    function tick(now) {
      const rest = Math.max(0, ende - now);
      balken.style.transform = `scaleX(${rest / (K.SEKUNDEN * 1000)})`;
      const knapp = rest < 8000;
      balken.classList.toggle("knapp", knapp);
      document.body.classList.toggle("knapp", knapp && rest > 0);
      const s = Math.ceil(rest / 1000);
      if (s !== letzteSekunde) {
        letzteSekunde = s;
        sek.textContent = s;
        if (s <= 5 && s > 0) { G.ton("tick", welt); sek.classList.remove("puls"); void sek.offsetWidth; sek.classList.add("puls"); }
      }
      if (G.luft) G.luft(rest / (K.SEKUNDEN * 1000));
      if (rest <= 0) { timer = null; return beantwortet(null); }
      timer = requestAnimationFrame(tick);
    }
    timer = requestAnimationFrame(tick);
  }
  function stoppeTimer() { if (timer) cancelAnimationFrame(timer); timer = null; document.body.classList.remove("knapp"); if (G.luft) G.luft(null); }

  const SPRUECHE_UNBEKANNT = {
    meer: ["Kenn ich nicht – nochmal!", "Hmm, nie gehört. Nächster Versuch!", "Das Sonar findet nix. Probier was anderes!", "Gibt's das? Laut meiner Liste nicht."],
    mine: ["Kenn ich nicht – nochmal!", "Nur Bruchstein gefunden. Probier was anderes!", "Gibt's das? Laut meiner Liste nicht.", "Da war nix im Block. Nächster Versuch!"]
  };
  function absenden(ev) {
    ev.preventDefault();
    if (!timer) return;
    const inp = $("antwort");
    // „Meintest du …?“ steht da und die Eingabe ist unverändert: nochmal Enter übernimmt den Vorschlag
    if (vorschlag && vorschlag.eingabe === inp.value) return beantwortet(vorschlag.eintrag, vorschlag.eingabe, { tippfehler: true });
    vorschlag = null;
    const r = K.pruefe(S.fragen[S.idx], inp.value);
    if (r.ok) return beantwortet(r.eintrag, inp.value, r);
    const sprueche = SPRUECHE_UNBEKANNT[welt];
    let txt = esc(sprueche[Math.floor(Math.random() * sprueche.length)]);
    if (r.grund === "leer") txt = "Erst was eintippen 😉";
    if (r.grund === "buchstabe") txt = `Muss mit „${esc(S.fragen[S.idx].buchstabe)}“ anfangen!`;
    if (r.grund === "fast") {
      txt = `Fast! Meintest du <button type="button" class="vorschlag" id="btnVorschlag">${esc(r.vorschlag.anzeige)}</button>? <small class="hinweis">(nochmal ↵ übernimmt)</small>`;
      vorschlag = { eintrag: r.vorschlag, eingabe: inp.value };
    }
    $("meldung").innerHTML = txt;
    K.melde("daneben", { runde: S, frage: S.fragen[S.idx], eingabe: inp.value, grund: r.grund });
    G.ton("falsch", welt);
    inp.classList.remove("wackeln"); void inp.offsetWidth; inp.classList.add("wackeln");
    inp.select();
  }
  let vorschlag = null;

  let regieLaeuft = false;
  async function beantwortet(eintrag, eingabe, r) {
    if (regieLaeuft) return;
    stoppeTimer();
    if (andererTab()) return rundeWoanders();
    const runde = S, f = S.fragen[S.idx];
    const stufe = eintrag ? eintrag.stufe : "nix";
    const zoneVorher = zone(S.m), mVorher = S.m;
    S.antworten.push({ eingabe: eingabe || "", anzeige: eintrag ? eintrag.anzeige : "", stufe });
    sichere(-1);
    S.idx++;
    $("antwort").disabled = true;
    // Vor der Auflösung darf die Regie (js/regie.js) eine kurze Szene spielen – z. B. das Wort sinken lassen.
    // Die Antwort ist da schon gespeichert; die Szene ist nur Schau und lässt sich überspringen.
    let inszeniert = false;
    if (K.regie && K.regie.vorhang && !G.ruhig) {
      regieLaeuft = true;
      try {
        inszeniert = !!(await K.regie.vorhang({ runde, frage: f, nr: S.idx - 1, eintrag: eintrag || null, stufe, eingabe: eingabe || "",
          welt, mVorher, mNachher: K.meter(summe(S.antworten)), korrigiert: !!(r && r.tippfehler) }));
      } catch (e) { /* dann eben ohne Szene */ }
      regieLaeuft = false;
      if (S !== runde || $("spiel").classList.contains("versteckt")) return; // Runde inzwischen verlassen
    }
    SK.schuss(stufe);
    hudAktualisieren(inszeniert);
    const zoneJetzt = zone(S.m);

    const s = st(stufe), pts = K.STUFEN[stufe].pts;
    $("antwort").disabled = true;
    $("eingabeBereich").classList.add("versteckt");
    $("aufloesung").classList.remove("versteckt");
    $("aufloesung").dataset.stufe = stufe;
    $("auflSprite").innerHTML = G.sprite(G.spriteName(stufe, welt), stufe === "nix" ? 7 : 7);
    $("auflStufe").innerHTML = `<span class="${stufe === "krill" ? "glanz" : ""}" style="color:${s.farbe}">${s.emoji} ${esc(SK.stufeName(welt, stufe, true))}</span>`;
    G.zaehle($("auflMeter"), 0, K.meter(pts), 650, x => "+" + esc(fmt(x)));
    const sText = esc(SK.stufeText(welt, stufe));
    $("auflAntwort").innerHTML = eintrag ? `„${esc(eintrag.anzeige)}“ – ${sText}` : sText;
    const korr = r && r.tippfehler && eingabe;
    $("auflKorrektur").innerHTML = korr ? `✏️ Autokorrektur: „${esc(eingabe.trim())}“ → <b>${esc(eintrag.anzeige)}</b>` : "";
    const tiefer = K.tiefereBeispiele(f, eintrag);
    $("auflTiefer").innerHTML = tiefer.length && stufe !== "krill"
      ? `${TX().tiefer}: <b>${tiefer.map(e => esc(e.anzeige)).join("</b>, <b>")}</b>`
      : (stufe === "krill" ? esc(TX().maxi || "Tiefer geht's nicht. Respekt. 🦐") : "");
    $("btnWeiter").textContent = S.idx >= S.fragen.length ? "Zum Ergebnis ↵" : "Weiter ↵";
    effektFuerStufe(stufe);
    if (zoneJetzt !== zoneVorher) {
      if (G.zonenwechsel) G.zonenwechsel(zoneJetzt, welt);
      K.melde("zone", { runde: S, zone: zoneJetzt, welt });
    }
    weiterSperre = performance.now() + 450;
    setTimeout(() => $("btnWeiter").focus(), 460);
    $("auflExtras").innerHTML = "";
    K.melde("antwort", { runde: S, frage: f, nr: S.idx - 1, eintrag: eintrag || null, stufe, eingabe: eingabe || "",
      korrigiert: !!korr, nachgeholt: false });
    if (S.idx >= S.fragen.length) K.melde("rundeFertig", { runde: S, meter: S.m });
  }

  const MINE_FARBEN = {
    plankton: ["#8a5a35", "#6b4226", "#6fd04a", "#a8754a"], besser: ["#f6d743", "#1b1b1b", "#8d8d8d"],
    schwarm: ["#8d8d8d", "#b8b8b8", "#5e5e5e"], rar: ["#ffd23f", "#fff08a", "#7d7d7d", "#e6b422"],
    tief: ["#5ee6e0", "#b8fffb", "#ffffff", "#2aa7a2"], krill: ["#6dff9e", "#ffd166", "#ffffff", "#5ee6e0", "#ff7bd5"]
  };
  const ANZAHL = { plankton: 14, besser: 20, schwarm: 24, rar: 38, tief: 56, krill: 110 };
  function effektFuerStufe(stufe) {
    const el = $("auflSprite");
    if (stufe === "nix") {
      G.ton("nix", welt);
      G.wackeln(16);
      G.blitz("rgba(255,60,60,.35)");
      $("frageKarte").classList.remove("ruetteln"); void $("frageKarte").offsetWidth; $("frageKarte").classList.add("ruetteln");
      return;
    }
    G.ton("stufe:" + stufe, welt);
    const s = st(stufe), n = ANZAHL[stufe];
    if (welt === "mine") {
      G.explosionAm(el, { n, farben: MINE_FARBEN[stufe], art: "brocken", kraft: 1 + (n / 110) * .6 });
      G.wackeln(stufe === "krill" ? 12 : stufe === "tief" ? 8 : 5);
    } else {
      G.explosionAm(el, { n: Math.round(n * .6), farben: ["rgba(210,245,255,.9)", "rgba(255,255,255,.8)"], art: "blasen" });
      G.explosionAm(el, { n: Math.round(n * .5), farben: [s.farbe, "#ffffff"], art: "konfetti", kraft: .8 });
      G.wackeln(stufe === "krill" ? 10 : 3);
    }
    if (stufe === "tief" || stufe === "krill") G.explosionAm(el, { n: stufe === "krill" ? 50 : 18, farben: [s.farbe, "#ffffff", "#fff3a3"], art: "funken", kraft: 1.2 });
    if (stufe === "krill") G.blitz(welt === "mine" ? "rgba(109,255,158,.45)" : "rgba(255,209,102,.5)");
  }

  function weiter() {
    if (!S || performance.now() < weiterSperre) return;
    G.ton("klick", welt);
    if (S.idx >= S.fragen.length) ergebnis(true); else zeigeFrage();
  }

  /* ---------------- Ergebnis ---------------- */
  // frisch = Runde wurde gerade eben beendet (nicht nur ein altes Ergebnis wieder geöffnet)
  function ergebnis(frisch) {
    stoppeTimer();
    const m = K.meter(summe(S.antworten));
    const z = zone(m), w = W(), tx = TX();
    setzeTiefe(m, S.antworten.map(a => a.stufe));
    $("ergTitel").textContent = S.modus === "tag" ? `${tx.tag} #${S.nr} · ${K.datumVon(S.nr)}`
      : S.modus === "duell" ? `⚔️ ${w.name}-Duell #${S.g.slice(1).toUpperCase()}` : tx.endlos;
    const beste = K.REIHENFOLGE.find(k => S.antworten.some(a => a.stufe === k)) || "nix";
    $("ergSprite").innerHTML = G.sprite(G.spriteName(beste, welt), 7);
    G.zaehle($("ergTiefe"), 0, m, 1400, x => `${x.toLocaleString("de-DE")}<small> ${w.einheit}</small>`);
    $("ergZone").innerHTML = `<b>${z.name}</b> – ${z.text}`;
    $("ergEmojis").innerHTML = S.antworten.map((a, i) => `<span style="--i:${i}">${st(a.stufe).emoji}</span>`).join("");
    $("ergListe").innerHTML = S.antworten.map((a, i) => {
      const s = st(a.stufe);
      return `<li style="--i:${i}" data-i="${i}"><span class="e">${s.emoji}</span><span class="q">${esc(S.fragen[i].text)}</span>
        <span class="m" style="color:${s.farbe}">+${K.meter(K.STUFEN[a.stufe].pts).toLocaleString("de-DE")}</span>
        <span class="a">${a.anzeige ? esc(a.anzeige) : "—"} <small style="color:${s.farbe}">· ${esc(SK.stufeName(welt, a.stufe))}</small></span></li>`;
    }).join("");
    const gewonnen = rangliste();
    $("ergName").value = K.ich().name;
    $("teilenMeldung").textContent = "";
    $("btnTeilen").textContent = S.modus === "endlos" ? "⚔️ Freunde herausfordern" : "Ergebnis teilen";
    $("btnNochmal").textContent = S.modus === "duell" ? "Neues Duell" : S.modus === "tag" ? tx.endlos : "Nochmal spielen";
    clearInterval(countdown);
    if (S.modus === "tag" && S.nr === heute) {
      const upd = () => {
        const jetzt = new Date(), morgen = new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + 1);
        const s = Math.max(0, Math.floor((morgen - jetzt) / 1000));
        const p = n => String(n).padStart(2, "0");
        const was = TX().naechster;
        if (K.heuteNummer() > S.nr) { $("naechster").textContent = `${was} ist da! Ab zur Startseite.`; clearInterval(countdown); return; }
        $("naechster").textContent = `${was} in ${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
      };
      upd(); countdown = setInterval(upd, 1000);
    } else $("naechster").textContent = "";
    $("ergExtras").innerHTML = "";
    zeige("ergebnis");
    K.melde("ergebnis", { runde: S, meter: m, frisch: !!frisch, gewonnen });
    setTimeout(() => {
      if (gewonnen) {
        G.ton("sieg", welt);
        G.explosion(window.innerWidth / 2, window.innerHeight * .25, { n: 120, farben: ["#ffd166", "#6dff9e", "#5ee6e0", "#ff7bd5", "#ffffff"], art: "konfetti", kraft: 1.3 });
      } else G.ton("ergebnis", welt);
    }, 350);
  }

  // gibt true zurück, wenn du (bei mind. 2 Leuten) vorne liegst
  function rangliste() {
    if (!S.g) { $("rangBox").classList.add("versteckt"); return false; }
    const erg = K.ergebnisse(S.g), w = W();
    $("rangBox").classList.remove("versteckt");
    $("rangListe").innerHTML = erg.map((p, i) => `
      <li class="${p.ich ? "ich" : ""}" style="--i:${i}"><span class="platz">${platzText(p)}</span>
        <span class="wer">${p.ich ? (p.n ? esc(p.n) + " <small>(du)</small>" : "Du") : esc(p.n)}</span>
        <span class="meter">${fmt(p.m)}</span><span class="emo">${emojis(p.s)}</span></li>`).join("");
    const mehrere = erg.length >= 2;
    let duGewinnst = false;
    if (mehrere) {
      const sieger = erg.filter(p => p.platz === 1);
      duGewinnst = sieger.length === 1 && sieger[0].ich;
      $("rangSieger").textContent = sieger.length > 1
        ? `🤝 Gleichstand: ${namensListe(sieger.map(p => p.ich ? "du" : p.n))}`
        : duGewinnst ? "🏆 " + TX().duTiefster : `🏆 ${sieger[0].n} ${TX().tiefster}!`;
      $("rangTipp").textContent = "Stand jetzt. Kommt noch wer dazu? Wer fertig ist, schickt seinen Link in die Gruppe – jeder Link bringt alle Ergebnisse mit.";
      $("rangVergleichInhalt").innerHTML = S.fragen.map((f, i) => `
        <div class="v-frage"><div class="v-q">${i + 1}. ${esc(f.text)}</div>
        ${erg.map(p => {
          const s = st(K.stufeVonCode(p.s[i]));
          return `<div class="v-a"><span class="n">${esc(p.ich ? "Du" : p.n)}</span><span class="x" style="color:${s.farbe}">${s.emoji} ${p.w[i] ? esc(p.w[i]) : "—"}</span></div>`;
        }).join("")}</div>`).join("");
    } else {
      $("rangSieger").textContent = "";
      $("rangTipp").textContent = S.modus === "tag"
        ? "Noch keine Freunde hier. Teil deinen Link – wer ihn öffnet, bekommt dieselben Fragen. Schicken sie ihren Link zurück, landen sie in deiner Rangliste."
        : "Noch keine Freunde hier. Teil den Link – sobald jemand gespielt hat und seinen Link zurückschickt, steht er hier.";
    }
    $("rangVergleich").classList.toggle("versteckt", !mehrere);
    return duGewinnst;
  }

  function teiltext() {
    const m = K.meter(summe(S.antworten)), w = W();
    const emo = S.antworten.map(a => st(a.stufe).emoji).join("");
    const erg = K.ergebnisse(S.g);
    const stand = erg.length >= 2
      ? "\n" + erg.slice(0, 6).map(p => `${platzText(p)} ${p.n || "Ich"} ${fmt(p.m)}`).join(" · ") + (erg.length > 6 ? " …" : "")
      : "";
    if (S.modus === "tag") {
      const mit = cap(TX().imp) + " mit";
      return `${w.logo} #${S.nr} · ${fmt(m)}\n${emo}\n${zone(m).name} erreicht ${w.icon}${stand}\n${mit} und vergleich dich:\n${K.link(S.g)}`;
    }
    return `⚔️ ${w.logo}-Duell · ${K.ich().name}: ${fmt(m)}\n${emo}${stand}\nSchaffst du mehr?\n${K.link(S.g)}`;
  }

  async function teilen() {
    if (!brauchName("ergName", "teilenMeldung")) return;
    G.ton("klick", welt);
    if (S.modus === "endlos") {
      // Endlos-Runde wird zum Duell: gleiche Fragen, dein Ergebnis legt vor
      const g = K.neuesDuell(S.fragen, { antworten: S.antworten, fertig: true, offen: -1 }, S.welt);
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

  /* ---------------- Regeln ---------------- */
  function regeln() {
    const w = W(), tx = TX(), mine = welt === "mine", zonen = K.ui.zonen(welt);
    $("regelnTitel").textContent = tx.regelnTitel;
    $("regelnListe").innerHTML = [
      `Jeden Tag neu: <b>${tx.tag}</b> mit 7 Fragen – für alle gleich. ${mine ? "Krillmirade und Krilliarde haben jeweils eigene Fragen." : "Krillmirade (Minecraft) hat zusätzlich eigene Fragen."}`,
      `Pro Frage hast du <b>${K.SEKUNDEN} Sekunden</b>${tx.regelZeit}. Zu spät oder <b>Passen</b> gibt 0 Punkte („${esc(SK.stufeName(welt, "nix"))}“) – die Frage ist dann weg.`,
      `Gib <b>irgendeine</b> passende Antwort ein. Je seltener sie ist, desto ${tx.mehr}.`,
      "Kennt das Spiel deine Antwort nicht, kostet dich das nur Zeit – einfach nochmal probieren. Läuft eine Frage, während du die Seite verlässt oder neu lädst, zählt sie als verpasst: Extrazeit gibt's nicht.",
      "<b>Autokorrektur:</b> Tippfehler, fehlende Umlaute, englische Namen und Mehrzahl werden erkannt. Knapp daneben? Dann fragt das Spiel „Meintest du …?“.",
      `<b>Mit Freunden:</b> Teil deinen Ergebnis-Link in der Gruppe. Wer ihn öffnet, bekommt dieselben Fragen und sieht danach die <b>Rangliste</b>.`,
      ...(K.woche ? [`<b>🏆 Wochenwertung:</b> Alle Tagesgänge von Montag bis Sonntag zusammengezählt, für jede Welt einzeln. Ein Wochen-Link gleicht die ganze Woche auf einmal ab.`] : []),
      "<b>⚔️ Duell:</b> 7 Zufallsfragen nur für eure Runde. Schickt euch nach dem Spielen gegenseitig den Link – jeder Link bringt alle Ergebnisse mit, die der Absender kennt.",
      `<b>♾️ ${esc(tx.endlos)}:</b> Zufallsfragen zum Üben. Zählt fürs Logbuch, nicht für die Tagesrangliste, und wird nicht zwischengespeichert. Per „Freunde herausfordern“ wird daraus ein Duell.`,
      `<b>🎯 Themenrunde:</b> Such dir deine Lieblingsthemen aus und ${tx.imp} nur dort – allein oder als Duell.`,
      ...(K.fischzug ? [`<b>${K.fischzug.texte(welt).icon} ${K.fischzug.texte(welt).name}:</b> Eine Frage, ${K.fischzug.SEKUNDEN} Sekunden, so viele verschiedene Antworten wie möglich. Jede zählt einmal und bringt so viel wie sonst auch. Dein Ergebnis kannst du als Herausforderung verschicken.`] : []),
      `<b>🗺️ Zonen:</b> Ab 200, 1.000, 4.000 und 6.000 ${mine ? "Blöcken" : "m"} wechselt die Zone, von „${esc(zonen[0].name)}“ bis „${esc(zonen[zonen.length - 1].name)}“. Reine Anzeige – an den Punkten ändert das nichts.`,
      ...(G.ruhig || G.skinSzene ? [] : ["<b>🎬 Szenen:</b> Nach deiner Antwort zeigt eine kurze Szene, wie selten sie war. Keine Geduld? Jede Taste oder ein Tipp überspringt sie."]),
      `<b>🗓️ Archiv:</b> Tag verpasst? Hol ihn nach. Für die <b>🔥 Serie</b> zählt aber nur, wer am selben Tag ${tx.tut}.`,
      "<b>📖 Logbuch:</b> Statistik, Erfolge und deine Sammlung der seltensten Antworten. Dort kannst du auch deinen Spielstand sichern und auf ein anderes Gerät mitnehmen.",
      ...(K.vermisst ? ["<b>🔎 Antwort vermisst?</b> Kennt das Spiel etwas nicht, das stimmen müsste, tipp nach der Frage auf „merken“. Die Liste steht im Logbuch und lässt sich von dort melden."] : []),
      "<b>🎨 Skins:</b> Panzer, Rakete, Skelett & Co. ändern nur Optik und Sprüche. Die Punkte sind für alle gleich, egal wer welchen Skin spielt."
    ].map(x => `<li>${x}</li>`).join("");
    $("regelnLegende").innerHTML = legendeHTML();
    $("btnRegelnZu").textContent = tx.regelnLos;
    $("regeln").showModal();
    $("regeln").scrollTop = 0; // der Fokus liegt auf dem Knopf ganz unten – trotzdem oben anfangen
  }

  /* ---------------- Skins ---------------- */
  function skinWahl() {
    G.ton("klick", welt);
    speicher.schreib("skinsGesehen", true);
    const akt = SK.aktuell(welt).id;
    $("skinTitel").textContent = `Skins für ${W().name}`;
    $("skinListe").innerHTML = SK.liste(welt).map(s => `
      <button type="button" class="skin-karte" data-skin="${s.id}" aria-pressed="${s.id === akt}">
        <span class="skin-emo">${s.emoji}</span><span class="skin-txt"><b>${esc(s.name)}</b><small>${esc(s.beschreibung)}</small></span>
      </button>`).join("");
    wendeSkinAn();
    $("skinWahl").showModal();
  }
  function waehleSkin(id) {
    $("skinWahl").close();
    if (id === SK.aktuell(welt).id) return;
    SK.waehle(welt, id);
    G.ton("wechsel", welt);
    G.ueberblende(welt === "mine" ? "#1c140c" : "#03162b", () => { wendeSkinAn(); K.melde("skin", { welt, skin: SK.aktuell(welt) }); startseite(); });
  }

  /* ---------------- Verdrahtung ---------------- */
  // Solange sich der Vorhang beim Welt- oder Skinwechsel schließt, zählt kein Klick: Eine jetzt gestartete Runde
  // würde vom Ende des Wechsels gleich wieder weggeräumt, und die erste Frage des Tages wäre verloren.
  ["click", "submit"].forEach(art => document.addEventListener(art, ev => {
    if (G.wechselLaeuft && G.wechselLaeuft()) { ev.preventDefault(); ev.stopPropagation(); }
  }, true));
  $("btnSkin").addEventListener("click", skinWahl);
  $("skinListe").addEventListener("click", ev => { const b = ev.target.closest("[data-skin]"); if (b) waehleSkin(b.dataset.skin); });
  $("btnSkinZu").addEventListener("click", () => $("skinWahl").close());
  $("btnTag").addEventListener("click", starteTag);
  $("btnDuell").addEventListener("click", () => neuesDuell());
  $("btnEndlos").addEventListener("click", () => starteEndlos());
  document.querySelectorAll(".welt-tab").forEach(b => b.addEventListener("click", async () => {
    if (b.dataset.welt === (weltZiel || welt)) return;
    await setzeWelt(b.dataset.welt, true);
    startseite();
  }));
  $("duellListe").addEventListener("click", ev => {
    if (ev.target.closest("[data-mehr]")) {
      alleDuelle = true; duellListe();
      const naechstes = $("duellListe").children[DUELLE_KURZ];
      if (naechstes) naechstes.focus();
      return;
    }
    const b = ev.target.closest("[data-g]");
    if (b && K.istGruppe(b.dataset.g)) { G.ton("klick", welt); lobby(b.dataset.g); }
  });
  $("btnDuellStart").addEventListener("click", duellStarten);
  $("btnDuellEinladen").addEventListener("click", duellEinladen);
  $("btnDuellHome").addEventListener("click", startseite);
  $("nameDuell").addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); duellStarten(); } });
  $("nameDuell").addEventListener("change", () => K.setzeName($("nameDuell").value));
  $("ergName").addEventListener("change", () => { K.setzeName($("ergName").value); if (S && S.g) rangliste(); });
  $("btnNochmal").addEventListener("click", () => {
    const opt = S && S.modus !== "tag" && S.kats ? { kats: S.kats } : undefined; // Themenrunde bleibt Themenrunde
    if (S && S.modus === "duell") neuesDuell(opt); else starteEndlos(opt);
  });
  $("btnHome").addEventListener("click", () => { G.ton("klick", welt); startseite(); });
  $("antwortForm").addEventListener("submit", absenden);
  $("meldung").addEventListener("click", ev => {
    if (ev.target.id === "btnVorschlag" && timer && vorschlag) beantwortet(vorschlag.eintrag, vorschlag.eingabe, { tippfehler: true });
  });
  $("btnPassen").addEventListener("click", () => { if (timer) beantwortet(null); });
  $("btnWeiter").addEventListener("click", weiter);
  $("btnTeilen").addEventListener("click", teilen);
  $("btnRegeln").addEventListener("click", regeln);
  $("btnRegelnZu").addEventListener("click", () => $("regeln").close());
  $("toast").addEventListener("click", () => $("toast").classList.add("versteckt"));
  const tonKnopf = () => { $("btnTon").textContent = G.tonAn ? "🔊" : "🔇"; $("btnTon").setAttribute("aria-label", G.tonAn ? "Ton aus" : "Ton an"); };
  $("btnTon").addEventListener("click", () => { G.setzeTon(!G.tonAn); tonKnopf(); G.ton("klick", welt); });
  tonKnopf();
  document.addEventListener("keydown", ev => {
    if (ev.key === "Enter" && !$("aufloesung").classList.contains("versteckt") && !$("spiel").classList.contains("versteckt")) {
      ev.preventDefault(); weiter();
    }
  });

  /* ---------------- Schnittstelle für Zusatz-Module (js/profil.js, js/extras.js) ---------------- */
  // Stufen- und Zonennamen hängen vom gewählten Skin ab: Module fragen hier nach, statt sie selbst zu verdrahten.
  K.ui = {
    welt: () => welt, tagNr: () => tagNr, heute: () => heute, zustand: () => S,
    startseite, geheZuTag, starteTag, starteEndlos, neuesDuell, starteRunde, lobby, setzeWelt, waehleSkin,
    toast, esc, fmt, stufe: st, emojis, summe,
    setzeTiefe,                                                       // Hintergrund und Skin-Szene auf einen Meterstand stellen
    teileText,                                                        // Text teilen (Handy) oder kopieren; Rückmeldung landet im übergebenen Element
    hudText,                                                          // HTML der Tiefenanzeige für einen Meterstand
    regieLaeuft: () => regieLaeuft,
    skin: weltId => SK.aktuell(weltId || welt),                       // { id, name, emoji, art: "tiefe" | "weite" | "hoehe", … }
    texte: weltId => SK.text(weltId || welt),                         // Texte der Welt, vom Skin überschrieben
    stufeName: (stufe, weltId) => SK.stufeName(weltId || welt, stufe),
    zone: (m, weltId) => SK.zone(m, weltId || welt),                  // { ab, name, text }
    zonen: weltId => SK.aktuell(weltId || welt).zonen || K.welt(weltId || welt).zonen   // alle fünf, von 0 aufwärts
  };
  K._ui = K.ui; // alter Name, für Tests

  /* ---------------- Los geht's ---------------- */
  K.init();
  G.start();
  if (params.get("skin")) SK.waehle(startWelt, params.get("skin"));
  wendeWeltAn(startWelt);
  if (linkKaputt) {
    startseite();
    toast("Der Link ist leider kaputt oder unvollständig 🫧");
  } else if (empfang) {
    const wer = empfang.neu.length ? namensListe(empfang.neu) : "";
    const fs = K.liesFortschritt(K.fortschrittKey(empfang.g));
    const fertig = !!(fs && fs.fertig);
    wendeWeltAn(K.weltVon(empfang.g));
    if (fertig) {
      starteRunde(empfang.g);
      toast(wer ? `Rangliste aktualisiert – ${wer} ${empfang.neu.length === 1 ? "ist" : "sind"} jetzt dabei!` : "Rangliste ist auf dem neuesten Stand.");
    } else if (K.istTag(empfang.g)) {
      startseite();
      if (wer) toast(`${wer} ${empfang.neu.length === 1 ? "war" : "waren"} schon ${TX().tun}. Jetzt du – danach siehst du, wer ${TX().komp} war!`);
    } else {
      lobby(empfang.g);
    }
  } else {
    if (zuFrueh) wendeWeltAn(K.weltVon(zuFrueh.g)); // Krillmirade-Link zeigt Krillmirade, auch wenn der Tag erst morgen kommt
    startseite();
    if (zuFrueh) {
      const wer = namensListe(zuFrueh.neu);
      toast(`Dieser Tag beginnt bei dir erst morgen.${wer ? ` Das Ergebnis von ${wer} ist gemerkt und steht dann in der Rangliste.` : ""}`);
    }
  }

  // Das Verzeichnis aller Antworten (für „ist das ein echtes Wort?“) in Leerlaufpausen aufbauen, damit weder der
  // Start noch die erste Eingabe darauf wartet.
  const inPause = window.requestIdleCallback ? fn => window.requestIdleCallback(fn, { timeout: 1500 }) : fn => setTimeout(fn, 60);
  if (K.vorbereiten) (function vorbereiten(pause) {
    const frei = pause && pause.timeRemaining ? pause.timeRemaining() : 0;
    if (!pause || !K.vorbereiten(Math.max(6, Math.min(30, frei - 2)))) inPause(vorbereiten.bind(null));
  })(null);

  // Startseite offen gelassen und der Tag hat gewechselt? Dann nachziehen, sobald man wieder hinschaut.
  function tagGewechselt() {
    if (K.heuteNummer() !== heute && !$("start").classList.contains("versteckt")) startseite();
  }
  setInterval(tagGewechselt, 30000);
  let startVeraltet = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    tagGewechselt();
    if (startVeraltet && !$("start").classList.contains("versteckt")) startseite();
    startVeraltet = false;
  });
  // Dieselbe Runde wird in einem anderen Tab weitergespielt (nur, solange hier gerade gespielt wird –
  // S bleibt nach „Startseite“ stehen, Lobby oder Startseite sollen davon nicht weggerissen werden)
  window.addEventListener("storage", ev => {
    if (S && S.key && ev.key === "krilliarde:" + S.key && !$("spiel").classList.contains("versteckt") && andererTab()) return rundeWoanders();
    // … oder der Tagesgang auf der Startseite ist woanders weitergekommen
    // Liegt der Tab im Hintergrund, wird erst beim Zurückkommen neu gezeichnet (sonst springt die Seite bei jeder Antwort).
    if (ev.key === "krilliarde:" + K.fortschrittKey(K.tagGruppe(welt, tagNr)) && !$("start").classList.contains("versteckt")) {
      const fs = K.liesFortschritt(K.fortschrittKey(K.tagGruppe(welt, tagNr)));
      if (document.hidden || !(fs && fs.fertig)) startVeraltet = true; else startseite();
    }
  });
})(window.K);
