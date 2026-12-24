import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmt } from "@/lib/time";

export const metadata = { title: "Posts" };
export default async function Posts() {
  await requireAdmin();
  const sql = await db();
  const rows = await sql`select p.id, p.slug, p.type, p.title, p.published, p.published_at, p.updated_at, coalesce(e.n, 0)::int views
    from posts p left join (select path, count(*) n from events where type = 'pageview' and created_at > now() - interval '30 days' group by path) e on e.path = '/' || p.type || '/' || p.slug
    order by p.published, p.published_at desc nulls first, p.id desc`;
  return (
    <>
      <div className="adm-top"><h1>Blog and news</h1><Link className="btn" href="/admin/posts/new">Write a post</Link></div>
      <section className="card"><div className="scroll"><table>
        <thead><tr><th>Title</th><th>Section</th><th>Status</th><th className="n">Views, 30 days</th><th>Updated</th><th /></tr></thead>
        <tbody>{rows.map((p) => <tr key={p.id}><td><Link className="link" href={`/admin/posts/${p.id}`}><strong>{p.title}</strong></Link></td><td>{p.type === "blog" ? "Blog" : "News"}</td><td>{p.published ? "Published" : "Draft"}</td><td className="n">{p.views}</td><td style={{ whiteSpace: "nowrap" }}>{fmt(p.updated_at, { day: "numeric", month: "short", year: "numeric" })}</td><td>{p.published && <a className="link" href={`/${p.type}/${p.slug}`} target="_blank">View</a>}</td></tr>)}</tbody>
      </table></div>{!rows.length && <p className="hint">No posts yet.</p>}</section>
    </>
  );
}
