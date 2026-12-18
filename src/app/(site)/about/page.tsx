import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { PhoneFrame, TemplatePreview } from "@/components/ui/TemplatePreview";
import { getTemplate } from "@/lib/templates";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About INVITO — Digital Invitation Studio",
  description:
    "INVITO is a digital invitation studio making invitation websites and matching printed cards for weddings, Nikah, birthdays and family celebrations across India and the UAE.",
  path: "/about",
});

const beliefs = [
  {
    name: "Designed, not templated",
    text: "Every design starts with typography, ornament and colour chosen for the occasion — the way a printed card would be — then we bring it to life with motion, music and photos.",
  },
  {
    name: "Made for your family",
    text: "A Kerala Hindu wedding, a Malabar Nikah and a Dubai housewarming need different words, blessings and scripts. We set each one with care.",
  },
  {
    name: "Easy for every guest",
    text: "Grandparents and cousins abroad open the same link. Large text, one-tap maps and no apps to download.",
  },
];

export default function AboutPage() {
  const a = getTemplate("kasavu-petal")!;
  const b = getTemplate("emerald-arch")!;
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        title="A studio for invitations people actually open"
        intro="INVITO designs invitation websites for the phone, with matching printed pieces for the people who still love paper."
      />
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-2">
        <div className="space-y-6 text-lg leading-relaxed text-plum-soft">
          <p>
            An invitation is the first thing guests hold of your celebration. Today most of them arrive on WhatsApp, so we treat the link with the
            same respect a printed card gets: good typography, considered colour and a little moment of delight when it opens.
          </p>
          <p>
            Every design in our gallery is a starting point. We adapt it to your family&rsquo;s traditions, language and taste — or create
            something new — and we can print matching cards, boards and tags so the theme carries through the day.
          </p>
          <p>
            We work with families across Kerala, the rest of India and the UAE, entirely over WhatsApp.{" "}
            <Link href="/contact" className="text-rose underline decoration-dashed underline-offset-4">
              Say hello
            </Link>
            .
          </p>
        </div>
        <div className="relative mx-auto flex w-full max-w-md justify-center gap-5">
          <div className="w-1/2 -rotate-3">
            <PhoneFrame>
              <TemplatePreview tpl={a} />
            </PhoneFrame>
          </div>
          <div className="mt-16 w-1/2 rotate-3">
            <PhoneFrame>
              <TemplatePreview tpl={b} />
            </PhoneFrame>
          </div>
        </div>
      </section>
      <section className="bg-paper-deep">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <h2 className="font-brand text-4xl sm:text-5xl">What we care about</h2>
          <ul className="mt-14 grid gap-12 md:grid-cols-3">
            {beliefs.map((b) => (
              <li key={b.name}>
                <div aria-hidden className="h-px dash-line text-rose/50" />
                <h3 className="mt-6 font-display text-3xl">{b.name}</h3>
                <p className="mt-3 leading-relaxed text-plum-soft">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
