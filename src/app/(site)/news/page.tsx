import { People } from "@/components/people";
import { Banner, Crumbs, PostCards } from "@/components/ui";
import { getPosts } from "@/lib/posts";
import { meta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = meta({ title: "News, Workshops & Announcements", description: "Workshops, announcements and changes to clinic hours at Surbhi Manocha's counselling practice in Meerut.", path: "/news" });

export default async function Page() {
  const posts = await getPosts("news");
  return (
    <>
      <div className="wrap page-top">
        <Crumbs items={[["News", "/news"]]} />
        <h1>News from the practice</h1>
        <p className="lede">Workshops, announcements and changes to clinic hours at Surbhi Manocha's counselling practice in Meerut.</p>
      </div>
      <People />
      <section className="wrap" style={{ paddingBottom: 112 }}>
        {posts.length ? <PostCards posts={posts} /> : <p>Nothing here yet. Please check back soon.</p>}
      </section>
      <Banner />
    </>
  );
}
