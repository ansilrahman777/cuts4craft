"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Expand, Hand } from "lucide-react";
import { getTemplate, templates, type Template } from "@/lib/templates";
import { getCategory } from "@/lib/categories";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { GoldDust } from "../invitation/ornaments";
import { TemplatePreview } from "../ui/TemplatePreview";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { InvitoFlower } from "../site/InvitoLogo";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const WORDS = ["Invitations", "your", "guests", "can't", "wait", "to", "open."];
const THREAD_PATH = "M70 610 C18 440 30 190 140 104 C250 18 430 22 512 108 C594 194 600 430 548 586";
const PICKS = ["malabar-film", "premium-petal", "mughal-arch", "maharani-maroon", "kasavu-petal", "sweet-one"]
  .map(getTemplate)
  .filter(Boolean) as Template[];
const CALLOUTS = [
  { text: "Tap-to-open reveal", pos: "top-[10%] left-[2%]" },
  { text: "Live countdown", pos: "top-[30%] right-0" },
  { text: "Venue on Google Maps", pos: "top-[52%] left-0" },
  { text: "RSVP to your WhatsApp", pos: "top-[70%] right-[-2%]" },
  { text: "Your photos & music", pos: "bottom-[6%] left-[4%]" },
];
const OCCASIONS = ["wedding", "nikah", "engagement", "birthday", "housewarming"] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<Template>(PICKS[0]);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState<string | null>(null);
  const [live, setLive] = useState(false);

  // Mouse users can use the phone right away; touch users tap "Try it live"
  // first so a swipe over the phone still scrolls the page.
  useEffect(() => {
    setLive(window.matchMedia("(pointer: fine)").matches);
    const t = setTimeout(() => setMounted(true), 900); // keep the first paint fast
    return () => clearTimeout(t);
  }, []);

  function pick(t: Template) {
    if (t.slug === current.slug) return;
    setLoaded(null);
    setCurrent(t);
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-word]", { yPercent: 115, duration: 1.3, stagger: 0.07 })
          .from("[data-fade]", { opacity: 0, y: 18, duration: 1, stagger: 0.08 }, "-=0.95")
          .from("[data-arch]", { yPercent: 30, opacity: 0, duration: 1.5, stagger: 0.12 }, 0.05)
          .from("[data-phone]", { y: 90, opacity: 0, duration: 1.5 }, 0.3)
          .from("[data-callout]", { opacity: 0, scale: 0.85, y: 10, duration: 0.9, stagger: 0.12 }, 1.1)
          .fromTo("[data-thread-reveal]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.8, ease: "power2.inOut" }, 1)
          .set("[data-traveller]", { opacity: 1 }, 1)
          .to(
            "[data-traveller]",
            {
              motionPath: { path: "#hero-thread", align: "#hero-thread", alignOrigin: [0.5, 0.5] },
              rotation: 540,
              duration: 2.8,
              ease: "power2.inOut",
            },
            1,
          )
          .to("[data-traveller]", { scale: 1.6, duration: 0.5, ease: "back.out(3)" })
          .to("[data-traveller]", { scale: 1, duration: 0.6 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-thread-reveal]", { strokeDashoffset: 0 });
      });
    },
    { scope: root },
  );

  const cat = getCategory(current.category);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-linear-to-b from-[#6f5f66] via-[#8b6f72] to-[#a87d7c] pt-28 pb-24 text-paper sm:pt-36 lg:pt-28 lg:pb-24"
      style={{ ["--inv-accent" as string]: "#ffffff" }}
    >
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* soft clouds */}
        <div className="absolute -top-32 left-[-10%] h-[26rem] w-[60rem] rounded-full bg-[#b9a9ab]/35 blur-3xl" />
        <div className="absolute top-[30%] right-[-15%] h-[30rem] w-[50rem] rounded-full bg-[#c79a98]/35 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-[5%] h-[24rem] w-[70rem] rounded-full bg-[#e8c9c5]/40 blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[10%] h-[18rem] w-[36rem] rounded-full bg-[#f3dcd8]/35 blur-2xl" />
        <GoldDust />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Copy */}
        <div className="lg:col-span-6">
          <h1 className="font-brand text-[clamp(3rem,11vw,6.5rem)] leading-[0.96] font-medium tracking-tight">
            {WORDS.map((w) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <span data-word className="inline-block">
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <p data-fade className="mt-8 max-w-lg text-lg leading-relaxed text-paper/90">
            Invitation websites your guests open with a tap — photos, music, a live countdown, every venue on the map and RSVP straight to
            your WhatsApp. For Nikah, weddings, birthdays and every ceremony in between.
          </p>
          <div data-fade className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/templates"
              className="inline-flex items-center rounded-full bg-paper px-7 py-4 text-sm font-medium text-plum transition-colors hover:bg-mist"
            >
              Browse {templates.length} designs
            </Link>
            <a
              href={whatsappLink(pricingMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-7 py-4 text-sm font-medium transition-colors hover:border-paper/60 hover:bg-paper/5"
            >
              <WhatsAppIcon className="size-4" />
              Get pricing on WhatsApp
            </a>
          </div>
          <ul data-fade className="mt-10 flex flex-wrap gap-2" aria-label="Popular occasions">
            {OCCASIONS.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="inline-block rounded-full bg-white/12 px-4 py-2 text-sm text-paper ring-1 ring-paper/10 transition-colors hover:bg-paper/15 hover:text-paper"
                >
                  {getCategory(slug)?.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Live phone */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-xl">
            <div aria-hidden className="absolute inset-x-0 top-[4%] bottom-[2%]">
              <div data-arch className="absolute bottom-0 left-1/2 h-full w-[94%] -translate-x-1/2 rounded-t-full bg-white/10" />
              <div data-arch className="absolute bottom-0 left-1/2 h-[86%] w-[74%] -translate-x-1/2 rounded-t-full bg-white/12">
                <span className="absolute inset-3 rounded-t-full border border-dashed border-paper/25" />
              </div>
              <div data-arch className="absolute bottom-0 left-1/2 h-[66%] w-[54%] -translate-x-1/2 rounded-t-full bg-rose-deep/25" />
              <svg viewBox="0 0 600 640" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
                <defs>
                  <mask id="hero-thread-mask" maskUnits="userSpaceOnUse">
                    <path data-thread-reveal d={THREAD_PATH} pathLength={1} strokeDasharray="1" strokeDashoffset="1" stroke="white" strokeWidth="6" fill="none" />
                  </mask>
                </defs>
                <path id="hero-thread" d={THREAD_PATH} fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.5" strokeDasharray="7 7" mask="url(#hero-thread-mask)" />
                <g data-traveller opacity="0" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                  <InvitoFlower x={-13} y={-13} width={26} height={26} className="text-white" />
                </g>
              </svg>
            </div>

            {/* Feature callouts (desktop) */}
            {CALLOUTS.map((c) => (
              <span
                key={c.text}
                data-callout
                className={clsx(
                  "absolute z-2 hidden rounded-full bg-paper/95 px-4 py-2 text-sm font-medium text-plum shadow-xl shadow-black/25 xl:block",
                  c.pos,
                )}
              >
                <span className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-rose" />
                {c.text}
              </span>
            ))}

            <div data-phone className="relative z-1 mx-auto w-[min(300px,78vw)] pt-4 lg:w-[min(280px,31svh)]">
              <div className="rounded-[2.6rem] bg-[#141012] p-2.5 shadow-2xl ring-1 shadow-black/50 ring-white/10">
                <div className="relative aspect-1/2 overflow-hidden rounded-[2.1rem] bg-black">
                  <TemplatePreview tpl={current} className="absolute inset-0" />
                  {mounted && (
                    <iframe
                      key={current.slug}
                      src={`/embed/${current.slug}`}
                      title={`Live demo of the ${current.name} invitation`}
                      onLoad={() => setLoaded(current.slug)}
                      className={clsx(
                        "absolute inset-0 size-full border-0 transition-opacity duration-700",
                        loaded === current.slug ? "opacity-100" : "opacity-0",
                        !live && "pointer-events-none",
                      )}
                    />
                  )}
                  {!live && (
                    <button
                      type="button"
                      onClick={() => setLive(true)}
                      className="absolute inset-x-5 bottom-6 z-2 flex items-center justify-center gap-2 rounded-full bg-paper/95 px-4 py-3 text-sm font-medium text-plum shadow-xl"
                    >
                      <Hand className="size-4" aria-hidden />
                      Try it live
                    </button>
                  )}
                  <span className="pointer-events-none absolute top-2.5 left-1/2 z-3 h-5 w-20 -translate-x-1/2 rounded-full bg-[#141012]" />
                </div>
              </div>
            </div>
          </div>

          {/* Design picker */}
          <div data-fade className="mt-8 flex flex-col items-center gap-4 lg:mt-6 lg:gap-3">
            <p className="text-sm text-paper/90" aria-live="polite">
              Now showing <span className="font-display text-base text-paper italic">{current.name}</span>, {cat?.name}
            </p>
            <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Choose a design to try">
              {PICKS.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => pick(t)}
                  aria-pressed={t.slug === current.slug}
                  aria-label={`Try ${t.name}`}
                  className={clsx(
                    "w-11 overflow-hidden rounded-lg ring-2 transition sm:w-12",
                    t.slug === current.slug ? "ring-white" : "opacity-75 ring-transparent hover:opacity-100",
                  )}
                >
                  <TemplatePreview tpl={t} />
                </button>
              ))}
            </div>
            <Link
              href={`/demo/${current.slug}`}
              className="inline-flex items-center gap-2 text-sm text-paper/80 underline decoration-dashed underline-offset-4 hover:text-paper"
            >
              <Expand className="size-4" aria-hidden /> Open full screen
            </Link>
          </div>
        </div>
      </div>

      {/* Scalloped paper edge into the next section */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3"
        style={{ background: "radial-gradient(circle at 10px 12px, var(--color-paper) 9.5px, transparent 10px) 0 0 / 20px 12px repeat-x" }}
      />
    </section>
  );
}
