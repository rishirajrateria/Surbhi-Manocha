import Image from "next/image";
import Link from "next/link";
import { People } from "./people";
import { Actions, Banner, Crumbs, Faq, JsonLd, serviceImage } from "./ui";
import { concernBySlug, HINDI_CONCERNS, type Concern } from "@/content/concerns";
import { serviceBySlug } from "@/content/services";
import { clinicSchema, concernSchema, faqSchema, personSchema } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export async function ConcernPage({ c }: { c: Concern }) {
  const s = await getSettings();
  const service = serviceBySlug(c.service)!;
  const path = `/concerns/${c.slug}`;
  const hindi = HINDI_CONCERNS.some((x) => x.slug === c.slug);
  return (
    <>
      <JsonLd data={[concernSchema({ path, title: c.title, description: c.description, about: c.name, service, sources: c.sources }), clinicSchema(s), personSchema(s), faqSchema(c.faqs)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Services", "/services"], [c.name, path]]} />
        <div className="split">
          <div>
            <h1>{c.title}</h1>
            <p className="lede">{c.answer}</p>
            <Actions s={s} about={c.name.toLowerCase().replace("ocd", "OCD").replace("adhd", "ADHD")} service={c.service} />
            {hindi && <p style={{ marginTop: 20 }}><Link href={`/hi/${c.slug}`} lang="hi" hrefLang="hi" className="link" style={{ fontFamily: "system-ui, sans-serif" }}>यही जानकारी हिंदी में पढ़ें</Link></p>}
          </div>
          <div className="pic"><Image src={serviceImage(s, c.service)} alt="" width={960} height={960} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two"><h2>{c.signsTitle}</h2><ul className="ticks">{c.signs.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <section className="section">
        <div className="wrap two">
          <h2>{c.helpTitle}</h2>
          <div className="prose-lines">{c.help.map((x) => <p key={x}>{x}</p>)}<p>This is part of <Link className="link" href={`/services/${c.service}`}>{service.name}</Link>. See <Link className="link" href="/blog/first-counselling-session-what-happens">what happens in a first session</Link>.</p></div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap two"><h2>What you can do today</h2><ol className="steps">{c.today.map((x) => <li key={x}>{x}</li>)}</ol></div>
      </section>
      <section className="section">
        <div className="wrap two"><h2>When to get other help first</h2><div className="prose-lines"><p>{c.doctor}</p></div></div>
      </section>
      <section className="section tint"><div className="wrap"><Faq items={c.faqs} /></div></section>
      <section className="section tight" data-zone="related">
        <div className="wrap two">
          <h2>Related</h2>
          <div>
            <ul className="chips">
              {c.related.map((r) => <li key={r}><Link href={`/concerns/${r}`}>{concernBySlug(r)!.name}</Link></li>)}
              <li><Link href={`/services/${c.service}/uttar-pradesh`}>Outside Meerut</Link></li>
            </ul>
            <p className="small soft" style={{ marginTop: 28 }}>
              This page gives general information and is not a diagnosis.{c.sources.length > 0 && <> Sources: {c.sources.map(([n, u], i) => <span key={u}>{i > 0 && ", "}<a className="link" href={u} target="_blank" rel="noopener">{n}</a></span>)}.</>}
            </p>
          </div>
        </div>
      </section>
      <Banner service={c.service} />
    </>
  );
}
