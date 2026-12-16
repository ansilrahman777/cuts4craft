import type { Metadata } from "next";
import { PageHero } from "@/components/site/Blocks";
import { ContactForm } from "@/components/site/ContactForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact & Pricing — WhatsApp India & UAE",
  description: `Get pricing for a digital or printed invitation from Cuts 4 Craft. WhatsApp India ${site.whatsapp[0].display} or UAE ${site.whatsapp[1].display}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Let's make your invitation"
        intro="Pricing depends on your design and number of events, so we quote every invitation personally. Message us on WhatsApp, or fill in the form and it'll open WhatsApp for you."
      />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 pb-28 sm:px-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          {site.whatsapp.map((w) => (
            <a
              key={w.number}
              href={whatsappLink(pricingMessage(), w.label)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-4xl bg-paper-deep p-7 transition-colors hover:bg-blush"
            >
              <div>
                <p className="text-sm text-wine-soft">WhatsApp {w.label}</p>
                <p className="mt-1 font-display text-3xl">{w.display}</p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-rosewood text-paper transition-transform duration-500 ease-paper group-hover:rotate-12">
                <WhatsAppIcon className="size-6" />
              </span>
            </a>
          ))}
          {site.email && (
            <a href={`mailto:${site.email}`} className="block rounded-4xl border border-wine/10 p-7 hover:border-rosewood">
              <p className="text-sm text-wine-soft">Email</p>
              <p className="mt-1 font-display text-2xl">{site.email}</p>
            </a>
          )}
          <p className="px-2 pt-2 text-sm leading-relaxed text-wine-soft">
            Helpful to send: names, event dates and times, venues, the design you liked, and your preferred language.
          </p>
        </div>
        <div className="rounded-[2.5rem] border border-wine/10 bg-white/50 p-6 sm:p-10 lg:col-span-7">
          <h2 className="font-display text-3xl">Send an enquiry</h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
