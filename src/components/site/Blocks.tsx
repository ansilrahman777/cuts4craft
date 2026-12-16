import Link from "next/link";
import { ChevronRight, Scissors } from "lucide-react";
import clsx from "clsx";
import type { Template } from "@/lib/templates";
import { getCategory } from "@/lib/categories";
import { site } from "@/lib/site";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { TemplatePreview } from "../ui/TemplatePreview";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

/** Dashed cut line with a pair of scissors — the brand's divider. */
export function CutLine({ className }: { className?: string }) {
  return (
    <div className={clsx("flex items-center gap-3 text-rosewood/60", className)} aria-hidden>
      <Scissors className="size-4 -scale-x-100" strokeWidth={1.5} />
      <span className="h-px flex-1 cut-line" />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb" className="text-sm text-wine-soft">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-wine">
                  {it.name}
                </span>
              ) : (
                <Link href={it.path} className="hover:text-rosewood">
                  {it.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function PageHero({
  crumbs,
  title,
  intro,
  children,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] font-medium tracking-tight sm:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-wine-soft">{intro}</p>}
        {children}
        <CutLine className="mt-14" />
      </div>
    </section>
  );
}

export function TemplateCard({ tpl }: { tpl: Template }) {
  const cat = getCategory(tpl.category);
  return (
    <article className="group relative">
      <Link href={`/demo/${tpl.slug}`} className="block" aria-label={`View the ${tpl.name} ${cat?.name} invitation demo`}>
        <div className="relative overflow-hidden rounded-[1.9rem] bg-wine p-1.5 shadow-lg shadow-wine/10 transition-transform duration-500 ease-paper group-hover:-translate-y-1.5">
          <TemplatePreview tpl={tpl} className="rounded-3xl" />
          <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 flex translate-y-2 items-center justify-center rounded-b-3xl bg-linear-to-t from-wine/80 to-transparent pt-16 pb-5 text-sm font-medium text-paper opacity-0 transition duration-500 ease-paper group-hover:translate-y-0 group-hover:opacity-100">
            Open live demo
          </span>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <h3 className="font-display text-xl">
            <Link href={`/demo/${tpl.slug}`} className="hover:text-rosewood">
              {tpl.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-wine-soft">
            <Link href={`/services/${tpl.category}`} className="hover:text-rosewood">
              {cat?.name}
            </Link>
          </p>
        </div>
        <a
          href={whatsappLink(pricingMessage(tpl.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask for pricing on ${tpl.name} via WhatsApp`}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-wine/15 text-wine transition-colors hover:border-rosewood hover:bg-rosewood hover:text-paper"
        >
          <WhatsAppIcon className="size-4" />
        </a>
      </div>
    </article>
  );
}

export function CtaBand({ title = "Tell us the date. We'll take care of the rest.", text }: { title?: string; text?: string }) {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-rosewood px-6 py-16 text-paper sm:px-14 sm:py-20">
        <svg aria-hidden className="absolute -top-24 -right-24 size-96 text-paper/10" viewBox="0 0 200 200" fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="98" strokeDasharray="6 6" />
          <circle cx="100" cy="100" r="70" strokeDasharray="6 6" />
          <circle cx="100" cy="100" r="42" strokeDasharray="6 6" />
        </svg>
        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg text-paper/80">
            {text ?? "Pricing depends on the design and number of events, so we quote each invitation personally. Message us on WhatsApp — we reply quickly."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.whatsapp.map((w, i) => (
              <a
                key={w.number}
                href={whatsappLink(pricingMessage(), w.label)}
                target="_blank"
                rel="noopener noreferrer"
                className={clsx(
                  "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors",
                  i === 0 ? "bg-paper text-wine hover:bg-blush" : "border border-paper/40 hover:bg-paper/10",
                )}
              >
                <WhatsAppIcon className="size-4" />
                {w.label} {w.display}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
