"use client";

import "@fontsource/great-vibes/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/amiri/400.css";
import { FloralCluster, Sparkle } from "../ornaments";
import { Names, Rise, cityOf, coverDate, type CoverProps, type ThemeSpec } from "./shared";

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-10 py-20 text-center text-inv-ink">
      <FloralCluster className="pointer-events-none absolute -top-4 -left-6 w-60" />
      <FloralCluster className="pointer-events-none absolute -right-6 -bottom-4 w-60 rotate-180" />
      <FloralCluster className="pointer-events-none absolute -top-10 -right-16 w-36 -scale-x-100 opacity-60" />
      {c.blessingArabic && (
        <Rise i={0} as="p" className="font-arabic text-xl text-inv-accent">
          <span dir="rtl" lang="ar">
            {c.blessingArabic}
          </span>
        </Rise>
      )}
      <Rise i={0} as="p" className="mt-2 font-inv-body text-lg text-inv-muted italic">
        {c.blessing}
      </Rise>
      <Names
        tpl={tpl}
        nameClass="font-inv-script fs-60 leading-tight text-inv-ink"
        ampClass="font-inv-script text-4xl text-inv-accent"
      />
      <Rise i={3} as="p" className="mt-4 max-w-60 font-inv-body text-base text-inv-muted">
        {c.occasion}
      </Rise>
      <Rise i={4} className="mt-8 grid grid-cols-3 items-center border-y border-inv-accent/40 py-3 font-inv-body text-inv-ink">
        <span className="text-sm tracking-widest uppercase">{d.weekday}</span>
        <span className="border-x border-inv-accent/40 px-5 text-4xl font-semibold text-inv-accent">{d.day}</span>
        <span className="text-sm tracking-widest uppercase">{d.month}</span>
      </Rise>
      <Rise i={5} as="p" className="mt-3 font-inv-body text-lg">
        {d.year} &middot; {d.time}
      </Rise>
      <Rise i={6} as="p" className="mt-1 font-inv-body text-base text-inv-muted italic">
        {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-inv-accent">
      <span className="h-px w-12 bg-inv-accent/50" />
      <Sparkle className="size-3" />
      <Sparkle className="size-4 text-inv-accent-2" />
      <Sparkle className="size-3" />
      <span className="h-px w-12 bg-inv-accent/50" />
    </div>
  );
}

export const floral: ThemeSpec = {
  id: "floral",
  name: "Floral Bloom",
  fonts: { display: '"Cormorant Garamond", serif', script: '"Great Vibes", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "envelope",
  Cover,
  Divider,
  title: "font-inv-script text-5xl text-inv-accent",
  card: "rounded-3xl bg-inv-surface p-7 shadow-xl shadow-inv-accent/10",
};
