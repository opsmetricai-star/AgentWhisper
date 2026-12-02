import { notFound } from "next/navigation";
import { ArticleView } from "@/components/site/ArticleView";
import { news as list } from "@/content/library";
export const dynamicParams = false;
export const generateStaticParams = () => list.map((a) => ({ slug: a.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = list.find((x) => x.slug === slug);
  if (!a) notFound();
  return <ArticleView a={a} back="/news" backLabel="All news"></ArticleView>;
}
