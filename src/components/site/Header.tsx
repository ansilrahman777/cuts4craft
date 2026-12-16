"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { nav, site } from "@/lib/site";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-500 ease-paper",
          scrolled ? "border-wine/10 bg-paper/85 py-3 backdrop-blur-md" : "border-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={clsx(
                      "relative rounded-full px-4 py-2 text-[0.95rem] transition-colors",
                      isActive(item.href) ? "text-rosewood" : "text-wine hover:text-rosewood",
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-0.5 h-px cut-line text-rosewood" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={whatsappLink(pricingMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-rosewood px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-rosewood-dark sm:inline-flex"
            >
              <WhatsAppIcon className="size-4" />
              Get pricing
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-60 grid size-11 place-items-center rounded-full border border-wine/15 bg-paper/70 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-55 flex flex-col bg-rosewood px-6 pt-28 pb-10 text-paper lg:hidden"
          >
            <nav aria-label="Mobile" className="flex-1">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  >
                    <Link href={item.href} className="block py-1.5 font-display text-4xl">
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="space-y-2 border-t border-paper/20 pt-6">
              {site.whatsapp.map((w) => (
                <a
                  key={w.number}
                  href={whatsappLink(pricingMessage(), w.label)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-lg"
                >
                  <WhatsAppIcon className="size-5" /> {w.label} {w.display}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
