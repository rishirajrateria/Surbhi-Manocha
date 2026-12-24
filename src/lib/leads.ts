import { after } from "next/server";
import type postgres from "postgres";
import { db } from "./db";
import { channelOf } from "./channel";
import { notifyLead } from "./email";
import { clip, indianMobile, ipOf, tooMany } from "./request";
import { serviceBySlug } from "@/content/services";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

/** Shared by the call-back form and the calendar. `slot` is already checked by the caller. */
export async function saveLead(req: Request, b: Record<string, unknown>, kind: "booking" | "enquiry", slot?: { start: Date; end: Date }) {
  // Bots fill the hidden field. Answer as if it worked.
  if (clip(b.website, 100)) return Response.json({ ok: true });
  const phone = indianMobile(b.phone);
  if (!phone) return fail("Please check the mobile number. It should have 10 digits.");
  const name = clip(b.name, 80);
  if (kind === "booking" && !name) return fail("Please add your name.");
  const email = clip(b.email, 120);
  if (email && !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) return fail("Please check the email address, or leave it empty.");
  if (await tooMany("lead", ipOf(req.headers), 8, 60)) return fail("Too many requests from this connection. Please call or WhatsApp us.", 429);

  const service = serviceBySlug(clip(b.service, 60)) ? clip(b.service, 60) : "not-sure";
  const query = clip(b.query, 500);
  const ref = clip(b.ref, 300);
  const host = (req.headers.get("host") || "").split(":")[0];
  const row = {
    kind, name, phone, email, service,
    mode: kind === "booking" ? (b.mode === "Online" ? "Online" : "Clinic") : "",
    city: clip(b.city, 60), message: clip(b.message, 600), page: clip(b.page, 200), landing: clip(b.landing, 200),
    channel: channelOf(ref, query, host), referrer: ref, campaign: clip(new URLSearchParams(query).get("utm_campaign"), 80), visitor: clip(b.visitor, 24),
    slot_start: slot?.start ?? null, slot_end: slot?.end ?? null, slot_active: Boolean(slot),
  };
  const sql = await db();
  let id: number;
  try {
    const [r] = await sql`insert into leads ${sql(row)} returning id`;
    id = r.id;
    await sql`update leads set status_id = (select id from statuses where is_default order by sort limit 1) where id = ${id}`;
  } catch (e) {
    if ((e as postgres.PostgresError).code === "23505") return fail("Someone just took that time. Please choose another.", 409);
    throw e;
  }
  after(() => notifyLead({ id, ...row, slot: slot?.start.toISOString() ?? null }));
  return Response.json({ ok: true });
}
export async function body(req: Request): Promise<Record<string, unknown> | null> {
  const t = await req.text();
  if (t.length > 10_000) return null;
  try {
    const j = JSON.parse(t);
    return j && typeof j === "object" && !Array.isArray(j) ? j : null;
  } catch {
    return null;
  }
}
export { fail };
