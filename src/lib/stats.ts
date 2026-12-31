import { INTERNSHIP } from "@/content/services";
import { db } from "./db";
import { CHANNELS } from "./channel";
import { addDays, fromIst, isDate, istDate } from "./time";

type SP = Record<string, string | string[] | undefined>;
export const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export const RANGES: [string, string][] = [["today", "Today"], ["7", "Last 7 days"], ["30", "Last 30 days"], ["90", "Last 90 days"], ["365", "Last 12 months"], ["custom", "Custom dates"]];
export const DEVICES = ["Mobile", "Desktop", "Tablet"];

export type Filters = { range: string; from: string; to: string; channel: string; device: string; page: string };
export function parseFilters(sp: SP): Filters {
  const today = istDate(new Date());
  let range = one(sp.range) || "30";
  if (!RANGES.some(([k]) => k === range)) range = "30";
  let to = today;
  let from = today;
  if (range === "custom" && isDate(one(sp.from)) && isDate(one(sp.to))) {
    [from, to] = [one(sp.from), one(sp.to)].sort();
    // Two years is plenty for the chart, and keeps the page quick.
    if (addDays(from, 730) < to) from = addDays(to, -730);
  } else {
    if (range === "custom") range = "30";
    if (range !== "today") from = addDays(today, 1 - Number(range));
  }
  const channel = one(sp.channel);
  const device = one(sp.device);
  return { range, from, to, channel: CHANNELS.includes(channel) ? channel : "", device: DEVICES.includes(device) ? device : "", page: one(sp.page).slice(0, 120) };
}
const like = (s: string) => `%${s.replace(/[\\%_]/g, "\\$&")}%`;

export const METRICS = [
  ["visitors", "Visitors"], ["pageview", "Page views"], ["leads", "Leads"], ["bookings", "Bookings"], ["interns", "Internship leads"],
  ["call", "Call clicks"], ["whatsapp", "WhatsApp clicks"], ["copy_phone", "Number copied"], ["book_click", "Book clicks"],
] as const;
export type Metric = (typeof METRICS)[number][0];
type Counts = Record<Metric, number>;
const zero = (): Counts => ({ visitors: 0, pageview: 0, leads: 0, bookings: 0, interns: 0, call: 0, whatsapp: 0, copy_phone: 0, book_click: 0 });

export async function stats(f: Filters) {
  const sql = await db();
  const start = fromIst(f.from, "00:00");
  const end = fromIst(addDays(f.to, 1), "00:00");
  const before = new Date(2 * +start - +end);
  const dims = sql`${f.channel ? sql`and channel = ${f.channel}` : sql``} ${f.device ? sql`and device = ${f.device}` : sql``} ${f.page ? sql`and path ilike ${like(f.page)}` : sql``}`;
  // Leads carry no device, so that filter goes through the visitor who sent them.
  const leadDims = sql`${f.channel ? sql`and channel = ${f.channel}` : sql``} ${f.device ? sql`and visitor <> '' and visitor in (select visitor from events where device = ${f.device})` : sql``} ${f.page ? sql`and page ilike ${like(f.page)}` : sql``}`;
  const ev = (a: Date, b: Date) => sql`created_at >= ${a} and created_at < ${b} ${dims}`;
  const ld = (a: Date, b: Date) => sql`created_at >= ${a} and created_at < ${b} ${leadDims}`;
  const day = sql`(created_at at time zone 'Asia/Kolkata')::date::text`;

  const intern = sql`service = ${INTERNSHIP}`;

  const total = async (a: Date, b: Date) => {
    const [types, [v], [l]] = await Promise.all([
      sql`select type, count(*)::int n from events where ${ev(a, b)} group by type`,
      sql`select count(distinct visitor)::int n from events where type = 'pageview' and ${ev(a, b)}`,
      sql`select count(*) filter (where not ${intern})::int n, count(*) filter (where kind = 'booking' and not ${intern})::int b, count(*) filter (where ${intern})::int i from leads where ${ld(a, b)}`,
    ]);
    const c = zero();
    for (const t of types) if (t.type in c) c[t.type as Metric] = t.n;
    c.visitors = v.n;
    c.leads = l.n;
    c.bookings = l.b;
    c.interns = l.i;
    return c;
  };

  const [now, prev, dayTypes, dayVisitors, dayLeads, pages, pageLeads, landings, channels, channelLeads, buttons, cities, devices, refs, campaigns] = await Promise.all([
    total(start, end),
    total(before, start),
    sql`select ${day} d, type, count(*)::int n from events where ${ev(start, end)} group by 1, 2`,
    sql`select ${day} d, count(distinct visitor)::int n from events where type = 'pageview' and ${ev(start, end)} group by 1`,
    sql`select ${day} d, count(*) filter (where not ${intern})::int n, count(*) filter (where kind = 'booking' and not ${intern})::int b, count(*) filter (where ${intern})::int i from leads where ${ld(start, end)} group by 1`,
    sql`select path, count(*) filter (where type = 'pageview')::int views, count(distinct visitor) filter (where type = 'pageview')::int visitors, count(*) filter (where type = 'call')::int calls, count(*) filter (where type = 'whatsapp')::int wa, count(*) filter (where type = 'copy_phone')::int copies from events where ${ev(start, end)} group by path order by views desc, visitors desc limit 25`,
    sql`select page as path, count(*)::int n from leads where ${ld(start, end)} group by page`,
    sql`select path, count(*)::int n from (select distinct on (session) session, path from events where type = 'pageview' and session <> '' and ${ev(start, end)} order by session, created_at) x group by path order by n desc limit 12`,
    sql`select channel, count(distinct visitor)::int visitors, count(*) filter (where type in ('call','whatsapp','copy_phone'))::int contacts from events where ${ev(start, end)} group by channel order by visitors desc`,
    sql`select channel, count(*)::int n from leads where ${ld(start, end)} group by channel`,
    sql`select type, label, count(*)::int n, count(distinct visitor)::int visitors from events where type <> 'pageview' and ${ev(start, end)} group by type, label order by n desc limit 25`,
    sql`select city, region, count(distinct visitor)::int n from events where city <> '' and ${ev(start, end)} group by city, region order by n desc limit 12`,
    sql`select device, count(distinct visitor)::int n from events where device <> '' and ${ev(start, end)} group by device order by n desc`,
    sql`select referrer, count(distinct visitor)::int n from events where referrer <> '' and ${ev(start, end)} group by referrer order by n desc limit 12`,
    sql`select campaign, count(distinct visitor)::int n from events where campaign <> '' and ${ev(start, end)} group by campaign order by n desc limit 12`,
  ]);

  const series: (Counts & { d: string })[] = [];
  const at = new Map<string, Counts & { d: string }>();
  for (let d = f.from; d <= f.to; d = addDays(d, 1)) {
    const row = { d, ...zero() };
    series.push(row);
    at.set(d, row);
  }
  for (const r of dayTypes) if (r.type in zero()) at.get(r.d)![r.type as Metric] = r.n;
  for (const r of dayVisitors) at.get(r.d)!.visitors = r.n;
  for (const r of dayLeads) Object.assign(at.get(r.d)!, { leads: r.n, bookings: r.b, interns: r.i });

  const byPage = new Map(pageLeads.map((r) => [r.path, r.n as number]));
  const byChannel = new Map(channelLeads.map((r) => [r.channel, r.n as number]));
  const chans = channels.map((c) => ({ channel: c.channel as string, visitors: c.visitors as number, contacts: c.contacts as number, leads: byChannel.get(c.channel) ?? 0 }));
  for (const [c, n] of byChannel) if (!chans.some((x) => x.channel === c)) chans.push({ channel: c, visitors: 0, contacts: 0, leads: n });
  return {
    now, prev, series, channels: chans,
    pages: pages.map((p) => ({ path: p.path as string, views: p.views as number, visitors: p.visitors as number, calls: p.calls as number, wa: p.wa as number, copies: p.copies as number, leads: byPage.get(p.path) ?? 0 })),
    landings: landings.map((x) => ({ k: x.path as string, n: x.n as number })),
    buttons: buttons.map((x) => ({ type: x.type as string, label: x.label as string, n: x.n as number, visitors: x.visitors as number })),
    cities: cities.map((x) => ({ k: `${x.city}${x.region ? `, ${x.region}` : ""}`, n: x.n as number })),
    devices: devices.map((x) => ({ k: x.device as string, n: x.n as number })),
    refs: refs.map((x) => ({ k: x.referrer as string, n: x.n as number })),
    campaigns: campaigns.map((x) => ({ k: x.campaign as string, n: x.n as number })),
  };
}

export type LeadRow = {
  id: number; kind: "booking" | "enquiry"; name: string; phone: string; email: string; service: string; mode: string; city: string; message: string;
  slot_start: Date | null; slot_end: Date | null; slot_active: boolean; status_id: number | null; status: string | null; payment: string; amount: number | null; payment_ref: string; notes: string;
  page: string; landing: string; channel: string; referrer: string; campaign: string; visitor: string; details: Record<string, string>; email_sent: boolean; created_at: Date;
};
export type Status = { id: number; name: string; color: string; sort: number; is_default: boolean; frees_slot: boolean };
export async function statuses() {
  const sql = await db();
  return [...(await sql<Status[]>`select * from statuses order by sort, id`)];
}

/** Used by the list and by the CSV export, so both always show the same rows. */
export async function findLeads(sp: SP, limit: number, offset = 0, interns = one(sp.service) === INTERNSHIP) {
  const sql = await db();
  const q = one(sp.q).trim().slice(0, 80);
  const digits = q.replace(/\D/g, "");
  const status = /^\d{1,9}$/.test(one(sp.status)) ? Number(one(sp.status)) : 0;
  const where = sql`${interns ? sql`l.service = ${INTERNSHIP}` : sql`l.service <> ${INTERNSHIP}`}
    ${status ? sql`and l.status_id = ${status}` : sql``}
    ${["unpaid", "paid", "refunded"].includes(one(sp.payment)) ? sql`and l.payment = ${one(sp.payment)}` : sql``}
    ${["booking", "enquiry"].includes(one(sp.kind)) ? sql`and l.kind = ${one(sp.kind)}` : sql``}
    ${one(sp.service) ? sql`and l.service = ${one(sp.service)}` : sql``}
    ${one(sp.channel) ? sql`and l.channel = ${one(sp.channel)}` : sql``}
    ${isDate(one(sp.from)) ? sql`and l.created_at >= ${fromIst(one(sp.from), "00:00")}` : sql``}
    ${isDate(one(sp.to)) ? sql`and l.created_at < ${fromIst(addDays(one(sp.to), 1), "00:00")}` : sql``}
    ${q ? sql`and (l.name ilike ${like(q)} or l.email ilike ${like(q)} or l.city ilike ${like(q)} or l.notes ilike ${like(q)} or l.details::text ilike ${like(q)} ${digits.length >= 3 ? sql`or l.phone like ${`%${digits}%`}` : sql``})` : sql``}`;
  const [rows, [sum]] = await Promise.all([
    sql<LeadRow[]>`select l.*, s.name as status from leads l left join statuses s on s.id = l.status_id where ${where} order by l.created_at desc limit ${limit} offset ${offset}`,
    sql`select count(*)::int n, coalesce(sum(amount) filter (where payment = 'paid'), 0)::int paid from leads l where ${where}`,
  ]);
  return { rows: [...rows], count: sum.n as number, paid: sum.paid as number };
}
