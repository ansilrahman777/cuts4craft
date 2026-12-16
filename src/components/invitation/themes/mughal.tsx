"use client";

import "@fontsource/marcellus/400.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/amiri/400.css";
import { useId } from "react";
import { Photo } from "@/components/ui/Photo";
import { EightStar, JaliPattern } from "../ornaments";
import { Names, Rise, cityOf, coverDate, useCoverSizes, type CoverProps, type ThemeSpec } from "./shared";

const ARCH = "M0,1 L0,0.42 C0,0.27 0.2,0.18 0.5,0 C0.8,0.18 1,0.27 1,0.42 L1,1 Z";
const ARCH_100 = "M0,100 L0,42 C0,27 20,18 50,0 C80,18 100,27 100,42 L100,100 Z";

/** A photo framed in a gilded Mughal (ogee) arch. */
export function ArchPhoto({ id, sizes }: { id: NonNullable<CoverProps["tpl"]["photos"]>["hero"]; sizes: string }) {
  const clip = useId();
  if (!id) return null;
  return (
    <div className="relative size-full">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id={clip} clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>
      <div className="absolute inset-0" style={{ clipPath: `url(#${clip})` }}>
        <Photo id={id} className="size-full" sizes={sizes} width={900} />
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute -inset-2 size-[calc(100%+1rem)] text-inv-accent" aria-hidden>
        <path d={ARCH_100} fill="none" stroke="currentColor" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute -inset-4 size-[calc(100%+2rem)] text-inv-accent/60" aria-hidden>
        <path d={ARCH_100} fill="none" stroke="currentColor" strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const sizes = useCoverSizes("(min-width: 1024px) 30vw, 70vw");
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-8 py-14 text-center text-inv-ink">
      <JaliPattern />
      <div className="pointer-events-none absolute inset-3 border border-inv-accent/40" />
      {c.blessingArabic ? (
        <Rise i={0} as="p" className="relative font-arabic text-2xl text-inv-accent">
          <span dir="rtl" lang="ar">
            {c.blessingArabic}
          </span>
        </Rise>
      ) : (
        <Rise i={0} as="p" className="relative font-inv-body text-lg text-inv-muted italic">
          {c.blessing}
        </Rise>
      )}
      <Rise i={1} className="relative mt-7 aspect-3/4 w-[min(13rem,54cqw)]">
        {tpl.photos?.hero ? (
          <ArchPhoto id={tpl.photos.hero} sizes={sizes} />
        ) : (
          <EightStar className="mx-auto size-16 text-inv-accent" />
        )}
      </Rise>
      <Rise i={2} as="p" className="relative mt-8 font-inv-display text-xs tracking-[0.35em] text-inv-muted uppercase">
        {c.occasion}
      </Rise>
      <Names tpl={tpl} i={3} nameClass="font-inv-display fs-40 leading-tight text-inv-ink" ampClass="font-inv-body fs-32 text-inv-accent italic" />
      <Rise i={4} className="relative mt-5 flex items-center gap-3 font-inv-display text-inv-accent-2">
        <span className="h-px w-8 bg-inv-accent" />
        <span className="text-lg">
          {d.weekday}, {d.day} {d.month} {d.year}
        </span>
        <span className="h-px w-8 bg-inv-accent" />
      </Rise>
      <Rise i={5} as="p" className="relative mt-2 font-inv-body text-lg text-inv-muted italic">
        {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-inv-accent">
      <span className="h-px w-16 bg-inv-accent/50" />
      <EightStar className="size-5" />
      <span className="h-px w-16 bg-inv-accent/50" />
    </div>
  );
}

export const mughal: ThemeSpec = {
  id: "mughal",
  name: "Mughal Arch",
  fonts: { display: '"Marcellus", serif', script: '"Pinyon Script", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "doors",
  Cover,
  Divider,
  title: "font-inv-display text-2xl uppercase tracking-[0.25em] text-inv-accent",
  card: "rounded-t-[10rem] border border-inv-accent/50 bg-inv-surface px-7 pt-16 pb-8",
  formCard: "rounded-3xl border border-inv-accent/50 bg-inv-surface p-7",
  photoFrame: "rounded-t-full ring-1 ring-inv-accent/50",
  Backdrop: () => <JaliPattern opacity={0.06} />,
  inviteCard: true,
};
