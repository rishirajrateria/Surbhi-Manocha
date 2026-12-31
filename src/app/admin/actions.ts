"use server";
import { updateTag, revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import type postgres from "postgres";
import { INTERNSHIP, serviceBySlug } from "@/content/services";
import { authReady, checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { db, hasDb } from "@/lib/db";
import type { Settings } from "@/lib/defaults";
import { sendTest } from "@/lib/email";
import { ping } from "@/lib/indexnow";
import { mediaUrl } from "@/lib/media";
import { render } from "@/lib/posts";
import { clip, indianMobile, ipOf, tooMany } from "@/lib/request";
import { getFreshSettings } from "@/lib/settings";
import { addDays, fromIst, isDate } from "@/lib/time";

export type Result = { ok?: string; error?: string; go?: string };
const str = (f: FormData, k: string, n = 300) => clip(f.get(k), n);
const int = (f: FormData, k: string) => (/^\d{1,9}$/.test(str(f, k, 20)) ? Number(str(f, k, 20)) : 0);
const isTime = (s: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const taken = (e: unknown) => (e as postgres.PostgresError)?.code === "23505";
const CLASH = "Another booking already holds that time. Move one of them first.";

export async function login(f: FormData): Promise<Result> {
  if (!authReady()) return { error: "Set ADMIN_PASSWORD and SESSION_SECRET on the server first." };
  if (!hasDb) return { error: "Connect the database first (DATABASE_URL)." };
  if (await tooMany("login", ipOf(await headers()), 10, 15)) return { error: "Too many attempts. Wait 15 minutes and try again." };
  if (!checkPassword(String(f.get("password") ?? ""))) return { error: "That password is not right." };
  await startSession();
  redirect("/admin");
}
export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---- Leads ---- */

/** True when another active booking overlaps the time. */
async function overlaps(start: Date, end: Date, except = 0) {
  const sql = await db();
  const [r] = await sql`select 1 from leads where slot_active and id <> ${except} and slot_start < ${end} and slot_end > ${start} limit 1`;
  return Boolean(r);
}

export async function setStatus(id: number, statusId: number): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  const [[s], [l]] = await Promise.all([sql`select * from statuses where id = ${Number(statusId) || 0}`, sql`select slot_start, slot_end, slot_active from leads where id = ${Number(id) || 0}`]);
  if (!s || !l) return { error: "Not found. Refresh the page." };
  const active = Boolean(l.slot_start) && !s.frees_slot;
  if (active && !l.slot_active && (await overlaps(l.slot_start, l.slot_end, id))) return { error: CLASH };
  try {
    await sql`update leads set status_id = ${s.id}, slot_active = ${active}, updated_at = now() where id = ${id}`;
  } catch (e) {
    if (taken(e)) return { error: CLASH };
    throw e;
  }
  revalidatePath("/admin", "layout");
  return { ok: "Saved" };
}
export async function setPayment(id: number, payment: string): Promise<Result> {
  await requireAdmin();
  if (!["unpaid", "paid", "refunded"].includes(payment)) return { error: "Unknown payment status." };
  const sql = await db();
  await sql`update leads set payment = ${payment}, updated_at = now() where id = ${Number(id) || 0}`;
  revalidatePath("/admin", "layout");
  return { ok: "Saved" };
}

/** Creates a lead by hand (id 0) or updates one. */
export async function saveLeadAdmin(f: FormData): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  const id = int(f, "id");
  const phone = indianMobile(f.get("phone"));
  if (!phone) return { error: "Please check the mobile number. It should have 10 digits." };
  const date = str(f, "date");
  const time = str(f, "time");
  if (Boolean(date) !== Boolean(time)) return { error: "Give both a date and a time, or leave both empty." };
  if (date && (!isDate(date) || !isTime(time))) return { error: "Please check the date and time." };
  const statusId = int(f, "status_id");
  const [status] = statusId ? await sql`select * from statuses where id = ${statusId}` : await sql`select * from statuses where is_default order by sort limit 1`;
  const start = date ? fromIst(date, time) : null;
  const minutes = Math.min(480, Math.max(10, int(f, "minutes") || (await getFreshSettings()).slotMinutes));
  const end = start ? new Date(+start + minutes * 60_000) : null;
  const active = Boolean(start) && !status?.frees_slot;
  if (active && (await overlaps(start!, end!, id))) return { error: CLASH };
  const payment = str(f, "payment");
  const amount = str(f, "amount", 12).replace(/[,₹\s]/g, "");
  if (amount && !/^\d{1,8}$/.test(amount)) return { error: "The amount should be a whole number of rupees." };
  const row = {
    kind: start ? "booking" : "enquiry", name: str(f, "name", 80), phone, email: str(f, "email", 120), service: serviceBySlug(str(f, "service")) || str(f, "service") === INTERNSHIP ? str(f, "service") : "not-sure",
    mode: ["Clinic", "Online", "Phone"].includes(str(f, "mode")) ? str(f, "mode") : "", city: str(f, "city", 60), notes: str(f, "notes", 5000),
    slot_start: start, slot_end: end, slot_active: active, status_id: status?.id ?? null,
    payment: ["unpaid", "paid", "refunded"].includes(payment) ? payment : "unpaid", amount: amount ? Number(amount) : null, payment_ref: str(f, "payment_ref", 120), updated_at: new Date(),
  };
  let newId = id;
  try {
    if (id) await sql`update leads set ${sql(row)} where id = ${id}`;
    else [{ id: newId }] = await sql`insert into leads ${sql({ ...row, channel: "Added by hand" })} returning id`;
  } catch (e) {
    if (taken(e)) return { error: CLASH };
    throw e;
  }
  revalidatePath("/admin", "layout");
  return id ? { ok: "Saved" } : { ok: "Added", go: `/admin/leads/${newId}` };
}
export async function deleteLead(f: FormData): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  await sql`delete from leads where id = ${int(f, "id")}`;
  revalidatePath("/admin", "layout");
  return { ok: "Deleted", go: "/admin/leads" };
}

/* ---- Calendar ---- */
export async function addBlock(f: FormData): Promise<Result> {
  await requireAdmin();
  const from = str(f, "from");
  const to = str(f, "to") || from;
  if (!isDate(from) || !isDate(to) || to < from) return { error: "Please check the dates." };
  const a = str(f, "start");
  const b = str(f, "end");
  if (Boolean(a) !== Boolean(b)) return { error: "Give both times, or leave both empty for the whole day." };
  if (a && (!isTime(a) || !isTime(b) || b <= a)) return { error: "The end time must be after the start time." };
  if (addDays(from, 120) < to) return { error: "Please block at most 120 days at once." };
  const sql = await db();
  const reason = str(f, "reason", 120);
  const rows: { starts: Date; ends: Date; reason: string }[] = [];
  if (!a) rows.push({ starts: fromIst(from, "00:00"), ends: fromIst(addDays(to, 1), "00:00"), reason });
  else for (let d = from; d <= to; d = addDays(d, 1)) rows.push({ starts: fromIst(d, a), ends: fromIst(d, b), reason });
  await sql`insert into blocks ${sql(rows)}`;
  const [{ n }] = await sql`select count(*)::int n from leads where slot_active and exists (select 1 from blocks b where b.reason = ${reason} and slot_start < b.ends and slot_end > b.starts and b.starts >= ${rows[0].starts} and b.ends <= ${rows.at(-1)!.ends})`;
  revalidatePath("/admin/calendar");
  return { ok: n ? `Blocked. ${n} existing booking${n > 1 ? "s" : ""} fall in that time and stay in the calendar.` : "Blocked" };
}
export async function removeBlock(f: FormData): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  await sql`delete from blocks where id = ${int(f, "id")}`;
  revalidatePath("/admin/calendar");
  return { ok: "Time opened again" };
}

/* ---- Posts ---- */
export async function previewPost(md: string) {
  await requireAdmin();
  return render(String(md).slice(0, 200_000)).html;
}
export async function savePost(f: FormData): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  const id = int(f, "id");
  const title = str(f, "title", 200);
  if (!title) return { error: "Please add a title." };
  const type = str(f, "type") === "news" ? "news" : "blog";
  const publish = str(f, "intent") === "publish" || (str(f, "intent") !== "unpublish" && str(f, "was") === "1");
  const [old] = id ? await sql`select * from posts where id = ${id}` : [];
  if (id && !old) return { error: "This post was deleted. Copy your text before leaving." };
  // A published address never changes, so links and rankings are not lost.
  const slug = old?.published_at ? old.slug : (str(f, "slug", 120) || title).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
  if (!slug) return { error: "Please add a web address in English letters." };
  const row = {
    slug, type: old?.published_at ? old.type : type, title, seo_title: str(f, "seo_title", 120), description: str(f, "description", 320), body: str(f, "body", 200_000),
    cover: str(f, "cover", 120), cover_alt: str(f, "cover_alt", 200), tags: str(f, "tags", 200), published: publish, published_at: old?.published_at ?? (publish ? new Date() : null), updated_at: new Date(),
  };
  if (publish && (!row.description || row.body.length < 100)) return { error: "Add a description and some text before publishing." };
  let newId = id;
  try {
    if (id) await sql`update posts set ${sql(row)} where id = ${id}`;
    else [{ id: newId }] = await sql`insert into posts ${sql(row)} returning id`;
  } catch (e) {
    if (taken(e)) return { error: "Another post already uses that web address." };
    throw e;
  }
  updateTag("posts");
  revalidatePath("/admin/posts", "layout");
  if (publish) after(() => ping([`/${row.type}/${slug}`, `/${row.type}`]));
  return { ok: publish ? "Published" : "Draft saved", go: id ? undefined : `/admin/posts/${newId}` };
}
export async function deletePost(f: FormData): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  await sql`delete from posts where id = ${int(f, "id")}`;
  updateTag("posts");
  revalidatePath("/admin/posts", "layout");
  return { ok: "Deleted", go: "/admin/posts" };
}

/* ---- Photos ---- */
async function patchSettings(patch: Partial<Settings>) {
  const sql = await db();
  const next = { ...(await getFreshSettings()), ...patch };
  await sql`insert into settings (key, value) values ('site', ${sql.json(next as never)}) on conflict (key) do update set value = excluded.value`;
  updateTag("settings");
}
const PLACES = ["heroImage", "aboutImage", "clinicImage"] as const;

export async function saveMedia(f: FormData): Promise<Result> {
  await requireAdmin();
  const id = str(f, "id", 40);
  const sql = await db();
  const [m] = await sql`update media set alt = ${str(f, "alt", 200)} where id = ${id} returning id`;
  if (!m) return { error: "That photo was deleted." };
  const use = str(f, "use", 60);
  if (use) {
    if ((PLACES as readonly string[]).includes(use)) await patchSettings({ [use]: mediaUrl(id) });
    else if (serviceBySlug(use)) await patchSettings({ serviceImages: { ...(await getFreshSettings()).serviceImages, [use]: mediaUrl(id) } });
  }
  updateTag("media");
  revalidatePath("/admin/media");
  return { ok: "Saved" };
}
export async function mediaFirst(f: FormData): Promise<Result> {
  await requireAdmin();
  const sql = await db();
  await sql`update media set sort = (select coalesce(min(sort), 0) - 1 from media) where id = ${str(f, "id", 40)}`;
  updateTag("media");
  revalidatePath("/admin/media");
  return { ok: "Moved to the front" };
}
export async function deleteMedia(f: FormData): Promise<Result> {
  await requireAdmin();
  const id = str(f, "id", 40);
  const url = mediaUrl(id);
  const sql = await db();
  const [p] = await sql`select title from posts where cover = ${url} or strpos(body, ${url}) > 0 limit 1`;
  if (p) return { error: `The post "${p.title}" uses this photo. Change it there first.` };
  const s = await getFreshSettings();
  const patch: Partial<Settings> = { serviceImages: Object.fromEntries(Object.entries(s.serviceImages).filter(([, v]) => v !== url)) };
  for (const k of PLACES) if (s[k] === url) patch[k] = "";
  await patchSettings(patch);
  await sql`delete from media where id = ${id}`;
  updateTag("media");
  revalidatePath("/admin/media");
  return { ok: "Deleted" };
}
export async function resetImage(f: FormData): Promise<Result> {
  await requireAdmin();
  const use = str(f, "use", 60);
  if ((PLACES as readonly string[]).includes(use)) await patchSettings({ [use]: "" });
  else {
    const { [use]: _, ...rest } = (await getFreshSettings()).serviceImages;
    await patchSettings({ serviceImages: rest });
  }
  revalidatePath("/admin/media");
  return { ok: "Removed" };
}

/* ---- Settings ---- */
const code = (v: string) => (v.match(/content=["']([^"']+)["']/)?.[1] ?? v).replace(/[^\w-]/g, "").slice(0, 120);

export async function saveSettings(f: FormData): Promise<Result> {
  await requireAdmin();
  const phone = indianMobile(f.get("phone"));
  if (!phone) return { error: "The main phone number should be a 10-digit Indian mobile." };
  const phone2 = str(f, "phone2") ? indianMobile(f.get("phone2")) : "";
  if (phone2 === null) return { error: "Please check the second phone number." };
  const wa = indianMobile(f.get("whatsapp"));
  if (!wa) return { error: "Please check the WhatsApp number." };
  const mails = str(f, "leadEmail", 400).split(",").map((x) => x.trim()).filter(Boolean);
  const isMail = (m: string) => /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(m);
  if (mails.some((m) => !isMail(m))) return { error: "Please check the email address for leads." };
  if (str(f, "publicEmail") && !isMail(str(f, "publicEmail"))) return { error: "Please check the public email address." };
  const urls = { mapUrl: str(f, "mapUrl", 500), instagram: str(f, "instagram", 300), facebook: str(f, "facebook", 300) };
  for (const u of Object.values(urls)) if (u && !/^https:\/\/\S+$/.test(u)) return { error: `Links must start with https:// (${u})` };
  const geo = str(f, "geo", 60).replace(/\s/g, "");
  if (geo && !/^-?\d{1,2}\.\d+,-?\d{1,3}\.\d+$/.test(geo)) return { error: "The map position should look like 28.98,77.70" };
  const open = str(f, "open");
  const close = str(f, "close");
  const breakStart = str(f, "breakStart");
  const breakEnd = str(f, "breakEnd");
  if (!isTime(open) || !isTime(close) || close <= open) return { error: "Closing time must be after opening time." };
  if (Boolean(breakStart) !== Boolean(breakEnd) || (breakStart && breakEnd <= breakStart)) return { error: "Please check the break times." };
  const days = f.getAll("days").map(Number).filter((d) => d >= 0 && d <= 6);
  if (!days.length) return { error: "Choose at least one working day." };
  const internOpen = str(f, "internOpen");
  const internClose = str(f, "internClose");
  if (!isTime(internOpen) || !isTime(internClose) || internClose <= internOpen) return { error: "Internship interviews must end after they start." };
  const num = (k: string, lo: number, hi: number) => Math.min(hi, Math.max(lo, int(f, k)));
  await patchSettings({
    phone, phone2, whatsapp: wa.slice(1), ...urls, geo, open, close, breakStart, breakEnd, days,
    publicEmail: str(f, "publicEmail"), leadEmail: mails.join(", "), addressLine: str(f, "addressLine", 300), locality: str(f, "locality", 60) || "Meerut", postalCode: str(f, "postalCode", 6),
    registration: str(f, "registration", 200), achievements: str(f, "achievements", 3000).replace(/\r/g, ""),
    slotMinutes: num("slotMinutes", 10, 240), gapMinutes: num("gapMinutes", 0, 120), noticeHours: num("noticeHours", 0, 168), daysAhead: num("daysAhead", 1, 120),
    internOpen, internClose, internDays: f.getAll("internDays").map(Number).filter((d) => d >= 0 && d <= 6), internMinutes: num("internMinutes", 10, 120),
    indexScope: str(f, "indexScope") === "all" ? "all" : "region", googleVerification: code(str(f, "googleVerification", 300)), bingVerification: code(str(f, "bingVerification", 300)),
  });
  revalidatePath("/", "layout");
  return { ok: "Saved. The website is updated." };
}
export async function testEmail(): Promise<Result> {
  await requireAdmin();
  try {
    return (await sendTest()) ? { ok: "Sent. Check the inbox and the spam folder." } : { error: "Email is not set up yet. It needs RESEND_API_KEY, EMAIL_FROM and an address for leads." };
  } catch (e) {
    return { error: e instanceof Error ? e.message.slice(0, 200) : "Could not send." };
  }
}
export async function saveStatus(f: FormData): Promise<Result> {
  await requireAdmin();
  const name = str(f, "name", 40);
  const color = str(f, "color", 7);
  if (!name) return { error: "Please name the status." };
  if (!/^#[0-9a-f]{6}$/i.test(color)) return { error: "Please choose a colour." };
  const id = int(f, "id");
  const row = { name, color, sort: int(f, "sort"), frees_slot: f.get("frees_slot") === "on" };
  const isDefault = f.get("is_default") === "on";
  if (isDefault && row.frees_slot) return { error: "The status for new leads cannot also free the time slot." };
  const sql = await db();
  try {
    await sql.begin(async (tx) => {
      let sid = id;
      if (id) await tx`update statuses set ${tx(row)} where id = ${id}`;
      else [{ id: sid }] = await tx`insert into statuses ${tx({ ...row, sort: 99 })} returning id`;
      if (isDefault) await tx`update statuses set is_default = (id = ${sid})`;
      // Leads already in this status follow the new rule.
      if (id && row.frees_slot) await tx`update leads set slot_active = false where status_id = ${id}`;
    });
  } catch (e) {
    if (taken(e)) return { error: "A status with that name already exists." };
    throw e;
  }
  revalidatePath("/admin", "layout");
  return { ok: "Saved" };
}
export async function deleteStatus(f: FormData): Promise<Result> {
  await requireAdmin();
  const id = int(f, "id");
  const sql = await db();
  const [s] = await sql`select is_default from statuses where id = ${id}`;
  if (s?.is_default) return { error: "This is the status for new leads. Make another one the default first." };
  const [{ n }] = await sql`select count(*)::int n from leads where status_id = ${id}`;
  if (n) return { error: `${n} lead${n > 1 ? "s use" : " uses"} this status. Move them to another one first.` };
  await sql`delete from statuses where id = ${id}`;
  revalidatePath("/admin", "layout");
  return { ok: "Deleted" };
}
