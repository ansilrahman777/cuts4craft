"use client";

import "@fontsource/italiana/400.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import { Grass } from "../ornaments";
import { Rise, cityOf, coverDate, useCoverHeading, type CoverProps, type ThemeSpec } from "./shared";

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const H = useCoverHeading();
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-8 py-14 text-center text-inv-ink">
      <Rise i={0} className="relative aspect-8/13 w-[min(16rem,68cqw)]">
        <div className="absolute inset-0 rounded-t-full bg-inv-accent" />
        <div className="absolute inset-3 rounded-t-full border border-inv-on-accent/40" />
        <div className="absolute top-12 left-1/2 size-14 -translate-x-1/2 rounded-full bg-inv-accent-2/80" />
        <Grass className="absolute inset-x-0 bottom-3 text-inv-on-accent/70" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 pt-16 pb-16 text-inv-on-accent">
          <p className="font-inv-body text-base italic opacity-90">{c.blessing}</p>
          {c.names ? (
            <H className="mt-3 flex flex-col items-center font-inv-display fs-36 leading-tight tracking-[0.12em] uppercase">
              <span>{c.names[0]}</span>
              <span className="font-inv-body text-3xl tracking-normal normal-case italic" aria-label="and">
                &amp;
              </span>
              <span>{c.names[1]}</span>
            </H>
          ) : (
            <H className="mt-3 font-inv-display fs-30 leading-tight tracking-widest uppercase">{c.headline}</H>
          )}
        </div>
      </Rise>
      <Rise i={2} as="p" className="mt-7 font-inv-display fs-28 tracking-[0.2em]">
        {d.day} . {d.monthNum} . {d.year}
      </Rise>
      <Rise i={3} as="p" className="mt-2 font-inv-body text-lg text-inv-muted italic">
        {c.occasion} &middot; {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return <span className="mx-auto block h-6 w-10 rounded-t-full border border-b-0 border-inv-accent" />;
}

export const arch: ThemeSpec = {
  id: "arch",
  name: "Modern Arch",
  fonts: { display: '"Italiana", serif', script: '"Pinyon Script", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "envelope",
  Cover,
  Divider,
  title: "font-inv-display text-3xl uppercase tracking-[0.15em]",
  card: "rounded-t-full bg-inv-surface px-7 pt-20 pb-8",
  formCard: "rounded-3xl bg-inv-surface p-7",
};
