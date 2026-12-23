/* =========================================================================
   KRILLIARDE – Service Worker (macht das Spiel offline spielbar)

   Strategie: "Netz zuerst". Solange Internet da ist, kommt immer die frische
   Version vom Server (wichtig, damit neue Fragen und Tagespläne ankommen).
   Nur ohne Netz (oder wenn es länger als 4 s hängt) wird die gemerkte Kopie
   benutzt – dann aber für alle Dateien dieses Seitenaufrufs: Alte Seite und
   neue Skripte gemischt ergäben einen anderen Tagesplan als bei den Freunden.
   Es gibt keine feste Dateiliste: Die Seite meldet nach dem Laden
   selbst, welche Dateien sie gebraucht hat.
   ========================================================================= */
"use strict";
const LAGER = "krilliarde-1";
const WARTEN_MS = 4000;         // Seitenaufruf
const WARTEN_DATEI_MS = 15000;  // einzelne Datei: Kam die Seite frisch vom Netz, sollen es ihre Skripte auch

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(namen => Promise.all(namen.filter(n => n.startsWith("krilliarde-") && n !== LAGER).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

function merkbar(antwort) {
  // "opaque" = fremde Quelle ohne CORS (die Schriften von jsDelivr): lässt sich speichern, aber nicht prüfen
  return antwort && (antwort.ok || antwort.type === "opaque");
}
// Seitenaufrufe unterscheiden sich nur durch ?tag=, ?welt=, ?d= … → immer dieselbe index.html
function schluessel(req) {
  if (req.mode !== "navigate") return req;
  const u = new URL(req.url);
  return u.origin + u.pathname;
}

// Eigene Dateien immer beim Server gegenprüfen lassen (kostet bei unveränderten Dateien nur ein „304“). Sonst
// nähme der Browser bis zu zehn Minuten lang alte Kopien aus seinem Zwischenspeicher und mischte sie mit neuen.
async function vomServer(req) {
  if (new URL(req.url).origin !== self.location.origin) return fetch(req);
  if (req.mode !== "navigate") return fetch(req, { cache: "no-cache" });
  // Eine navigate-Anfrage lässt sich nicht überall abwandeln, darum über die Adresse
  const antwort = await fetch(req.url, { cache: "no-cache", credentials: "same-origin" });
  return antwort.redirected ? fetch(req) : antwort;
}

// Seitenaufrufe (client.id), deren index.html aus dem Lager kam
const ausLagerGeladen = new Set();

// seite: die client.id, die ein Seitenaufruf bekommt (nur bei navigate gesetzt)
async function netzZuerst(req, seite) {
  const lager = await caches.open(LAGER);
  const key = schluessel(req);
  const ausLager = () => lager.match(key, { ignoreVary: true });
  let fertig = false, kopie = null, zuSpaet = false;
  const ausgeliefert = () => { zuSpaet = true; if (seite) ausLagerGeladen.add(seite); };
  const vomNetz = vomServer(req).then(antwort => {
    // Kam die alte Kopie schon zum Zug, bleibt auch das Lager beim alten Stand: sonst läge dort Neu neben Alt
    if (merkbar(antwort) && !zuSpaet) lager.put(key, antwort.clone()).catch(() => {});
    fertig = true;
    return antwort;
  });
  vomNetz.catch(() => {}); // kommt die Kopie zuerst, interessiert ein später Fehler niemanden mehr
  // Netz hängt? Nach ein paar Sekunden die gemerkte Kopie nehmen (falls es eine gibt).
  const notnagel = new Promise(res => setTimeout(async () => { if (!fertig) kopie = await ausLager(); res(kopie); }, seite ? WARTEN_MS : WARTEN_DATEI_MS));
  try {
    const erste = await Promise.race([vomNetz, notnagel]);
    if (erste && erste === kopie) ausgeliefert();
    return erste || await vomNetz;
  } catch (e) {
    kopie = await ausLager();
    if (kopie) { ausgeliefert(); return kopie; }
    throw e;
  }
}

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET" || !/^https?:/.test(req.url)) return;
  const eigene = new URL(req.url).origin === self.location.origin;
  if (!eigene && !/cdn\.jsdelivr\.net/.test(req.url)) return; // nur das Spiel selbst und seine Schriften
  if (req.mode === "navigate") return ev.respondWith(netzZuerst(req, ev.resultingClientId));
  if (eigene && ausLagerGeladen.has(ev.clientId)) {
    return ev.respondWith(caches.open(LAGER).then(l => l.match(req, { ignoreVary: true })).then(kopie => kopie || netzZuerst(req)));
  }
  ev.respondWith(netzZuerst(req));
});

// Welche Schrift-Dateien die Seite geladen hat, verrät der Browser ihr nicht. Also stehen sie nicht in
// ihrer Liste: aus dem Schrift-CSS die lateinischen woff2-Dateien heraussuchen und gleich mit merken.
// (Mit CORS geholt, denn Schriften nimmt der Browser nur so an; jsDelivr erlaubt das.)
async function merkeSchriften(lager, cssUrl) {
  try {
    const css = await (await fetch(cssUrl)).text();
    const dateien = [...css.matchAll(/url\(([^)]+\.woff2)\)/g)].map(m => m[1].replace(/["']/g, "")).filter(u => /-latin-/.test(u));
    await Promise.all([...new Set(dateien)].map(async u => {
      const voll = new URL(u, cssUrl).href;
      if (await lager.match(voll)) return;
      const antwort = await fetch(voll);
      if (antwort.ok) await lager.put(voll, antwort);
    }));
  } catch (e) { /* dann eben beim nächsten Besuch über den normalen Weg */ }
}

// Die Seite schickt nach dem Laden ihre Datei-Liste, damit schon der erste Besuch offline reicht.
self.addEventListener("message", ev => {
  const urls = ev.data && Array.isArray(ev.data.merke) ? ev.data.merke : null;
  if (!urls) return;
  ev.waitUntil(caches.open(LAGER).then(lager => Promise.all(urls.slice(0, 80).map(async url => {
    try {
      const u = new URL(url);
      const eigene = u.origin === self.location.origin;
      if (!eigene && u.hostname !== "cdn.jsdelivr.net") return;
      if (!eigene && /\.css$/.test(u.pathname)) await merkeSchriften(lager, url);
      if (await lager.match(url)) return;
      const antwort = await fetch(url, eigene ? {} : { mode: "no-cors" });
      if (merkbar(antwort)) await lager.put(url, antwort);
    } catch (e) { /* egal, dann eben beim nächsten Mal */ }
  }))));
});
