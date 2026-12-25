import { NEAR } from "./near";
import { WEST } from "./west";
import { CENTRAL } from "./central";
import { EAST } from "./east";
import { SOUTH } from "./south";
import { TOWNS } from "./towns";

/*
 * District format, one block per district:
 *   # slug | Name | Headquarters | Division | lat,lon | Town, Town, ...
 *   I: introduction   S: students   W: work and family   Q: question | answer
 *   in/co/fa/ch/te/ca/iq/pe/ne/he/pr: the text for that service in that district
 */
const KEYS: Record<string, string> = {
  in: "individual-counselling",
  co: "couple-counselling",
  fa: "family-counselling",
  ch: "child-counselling",
  te: "adolescent-counselling",
  ca: "career-counselling",
  iq: "iq-testing",
  pe: "personality-testing",
  ne: "neurodevelopmental-assessment",
  he: "chronic-health-counselling",
  pr: "pregnancy-postpartum-counselling",
};

export type District = {
  kind: "district";
  slug: string;
  name: string;
  hq: string;
  division: string;
  km: number;
  lat: number;
  lon: number;
  towns: string[];
  intro: string;
  students: string;
  work: string;
  faq: { q: string; a: string };
  services: Record<string, string>;
  /** Close enough to Meerut to visit the clinic */
  near: boolean;
};
export type Town = {
  kind: "town";
  slug: string;
  name: string;
  district: string;
  km: number;
  lat: number;
  lon: number;
  areas: string[];
  paras: string[];
  faqs: { q: string; a: string }[];
};

const MEERUT_POS = [28.99, 77.7];
/** Straight-line distance from Meerut, rounded to 5 km. */
function distance(lat: number, lon: number) {
  const r = Math.PI / 180;
  const a =
    Math.sin(((lat - MEERUT_POS[0]) * r) / 2) ** 2 +
    Math.cos(lat * r) * Math.cos(MEERUT_POS[0] * r) * Math.sin(((lon - MEERUT_POS[1]) * r) / 2) ** 2;
  return Math.max(5, Math.round((12742 * Math.asin(Math.sqrt(a))) / 5) * 5);
}
const qa = (s: string) => {
  const [q, a] = s.split(" | ");
  if (!q || !a) throw new Error(`Bad question line: ${s}`);
  return { q: q.trim(), a: a.trim() };
};
const blocks = (raw: string) => raw.trim().split(/\n(?=# )/).map((b) => b.trim().split("\n").filter(Boolean));

function parseDistricts(raw: string, near: boolean): District[] {
  return blocks(raw).map((lines) => {
    const [slug, name, hq, division, pos, towns] = lines[0].slice(2).split(" | ");
    const f: Record<string, string> = {};
    for (const l of lines.slice(1)) {
      const i = l.indexOf(": ");
      f[l.slice(0, i)] = l.slice(i + 2).trim();
    }
    const [lat, lon] = pos.split(",").map(Number);
    const services: Record<string, string> = {};
    for (const [k, s] of Object.entries(KEYS)) {
      if (!f[k]) throw new Error(`${slug} is missing "${k}"`);
      services[s] = f[k];
    }
    if (!f.I || !f.S || !f.W || !f.Q) throw new Error(`${slug} is incomplete`);
    return { kind: "district", slug, name, hq, division, lat, lon, km: distance(lat, lon), towns: towns.split(", "), intro: f.I, students: f.S, work: f.W, faq: qa(f.Q), services, near };
  });
}
function parseTowns(raw: string): Town[] {
  return blocks(raw).map((lines) => {
    const [slug, name, district, pos, areas] = lines[0].slice(2).split(" | ");
    const [lat, lon] = pos.split(",").map(Number);
    const pick = (p: string) => lines.filter((l) => l.startsWith(p)).map((l) => l.slice(3).trim());
    return { kind: "town", slug, name, district, lat, lon, km: distance(lat, lon), areas: areas.split(", "), paras: pick("P: "), faqs: pick("Q: ").map(qa) };
  });
}

export const DISTRICTS: District[] = [
  ...parseDistricts(NEAR, true),
  ...[WEST, CENTRAL, EAST, SOUTH].flatMap((r) => parseDistricts(r, false)),
];
export const TOWN_LIST = parseTowns(TOWNS);

const byDistrict = new Map(DISTRICTS.map((d) => [d.slug, d]));
const byTown = new Map(TOWN_LIST.map((t) => [t.slug, t]));
export const getDistrict = (s: string) => byDistrict.get(s);
export const getPlace = (s: string): District | Town | undefined => byDistrict.get(s) ?? byTown.get(s);
export const townsOf = (d: string) => TOWN_LIST.filter((t) => t.district === d);

/** The areas Surbhi asked to focus on, in her order. */
export const FOCUS_AREAS = [
  "meerut", "meerut-cantt", "modipuram", "sardhana", "mawana", "modinagar", "hapur", "khatauli", "muzaffarnagar", "baghpat",
  "baraut", "ghaziabad", "noida", "greater-noida", "saharanpur", "shamli", "bulandshahr", "bijnor", "amroha", "moradabad",
].map((slug) => {
  const p = slug === "meerut" ? { name: "Meerut" } : getPlace(slug);
  if (!p) throw new Error(`No page for ${slug}`);
  return { slug, name: p.name };
});

export function nearest(p: { slug: string; lat: number; lon: number }, n = 4) {
  return DISTRICTS.filter((d) => d.slug !== p.slug)
    .map((d) => ({ d, x: (d.lat - p.lat) ** 2 + (d.lon - p.lon) ** 2 }))
    .sort((a, b) => a.x - b.x)
    .slice(0, n)
    .map((x) => x.d);
}
export const DIVISIONS = ["Meerut", "Saharanpur", "Moradabad", "Bareilly", "Aligarh", "Agra", "Lucknow", "Kanpur", "Jhansi", "Chitrakoot", "Ayodhya", "Devipatan", "Basti", "Gorakhpur", "Azamgarh", "Varanasi", "Mirzapur", "Prayagraj"];
