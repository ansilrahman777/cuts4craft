import Link from "next/link";
import { categories } from "@/lib/categories";
import { nav, site } from "@/lib/site";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { BrotobrosMark } from "./InvitoLogo";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-paper">
      <div aria-hidden className="h-px dash-line text-mist/40" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-20 pb-10 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo light />
          <p className="mt-8 max-w-md font-display text-3xl leading-tight text-balance">
            Invitations designed, coded and delivered as one beautiful link.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.whatsapp.map((w) => (
              <a
                key={w.number}
                href={whatsappLink(pricingMessage(), w.label)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 text-sm transition-colors hover:border-mist hover:text-mist"
              >
                <WhatsAppIcon className="size-4" />
                {w.label} {w.display}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h2 className="font-brand text-lg text-mist">Occasions</h2>
            <ul className="mt-4 space-y-0.5 text-sm text-paper/75">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/services/${c.slug}`} className="inline-block py-1.5 hover:text-paper">
                    {c.name} invitations
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-brand text-lg text-mist">Studio</h2>
            <ul className="mt-4 space-y-0.5 text-sm text-paper/75">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-1.5 hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-brand text-lg text-mist">Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/75">
              Every invitation is quoted on its details — design, number of events and add-ons. Message us on WhatsApp for a quick quote.
            </p>
            {site.instagram && (
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-mist hover:underline">
                Instagram
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-paper/10 px-5 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. Digital invitations for India &amp; the UAE.
        </p>
        <a
          href={site.poweredBy.url}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-2.5 self-start rounded-full py-1 pr-3 pl-1 ring-1 ring-paper/10 transition-colors hover:bg-paper/5 hover:ring-paper/25 sm:self-auto"
        >
          <BrotobrosMark className="size-7 rounded-lg ring-1 ring-paper/15 transition-transform duration-500 ease-paper group-hover:-rotate-6" />
          <span>
            Powered by <span className="font-medium text-paper/85 group-hover:text-paper">{site.poweredBy.name}</span>
          </span>
        </a>
      </div>
    </footer>
  );
}
