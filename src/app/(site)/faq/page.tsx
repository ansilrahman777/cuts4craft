import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { FaqList } from "@/components/site/FaqList";
import { faqs } from "@/lib/faqs";
import { JsonLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "FAQ — Digital Invitations, RSVP, Pricing & Delivery",
  description:
    "Answers about Cuts 4 Craft digital invitations: how guests open them, languages, RSVP, music, multiple events, printed cards, timelines and pricing.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd([...faqs])} />
      <PageHero
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        title="Questions, answered"
        intro="Everything families usually ask before ordering. Can't find yours? Ask us on WhatsApp."
      />
      <section className="mx-auto max-w-4xl px-5 pb-10 sm:px-8">
        <FaqList items={[...faqs]} />
      </section>
      <CtaBand title="Still have a question?" text="Message us on WhatsApp and we'll answer it personally — usually the same day." />
    </>
  );
}
