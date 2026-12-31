import Image from "next/image";
import Link from "next/link";
import { People } from "@/components/people";
import { Actions, Banner, Crumbs, Faq, JsonLd } from "@/components/ui";
import { DESCRIPTION, FAQS, LEARN, LEDE, STEPS, TITLE } from "@/content/internship";
import { DISTRICTS, getDistrict, TOWN_LIST } from "@/content/places/parse";
import { clinicSchema, faqSchema, internSchema, meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;
export const metadata = meta({ title: TITLE, description: DESCRIPTION, path: "/internship", image: "/images/practice/intern-group.webp" });

export default async function Internship() {
  const s = await getSettings();
  const near = [...DISTRICTS.filter((d) => d.near), ...TOWN_LIST.filter((t) => t.district === "meerut" || getDistrict(t.district)!.near)];
  return (
    <>
      <JsonLd data={[internSchema("/internship", DESCRIPTION), clinicSchema(s), faqSchema(FAQS)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Internship", "/internship"]]} />
        <div className="split">
          <div>
            <h1>{TITLE}</h1>
            <p className="lede">{LEDE}</p>
            <Actions s={s} about="the internship" intern />
          </div>
          <div className="pic"><Image src="/images/practice/intern-group.webp" alt="Surbhi Manocha with three psychology interns holding their certificates in Meerut" width={1100} height={1100} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People interns />
      <section className="section tint">
        <div className="wrap">
          <div className="head"><h2>What you will be close to</h2></div>
          <dl className="helps">{LEARN.map((h) => <div key={h.t}><dt>{h.t}</dt><dd>{h.d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap two"><h2>How it works</h2><ol className="steps">{STEPS.map((p) => <li key={p}>{p}</li>)}</ol></div>
      </section>
      <section className="section tint"><div className="wrap"><Faq items={FAQS} /></div></section>
      <section className="section tight" data-zone="areas">
        <div className="wrap two">
          <h2>Coming from outside Meerut</h2>
          <ul className="chips">
            <li><Link href="/internship/uttar-pradesh">All of Uttar Pradesh</Link></li>
            {near.map((d) => <li key={d.slug}><Link href={`/internship/${d.slug}`}>{d.name.replace(/ \(.*/, "")}</Link></li>)}
          </ul>
        </div>
      </section>
      <Banner intern title="Still deciding?" text="Ask us anything about the internship. Call, send a WhatsApp message, or leave your number." />
    </>
  );
}
