"use client";

import "@fontsource/marcellus/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import { Lamp } from "../ornaments";
import { Names, Rise, cityOf, coverDate, useCoverMotion, type CoverProps, type ThemeSpec } from "./shared";

/** The gold-and-colour border of a kasavu mundu / saree */
export function KasavuBorder({ side }: { side: "left" | "right" }) {
  return (
    <div className={`pointer-events-none absolute inset-y-0 flex gap-1 ${side === "left" ? "left-0" : "right-0 flex-row-reverse"}`}>
      <span className="w-3 bg-linear-to-b from-inv-accent via-[#e9cf8a] to-inv-accent" />
      <span className="w-px bg-inv-accent" />
      <span className="w-1.5 bg-inv-accent-2" />
      <span className="w-px bg-inv-accent" />
    </div>
  );
}

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const { still } = useCoverMotion();
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-12 py-16 text-center text-inv-ink">
      <KasavuBorder side="left" />
      <KasavuBorder side="right" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-linear-to-r from-inv-accent via-[#e9cf8a] to-inv-accent" />
      <Rise i={0}>
        <Lamp className="mx-auto h-28 w-auto" animated={!still} />
      </Rise>
      <Rise i={1} as="p" className="mt-5 font-inv-display text-sm tracking-[0.35em] text-inv-accent-2 uppercase">
        {c.blessing}
      </Rise>
      <Names
        tpl={tpl}
        nameClass="mt-3 font-inv-body fs-48 leading-tight font-medium text-inv-ink italic"
        ampClass="font-inv-display text-xl text-inv-accent"
      />
      <Rise i={3} as="p" className="mt-4 max-w-64 font-inv-body text-lg text-inv-muted">
        {c.occasion}
      </Rise>
      <Rise i={4} className="mt-7 font-inv-display text-inv-ink">
        <p className="text-xs tracking-[0.3em] text-inv-muted uppercase">{d.weekday}</p>
        <p className="mt-2 flex items-center justify-center gap-3 text-2xl">
          <span className="size-1.5 rotate-45 bg-inv-accent" />
          {d.day} {d.month} {d.year}
          <span className="size-1.5 rotate-45 bg-inv-accent" />
        </p>
        <p className="mt-2 font-inv-body text-lg text-inv-muted italic">{d.time}</p>
      </Rise>
      <Rise i={5} as="p" className="mt-3 font-inv-body text-lg text-inv-muted">
        {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="mx-auto flex w-40 flex-col gap-1">
      <span className="h-1 bg-inv-accent" />
      <span className="h-px bg-inv-accent-2" />
    </div>
  );
}

export const kasavu: ThemeSpec = {
  id: "kasavu",
  name: "Kasavu",
  fonts: { display: '"Marcellus", serif', script: '"Cormorant Garamond", serif', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "doors",
  Cover,
  Divider,
  title: "font-inv-display text-2xl uppercase tracking-[0.2em] text-inv-accent-2",
  card: "border-y-4 border-double border-inv-accent bg-inv-surface p-7",
  Backdrop: () => (
    <>
      <KasavuBorder side="left" />
      <KasavuBorder side="right" />
    </>
  ),
};
