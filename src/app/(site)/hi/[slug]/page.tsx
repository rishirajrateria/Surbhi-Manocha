import Image from "next/image";
import Link from "next/link";
import { Phone, WhatsApp } from "@/components/icons";
import { People } from "@/components/people";
import { Banner, Crumbs, Faq, JsonLd, serviceImage, waLink } from "@/components/ui";
import { concernBySlug, HINDI_CONCERNS } from "@/content/concerns";
import { serviceBySlug } from "@/content/services";
import { clinicSchema, concernSchema, faqSchema, meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

type P = { params: Promise<{ slug: string }> };
export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => HINDI_CONCERNS.map(({ slug }) => ({ slug }));
const find = (slug: string) => HINDI_CONCERNS.find((x) => x.slug === slug)!;

export async function generateMetadata({ params }: P) {
  const c = find((await params).slug);
  return meta({ title: c.title, absolute: true, description: c.description, path: `/hi/${c.slug}`, languages: { "en-IN": `/concerns/${c.slug}`, "hi-IN": `/hi/${c.slug}` } });
}

export default async function Page({ params }: P) {
  const c = find((await params).slug);
  const s = await getSettings();
  const en = concernBySlug(c.slug)!;
  const path = `/hi/${c.slug}`;
  return (
    <div lang="hi">
      <JsonLd data={[concernSchema({ path, title: c.title, description: c.description, about: en.name, service: serviceBySlug(en.service)!, lang: "hi", sources: en.sources }), clinicSchema(s), { ...faqSchema(c.faqs), inLanguage: "hi" }]} />
      <div className="wrap page-top" data-zone="page top">
        <Crumbs items={[["हिंदी", "/hi"], [c.title, path]]} />
        <div className="split">
          <div>
            <h1>{c.title}</h1>
            <p className="lede">{c.answer}</p>
            <div className="btns">
              <Link href={`/book?service=${en.service}`} className="btn">समय चुनें</Link>
              <a href={waLink(s)} className="btn wa" target="_blank" rel="noopener"><WhatsApp />व्हाट्सऐप</a>
              <a href={`tel:${s.phone}`} className="btn ghost"><Phone />कॉल करें</a>
            </div>
            <p style={{ marginTop: 20 }}><Link href={`/concerns/${c.slug}`} lang="en" hrefLang="en" className="link">Read this in English</Link></p>
          </div>
          <div className="pic"><Image src={serviceImage(s, en.service)} alt="" width={960} height={960} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People />
      <section className="section tint"><div className="wrap two"><h2>लक्षण</h2><ul className="ticks">{c.signs.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
      <section className="section"><div className="wrap two"><h2>{en.service === "neurodevelopmental-assessment" ? "जाँच कैसे होती है" : "काउंसलिंग कैसे मदद करती है"}</h2><div className="prose-lines">{c.help.map((x) => <p key={x}>{x}</p>)}</div></div></section>
      <section className="section tint"><div className="wrap two"><h2>आज से क्या करें</h2><ol className="steps">{c.today.map((x) => <li key={x}>{x}</li>)}</ol></div></section>
      <section className="section"><div className="wrap two"><h2>पहले डॉक्टर को कब दिखाएँ</h2><div className="prose-lines"><p>{c.doctor}</p></div></div></section>
      <section className="section tint"><div className="wrap"><Faq items={c.faqs} title="अक्सर पूछे जाने वाले सवाल" /></div></section>
      <section className="section tight">
        <div className="wrap two">
          <h2>और पढ़ें</h2>
          <div>
            <ul className="chips">{HINDI_CONCERNS.filter((x) => x.slug !== c.slug).map((x) => <li key={x.slug}><Link href={`/hi/${x.slug}`}>{x.title}</Link></li>)}</ul>
            <p className="small soft" style={{ marginTop: 28 }}>यह सामान्य जानकारी है, जाँच या इलाज का विकल्प नहीं।</p>
          </div>
        </div>
      </section>
      <Banner hindi title="एक फ़ोन से शुरुआत कीजिए।" text="कॉल कीजिए, व्हाट्सऐप भेजिए, या अपना नंबर छोड़ दीजिए। हम आपको फ़ोन करेंगे।" service={en.service} />
    </div>
  );
}
