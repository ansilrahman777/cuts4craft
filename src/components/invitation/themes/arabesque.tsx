"use client";

import "@fontsource/marcellus/400.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import { EightStar, PointedArch, StarPattern } from "../ornaments";
import { Names, Rise, cityOf, coverDate, type CoverProps, type ThemeSpec } from "./shared";

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-14 pt-24 pb-16 text-center text-inv-ink">
      <StarPattern />
      <div className="pointer-events-none absolute inset-x-5 top-6 bottom-6">
        <PointedArch className="size-full text-inv-accent" />
      </div>
      {c.blessingArabic && (
        <Rise i={0} as="p" className="font-arabic text-3xl leading-relaxed text-inv-accent">
          <span dir="rtl" lang="ar">
            {c.blessingArabic}
          </span>
        </Rise>
      )}
      <Rise i={1}>
        <EightStar className="mx-auto mt-5 size-7 text-inv-accent" />
      </Rise>
      <Rise i={1} as="p" className="mt-5 font-inv-display text-xs tracking-[0.35em] text-inv-muted uppercase">
        {c.occasion}
      </Rise>
      <Names
        tpl={tpl}
        nameClass="mt-1 font-inv-display fs-48 leading-tight text-inv-ink"
        ampClass="font-inv-body text-4xl text-inv-accent italic"
      />
      <Rise i={3} className="mt-8 w-full max-w-60 border-y border-inv-accent/50 py-3 font-inv-display text-inv-ink">
        <p className="text-xs tracking-[0.3em] text-inv-muted uppercase">{d.weekday}</p>
        <p className="mt-1 text-2xl text-inv-accent">
          {d.day} {d.month} {d.year}
        </p>
      </Rise>
      <Rise i={4} as="p" className="mt-4 font-inv-body text-lg text-inv-muted italic">
        {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-inv-accent">
      <span className="h-px w-16 bg-inv-accent/50" />
      <EightStar className="size-6" />
      <span className="h-px w-16 bg-inv-accent/50" />
    </div>
  );
}

export const arabesque: ThemeSpec = {
  id: "arabesque",
  name: "Arabesque",
  fonts: { display: '"Marcellus", serif', script: '"Pinyon Script", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "doors",
  Cover,
  Divider,
  title: "font-inv-display text-2xl uppercase tracking-[0.25em] text-inv-accent",
  card: "rounded-t-full border border-inv-accent/50 bg-inv-surface/60 px-7 pt-20 pb-8",
  formCard: "rounded-3xl border border-inv-accent/50 bg-inv-surface/60 p-7",
  Backdrop: () => <StarPattern opacity={0.06} />,
};
