"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "@/lib/products";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-track]",
          { scaleX: 0, scaleY: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top 75%", end: "bottom 55%", scrub: 0.6 },
          },
        );
        gsap.from("[data-step]", {
          opacity: 0,
          y: 30,
          stagger: 0.15,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-steps]", start: "top 75%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <div className="max-w-2xl">
        <h2 className="font-display text-4xl leading-tight sm:text-5xl">From WhatsApp chat to shared link</h2>
        <p className="mt-5 text-lg text-wine-soft">No forms or logins. The whole process happens in one chat with us.</p>
      </div>
      <ol data-steps className="relative mt-16 grid gap-12 lg:grid-cols-4 lg:gap-8">
        {/* connecting cut line */}
        <span
          data-track
          aria-hidden
          className="absolute top-6 left-6 hidden h-px w-[calc(100%-3rem)] origin-left cut-line text-rosewood lg:block"
        />
        <span data-track aria-hidden className="absolute top-6 bottom-6 left-6 w-px origin-top border-l border-dashed border-rosewood lg:hidden" />
        {steps.map((s, i) => (
          <li data-step key={s.name} className="relative pl-20 lg:pl-0">
            <span className="absolute top-0 left-0 grid size-12 place-items-center rounded-full bg-rosewood font-display text-xl text-paper ring-8 ring-paper lg:relative">
              {i + 1}
            </span>
            <h3 className="font-display text-2xl lg:mt-8">{s.name}</h3>
            <p className="mt-3 max-w-xs leading-relaxed text-wine-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
