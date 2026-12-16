"use client";

import "@fontsource-variable/fredoka";
import "@fontsource-variable/jost";
import { Balloon, seeded } from "../ornaments";
import { Rise, cityOf, coverDate, useCoverMotion, type CoverProps, type ThemeSpec } from "./shared";

const rand = seeded(42);
const PIECES = Array.from({ length: 34 }, (_, i) => ({
  top: rand() * 100,
  left: rand() * 100,
  rot: rand() * 360,
  kind: i % 3,
  tone: i % 4,
}));
const tones = ["var(--inv-accent)", "var(--inv-accent-2)", "var(--inv-muted)", "var(--inv-accent)"];

export function ConfettiField({ opacity = 0.8 }: { opacity?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0" style={{ opacity }} aria-hidden>
      {PIECES.map((p, i) => (
        <span
          key={i}
          className={`absolute ${p.kind === 0 ? "h-3 w-1.5 rounded-sm" : p.kind === 1 ? "size-2 rounded-full" : "h-1.5 w-4 rounded-full"}`}
          style={{ top: `${p.top}%`, left: `${p.left}%`, transform: `rotate(${p.rot}deg)`, background: tones[p.tone] }}
        />
      ))}
    </div>
  );
}

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const { still } = useCoverMotion();
  const badge = c.badge ?? c.monogram;
  const float = still ? "" : "animate-float-slow";
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-8 py-20 text-center text-inv-ink">
      <ConfettiField />
      <Balloon color="var(--inv-accent)" className={`absolute top-6 -left-2 w-20 ${float}`} />
      <Balloon color="var(--inv-accent-2)" className={`absolute top-16 left-12 w-14 ${float}`} style={{ animationDelay: "1.2s" }} />
      <Balloon color="var(--inv-accent-2)" className={`absolute top-4 -right-1 w-16 ${float}`} style={{ animationDelay: "0.6s" }} />
      <Rise i={0} as="p" className="font-inv-body text-base text-inv-muted">
        {c.blessing}
      </Rise>
      <Rise i={1} className="relative mt-5">
        <span className="absolute -inset-3 rounded-full border-2 border-dashed border-inv-accent/50" />
        <span
          className={`relative grid size-[min(10rem,42cqw)] place-items-center rounded-full bg-inv-accent px-4 font-inv-display leading-none font-semibold text-inv-on-accent shadow-xl shadow-inv-accent/30 ${
            badge.length <= 2 ? "fs-96" : "fs-30"
          }`}
        >
          {badge}
        </span>
      </Rise>
      <Rise i={2} as="h1" className="mt-9 font-inv-display fs-36 leading-tight font-semibold">
        {c.headline}
      </Rise>
      <Rise i={3} as="p" className="mt-2 font-inv-body text-sm text-inv-muted">
        {c.occasion}
      </Rise>
      <Rise i={4} className="mt-6 inline-flex items-center gap-2 rounded-full bg-inv-surface px-5 py-2.5 font-inv-display text-base font-medium shadow-lg shadow-inv-accent/10">
        <span className="size-2 rounded-full bg-inv-accent-2" />
        {d.weekdayShort}, {d.day} {d.monthShort} &middot; {d.time}
      </Rise>
      <Rise i={5} as="p" className="mt-3 font-inv-body text-sm text-inv-muted">
        {cityOf(events[0].address)}
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-2">
      <span className="size-2.5 rounded-full bg-inv-accent" />
      <span className="size-2.5 rounded-full bg-inv-accent-2" />
      <span className="size-2.5 rounded-full bg-inv-accent" />
    </div>
  );
}

export const confetti: ThemeSpec = {
  id: "confetti",
  name: "Confetti Party",
  fonts: { display: '"Fredoka Variable", sans-serif', script: '"Fredoka Variable", sans-serif', body: '"Jost Variable", sans-serif' },
  bodySize: "text-base",
  gate: "gift",
  Cover,
  Divider,
  title: "font-inv-display text-3xl font-semibold text-inv-accent",
  card: "rounded-4xl bg-inv-surface p-7 shadow-xl shadow-inv-accent/10",
  Backdrop: () => <ConfettiField opacity={0.35} />,
};
