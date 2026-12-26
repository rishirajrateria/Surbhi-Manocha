import Image from "next/image";
import Link from "next/link";
import { Actions, Banner, Faq, JsonLd, PostCards, Tiles } from "@/components/ui";
import { Gallery } from "@/components/client";
import { Dusk } from "@/components/dusk";
import { UpMap } from "@/components/up-map";
import { clinicSchema, faqSchema, meta, personSchema, siteSchema } from "@/lib/seo";
import { getSettings } from "@/lib/settings";
import { getPosts } from "@/lib/posts";
import { getGallery, mediaUrl } from "@/lib/media";
import { FOCUS_AREAS } from "@/content/places/parse";

export const revalidate = 3600;
export const metadata = meta({
  title: "Licensed Psychologist in Meerut | Surbhi Manocha",
  absolute: true,
  description: "Surbhi Manocha is a psychologist in Meerut offering individual, couple, family, child and teen counselling, plus IQ, career, autism and ADHD assessment. Clinic and online.",
  path: "/",
  languages: { "en-IN": "/", "hi-IN": "/hi" },
});

const FAQS = [
  { q: "Who is a good psychologist in Meerut for counselling?", a: "Look for relevant training, clear fees, confidentiality and someone you feel at ease with. Surbhi Manocha holds a Master's in Applied Psychology (Clinical) from the University of Delhi, trained in child guidance at NIPCCD, and works with children, adults, couples and families from her clinic on Western Kutchery Road." },
  { q: "Do you offer online counselling?", a: "Yes, by video or phone, for people anywhere in Uttar Pradesh. IQ and developmental assessments take place in person in Meerut." },
  { q: "What are the counselling fees?", a: "Fees depend on whether you need a counselling session or an assessment. Please call or send a WhatsApp message for the current fee. You will know the cost before you book." },
  { q: "Is counselling confidential?", a: "Yes. What you share stays private, except where there is a serious risk to someone's safety or a legal requirement. This is explained in the first session." },
  { q: "Which service should I choose?", a: "You do not need to know. Choose \"I don't know yet\" when you book or ask for a call back, and we will work it out together." },
];
const AGES = [
  ["Children", ["Anger, tantrums and fears", "Settling at school", "Changes in the family", "Confidence and friendships"]],
  ["Teenagers", ["Exam and career pressure", "Low mood and anxiety", "Body image and self-doubt", "Phone and substance use"]],
  ["Adults", ["Anxiety, depression and OCD", "Work stress and burnout", "Marriage and parenting", "Grief and big changes"]],
  ["Older adults", ["Life after retirement", "Loneliness", "Loss of a partner or friends", "Illness, sleep and mood"]],
] as const;
const FALLBACK = ["clinic", "family", "personality", "individual", "neuro", "health"];

export default async function Home() {
  const [s, posts, gallery] = await Promise.all([getSettings(), getPosts("blog"), getGallery()]);
  const wins = s.achievements.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((x) => x[0]);
  const list = (hidden = false) => (
    <ul aria-hidden={hidden || undefined}>{wins.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
  );
  return (
    <>
      <JsonLd data={[siteSchema(), clinicSchema(s), personSchema(s), faqSchema(FAQS)]} />
      <section className="hero" data-zone="hero">
        <Dusk />
        <div className="hero-grid">
          <div className="hero-text">
            <h1><small>Surbhi Manocha</small>Licensed Psychologist in Meerut</h1>
            <p className="lede">Counselling, therapy and psychological assessment for children, teenagers, adults, couples and families.</p>
            <Actions s={s} light />
          </div>
          <div className="hero-pic">
            <Image src={s.heroImage || "/images/clinic.webp"} alt={s.heroImage ? "Surbhi Manocha, psychologist in Meerut" : ""} fill priority sizes="(max-width: 860px) 100vw, 45vw" />
          </div>
        </div>
        <div className="marquee" role="region" aria-label="Qualifications and recognition" style={{ "--dur": `${wins.length * 9}s` } as React.CSSProperties}>
          <div className="marquee-track">{list()}{list(true)}</div>
        </div>
      </section>

      <section className="section" data-zone="service tiles">
        <div className="wrap">
          <div className="head"><h2>What can we help with?</h2><Link href="/services" className="link">All services</Link></div>
          <Tiles s={s} extra={<Link href="/book?service=not-sure" className="tile plain rise"><span>Not sure? Start here</span></Link>} />
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 0 }} data-zone="gallery">
        <div className="wrap head"><h2>{gallery.length ? "Moments from our practice" : "A calm place to talk"}</h2></div>
        <Gallery label="Photo gallery. Scroll sideways to see more.">
          {gallery.length
            ? gallery.map((g) => <li key={g.id}><Image src={mediaUrl(g.id)} alt={g.alt} width={g.width} height={g.height} sizes="(max-width: 700px) 84vw, 640px" /></li>)
            : FALLBACK.map((f) => <li key={f}><Image src={`/images/${f}.webp`} alt="" width={720} height={480} sizes="(max-width: 700px) 84vw, 720px" /></li>)}
        </Gallery>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head"><h2>Support at every age</h2></div>
          <div className="life">{AGES.map(([t, l]) => <div key={t} className="rise"><i aria-hidden="true" /><h3>{t}</h3><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head"><h2>How it works</h2></div>
          <ol className="path">
            <li>Book a time, or leave your number and we will call.</li>
            <li>Meet at the Meerut clinic, or online from home.</li>
            <li>Leave with a clear idea of what comes next.</li>
          </ol>
        </div>
      </section>

      <section className="night" data-zone="areas">
        <div className="wrap">
          <div>
            <h2>In Meerut, and across Uttar Pradesh</h2>
            <p>The clinic is on Western Kutchery Road. Online sessions reach all 75 districts.</p>
            <ul className="chips">
              {FOCUS_AREAS.map((d) => <li key={d.slug}><Link href={`/uttar-pradesh/${d.slug}`}>{d.name}</Link></li>)}
            </ul>
            <p><Link href="/uttar-pradesh" className="link">Find your district</Link></p>
          </div>
          <UpMap />
        </div>
      </section>

      <section className="section" data-zone="blog">
        <div className="wrap">
          <div className="head"><h2>Worth reading</h2><Link href="/blog" className="link">All articles</Link></div>
          <PostCards posts={posts.slice(0, 3)} />
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 0 }}><div className="wrap"><Faq items={FAQS} /></div></section>
      <Banner full title="Come as you are. We will take it from there." text="The clinic is in Begambagh, Meerut. Call, send a WhatsApp message, or leave your number and we will call you." />
    </>
  );
}
