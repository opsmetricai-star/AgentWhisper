import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productPages } from "@/content/products";
import { solutionPages } from "@/content/solutions";
import { PageView } from "@/components/site/Blocks";

const all = [...productPages, ...solutionPages];
export const dynamicParams = false;
export const generateStaticParams = () => all.map((p) => ({ slug: p.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = all.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.intro } : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  return <PageView p={p} />;
}
