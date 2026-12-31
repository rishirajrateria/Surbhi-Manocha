import Image from "next/image";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { People } from "@/components/people";
import { Actions, Banner, Crumbs, Faq, JsonLd } from "@/components/ui";
import { PLACE_TEXT, STATE } from "@/content/internship";
import { placeDescription } from "@/content/places/describe";
import { DISTRICTS, DIVISIONS, getDistrict, getPlace, nearest, TOWN_LIST, townsOf } from "@/content/places/parse";
import { isIndexed } from "@/lib/scope";
import { clinicSchema, faqSchema, internSchema, meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

type P = { params: Promise<{ place: string }> };
export const revalidate = 86400;
export const dynamicParams = false;
export const generateStaticParams = () => ["uttar-pradesh", "meerut", ...DISTRICTS.map((d) => d.slug), ...TOWN_LIST.map((t) => t.slug)].map((place) => ({ place }));

function find(slug: string) {
  // The main internship page is the Meerut page.
  if (slug === "meerut") permanentRedirect("/internship");
  const p = getPlace(slug)!;
  const district = p.kind === "district" ? p : getDistrict(p.district);
  const near = !district || district.near;
  const name = p.name.replace(/ \(.*/, "");
  return { p, name, near, district, heading: near ? `Psychology Internship near ${name}` : `Psychology Internship for ${name} Students` };
}

export async function generateMetadata({ params }: P) {
  const { place } = await params;
  const path = `/internship/${place}`;
  if (place === "uttar-pradesh") return meta({ title: STATE.title, description: STATE.description, path });
  const { heading, district } = find(place);
  return meta({ title: heading, description: placeDescription(PLACE_TEXT[place]), path, index: !district || isIndexed(district, await getSettings()) });
}

export default async function Page({ params }: P) {
  const { place } = await params;
  return place === "uttar-pradesh" ? <InState /> : <InPlace slug={place} />;
}

const Photo = () => <div className="pic"><Image src="/images/practice/intern-group.webp" alt="Surbhi Manocha with three psychology interns holding their certificates" width={1100} height={1100} priority sizes="(max-width: 860px) 100vw, 480px" /></div>;
const chip = (p: { slug: string; name: string }) => <li key={p.slug}><Link href={`/internship/${p.slug}`}>{p.name.replace(/ \(.*/, "")}</Link></li>;

async function InState() {
  const s = await getSettings();
  const path = "/internship/uttar-pradesh";
  return (
    <>
      <JsonLd data={[internSchema(path, STATE.description), clinicSchema(s), faqSchema(STATE.faqs)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Internship", "/internship"], ["Uttar Pradesh", path]]} />
        <div className="split">
          <div><h1>{STATE.title}</h1><p className="lede">{STATE.lede}</p><Actions s={s} about="the internship" intern /></div>
          <Photo />
        </div>
      </div>
      <People interns />
      <section className="section tint">
        <div className="wrap two"><h2>Planning your stay</h2><div className="prose-lines">{STATE.body.map((p) => <p key={p}>{p}</p>)}</div></div>
      </section>
      <section className="section"><div className="wrap"><Faq items={STATE.faqs} /></div></section>
      <section className="section tint" data-zone="areas">
        <div className="wrap">
          <div className="head"><h2>Choose your district</h2></div>
          <div className="helps">
            {DIVISIONS.map((v) => (
              <div key={v}>
                <h3 style={{ marginBottom: 10 }}>{v} division</h3>
                <ul className="chips">{v === "Meerut" && <li><Link href="/internship">Meerut</Link></li>}{DISTRICTS.filter((d) => d.division === v).map(chip)}</ul>
              </div>
            ))}
            <div><h3 style={{ marginBottom: 10 }}>Towns</h3><ul className="chips">{TOWN_LIST.map(chip)}</ul></div>
          </div>
        </div>
      </section>
      <Banner intern city="Uttar Pradesh" title="Ask before you travel." text="Call, send a WhatsApp message, or leave your number, and we will talk through dates and terms." />
    </>
  );
}

async function InPlace({ slug }: { slug: string }) {
  const { p, name, near, district, heading } = find(slug);
  const s = await getSettings();
  const path = `/internship/${slug}`;
  const area = p.kind === "district" ? p.towns : p.areas;
  const facts: [string, string][] = [
    ["Where", "At the clinic in Begambagh, Meerut"],
    ["Distance", p.km <= 5 ? "In the city" : `About ${p.km} km from Meerut in a straight line`],
    ["Interview", near ? "At the clinic or by phone" : "By phone"],
    ["Also for", area.filter((t) => t !== p.name).slice(0, 5).join(", ")],
  ];
  return (
    <>
      <JsonLd data={[internSchema(path, placeDescription(PLACE_TEXT[slug])), clinicSchema(s)]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["Internship", "/internship"], ["Uttar Pradesh", "/internship/uttar-pradesh"], [name, path]]} />
        <div className="split">
          <div>
            <h1>{heading}</h1>
            <p className="lede" style={{ color: "var(--ink)" }}>{PLACE_TEXT[slug]}</p>
            <Actions s={s} about={`the internship (${name})`} intern />
          </div>
          <Photo />
        </div>
      </div>
      <People interns />
      <section className="section tint">
        <div className="wrap two even">
          <div className="prose-lines">
            <h2 style={{ marginBottom: 16 }}>Studying in {name}</h2>
            {p.kind === "district" ? <p>{p.students}</p> : <p>{name} is in {district?.name ?? "Meerut"} district{district && <>. See also the page for <Link className="link" href={`/internship/${district.slug}`}>students from {district.name}</Link></>}.</p>}
            <p><Link className="link" href="/internship">What you learn, step by step</Link></p>
          </div>
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section tight" data-zone="areas">
        <div className="wrap two">
          <h2>Nearby</h2>
          <ul className="chips">
            {(p.kind === "district" ? townsOf(p.slug) : TOWN_LIST.filter((t) => t.district === p.district && t.slug !== p.slug)).map(chip)}
            {nearest(p, 4).map(chip)}
            {near && <li><Link href="/internship">Meerut</Link></li>}
            <li><Link href={`/uttar-pradesh/${p.slug}`}>Counselling in {name}</Link></li>
          </ul>
        </div>
      </section>
      <Banner intern city={name} title={`Studying in ${name}?`} text="Ask us anything about the internship. Call, send a WhatsApp message, or leave your number." />
    </>
  );
}
