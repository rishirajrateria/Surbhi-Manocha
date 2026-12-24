"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import type { Post } from "@/lib/posts";
import { previewPost, savePost, type Result } from "../../../actions";

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);

export function Editor({ post, covers, site }: { post: Post | null; covers: [string, string][]; site: string }) {
  const [v, setV] = useState({
    type: post?.type ?? "blog", title: post?.title ?? "", slug: post?.slug ?? "", seo_title: post?.seo_title ?? "", description: post?.description ?? "",
    body: post?.body ?? "", cover: post?.cover ?? "", cover_alt: post?.cover_alt ?? "", tags: post?.tags ?? "",
  });
  const [dirty, setDirty] = useState(false);
  const [html, setHtml] = useState<string | null>(null);
  const [res, setRes] = useState<Result>({});
  const [busy, start] = useTransition();
  const area = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();
  const live = Boolean(post?.published_at);
  const set = (k: keyof typeof v, x: string) => { setV((o) => ({ ...o, [k]: x })); setDirty(true); };
  const bind = (k: keyof typeof v) => ({ id: k, value: v[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value) });

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", h);
    return () => removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = (intent: string) => start(async () => {
    const f = new FormData();
    Object.entries(v).forEach(([k, x]) => f.set(k, x));
    f.set("id", String(post?.id ?? 0));
    f.set("intent", intent);
    f.set("was", post?.published ? "1" : "0");
    const r = await savePost(f).catch(() => ({ error: "That did not save. Check your connection and try again." }) as Result);
    setRes(r);
    if (r.ok) {
      setDirty(false);
      if (r.go) router.replace(r.go);
      else router.refresh();
    }
  });
  const wrap = (before: string, after = "", sample = "") => {
    const t = area.current!;
    const [a, b] = [t.selectionStart, t.selectionEnd];
    const mid = v.body.slice(a, b) || sample;
    set("body", v.body.slice(0, a) + before + mid + after + v.body.slice(b));
    requestAnimationFrame(() => { t.focus(); t.setSelectionRange(a + before.length, a + before.length + mid.length); });
  };

  const words = v.body.trim() ? v.body.trim().split(/\s+/).length : 0;
  const seo = v.seo_title || v.title;
  const slug = live ? v.slug : slugify(v.slug || v.title);
  const checks: [boolean, string][] = [
    [seo.length >= 30 && seo.length <= 62, `Search title is 30 to 62 characters (now ${seo.length})`],
    [v.description.length >= 110 && v.description.length <= 165, `Description is 110 to 165 characters (now ${v.description.length})`],
    [/meerut|uttar pradesh|ghaziabad|noida|lucknow|\bup\b/i.test(`${seo} ${v.description}`), "Title or description names Meerut or Uttar Pradesh"],
    [words >= 600, `At least 600 useful words (now ${words})`],
    [(v.body.match(/^##\s/gm) ?? []).length >= 3, "Three or more headings"],
    [/\]\(\/(services|uttar-pradesh|book)/.test(v.body), "Links to a service, city or booking page"],
    [Boolean(v.cover && v.cover_alt), "Has a cover photo with a description"],
  ];
  return (
    <div className="cols side">
      <section className="card stackf editor">
        <div className="f"><label htmlFor="title">Title</label><input {...bind("title")} maxLength={200} /></div>
        <div>
          <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
            <div className="tools" role="toolbar" aria-label="Formatting">
              <button type="button" onClick={() => wrap("\n## ", "\n", "Heading")}>Heading</button>
              <button type="button" onClick={() => wrap("**", "**", "bold text")}><b>Bold</b></button>
              <button type="button" onClick={() => wrap("*", "*", "italic text")}><i>Italic</i></button>
              <button type="button" onClick={() => wrap("[", "](/services)", "link text")}>Link</button>
              <button type="button" onClick={() => wrap("\n- ", "\n", "list item")}>List</button>
              <button type="button" onClick={() => wrap("\n> ", "\n", "quote")}>Quote</button>
              <select aria-label="Insert a photo" value="" style={{ width: "auto", minHeight: 36, padding: "2px 10px" }} onChange={(e) => e.target.value && wrap("\n![", `](${e.target.value})\n`, "describe the photo")}>
                <option value="">Photo</option>{covers.filter(([k]) => k.startsWith("/")).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
              </select>
            </div>
            <div className="tools"><button type="button" aria-pressed={html === null} onClick={() => setHtml(null)}>Write</button><button type="button" aria-pressed={html !== null} onClick={async () => setHtml(await previewPost(v.body))}>Preview</button></div>
          </div>
          <label htmlFor="body" className="sr">Text</label>
          <textarea ref={area} {...bind("body")} hidden={html !== null} />
          {html !== null && <div className="preview article" style={{ maxWidth: "none" }} dangerouslySetInnerHTML={{ __html: html }} />}
        </div>
      </section>
      <div className="stackf" style={{ position: "sticky", top: 78 }}>
        <section className="card stackf">
          <div className="row">
            <button className="btn" disabled={busy} onClick={() => save("publish")}>{busy ? "Saving" : post?.published ? "Update" : "Publish"}</button>
            {post?.published ? <button className="btn ghost" disabled={busy} onClick={() => save("unpublish")}>Unpublish</button> : <button className="btn ghost" disabled={busy} onClick={() => save("draft")}>Save draft</button>}
          </div>
          <p role="status">{res.error ? <span className="msg-err">{res.error}</span> : dirty ? <span className="hint">Unsaved changes</span> : res.ok ? <span className="msg-ok">{res.ok}</span> : <span className="hint">{post?.published ? "Live on the site" : "Not published"}</span>}</p>
        </section>
        <section className="card">
          <h2>Search checklist</h2>
          <ul className="seo">{checks.map(([ok, t]) => <li key={t}><span className={ok ? "y" : "x"}>{ok ? "✓" : "–"}<span className="sr">{ok ? "Done" : "To do"}</span></span>{t}</li>)}</ul>
          <div className="serp" style={{ marginTop: 16 }}><span>{site.replace("https://", "")}/{v.type}/{slug}</span><b>{seo || "Title"}</b><span>{v.description || "The description shows here."}</span></div>
        </section>
        <section className="card stackf">
          <div className="f"><label htmlFor="type">Section</label><select {...bind("type")} disabled={live}><option value="blog">Blog</option><option value="news">News</option></select></div>
          <div className="f"><label htmlFor="slug">Web address</label><input {...bind("slug")} readOnly={live} placeholder={slugify(v.title)} />{live && <small>Fixed once published, so links and rankings are kept.</small>}</div>
          <div className="f"><label htmlFor="seo_title">Search title</label><input {...bind("seo_title")} placeholder={v.title} /></div>
          <div className="f"><label htmlFor="description">Description</label><textarea {...bind("description")} maxLength={320} /></div>
          <div className="f"><label htmlFor="cover">Cover photo</label><select {...bind("cover")}><option value="">None</option>{v.cover && !covers.some(([k]) => k === v.cover) && <option value={v.cover}>{v.cover}</option>}{covers.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></div>
          <div className="f"><label htmlFor="cover_alt">Describe the cover</label><input {...bind("cover_alt")} /></div>
          <div className="f"><label htmlFor="tags">Tags, separated by commas</label><input {...bind("tags")} /></div>
        </section>
      </div>
    </div>
  );
}
