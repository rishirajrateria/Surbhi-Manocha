import Image from "next/image";
import Link from "next/link";
import type { Settings } from "@/lib/defaults";
import { getSettings, prettyPhone } from "@/lib/settings";
import { HINDI_NAMES, INTERNSHIP, SERVICES, type Service } from "@/content/services";
import type { Post } from "@/lib/posts";
import { fmt } from "@/lib/time";
import { crumbs as crumbSchema } from "@/lib/seo";
import { CopyPhone, QuickForm } from "./client";
import { Phone, WhatsApp } from "./icons";

export function JsonLd({ data }: { data: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c") }} />;
}
export const waLink = (s: Settings, about = "") => `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(about ? `Hello, I would like to know more about ${about}.` : "Hello, I would like to book a counselling session.")}`;
export const serviceImage = (s: Settings, slug: string) => s.serviceImages[slug] || `/images/scenes/${SERVICES.find((x) => x.slug === slug)?.image ?? "individual"}.svg`;
/** Covers that are shown with a photograph of the practice itself. */
const OWN: Record<string, string> = { "": "clinic-corner", clinic: "clinic-corner", individual: "clinic-seats", neuro: "clinic-play" };
export const coverOf = (cover: string) => (cover.startsWith("/") ? cover : `/images/${OWN[cover] ? `practice/${OWN[cover]}` : cover}.webp`);

export function Crumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="crumbs">{all.map(([n, h], i) => <li key={h}>{i < all.length - 1 ? <Link href={h} className="link">{n}</Link> : <span aria-current="page">{n}</span>}</li>)}</ol>
      <JsonLd data={[crumbSchema(all)]} />
    </nav>
  );
}

export function Actions({ s, about = "", service = "", light = false, intern = false, hindi = false }: { s: Settings; about?: string; service?: string; light?: boolean; intern?: boolean; hindi?: boolean }) {
  return (
    <div className="btns">
      <Link href={intern ? "/internship/apply" : service ? `/book?service=${service}` : "/book"} className={`btn${light ? " light" : ""}`}>{intern ? "Apply for the internship" : hindi ? "समय चुनें" : "Book a session"}</Link>
      <a href={waLink(s, about)} className="btn wa" target="_blank" rel="noopener"><WhatsApp />{hindi ? "व्हाट्सऐप" : "WhatsApp"}</a>
      <a href={`tel:${s.phone}`} className="btn ghost"><Phone />{hindi ? "कॉल करें" : "Call now"}</a>
    </div>
  );
}

export function Tiles({ s, base = (x: Service) => `/services/${x.slug}`, unsure }: { s: Settings; base?: (x: Service) => string; unsure?: boolean }) {
  return (
    <div className="tiles">
      {SERVICES.map((x) => (
        <Link key={x.slug} href={base(x)} className="tile rise">
          <Image src={serviceImage(s, x.slug)} alt="" width={640} height={640} sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 320px" />
          <span>{x.tile}</span>
        </Link>
      ))}
      {unsure && (
        <Link href="/book?service=not-sure" className="tile rise">
          <Image src="/images/scenes/unsure.svg" alt="" width={640} height={640} />
          <span>Not sure? Start here</span>
        </Link>
      )}
    </div>
  );
}

export function Faq({ items, title = "Questions people ask" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <div className="two">
      <h2>{title}</h2>
      <div className="faq">{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </div>
  );
}

export function PostCards({ posts }: { posts: Post[] }) {
  return (
    <div className="posts">
      {posts.map((p) => (
        <Link key={p.slug} href={`/${p.type}/${p.slug}`} className="post-card">
          <div className="pic"><Image src={coverOf(p.cover)} alt="" width={720} height={480} sizes="(max-width: 700px) 100vw, 400px" /></div>
          <h3>{p.title}</h3>
          <p className="soft small">{p.published_at && fmt(p.published_at, { day: "numeric", month: "long", year: "numeric" })}</p>
        </Link>
      ))}
    </div>
  );
}

const HINDI: [string, string][] = [
  ["एप्लाइड साइकोलॉजी (क्लिनिकल) में एम.ए.", "दिल्ली विश्वविद्यालय"],
  ["बाल मार्गदर्शन और काउंसलिंग में एडवांस्ड डिप्लोमा", "एनआईपीसीसीडी, महिला एवं बाल विकास मंत्रालय"],
  ["प्रशंसा पत्र, 2020", "दिल्ली पुलिस, कोविड-19 के दौरान काउंसलिंग के लिए"],
  ["6+ साल का अनुभव", "बच्चे, किशोर, बड़े, दंपती और परिवार"],
];
/** Who you will be talking to: a slim bar with Surbhi's face and her first four achievements from Settings. */
export async function Credentials({ hindi = false }: { hindi?: boolean }) {
  const s = await getSettings();
  const wins = hindi ? HINDI : s.achievements.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((x) => x[0]).slice(0, 4);
  return (
    <section className="wrap cred" aria-label={hindi ? "सुरभि मनोचा की योग्यता" : "Surbhi Manocha's qualifications"} data-zone="credentials">
      <Link href="/about" className="cred-who">
        <Image src="/images/practice/surbhi-portrait.webp" alt="Surbhi Manocha" width={480} height={558} sizes="110px" />
        <span><strong>{hindi ? "सुरभि मनोचा" : "Surbhi Manocha"}</strong>{hindi ? "मनोवैज्ञानिक, मेरठ" : "Psychologist in Meerut"}</span>
      </Link>
      <ul>{wins.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}</ul>
    </section>
  );
}

/** The clinic photograph and call to action that end every public page. Surbhi's credentials come just before it, except on home, where they follow the services. */
export async function Banner({ home = false, hindi = false, intern = false, title = "You can start with one call.", text, service = "", city = "" }: { home?: boolean; hindi?: boolean; intern?: boolean; title?: string; text?: string; service?: string; city?: string }) {
  const s = await getSettings();
  const about = SERVICES.find((x) => x.slug === service)?.name ?? (intern ? "the internship" : "");
  return (
    <>
    {!home && <Credentials hindi={hindi} />}
    <section className="banner full" data-zone="closing banner">
      <Image src={s.clinicImage} alt="Surbhi Manocha's counselling clinic in Meerut" fill sizes="100vw" />
      <div className="wrap banner-grid">
        <div>
          <h2>{title}</h2>
          <p>{text ?? "Call, send a WhatsApp message, or leave your number and we will call you. No referral needed."}</p>
          <Actions s={s} about={about} service={service} intern={intern} hindi={hindi} light />
          <p style={{ marginBottom: 0 }}><CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone></p>
        </div>
        <QuickForm services={intern ? [] : SERVICES.map((x) => [x.slug, hindi ? HINDI_NAMES[x.slug] : x.name])} service={intern ? INTERNSHIP : service} city={city} hindi={hindi} />
      </div>
    </section>
    </>
  );
}
