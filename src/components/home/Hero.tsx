"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { featuredTemplates, templates } from "@/lib/templates";
import { getCategory } from "@/lib/categories";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { PhoneFrame, TemplatePreview } from "../ui/TemplatePreview";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const WORDS = ["Invitations,", "cut", "to", "fit", "your", "celebration."];
const CUT_PATH = "M70 610 C18 440 30 190 140 104 C250 18 430 22 512 108 C594 194 600 430 548 586";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const list = featuredTemplates;
  const current = list[idx];
  const left = list[(idx + 3) % list.length];
  const right = list[(idx + 5) % list.length];

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % list.length), 4200);
    return () => clearInterval(id);
  }, [list.length]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-word]", { yPercent: 115, duration: 1.3, stagger: 0.07 })
          .from("[data-fade]", { opacity: 0, y: 18, duration: 1, stagger: 0.08 }, "-=0.95")
          .from("[data-arch]", { yPercent: 35, opacity: 0, duration: 1.5, stagger: 0.12 }, 0.05)
          .from("[data-phone]", { y: 90, opacity: 0, duration: 1.5 }, 0.3)
          .from("[data-side='l']", { x: 110, rotate: 0, opacity: 0, duration: 1.4 }, 0.75)
          .from("[data-side='r']", { x: -110, rotate: 0, opacity: 0, duration: 1.4 }, 0.75)
          .fromTo("[data-cut-reveal]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.8, ease: "power2.inOut" }, 1)
          .set("[data-scissors]", { opacity: 1 }, 1)
          .to(
            "[data-scissors]",
            {
              motionPath: { path: "#hero-cut", align: "#hero-cut", alignOrigin: [0.5, 0.5], autoRotate: true },
              duration: 2.8,
              ease: "power2.inOut",
            },
            1,
          )
          .to("[data-scissors]", { opacity: 0, duration: 0.5 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-cut-reveal]", { strokeDashoffset: 0 });
        gsap.set("[data-scissors]", { opacity: 0 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h1 className="font-display text-6xl leading-[0.98] font-medium tracking-tight sm:text-7xl xl:text-8xl">
            {WORDS.map((w) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <span data-word className="inline-block">
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <p data-fade className="mt-8 max-w-lg text-lg leading-relaxed text-wine-soft">
            Cuts 4 Craft designs invitation websites your guests open with a tap — with countdown, every venue on the map and RSVP to your
            WhatsApp. For weddings, Nikah, birthdays, housewarmings and every ceremony in between.
          </p>
          <div data-fade className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/templates"
              className="inline-flex items-center rounded-full bg-wine px-7 py-4 text-sm font-medium text-paper transition-colors hover:bg-rosewood"
            >
              Browse {templates.length} designs
            </Link>
            <a
              href={whatsappLink(pricingMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-7 py-4 text-sm font-medium transition-colors hover:border-rosewood hover:text-rosewood"
            >
              <WhatsAppIcon className="size-4" />
              Get pricing on WhatsApp
            </a>
          </div>
          <p data-fade className="mt-10 max-w-md text-sm text-wine-soft">
            Every design on this site is a live demo. Open one on your phone to see exactly what your guests will see.
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-15/16 w-full max-w-xl">
            {/* Paper-cut arches */}
            <div data-arch className="absolute bottom-0 left-1/2 h-[88%] w-[92%] -translate-x-1/2 rounded-t-full bg-blush" />
            <div data-arch className="absolute bottom-0 left-1/2 h-[80%] w-[80%] -translate-x-1/2 rounded-t-full bg-rosewood">
              <span className="absolute inset-3 rounded-t-full border border-dashed border-paper/35" />
            </div>
            <div data-arch className="absolute bottom-0 left-1/2 h-[60%] w-[58%] -translate-x-1/2 rounded-t-full bg-paper-deep" />

            {/* Cut line with travelling scissors */}
            <svg viewBox="0 0 600 640" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
              <defs>
                <mask id="hero-cut-mask" maskUnits="userSpaceOnUse">
                  <path data-cut-reveal d={CUT_PATH} pathLength={1} strokeDasharray="1" strokeDashoffset="1" stroke="white" strokeWidth="6" fill="none" />
                </mask>
              </defs>
              <path id="hero-cut" d={CUT_PATH} fill="none" stroke="#955961" strokeWidth="1.5" strokeDasharray="7 7" mask="url(#hero-cut-mask)" />
              <g data-scissors opacity="0">
                <g transform="translate(-14 -14) scale(1.15)" fill="#fbf6f4" stroke="#955961" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="6" cy="6" r="3.4" />
                  <circle cx="6" cy="18" r="3.4" />
                  <path d="M8.6 8.4 L21 19.5" />
                  <path d="M8.6 15.6 L21 4.5" />
                </g>
              </g>
            </svg>

            {/* Side cards */}
            <div data-side="l" className="absolute bottom-[6%] left-[2%] w-[28%] -rotate-9 rounded-2xl bg-paper p-1.5 shadow-xl shadow-wine/15">
              <TemplatePreview tpl={left} className="rounded-xl" />
            </div>
            <div data-side="r" className="absolute right-[2%] bottom-[10%] w-[28%] rotate-8 rounded-2xl bg-paper p-1.5 shadow-xl shadow-wine/15">
              <TemplatePreview tpl={right} className="rounded-xl" />
            </div>

            {/* Phone */}
            <div data-phone className="absolute bottom-[3%] left-1/2 w-[41%] -translate-x-1/2">
              <PhoneFrame>
                <div className="relative aspect-1/2">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={current.slug}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <TemplatePreview tpl={current} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </PhoneFrame>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-wine-soft" aria-live="polite">
            Showing <span className="font-display text-base text-wine italic">{current.name}</span>, {getCategory(current.category)?.name}.{" "}
            <Link href={`/demo/${current.slug}`} className="text-rosewood underline decoration-dashed underline-offset-4 hover:text-rosewood-dark">
              Open this demo
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
