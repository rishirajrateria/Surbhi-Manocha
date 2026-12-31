import { ConcernPage } from "@/components/concern-page";
import { concernBySlug, CONCERNS, HINDI_CONCERNS } from "@/content/concerns";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => CONCERNS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: P) {
  const c = concernBySlug((await params).slug)!;
  const path = `/concerns/${c.slug}`;
  return meta({ title: c.title, description: c.description, path, languages: HINDI_CONCERNS.some((x) => x.slug === c.slug) ? { "en-IN": path, "hi-IN": `/hi/${c.slug}` } : undefined });
}
export default async function Page({ params }: P) {
  return <ConcernPage c={concernBySlug((await params).slug)!} />;
}
