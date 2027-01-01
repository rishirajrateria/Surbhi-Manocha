import { Thread } from "@/components/thread";
import { People } from "@/components/people";
import { Actions, Banner, Crumbs, JsonLd } from "@/components/ui";
import { CopyPhone } from "@/components/client";
import { abs } from "@/lib/site";
import { clinicSchema, meta } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";
import { fmtTime, fromIst } from "@/lib/time";

export const revalidate = 3600;
export const metadata = meta({
  title: "Contact & Clinic Address in Meerut",
  description: "Call, WhatsApp or visit Surbhi Manocha's counselling clinic at 310, Western Kutchery Road, Begambagh, Meerut. Timings, directions and call-back form.",
  path: "/contact",
});
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function Contact() {
  const s = await getSettings();
  const q = encodeURIComponent(s.geo || `Surbhi Manocha, 310 Western Kutchery Road, Begambagh, ${s.locality}, Uttar Pradesh`);
  return (
    <>
      <JsonLd data={[{ "@type": "ContactPage", url: abs("/contact") }, clinicSchema(s)]} />
      <div className="wrap page-top" data-zone="contact page">
        <Crumbs items={[["Contact", "/contact"]]} />
        <h1>Get in touch</h1>
        <p className="lede">WhatsApp is the quickest. If you would rather talk, call during clinic hours.</p>
        <Actions s={s} />
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two even" style={{ alignItems: "stretch" }}>
          <dl className="facts">
            <div><dt>Clinic</dt><dd>{s.addressLine}, {s.locality}, Uttar Pradesh {s.postalCode}</dd></div>
            <div><dt>Phone</dt><dd><CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone>{s.phone2 && <><br /><a className="link" href={`tel:${s.phone2}`}>{prettyPhone(s.phone2)}</a></>}</dd></div>
            {s.publicEmail && <div><dt>Email</dt><dd style={{ overflowWrap: "anywhere" }}><a className="link" href={`mailto:${s.publicEmail}`}>{s.publicEmail}</a></dd></div>}
            <div><dt>Hours</dt><dd>{s.days.map((d) => DAYS[d]).join(", ")}<br />{fmtTime(fromIst("2026-01-01", s.open))} to {fmtTime(fromIst("2026-01-01", s.close))}, by appointment</dd></div>
            <div><dt>Directions</dt><dd><a className="link" href={s.mapUrl} target="_blank" rel="noopener" data-track="map">Open in Google Maps</a></dd></div>
          </dl>
          <iframe title="Map of the clinic in Meerut" src={`https://maps.google.com/maps?q=${q}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ border: 0, width: "100%", minHeight: 360, borderRadius: "var(--r)", background: "var(--line)" }} />
        </div>
      </section>
      <section className="section tint deep">
        <div className="wrap">
          <h2>How it works</h2>
          <Thread />
          <ol className="path">
            <li>Book a time, or leave your number and we will call.</li>
            <li>Meet at the Meerut clinic, or online from home.</li>
            <li>Leave with a clear idea of what comes next.</li>
          </ol>
        </div>
      </section>

      <Banner title="Prefer that we call you?" text="Leave your number. You need not say what it is about." />
    </>
  );
}
