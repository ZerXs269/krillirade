/* =========================================================================
   KRILLIARDE – Service Worker (macht das Spiel offline spielbar)

   Strategie: "Netz zuerst". Solange Internet da ist, kommt immer die frische
   Version vom Server (wichtig, damit neue Fragen und Tagespläne ankommen).
   Nur ohne Netz (oder wenn es länger als 4 s hängt) wird die gemerkte Kopie
   benutzt. Es gibt keine feste Dateiliste: Die Seite meldet nach dem Laden
   selbst, welche Dateien sie gebraucht hat.
   ========================================================================= */
"use strict";
const LAGER = "krilliarde-1";
const WARTEN_MS = 4000;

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

async function netzZuerst(req) {
  const lager = await caches.open(LAGER);
  const key = schluessel(req);
  const ausLager = () => lager.match(key, { ignoreVary: true });
  let fertig = false;
  const vomNetz = fetch(req).then(antwort => {
    if (merkbar(antwort)) lager.put(key, antwort.clone()).catch(() => {});
    fertig = true;
    return antwort;
  });
  // Netz hängt? Nach ein paar Sekunden die gemerkte Kopie nehmen (falls es eine gibt).
  const notnagel = new Promise(res => setTimeout(async () => { res(fertig ? null : await ausLager()); }, WARTEN_MS));
  try {
    const erste = await Promise.race([vomNetz, notnagel]);
    return erste || await vomNetz;
  } catch (e) {
    const kopie = await ausLager();
    if (kopie) return kopie;
    throw e;
  }
}

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET" || !/^https?:/.test(req.url)) return;
  const eigene = new URL(req.url).origin === self.location.origin;
  if (!eigene && !/cdn\.jsdelivr\.net/.test(req.url)) return; // nur das Spiel selbst und seine Schriften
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
