import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { OccasionGrid, Products, SectionHead } from "@/components/home/HomeSections";
import { pageMeta } from "@/lib/seo";
import { MusicLibrary } from "@/components/site/MusicLibrary";

export const metadata: Metadata = pageMeta({
  title: "Services — Digital Invitations for Every Occasion",
  description:
    "Digital invitation websites for weddings, Nikah, engagements, save the dates, haldi & mehendi, birthdays, baby showers, naming ceremonies, housewarmings, anniversaries and corporate events — plus printed cards and signage.",
  path: "/services",
  keywords: ["invitation services", "digital invitation design", "custom invitation", "printed invitation cards"],
});

const tiers = [
  {
    name: "Preset design",
    text: "Pick any design from our gallery. We fill in your names, events, venues and language, and adjust colours to taste.",
  },
  {
    name: "Customised design",
    text: "Start from a preset and change the layout, add photos, music, a story timeline, or a gallery of your pre-wedding shoot.",
  },
  {
    name: "Made from scratch",
    text: "A one-of-a-kind invitation built around your theme, monogram or colour palette — with matching print pieces if you like.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        title="Invitations for every way people gather"
        intro="Choose your occasion to see its designs. Every invitation comes with a tap-to-open reveal, countdown, venue maps, calendar buttons and RSVP."
      />
      <OccasionGrid heading={false} />
      <section className="bg-paper-deep">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <SectionHead title="Three ways to work with us" text="Whichever you choose, pricing is quoted personally on WhatsApp based on your design and number of events." />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {tiers.map((t) => (
              <li key={t.name}>
                <div aria-hidden className="h-px cut-line text-rosewood/50" />
                <h3 className="mt-6 font-display text-3xl">{t.name}</h3>
                <p className="mt-3 leading-relaxed text-wine-soft">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="music" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
        <SectionHead
          title="Background music for your invitation"
          text="Every invitation can play soft music when guests open it. Choose one of our original tracks below, send us the song you'd like, or keep it silent."
        />
        <div className="mt-12">
          <MusicLibrary />
        </div>
      </section>
      <Products />
      <CtaBand />
    </>
  );
}
