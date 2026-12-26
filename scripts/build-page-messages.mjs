#!/usr/bin/env node
/**
 * Writes src/data/pageMessages.json: for every page, the ids of the messages
 * its code can show. getLocaleMessages hands a page only those translations.
 *
 * Without it every translated page carried its locale's whole catalogue
 * (about 150 kB) in its page data. Each organization page in each of the 25
 * other locales is a stored ISR page, so that size was paid on every rebuild:
 * after the 24 December 2026 deploy cleared the cache, crawlers rebuilding
 * the pages ran ISR writes to several times their usual daily level.
 *
 * How: follow each page's imports (relative, "@/" and dynamic) through src/,
 * add _app.js's, and keep the ids formatjs extracts from those files, with the
 * same id pattern as `extract:i18n`. Every message id in this codebase is a
 * literal, so extraction sees all of them. Run by `npm run build` and `dev`.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const PAGES = path.join(SRC, "pages");
const OUT = path.join(SRC, "data", "pageMessages.json");
const EXTENSIONS = [".js", ".jsx", ".mjs"];

const IMPORT_PATTERNS = [
  /\bimport\s+(?:[^'"]*?\s+from\s+)?["']([^"']+)["']/g,
  /\bexport\s+[^'"]*?\s+from\s+["']([^"']+)["']/g,
  /\bimport\(\s*["']([^"']+)["']\s*\)/g,
  /\brequire\(\s*["']([^"']+)["']\s*\)/g,
];

function resolveImport(fromFile, specifier) {
  let base;
  if (specifier.startsWith("@/")) base = path.join(SRC, specifier.slice(2));
  else if (specifier.startsWith(".")) base = path.resolve(path.dirname(fromFile), specifier);
  else return null; // a package
  const candidates = [
    base,
    ...EXTENSIONS.map((ext) => base + ext),
    ...EXTENSIONS.map((ext) => path.join(base, "index" + ext)),
  ];
  return candidates.find(
    (file) => EXTENSIONS.includes(path.extname(file)) && fs.existsSync(file) && fs.statSync(file).isFile(),
  ) ?? null;
}

function importGraph(entry) {
  const seen = new Set();
  const stack = [entry];
  while (stack.length) {
    const file = stack.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    const source = fs.readFileSync(file, "utf8");
    for (const pattern of IMPORT_PATTERNS) {
      for (const match of source.matchAll(pattern)) {
        const resolved = resolveImport(file, match[1]);
        if (resolved && !seen.has(resolved)) stack.push(resolved);
      }
    }
  }
  return seen;
}

function listPages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "api" ? [] : listPages(full);
    return EXTENSIONS.includes(path.extname(entry.name)) && !entry.name.startsWith("_") ? [full] : [];
  });
}

/** Message ids by source file, from one formatjs run over src/. */
function idsByFile() {
  const tmp = path.join(ROOT, "node_modules", ".cache", "page-messages-extract.json");
  fs.mkdirSync(path.dirname(tmp), { recursive: true });
  execFileSync(
    path.join(ROOT, "node_modules", ".bin", "formatjs"),
    [
      "extract",
      "src/**/*.{js,jsx,mjs}",
      "--id-interpolation-pattern",
      "[sha512:contenthash:base64:6]",
      "--extract-source-location",
      "--out-file",
      tmp,
    ],
    { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] },
  );
  const extracted = JSON.parse(fs.readFileSync(tmp, "utf8"));
  const byFile = new Map();
  for (const [id, message] of Object.entries(extracted)) {
    const file = path.resolve(ROOT, message.file);
    if (!byFile.has(file)) byFile.set(file, new Set());
    byFile.get(file).add(id);
  }
  return byFile;
}

const byFile = idsByFile();
const appFiles = importGraph(path.join(PAGES, "_app.js"));
const result = {};
for (const page of listPages(PAGES).sort()) {
  const key = path.relative(PAGES, page).replace(/\.[^.]+$/, "").split(path.sep).join("/");
  const ids = new Set();
  for (const file of [...importGraph(page), ...appFiles]) {
    for (const id of byFile.get(file) ?? []) ids.add(id);
  }
  result[key] = [...ids].sort();
}

fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n");
console.log(`Wrote message lists for ${Object.keys(result).length} pages to ${path.relative(ROOT, OUT)}`);
