import Link from "next/link";
import { INTERNSHIP } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { prettyPhone } from "@/lib/settings";
import { findLeads, one, statuses } from "@/lib/stats";
import { fmtDay, fmtTime } from "@/lib/time";
import { Filters, QuickSelect } from "../../ui";

export const metadata = { title: "Internships" };
const SIZE = 50;

export default async function Internships({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const page = Math.max(1, Math.min(9999, Number(one(sp.p)) || 1));
  const [{ rows, count }, st] = await Promise.all([findLeads({ ...sp, service: INTERNSHIP }, SIZE, (page - 1) * SIZE), statuses()]);
  const q = new URLSearchParams(["q", "status"].flatMap((k) => (one(sp[k]) ? [[k, one(sp[k])]] : [])));
  const to = (p: number) => `/admin/internships?${new URLSearchParams([...q, ["p", String(p)]])}`;
  const opts = st.map((s) => [String(s.id), s.name] as [string, string]);
  return (
    <>
      <div className="adm-top"><h1>Internships</h1><div className="row"><a className="btn ghost" href={`/api/admin/leads.csv?${new URLSearchParams([...q, ["service", INTERNSHIP]])}`}>Download CSV</a><Link className="btn ghost" href="/admin/settings#interviews">Interview times</Link></div></div>
      <Filters key={q.toString()}>
        <div className="f"><label htmlFor="q">Search</label><input id="q" name="q" type="search" defaultValue={one(sp.q)} placeholder="Name, phone, college, city" /></div>
        <div className="f"><label htmlFor="status">Status</label><select id="status" name="status" defaultValue={one(sp.status)}><option value="">All</option>{opts.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
      </Filters>
      <section className="card">
        <p className="row" style={{ marginBottom: 12 }}><strong>{count} {count === 1 ? "person" : "people"}</strong>{q.size > 0 && <Link className="link" href="/admin/internships">Clear filters</Link>}</p>
        {rows.length ? (
          <div className="scroll"><table className="leads">
            <thead><tr><th>Person</th><th>Course</th><th>Wants</th><th>Interview</th><th>Status</th><th>Received</th></tr></thead>
            <tbody>{rows.map((l) => (
              <tr key={l.id}>
                <td><Link className="link" href={`/admin/leads/${l.id}`}><strong>{l.name || "No name"}</strong></Link><br /><a href={`tel:${l.phone}`}>{prettyPhone(l.phone)}</a></td>
                <td>{l.details.course || <span className="hint">Not given</span>}<br /><span className="hint">{[l.details.year, l.details.college, l.city].filter(Boolean).join(", ")}</span></td>
                <td>{l.details.length}<br /><span className="hint">{l.details.start && `From ${l.details.start}`}</span></td>
                <td>{l.slot_start ? <>{fmtDay(l.slot_start)}, {fmtTime(l.slot_start)}<br /><span className="hint">{l.mode}{!l.slot_active && " (time freed)"}</span></> : <span className="hint">Call back</span>}</td>
                <td><span className="pill"><i style={{ background: st.find((s) => s.id === l.status_id)?.color ?? "#999" }} /><QuickSelect what="status" id={l.id} value={String(l.status_id ?? "")} options={l.status_id ? opts : [["", "None"], ...opts]} /></span></td>
                <td>{fmtDay(l.created_at)}, {fmtTime(l.created_at)}<br /><span className="hint">{l.channel}</span></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p className="hint">{q.size ? "Nobody matches these filters." : "Internship applications and enquiries will appear here."}</p>}
        {count > SIZE && <div className="row" style={{ marginTop: 16 }}>{page > 1 && <Link className="btn ghost" href={to(page - 1)}>Newer</Link>}<span className="hint">Page {page} of {Math.ceil(count / SIZE)}</span>{page * SIZE < count && <Link className="btn ghost" href={to(page + 1)}>Older</Link>}</div>}
      </section>
    </>
  );
}
