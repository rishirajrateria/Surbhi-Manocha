import type { MetadataRoute } from "next";
import { CONCERNS, HINDI_CONCERNS } from "@/content/concerns";
import { SERVICES } from "@/content/services";
import { DISTRICTS, getDistrict, TOWN_LIST } from "@/content/places/parse";
import { getPosts } from "@/lib/posts";
import { getSettings } from "@/lib/settings";
import { isIndexed } from "@/lib/scope";
import { abs } from "@/lib/site";

export const revalidate = 3600;
/** The date the written content last changed. Update it when page copy is edited in code. */
const CONTENT = "2026-12-24";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, s] = await Promise.all([getPosts(), getSettings()]);
  const paths = [
    "/", "/about", "/services", "/contact", "/book", "/blog", "/news", "/hi", "/privacy", "/uttar-pradesh", "/uttar-pradesh/meerut",
    ...SERVICES.map((x) => `/services/${x.slug}`),
    ...SERVICES.map((x) => `/services/${x.slug}/uttar-pradesh`),
    ...[...DISTRICTS, ...TOWN_LIST].map((p) => `/uttar-pradesh/${p.slug}`),
    ...DISTRICTS.filter((d) => isIndexed(d, s)).flatMap((d) => SERVICES.map((x) => `/services/${x.slug}/${d.slug}`)),
  ];
  const interns = ["/internship", "/internship/apply", "/internship/uttar-pradesh", ...DISTRICTS.filter((d) => isIndexed(d, s)).map((d) => `/internship/${d.slug}`), ...TOWN_LIST.filter((t) => t.district === "meerut" || isIndexed(getDistrict(t.district)!, s)).map((t) => `/internship/${t.slug}`)];
  const concerns = [...CONCERNS.map((c) => `/concerns/${c.slug}`), ...HINDI_CONCERNS.map((c) => `/hi/${c.slug}`)];
  return [...[...concerns, ...interns].map((p) => ({ url: abs(p), lastModified: "2026-12-31" })), ...paths.map((p) => ({ url: abs(p), lastModified: CONTENT })), ...posts.map((p) => ({ url: abs(`/${p.type}/${p.slug}`), lastModified: p.updated_at }))];
}
