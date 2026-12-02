import { notFound } from "next/navigation";
import { ArticleView } from "@/components/site/ArticleView";
import { stories as list } from "@/content/library";
export const dynamicParams = false;
export const generateStaticParams = () => list.map((a) => ({ slug: a.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = list.find((x) => x.slug === slug);
  if (!a) notFound();
  return <ArticleView a={a} back="/customer-stories" backLabel="All scenarios"><dl className="mt-8 grid gap-4 sm:grid-cols-3">{a.targets.map(([k, v]) => <div key={k} className="card p-5"><dt className="eyebrow !text-[10px]">{k}</dt><dd className="mt-2 font-display text-ink">{v}</dd></div>)}</dl></ArticleView>;
}
