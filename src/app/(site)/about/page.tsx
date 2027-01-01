import { Sentence } from "@/components/sentence";
import { SERVICES } from "@/content/services";
import { People } from "@/components/people";
import Image from "next/image";
import Link from "next/link";
import { Actions, Banner, Crumbs, JsonLd } from "@/components/ui";
import { abs } from "@/lib/site";
import { clinicSchema, ids, meta, personSchema } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;
export const metadata = meta({
  title: "About Surbhi Manocha, Psychologist in Meerut",
  absolute: true,
  description: "Surbhi Manocha is a Meerut psychologist with a Master's in Applied Psychology (Clinical) from Delhi University and training in child guidance and counselling from NIPCCD.",
  path: "/about",
});

export default async function About() {
  const s = await getSettings();
  const wins = s.achievements.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((x) => x[0]);
  return (
    <>
      <JsonLd data={[{ "@type": "ProfilePage", url: abs("/about"), mainEntity: { "@id": ids.personId } }, personSchema(s), clinicSchema(s)]} />
      <div className="wrap page-top">
        <Crumbs items={[["About", "/about"]]} />
        <div className="split">
          <div>
            <h1>About Surbhi Manocha</h1>
            <p className="lede">From an honours degree in mathematics to a career spent listening. Surbhi is a psychologist in Meerut who works with children, teenagers, adults, couples and families.</p>
            <Actions s={s} />
          </div>
          <div className="pic"><Image src={s.aboutImage} alt="Surbhi Manocha at her desk in the Meerut clinic" width={960} height={960} priority sizes="(max-width: 860px) 100vw, 480px" /></div>
        </div>
      </div>
      <People />
      <section className="section tint">
        <div className="wrap two">
          <h2>Her work</h2>
          <div className="prose-lines">
            <p>Surbhi holds a Master&apos;s in Applied Psychology (Clinical) from the University of Delhi. She then specialised in child guidance and counselling at the National Institute of Public Cooperation and Child Development, under the Ministry of Women and Child Development.</p>
            <p>She has spent more than six years in practice. In 2020, Delhi Police recognised her with a certificate of appreciation for counselling officers through COVID-19. She also runs workshops for schools and trains psychology students through <Link href="/internship" className="link">clinical internships</Link>.</p>
            <p>Her approach is warm and practical. Sessions draw on talking therapy, and on play, art and activity for children. When medicine or another specialist is needed, she says so and refers.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap two">
          <h2>Training and recognition</h2>
          <dl className="facts">
            {wins.map(([t, d]) => <div key={t} style={{ gridTemplateColumns: "1fr" }}><dt style={{ color: "var(--ink)", fontWeight: 600 }}>{t}</dt><dd className="soft">{d}</dd></div>)}
            {s.registration && <div style={{ gridTemplateColumns: "1fr" }}><dt style={{ color: "var(--ink)", fontWeight: 600 }}>Registration</dt><dd className="soft">{s.registration}</dd></div>}
          </dl>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap two">
          <h2>What you can count on</h2>
          <dl className="helps">
            <div><dt>Privacy</dt><dd>Sessions are by appointment and confidential, with clear limits explained at the start.</dd></div>
            <div><dt>Plain language</dt><dd>Hindi or English, without jargon.</dd></div>
            <div><dt>No pressure</dt><dd>No packages to sign. You decide session by session.</dd></div>
            <div><dt>Honest limits</dt><dd>If someone else can help you better, you will be told. See our <Link href="/services" className="link">services</Link>.</dd></div>
          </dl>
        </div>
      </section>
      <section className="section" data-zone="sentence">
        <div className="wrap"><Sentence services={Object.fromEntries(SERVICES.map((x) => [x.slug, x.name]))} /></div>
      </section>
      <Banner />
    </>
  );
}
