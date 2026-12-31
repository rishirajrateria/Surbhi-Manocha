"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "./icons";
import { context, track } from "./track";

const NAV = [["/services", "Services"], ["/internship", "Internship"], ["/about", "About"], ["/blog", "Blog"], ["/news", "News"], ["/contact", "Contact"]];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><Menu /></button>
      <nav id="nav" className="nav" data-open={open} data-zone="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        {NAV.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href || path.startsWith(`${href}/`) ? "page" : undefined}>{label}</Link>
        ))}
        <Link href="/book" className="btn">Book a session</Link>
      </nav>
    </>
  );
}

export function CopyPhone({ number, children }: { number: string; children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button" className="phone"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(number);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {}
        track("copy_phone", "copy button");
      }}
    >
      <span aria-live="polite">{done ? "Number copied" : children}</span><span className="sr"> (copy number)</span>
    </button>
  );
}

export function QuickForm({ services, service = "", city = "", hindi = false }: { services: [string, string][]; service?: string; city?: string; hindi?: boolean }) {
  const w = (en: string, hi: string) => (hindi ? hi : en);
  const [state, set] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  if (state === "done")
    return (
      <div className="quick" role="status">
        <h3>{w("Thank you. We have your number.", "धन्यवाद। आपका नंबर मिल गया।")}</h3>
        <p style={{ margin: 0, color: "var(--soft)" }}>{w("You will get a call or a WhatsApp message during clinic hours. If it is urgent, please call us now.", "क्लिनिक के समय में आपको फ़ोन या व्हाट्सऐप आएगा। ज़रूरी हो तो अभी कॉल कीजिए।")}</p>
      </div>
    );
  return (
    <form
      className="quick" noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        set("busy");
        setError("");
        try {
          const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(f), city, page: location.pathname, ...context() }) });
          if (r.status === 400 && hindi) throw new Error("कृपया मोबाइल नंबर जाँचें। इसमें 10 अंक होने चाहिए।");
          if (!r.ok && hindi) throw new Error();
          if (!r.ok) throw new Error((await r.json().catch(() => null))?.error);
          set("done");
        } catch (x) {
          setError(x instanceof Error && x.name === "Error" && x.message ? x.message : w("That did not go through. Please call or WhatsApp us.", "नंबर नहीं पहुँच पाया। कृपया कॉल या व्हाट्सऐप कीजिए।"));
          set("idle");
        }
      }}
    >
      <h3>{services.length ? w("Ask for a call back", "अपना नंबर छोड़ें") : "Ask about the internship"}</h3>
      <div className="field">
        <label htmlFor="q-phone">{w("Mobile number", "मोबाइल नंबर")}</label>
        <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" aria-describedby={error ? "q-err" : undefined} />
      </div>
      {services.length ? (
        <div className="field">
          <label htmlFor="q-service">{w("What is it about?", "किस बारे में बात करनी है?")}</label>
          <select id="q-service" name="service" defaultValue={service || "not-sure"}>
            <option value="not-sure">{w("I don't know yet", "अभी पता नहीं")}</option>
            {services.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      ) : (
        <>
          <input type="hidden" name="service" value={service} />
          <div className="field"><label htmlFor="q-name">Your name</label><input id="q-name" name="name" autoComplete="name" maxLength={80} /></div>
        </>
      )}
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {error && <p id="q-err" className="err" role="alert" style={{ margin: 0 }}>{error}</p>}
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? w("Sending", "भेज रहे हैं") : w("Call me back", "मुझे कॉल करें")}</button>
    </form>
  );
}
