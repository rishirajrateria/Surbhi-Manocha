import { after } from "next/server";
import { db, hasDb } from "@/lib/db";
import { channelOf } from "@/lib/channel";
import { clip, ipOf } from "@/lib/request";

const TYPES = new Set(["pageview", "call", "whatsapp", "copy_phone", "book_click", "apply_click", "email", "map", "social", "emergency"]);
const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|curl|python|monitor|gptbot|facebookexternalhit/i;
const hits = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  const ok = new Response(null, { status: 204 });
  const ua = req.headers.get("user-agent") || "";
  if (!hasDb || !ua || BOT.test(ua)) return ok;
  const ip = ipOf(req.headers);
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) hits.set(ip, { n: 1, t: now });
  else if (++h.n > 90) return ok;
  if (hits.size > 5000) hits.clear();

  const raw = await req.text();
  if (raw.length > 4000) return ok;
  let b: Record<string, unknown>;
  try {
    b = JSON.parse(raw);
  } catch {
    return ok;
  }
  const type = clip(b?.type, 20);
  const path = clip(b?.path, 200);
  if (!TYPES.has(type) || !path.startsWith("/") || path.startsWith("/admin")) return ok;
  const ref = clip(b.ref, 300);
  const query = clip(b.query, 500);
  const host = (req.headers.get("host") || "").toLowerCase();
  let refHost = "";
  try {
    refHost = new URL(ref).hostname;
  } catch {}
  const geo = (k: string) => {
    try {
      return decodeURIComponent(req.headers.get(k) || "").slice(0, 60);
    } catch {
      return "";
    }
  };
  after(async () => {
    try {
      const sql = await db();
      await sql`insert into events (type, label, path, visitor, session, channel, referrer, campaign, device, city, region) values (
        ${type}, ${clip(b.label, 60)}, ${path}, ${clip(b.visitor, 24)}, ${clip(b.session, 24)}, ${channelOf(ref, query, host.split(":")[0])}, ${refHost === host.split(":")[0] ? "" : refHost},
        ${clip(new URLSearchParams(query).get("utm_campaign"), 80)}, ${/ipad|tablet/i.test(ua) ? "Tablet" : /mobi|android|iphone/i.test(ua) ? "Mobile" : "Desktop"}, ${geo("x-vercel-ip-city")}, ${geo("x-vercel-ip-country-region")})`;
    } catch (e) {
      console.error("track", e);
    }
  });
  return ok;
}
