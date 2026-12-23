/* =========================================================================
   Lädt die Spieldaten und die Spiellogik in Node (ohne Browser).
   Benutzt von tools/pruefe-fragen.js und tools/test.js.

   const { K, fehler, dateiVon } = require("./lade.js").lade();
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const WURZEL = path.join(__dirname, "..");

// Skripte aus index.html in genau der Reihenfolge, in der der Browser sie lädt
function skripte() {
  const html = fs.readFileSync(path.join(WURZEL, "index.html"), "utf8");
  return [...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m => m[1]);
}

function lade(opt) {
  opt = opt || {};
  const speicher = new Map();
  const ctx = {
    console,
    TextEncoder, TextDecoder,
    btoa: s => Buffer.from(s, "binary").toString("base64"),
    atob: s => Buffer.from(s, "base64").toString("binary"),
    crypto: require("crypto").webcrypto,
    location: { protocol: "https:", origin: "https://example.org", pathname: "/krillirade/", href: "https://example.org/krillirade/", search: "" },
    localStorage: {
      getItem: k => (speicher.has(k) ? speicher.get(k) : null),
      setItem: (k, v) => { speicher.set(k, String(v)); },
      removeItem: k => { speicher.delete(k); },
      key: i => [...speicher.keys()][i] ?? null,
      get length() { return speicher.size; }
    }
  };
  ctx.window = ctx;
  vm.createContext(ctx);

  const fehler = [];        // Dateien, die nicht geladen werden konnten
  const dateiVon = new Map(); // "welt:text" -> Datei
  // Daten, Logik und die Module, deren oberer Teil ohne Browser auskommt (vermisst.js, fischzug.js, woche.js)
  const dateien = skripte().filter(s => /^js\/(listen|fragen[^/]*|engine|duell|vermisst|fischzug|woche)\.js$/.test(s));
  for (const datei of dateien) {
    const K = ctx.K || {};
    const vorher = { v: (K.VORLAGEN || []).length, e: (K.EIGENE || []).length, m: (K.MINE_FRAGEN || []).length };
    let code;
    try { code = fs.readFileSync(path.join(WURZEL, datei), "utf8"); }
    catch (e) { fehler.push({ datei, text: "Datei fehlt (steht aber in index.html)" }); continue; }
    try { vm.runInContext(code, ctx, { filename: datei }); }
    catch (e) {
      const zeile = /:(\d+)/.exec(String(e.stack || "").split("\n")[0] || "");
      fehler.push({ datei, text: "Lädt nicht: " + e.message + (zeile ? " (Zeile " + zeile[1] + ")" : "") });
      continue;
    }
    const N = ctx.K || {};
    (N.VORLAGEN || []).slice(vorher.v).forEach(q => dateiVon.set("meer:" + q.text, datei));
    (N.EIGENE || []).slice(vorher.e).forEach(q => dateiVon.set((q.welt || "meer") + ":" + q.text, datei));
    (N.MINE_FRAGEN || []).slice(vorher.m).forEach(q => dateiVon.set("mine:" + q.text, datei));
  }
  return { K: ctx.K, fehler, dateiVon, dateien, speicher, ctx, localStorage: ctx.localStorage };
}

module.exports = { lade, WURZEL, skripte };
