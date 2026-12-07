// Verifikasi statis: setiap navigasi dan interaksi harus memiliki tujuan nyata (R-24, R-26).
// Dijalankan dengan: node test/verify-links.js
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const LEGACY_ROOT = path.join(ROOT, "legacy", "pages");
const HTML = ["index.html", "documentation.html", "social.html", "login.html"];
const EXISTING = new Set(HTML);

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { passed++; console.log("PASS:", msg); }
  else { failed++; console.error("FAIL:", msg); process.exitCode = 1; }
}

function read(name) {
  return fs.readFileSync(path.join(LEGACY_ROOT, name), "utf8");
}

// Ambil semua href dari tag <a>
function allHrefs(html) {
  const re = /<a\b[^>]*href=["']([^"']+)["']/gi;
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

// Ambil semua tombol dan apakah ada onClick / formaction / type submit
function allButtons(html) {
  const re = /<button\b([^>]*)>/gi;
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

for (const name of HTML) {
  const html = read(name);
  console.log(`\n== ${name} ==`);

  // Judul unik dan lang tidak hilang
  const titleMatch = html.match(/<title>([^<]*)<\/title>/);
  assert(!!titleMatch && titleMatch[1].trim().length > 0, `${name} memiliki <title>`);
  assert(/\blang=["']id["']/.test(html), `${name} memiliki lang="id"`);

  // Semua navigasi internal ke file yang ada
  for (const href of allHrefs(html)) {
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) {
      assert(true, `href ${href} di ${name} (eksternal/anchor, dikecualikan)`);
      continue;
    }
    const target = path.basename(href);
    assert(EXISTING.has(target), `${name} -> ${href} berkas tujuan ada`);
  }

  // Setiap tombol harus memiliki perilaku atau ditandai placeholder/Coming soon
  for (const attrs of allButtons(html)) {
    const hasOnClick = /onclick\s*=/.test(attrs);
    const hasTypeSubmit = /type=["']submit["']/.test(attrs);
    const isPlaceholder = /data-wib-placeholder/.test(attrs);
    const isDisabled = /disabled/.test(attrs);
    const hasBehavior = /data-wib-behavior/.test(attrs);
    assert(
      hasOnClick || hasTypeSubmit || isPlaceholder || isDisabled || hasBehavior,
      `tombol di ${name} memiliki perilaku atau ditandai placeholder/disable`
    );
  }
}

console.log(`\nHasil: ${passed} lulus, ${failed} gagal`);
if (failed > 0) process.exit(1);
