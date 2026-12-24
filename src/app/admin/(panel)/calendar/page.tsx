import Link from "next/link";
import { serviceName } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { getFreshSettings } from "@/lib/settings";
import { one } from "@/lib/stats";
import { addDays, fmt, fmtTime, fromIst, isDate, istDate, weekday } from "@/lib/time";
import { addBlock, removeBlock } from "../../actions";
import { ActionForm } from "../../ui";

export const metadata = { title: "Calendar" };
export default async function Calendar({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const w = one((await searchParams).week);
  const today = istDate(new Date());
  const base = isDate(w) ? w : today;
  const mon = addDays(base, -((weekday(base) + 6) % 7));
  const a = fromIst(mon, "00:00");
  const b = fromIst(addDays(mon, 7), "00:00");
  const sql = await db();
  const [s, leads, blocks] = await Promise.all([
    getFreshSettings(),
    sql`select l.id, l.name, l.phone, l.service, l.mode, l.payment, l.slot_start, l.slot_end, st.name status, st.color from leads l left join statuses st on st.id = l.status_id where l.slot_active and l.slot_start >= ${a} and l.slot_start < ${b} order by l.slot_start`,
    sql`select * from blocks where ends > ${a} and starts < ${b} order by starts`,
  ]);
  const noon = (d: string) => `${d}T12:00:00+05:30`;
  return (
    <>
      <div className="adm-top">
        <h1>{fmt(noon(mon), { day: "numeric", month: "short" })} to {fmt(noon(addDays(mon, 6)), { day: "numeric", month: "short", year: "numeric" })}</h1>
        <div className="row"><Link className="btn ghost" href={`/admin/calendar?week=${addDays(mon, -7)}`}>Previous</Link><Link className="btn ghost" href="/admin/calendar">This week</Link><Link className="btn ghost" href={`/admin/calendar?week=${addDays(mon, 7)}`}>Next</Link><Link className="btn" href="/admin/leads/new">Add a booking</Link></div>
      </div>
      <div className="week">
        {Array.from({ length: 7 }, (_, i) => addDays(mon, i)).map((d) => {
          const x = fromIst(d, "00:00");
          const y = fromIst(addDays(d, 1), "00:00");
          const mine = leads.filter((l) => l.slot_start >= x && l.slot_start < y);
          const off = blocks.filter((k) => k.starts < y && k.ends > x);
          const open = s.days.includes(weekday(d));
          return (
            <section key={d} className={`wday${d === today ? " now" : ""}${open ? "" : " shut"}`}>
              <h2>{fmt(noon(d), { weekday: "short", day: "numeric", month: "short" })}</h2>
              {mine.map((l) => <Link key={l.id} className="appt" href={`/admin/leads/${l.id}`} style={{ borderLeftColor: l.color ?? "#999" }}><b>{fmtTime(l.slot_start)}</b>{l.name || l.phone}<br /><span className="hint">{serviceName(l.service)}. {l.mode && `${l.mode}. `}{l.status}, {l.payment}</span></Link>)}
              {off.map((k) => <div key={k.id} className="off">{+k.starts <= +x && +k.ends >= +y ? "Closed all day" : `Closed ${fmtTime(k.starts)} to ${fmtTime(k.ends)}`}{k.reason && <><br />{k.reason}</>}<ActionForm action={removeBlock} submit="Open again" kind="plain" className=""><input type="hidden" name="id" value={k.id} /></ActionForm></div>)}
              {!mine.length && !off.length && <p className="hint">{open ? "No bookings" : "Closed"}</p>}
            </section>
          );
        })}
      </div>
      <section className="card">
        <h2>Block time off</h2>
        <ActionForm action={addBlock} submit="Block this time" clear>
          <div className="grid">
            <div className="f"><label htmlFor="b-from">From</label><input id="b-from" name="from" type="date" required /></div>
            <div className="f"><label htmlFor="b-to">Until (same day if empty)</label><input id="b-to" name="to" type="date" /></div>
            <div className="f"><label htmlFor="b-start">Start time</label><input id="b-start" name="start" type="time" /></div>
            <div className="f"><label htmlFor="b-end">End time</label><input id="b-end" name="end" type="time" /></div>
            <div className="f"><label htmlFor="b-reason">Reason (only you see this)</label><input id="b-reason" name="reason" placeholder="Holiday, workshop" /></div>
          </div>
          <p className="hint">Leave the times empty to close the whole day. Weekly hours and days are in <Link className="link" href="/admin/settings#hours">Settings</Link>.</p>
        </ActionForm>
      </section>
    </>
  );
}
