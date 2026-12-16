import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/site/Blocks";
import { TemplateGallery } from "@/components/site/TemplateGallery";
import { JsonLd, pageMeta } from "@/lib/seo";
import { templates } from "@/lib/templates";
import { getCategory } from "@/lib/categories";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Invitation Designs — Live Demo Templates",
  description: `Browse ${templates.length} digital invitation designs for weddings, Nikah, engagements, birthdays, baby showers, housewarmings and more. Open any design as a live demo.`,
  path: "/templates",
  keywords: ["invitation templates", "wedding invitation designs", "digital invitation demo", "e-invite templates"],
});

export default function TemplatesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Cuts 4 Craft invitation designs",
          numberOfItems: templates.length,
          itemListElement: templates.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${t.name} — ${getCategory(t.category)?.name} invitation`,
            url: absoluteUrl(`/demo/${t.slug}`),
          })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Designs", path: "/templates" }]}
        title="Designs you can open, not just look at"
        intro="Every design here is a working invitation. Filter by occasion or style, then open a demo on your phone to try the reveal, countdown, maps and RSVP."
      />
      <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <TemplateGallery />
      </section>
      <CtaBand title="Don't see quite the right one?" text="Any design can be recoloured and reworded, or we'll create one just for you. Tell us about your celebration on WhatsApp." />
    </>
  );
}
