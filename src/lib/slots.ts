import type { Settings } from "./defaults";
import { db } from "./db";
import { getFreshSettings } from "./settings";
import { addDays, fromIst, istDate, weekday } from "./time";

type Range = { start: number; end: number };
const MIN = 60_000;

/** Pure: every slot the working hours allow on one day, ignoring bookings. */
export function daySlots(date: string, s: Settings): Range[] {
  if (!s.days.includes(weekday(date))) return [];
  const open = fromIst(date, s.open).getTime();
  const close = fromIst(date, s.close).getTime();
  const hasBreak = Boolean(s.breakStart && s.breakEnd);
  const bs = hasBreak ? fromIst(date, s.breakStart).getTime() : 0;
  const be = hasBreak ? fromIst(date, s.breakEnd).getTime() : 0;
  const len = Math.max(10, s.slotMinutes) * MIN;
  const out: Range[] = [];
  for (let t = open; t + len <= close; ) {
    if (hasBreak && t < be && t + len > bs) {
      t = be;
      continue;
    }
    out.push({ start: t, end: t + len });
    t += len + Math.max(0, s.gapMinutes) * MIN;
  }
  return out;
}

/** Interviews have their own days, hours and length, but share Surbhi's one diary: nothing can overlap. */
const interviews = (s: Settings): Settings => ({ ...s, days: s.internDays, open: s.internOpen, close: s.internClose, slotMinutes: s.internMinutes, gapMinutes: 0 });

export async function availability(kind: "session" | "interview" = "session", now = new Date()) {
  const all = await getFreshSettings();
  const s = kind === "interview" ? interviews(all) : all;
  const sql = await db();
  const from = istDate(now);
  const until = addDays(from, s.daysAhead + 1);
  const a = fromIst(from, "00:00");
  const b = fromIst(until, "00:00");
  const [taken, blocks] = await Promise.all([
    sql`select slot_start, slot_end from leads where slot_active and slot_end > ${a} and slot_start < ${b}`,
    sql`select starts, ends from blocks where ends > ${a} and starts < ${b}`,
  ]);
  const busy: Range[] = [
    ...taken.map((r) => ({ start: +new Date(r.slot_start), end: +new Date(r.slot_end) })),
    ...blocks.map((r) => ({ start: +new Date(r.starts), end: +new Date(r.ends) })),
  ];
  const earliest = now.getTime() + s.noticeHours * 60 * MIN;
  const days: { date: string; slots: string[] }[] = [];
  for (let i = 0; i <= s.daysAhead; i++) {
    const date = addDays(from, i);
    const slots = daySlots(date, s)
      .filter((x) => x.start >= earliest && !busy.some((y) => x.start < y.end && x.end > y.start))
      .map((x) => new Date(x.start).toISOString());
    days.push({ date, slots });
  }
  return { days, slotMinutes: s.slotMinutes };
}
