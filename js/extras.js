/* =========================================================================
   KRILLIARDE – Extras: alle Antworten ansehen, Archiv, Themenrunde, Tiefenvergleich
   Dockt über Ereignisse (K.an) und die Andockstellen #startExtras, #auflExtras, #ergExtras an.
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  const MAX_METER = 7000;
  const OBEN_NACH_UNTEN = ["plankton", "besser", "schwarm", "rar", "tief", "krill"];
  const ARCHIV_SEITE = 30;

  const $ = id => document.getElementById(id);
  const esc = s => K.ui.esc(s == null ? "" : s);
  const welt = () => K.ui.welt();
  const zahl = n => Number(n).toLocaleString("de-DE");
  const nurZahl = x => (typeof x === "number" && isFinite(x) ? x : 0);

  /* ---------------- Dialog-Grundgerüst (einmal anlegen, wiederverwenden) ---------------- */
  // Kopf mit Titel + Schließen, scrollbarer Körper, fester Fuß
  function baueDialog(id, klasse) {
    const dlg = document.createElement("dialog");
    dlg.id = id;
    dlg.className = "ex-dialog " + (klasse || "");
    dlg.setAttribute("aria-labelledby", id + "Titel");
    dlg.innerHTML = `<div class="ex-kopf"><h2 id="${id}Titel"></h2>
        <button type="button" class="ex-zu" aria-label="Schließen">✕</button></div>
      <div class="ex-body"></div><div class="ex-fuss"></div>`;
    dlg.querySelector(".ex-zu").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", ev => { if (ev.target === dlg) dlg.close(); }); // Klick auf den Hintergrund
    document.body.appendChild(dlg);
    return {
      dlg,
      titel: dlg.querySelector("h2"),
      body: dlg.querySelector(".ex-body"),
      fuss: dlg.querySelector(".ex-fuss"),
      zu: dlg.querySelector(".ex-zu")
    };
  }
  function oeffne(d) {
    if (!d.dlg.open) d.dlg.showModal();
    d.body.scrollTop = 0;
  }

  /* ---------------- 1. Alle Antworten ---------------- */
  // Eine Darstellung für Auflösung und Ergebnis-Seite.
  // eigene = { anzeige, stufe }, eine Liste davon (Fischzug) oder null – wird hervorgehoben
  function antwortenHTML(frage, weltId, eigene) {
    const eintraege = (frage && frage.eintraege) || [];
    const stufen = K.welt(weltId).stufen;
    const offen = (Array.isArray(eigene) ? eigene : eigene ? [eigene] : []).slice(); // jede nur einmal hervorheben, auch wenn die Anzeige doppelt vorkommt
    const istEigen = e => {
      const i = offen.findIndex(x => x && e.anzeige === x.anzeige && e.stufe === x.stufe);
      if (i < 0) return false;
      offen.splice(i, 1);
      return true;
    };
    let html = "";
    OBEN_NACH_UNTEN.forEach(stufe => {
      const liste = eintraege.filter(e => e.stufe === stufe && e.anzeige);
      if (!liste.length) return; // z. B. „Besserwisser“ nur, wenn die Frage welche hat
      const s = stufen[stufe];
      liste.sort((a, b) => String(a.anzeige).localeCompare(String(b.anzeige), "de"));
      const meter = K.meter(K.STUFEN[stufe].pts);
      html += `<section class="ex-grp" style="--sf:${s.farbe}">
        <div class="ex-gkopf"><span class="ex-sp">${K.G.sprite(K.G.spriteName(stufe, weltId), 3)}</span>
          <span class="ex-gname">${esc(K.ui.stufeName(stufe, weltId))}</span>
          <span class="ex-rechts"><span class="ex-n">${liste.length}×</span>
          <span class="ex-m">+${esc(K.ui.fmt(meter, weltId))}</span></span></div>
        <ul class="ex-liste">${liste.map(e => istEigen(e)
          ? `<li class="ex-ich"><span aria-hidden="true">★ </span>${esc(e.anzeige)}<span class="ex-sr"> (deine Antwort)</span></li>`
          : `<li>${esc(e.anzeige)}</li>`).join("")}</ul></section>`;
    });
    return html || `<p class="ex-leer">Zu dieser Frage gibt es keine Antworten.</p>`;
  }

  // eigene Antwort im scrollbaren Kasten mittig zeigen, ohne die Seite dahinter zu verschieben
  function zeigeEigene(kasten) {
    const ich = kasten.querySelector(".ex-ich");
    if (!ich) return;
    const k = kasten.getBoundingClientRect(), r = ich.getBoundingClientRect();
    kasten.scrollTop += r.top - k.top - (kasten.clientHeight - r.height) / 2;
  }

  let antwortenDlg = null;
  function zeigeAlleAntworten(frage, weltId, eigene) {
    if (!antwortenDlg) antwortenDlg = baueDialog("exAntworten", "ex-antworten");
    const d = antwortenDlg, n = (frage.eintraege || []).length;
    d.titel.textContent = frage.text;
    let kopf = `<p class="ex-info">${n} Antworten zählen in dieser Frage.`;
    if (Array.isArray(eigene)) kopf += eigene.length ? ` <b>${eigene.length}</b> davon hattest du (★).` : ` Du hattest keine davon.`;
    else if (eigene && eigene.anzeige) kopf += ` Deine: <b>${esc(eigene.anzeige)}</b>.`;
    else kopf += ` Du hattest keine Antwort.`;
    kopf += `</p>`;
    d.body.innerHTML = kopf + antwortenHTML(frage, weltId, eigene);
    d.fuss.innerHTML = "";
    const zu = document.createElement("button");
    zu.type = "button"; zu.className = "btn primaer"; zu.textContent = "Schließen";
    zu.addEventListener("click", () => d.dlg.close());
    d.fuss.appendChild(zu);
    oeffne(d);
    d.zu.focus();
    zeigeEigene(d.body);
  }

  K.extras = { zeigeAlleAntworten, baueDialog, oeffne }; // für andere Module (js/fischzug.js, js/woche.js, js/bild.js)

  // In der Auflösung: einklappbar, Inhalt erst beim ersten Aufklappen
  K.an("antwort", d => {
    if (d.nachgeholt || !d.frage || !d.frage.eintraege || !d.frage.eintraege.length) return;
    const host = $("auflExtras");
    if (!host || host.querySelector(".ex-alle-aufl")) return;
    const weltId = d.frage.welt || welt();
    const eigene = d.eintrag ? { anzeige: d.eintrag.anzeige, stufe: d.eintrag.stufe } : null;
    const det = document.createElement("details");
    det.className = "ex-alle-aufl";
    const sum = document.createElement("summary");
    sum.textContent = `Alle ${d.frage.eintraege.length} Antworten ansehen`;
    // Enter soll hier auf- und zuklappen, nicht (über den Kern) zur nächsten Frage springen
    sum.addEventListener("keydown", ev => { if (ev.key === "Enter") ev.stopPropagation(); });
    const inhalt = document.createElement("div");
    inhalt.className = "ex-aufl-inhalt";
    inhalt.setAttribute("aria-live", "off"); // #aufloesung ist eine Live-Region: nicht 250 Antworten vorlesen
    det.appendChild(sum); det.appendChild(inhalt);
    let gebaut = false;
    det.addEventListener("toggle", () => {
      if (!det.open) return;
      if (!gebaut) { gebaut = true; inhalt.innerHTML = antwortenHTML(d.frage, weltId, eigene); }
      zeigeEigene(inhalt);
      // „Weiter“ soll nach dem Aufklappen sichtbar bleiben, die Überschrift aber auch
      const weiter = $("btnWeiter");
      if (weiter) weiter.scrollIntoView({ block: "nearest" });
      if (det.getBoundingClientRect().top < 0) det.scrollIntoView({ block: "start" });
    });
    host.appendChild(det);
  });

  // Auf der Ergebnis-Seite: kleiner Knopf pro Zeile
  K.an("ergebnis", d => {
    const r = d.runde;
    if (!r || !r.fragen) return;
    document.querySelectorAll("#ergListe > li").forEach((li, pos) => {
      const i = li.dataset.i != null ? parseInt(li.dataset.i, 10) : pos; // data-i vom Kern, sonst Reihenfolge
      const f = r.fragen[i];
      if (!f || !f.eintraege || !f.eintraege.length || li.querySelector(".ex-alle")) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "ex-alle";
      b.textContent = `Alle ${f.eintraege.length} Antworten`;
      b.setAttribute("aria-label", `Alle ${f.eintraege.length} Antworten ansehen: ${f.text}`); // sichtbarer Text vorn im Namen
      b.addEventListener("click", () => {
        const a = r.antworten && r.antworten[i];
        zeigeAlleAntworten(f, f.welt || r.welt || welt(), a && a.anzeige ? { anzeige: a.anzeige, stufe: a.stufe } : null);
      });
      li.appendChild(b);
    });
  });

  /* ---------------- 2. Archiv ---------------- */
  function wochentag(nr) {
    return new Date(K.START + (nr - 1) * 86400000).toLocaleDateString("de-DE", { timeZone: "UTC", weekday: "short" }).replace(".", "");
  }
  function tagStand(weltId, nr) {
    const fs = K.speicher.lies(K.fortschrittKey(K.tagGruppe(weltId, nr)));
    const a = fs && Array.isArray(fs.antworten) ? fs.antworten : [];
    if (!a.length) return { art: "offen" };
    const stufen = K.welt(weltId).stufen;
    if (fs.fertig) {
      const pts = a.reduce((s, x) => s + nurZahl(K.STUFEN[x && x.stufe] && K.STUFEN[x.stufe].pts), 0);
      const emojis = a.map(x => (x && stufen[x.stufe] && stufen[x.stufe].emoji) || "❔").join("");
      return { art: "fertig", m: K.meter(pts), emojis };
    }
    const n = Math.min(K.FRAGEN_PRO_TAG, a.length + (fs.offen === a.length ? 1 : 0));
    return { art: "angefangen", n };
  }

  let archivDlg = null, archivPos = 0, archivListe = null;
  function archivZeile(nr, weltId, andere, heute) {
    const s = tagStand(weltId, nr), o = tagStand(andere, nr);
    const w = K.welt(weltId);
    let rechts;
    if (s.art === "fertig") rechts = `<span class="ex-tm">${esc(K.ui.fmt(s.m, weltId))}</span><span class="ex-te">${esc(s.emojis)}</span>`;
    else if (s.art === "angefangen") rechts = `<span class="ex-tm ex-halb">${s.n}/${K.FRAGEN_PRO_TAG}</span><span class="ex-te">angefangen</span>`;
    else rechts = `<span class="ex-tm ex-leise">offen</span><span class="ex-te">${nr === heute ? "heute dran" : "nachholen"}</span>`;
    const ow = K.welt(andere);
    const oText = o.art === "fertig" ? esc(K.ui.fmt(o.m, andere)) : o.art === "angefangen" ? `${o.n}/${K.FRAGEN_PRO_TAG}` : "–";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ex-tag " + s.art + (nr === heute ? " heute" : "");
    b.dataset.nr = nr;
    b.innerHTML = `<span class="ex-tnr">#${nr}</span>
      <span class="ex-tdatum"><span class="ex-dz"><b>${esc(wochentag(nr))}, ${esc(K.datumVon(nr))}</b>${nr === heute ? ` <em class="ex-heute-tag">heute</em>` : ""}</span>
        <small>${ow.icon} ${esc(ow.name)}: ${oText}</small></span>
      <span class="ex-tstand">${rechts}</span>`;
    b.setAttribute("aria-label", `Tag ${nr}, ${wochentag(nr)} ${K.datumVon(nr)}. ${w.name}: ${
      s.art === "fertig" ? "gespielt, " + K.ui.fmt(s.m, weltId) : s.art === "angefangen" ? "angefangen, " + s.n + " von " + K.FRAGEN_PRO_TAG : "offen"
    }. ${ow.name}: ${o.art === "fertig" ? "gespielt" : o.art === "angefangen" ? "angefangen" : "offen"}.`);
    return b;
  }
  function archivMehr(heute, weltId, andere, fokus) {
    const alt = archivListe.querySelector(".ex-mehr");
    if (alt) alt.remove();
    const von = heute - archivPos, bis = Math.max(1, von - ARCHIV_SEITE + 1);
    let erste = null;
    for (let nr = von; nr >= bis; nr--) {
      const z = archivZeile(nr, weltId, andere, heute);
      archivListe.appendChild(z);
      if (!erste) erste = z;
    }
    archivPos += von - bis + 1;
    if (bis > 1) {
      const m = document.createElement("button");
      m.type = "button"; m.className = "btn ex-mehr";
      m.textContent = `Ältere Tage anzeigen (${bis - 1})`;
      m.addEventListener("click", () => archivMehr(heute, weltId, andere, true));
      archivListe.appendChild(m);
    }
    if (fokus && erste) erste.focus();
  }

  function oeffneArchiv() {
    if (!archivDlg) {
      archivDlg = baueDialog("exArchiv", "ex-archiv");
      archivDlg.body.addEventListener("click", ev => {
        const b = ev.target.closest(".ex-tag");
        if (!b) return;
        const nr = parseInt(b.dataset.nr, 10);
        archivDlg.dlg.close();
        // Dialog über Mitternacht offen? Erst den neuen Tag übernehmen, sonst springt der Kern
        // beim Aufbau der Startseite vom gewählten (gestrigen) Tag auf den neuen.
        if (K.heuteNummer() !== K.ui.heute()) K.ui.startseite();
        K.ui.geheZuTag(nr);
      });
    }
    const d = archivDlg, weltId = welt(), andere = weltId === "meer" ? "mine" : "meer", heute = K.ui.heute();
    d.titel.textContent = "🗓️ Archiv";
    // Zusammenfassung über alle Tage in dieser Welt
    let gespielt = 0, angefangen = 0, beste = null;
    for (let nr = 1; nr <= heute; nr++) {
      const s = tagStand(weltId, nr);
      if (s.art === "fertig") { gespielt++; if (!beste || s.m > beste.m) beste = { m: s.m, nr }; }
      else if (s.art === "angefangen") angefangen++;
    }
    const w = K.welt(weltId);
    d.body.innerHTML = `<p class="ex-info"><b>${gespielt} von ${heute} ${heute === 1 ? "Tag" : "Tagen"}</b> gespielt (${w.icon} ${esc(w.name)})${
      angefangen ? `, ${angefangen} angefangen` : ""}.${beste ? `<br>Bester Tag: #${beste.nr} mit ${esc(K.ui.fmt(beste.m, weltId))}.` : ""}</p>
      <p class="ex-info ex-tipp">Tippe einen Tag an, um ihn auf der Startseite zu öffnen.</p>
      <div class="ex-tage"></div>`;
    archivListe = d.body.querySelector(".ex-tage");
    archivPos = 0;
    archivMehr(heute, weltId, andere, false);
    d.fuss.innerHTML = "";
    const zu = document.createElement("button");
    zu.type = "button"; zu.className = "btn"; zu.textContent = "Schließen";
    zu.addEventListener("click", () => d.dlg.close());
    d.fuss.appendChild(zu);
    oeffne(d);
    const erste = archivListe.querySelector(".ex-tag");
    (erste || d.zu).focus();
  }

  /* ---------------- 3. Themenrunde ---------------- */
  let themenDlg = null;
  function gespeicherteThemen(weltId, kategorien) {
    const roh = K.speicher.lies("themen:" + weltId);
    const bekannt = new Set(kategorien.map(k => k.kat));
    return new Set(Array.isArray(roh) ? roh.filter(k => typeof k === "string" && bekannt.has(k)) : []);
  }
  function oeffneThemen() {
    if (!themenDlg) themenDlg = baueDialog("exThemen", "ex-themen");
    const d = themenDlg, weltId = welt(), w = K.welt(weltId);
    const kategorien = K.kategorien(weltId);
    const gewaehlt = gespeicherteThemen(weltId, kategorien);
    d.titel.textContent = "🎯 Themenrunde";
    d.body.innerHTML = `<p class="ex-info">Such dir Themen aus. ${w.name} zieht ${K.FRAGEN_PRO_TAG} Fragen daraus.</p>
      <div class="ex-werkzeug"><button type="button" class="ex-mini" data-a="alle">Alle</button>
        <button type="button" class="ex-mini" data-a="keine">Keine</button></div>
      <div class="ex-chips" role="group" aria-label="Themen">${kategorien.map(k =>
        `<button type="button" class="ex-chip" aria-pressed="false" data-kat="${esc(k.kat)}">${esc(k.kat)} <small>${k.n}</small></button>`).join("")}</div>`;
    d.fuss.className = "ex-fuss ex-fuss-zwei";
    d.fuss.innerHTML = `<div class="ex-zahl" aria-live="polite"></div>
      <button type="button" class="btn primaer" data-a="start">Runde starten</button>
      <button type="button" class="btn" data-a="duell" aria-label="Als Duell mit Freunden spielen">⚔️ Als Duell</button>`;
    const chips = [...d.body.querySelectorAll(".ex-chip")];
    const zahlEl = d.fuss.querySelector(".ex-zahl");
    const bStart = d.fuss.querySelector('[data-a="start"]'), bDuell = d.fuss.querySelector('[data-a="duell"]');
    const nach = Object.fromEntries(kategorien.map(k => [k.kat, k.n]));

    function aktualisiere(speichern) {
      chips.forEach(c => c.setAttribute("aria-pressed", gewaehlt.has(c.dataset.kat) ? "true" : "false"));
      let n = 0; gewaehlt.forEach(k => { n += nach[k] || 0; });
      if (!gewaehlt.size) zahlEl.innerHTML = `Wähle mindestens ein Thema.`;
      else if (n < K.FRAGEN_PRO_TAG) zahlEl.innerHTML = `<b>${n} ${n === 1 ? "Frage" : "Fragen"}</b> in ${gewaehlt.size === 1 ? "diesem Thema" : "diesen Themen"}. Der Rest wird mit anderen Themen aufgefüllt.`;
      else zahlEl.innerHTML = `<b>${zahl(n)} Fragen</b> in ${gewaehlt.size} ${gewaehlt.size === 1 ? "Thema" : "Themen"}.`;
      bStart.disabled = bDuell.disabled = !gewaehlt.size;
      if (speichern) K.speicher.schreib("themen:" + weltId, [...gewaehlt]);
    }
    d.body.onclick = ev => {
      const c = ev.target.closest(".ex-chip"), a = ev.target.closest("[data-a]");
      if (c) { gewaehlt.has(c.dataset.kat) ? gewaehlt.delete(c.dataset.kat) : gewaehlt.add(c.dataset.kat); aktualisiere(true); }
      else if (a) {
        gewaehlt.clear();
        if (a.dataset.a === "alle") kategorien.forEach(k => gewaehlt.add(k.kat));
        aktualisiere(true);
      }
    };
    d.fuss.onclick = ev => {
      const b = ev.target.closest("[data-a]");
      if (!b || b.disabled || !gewaehlt.size) return;
      const kats = [...gewaehlt];
      d.dlg.close();
      if (b.dataset.a === "start") K.ui.starteEndlos({ kats });
      else if (b.dataset.a === "duell") K.ui.neuesDuell({ kats });
    };
    aktualisiere(false);
    oeffne(d);
    (chips.find(c => c.getAttribute("aria-pressed") === "true") || chips[0] || d.zu).focus();
  }

  /* ---------------- Knöpfe auf der Startseite ---------------- */
  // Kacheln nach dem Muster aus style.css („Kacheln unter den Startknöpfen“): Symbol oben, kurzes Wort darunter.
  // Das Logbuch (profil.js) soll als letzte Kachel stehen: hängt es schon da, kommen wir davor.
  function startKnoepfe() {
    const host = $("startExtras");
    if (!host || host.querySelector("#btnArchiv")) return;
    const knopf = (id, ico, text, label, fn) => {
      const b = document.createElement("button");
      b.type = "button"; b.id = id; b.className = "btn";
      b.innerHTML = `<span class="se-ico" aria-hidden="true">${ico}</span><span class="se-txt">${text}</span>`;
      if (label) b.setAttribute("aria-label", label);
      b.addEventListener("click", () => { try { K.G.ton("klick", welt()); } catch (e) { /* egal */ } fn(); });
      host.insertBefore(b, host.querySelector("[data-modul=profil]"));
    };
    knopf("btnArchiv", "🗓️", "Archiv", null, oeffneArchiv);
    knopf("btnThemen", "🎯", "Themen", "Themenrunde", oeffneThemen);
  }
  startKnoepfe();

  // Zeigt die Startseite einen Archiv-Tag, gibt's den Weg zurück
  K.an("start", d => {
    const host = $("startExtras");
    if (!host) return;
    const alt = host.querySelector(".ex-heute");
    if (alt) alt.remove();
    if (d.tagNr === d.heute) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn primaer se-breit ex-heute";
    b.textContent = "↩ Zurück zu heute";
    b.addEventListener("click", () => { try { K.G.ton("klick", welt()); } catch (e) { /* egal */ } K.ui.geheZuTag(K.ui.heute()); });
    host.insertBefore(b, host.firstChild);
  });

  /* ---------------- 4. Tiefenvergleich ---------------- */
  const HOEHE = 220, LABEL_HOEHE = 20;

  // stückweise lineare Skala: jede Zone gleich hoch
  function yVon(meter, zonen) {
    const m = Math.max(0, Math.min(MAX_METER, nurZahl(meter)));
    const h = HOEHE / zonen.length;
    let i = 0;
    zonen.forEach((z, k) => { if (m >= z.ab) i = k; });
    const lo = zonen[i].ab, hi = i + 1 < zonen.length ? zonen[i + 1].ab : MAX_METER;
    return (i + (hi > lo ? (m - lo) / (hi - lo) : 0)) * h;
  }

  function spielerFuerProfil(runde, meter) {
    let liste = null;
    if (runde.g) {
      try { liste = K.ergebnisse(runde.g); } catch (e) { liste = null; }
    }
    const anzahl = runde.fragen ? runde.fragen.length : 0;
    // Stufenfolge für das Replay: nur vollständige Folgen (alte Links können kürzer sein)
    const stufenVon = p => (typeof p.s === "string" && p.s.length === anzahl && /^[pbsrtkn]+$/.test(p.s)) ? [...p.s].map(c => K.stufeVonCode(c)) : null;
    const eigeneSt = (runde.antworten && anzahl && runde.antworten.length === anzahl) ? runde.antworten.map(a => (a && a.stufe) || "nix") : null;
    if (!Array.isArray(liste) || liste.length < 2) return [{ name: "Du", m: meter, ich: true, st: eigeneSt }];
    let l = liste.map(p => ({ name: p.ich ? "Du" : (p.n || "Unbekannt"), m: nurZahl(p.m), ich: !!p.ich, st: p.ich ? (eigeneSt || stufenVon(p)) : stufenVon(p) }));
    if (l.length > 8) {
      const ich = l.find(p => p.ich);
      l = l.filter(p => !p.ich).slice(0, ich ? 7 : 8);
      if (ich) l.push(ich);
    }
    if (!l.some(p => p.ich)) l.push({ name: "Du", m: meter, ich: true, st: eigeneSt });
    return l;
  }

  function tiefenprofil(runde, meter) {
    const weltId = runde.welt || welt(), w = K.welt(weltId), zonen = K.ui.zonen(weltId);
    // Skin-Art: "tiefe" (Standard, 0 steht oben), "weite" (ebenso) oder "hoehe" (0 steht unten, es geht nach oben)
    const art = K.ui.skin(weltId).art, hoch = art === "hoehe";
    const titel = hoch ? "Höhenprofil" : art === "weite" ? "Weitenprofil" : "Tiefenprofil";
    const h = HOEHE / zonen.length;
    const spieler = spielerFuerProfil(runde, nurZahl(meter));
    // Marken am Rand (0 m, 7.000 m) ganz im Bild halten
    spieler.forEach(p => {
      const y = yVon(p.m, zonen);
      p.y = Math.min(HOEHE - 8, Math.max(8, hoch ? HOEHE - y : y));
    });
    // Beschriftungen entzerren: von oben nach unten schieben, am Boden zurückstauchen
    const sortiert = spieler.slice().sort((a, b) => a.y - b.y || (b.ich ? 1 : 0) - (a.ich ? 1 : 0));
    const halb = LABEL_HOEHE / 2;
    sortiert.forEach((p, i) => { p.ly = Math.max(halb, i ? Math.max(p.y, sortiert[i - 1].ly + LABEL_HOEHE) : p.y); });
    const n = sortiert.length;
    if (n && sortiert[n - 1].ly > HOEHE - halb) {
      sortiert[n - 1].ly = HOEHE - halb;
      for (let i = n - 2; i >= 0; i--) sortiert[i].ly = Math.min(sortiert[i].ly, sortiert[i + 1].ly - LABEL_HOEHE);
    }
    // Bänder in der Reihenfolge, in der sie im Bild stehen (oberstes zuerst)
    const reihen = zonen.map((z, i) => ({ z, i }));
    if (hoch) reihen.reverse();
    const baender = reihen.map((r, k) => `<div class="ex-band" style="top:${k * h}px;height:${h}px;--zf:var(--zf${r.i})">
        <span class="ex-bn">${esc(r.z.name)}</span><span class="ex-bm">ab ${zahl(r.z.ab)} ${esc(w.einheit)}</span></div>`).join("");
    const linien = sortiert.map(p => `<line x1="45%" y1="${p.y.toFixed(1)}" x2="52%" y2="${p.ly.toFixed(1)}" class="${p.ich ? "ich" : ""}"/>`).join("");
    const punkte = sortiert.slice().sort((a, b) => (a.ich ? 1 : 0) - (b.ich ? 1 : 0)).map(p =>
      `<span class="ex-punkt${p.ich ? " ich" : ""}" style="top:${p.y.toFixed(1)}px"></span>`).join("");
    const labels = sortiert.map(p => `<div class="ex-label${p.ich ? " ich" : ""}" style="top:${(p.ly - halb).toFixed(1)}px">
        <span class="ex-ln">${esc(p.name)}</span><span class="ex-lm">${esc(zahl(p.m))}</span></div>`).join("");
    const beschreibung = titel + ": " + spieler.map(p => `${p.name} ${K.ui.fmt(p.m, weltId)}`).join(", ");
    const box = document.createElement("div");
    box.className = "ex-tiefe";
    box.innerHTML = `<div class="ex-tkopf">${titel}</div>
      <div class="ex-fl" style="height:${HOEHE}px" role="img" aria-label="${esc(beschreibung)}">
        ${baender}<div class="ex-schacht"></div>
        <svg class="ex-conn" width="100%" height="${HOEHE}" aria-hidden="true">${linien}</svg>
        ${punkte}${labels}</div>
      <div class="ex-tfuss">Jede Zone gleich hoch – nach ${hoch ? "oben" : "unten"} wird es seltener. Angaben in ${esc(w.einheit)}.</div>`;
    box._info = { spieler: sortiert, zonen, hoch, weltId };
    return box;
  }

  /* ---------------- 5. Replay-Rennen ---------------- */
  const TAKT = 780, BEWEGUNG = 560;
  const FARBEN = ["#ff7a7a", "#6bd5ff", "#9dff6b", "#ff9de0", "#ffb86b", "#b69bff"];
  const NOTEN = [392, 440, 494, 523.25, 587.33, 659.25, 783.99];
  const klammer = y => Math.min(HOEHE - 8, Math.max(8, y));
  const ton = (f, start, dauer, laut, bis) => {
    try { if (K.G.tonAn && K.G.klang) K.G.klang.note(f, start, dauer, "triangle", laut, bis); } catch (e) { /* egal */ }
  };
  const yMarke = (meter, info) => {
    const y = yVon(meter, info.zonen);
    return klammer(info.hoch ? HOEHE - y : y);
  };

  const yRenn = (meter, info) => Math.min(HOEHE - 22, Math.max(22, yMarke(meter, info)));

  function rennenAn(box, frisch) {
    const info = box._info;
    if (!info || K.G.ruhig) return;
    const fl = box.querySelector(".ex-fl"), kopf = box.querySelector(".ex-tkopf");
    const fertig = info.spieler.filter(p => p.st);
    const ich = info.spieler.find(p => p.ich);
    if (!ich || !ich.st) return; // ohne eigene Stufenfolge kein Rennen
    const N = ich.st.length;
    const andere = fertig.filter(p => !p.ich).sort((a, b) => b.m - a.m).slice(0, 6);
    const renner = [ich].concat(andere).sort((a, b) => b.m - a.m || (b.ich ? 1 : 0) - (a.ich ? 1 : 0));
    const solo = renner.length < 2;

    // Bedienung am Kopf
    const frage = document.createElement("span"); frage.className = "ex-frage";
    const knopf = document.createElement("button");
    knopf.type = "button"; knopf.className = "ex-replay"; knopf.textContent = "▶ Replay";
    kopf.appendChild(frage); kopf.appendChild(knopf);

    let lauf = null; // { timer, raf, buehne, ... }

    function aufraeumen() {
      if (!lauf) return;
      clearTimeout(lauf.timer); cancelAnimationFrame(lauf.raf);
      lauf.buehne.remove();
      box.classList.remove("ex-renn");
      frage.textContent = "";
      knopf.textContent = "▶ Replay";
      lauf = null;
    }

    function start(warten) {
      aufraeumen();
      const buehne = document.createElement("div");
      buehne.className = "rn-buehne" + (solo ? " rn-solo" : "");
      buehne.setAttribute("aria-hidden", "true");
      const spur = solo ? [45] : renner.map((p, i) => 12 + i * (renner.length > 1 ? 74 / (renner.length - 1) : 0));
      const breite = Math.max(200, fl.clientWidth);
      buehne.style.setProperty("--lb", Math.min(84, Math.max(30, Math.floor(breite * 0.74 / Math.max(1, renner.length - 1)) - 3)) + "px");
      let farbNr = 0;
      const tokens = renner.map((p, i) => {
        const el = document.createElement("div");
        el.className = "rn-tok" + (p.ich ? " ich" : "");
        el.style.left = spur[i] + "%";
        el.style.setProperty("--c", p.ich ? "var(--gold)" : FARBEN[farbNr++ % FARBEN.length]);
        el.innerHTML = `<div class="rn-in"><span class="rn-nm">${esc(p.name)}</span><span class="rn-dot"></span><span class="rn-z">0</span></div>`;
        buehne.appendChild(el);
        return { p, el, z: el.querySelector(".rn-z"), cum: 0, anzeige: 0, spur: spur[i], y: 0 };
      });
      const krone = document.createElement("div");
      krone.className = "rn-krone"; krone.innerHTML = `<span>👑</span>`; krone.style.opacity = "0";
      buehne.appendChild(krone);
      fl.appendChild(buehne);
      box.classList.add("ex-renn");
      knopf.textContent = "⏭ Ziel";
      const L = lauf = { timer: 0, raf: 0, buehne, tokens, krone, rang: tokens.slice(), fuehrer: null };
      tokens.forEach(t => { t.y = yRenn(0, info); t.el.style.transform = `translateY(${t.y}px)`; });
      frage.textContent = `Frage 0/${N}`;

      let takt = 0;
      function beat() {
        if (lauf !== L || !box.isConnected || !box.offsetParent || document.hidden) return aufraeumen();
        if (takt >= N) return ziel();
        const i = takt++;
        frage.textContent = `Frage ${i + 1}/${N}`;
        const alt = L.rang.slice();
        tokens.forEach(t => {
          const stufe = t.p.st[i], pts = K.meter(K.STUFEN[stufe] ? K.STUFEN[stufe].pts : 0);
          t.von = t.cum; t.cum += pts;
          if (pts) { t.y = yRenn(t.cum, info); t.el.style.transform = `translateY(${t.y}px)`; }
          const sf = K.ui.stufe(stufe) || {};
          if (pts) {
            const pop = document.createElement("span");
            pop.className = "rn-pop"; pop.textContent = sf.emoji || "•";
            if (sf.farbe) pop.style.setProperty("--sf", sf.farbe);
            t.el.appendChild(pop);
            setTimeout(() => pop.remove(), 900);
          } else {
            t.el.classList.remove("rn-zuck"); void t.el.offsetWidth; t.el.classList.add("rn-zuck");
          }
          if (solo && pts) {
            const k = document.createElement("span");
            k.className = "rn-kerbe"; k.textContent = sf.emoji || "•";
            k.style.transform = `translateY(${t.y - 9}px)`;
            buehne.appendChild(k);
          }
        });
        // Rangfolge nach dem Takt (bei Gleichstand bleibt es, wie es war)
        const neu = alt.slice().sort((a, b) => b.cum - a.cum);
        let ueber = false;
        neu.forEach((t, r) => {
          if (r < alt.indexOf(t) && t.cum > t.von) {
            ueber = true;
            t.el.classList.remove("rn-ueber"); void t.el.offsetWidth; t.el.classList.add("rn-ueber");
          }
        });
        L.rang = neu;
        ton(NOTEN[Math.min(i, NOTEN.length - 1)], 0, .11, .03);
        if (ueber) { ton(784, .1, .07, .03); ton(1174.7, .17, .12, .03); }
        // Krone zur führenden Marke
        const f = neu[0];
        if (!solo && f.cum > 0) {
          const wechsel = L.fuehrer && L.fuehrer !== f;
          L.fuehrer = f;
          krone.style.left = f.spur + "%";
          krone.style.transform = `translateY(${Math.max(0, f.y - 38)}px)`;
          krone.style.opacity = "1";
          if (wechsel) { krone.classList.remove("hops"); void krone.offsetWidth; krone.classList.add("hops"); }
        }
        zaehle(performance.now());
        L.timer = setTimeout(beat, TAKT);
      }
      // Zähler laufen zur neuen Summe (eine Schleife nur während des Takts)
      function zaehle(t0) {
        cancelAnimationFrame(L.raf);
        const tick = now => {
          if (lauf !== L) return;
          const q = Math.min(1, (now - t0) / BEWEGUNG), e = 1 - Math.pow(1 - q, 3);
          tokens.forEach(t => {
            t.anzeige = Math.round((t.von || 0) + (t.cum - (t.von || 0)) * e);
            const txt = zahl(t.anzeige);
            if (t.z.textContent !== txt) t.z.textContent = txt;
          });
          if (q < 1) L.raf = requestAnimationFrame(tick);
        };
        L.raf = requestAnimationFrame(tick);
      }
      function ziel() {
        const f = L.rang[0];
        f.el.classList.add("rn-sieg");
        ton(523.25, 0, .12, .03); ton(659.25, .1, .12, .03); ton(783.99, .2, .2, .03);
        L.timer = setTimeout(gleite, solo ? 1100 : 900);
      }
      // Zum statischen Endzustand: Marken rücken in die Schachtlinie, dann wird getauscht
      function gleite() {
        if (lauf !== L) return;
        buehne.classList.add("rn-gleit");
        tokens.forEach(t => { t.el.style.left = "45%"; t.el.style.transform = `translateY(${yRenn(t.p.m, info)}px)`; });
        krone.style.opacity = "0";
        L.timer = setTimeout(aufraeumen, 380);
      }
      L.ziel = () => { // Klick ins Rennen: sofort zum Endzustand
        clearTimeout(L.timer); cancelAnimationFrame(L.raf);
        aufraeumen();
      };
      L.beginn = beat;
      if (!warten) L.timer = setTimeout(beat, 650);
    }

    fl.addEventListener("click", () => { if (lauf) lauf.ziel(); });
    knopf.addEventListener("click", () => { if (lauf) lauf.ziel(); else start(); });

    if (frisch) {
      // Startbild steht schon (alle bei 0); das Rennen beginnt, sobald das Profil im Bild ist
      start(true);
      const L0 = lauf;
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => {
          if (!es.some(e => e.isIntersecting)) return;
          io.disconnect();
          if (lauf === L0 && box.isConnected) L0.timer = setTimeout(L0.beginn, 450);
        }, { threshold: 0.6 });
        io.observe(box);
        box._io = io;
      } else L0.timer = setTimeout(L0.beginn, 450);
    }
  }

  K.an("ergebnis", d => {
    const host = $("ergExtras");
    if (!host || !d.runde) return;
    host.querySelectorAll(".ex-tiefe").forEach(x => { if (x._io) x._io.disconnect(); x.remove(); });
    const box = tiefenprofil(d.runde, d.meter);
    host.appendChild(box);
    try { rennenAn(box, !!d.frisch); } catch (e) { box.classList.remove("ex-renn"); }
  });
})(window.K);
