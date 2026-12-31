/**
 * Crawls a running copy of the site and checks what search engines see:
 * status codes, links, titles, descriptions, headings, JSON-LD, and how much
 * text any two place pages share.
 *
 *   npm run build && npm start      (in one terminal)
 *   npm run content:check           (in another; pass a URL to check another copy)
 */
const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const problems: string[] = [];
type Page = { path: string; title: string; desc: string; words: string[]; robots: string };
const pages = new Map<string, Page>();
const dec = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

async function visit(path: string, queue: Set<string>) {
  const r = await fetch(BASE + path, { redirect: "manual" });
  if (r.status !== 200) return void problems.push(`${r.status} ${path}`);
  if (!r.headers.get("content-type")?.includes("text/html")) return;
  const h = await r.text();
  const get = (re: RegExp) => dec(h.match(re)?.[1] ?? "");
  const title = get(/<title>([^<]*)/);
  const desc = get(/<meta name="description" content="([^"]*)/);
  const canon = get(/<link rel="canonical" href="([^"]*)/);
  if (!title || title.length > 70) problems.push(`title is ${title.length} characters: ${path} "${title}"`);
  if (desc.length < 50 || desc.length > 175) problems.push(`description is ${desc.length} characters: ${path}`);
  if (!canon || (new URL(canon).pathname.replace(/\/$/, "") || "/") !== path) problems.push(`canonical ${canon}: ${path}`);
  const h1 = h.match(/<h1[\s>]/g)?.length;
  if (h1 !== 1) problems.push(`${h1 ?? 0} h1 tags: ${path}`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))
    try {
      if (!JSON.parse(m[1])["@graph"].every((x: object) => "@type" in x)) problems.push(`JSON-LD without a type: ${path}`);
    } catch {
      problems.push(`JSON-LD does not parse: ${path}`);
    }
  for (const m of h.matchAll(/<img(?![^>]*\salt=)[^>]*>/g)) problems.push(`img without alt: ${path} ${m[0].slice(0, 80)}`);
  const body = h.slice(h.indexOf("<main"), h.indexOf("</main>"));
  for (const m of h.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) if (!m[1].startsWith("/admin") && !m[1].startsWith("//")) queue.add(m[1]);
  // The shared closing banner is not counted as page content.
  const own = body.split('data-zone="closing banner"')[0].replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  pages.set(path, { path, title, desc, words: dec(own).toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s]/gu, "").split(/\s+/).filter(Boolean), robots: get(/<meta name="robots" content="([^"]*)/) });
}

const seen = new Set<string>();
let queue = new Set<string>(["/"]);
const map = await (await fetch(`${BASE}/sitemap.xml`)).text();
const listed = new Set([...map.matchAll(/<loc>([^<]*)/g)].map((m) => new URL(m[1]).pathname.replace(/(.)\/$/, "$1")));
listed.forEach((x) => queue.add(x));
while (queue.size) {
  const now = [...queue].filter((x) => !seen.has(x));
  queue = new Set();
  now.forEach((x) => seen.add(x));
  for (let i = 0; i < now.length; i += 16) await Promise.all(now.slice(i, i + 16).map((x) => visit(x, queue)));
}
for (const x of listed) if (pages.get(x)?.robots.includes("noindex")) problems.push(`in the sitemap but noindex: ${x}`);
for (const p of pages.values()) if (!p.robots.includes("noindex") && !listed.has(p.path)) problems.push(`indexable but not in the sitemap: ${p.path}`);
for (const k of ["title", "desc"] as const) {
  const by = new Map<string, string>();
  for (const p of pages.values()) {
    if (by.has(p[k])) problems.push(`same ${k}: ${by.get(p[k])} and ${p.path}`);
    by.set(p[k], p.path);
  }
}

const shingles = (w: string[]) => new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(" ")));
const compare = (label: string, group: Page[]) => {
  const sets = group.map((p) => shingles(p.words));
  const all: { s: number; a: string; b: string }[] = [];
  for (let i = 0; i < group.length; i++)
    for (let j = i + 1; j < group.length; j++) {
      let hit = 0;
      for (const x of sets[i]) if (sets[j].has(x)) hit++;
      all.push({ s: hit / (sets[i].size + sets[j].size - hit || 1), a: group[i].path, b: group[j].path });
    }
  all.sort((x, y) => y.s - x.s);
  const avg = all.reduce((n, x) => n + x.s, 0) / (all.length || 1);
  const len = group.map((p) => p.words.length).sort((x, y) => x - y);
  console.log(`${label}: ${group.length} pages, ${len[0]} to ${len.at(-1)} words (median ${len[len.length >> 1]}). Shared text: average ${(avg * 100).toFixed(1)}%, highest ${((all[0]?.s ?? 0) * 100).toFixed(1)}% (${all[0]?.a} and ${all[0]?.b})`);
};
const list = [...pages.values()];
compare("Place pages", list.filter((p) => /^\/uttar-pradesh\/./.test(p.path)));
for (const s of new Set(list.map((p) => p.path.match(/^\/services\/([^/]+)\/./)?.[1]).filter(Boolean))) compare(`Service: ${s}`, list.filter((p) => p.path.startsWith(`/services/${s}/`)));
compare("Internship pages", list.filter((p) => /^\/internship\/(?!apply|uttar-pradesh)./.test(p.path)));
compare("Services in Ghaziabad", list.filter((p) => p.path.endsWith("/ghaziabad") && p.path.startsWith("/services")));
console.log(`\n${pages.size} pages crawled, ${listed.size} in the sitemap, ${problems.length} problems`);
problems.slice(0, 60).forEach((p) => console.log(" -", p));
process.exit(problems.length ? 1 : 0);
export {};
