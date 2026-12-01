/* ==========================================================================
   Serveur local pour tester le site sur ton PC :   node server.js
   Puis ouvre http://localhost:3000
   (Sur Vercel, ce fichier n'est pas utilisé.)
   ========================================================================== */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

// Lit .env.local (ou .env) pour récupérer GROQ_API_KEY
for (const f of [".env.local", ".env"]) {
  try {
    for (const line of fs.readFileSync(path.join(__dirname, f), "utf8").split(/\r?\n/)) {
      const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch { /* fichier absent */ }
}

const chat = require("./api/chat.js");
const PUBLIC = path.join(__dirname, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp", ".pdf": "application/pdf", ".ico": "image/x-icon", ".mp4": "video/mp4" };

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/chat") {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
      res.status = (code) => { res.statusCode = code; return res; };
      res.json = (obj) => { res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(obj)); };
      chat(req, res);
    });
    return;
  }
  let file = path.normalize(path.join(PUBLIC, decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname)));
  if (!file.startsWith(PUBLIC)) { res.statusCode = 403; return res.end("Interdit"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.statusCode = 404; return res.end("Introuvable"); }
    res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
    res.end(data);
  });
}).listen(process.env.PORT || 3000, () => console.log("Portfolio sur http://localhost:" + (process.env.PORT || 3000)));
