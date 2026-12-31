import { People } from "@/components/people";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Actions, Banner, Crumbs, Faq, JsonLd, serviceImage } from "@/components/ui";
import { CONCERNS } from "@/content/concerns";
import { SERVICES, serviceBySlug } from "@/content/services";
import { DISTRICTS } from "@/content/places/parse";
import { clinicSchema, faqSchema, meta, serviceSchema } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

type P = { params: Promise<{ service: string }> };
export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.slug }));

export async function generateMetadata({ params }: P) {
  const x = serviceBySlug((await params).service)!;
  return meta({ title: x.title, description: x.description, path: `/services/${x.slug}` });
}

export default async function ServicePage({ params }: P) {
  const x = serviceBySlug((await params).service);
  if (!x) notFound();
  const s = await getSettings();
  const path = `/services/${x.slug}`;
  const concerns = CONCERNS.filter((c) => c.service === x.slug);
  return (
    <>
      <JsonLd data={[serviceSchema(x, path, x.description), clinicSchema(s), faqSchema(x.faqs)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Services", "/services"], [x.name, path]]} />
        <div className="split">
          <div>
            <h1>{x.title}</h1>
            <p className="lede">{x.lede}</p>
            <Actions s={s} about={x.name} service={x.slug} />
          </div>
          <div className="pic"><Image src={serviceImage(s, x.slug)} alt="" width={960} height={960} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People />
      <section className="section tint">
        <div className="wrap">
          <div className="head"><h2>What we can work on</h2></div>
          <dl className="helps">{x.helps.map((h) => <div key={h.t}><dt>{h.t}</dt><dd>{h.d}</dd></div>)}</dl>
          {concerns.length > 0 && <ul className="chips" style={{ marginTop: 40 }}>{concerns.map((c) => <li key={c.slug}><Link href={`/concerns/${c.slug}`}>{c.name}: signs and what helps</Link></li>)}</ul>}
        </div>
      </section>
      <section className="section">
        <div className="wrap two"><h2>What to expect</h2><ol className="steps">{x.process.map((p) => <li key={p}>{p}</li>)}</ol></div>
      </section>
      <section className="section tint">
        <div className="wrap two">
          <h2>In Meerut</h2>
          <div className="prose-lines">
            <p>{x.meerut}</p>
            <p><Link className="link" href="/uttar-pradesh/meerut">Clinic address and areas</Link></p>
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap"><Faq items={x.faqs} /></div></section>
      <section className="section tight" style={{ paddingTop: 0 }} data-zone="areas">
        <div className="wrap two">
          <h2>{x.tile} outside Meerut</h2>
          <div>
            <ul className="chips">
              <li><Link href={`${path}/uttar-pradesh`}>All of Uttar Pradesh</Link></li>
              {DISTRICTS.filter((d) => d.near).map((d) => <li key={d.slug}><Link href={`${path}/${d.slug}`}>{d.name}</Link></li>)}
            </ul>
            <p style={{ marginTop: 28 }}>Related: {x.related.map((r, i) => <span key={r}>{i > 0 && ", "}<Link className="link" href={`/services/${r}`}>{serviceBySlug(r)!.name}</Link></span>)}</p>
          </div>
        </div>
      </section>
      <Banner service={x.slug} />
    </>
  );
}
