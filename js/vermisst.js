/* =========================================================================
   KRILLIARDE – Vermisste Antworten
   Kennt das Spiel eine Eingabe nicht, lässt sie sich nach der Frage als „fehlt in der Liste“ merken.
   Die Merkliste steht im Logbuch und kann kopiert oder als GitHub-Meldung abgeschickt werden.
   Von allein wird nichts verschickt: Es gibt keinen Server, alles bleibt im Browser, bis man selbst meldet.

   Speicher-Schlüssel `vermisst`: [ { w: "meer"|"mine", q: Frage-ID, f: Fragetext, e: Eingabe, t: Zeit } ]
   Der obere Teil kommt ohne Browser aus (Tests in tools/test.js), der untere hängt sich an die Oberfläche.
   ========================================================================= */
window.K = window.K || {};
(function (K) {
  "use strict";

  const SCHLUESSEL = "vermisst";
  const MAX_EINTRAEGE = 200, MAX_EINGABE = 60, MAX_FRAGE = 200, MAX_ZEIGEN = 3;
  const MELDE_URL = "https://github.com/ZerXs269/krillirade/issues/new";
  const norm = s => K._intern.norm(s);
  // Gekürzt wird nach Zeichen. Ein halbes Emoji ließe sich nicht in eine Adresse schreiben (encodeURIComponent
  // wirft), darum fliegen einzelne Hälften auch aus alten Einträgen raus.
  const kurz = (x, max) => (typeof x !== "string" ? "" : Array.from(x.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim())
    .filter(z => !/^[\ud800-\udfff]$/.test(z)).slice(0, max).join("").trim());
  const weltName = w => K.welt(w).name;

  /* ---------------- Speicher ---------------- */
  // macht aus beliebigem Speicherinhalt eine gültige Liste (auch für eingespielte Spielstände)
  function saeubere(roh) {
    const gesehen = new Set(), liste = [];
    (Array.isArray(roh) ? roh : []).forEach(x => {
      if (!x || typeof x !== "object" || liste.length >= MAX_EINTRAEGE) return;
      const w = x.w === "mine" ? "mine" : "meer";
      const q = typeof x.q === "string" && /^[a-z0-9]{1,16}$/.test(x.q) ? x.q : "";
      const e = kurz(x.e, MAX_EINGABE), f = kurz(x.f, MAX_FRAGE);
      const key = q + ":" + norm(e);
      if (!q || !f || !norm(e) || gesehen.has(key)) return;
      gesehen.add(key);
      const t = Number(x.t);
      liste.push({ w, q, f, e, t: isFinite(t) && t > 0 ? Math.floor(t) : 0 });
    });
    return liste;
  }
  const liste = () => saeubere(K.speicher.lies(SCHLUESSEL));
  const schreibe = l => K.speicher.schreib(SCHLUESSEL, l);

  // merkt eine Eingabe zu einer Frage; gibt false zurück, wenn sie leer ist oder schon in der Liste steht
  function merke(frage, eingabe) {
    const e = kurz(eingabe, MAX_EINGABE);
    if (!frage || !frage.id || !norm(e)) return false;
    const l = liste();
    if (l.some(x => x.q === frage.id && norm(x.e) === norm(e))) return false;
    l.unshift({ w: frage.welt === "mine" ? "mine" : "meer", q: frage.id, f: kurz(frage.text, MAX_FRAGE), e, t: Date.now() });
    schreibe(l.slice(0, MAX_EINTRAEGE));
    return true;
  }
  function entferne(frageId, eingabe) {
    const n = norm(eingabe);
    schreibe(liste().filter(x => !(x.q === frageId && norm(x.e) === n)));
  }
  function leere() { schreibe([]); }
  const gemerkt = (frage, eingabe) => liste().some(x => x.q === frage.id && norm(x.e) === norm(eingabe));

  /* Welche Fehlversuche einer Frage kommen als „fehlt vielleicht“ infrage?
     eingaben = alles, was das Spiel bei dieser Frage abgelehnt hat; ausser = die Eingabe, die am Ende gezählt hat.
     Raus fliegt, was inzwischen erkannt wird, was zu kurz ist und was doppelt getippt wurde. Die letzten drei bleiben. */
  function kandidaten(frage, eingaben, ausser) {
    const raus = new Set([norm(ausser || "")]), r = [];
    (eingaben || []).slice().reverse().forEach(roh => {
      const e = kurz(roh, MAX_EINGABE), n = norm(e);
      if (n.length < 2 || raus.has(n) || r.length >= MAX_ZEIGEN) return;
      raus.add(n);
      if (frage.index && frage.index.has(n)) return;                       // steht genau so drin
      if (frage.buchstabe && !n.startsWith(norm(frage.buchstabe))) return; // passt gar nicht zur Frage
      r.push(e);
    });
    return r.reverse();
  }

  /* ---------------- Meldung ---------------- */
  // nach Fragen gruppiert, in der Reihenfolge der Liste (neueste Frage zuerst)
  function gruppen(l) {
    const nach = new Map();
    (l || liste()).forEach(x => {
      const key = x.w + ":" + x.q;
      if (!nach.has(key)) nach.set(key, { w: x.w, q: x.q, f: x.f, eingaben: [] });
      nach.get(key).eingaben.push(x.e);
    });
    return [...nach.values()];
  }
  function text(l) {
    const g = gruppen(l);
    if (!g.length) return "";
    return "Vermisste Antworten\n" + g.map(x => `\n[${weltName(x.w)}] ${x.f}\n` + x.eingaben.map(e => "- " + e).join("\n")).join("\n") + "\n";
  }
  // Adresse für eine vorausgefüllte Meldung. Der Text wird gekürzt, damit die Adresse nicht zu lang wird.
  function meldeUrl(l) {
    let t = text(l);
    if (t.length > 1800) t = t.slice(0, t.lastIndexOf("\n", 1800)) + "\n… (gekürzt – den Rest bitte über „Liste kopieren“ einfügen)\n";
    return MELDE_URL + "?title=" + encodeURIComponent("Vermisste Antworten") + "&body=" + encodeURIComponent(t);
  }

  K.vermisst = { liste, merke, entferne, leere, gemerkt, kandidaten, gruppen, text, meldeUrl, saeubere };
  // damit „Spielstand sichern“ (js/profil.js) die Liste mitnimmt und beim Einspielen prüft
  K.speicherFormate = K.speicherFormate || {};
  K.speicherFormate[SCHLUESSEL] = saeubere;

  /* =======================================================================
     Oberfläche (nur im Browser)
     ======================================================================= */
  if (typeof document === "undefined") return;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toast = t => { try { K.ui.toast(t); } catch (e) { /* stumm */ } };
  const klick = () => { try { K.G.ton("klick", K.ui.welt()); } catch (e) { /* stumm */ } };
  let hinweisGezeigt = false;

  /* Kasten „Nicht erkannt – fehlt das?“ mit einem Knopf je Eingabe. Gibt null zurück, wenn nichts infrage kommt.
     Wird nach der Auflösung (hier) und am Ende eines Fischzugs (js/fischzug.js) benutzt. */
  function kasten(frage, eingaben, ausser) {
    const k = kandidaten(frage, eingaben, ausser);
    if (!k.length) return null;
    const box = document.createElement("div");
    box.className = "vm-box";
    box.innerHTML = `<div class="vm-kopf">🔎 Nicht erkannt. Fehlt das in der Liste?</div><div class="vm-chips"></div>`;
    const chips = box.querySelector(".vm-chips");
    k.forEach(e => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "vm-chip";
      const zeichne = da => {
        b.innerHTML = `<span class="vm-wort">${esc(e)}</span><span class="vm-tat">${da ? "✓ gemerkt" : "merken"}</span>`;
        b.setAttribute("aria-pressed", String(da));
        b.setAttribute("aria-label", da ? `„${e}“ ist gemerkt. Antippen nimmt es wieder von der Liste.` : `„${e}“ als fehlende Antwort merken`);
      };
      zeichne(gemerkt(frage, e));
      // Enter gehört hier dem Knopf, nicht dem „Weiter“ der Auflösung
      b.addEventListener("keydown", ev => { if (ev.key === "Enter") ev.stopPropagation(); });
      b.addEventListener("click", () => {
        klick();
        if (gemerkt(frage, e)) { entferne(frage.id, e); zeichne(false); return; }
        merke(frage, e); zeichne(true);
        if (!hinweisGezeigt) { hinweisGezeigt = true; toast("Gemerkt. Im Logbuch findest du die Liste – von dort kannst du sie melden."); }
      });
      chips.appendChild(b);
    });
    return box;
  }
  K.vermisst.kasten = kasten;

  /* ---------------- Fehlversuche der laufenden Frage sammeln ---------------- */
  let lauf = null; // { frage, eingaben: [] }
  K.an("frage", d => { lauf = { frage: d.frage, eingaben: [] }; });
  K.an("daneben", d => {
    if (!lauf || lauf.frage !== d.frage) lauf = { frage: d.frage, eingaben: [] };
    if (d.grund === "unbekannt" || d.grund === "fast") lauf.eingaben.push(String(d.eingabe || ""));
  });
  K.an("antwort", d => {
    const l = lauf; lauf = null;
    if (d.nachgeholt || !l || l.frage !== d.frage || !l.eingaben.length) return;
    const host = document.getElementById("auflExtras");
    if (!host) return;
    const box = kasten(d.frage, l.eingaben, d.eingabe);
    if (box) host.appendChild(box);
  });

  /* ---------------- Liste im Logbuch ---------------- */
  // js/profil.js meldet „logbuch“, wenn es aufgeht, und reicht seine Andockstelle mit
  K.an("logbuch", d => {
    const host = d && d.host;
    if (!host) return;
    let det = host.querySelector(".vm-logbuch");
    const warOffen = !!(det && det.open);
    if (det) det.remove();
    det = document.createElement("details");
    det.className = "lb-sichern vm-logbuch";
    det.open = warOffen;
    host.appendChild(det);
    zeichne(det);
  });

  function zeichne(det) {
    const g = gruppen(), n = g.reduce((s, x) => s + x.eingaben.length, 0);
    det.innerHTML = `<summary>🔎 Vermisste Antworten${n ? ` (${n})` : ""}</summary><div class="lb-sichern-inhalt vm-inhalt"></div>`;
    const el = det.querySelector(".vm-inhalt");
    if (!n) {
      el.innerHTML = `<p>Noch nichts gemerkt. Kennt das Spiel eine Antwort nicht, die stimmen müsste, tipp nach der Frage auf <b>merken</b>. Hier sammelt sich dann deine Liste.</p>`;
      return;
    }
    el.innerHTML = `<p>Diese Eingaben kannte das Spiel nicht. Schick die Liste ab, dann können sie nachgetragen werden. Verschickt wird nur, was hier steht – und erst, wenn du es selbst tust.</p>
      <div class="vm-gruppen">${g.map((x, i) => `<div class="vm-gruppe"><div class="vm-frage">${K.welt(x.w).icon} ${esc(x.f)}</div>
        <ul class="vm-eintraege">${x.eingaben.map((e, k) => `<li><span>${esc(e)}</span><button type="button" class="vm-weg" data-g="${i}" data-e="${k}" aria-label="„${esc(e)}“ von der Liste nehmen">✕</button></li>`).join("")}</ul></div>`).join("")}</div>
      <div class="lb-zeile">
        <button type="button" class="btn lb-btn" data-a="kopieren">📋 Liste kopieren</button>
        <a class="btn lb-btn vm-link" data-a="melden" target="_blank" rel="noopener noreferrer" href="${esc(meldeUrl())}">🐙 Auf GitHub melden</a>
      </div>
      <button type="button" class="btn link klein" data-a="leeren">Liste leeren</button>
      <div class="lb-meldung vm-meldung" role="status" aria-live="polite"></div>`;
    const meldung = t => { const m = el.querySelector(".vm-meldung"); if (m) m.textContent = t; };
    let leerenBestaetigt = false;
    el.onclick = async ev => {
      const weg = ev.target.closest(".vm-weg"), a = ev.target.closest("[data-a]");
      if (weg) {
        const x = g[parseInt(weg.dataset.g, 10)];
        if (x) entferne(x.q, x.eingaben[parseInt(weg.dataset.e, 10)]);
        det.open = true; zeichne(det);
        return;
      }
      if (!a) return;
      if (a.dataset.a === "kopieren") {
        const t = text();
        let ok = false;
        try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
          const ta = document.createElement("textarea"); ta.value = t; el.appendChild(ta); ta.select();
          try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
          ta.remove();
        }
        meldung(ok ? "Kopiert. Schick die Liste an den, der das Spiel pflegt." : "Kopieren ging nicht.");
      } else if (a.dataset.a === "leeren") {
        if (!leerenBestaetigt) { leerenBestaetigt = true; a.textContent = "Wirklich leeren? Nochmal tippen"; return; }
        leere(); det.open = true; zeichne(det);
      } else if (a.dataset.a === "melden") {
        meldung("GitHub öffnet sich in einem neuen Tab. Dort brauchst du ein Konto – sonst nimm „Liste kopieren“.");
      }
    };
  }
})(window.K);
