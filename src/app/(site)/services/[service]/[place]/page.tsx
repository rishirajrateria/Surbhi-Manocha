import { People } from "@/components/people";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Actions, Banner, Crumbs, Faq, JsonLd, serviceImage } from "@/components/ui";
import { SERVICES, serviceBySlug, type Service } from "@/content/services";
import { DISTRICTS, DIVISIONS, getDistrict, getPlace, nearest, type District } from "@/content/places/parse";
import { clinicSchema, faqSchema, meta, serviceSchema } from "@/lib/seo";
import { getSettings } from "@/lib/settings";
import { isIndexed } from "@/lib/scope";
import { placeDescription } from "@/content/places/describe";

type P = { params: Promise<{ service: string; place: string }> };
export const revalidate = 86400;
/** Meerut-region and state pages are built ahead. The rest are built on first visit, then cached. */
export const generateStaticParams = () => SERVICES.flatMap((s) => ["uttar-pradesh", ...DISTRICTS.filter((d) => d.near).map((d) => d.slug)].map((place) => ({ service: s.slug, place })));

function resolve(service: string, place: string) {
  const x = serviceBySlug(service);
  if (!x) notFound();
  if (place === "uttar-pradesh") return { x, d: null };
  // One strong page per search: the main service page is the Meerut page.
  if (place === "meerut") permanentRedirect(`/services/${service}`);
  const d = getDistrict(place);
  if (d) return { x, d };
  const t = getPlace(place);
  if (t?.kind === "town") permanentRedirect(`/uttar-pradesh/${place}`);
  notFound();
}

export async function generateMetadata({ params }: P) {
  const { service, place } = await params;
  const { x, d } = resolve(service, place);
  const path = `/services/${x.slug}/${place}`;
  if (!d) return meta({ title: `${x.tile} in Uttar Pradesh`, description: x.state.description, path });
  return meta({ title: `${x.name} in ${d.name}`, description: placeDescription(d.services[x.slug]), path, index: isIndexed(d, await getSettings()) });
}

export default async function Page({ params }: P) {
  const { service, place } = await params;
  const { x, d } = resolve(service, place);
  return d ? <InDistrict x={x} d={d} /> : <InState x={x} />;
}

async function InState({ x }: { x: Service }) {
  const s = await getSettings();
  const path = `/services/${x.slug}/uttar-pradesh`;
  return (
    <>
      <JsonLd data={[serviceSchema(x, path, x.state.description, { "@type": "State", name: "Uttar Pradesh" }), clinicSchema(s), faqSchema(x.state.faqs)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Services", "/services"], [x.name, `/services/${x.slug}`], ["Uttar Pradesh", path]]} />
        <div className="split">
          <div>
            <h1>{x.name} in Uttar Pradesh</h1>
            <p className="lede">{x.state.lede}</p>
            <Actions s={s} about={x.name} service={x.slug} />
          </div>
          <div className="pic"><Image src={serviceImage(s, x.slug)} alt="" width={960} height={960} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two"><h2>{x.remote === "full" ? "How it works from a distance" : "What is online, and what is not"}</h2><div className="prose-lines">{x.state.body.map((p) => <p key={p}>{p}</p>)}</div></div>
      </section>
      <section className="section"><div className="wrap"><Faq items={x.state.faqs} /></div></section>
      <section className="section tint" data-zone="areas">
        <div className="wrap">
          <div className="head"><h2>Choose your district</h2></div>
          <div className="helps">
            {DIVISIONS.map((v) => (
              <div key={v}>
                <h3 style={{ marginBottom: 10 }}>{v} division</h3>
                <ul className="chips">
                  {v === "Meerut" && <li><Link href={`/services/${x.slug}`}>Meerut</Link></li>}
                  {DISTRICTS.filter((d) => d.division === v).map((d) => <li key={d.slug}><Link href={`/services/${x.slug}/${d.slug}`}>{d.name}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Banner service={x.slug} city="Uttar Pradesh" />
    </>
  );
}

const STUDENT = ["child-counselling", "adolescent-counselling", "career-counselling", "iq-testing", "neurodevelopmental-assessment"];

async function InDistrict({ x, d }: { x: Service; d: District }) {
  const s = await getSettings();
  const path = `/services/${x.slug}/${d.slug}`;
  const how: [string, string][] = [
    ["Sessions", x.remote === "full" ? (d.near ? "At the Meerut clinic, or online" : "Online, by video or phone") : "Interview and feedback online, testing in Meerut"],
    ["Distance", `About ${d.km} km from Meerut in a straight line`],
    ["Also for", d.towns.filter((t) => t !== d.name).slice(0, 5).join(", ")],
  ];
  return (
    <>
      <JsonLd data={[serviceSchema(x, path, placeDescription(d.services[x.slug]), { "@type": "AdministrativeArea", name: d.name, containedInPlace: { "@type": "State", name: "Uttar Pradesh" } }), clinicSchema(s)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Uttar Pradesh", "/uttar-pradesh"], [d.name, `/uttar-pradesh/${d.slug}`], [x.tile, path]]} />
        <div className="split">
          <div>
            <h1>{x.name} in {d.name}</h1>
            <p className="lede" style={{ color: "var(--ink)" }}>{d.services[x.slug]}</p>
            <Actions s={s} about={`${x.name} (${d.name})`} service={x.slug} />
          </div>
          <div className="pic"><Image src={serviceImage(s, x.slug)} alt="" width={960} height={960} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two even">
          <div className="prose-lines"><h2 style={{ marginBottom: 16 }}>{d.name} in context</h2><p>{STUDENT.includes(x.slug) ? d.students : d.work}</p><p><Link className="link" href={`/uttar-pradesh/${d.slug}`}>More about counselling in {d.name}</Link></p></div>
          <dl className="facts">{how.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section tight" data-zone="areas">
        <div className="wrap two">
          <h2>Keep looking</h2>
          <div>
            <p><Link className="link" href={`/services/${x.slug}`}>What {x.name.toLowerCase().replace("iq", "IQ")} involves, step by step</Link></p>
            <ul className="chips" style={{ marginTop: 20 }}>
              {x.related.map((r) => <li key={r}><Link href={`/services/${r}/${d.slug}`}>{serviceBySlug(r)!.tile} in {d.name}</Link></li>)}
              {nearest(d, 3).map((n) => <li key={n.slug}><Link href={`/services/${x.slug}/${n.slug}`}>{n.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <Banner service={x.slug} city={d.name} title={`Talk to us from ${d.name}.`} />
    </>
  );
}
