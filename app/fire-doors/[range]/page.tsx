import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RangePage from "@/components/RangePage";
import { ranges } from "@/lib/site";

export function generateStaticParams() {
  return ranges.map((r) => ({ range: r.slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ range: string }> }): Promise<Metadata> {
  const { range } = await params;
  const r = ranges.find((x) => x.slug === range);
  if (!r) return {};
  return { title: { absolute: `${r.metaTitle} | certiFLAME` }, description: r.metaDescription };
}

export default async function Page({ params }: { params: Promise<{ range: string }> }) {
  const { range } = await params;
  const r = ranges.find((x) => x.slug === range);
  if (!r) notFound();
  return <RangePage range={r} />;
}
