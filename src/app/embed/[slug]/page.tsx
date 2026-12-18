import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InvitationShell } from "@/components/invitation/InvitationShell";
import { getTemplate, templates } from "@/lib/templates";

/** Chrome-free invitation used inside the home page's live phone demo. */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export default async function EmbedPage({ params }: Props) {
  const { slug } = await params;
  const tpl = getTemplate(slug);
  if (!tpl) notFound();
  return <InvitationShell tpl={tpl} demo={false} shareUrl={`/demo/${tpl.slug}`} />;
}
