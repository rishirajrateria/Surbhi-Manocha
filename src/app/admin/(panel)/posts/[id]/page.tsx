import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { mediaUrl } from "@/lib/media";
import { rowToPost } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { deletePost } from "../../../actions";
import { ActionForm } from "../../../ui";
import { Editor } from "./editor";

export const metadata = { title: "Edit post" };
export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (id !== "new" && !/^\d{1,9}$/.test(id)) notFound();
  const sql = await db();
  const [rows, media] = await Promise.all([id === "new" ? [] : sql`select * from posts where id = ${id}`, sql`select id, alt from media order by created_at desc limit 200`]);
  if (id !== "new" && !rows[0]) notFound();
  const p = rows[0] ? rowToPost(rows[0]) : null;
  const covers: [string, string][] = [...media.map((m) => [mediaUrl(m.id), m.alt || `Uploaded photo ${m.id.slice(0, 4)}`] as [string, string]), ...SERVICES.map((s) => [s.image, `Stock: ${s.tile}`] as [string, string]), ["clinic", "Stock: clinic room"]];
  return (
    <>
      <div className="adm-top"><div><p className="hint"><Link className="link" href="/admin/posts">All posts</Link></p><h1>{p ? "Edit post" : "Write a post"}</h1></div>{p?.published && <a className="btn ghost" target="_blank" href={`/${p.type}/${p.slug}`}>View on the site</a>}</div>
      <Editor key={p?.id ?? "new"} post={p} covers={covers} site={SITE_URL} />
      {p && <section className="card"><h2>Delete this post</h2><p className="hint" style={{ marginBottom: 12 }}>To hide it for a while, unpublish it instead.</p><ActionForm action={deletePost} submit="Delete post" kind="danger" ask={`Delete "${p.title}" for good?`}><input type="hidden" name="id" value={p.id} /></ActionForm></section>}
    </>
  );
}
