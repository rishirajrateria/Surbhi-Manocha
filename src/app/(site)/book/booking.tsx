"use client";
import { useEffect, useRef, useState } from "react";
import { ist, SlotPicker, time, useSlots } from "@/components/slots";
import { context } from "@/components/track";

export function Booking({ services, inPerson, phone, phoneLabel, whatsapp }: { services: [string, string][]; inPerson: string[]; phone: string; phoneLabel: string; whatsapp: string }) {
  const picker = useSlots("/api/slots");
  const { slot, setSlot, load } = picker;
  const [service, setService] = useState("not-sure");
  const [mode, setMode] = useState("Clinic");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("service");
    if (q && services.some(([k]) => k === q)) setService(q);
  }, [services]);
  useEffect(() => { if (inPerson.includes(service)) setMode("Clinic"); }, [service, inPerson]);
  useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

  if (done)
    return (
      <div className="stack" style={{ maxWidth: 620 }} role="status">
        <h2 ref={doneRef} tabIndex={-1} style={{ outline: "none" }}>Your time is held.</h2>
        <p className="lede">{ist(done, { weekday: "long", day: "numeric", month: "long" })}, {time(done)} (India time). We will call or message you to confirm.</p>
        <p>Need to change it? Call <a className="link" href={`tel:${phone}`}>{phoneLabel}</a> or send a <a className="link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp message</a>.</p>
      </div>
    );
  if (picker.broken)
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
        <SlotPicker s={picker} empty="No free times in the next few weeks. Please call us." onPick={() => setError("")} />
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
