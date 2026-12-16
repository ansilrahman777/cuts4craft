"use client";

import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import { Crescent, Sparkle, seeded } from "../ornaments";
import { Names, Rise, cityOf, coverDate, useCoverMotion, type CoverProps, type ThemeSpec } from "./shared";

const rand = seeded(7);
const STARS = Array.from({ length: 46 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: rand() > 0.85 ? 3 : rand() > 0.5 ? 2 : 1,
  delay: rand() * 3,
}));

export function StarField({ animated = true }: { animated?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {STARS.map((s, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-inv-ink ${animated ? "animate-twinkle" : "opacity-60"}`}
          style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const { still } = useCoverMotion();
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-linear-to-b from-inv-bg via-inv-bg to-inv-accent-2 px-10 py-20 text-center text-inv-ink">
      <StarField animated={!still} />
      <Sparkle className="absolute top-24 left-10 size-4 text-inv-accent" />
      <Sparkle className="absolute right-12 bottom-32 size-3 text-inv-accent" />
      <Sparkle className="absolute top-1/2 right-8 size-2 text-inv-accent" />
      <Rise i={0}>
        <Crescent className={`mx-auto size-28 ${still ? "" : "animate-float-slow"}`} />
      </Rise>
      <Rise i={1} as="p" className="mt-4 font-inv-body text-lg text-inv-muted italic">
        {c.blessing}
      </Rise>
      <Names
        tpl={tpl}
        nameClass="font-inv-script fs-60 leading-tight text-inv-ink"
        ampClass="font-inv-body text-2xl text-inv-accent italic"
      />
      <Rise i={3} as="p" className="mt-4 max-w-64 font-inv-body text-base tracking-wide text-inv-muted">
        {c.occasion}
      </Rise>
      <Rise i={4} className="mt-8 font-inv-body">
        <p className="text-3xl tracking-[0.25em] text-inv-accent">
          {d.day}.{d.monthNum}.{d.year.slice(2)}
        </p>
        <p className="mt-2 text-sm tracking-[0.3em] text-inv-muted uppercase">
          {d.weekday}, {d.time}
        </p>
      </Rise>
      <Rise i={5} as="p" className="mt-3 font-inv-body text-lg text-inv-ink/80 italic">
        {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-4 text-inv-accent">
      <Sparkle className="size-2" />
      <Sparkle className="size-4" />
      <Sparkle className="size-2" />
    </div>
  );
}

export const celestial: ThemeSpec = {
  id: "celestial",
  name: "Celestial",
  fonts: { display: '"Cormorant Garamond", serif', script: '"Pinyon Script", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "seal",
  Cover,
  Divider,
  title: "font-inv-script text-5xl text-inv-accent",
  card: "rounded-2xl border border-inv-ink/10 bg-inv-surface/70 p-7 backdrop-blur-sm",
  Backdrop: () => <StarField />,
};
