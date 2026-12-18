import Link from "next/link";
import { categories } from "@/lib/categories";
import { featuredTemplates, getTemplate, templatesByCategory, type ThemeId } from "@/lib/templates";
import { OccasionTile } from "./OccasionTile";
import { StarPattern } from "../invitation/ornaments";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { features, products } from "@/lib/products";
import { TemplateCard } from "../site/Blocks";
import { PhoneFrame, TemplatePreview } from "../ui/TemplatePreview";

export function SectionHead({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className="font-brand text-4xl leading-tight sm:text-5xl">{title}</h2>
        {text && <p className="mt-5 text-lg leading-relaxed text-plum-soft">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function OccasionGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      {heading && (
        <SectionHead
          title="An invitation for every occasion"
          text="Preset designs for eleven kinds of celebration. Each one can be recoloured, reworded and translated for your family."
        />
      )}
      <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <li key={c.slug}>
            <OccasionTile c={c} count={templatesByCategory(c.slug).length} />
          </li>
        ))}
        <li>
          <Link href="/contact" className="group block">
            <div className="@container relative flex aspect-3/4 flex-col justify-end rounded-t-full border border-dashed border-plum/30 bg-paper-deep/60 px-[9cqw] pb-[8cqw] transition-colors group-hover:border-rose">
              <span className="font-display text-[min(1.875rem,12.5cqw)] leading-tight">Something else?</span>
              <span className="mt-1 text-sm text-plum-soft">Retirement, graduation, iftar…</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-plum-soft">If people gather for it, we can make the invitation.</p>
          </Link>
        </li>
      </ul>
    </section>
  );
}

const PHOTO_THEMES: ThemeId[] = ["cinematic", "mughal", "noor", "scrapbook"];

export function FeaturedDesigns() {
  const list = [
    ...featuredTemplates.filter((t) => PHOTO_THEMES.includes(t.theme)),
    ...featuredTemplates.filter((t) => !PHOTO_THEMES.includes(t.theme)),
  ].slice(0, 8);
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHead
        title="Built around your photos"
        text="Our newest designs put your pictures first: full-screen covers, story chapters and galleries. Every card is a working invitation, so open one and try it."
        action={
          <Link href="/templates" className="shrink-0 rounded-full border border-plum/20 px-6 py-3 text-sm font-medium hover:border-rose hover:text-rose">
            See all designs
          </Link>
        }
      />
      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {list.map((t) => (
          <TemplateCard key={t.slug} tpl={t} />
        ))}
      </div>
    </section>
  );
}

export function Features() {
  const demo = getTemplate("emerald-arch")!;
  return (
    <section className="bg-paper-deep">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-brand text-4xl leading-tight sm:text-5xl">What&rsquo;s inside every invitation</h2>
            <p className="mt-5 max-w-md text-lg text-plum-soft">
              Your invitation is a small website made only for your event. It works on any phone, needs no app, and opens from one link.
            </p>
            <Link href={`/demo/${demo.slug}`} className="mt-10 block w-56 sm:w-64" aria-label={`Open the ${demo.name} demo`}>
              <PhoneFrame>
                <TemplatePreview tpl={demo} />
              </PhoneFrame>
            </Link>
          </div>
        </div>
        <dl className="lg:col-span-7">
          {features.map((f) => (
            <div key={f.name} className="grid gap-2 py-7 sm:grid-cols-5 sm:gap-8">
              <div aria-hidden className="h-px dash-line text-rose/40 sm:col-span-5" />
              <dt className="font-display text-2xl sm:col-span-2">{f.name}</dt>
              <dd className="leading-relaxed text-plum-soft sm:col-span-3">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Products({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-10" : "mx-auto max-w-7xl px-5 py-28 sm:px-8"}>
      {!compact && (
        <SectionHead
          title="Beyond the screen"
          text="Alongside digital invitations, we design the printed pieces that carry your theme through the day."
        />
      )}
      <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <li key={p.name}>
            <div aria-hidden className="h-px dash-line text-rose/50" />
            <h3 className="mt-6 font-display text-2xl">{p.name}</h3>
            <p className="mt-3 leading-relaxed text-plum-soft">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NikahCollection() {
  const nikah = templatesByCategory("nikah");
  const picks = ["malabar-film", "premium-petal", "mughal-arch", "emerald-arch"]
    .map((slug) => nikah.find((t) => t.slug === slug))
    .filter((t) => t !== undefined);
  return (
    <section className="relative overflow-hidden bg-[#0c3a32] text-paper" style={{ ["--inv-accent" as string]: "#d9b56a" }}>
      <StarPattern opacity={0.1} />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <p dir="rtl" lang="ar" className="font-arabic text-4xl leading-loose text-[#d9b56a]">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <h2 className="mt-6 font-brand text-4xl leading-tight sm:text-5xl">The Nikah collection</h2>
          <p className="mt-5 text-lg leading-relaxed text-paper/75">
            Bismillah openings, Arabic set in proper Naskh, a verse of your choice, and the mylanchi, Nikah and walima as separate events. Add
            Mehfil, our oud-and-daf track, or keep it silent.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services/nikah"
              className="inline-flex rounded-full bg-[#d9b56a] px-6 py-3.5 text-sm font-medium text-[#0c3a32] transition-colors hover:bg-[#e8c987]"
            >
              See all {nikah.length} Nikah designs
            </Link>
            <a
              href={whatsappLink("Hi INVITO! I'd like pricing for a Nikah invitation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-medium hover:bg-paper/5"
            >
              <WhatsAppIcon className="size-4" /> Ask on WhatsApp
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 lg:col-span-8">
          {picks.map((t) => (
            <TemplateCard key={t.slug} tpl={t} dark />
          ))}
        </div>
      </div>
    </section>
  );
}
