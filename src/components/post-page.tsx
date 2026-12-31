import { People } from "@/components/people";
import Image from "next/image";
import Link from "next/link";
import { Banner, Crumbs, coverOf, JsonLd, PostCards } from "./ui";
import { getPosts, readingMinutes, render, type Post } from "@/lib/posts";
import { abs, NAME } from "@/lib/site";
import { ids } from "@/lib/seo";
import { fmt } from "@/lib/time";

const day = (d: string) => fmt(d, { day: "numeric", month: "long", year: "numeric" });

export async function PostPage({ p }: { p: Post }) {
  const { html } = render(p.body);
  const more = (await getPosts("blog")).filter((x) => x.slug !== p.slug);
  const tags = p.tags.split(",").map((t) => t.trim()).filter(Boolean);
  const related = [...more].sort((a, b) => tags.filter((t) => b.tags.includes(t)).length - tags.filter((t) => a.tags.includes(t)).length).slice(0, 3);
  const path = `/${p.type}/${p.slug}`;
  const label = p.type === "blog" ? "Blog" : "News";
  return (
    <>
      <JsonLd data={[{
        "@type": p.type === "blog" ? "BlogPosting" : "NewsArticle", "@id": abs(`${path}#article`), headline: p.title, description: p.description, image: abs(coverOf(p.cover)),
        datePublished: p.published_at, dateModified: p.updated_at, inLanguage: "en-IN", keywords: p.tags, mainEntityOfPage: abs(path),
        author: { "@type": "Person", "@id": ids.personId, name: NAME, url: abs("/about") }, publisher: { "@id": ids.clinicId, "@type": "Organization", name: NAME, url: abs("/") },
      }]} />
      <article className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <div style={{ maxWidth: "56rem", marginInline: "auto" }}>
          <Crumbs items={[[label, `/${p.type}`], [p.title, path]]} />
          <h1 style={{ fontSize: "clamp(2.1rem, 4.6vw, 3.7rem)" }}>{p.title}</h1>
          <p className="soft" style={{ margin: "20px 0 32px" }}>
            <Link href="/about" className="link">{NAME}</Link>, {p.published_at && <time dateTime={p.published_at}>{day(p.published_at)}</time>}
            {p.published_at && day(p.updated_at) !== day(p.published_at) && <>, updated {day(p.updated_at)}</>}. {readingMinutes(p.body)} minute read.
          </p>
          <Image src={coverOf(p.cover)} alt={p.cover_alt} width={1120} height={630} priority sizes="(max-width: 900px) 100vw, 896px" style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "var(--r)", marginBottom: 48 }} />
        </div>
        <div className="article" dangerouslySetInnerHTML={{ __html: html }} />
        <p className="article small soft" style={{ marginTop: 48, paddingTop: 20, borderTop: "1px solid var(--line)", fontSize: "1.02rem" }}>
          This article gives general information. It is not a diagnosis and does not replace a consultation. In an emergency call 112, or Tele MANAS on 14416.
        </p>
      </article>
      <People />
      {related.length > 0 && <section className="section tint"><div className="wrap"><div className="head"><h2>Read next</h2></div><PostCards posts={related} /></div></section>}
      <Banner />
    </>
  );
}
