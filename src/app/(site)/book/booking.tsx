"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { context } from "@/components/track";
import { Arrow } from "@/components/icons";

type Day = { date: string; slots: string[] };
const ist = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(new Date(iso));
const time = (iso: string) => ist(iso, { hour: "numeric", minute: "2-digit", hour12: true });
const noon = (d: string) => `${d}T12:00:00+05:30`;

export function Booking({ services, inPerson, phone, phoneLabel, whatsapp }: { services: [string, string][]; inPerson: string[]; phone: string; phoneLabel: string; whatsapp: string }) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [broken, setBroken] = useState(false);
  const [service, setService] = useState("not-sure");
  const [mode, setMode] = useState("Clinic");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [month, setMonth] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/slots", { cache: "no-store" });
      if (!r.ok) throw 0;
      const d = (await r.json()) as { days: Day[] };
      setDays(d.days);
      const first = d.days.find((x) => x.slots.length);
      setDate((c) => (d.days.find((x) => x.date === c)?.slots.length ? c : (first?.date ?? "")));
      setMonth((m) => m || (first?.date ?? d.days[0]?.date ?? "").slice(0, 7));
    } catch {
      setBroken(true);
    }
  }, []);
  useEffect(() => {
    load();
    const q = new URLSearchParams(location.search).get("service");
    if (q && services.some(([k]) => k === q)) setService(q);
  }, [load, services]);
  useEffect(() => { if (inPerson.includes(service)) setMode("Clinic"); }, [service, inPerson]);
  useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

  const byDate = useMemo(() => new Map(days?.map((d) => [d.date, d.slots])), [days]);
  const months = useMemo(() => [...new Set(days?.map((d) => d.date.slice(0, 7)))], [days]);
  const cells = useMemo(() => {
    if (!month) return [];
    const [y, m] = month.split("-").map(Number);
    const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
    const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return [...Array(lead).fill(""), ...Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)] as string[];
  }, [month]);
  const mi = months.indexOf(month);
  const slots = byDate.get(date) ?? [];

  if (done)
    return (
      <div className="stack" style={{ maxWidth: 620 }} role="status">
        <h2 ref={doneRef} tabIndex={-1} style={{ outline: "none" }}>Your time is held.</h2>
        <p className="lede">{ist(done, { weekday: "long", day: "numeric", month: "long" })}, {time(done)} (India time). We will call or message you to confirm.</p>
        <p>Need to change it? Call <a className="link" href={`tel:${phone}`}>{phoneLabel}</a> or send a <a className="link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp message</a>.</p>
      </div>
    );
  if (broken)
    return <p className="lede">The calendar is not loading right now. Please call <a className="link" href={`tel:${phone}`}>{phoneLabel}</a> or send a <a className="link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp message</a>, and we will find a time for you.</p>;

  return (
    <form
      className="booking" noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (!slot) return setError("Please choose a time first.");
        setBusy(true);
        setError("");
        try {
          const r = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), service, mode, slot, page: location.pathname, ...context() }) });
          if (!r.ok) {
            if (r.status === 409) { setSlot(""); await load(); }
            throw new Error((await r.json().catch(() => null))?.error);
          }
          setDone(slot);
        } catch (x) {
          setError(x instanceof Error && x.name === "Error" && x.message ? x.message : "That did not go through. Please try again, or call us.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="stack">
        <div className="field">
          <label htmlFor="b-service">Service</label>
          <select id="b-service" value={service} onChange={(e) => setService(e.target.value)}>
            <option value="not-sure">I don&apos;t know yet</option>
            {services.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
          </select>
        </div>
        <fieldset className="seg field">
          <legend className="label" style={{ marginBottom: 6, fontWeight: 550 }}>Where</legend>
          {["Clinic", "Online"].map((m) => (
            <label key={m}><input type="radio" name="mode-choice" value={m} checked={mode === m} disabled={m === "Online" && inPerson.includes(service)} onChange={() => setMode(m)} /><span style={m === "Online" && inPerson.includes(service) ? { color: "#9b8fa0", borderColor: "var(--line)" } : undefined}>{m === "Clinic" ? "Clinic in Meerut" : "Online"}</span></label>
          ))}
        </fieldset>
        {inPerson.includes(service) && <p className="soft small">This assessment is done in person. For a video consultation first, choose &quot;I don&apos;t know yet&quot;.</p>}
        <div className="cal" aria-busy={!days}>
          <div className="cal-head">
            <button type="button" className="round" style={{ opacity: mi > 0 ? 1 : 0.35 }} disabled={mi <= 0} onClick={() => setMonth(months[mi - 1])} aria-label="Previous month"><Arrow left /></button>
            <span aria-live="polite">{month ? ist(noon(`${month}-01`), { month: "long", year: "numeric" }) : "Loading"}</span>
            <button type="button" className="round" style={{ opacity: mi < months.length - 1 ? 1 : 0.35 }} disabled={mi >= months.length - 1} onClick={() => setMonth(months[mi + 1])} aria-label="Next month"><Arrow /></button>
          </div>
          <div className="cal-grid">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <div key={d} className="dow" aria-hidden="true">{d}</div>)}
            {cells.map((d, i) => d ? (
              <button key={d} type="button" className="day" disabled={!byDate.get(d)?.length} aria-pressed={d === date} aria-label={ist(noon(d), { weekday: "long", day: "numeric", month: "long" })} onClick={() => { setDate(d); setSlot(""); }}>{Number(d.slice(8))}</button>
            ) : <span key={`x${i}`} />)}
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: "1.3rem" }}>{date ? ist(noon(date), { weekday: "long", day: "numeric", month: "long" }) : days ? "No free times in the next few weeks. Please call us." : "Finding free times"}</h2>
          <div className="slots">{slots.map((x) => <button key={x} type="button" className="slot" aria-pressed={x === slot} onClick={() => { setSlot(x); setError(""); }}>{time(x)}</button>)}</div>
        </div>
      </div>
      <div className="quick" style={{ border: "1px solid var(--line)", position: "sticky", top: 96 }}>
        <h2 style={{ fontSize: "1.4rem" }}>{slot ? `${ist(slot, { weekday: "short", day: "numeric", month: "short" })}, ${time(slot)}` : "Your details"}</h2>
        <div className="field"><label htmlFor="b-name">Name</label><input id="b-name" name="name" autoComplete="name" required maxLength={80} /></div>
        <div className="field"><label htmlFor="b-phone">Mobile number</label><input id="b-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" /></div>
        <div className="field"><label htmlFor="b-email">Email (optional)</label><input id="b-email" name="email" type="email" autoComplete="email" maxLength={120} /></div>
        <div className="field"><label htmlFor="b-city">City (optional)</label><input id="b-city" name="city" autoComplete="address-level2" maxLength={60} /></div>
        <div className="field"><label htmlFor="b-msg">Anything we should know? (optional)</label><textarea id="b-msg" name="message" maxLength={600} aria-describedby="b-msg-h" /><small id="b-msg-h">A line is enough. Keep private details for the session.</small></div>
        <div className="hp" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {error && <p className="err" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Booking" : "Book this time"}</button>
        <p className="small soft">Nothing to pay now. We confirm by phone or WhatsApp.</p>
      </div>
    </form>
  );
}
