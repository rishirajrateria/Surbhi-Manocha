import { getPosts } from "@/lib/posts";
import { abs } from "@/lib/site";

export const revalidate = 3600;
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => `<item><title>${esc(p.title)}</title><link>${abs(`/${p.type}/${p.slug}`)}</link><guid>${abs(`/${p.type}/${p.slug}`)}</guid><description>${esc(p.description)}</description><pubDate>${new Date(p.published_at ?? p.updated_at).toUTCString()}</pubDate></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Surbhi Manocha, Psychologist in Meerut</title><link>${abs("/")}</link><description>Articles and news from a counselling practice in Meerut, Uttar Pradesh.</description><language>en-in</language>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
