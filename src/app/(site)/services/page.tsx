import { People } from "@/components/people";
import Link from "next/link";
import { Actions, Banner, Crumbs, JsonLd, Tiles } from "@/components/ui";
import { CONCERNS } from "@/content/concerns";
import { SERVICES } from "@/content/services";
import { abs, } from "@/lib/site";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;
export const metadata = meta({
  title: "Counselling & Psychological Assessment in Meerut",
  description: "Individual, couple, family, child and teen counselling in Meerut, with health and pregnancy support, career guidance, IQ, personality, autism and ADHD assessment.",
  path: "/services",
});

export default async function Services() {
  const s = await getSettings();
  return (
    <>
      <JsonLd data={[{ "@type": "ItemList", name: "Services", itemListElement: SERVICES.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: abs(`/services/${x.slug}`) })) }]} />
      <div className="wrap page-top">
        <Crumbs items={[["Services", "/services"]]} />
        <h1>Counselling and assessment in Meerut</h1>
        <p className="lede">Choose what sounds closest. If nothing fits, book anyway, and we will find the right starting point together.</p>
        <Actions s={s} />
      </div>
      <People />
      <section className="wrap" style={{ paddingBottom: 80 }} data-zone="service tiles">
        <Tiles s={s} unsure />
      </section>
      <section className="section tint">
        <div className="wrap ages" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))" }}>
          {(["Counselling", "Specialised support", "Assessments"] as const).map((g) => (
            <div key={g}><h2 style={{ fontSize: "1.4rem" }}>{g}</h2><ul>{SERVICES.filter((x) => x.group === g).map((x) => <li key={x.slug}><Link className="link" href={`/services/${x.slug}`}>{x.name}</Link></li>)}</ul></div>
          ))}
        </div>
      </section>
      <section className="section tight" id="concerns" data-zone="concerns">
        <div className="wrap two">
          <h2>Looking for help with something specific?</h2>
          <ul className="chips">{CONCERNS.map((x) => <li key={x.slug}><Link href={`/concerns/${x.slug}`}>{x.name}</Link></li>)}</ul>
        </div>
      </section>
      <Banner title="Not sure which one you need?" text="Most people are not. Leave your number, and we will talk it through." />
    </>
  );
}
