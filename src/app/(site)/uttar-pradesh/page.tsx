import { People } from "@/components/people";
import Link from "next/link";
import { Actions, Banner, Crumbs, Faq, JsonLd } from "@/components/ui";
import { DISTRICTS, DIVISIONS, FOCUS_AREAS, TOWN_LIST } from "@/content/places/parse";
import { SERVICES } from "@/content/services";
import { clinicSchema, faqSchema, meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 86400;
export const metadata = meta({
  title: "Online Counselling & Psychologist for Uttar Pradesh",
  description: "Counselling in Hindi or English for all 75 districts of Uttar Pradesh with psychologist Surbhi Manocha. Online sessions statewide, clinic and testing in Meerut.",
  path: "/uttar-pradesh",
});
const FAQS = [
  { q: "Can I consult a psychologist online from any district of Uttar Pradesh?", a: "Yes. Talking therapy is available by video or phone across the state. For IQ and developmental testing, one visit to Meerut is needed." },
  { q: "Is there free mental health support in Uttar Pradesh?", a: "Yes. Tele MANAS (14416) is a free government helpline that is open day and night. District hospitals and government medical colleges also provide services." },
  { q: "Do you see people from outside Uttar Pradesh?", a: "Our work is focused on Uttar Pradesh. If you live in UP and are away for study or work, your sessions can continue." },
];

export default async function State() {
  const s = await getSettings();
  return (
    <>
      <JsonLd data={[clinicSchema(s), faqSchema(FAQS)]} />
      <div className="wrap page-top">
        <Crumbs items={[["Uttar Pradesh", "/uttar-pradesh"]]} />
        <h1>Counselling across Uttar Pradesh</h1>
        <p className="lede">Seventy-five districts, several languages, and far too few people to talk to. Find your district, then speak to Surbhi from home or visit her in Meerut.</p>
        <Actions s={s} />
      </div>
      <People />
      <section className="section" style={{ paddingTop: 0 }} data-zone="main areas">
        <div className="wrap two"><h2>Meerut and nearby</h2><ul className="chips">{FOCUS_AREAS.map((a) => <li key={a.slug}><Link href={`/uttar-pradesh/${a.slug}`}>{a.name}</Link></li>)}</ul></div>
      </section>
      <section className="section tint" data-zone="areas">
        <div className="wrap">
          <div className="head"><h2>Districts</h2></div>
          <div className="helps">
            {DIVISIONS.map((v) => (
              <div key={v}>
                <h3 style={{ marginBottom: 10 }}>{v} division</h3>
                <ul className="chips">
                  {v === "Meerut" && <li><Link href="/uttar-pradesh/meerut">Meerut</Link></li>}
                  {DISTRICTS.filter((d) => d.division === v).map((d) => <li key={d.slug}><Link href={`/uttar-pradesh/${d.slug}`}>{d.name}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap two"><h2>Towns and cities</h2><ul className="chips">{TOWN_LIST.map((t) => <li key={t.slug}><Link href={`/uttar-pradesh/${t.slug}`}>{t.name}</Link></li>)}</ul></div>
      </section>
      <section className="section tint">
        <div className="wrap two"><h2>By service, statewide</h2><ul className="chips"><li><Link href="/internship/uttar-pradesh">Psychology internship</Link></li>{SERVICES.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}/uttar-pradesh`}>{x.name}</Link></li>)}</ul></div>
      </section>
      <section className="section"><div className="wrap"><Faq items={FAQS} /></div></section>
      <Banner city="Uttar Pradesh" />
    </>
  );
}
