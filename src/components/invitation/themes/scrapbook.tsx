"use client";

import "@fontsource-variable/caveat";
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import clsx from "clsx";
import type { PhotoId } from "@/lib/photos";
import { Photo } from "@/components/ui/Photo";
import { Rise, cityOf, coverDate, useCoverSizes, type CoverProps, type ThemeSpec } from "./shared";

export const linen = {
  backgroundImage:
    "repeating-linear-gradient(0deg, rgb(0 0 0 / 0.025) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgb(0 0 0 / 0.02) 0 1px, transparent 1px 4px)",
};

function Polaroid({ id, className, caption, sizes }: { id?: PhotoId; className?: string; caption?: string; sizes: string }) {
  if (!id) return null;
  return (
    <figure className={clsx("absolute bg-white p-[3%] pb-[14%] shadow-xl shadow-black/15", className)}>
      <span className="absolute -top-3 left-1/2 h-6 w-[45%] -translate-x-1/2 -rotate-3 bg-inv-accent-2/55" aria-hidden />
      <Photo id={id} className="aspect-square w-full" sizes={sizes} width={700} />
      {caption && <figcaption className="absolute inset-x-0 bottom-[2%] text-center font-inv-display text-xl text-inv-ink">{caption}</figcaption>}
    </figure>
  );
}

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const sizes = useCoverSizes("(min-width: 1024px) 25vw, 55vw");
  const p = tpl.photos;
  return (
    <div className="@container relative flex size-full flex-col overflow-hidden bg-inv-bg text-inv-ink" style={linen}>
      <div className="relative h-[56%] w-full">
        <Polaroid id={p?.hero} sizes={sizes} caption="us" className="top-[16%] left-[7%] w-[54%] -rotate-6" />
        <Polaroid id={p?.portrait ?? p?.gallery?.[0]} sizes={sizes} className="top-[26%] right-[6%] w-[42%] rotate-6" />
        <div className="absolute top-[7%] right-[8%] grid size-[22cqw] max-h-24 max-w-24 rotate-12 place-items-center rounded-full border-2 border-dashed border-inv-accent text-center font-inv-body text-[min(0.7rem,2.6cqw)] leading-tight font-bold tracking-widest text-inv-accent uppercase">
          {c.blessing}
        </div>
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center px-8 pb-10 text-center">
        <Rise i={1} as="h1" className="font-inv-display fs-56 leading-none font-semibold">
          {c.names ? (
            <>
              {c.names[0]} <span className="text-inv-accent">&amp;</span> {c.names[1]}
            </>
          ) : (
            c.headline
          )}
        </Rise>
        <Rise i={2} as="p" className="mt-3 font-inv-body text-sm text-inv-muted">
          {c.occasion}
        </Rise>
        <Rise i={3} className="mt-5 border-y border-dashed border-inv-ink/30 px-4 py-2 font-inv-body text-base font-bold tracking-wider">
          {d.day}.{d.monthNum}.{d.year}
          <span className="mx-2 text-inv-accent">/</span>
          {cityOf(events[0].address).split(",")[0]}
        </Rise>
      </div>
    </div>
  );
}

function Divider() {
  return <span className="mx-auto block h-5 w-24 -rotate-2 bg-inv-accent-2/50" aria-hidden />;
}

export const scrapbook: ThemeSpec = {
  id: "scrapbook",
  name: "Scrapbook",
  fonts: { display: '"Caveat Variable", cursive', script: '"Caveat Variable", cursive', body: '"Courier Prime", monospace' },
  bodySize: "text-base",
  gate: "envelope",
  Cover,
  Divider,
  title: "font-inv-display text-5xl font-semibold text-inv-accent",
  card: "relative bg-inv-surface p-7 shadow-lg shadow-black/10 odd:-rotate-1 even:rotate-1 before:absolute before:-top-3 before:left-1/2 before:h-6 before:w-24 before:-translate-x-1/2 before:-rotate-2 before:bg-inv-accent-2/50 before:content-['']",
  formCard: "bg-inv-surface p-7 shadow-lg shadow-black/10",
  photoFrame: "bg-white p-2 pb-6 shadow-lg shadow-black/10 odd:-rotate-2 even:rotate-2",
  Backdrop: () => <div className="absolute inset-0" style={linen} />,
};
