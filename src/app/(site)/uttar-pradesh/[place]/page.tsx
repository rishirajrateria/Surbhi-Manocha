import { People } from "@/components/people";
import Link from "next/link";
import { Actions, Banner, Crumbs, Faq, JsonLd, Tiles } from "@/components/ui";
import { CopyPhone } from "@/components/client";
import { DISTRICTS, getDistrict, getPlace, nearest, TOWN_LIST, townsOf, type District, type Town } from "@/content/places/parse";
import { MEERUT } from "@/content/places/towns";
import { placeDescription } from "@/content/places/describe";
import { SERVICES } from "@/content/services";
import { clinicSchema, faqSchema, meta } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";
import { fromIst, fmtTime } from "@/lib/time";

type P = { params: Promise<{ place: string }> };
export const revalidate = 86400;
export const dynamicParams = false;
export const generateStaticParams = () => ["meerut", ...DISTRICTS.map((d) => d.slug), ...TOWN_LIST.map((t) => t.slug)].map((place) => ({ place }));

export async function generateMetadata({ params }: P) {
  const { place } = await params;
  const path = `/uttar-pradesh/${place}`;
  if (place === "meerut")
    return meta({ title: "Counsellor in Meerut: Clinic, Timings & Areas", description: "Surbhi Manocha's counselling clinic on Western Kutchery Road, Begambagh, Meerut: address, timings, directions and the areas of Meerut district served.", path });
  const p = getPlace(place)!;
  return meta({ title: `Psychologist & Counsellor for ${p.name.replace(/ \(.*/, "")}`, description: placeDescription(p.kind === "district" ? p.intro : p.paras[0]), path });
}

export default async function Page({ params }: P) {
  const { place } = await params;
  if (place === "meerut") return <Meerut />;
  const p = getPlace(place)!;
  return p.kind === "district" ? <DistrictPage d={p} /> : <TownPage t={p} />;
}

const link = (p: { slug: string; name: string }) => <li key={p.slug}><Link href={`/uttar-pradesh/${p.slug}`}>{p.name}</Link></li>;

async function Meerut() {
  const s = await getSettings();
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const time = (t: string) => fmtTime(fromIst("2026-01-01", t));
  return (
    <>
      <JsonLd data={[clinicSchema(s), faqSchema(MEERUT.faqs)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Uttar Pradesh", "/uttar-pradesh"], ["Meerut", "/uttar-pradesh/meerut"]]} />
        <h1>Counsellor in Meerut</h1>
        <div className="two even" style={{ alignItems: "start", marginTop: 32 }}>
          <div className="prose-lines">{MEERUT.intro.map((p) => <p key={p}>{p}</p>)}<div style={{ marginTop: 28 }}><Actions s={s} /></div></div>
          <dl className="facts">
            <div><dt>Address</dt><dd>{s.addressLine}, {s.locality} {s.postalCode}</dd></div>
            <div><dt>Open</dt><dd>{s.days.map((d) => DAYS[d]).join(", ")}<br />{time(s.open)} to {time(s.close)}, by appointment</dd></div>
            <div><dt>Phone</dt><dd><CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone></dd></div>
            <div><dt>Directions</dt><dd><a className="link" href={s.mapUrl} target="_blank" rel="noopener" data-track="map">Open in Google Maps</a></dd></div>
          </dl>
        </div>
      </div>
      <People />
      <section className="section tint" data-zone="service tiles"><div className="wrap"><div className="head"><h2>Services at the Meerut clinic</h2></div><Tiles s={s} /></div></section>
      <section className="section">
        <div className="wrap">
          <div className="head"><h2>Areas of Meerut</h2></div>
          <dl className="helps">{MEERUT.areas.map((a) => <div key={a.t}><dt>{a.t}</dt><dd>{a.d}</dd></div>)}</dl>
          <ul className="chips" style={{ marginTop: 40 }}>{townsOf("meerut").map(link)}</ul>
        </div>
      </section>
      <section className="section tint"><div className="wrap"><Faq items={MEERUT.faqs} /></div></section>
      <Banner city="Meerut" />
    </>
  );
}

async function DistrictPage({ d }: { d: District }) {
  const s = await getSettings();
  const towns = townsOf(d.slug);
  return (
    <>
      <JsonLd data={[clinicSchema(s), faqSchema([d.faq])]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Uttar Pradesh", "/uttar-pradesh"], [d.name, `/uttar-pradesh/${d.slug}`]]} />
        <h1>Psychologist and counsellor for {d.name}</h1>
        <p className="lede" style={{ color: "var(--ink)" }}>{d.intro}</p>
        <Actions s={s} about={`counselling in ${d.name}`} />
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two even" style={{ alignItems: "start" }}>
          <div><h2 style={{ fontSize: "1.6rem", marginBottom: 12 }}>Students</h2><p>{d.students}</p><h2 style={{ fontSize: "1.6rem", margin: "32px 0 12px" }}>Work and family</h2><p>{d.work}</p></div>
          <dl className="facts">
            <div><dt>Headquarters</dt><dd>{d.hq}</dd></div>
            <div><dt>Division</dt><dd>{d.division}</dd></div>
            <div><dt>From Meerut</dt><dd>About {d.km} km in a straight line</dd></div>
            <div><dt>Sessions</dt><dd>{d.near ? "At the Meerut clinic or online" : "Online, with testing in Meerut if needed"}</dd></div>
            <div><dt>Towns</dt><dd>{d.towns.join(", ")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section" data-zone="service list">
        <div className="wrap">
          <div className="head"><h2>Services for {d.name}</h2></div>
          <ul className="chips">{SERVICES.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}/${d.slug}`}>{x.name}</Link></li>)}<li><Link href={`/internship/${d.slug}`}>Psychology internship</Link></li></ul>
        </div>
      </section>
      <section className="section tint"><div className="wrap"><Faq items={[d.faq]} title={`Asked in ${d.name}`} /></div></section>
      <section className="section tight" data-zone="areas"><div className="wrap two"><h2>Nearby</h2><ul className="chips">{towns.map(link)}{nearest(d).map(link)}{d.near && link({ slug: "meerut", name: "Meerut" })}</ul></div></section>
      <Banner city={d.name} title={`Talk to us from ${d.name}.`} />
    </>
  );
}

async function TownPage({ t }: { t: Town }) {
  const s = await getSettings();
  const inMeerut = t.district === "meerut";
  const parent = inMeerut ? { slug: "meerut", name: "Meerut" } : getDistrict(t.district)!;
  const short = t.name.replace(/ \(.*/, "");
  return (
    <>
      <JsonLd data={[clinicSchema(s), faqSchema(t.faqs)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Uttar Pradesh", "/uttar-pradesh"], [parent.name, `/uttar-pradesh/${parent.slug}`], [short, `/uttar-pradesh/${t.slug}`]]} />
        <h1>Counselling for {t.name}</h1>
        <p className="lede" style={{ color: "var(--ink)" }}>{t.paras[0]}</p>
        <Actions s={s} about={`counselling in ${short}`} />
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two even" style={{ alignItems: "start" }}>
          <div className="prose-lines">{t.paras.slice(1).map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="facts">
            <div><dt>District</dt><dd><Link className="link" href={`/uttar-pradesh/${parent.slug}`}>{parent.name}</Link></dd></div>
            <div><dt>From Meerut</dt><dd>{inMeerut && t.km <= 5 ? "In the city, close to the clinic" : `About ${t.km} km in a straight line`}</dd></div>
            <div><dt>Also covers</dt><dd>{t.areas.join(", ")}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section"><div className="wrap"><Faq items={t.faqs} title={`Asked in ${short}`} /></div></section>
      <section className="section tight" style={{ paddingTop: 0 }} data-zone="service list">
        <div className="wrap two"><h2>Services</h2><ul className="chips">{SERVICES.map((x) => <li key={x.slug}><Link href={inMeerut ? `/services/${x.slug}` : `/services/${x.slug}/${parent.slug}`}>{x.name}</Link></li>)}<li><Link href={`/internship/${t.slug}`}>Psychology internship</Link></li></ul></div>
      </section>
      <Banner city={short} title={`Talk to us from ${short}.`} />
    </>
  );
}
