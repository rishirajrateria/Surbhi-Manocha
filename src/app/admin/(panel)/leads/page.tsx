import Link from "next/link";
import { SERVICES, serviceName } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { CHANNELS } from "@/lib/channel";
import { prettyPhone } from "@/lib/settings";
import { findLeads, one, statuses } from "@/lib/stats";
import { fmtDay, fmtTime } from "@/lib/time";
import { Filters, QuickSelect } from "../../ui";

export const metadata = { title: "Leads" };
const SIZE = 50;
const PAY: [string, string][] = [["unpaid", "Unpaid"], ["paid", "Paid"], ["refunded", "Refunded"]];

export default async function Leads({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const page = Math.max(1, Math.min(9999, Number(one(sp.p)) || 1));
  const [{ rows, count, paid }, st] = await Promise.all([findLeads(sp, SIZE, (page - 1) * SIZE), statuses()]);
  const q = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (k !== "p" && one(v) ? [[k, one(v)]] : [])));
  const to = (p: number) => { const x = new URLSearchParams(q); x.set("p", String(p)); return `/admin/leads?${x}`; };
  const opts = st.map((s) => [String(s.id), s.name] as [string, string]);
  const sel = (name: string, label: string, options: [string, string][]) => (
    <div className="f"><label htmlFor={name}>{label}</label><select id={name} name={name} defaultValue={one(sp[name])}><option value="">All</option>{options.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
  );
  return (
    <>
      <div className="adm-top"><h1>Leads and bookings</h1><div className="row"><a className="btn ghost" href={`/api/admin/leads.csv?${q}`}>Download CSV</a><Link className="btn" href="/admin/leads/new">Add a lead</Link></div></div>
      <Filters key={q.toString()}>
        <div className="f"><label htmlFor="q">Search</label><input id="q" name="q" type="search" defaultValue={one(sp.q)} placeholder="Name, phone, city" /></div>
        {sel("status", "Status", opts)}
        {sel("payment", "Payment", PAY)}
        {sel("kind", "Type", [["booking", "Booking"], ["enquiry", "Call back"]])}
        {sel("service", "Service", [...SERVICES.map((x) => [x.slug, x.name] as [string, string]), ["not-sure", "I don't know yet"]])}
        {sel("channel", "Source", [...CHANNELS, "Added by hand"].map((c) => [c, c]))}
        <div className="f"><label htmlFor="from">From</label><input id="from" name="from" type="date" defaultValue={one(sp.from)} /></div>
        <div className="f"><label htmlFor="to">To</label><input id="to" name="to" type="date" defaultValue={one(sp.to)} /></div>
      </Filters>
      <section className="card">
        <p className="row" style={{ marginBottom: 12 }}><strong>{count} lead{count === 1 ? "" : "s"}</strong><span className="hint">₹{paid.toLocaleString("en-IN")} marked as paid</span>{q.size > 0 && <Link className="link" href="/admin/leads">Clear filters</Link>}</p>
        {rows.length ? (
          <div className="scroll"><table className="leads">
            <thead><tr><th>Person</th><th>Service</th><th>Session</th><th>Status</th><th>Payment</th><th>Received</th></tr></thead>
            <tbody>{rows.map((l) => (
              <tr key={l.id}>
                <td><Link className="link" href={`/admin/leads/${l.id}`}><strong>{l.name || "No name"}</strong></Link><br /><a href={`tel:${l.phone}`}>{prettyPhone(l.phone)}</a></td>
                <td>{serviceName(l.service)}</td>
                <td>{l.slot_start ? <>{fmtDay(l.slot_start)}, {fmtTime(l.slot_start)}<br /><span className="hint">{l.mode}{!l.slot_active && " (time freed)"}</span></> : <span className="hint">Call back</span>}</td>
                <td><span className="pill"><i style={{ background: st.find((s) => s.id === l.status_id)?.color ?? "#999" }} /><QuickSelect what="status" id={l.id} value={String(l.status_id ?? "")} options={l.status_id ? opts : [["", "None"], ...opts]} /></span></td>
                <td><QuickSelect what="payment" id={l.id} value={l.payment} options={PAY} /></td>
                <td>{fmtDay(l.created_at)}, {fmtTime(l.created_at)}<br /><span className="hint">{l.channel}</span></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p className="hint">{q.size ? "No leads match these filters." : "New bookings and call-back requests will appear here."}</p>}
        {count > SIZE && <div className="row" style={{ marginTop: 16 }}>{page > 1 && <Link className="btn ghost" href={to(page - 1)}>Newer</Link>}<span className="hint">Page {page} of {Math.ceil(count / SIZE)}</span>{page * SIZE < count && <Link className="btn ghost" href={to(page + 1)}>Older</Link>}</div>}
      </section>
    </>
  );
}
