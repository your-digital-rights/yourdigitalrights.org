// Other organizations in the same industry, for links on an org page.
//
// Each industry's members are put in a fixed, shuffled ring (by a hash of the
// domain) and every page links to the next few members after itself. So every
// organization with an industry is linked from the same number of pages, the
// long tail included, and the links do not change between rebuilds.
// Organizations with no industry, adult sites among them, are in no ring:
// they never appear as a link and their own page shows none.

export const RELATED_ORGS_SHOWN = 8;

function hash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

const rings = new Map();

function ring(groups, industry) {
  if (!rings.has(industry)) {
    const members = groups[industry] || [];
    rings.set(industry, [...members].sort((a, b) => hash(a.url) - hash(b.url) || a.url.localeCompare(b.url)));
  }
  return rings.get(industry);
}

export function relatedOrgs(groups, organization, count = RELATED_ORGS_SHOWN) {
  const industry = typeof organization.industries === "string" ? organization.industries.trim() : "";
  if (!industry) return [];
  const members = ring(groups, industry);
  // An organization missing from its ring (the groups file predates it)
  // starts from the beginning of its industry.
  const start = members.findIndex((member) => member.url === organization.url);
  const others = [];
  for (let i = 1; i <= members.length && others.length < count; i++) {
    const member = members[(start + i) % members.length];
    if (member.url !== organization.url) others.push(member);
  }
  return others;
}
