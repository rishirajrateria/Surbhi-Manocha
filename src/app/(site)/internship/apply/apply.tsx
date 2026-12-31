"use client";
import { useEffect, useRef, useState } from "react";
import { ist, SlotPicker, time, useSlots } from "@/components/slots";
import { context } from "@/components/track";

type Props = { courses: string[]; years: string[]; lengths: string[]; minutes: number; phone: string; phoneLabel: string; whatsapp: string };

/** Internship applications: the student's details and an interview time, kept apart from therapy bookings. */
export function Apply({ courses, years, lengths, minutes, phone, phoneLabel, whatsapp }: Props) {
  const picker = useSlots("/api/slots?for=internship");
  const { slot, setSlot, load } = picker;
  const [months, setMonths] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  // Set in the browser, because the page itself is cached.
  useEffect(() => {
    const now = new Date();
    setMonths(Array.from({ length: 12 }, (_, i) => new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" })));
  }, []);
  useEffect(() => { if (done !== null) doneRef.current?.focus(); }, [done]);

  const reach = <><a className="link" href={`tel:${phone}`}>{phoneLabel}</a> or send a <a className="link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp message</a></>;
  if (done !== null)
    return (
      <div className="stack" style={{ maxWidth: 620 }} role="status">
        <h2 ref={doneRef} tabIndex={-1} style={{ outline: "none" }}>We have your application.</h2>
        <p className="lede">{done ? `Your interview is on ${ist(done, { weekday: "long", day: "numeric", month: "long" })} at ${time(done)} (India time).` : "We will call you to arrange an interview."}</p>
        <p>Keep your college&apos;s internship letter or format ready if it has one. Need to change something? Call {reach}.</p>
      </div>
    );
  if (picker.broken) return <p className="lede">Applications are not loading right now. Please call {reach}.</p>;

  const pick = (id: string, name: string, label: string, options: string[], required = false) => (
    <div className="field"><label htmlFor={id}>{label}</label><select id={id} name={name} defaultValue="" required={required}><option value="">Choose</option>{options.map((o) => <option key={o}>{o}</option>)}</select></div>
  );
  return (
    <form
      className="booking" noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        for (const [k, m] of [["name", "Please add your name."], ["phone", "Please add your mobile number."], ["email", "Please add your email address."], ["college", "Please add your college."], ["course", "Please choose your course."]]) {
          if (f[k]?.trim()) continue;
          setError(m);
          return (e.currentTarget.elements.namedItem(k) as HTMLElement).focus();
        }
        if (!slot && !picker.none) return setError("Please choose an interview time.");
        setBusy(true);
        setError("");
        try {
          const r = await fetch("/api/internship", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, slot, page: location.pathname, ...context() }) });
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
        <h2 style={{ fontSize: "1.6rem" }}>About you</h2>
        <div className="pair">
          <div className="field"><label htmlFor="i-name">Name</label><input id="i-name" name="name" autoComplete="name" required maxLength={80} /></div>
          <div className="field"><label htmlFor="i-phone">Mobile number</label><input id="i-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" /></div>
          <div className="field"><label htmlFor="i-email">Email</label><input id="i-email" name="email" type="email" autoComplete="email" required maxLength={120} /></div>
          <div className="field"><label htmlFor="i-city">City (optional)</label><input id="i-city" name="city" autoComplete="address-level2" maxLength={60} /></div>
        </div>
        <h2 style={{ fontSize: "1.6rem", marginTop: 12 }}>Your studies</h2>
        <div className="field"><label htmlFor="i-college">College or university</label><input id="i-college" name="college" autoComplete="organization" required maxLength={120} /></div>
        <div className="pair">
          {pick("i-course", "course", "Course", courses, true)}
          {pick("i-year", "year", "Year (optional)", years)}
          {pick("i-start", "start", "When could you start? (optional)", months)}
          {pick("i-length", "length", "For how long? (optional)", lengths)}
        </div>
        <div className="field"><label htmlFor="i-msg">Why this internship? (optional)</label><textarea id="i-msg" name="message" maxLength={600} aria-describedby="i-msg-h" /><small id="i-msg-h">Two or three lines in your own words, Hindi or English.</small></div>
      </div>
      <div className="quick" style={{ border: "1px solid var(--line)" }}>
        <h2 style={{ fontSize: "1.4rem" }}>{slot ? `${ist(slot, { weekday: "short", day: "numeric", month: "short" })}, ${time(slot)}` : "Pick your interview time"}</h2>
        <p className="small soft" style={{ margin: 0 }}>A short conversation of about {minutes} minutes.</p>
        <fieldset className="seg field">
          <legend className="sr">How</legend>
          {["Phone", "Clinic"].map((m) => <label key={m}><input type="radio" name="mode" value={m} defaultChecked={m === "Phone"} /><span>{m === "Phone" ? "By phone" : "At the clinic"}</span></label>)}
        </fieldset>
        <SlotPicker s={picker} empty="No interview times are open right now. Send your application and we will call you." onPick={() => setError("")} />
        <div className="hp" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {error && <p className="err" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Sending" : "Send application"}</button>
      </div>
    </form>
  );
}
