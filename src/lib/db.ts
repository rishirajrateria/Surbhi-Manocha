import postgres from "postgres";
import { SCHEMA } from "./schema";
import { DEFAULT_STATUSES } from "./defaults";
import { SEED_POSTS } from "@/content/posts";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
export const hasDb = Boolean(url);

type G = typeof globalThis & { __sql?: postgres.Sql; __ready?: Promise<void> };
const g = globalThis as G;

function client() {
  if (!url) throw new Error("DATABASE_URL is not set");
  g.__sql ??= postgres(url, { max: 5, idle_timeout: 20, prepare: false, onnotice: () => {} });
  return g.__sql;
}

async function migrate(sql: postgres.Sql) {
  // The advisory lock stops parallel serverless instances racing on first boot.
  await sql.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(727401)`;
    await tx.unsafe(SCHEMA);
    const [{ n }] = await tx`select count(*)::int as n from statuses`;
    if (n === 0) {
      for (const [i, s] of DEFAULT_STATUSES.entries())
        await tx`insert into statuses (name, color, sort, is_default, frees_slot) values (${s.name}, ${s.color}, ${i}, ${s.is_default}, ${s.frees_slot})`;
    }
    // Launch articles go in once. Deleting one in the admin panel is permanent.
    // Articles written later arrive in batches, each also only once.
    for (const batch of new Set(SEED_POSTS.map((p) => p.batch ?? 1))) {
      const seeded = await tx`insert into settings (key, value) values (${batch === 1 ? "seeded" : `seeded-${batch}`}, 'true'::jsonb) on conflict do nothing returning key`;
      if (!seeded.length) continue;
      for (const p of SEED_POSTS.filter((x) => (x.batch ?? 1) === batch))
        await tx`insert into posts (slug, type, title, seo_title, description, body, cover, cover_alt, tags, published, published_at, updated_at)
          values (${p.slug}, ${p.type}, ${p.title}, ${p.seo_title}, ${p.description}, ${p.body}, ${p.cover}, ${p.cover_alt}, ${p.tags}, true, ${p.date}, ${p.date})
          on conflict (slug) do nothing`;
    }
  });
}

/** Returns a ready client. The schema is created on first use. */
export async function db() {
  const sql = client();
  g.__ready ??= migrate(sql).catch((e) => {
    g.__ready = undefined;
    throw e;
  });
  await g.__ready;
  return sql;
}
