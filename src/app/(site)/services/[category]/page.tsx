import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHero, TemplateCard } from "@/components/site/Blocks";
import { SectionHead } from "@/components/home/HomeSections";
import { categories, getCategory } from "@/lib/categories";
import { templatesByCategory } from "@/lib/templates";
import { JsonLd, categoryServiceLd, pageMeta } from "@/lib/seo";
import { features } from "@/lib/products";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return pageMeta({ title: cat.seoTitle, description: cat.seoDescription, path: `/services/${cat.slug}`, keywords: cat.keywords });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const list = templatesByCategory(cat.slug);
  const others = categories.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <JsonLd data={categoryServiceLd(cat, list)} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: `${cat.name} invitations`, path: `/services/${cat.slug}` },
        ]}
        title={`${cat.name} invitations`}
        intro={cat.intro}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {cat.includes.map((i) => (
            <span key={i} className="rounded-full border border-wine/15 px-4 py-1.5 text-sm text-wine-soft">
              {i}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <SectionHead
          title={`${list.length} ${cat.name.toLowerCase()} ${list.length === 1 ? "design" : "designs"} to start from`}
          text="Open any design as a live demo. Colours, fonts, wording and language can all be changed for you."
        />
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {list.map((t) => (
            <TemplateCard key={t.slug} tpl={t} />
          ))}
          <a
            href={whatsappLink(`Hi Cuts 4 Craft! I'd like a custom ${cat.name.toLowerCase()} invitation.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-1/2 flex-col items-center justify-center rounded-[1.9rem] border border-dashed border-wine/30 p-6 text-center transition-colors hover:border-rosewood"
          >
            <span className="font-display text-2xl">A design of your own</span>
            <span className="mt-3 text-sm text-wine-soft">Share your theme, colours or a reference and we&rsquo;ll create it.</span>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-rosewood px-5 py-2.5 text-sm text-paper">
              <WhatsAppIcon className="size-4" /> Ask on WhatsApp
            </span>
          </a>
        </div>
      </section>

      <section className="bg-paper-deep">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl leading-tight">About our {cat.name.toLowerCase()} invitations</h2>
            {cat.body.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 max-w-xl text-lg leading-relaxed text-wine-soft">
                {p}
              </p>
            ))}
            <a
              href={whatsappLink(pricingMessage(`${cat.name} invitation`))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3.5 text-sm font-medium text-paper hover:bg-rosewood"
            >
              <WhatsAppIcon className="size-4" /> Get pricing for a {cat.name.toLowerCase()} invitation
            </a>
          </div>
          <div>
            <h3 className="font-display text-2xl">Included with every design</h3>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f.name} className="py-3">
                  <div aria-hidden className="mb-3 h-px cut-line text-rosewood/40" />
                  <p className="font-medium">{f.name}</p>
                  <p className="mt-1 text-sm text-wine-soft">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
        <h2 className="font-display text-3xl">Other occasions</h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="inline-block rounded-full border border-wine/15 px-5 py-2.5 text-sm hover:border-rosewood hover:text-rosewood">
                {o.name} invitations
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
