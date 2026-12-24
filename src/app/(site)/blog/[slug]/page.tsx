import { notFound } from "next/navigation";
import { PostPage } from "@/components/post-page";
import { coverOf } from "@/components/ui";
import { getPost, getPosts } from "@/lib/posts";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const revalidate = 3600;
export const generateStaticParams = async () => (await getPosts("blog")).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: P) {
  const p = await getPost("blog", (await params).slug);
  if (!p) return {};
  return meta({ title: p.seo_title || p.title, absolute: true, description: p.description, path: `/blog/${p.slug}`, type: "article", image: coverOf(p.cover), published: p.published_at ?? undefined, modified: p.updated_at });
}
export default async function Page({ params }: P) {
  const p = await getPost("blog", (await params).slug);
  if (!p) notFound();
  return <PostPage p={p} />;
}
