#!/usr/bin/env node
/**
 * Builds src/data/industryGroups.json: for each industry in the organization
 * directory, the organizations in it. Org pages use it to link to other
 * organizations in the same industry.
 *
 * The directory API lists organizations without their industry, so this reads
 * every record once. Rerun it when the directory changes:
 *   node scripts/build-industry-groups.mjs
 *
 * Organizations with no industry are left out, so they never appear as a
 * link on another organization's page.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const API = "https://api.yourdigitalrights.org";
const CONCURRENCY = 10;
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "industryGroups.json");

async function getJson(url, attempts = 4) {
  for (let i = 1; ; i++) {
    try {
      const response = await fetch(url);
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`${response.status} for ${url}`);
      return await response.json();
    } catch (error) {
      if (i >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** i));
    }
  }
}

const list = await getJson(`${API}/domains`);
// A handful of directory entries are not domains ("..", "a.com, b.com",
// trailing dots). They have no page of their own to link to, so skip them.
const VALID_DOMAIN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i;
const all = list.Domains.map((d) => d.url);
const domains = all.filter((url) => VALID_DOMAIN.test(url));
console.log(`Reading ${domains.length} records, skipping ${all.length - domains.length} malformed entries`);

const groups = {};
let next = 0;
let done = 0;
const failed = [];

async function worker() {
  while (next < domains.length) {
    const url = domains[next++];
    try {
      const record = (await getJson(`${API}/domains/${encodeURIComponent(url)}`))?.Domain;
      const industry = record?.industries?.trim();
      if (industry) {
        (groups[industry] ||= []).push({ url: record.url, name: (record.name || "").trim() || record.url });
      }
    } catch (error) {
      failed.push(url);
    }
    if (++done % 2000 === 0) console.log(`${done} read`);
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));

if (failed.length > 0) {
  console.error(`${failed.length} records could not be read, for example ${failed.slice(0, 5).join(", ")}. Nothing written.`);
  process.exit(1);
}

const sorted = Object.fromEntries(
  Object.keys(groups).sort().map((industry) => [industry, groups[industry].sort((a, b) => a.url.localeCompare(b.url))])
);
fs.writeFileSync(OUT, JSON.stringify(sorted) + "\n");
const members = Object.values(sorted).reduce((n, g) => n + g.length, 0);
console.log(`Wrote ${Object.keys(sorted).length} industries, ${members} organizations, ${(fs.statSync(OUT).size / 1e6).toFixed(1)} MB`);
