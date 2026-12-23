/* =========================================================================
   KRILLIARDE – Wochenwertung
   Zählt die Tagesgänge von Montag bis Sonntag zusammen, je Welt, für dich und alle, deren Ergebnisse du kennst.
   Dafür wird nichts Neues gespeichert: Die Tages-Ranglisten (gruppe:t12, gruppe:m12) reichen.

   Der Wochen-Link (?woche=…) bringt die ganze Woche auf einmal mit, damit nicht jeder Tag einzeln
   verschickt werden muss. Er enthält nur Namen und Stufen, nicht die Antworten: So bleibt er kurz genug für jeden Chat
   und verrät nichts zu Tagen, die der Empfänger noch spielen will.

   Der obere Teil kommt ohne Browser aus (Tests in tools/test.js), der untere baut die Oberfläche.
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  const TAG_MS = 86400000;
  const MAX_LEUTE = 50, MAX_LINK = 20000;
  // Montag = 0. Tag #1 war ein Freitag, die erste Woche hat also nur drei Tage.
  const VERSATZ = (new Date(K.START).getUTCDay() + 6) % 7;

  const wocheVon = nr => Math.floor((nr - 1 + VERSATZ) / 7);
  // Tagesnummern Montag bis Sonntag; vor dem ersten Spieltag steht null
  const tageVon = w => Array.from({ length: 7 }, (_, i) => { const nr = w * 7 - VERSATZ + 1 + i; return nr >= 1 ? nr : null; });

  function zeitraum(w) {
    const montag = K.START + (w * 7 - VERSATZ) * TAG_MS;
    const f = (t, o) => new Date(t).toLocaleDateString("de-DE", Object.assign({ timeZone: "UTC", day: "2-digit", month: "2-digit" }, o));
    return `${f(montag)} – ${f(montag + 6 * TAG_MS, { year: "numeric" })}`;
  }

  // Stand einer Woche: { w, tage, leute: [{ id, n, ich, m, gespielt, siege, tag: { nr: { m, platz } }, platz }] }
  function stand(weltId, w, heute) {
    const tage = tageVon(w), leute = new Map();
    tage.forEach(nr => {
      if (!nr || nr > heute) return;
      const erg = K.ergebnisse(K.tagGruppe(weltId, nr));
      erg.forEach(p => {
        let x = leute.get(p.id);
        if (!x) leute.set(p.id, x = { id: p.id, n: p.n, ich: p.ich, m: 0, gespielt: 0, siege: 0, tag: {} });
        if (p.n && p.n !== "Unbekannt") x.n = p.n; // der neueste Name gilt
        x.m += p.m; x.gespielt++;
        x.tag[nr] = { m: p.m, platz: erg.length >= 2 ? p.platz : 0 };
        if (erg.length >= 2 && p.platz === 1) x.siege++;
      });
    });
    const l = [...leute.values()].sort((a, b) => b.m - a.m || (a.ich ? -1 : b.ich ? 1 : a.n.localeCompare(b.n, "de")));
    l.forEach((p, i) => { p.platz = i && l[i - 1].m === p.m ? l[i - 1].platz : i + 1; });
    return { w, tage, leute: l };
  }

  /* ---------------- Wochen-Link ---------------- */
  // { v: 1, w: Welt, l: [[id, Name], …], t: [[Tag, [Person, Stufen], …], …] } – Person = Stelle in l
  function link(weltId, w, heute) {
    const l = [], stelle = new Map(), t = [];
    tageVon(w).forEach(nr => {
      if (!nr || nr > heute) return;
      const erg = K.ergebnisse(K.tagGruppe(weltId, nr)).filter(p => p.s.length === K.FRAGEN_PRO_TAG);
      if (!erg.length) return;
      t.push([nr, ...erg.map(p => {
        if (!stelle.has(p.id)) { stelle.set(p.id, l.length); l.push([p.id, p.n]); }
        return [stelle.get(p.id), p.s];
      })]);
    });
    return K.basisUrl() + "?woche=" + K._duellIntern.b64(JSON.stringify({ v: 1, w: weltId, l, t }));
  }

  // Übernimmt die Ergebnisse aus einem Wochen-Link: { welt, woche, leute: [Namen], tage } oder null, wenn er kaputt ist.
  // Was schon da ist, bleibt: Ein Tagesergebnis ändert sich nicht mehr, und hier fehlen die Antworten dazu.
  function empfange(code, heute) {
    let d;
    if (typeof code !== "string" || code.length > MAX_LINK) return null;
    try { d = JSON.parse(K._duellIntern.unb64(code)); } catch (e) { return null; }
    if (!d || d.v !== 1 || !Object.prototype.hasOwnProperty.call(K.WELTEN, d.w) || !Array.isArray(d.l) || !Array.isArray(d.t) || !d.t.length) return null;
    const ich = K.ich().id;
    const leute = d.l.slice(0, MAX_LEUTE).map(x =>
      Array.isArray(x) && typeof x[0] === "string" && /^[a-z0-9]{4,16}$/.test(x[0]) ? { id: x[0], n: K._duellIntern.sauber(x[1], 20) } : null);
    const tage = d.t.slice(0, 7).filter(t => Array.isArray(t) && Number.isInteger(t[0]) && t[0] >= 1 && t[0] <= heute + 1); // +1: andere Zeitzone
    if (!tage.length) return null;
    const woche = wocheVon(tage[0][0]);
    const neu = new Set();
    let ergebnisse = 0;
    tage.filter(t => wocheVon(t[0]) === woche).forEach(t => {
      const g = K.tagGruppe(d.w, t[0]), gr = K.gruppe(g);
      let geaendert = false;
      t.slice(1, MAX_LEUTE + 1).forEach(x => {
        if (!Array.isArray(x) || !Number.isInteger(x[0])) return;
        const p = leute[x[0]], s = x[1];
        if (!p || p.id === ich || typeof s !== "string" || s.length !== K.FRAGEN_PRO_TAG || !/^[pbsrtkn]+$/.test(s)) return;
        const alt = Object.prototype.hasOwnProperty.call(gr.leute, p.id) ? gr.leute[p.id] : null;
        if (alt && typeof alt.s === "string") { if (p.n && alt.n !== p.n) { alt.n = p.n; geaendert = true; } return; }
        gr.leute[p.id] = { n: p.n || "Unbekannt", s, w: new Array(K.FRAGEN_PRO_TAG).fill("") };
        neu.add(p.n || "Unbekannt"); ergebnisse++; geaendert = true;
      });
      if (geaendert) { gr.zeit = Date.now(); K.speichereGruppe(g, gr); }
    });
    return { welt: d.w, woche, leute: [...neu], ergebnisse };
  }

  K.woche = { wocheVon, tageVon, zeitraum, stand, link, empfange };

  /* =======================================================================
     Oberfläche (nur im Browser)
     ======================================================================= */
  if (typeof document === "undefined" || !K.extras) return;

  const $ = id => document.getElementById(id);
  const esc = s => K.ui.esc(s == null ? "" : s);
  const MEDAILLE = ["🥇", "🥈", "🥉"];
  const platzText = p => MEDAILLE[p.platz - 1] || p.platz + ".";
  const WOCHENTAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const ton = name => { try { K.G.ton(name, K.ui.welt()); } catch (e) { /* stumm */ } };
  const name = p => p.ich ? "Du" : p.n;

  let wartenderLink = null;
  try { wartenderLink = new URLSearchParams(location.search).get("woche"); } catch (e) { /* ohne Link */ }

  /* ---------------- Dialog ---------------- */
  let dlg = null, weltId = "meer", woche = 0;
  const heute = () => K.heuteNummer();

  function tabelle(s) {
    const h = heute();
    return `<div class="wo-rahmen"><table class="wo-tab">
      <caption>Tiefe je Tag in Tausend ${esc(K.welt(weltId).einheit === "m" ? "Metern" : K.welt(weltId).einheit + "n")}, Tagessieg hervorgehoben</caption>
      <thead><tr><td></td>${s.tage.map((nr, i) => `<th scope="col"${nr === h ? ' class="heute"' : ""}>${WOCHENTAGE[i]}</th>`).join("")}</tr></thead>
      <tbody>${s.leute.map(p => `<tr${p.ich ? ' class="ich"' : ""}><th scope="row">${esc(name(p))}</th>${s.tage.map(nr => {
        const t = nr && p.tag[nr];
        if (!t) return `<td class="leer">${nr && nr <= h ? "–" : ""}</td>`;
        return `<td${t.platz === 1 ? ' class="sieg"' : ""} title="${esc(K.ui.fmt(t.m, weltId))}">${(t.m / 1000).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function zeichne() {
    const d = dlg, w = K.welt(weltId), s = stand(weltId, woche, heute()), jetzt = wocheVon(heute());
    d.titel.textContent = "🏆 Wochenwertung";
    const ich = s.leute.find(p => p.ich), mehrere = s.leute.length >= 2;
    d.body.innerHTML = `
      <div class="wo-kopf">
        <button type="button" class="wo-pfeil" data-schritt="-1" aria-label="Woche davor"${woche <= 0 ? " disabled" : ""}>‹</button>
        <div><b>${woche === jetzt ? "Diese Woche" : woche === jetzt - 1 ? "Letzte Woche" : "Woche"}</b><span>${w.icon} ${esc(w.name)}</span> <span class="nw">${esc(zeitraum(woche))}</span></div>
        <button type="button" class="wo-pfeil" data-schritt="1" aria-label="Woche danach"${woche >= jetzt ? " disabled" : ""}>›</button>
      </div>
      ${s.leute.length ? `<ol class="rang">${s.leute.map((p, i) => `
        <li class="${p.ich ? "ich" : ""}" style="--i:${i}"><span class="platz">${mehrere ? platzText(p) : w.icon}</span>
          <span class="wer">${esc(p.ich && p.n ? p.n : name(p))}${p.ich && p.n ? " <small>(du)</small>" : ""}</span>
          <span class="meter">${esc(K.ui.fmt(p.m, weltId))}</span>
          <span class="emo wo-info">${p.gespielt} ${p.gespielt === 1 ? "Tag" : "Tage"}${mehrere ? ` · ${p.siege} ${p.siege === 1 ? "Tagessieg" : "Tagessiege"}` : ""}</span></li>`).join("")}</ol>
        ${tabelle(s)}` : `<p class="ex-info">In dieser Woche hat hier noch keiner gespielt.</p>`}
      <p class="ex-tipp ex-info">Es zählt die Summe aller Tagesgänge, auch nachgeholter. ${mehrere
        ? "Der Wochen-Link bringt alle Tage auf einmal mit."
        : "Teil den Wochen-Link: Schicken deine Freunde ihren zurück, steht ihr hier zusammen."}</p>
      ${ich && !K.ich().name ? `<label class="name-zeile">Dein Name <input id="woName" type="text" maxlength="20" autocomplete="nickname" spellcheck="false" placeholder="z. B. Lena"></label>` : ""}
      <div class="meldung" id="woMeldung" aria-live="polite"></div>`;
    d.fuss.innerHTML = "";
    if (s.leute.length) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn primaer"; b.textContent = "Wochenstand teilen";
      b.addEventListener("click", () => teile(s));
      d.fuss.appendChild(b);
    }
  }

  async function teile(s) {
    const feld = $("woName"), meldung = $("woMeldung");
    if (feld && !K.setzeName(feld.value)) {
      meldung.textContent = "Trag erst deinen Namen ein, sonst weiß keiner, wer das ist.";
      feld.focus();
      return ton("falsch");
    }
    ton("klick");
    const w = K.welt(weltId), l = s.leute.map(p => p.ich ? Object.assign({}, p, { n: K.ich().name || "Ich" }) : p);
    const zeilen = l.slice(0, 6).map(p => `${platzText(p)} ${p.n} ${K.ui.fmt(p.m, weltId)}`).join("\n") + (l.length > 6 ? "\n…" : "");
    await K.ui.teileText(`🏆 ${w.logo} · Woche ${zeitraum(woche)}\n${zeilen}\nLink öffnen, dann hast du alle Tage:\n${link(weltId, woche, heute())}`, meldung);
    zeichneStart();
  }

  function oeffne(opt) {
    if (!dlg) {
      dlg = K.extras.baueDialog("woDialog", "wo-dialog");
      dlg.body.addEventListener("click", ev => {
        const b = ev.target.closest("[data-schritt]");
        if (!b) return;
        woche = Math.max(0, Math.min(wocheVon(heute()), woche + Number(b.dataset.schritt)));
        ton("klick");
        const richtung = b.dataset.schritt;
        zeichne();
        const neu = dlg.body.querySelector(`[data-schritt="${richtung}"]:not(:disabled)`) || dlg.body.querySelector("[data-schritt]:not(:disabled)");
        if (neu) neu.focus();
      });
    }
    weltId = (opt && opt.welt) || K.ui.welt();
    woche = opt && opt.woche != null ? opt.woche : wocheVon(heute());
    zeichne();
    K.extras.oeffne(dlg);
    dlg.zu.focus();
  }

  /* ---------------- Zeile auf Start- und Ergebnis-Seite ---------------- */
  function zeile(host, w, nurMitFreunden) {
    let b = host.querySelector(".wo-zeile");
    const s = stand(K.ui.welt(), w, heute()), ich = s.leute.find(p => p.ich);
    if (!s.leute.length || (nurMitFreunden && s.leute.length < 2)) { if (b) b.remove(); return false; }
    if (!b) {
      b = document.createElement("button");
      b.type = "button"; b.className = "wo-zeile";
      b.addEventListener("click", () => { ton("klick"); oeffne({ woche: Number(b.dataset.woche) }); });
      host.appendChild(b);
    }
    b.dataset.woche = w;
    const wann = w === wocheVon(heute()) ? "Diese Woche" : "Letzte Woche";
    const text = s.leute.length < 2 ? (ich ? esc(K.ui.fmt(ich.m)) : `${esc(s.leute[0].n)} ${esc(K.ui.fmt(s.leute[0].m))}`)
      : ich ? `Platz ${ich.platz} von ${s.leute.length} · ${esc(K.ui.fmt(ich.m))}` : `${esc(s.leute[0].n)} führt mit ${esc(K.ui.fmt(s.leute[0].m))}`;
    b.innerHTML = `<span aria-hidden="true">🏆</span> <span>${wann}: <b>${text}</b></span> <span class="wo-mehr" aria-hidden="true">›</span>`;
    return true;
  }
  const startHost = document.createElement("div");
  startHost.className = "wo-start";
  $("startExtras").insertAdjacentElement("beforebegin", startHost); // unter den großen Knöpfen: „Abtauchen!“ soll oben bleiben
  function zeichneStart() {
    const w = wocheVon(heute());
    // Montagfrüh ist die neue Woche noch leer: dann steht hier, wie die letzte ausgegangen ist
    if (!zeile(startHost, w) && w > 0) zeile(startHost, w - 1);
  }

  K.an("start", () => {
    zeichneStart();
    if (wartenderLink == null) return;
    const code = wartenderLink;
    wartenderLink = null;
    try { history.replaceState(null, "", location.pathname); } catch (e) { /* egal */ }
    setTimeout(async () => {
      const r = empfange(code, heute());
      if (!r) return K.ui.toast("Der Link ist leider kaputt oder unvollständig 🫧");
      await K.ui.setzeWelt(r.welt, false);
      K.ui.startseite();
      oeffne({ welt: r.welt, woche: r.woche });
      K.ui.toast(r.ergebnisse ? `${r.ergebnisse} ${r.ergebnisse === 1 ? "Ergebnis" : "Ergebnisse"} übernommen: ${r.leute.slice(0, 3).join(", ")}${r.leute.length > 3 ? " …" : ""}` : "Die Wochenwertung ist auf dem neuesten Stand.");
    }, 0);
  });
  K.an("ergebnis", d => {
    const box = $("rangBox");
    let host = box.querySelector(".wo-erg");
    if (!host) { host = document.createElement("div"); host.className = "wo-erg"; $("rangTipp").insertAdjacentElement("afterend", host); }
    host.innerHTML = "";
    if (d.runde && d.runde.modus === "tag" && wocheVon(d.runde.nr) === wocheVon(heute())) zeile(host, wocheVon(d.runde.nr), true);
  });

  K.woche.oeffne = oeffne;
})(window.K);
