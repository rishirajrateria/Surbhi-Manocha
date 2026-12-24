import { createHash } from "node:crypto";
import { db } from "./db";

export const clip = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, n) : "");
export const ipOf = (h: Headers) => (h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0] || "local").trim();

/** Counts attempts in the database, so the limit holds across server instances. IPs are stored hashed. */
export async function tooMany(bucket: string, ip: string, max: number, minutes: number) {
  const sql = await db();
  const key = `${bucket}:${createHash("sha256").update(ip + (process.env.SESSION_SECRET || "")).digest("hex").slice(0, 24)}`;
  await sql`delete from throttle where at < now() - interval '1 day'`;
  const [{ n }] = await sql`select count(*)::int as n from throttle where key = ${key} and at > now() - make_interval(mins => ${minutes})`;
  if (n >= max) return true;
  await sql`insert into throttle (key) values (${key})`;
  return false;
}

/** Accepts 98765 43210, +91-98765-43210, 098765 43210. Returns +91XXXXXXXXXX or null. */
export function indianMobile(v: unknown) {
  const d = clip(v, 30).replace(/\D/g, "").replace(/^0+/, "");
  const n = d.length === 12 && d.startsWith("91") ? d.slice(2) : d;
  return /^[6-9]\d{9}$/.test(n) ? `+91${n}` : null;
}
