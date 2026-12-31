import Link from "next/link";
import { Nav, CopyPhone } from "@/components/client";
import { Phone, WhatsApp } from "@/components/icons";
import { Daylight } from "@/components/daylight";
import { Liquid } from "@/components/liquid";
import { Tracker } from "@/components/track";
import { waLink } from "@/components/ui";
import { CONCERNS } from "@/content/concerns";
import { SERVICES } from "@/content/services";
import { getSettings, prettyPhone } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const near = [["meerut", "Meerut"], ["ghaziabad", "Ghaziabad"], ["noida", "Noida"], ["hapur", "Hapur"], ["muzaffarnagar", "Muzaffarnagar"], ["baghpat", "Baghpat"], ["saharanpur", "Saharanpur"], ["moradabad", "Moradabad"], ["lucknow", "Lucknow"]];
  return (
    <>
      <Daylight />
      <a href="#main" className="skip">Skip to content</a>
      <header className="header">
        <div className="wrap" style={{ position: "relative" }} data-liquid="9">
          <Link href="/" className="brand">Surbhi Manocha<span>Psychologist, Meerut</span></Link>
          <Nav />
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer" data-zone="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <h2>Surbhi Manocha</h2>
              <address>{s.addressLine}, {s.locality}, Uttar Pradesh {s.postalCode}</address>
              <p style={{ marginTop: 12 }}><CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone></p>
              <ul style={{ marginTop: 12 }}>
                {s.publicEmail && <li><a href={`mailto:${s.publicEmail}`}>Email</a></li>}
                {s.mapUrl && <li><a href={s.mapUrl} target="_blank" rel="noopener" data-track="map">Google Maps</a></li>}
                {s.instagram && <li><a href={s.instagram} target="_blank" rel="noopener" data-track="social">Instagram</a></li>}
              </ul>
            </div>
            <div>
              <h2>Services</h2>
              <ul>{SERVICES.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`}>{x.tile}</Link></li>)}</ul>
            </div>
            <div>
              <h2>Help with</h2>
              <ul>{CONCERNS.map((x) => <li key={x.slug}><Link href={`/concerns/${x.slug}`}>{x.name}</Link></li>)}</ul>
            </div>
            <div>
              <h2>Areas</h2>
              <ul>
                {near.map(([k, n]) => <li key={k}><Link href={`/uttar-pradesh/${k}`}>{n}</Link></li>)}
                <li><Link href="/uttar-pradesh">All of Uttar Pradesh</Link></li>
              </ul>
            </div>
            <div>
              <h2>More</h2>
              <ul>
                <li><Link href="/book">Book a session</Link></li>
                <li><Link href="/internship">Psychology internship</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/news">News</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/hi" lang="hi" className="plain-hi">हिंदी में पढ़ें</Link></li>
                <li><Link href="/privacy">Privacy</Link></li>
              </ul>
            </div>
          </div>
          <p className="legal">
            This is not an emergency service. If you or someone else is in danger, call <a href="tel:112" data-at="emergency">112</a>. For free support at any hour, call Tele MANAS on <a href="tel:14416" data-at="emergency">14416</a>.
          </p>
        </div>
      </footer>
      <a href={`tel:${s.phone}`} className="stick call" data-liquid="4" data-at="sticky button"><Phone />Call</a>
      <a href={waLink(s)} className="stick wa" data-liquid="4" target="_blank" rel="noopener" data-at="sticky button"><WhatsApp />WhatsApp</a>
      <Liquid />
      <Tracker phones={[s.phone, s.phone2].filter(Boolean)} />
    </>
  );
}
