"use client";

import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/jost";
import { Rise, cityOf, coverDate, type CoverProps, type ThemeSpec } from "./shared";

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const lines = c.names ? [c.names[0], "&", c.names[1]] : c.headline.split(" ");
  return (
    <div className="@container relative flex size-full flex-col justify-between overflow-hidden bg-inv-bg px-8 pt-16 pb-12 text-left text-inv-ink">
      <Rise i={0} className="flex items-baseline justify-between border-b border-inv-ink/30 pb-3 font-inv-body text-xs tracking-[0.2em] uppercase">
        <span>{c.blessing}</span>
        <span className="font-inv-display text-base tracking-normal normal-case italic">{c.monogram}</span>
      </Rise>

      <div className="relative">
        <Rise i={1} as="h1" className="font-inv-display fs-60 leading-[0.95] font-medium">
          {lines.map((l, idx) =>
            l === "&" ? (
              <span key={idx} className="block pl-10 text-4xl text-inv-accent-2 italic">
                and
              </span>
            ) : (
              <span key={idx} className="block break-words">
                {l}
              </span>
            ),
          )}
        </Rise>
        <Rise i={2} as="p" className="mt-4 max-w-56 font-inv-body text-sm text-inv-muted">
          {c.occasion}
        </Rise>
        <span className="absolute top-1/2 -right-14 origin-center -translate-y-1/2 rotate-90 font-inv-body text-xs tracking-[0.4em] whitespace-nowrap text-inv-muted uppercase">
          {d.weekday} {d.time}
        </span>
      </div>

      <Rise i={3}>
        <p className="font-inv-display fs-96 leading-none font-semibold tracking-tight text-inv-accent">
          {d.day}
          <span className="text-inv-accent-2">.</span>
          {d.monthNum}
        </p>
        <div className="mt-3 flex items-center gap-3 font-inv-body text-xs tracking-[0.2em] text-inv-muted uppercase">
          <span>{d.year}</span>
          <span className="h-px flex-1 bg-inv-ink/30" />
          <span>{cityOf(events[0].address)}</span>
        </div>
      </Rise>
    </div>
  );
}

function Divider() {
  return <span className="mx-auto block h-px w-24 bg-inv-ink/40" />;
}

export const editorial: ThemeSpec = {
  id: "editorial",
  name: "Editorial",
  fonts: { display: '"Playfair Display Variable", serif', script: '"Playfair Display Variable", serif', body: '"Jost Variable", sans-serif' },
  bodySize: "text-base",
  gate: "seal",
  Cover,
  Divider,
  title: "font-inv-display text-4xl italic",
  card: "border-t border-inv-ink/60 pt-6",
};
