import Link from "next/link";
import { CHANNELS } from "@/lib/channel";
import { requireAdmin } from "@/lib/auth";
import { emailReady } from "@/lib/email";
import { getFreshSettings } from "@/lib/settings";
import { DEVICES, METRICS, one, parseFilters, RANGES, stats, type Metric } from "@/lib/stats";
import { fmt } from "@/lib/time";
import { DayBars, Filters } from "../ui";

export const metadata = { title: "Dashboard" };
const EVENT: Record<string, string> = { call: "Call", whatsapp: "WhatsApp", copy_phone: "Number copied", book_click: "Book a session", apply_click: "Apply for internship", email: "Email", map: "Google Maps", social: "Social link", emergency: "Emergency number" };
const n = (x: number) => x.toLocaleString("en-IN");

function List({ title, rows, unit, empty }: { title: string; rows: { k: string; n: number }[]; unit: string; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <section className="card">
      <h2>{title}</h2>
      {rows.length ? (
        <table><thead><tr><th>Name</th><th className="n">{unit}</th></tr></thead><tbody>{rows.map((r) => <tr key={r.k}><td className="path">{r.k}<div className="meter" style={{ width: `${(100 * r.n) / max}%` }} /></td><td className="n">{n(r.n)}</td></tr>)}</tbody></table>
      ) : <p className="hint">{empty}</p>}
    </section>
  );
}

export default async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const f = parseFilters(sp);
  const metric = (METRICS.find(([k]) => k === one(sp.metric))?.[0] ?? "visitors") as Metric;
  const [s, set] = await Promise.all([stats(f), getFreshSettings()]);
  const name = METRICS.find(([k]) => k === metric)![1];
  const label = (d: string) => fmt(`${d}T12:00:00+05:30`, { day: "numeric", month: "short" });
  const href = (m: string) => {
    const q = new URLSearchParams(Object.entries(f).filter(([k, v]) => v && (f.range === "custom" || (k !== "from" && k !== "to"))));
    q.set("metric", m);
    return `/admin?${q}`;
  };
  const todo = [
    !emailReady() && "New leads are saved here but not emailed yet. Add RESEND_API_KEY and EMAIL_FROM on the server.",
    emailReady() && !set.leadEmail && !process.env.LEAD_EMAIL && <>Add the email address that should receive leads in <Link className="link" href="/admin/settings">Settings</Link>.</>,
    !set.heroImage && <>The home page has no photo of Surbhi yet. Upload one in <Link className="link" href="/admin/media">Photos</Link> and use it as the hero.</>,
  ].filter(Boolean);
  return (
    <>
      <div className="adm-top"><h1>Dashboard</h1><p className="hint">{label(f.from)} to {label(f.to)}, India time</p></div>
      {todo.length > 0 && <div className="notice"><strong>To finish</strong><ul>{todo.map((t, i) => <li key={i}>{t}</li>)}</ul></div>}
      <Filters key={JSON.stringify(f)}>
        <input type="hidden" name="metric" value={metric} />
        <div className="f"><label htmlFor="range">Dates</label><select id="range" name="range" defaultValue={f.range}>{RANGES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div className="f"><label htmlFor="from">From (custom)</label><input id="from" name="from" type="date" defaultValue={f.from} /></div>
        <div className="f"><label htmlFor="to">To (custom)</label><input id="to" name="to" type="date" defaultValue={f.to} /></div>
        <div className="f"><label htmlFor="channel">Source</label><select id="channel" name="channel" defaultValue={f.channel}><option value="">All</option>{CHANNELS.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div className="f"><label htmlFor="device">Device</label><select id="device" name="device" defaultValue={f.device}><option value="">All</option>{DEVICES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div className="f"><label htmlFor="page">Page contains</label><input id="page" name="page" defaultValue={f.page} placeholder="/services" /></div>
      </Filters>
      <div className="kpis">
        {METRICS.map(([k, v]) => <Link key={k} href={href(k)} scroll={false} className="kpi" aria-current={k === metric ? "true" : undefined}>{v}<b>{n(s.now[k])}</b><small>{n(s.prev[k])} in the period before</small></Link>)}
      </div>
      <section className="card">
        <h2>{name} per day</h2>
        <DayBars name={name} data={s.series.map((x) => ({ d: x.d, label: label(x.d), n: x[metric] }))} />
        <details style={{ marginTop: 14 }}><summary className="hint" style={{ cursor: "pointer" }}>Show as a table</summary>
          <div className="scroll"><table><thead><tr><th>Day</th>{METRICS.map(([k, v]) => <th key={k} className="n">{v}</th>)}</tr></thead><tbody>{[...s.series].reverse().map((x) => <tr key={x.d}><td style={{ whiteSpace: "nowrap" }}>{label(x.d)}</td>{METRICS.map(([k]) => <td key={k} className="n">{n(x[k])}</td>)}</tr>)}</tbody></table></div>
        </details>
      </section>
      <div className="cols">
        <section className="card">
          <h2>Where visitors come from</h2>
          {s.channels.length ? <table><thead><tr><th>Source</th><th className="n">Visitors</th><th className="n">Contact clicks</th><th className="n">All leads</th></tr></thead><tbody>{s.channels.map((c) => <tr key={c.channel}><td>{c.channel}</td><td className="n">{n(c.visitors)}</td><td className="n">{n(c.contacts)}</td><td className="n">{n(c.leads)}</td></tr>)}</tbody></table> : <p className="hint">No visits in these dates.</p>}
        </section>
        <section className="card">
          <h2>Buttons clicked</h2>
          {s.buttons.length ? <table><thead><tr><th>Button</th><th>Where on the page</th><th className="n">Clicks</th><th className="n">People</th></tr></thead><tbody>{s.buttons.map((b) => <tr key={b.type + b.label}><td>{EVENT[b.type] ?? b.type}</td><td>{b.label || "Page"}</td><td className="n">{n(b.n)}</td><td className="n">{n(b.visitors)}</td></tr>)}</tbody></table> : <p className="hint">No clicks in these dates.</p>}
        </section>
      </div>
      <section className="card">
        <h2>Pages</h2>
        {s.pages.length ? <div className="scroll"><table><thead><tr><th>Page</th><th className="n">Views</th><th className="n">Visitors</th><th className="n">Calls</th><th className="n">WhatsApp</th><th className="n">Copies</th><th className="n">All leads</th></tr></thead><tbody>{s.pages.map((p) => <tr key={p.path}><td className="path"><a className="link" href={p.path} target="_blank">{p.path}</a></td><td className="n">{n(p.views)}</td><td className="n">{n(p.visitors)}</td><td className="n">{n(p.calls)}</td><td className="n">{n(p.wa)}</td><td className="n">{n(p.copies)}</td><td className="n">{n(p.leads)}</td></tr>)}</tbody></table></div> : <p className="hint">No page views in these dates.</p>}
      </section>
      <div className="cols">
        <List title="First page of the visit" rows={s.landings} unit="Visits" empty="Nothing yet." />
        <List title="Cities" rows={s.cities} unit="Visitors" empty="Cities appear once the site runs on Vercel." />
        <List title="Devices" rows={s.devices} unit="Visitors" empty="Nothing yet." />
        <List title="Referring websites" rows={s.refs} unit="Visitors" empty="Nothing yet." />
        <List title="Campaigns" rows={s.campaigns} unit="Visitors" empty="Links with utm_campaign show here." />
      </div>
    </>
  );
}
