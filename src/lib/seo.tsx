import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";
import type { Category } from "./categories";
import type { Template } from "./templates";

type Ld = Record<string, unknown>;

export function JsonLd({ data }: { data: Ld | Ld[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd = (): Ld => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  alternateName: ["Invito", "INVITO Digital Invitations", "Invito invitations"],
  description: site.description,
  url: site.url,
  logo: absoluteUrl("/logo.png"),
  image: absoluteUrl("/opengraph-image"),
  telephone: site.whatsapp.map((w) => `+${w.number}`),
  priceRange: "On request",
  areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
  contactPoint: site.whatsapp.map((w) => ({
    "@type": "ContactPoint",
    telephone: `+${w.number}`,
    contactType: "customer service",
    areaServed: w.label === "UAE" ? "AE" : "IN",
    availableLanguage: ["English", "Malayalam", "Hindi", "Arabic"],
  })),
  sameAs: [site.instagram].filter(Boolean),
  knowsAbout: ["Digital wedding invitations", "Event invitation websites", "Printed invitation cards", "Wedding invitation design"],
});

export const websiteLd = (): Ld => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { "@id": `${site.url}/#business` },
  creator: { "@type": "Organization", name: site.poweredBy.name, url: site.poweredBy.url },
  inLanguage: "en",
});

export const breadcrumbLd = (items: { name: string; path: string }[]): Ld => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});

export const categoryServiceLd = (cat: Category, list: Template[]): Ld => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `${cat.name} invitations`,
  serviceType: cat.seoTitle,
  description: cat.seoDescription,
  provider: { "@id": `${site.url}/#business` },
  areaServed: ["IN", "AE"],
  url: absoluteUrl(`/services/${cat.slug}`),
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", description: "Pricing on request via WhatsApp" } },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${cat.name} invitation designs`,
    itemListElement: list.map((t) => ({
      "@type": "Offer",
      itemOffered: { "@type": "CreativeWork", name: `${t.name} — ${cat.name} invitation`, description: t.description, url: absoluteUrl(`/demo/${t.slug}`) },
    })),
  },
});

export const faqLd = (faqs: { q: string; a: string }[]): Ld => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — digital invitations` };

/** Consistent per-page metadata with canonical + OG. */
export function pageMeta({ title, description, path, keywords }: { title: string; description: string; path: string; keywords?: string[] }): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      type: "website",
      locale: site.locale,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [ogImage.url] },
  };
}
