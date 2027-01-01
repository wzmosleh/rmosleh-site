// Imprime les pages CV construites en PDF (A4, noir et blanc), avec Chrome ou Edge.
import { execFile } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const site = path.resolve(process.argv[2] || "_site");
const prefixe = process.env.PATH_PREFIX || "/";
const navigateur = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((p) => p && fs.existsSync(p));
if (!navigateur) throw new Error("Chrome est introuvable : indiquer son chemin dans CHROME_PATH.");

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const serveur = http.createServer((req, res) => {
  const chemin = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let fichier = path.join(site, chemin.startsWith(prefixe) ? chemin.slice(prefixe.length) : chemin);
  if (chemin.endsWith("/")) fichier = path.join(fichier, "index.html");
  if (!fichier.startsWith(site) || !fs.existsSync(fichier)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[path.extname(fichier)] || "application/octet-stream" });
  fs.createReadStream(fichier).pipe(res);
});
await new Promise((ok) => serveur.listen(0, "127.0.0.1", ok));

const dossier = path.join(site, "documents");
fs.mkdirSync(dossier, { recursive: true });
try {
  for (const [page, nom] of [["cv/", "cv-rachid-mosleh.pdf"], ["en/cv/", "cv-rachid-mosleh-en.pdf"]]) {
    const sortie = path.join(dossier, nom);
    const profil = fs.mkdtempSync(path.join(os.tmpdir(), "cv-pdf-"));
    fs.rmSync(sortie, { force: true });
    await promisify(execFile)(
      navigateur,
      [
        "--headless=new", "--disable-gpu", "--no-first-run",
        ...(process.env.CI ? ["--no-sandbox"] : []),
        `--user-data-dir=${profil}`, "--no-pdf-header-footer", "--virtual-time-budget=5000",
        `--print-to-pdf=${sortie}`, `http://127.0.0.1:${serveur.address().port}${prefixe}${page}`,
      ],
      { timeout: 60000 },
    );
    fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    if (!fs.existsSync(sortie)) throw new Error(`PDF non créé : ${nom}`);
    console.log(`PDF créé : ${nom} (${Math.round(fs.statSync(sortie).size / 1024)} Ko)`);
  }
} finally {
  serveur.close();
}
