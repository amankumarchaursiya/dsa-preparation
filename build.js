/* Static site builder & optional local static dev server:
   - `node build.js`              -> notes/index.json banata hai (GitHub Pages / Cloudflare Pages ke liye)
   - `node build.js --watch`      -> notes/ dekh kar index.json auto-update karta hai
   - `node build.js --serve`      -> watch + local static server (http://localhost:3000)
   - `node build.js --serve --lan`-> phone se same WiFi par test karne ke liye */
const fs = require("fs");
const path = require("path");
const http = require("http");
const os = require("os");

const ROOT = __dirname;
const NOTES = path.join(ROOT, "notes");
const OUT = path.join(NOTES, "index.json");
const SITE_TITLE = "DSA Notes (Striver A2Z)";

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
const titleCache = new Map();

function pretty(name) {
  const t = name
    .replace(/\.md$/i, "")
    .replace(/^\d+[-_.\s]+/, "")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return t || name;
}

function titleOf(full, rel, mtime, fallback) {
  const hit = titleCache.get(rel);
  if (hit && hit.mtime === mtime) return hit.title;
  let title = fallback;
  try {
    const fd = fs.openSync(full, "r");
    const buf = Buffer.alloc(2048);
    const n = fs.readSync(fd, buf, 0, 2048, 0);
    fs.closeSync(fd);
    const m = buf.toString("utf8", 0, n).match(/^#\s+(.+?)\s*$/m);
    if (m) title = m[1].replace(/[*_`]/g, "");
  } catch {}
  titleCache.set(rel, { mtime, title });
  return title;
}

function scan(dir, rel = "") {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return []; }
  entries = entries
    .filter((e) => !/^[._]/.test(e.name))
    .sort((a, b) => collator.compare(a.name, b.name));

  const files = [];
  const folders = [];
  for (const e of entries) {
    const r = rel + e.name;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      folders.push({ type: "folder", title: pretty(e.name), path: r, children: scan(full, r + "/") });
    } else if (e.isFile() && /\.md$/i.test(e.name) && !/\.en\.md$/i.test(e.name)) {
      const mtime = Math.floor(fs.statSync(full).mtimeMs);
      files.push({ type: "file", title: titleOf(full, r, mtime, pretty(e.name)), path: r, mtime });
    }
  }
  return [...files, ...folders];
}

const countFiles = (n) => n.reduce((s, x) => s + (x.type === "file" ? 1 : countFiles(x.children)), 0);

let lastSig = "";
function build(quiet = false) {
  const tree = scan(NOTES);
  const sig = JSON.stringify(tree);
  if (sig === lastSig) return false;
  lastSig = sig;
  fs.writeFileSync(OUT, JSON.stringify({ title: SITE_TITLE, tree }, null, 2) + "\n");
  if (!quiet) console.log(`notes/index.json updated (${countFiles(tree)} notes)`);
  return true;
}

const args = new Set(process.argv.slice(2));
const SERVE = args.has("--serve");
const WATCH = args.has("--watch") || SERVE;
const LAN = args.has("--lan");

build();

if (WATCH) {
  setInterval(() => {
    if (build(true)) {
      const tree = JSON.parse(fs.readFileSync(OUT, "utf8")).tree;
      console.log(`${new Date().toLocaleTimeString()}  index.json updated (${countFiles(tree)} notes)`);
    }
  }, 1000);
}

if (SERVE) {
  const MIME = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
    ".md": "text/markdown; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg", ".gif": "image/gif", ".svg": "image/svg+xml", ".webp": "image/webp",
    ".ico": "image/x-icon",
  };
  const HOST = LAN ? "0.0.0.0" : "127.0.0.1";
  const PORT = Number(process.env.PORT) || 3000;

  http.createServer((req, res) => {
    let p;
    try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); }
    catch { res.writeHead(400); return res.end("Bad request"); }
    if (p.split("/").some((s) => s.startsWith("."))) { res.writeHead(403); return res.end("Forbidden"); }
    let file = path.normalize(path.join(ROOT, p));
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
    try { if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html"); } catch {}
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end("Not found"); }
      res.writeHead(200, { "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
      res.end(data);
    });
  }).listen(PORT, HOST, () => {
    console.log(`\n  DSA Notes (static preview): http://localhost:${PORT}`);
    if (LAN) {
      for (const list of Object.values(os.networkInterfaces()))
        for (const i of list || []) if (i.family === "IPv4" && !i.internal) console.log(`  LAN: http://${i.address}:${PORT}`);
    }
    console.log("  Watching notes/ for changes. Press Ctrl + C to stop.\n");
  });
}
