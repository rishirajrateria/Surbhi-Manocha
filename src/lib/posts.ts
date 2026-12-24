import { unstable_cache } from "next/cache";
import { marked } from "marked";
import { db, hasDb } from "./db";
import { SEED_POSTS } from "@/content/posts";

export type Post = {
  id: number;
  slug: string;
  type: "blog" | "news";
  title: string;
  seo_title: string;
  description: string;
  body: string;
  cover: string;
  cover_alt: string;
  tags: string;
  published: boolean;
  published_at: string | null;
  updated_at: string;
};

const seeds = (): Post[] =>
  SEED_POSTS.map((p, i) => ({ ...p, id: -i - 1, published: true, published_at: `${p.date}T00:00:00.000Z`, updated_at: `${p.date}T00:00:00.000Z` }));

export const rowToPost = (r: Record<string, unknown>): Post => ({
  ...(r as unknown as Post),
  published_at: r.published_at ? new Date(r.published_at as string).toISOString() : null,
  updated_at: new Date(r.updated_at as string).toISOString(),
});

async function read(): Promise<Post[]> {
  if (!hasDb) return seeds();
  const sql = await db();
  const rows = await sql`select * from posts where published order by published_at desc nulls last, id`;
  return rows.map(rowToPost);
}
const cached = unstable_cache(read, ["published-posts"], { tags: ["posts"], revalidate: 3600 });

export async function getPosts(type?: "blog" | "news") {
  let all: Post[];
  try {
    all = await cached();
  } catch (e) {
    console.error("posts: falling back to launch articles", e);
    all = seeds();
  }
  return type ? all.filter((p) => p.type === type) : all;
}
export const getPost = async (type: "blog" | "news", slug: string) => (await getPosts(type)).find((p) => p.slug === slug);

export function render(md: string) {
  const toc: { id: string; text: string }[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, "");
    const id = plain.toLowerCase().replace(/&[^;]+;/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    // The page title is the only h1.
    const level = Math.max(2, depth);
    if (level === 2) toc.push({ id, text: plain });
    return `<h${level} id="${id}">${text}</h${level}>`;
  };
  renderer.table = function (token) {
    return `<div class="table-wrap">${marked.Renderer.prototype.table.call(this, token)}</div>`;
  };
  const html = marked.parse(md, { renderer, async: false, gfm: true }) as string;
  return { html, toc };
}
export const readingMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).length / 200));
