import { People } from "@/components/people";
import { Banner, Crumbs, PostCards } from "@/components/ui";
import { getPosts } from "@/lib/posts";
import { meta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = meta({ title: "Mental Health Blog for Meerut & Uttar Pradesh", description: "Short, honest articles on counselling, children, exams, marriage and more, written for families in Meerut and Uttar Pradesh.", path: "/blog" });

export default async function Page() {
  const posts = await getPosts("blog");
  return (
    <>
      <div className="wrap page-top">
        <Crumbs items={[["Blog", "/blog"]]} />
        <h1>Plain answers about mental health</h1>
        <p className="lede">Short, honest articles on counselling, children, exams, marriage and more, written for families in Meerut and Uttar Pradesh.</p>
      </div>
      <People />
      <section className="wrap" style={{ paddingBottom: 112 }}>
        {posts.length ? <PostCards posts={posts} /> : <p>Nothing here yet. Please check back soon.</p>}
      </section>
      <Banner />
    </>
  );
}
