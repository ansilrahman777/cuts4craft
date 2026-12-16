import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InvitationShell } from "@/components/invitation/InvitationShell";
import { getTemplate, templates } from "@/lib/templates";
import { getCategory } from "@/lib/categories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tpl = getTemplate(slug);
  if (!tpl) return {};
  const cat = getCategory(tpl.category);
  return {
    title: `${tpl.name} — ${cat?.name} invitation demo`,
    description: `Live demo of the ${tpl.name} ${cat?.name.toLowerCase()} invitation by Cuts 4 Craft. ${tpl.description}`,
    alternates: { canonical: `/demo/${tpl.slug}` },
    // Demos are previews of a design — keep the design pages (categories, gallery) as the indexed versions.
    robots: { index: false, follow: true },
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const tpl = getTemplate(slug);
  if (!tpl) notFound();
  return <InvitationShell tpl={tpl} />;
}
