"use client";

import "@fontsource-variable/cinzel";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/amiri/400.css";
import { CornerFlourish, DamaskPattern, Flourish } from "../ornaments";
import { Names, Rise, cityOf, coverDate, type CoverProps, type ThemeSpec } from "./shared";

function Frame() {
  return (
    <>
      <div className="pointer-events-none absolute inset-4 border border-inv-accent/60" />
      <div className="pointer-events-none absolute inset-6 border border-inv-accent/25" />
      <CornerFlourish className="absolute top-2 left-2 size-14 text-inv-accent" />
      <CornerFlourish className="absolute top-2 right-2 size-14 rotate-90 text-inv-accent" />
      <CornerFlourish className="absolute right-2 bottom-2 size-14 rotate-180 text-inv-accent" />
      <CornerFlourish className="absolute bottom-2 left-2 size-14 -rotate-90 text-inv-accent" />
    </>
  );
}

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-10 py-20 text-center text-inv-ink">
      <DamaskPattern />
      <Frame />
      {c.blessingArabic ? (
        <Rise i={0} className="font-arabic text-2xl text-inv-accent" as="p">
          <span dir="rtl" lang="ar">
            {c.blessingArabic}
          </span>
        </Rise>
      ) : (
        <Rise i={0} as="p" className="font-inv-body text-lg text-inv-muted italic">
          {c.blessing}
        </Rise>
      )}
      <Rise i={1}>
        <Flourish className="mx-auto mt-5 w-44 text-inv-accent" />
      </Rise>
      <Rise i={1} as="p" className="mt-7 font-inv-display text-xs tracking-[0.35em] text-inv-muted uppercase">
        {c.occasion}
      </Rise>
      <Names
        tpl={tpl}
        nameClass="mt-2 font-inv-script fs-60 leading-tight text-inv-accent"
        ampClass="font-inv-display text-lg text-inv-ink"
      />
      <Rise i={3} className="mt-9 flex items-center gap-4 font-inv-display text-inv-ink uppercase">
        <span className="text-xs tracking-[0.25em]">{d.weekdayShort}</span>
        <span className="h-10 w-px bg-inv-accent/60" />
        <span className="text-4xl text-inv-accent">{d.day}</span>
        <span className="h-10 w-px bg-inv-accent/60" />
        <span className="text-xs tracking-[0.25em]">
          {d.monthShort} {d.year}
        </span>
      </Rise>
      <Rise i={4} as="p" className="mt-5 font-inv-body text-lg text-inv-muted">
        {cityOf(events[0].address)}
      </Rise>
      <Rise i={5}>
        <Flourish className="mx-auto mt-7 w-32 rotate-180 text-inv-accent" />
      </Rise>
    </div>
  );
}

function Divider() {
  return <Flourish className="mx-auto w-36 text-inv-accent" />;
}

export const royal: ThemeSpec = {
  id: "royal",
  name: "Royal Envelope",
  fonts: { display: '"Cinzel Variable", serif', script: '"Pinyon Script", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "envelope",
  Cover,
  Divider,
  title: "font-inv-display text-xl uppercase tracking-[0.3em] text-inv-accent",
  card: "border border-inv-accent/40 bg-inv-surface/70 p-7",
  Backdrop: () => <DamaskPattern opacity={0.05} />,
};
