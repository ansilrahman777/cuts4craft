import Link from "next/link";
import { categories } from "@/lib/categories";
import { featuredTemplates, getTemplate, templatesByCategory } from "@/lib/templates";
import { features, products } from "@/lib/products";
import { TemplateCard } from "../site/Blocks";
import { PhoneFrame, TemplatePreview } from "../ui/TemplatePreview";

export function SectionHead({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
        {text && <p className="mt-5 text-lg leading-relaxed text-wine-soft">{text}</p>}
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
        {categories.map((c) => {
          const count = templatesByCategory(c.slug).length;
          return (
            <li key={c.slug}>
              <Link href={`/services/${c.slug}`} className="group block">
                <div
                  className="relative flex aspect-3/4 flex-col justify-end overflow-hidden rounded-t-full px-5 pb-6 transition-transform duration-500 ease-paper group-hover:-translate-y-1"
                  style={{ background: c.tone.bg, color: c.tone.ink }}
                >
                  <span className="absolute inset-2.5 rounded-t-full border border-dashed border-current opacity-0 transition-opacity duration-500 group-hover:opacity-40" />
                  <span className="font-display text-2xl leading-tight sm:text-3xl">{c.name}</span>
                  <span className="mt-1 text-sm opacity-75">
                    {count} {count === 1 ? "design" : "designs"}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-wine-soft">{c.short}</p>
              </Link>
            </li>
          );
        })}
        <li>
          <Link href="/contact" className="group block">
            <div className="relative flex aspect-3/4 flex-col justify-end rounded-t-full border border-dashed border-wine/30 px-5 pb-6 transition-colors group-hover:border-rosewood">
              <span className="font-display text-2xl leading-tight sm:text-3xl">Something else?</span>
              <span className="mt-1 text-sm text-wine-soft">Retirement, graduation, iftar…</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-wine-soft">If people gather for it, we can make the invitation.</p>
          </Link>
        </li>
      </ul>
    </section>
  );
}

export function FeaturedDesigns() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHead
        title="Open a design the way your guests will"
        text="Every card below is a working invitation. Tap one to open it, scroll through the events and try the RSVP."
        action={
          <Link href="/templates" className="shrink-0 rounded-full border border-wine/20 px-6 py-3 text-sm font-medium hover:border-rosewood hover:text-rosewood">
            See all designs
          </Link>
        }
      />
      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {featuredTemplates.slice(0, 8).map((t) => (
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
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">What&rsquo;s inside every invitation</h2>
            <p className="mt-5 max-w-md text-lg text-wine-soft">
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
              <div aria-hidden className="h-px cut-line text-rosewood/40 sm:col-span-5" />
              <dt className="font-display text-2xl sm:col-span-2">{f.name}</dt>
              <dd className="leading-relaxed text-wine-soft sm:col-span-3">{f.text}</dd>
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
          text="Alongside digital invitations, our craft studio makes the paper and print pieces that carry your theme through the day."
        />
      )}
      <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <li key={p.name}>
            <div aria-hidden className="h-px cut-line text-rosewood/50" />
            <h3 className="mt-6 font-display text-2xl">{p.name}</h3>
            <p className="mt-3 leading-relaxed text-wine-soft">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
