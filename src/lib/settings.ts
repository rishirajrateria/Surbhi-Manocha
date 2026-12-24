import { unstable_cache } from "next/cache";
import { cache } from "react";
import { db, hasDb } from "./db";
import { DEFAULTS, type Settings } from "./defaults";

async function read(): Promise<Settings> {
  if (!hasDb) return DEFAULTS;
  const sql = await db();
  const rows = await sql`select value from settings where key = 'site'`;
  return { ...DEFAULTS, ...(rows[0]?.value as Partial<Settings> | undefined) };
}
const cached = unstable_cache(read, ["site-settings"], { tags: ["settings"], revalidate: 3600 });

/** Public pages. If the database is unreachable the site still renders with launch values. */
export const getSettings = cache(async (): Promise<Settings> => {
  try {
    return await cached();
  } catch (e) {
    console.error("settings: falling back to defaults", e);
    return DEFAULTS;
  }
});
/** Admin and booking logic: always current, and errors are not hidden. */
export const getFreshSettings = read;

export const prettyPhone = (p: string) => p.replace(/^\+?91(\d{5})(\d{5})$/, "+91 $1 $2");
