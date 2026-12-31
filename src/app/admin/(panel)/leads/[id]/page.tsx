import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INTERNSHIP, SERVICES } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { getFreshSettings, prettyPhone } from "@/lib/settings";
import { one, statuses, type LeadRow } from "@/lib/stats";
import { fmt, fmtDay, fmtFull, fmtTime, istDate } from "@/lib/time";
import { deleteLead, saveLeadAdmin } from "../../../actions";
import { ActionForm } from "../../../ui";

export const metadata = { title: "Lead" };
type P = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Lead({ params, searchParams }: P) {
  await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";
  if (!isNew && !/^\d{1,9}$/.test(id)) notFound();
  const sql = await db();
  const [[l], st, s, sp] = await Promise.all([isNew ? Promise.resolve([undefined]) : sql<LeadRow[]>`select * from leads where id = ${id}`, statuses(), getFreshSettings(), searchParams]);
  if (!isNew && !l) notFound();
  const journey = l?.visitor ? await sql`select type, label, path, created_at from events where visitor = ${l.visitor} and created_at < ${new Date(+l.created_at + 6e4)} order by created_at desc limit 25` : [];
  const minutes = l?.slot_start && l.slot_end ? Math.round((+l.slot_end - +l.slot_start) / 6e4) : s.slotMinutes;
  const hello = l ? `Hello${l.name ? ` ${l.name}` : ""}, this is Surbhi Manocha's clinic. ${l.slot_start ? `Your ${l.service === INTERNSHIP ? "internship interview" : "session"} is on ${fmtFull(l.slot_start)}. Please reply to confirm.` : "Thank you for your message. When would be a good time to call you?"}` : "";
  const intern = l?.service === INTERNSHIP;
  return (
    <>
      <div className="adm-top">
        <div><p className="hint">{intern ? <Link className="link" href="/admin/internships">All internship leads</Link> : <Link className="link" href="/admin/leads">All leads</Link>}</p><h1>{l ? l.name || prettyPhone(l.phone) : "Add a lead"}</h1></div>
        {l && <div className="row"><a className="btn" href={`tel:${l.phone}`}>Call</a><a className="btn wa" target="_blank" rel="noopener" href={`https://wa.me/${l.phone.slice(1)}?text=${encodeURIComponent(hello)}`}>WhatsApp</a>{l.email && <a className="btn ghost" href={`mailto:${l.email}`}>Email</a>}</div>}
      </div>
      <div className="cols side">
        <section className="card">
          <ActionForm action={saveLeadAdmin} submit={l ? "Save changes" : "Add lead"}>
            <input type="hidden" name="id" value={l?.id ?? 0} />
            <div className="grid">
              <div className="f"><label htmlFor="status_id">Status</label><select id="status_id" name="status_id" defaultValue={l?.status_id ?? st.find((x) => x.is_default)?.id}>{st.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
              <div className="f"><label htmlFor="payment">Payment</label><select id="payment" name="payment" defaultValue={l?.payment ?? "unpaid"}><option value="unpaid">Unpaid</option><option value="paid">Paid</option><option value="refunded">Refunded</option></select></div>
              <div className="f"><label htmlFor="amount">Amount (₹)</label><input id="amount" name="amount" inputMode="numeric" defaultValue={l?.amount ?? ""} /></div>
              <div className="f"><label htmlFor="payment_ref">Payment reference</label><input id="payment_ref" name="payment_ref" defaultValue={l?.payment_ref} placeholder="UPI or receipt number" /></div>
            </div>
            <div className="grid">
              <div className="f"><label htmlFor="name">Name</label><input id="name" name="name" defaultValue={l?.name} /></div>
              <div className="f"><label htmlFor="phone">Mobile</label><input id="phone" name="phone" type="tel" required defaultValue={l ? prettyPhone(l.phone) : ""} /></div>
              <div className="f"><label htmlFor="email">Email</label><input id="email" name="email" type="email" defaultValue={l?.email} /></div>
              <div className="f"><label htmlFor="city">City</label><input id="city" name="city" defaultValue={l?.city} /></div>
              <div className="f"><label htmlFor="service">Service</label><select id="service" name="service" defaultValue={l?.service ?? "not-sure"}><option value="not-sure">I don&apos;t know yet</option>{SERVICES.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}<option value={INTERNSHIP}>Internship</option></select></div>
              <div className="f"><label htmlFor="mode">Where</label><select id="mode" name="mode" defaultValue={l?.mode}><option value="">Not decided</option><option>Clinic</option><option>Online</option><option>Phone</option></select></div>
            </div>
            <div className="grid">
              <div className="f"><label htmlFor="date">Session date</label><input id="date" name="date" type="date" defaultValue={l?.slot_start ? istDate(l.slot_start) : one(sp.date)} /></div>
              <div className="f"><label htmlFor="time">Time</label><input id="time" name="time" type="time" defaultValue={l?.slot_start ? fmt(l.slot_start, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }) : ""} /></div>
              <div className="f"><label htmlFor="minutes">Minutes</label><input id="minutes" name="minutes" type="number" min={10} max={480} defaultValue={minutes} /></div>
            </div>
            <p className="hint">You can set any time here, even outside clinic hours. Two active sessions can never overlap.</p>
            <div className="f"><label htmlFor="notes">Private notes</label><textarea id="notes" name="notes" defaultValue={l?.notes} /><small>For scheduling only. Keep clinical notes in your confidential records.</small></div>
          </ActionForm>
        </section>
        {l && (
          <div className="stackf">
            <section className="card">
              <h2>What they sent</h2>
              <dl className="dl">
                <dt>Received</dt><dd>{fmtFull(l.created_at)}</dd>
                <dt>Type</dt><dd>{l.kind === "booking" ? "Booking" : "Call back"}{l.slot_start && !l.slot_active && ", time freed"}</dd>
                {intern && ([["College", "college"], ["Course", "course"], ["Year", "year"], ["Can start", "start"], ["Length", "length"]] as const).map(([k, v]) => l.details[v] && <Fragment key={v}><dt>{k}</dt><dd>{l.details[v]}</dd></Fragment>)}
                {l.message && <><dt>Message</dt><dd>{l.message}</dd></>}
                <dt>Source</dt><dd>{l.channel}</dd>
                {l.campaign && <><dt>Campaign</dt><dd>{l.campaign}</dd></>}
                {l.landing && <><dt>First page</dt><dd>{l.landing}</dd></>}
                {l.page && <><dt>Sent from</dt><dd>{l.page}</dd></>}
                <dt>Email alert</dt><dd>{l.email_sent ? "Sent" : "Not sent"}</dd>
              </dl>
            </section>
            {journey.length > 0 && <section className="card"><h2>Before they got in touch</h2><table><tbody>{journey.map((e, i) => <tr key={i}><td className="path">{e.type === "pageview" ? e.path : `${({ call: "Call", whatsapp: "WhatsApp", copy_phone: "Copied number", book_click: "Book", apply_click: "Apply for internship" } as Record<string, string>)[e.type] ?? e.type} on ${e.path}`}</td><td className="n hint">{fmtDay(e.created_at)}, {fmtTime(e.created_at)}</td></tr>)}</tbody></table></section>}
            <section className="card"><h2>Delete</h2><p className="hint" style={{ marginBottom: 12 }}>Use this for spam, or when someone asks you to erase their details.</p><ActionForm action={deleteLead} submit="Delete this lead" kind="danger" ask="Delete this lead for good?"><input type="hidden" name="id" value={l.id} /></ActionForm></section>
          </div>
        )}
      </div>
    </>
  );
}
