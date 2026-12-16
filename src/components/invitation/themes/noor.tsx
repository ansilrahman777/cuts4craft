"use client";

import "@fontsource-variable/cinzel";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import { Photo } from "@/components/ui/Photo";
import { EightStar, GoldDust, StarPattern } from "../ornaments";
import { Rise, cityOf, coverDate, useCoverMotion, useCoverSizes, type CoverProps, type ThemeSpec } from "./shared";

const OCTAGON = "polygon(29% 0, 71% 0, 100% 29%, 100% 71%, 71% 100%, 29% 100%, 0 71%, 0 29%)";
export const goldText = "bg-linear-to-b from-[#fbeab4] via-inv-accent to-[#8f6a2c] bg-clip-text text-transparent";

function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const { still } = useCoverMotion();
  const sizes = useCoverSizes("(min-width: 1024px) 25vw, 60vw");
  const portrait = tpl.photos?.portrait ?? tpl.photos?.hero;
  return (
    <div className="@container relative flex size-full flex-col items-center justify-center overflow-hidden bg-inv-bg px-8 py-16 text-center text-inv-ink">
      <StarPattern opacity={0.07} />
      <GoldDust animated={!still} />
      <div className="pointer-events-none absolute inset-0 bg-radial from-inv-accent/15 via-transparent to-transparent" />
      {c.blessingArabic && (
        <Rise i={0} as="p" className={`relative font-arabic text-3xl font-bold ${goldText}`}>
          <span dir="rtl" lang="ar">
            {c.blessingArabic}
          </span>
        </Rise>
      )}
      <Rise i={1} className="relative mt-8 size-[min(13rem,56cqw)]">
        <EightStar className={`absolute -inset-[18%] size-[136%] text-inv-accent/50 ${still ? "" : "animate-[spin_60s_linear_infinite]"}`} />
        <div className="absolute inset-0 bg-inv-accent p-[3px]" style={{ clipPath: OCTAGON }}>
          <div className="size-full bg-inv-bg" style={{ clipPath: OCTAGON }}>
            {portrait ? (
              <Photo id={portrait} className="size-full" sizes={sizes} width={800} />
            ) : (
              <span className={`grid size-full place-items-center font-inv-display text-5xl ${goldText}`}>{c.monogram}</span>
            )}
          </div>
        </div>
      </Rise>
      <Rise i={2} as="p" className="relative mt-10 font-inv-display text-xs tracking-[0.4em] text-inv-muted uppercase">
        {c.occasion}
      </Rise>
      <Rise i={3} as="h1" className={`relative mt-2 font-inv-display fs-40 leading-tight font-semibold ${goldText}`}>
        {c.names ? (
          <>
            {c.names[0]}
            <span className="block font-inv-body text-[0.8em] font-normal italic">&amp;</span>
            {c.names[1]}
          </>
        ) : (
          c.headline
        )}
      </Rise>
      <Rise i={4} className="relative mt-6 font-inv-display text-inv-ink">
        <p className="text-xs tracking-[0.3em] text-inv-muted uppercase">{d.weekday}</p>
        <p className="mt-1 text-xl">
          {d.day} {d.month} {d.year}
        </p>
        <p className="mt-1 font-inv-body text-base text-inv-muted italic">
          {d.time} · {cityOf(events[0].address)}
        </p>
      </Rise>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-inv-accent">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-inv-accent" />
      <EightStar className="size-5" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-inv-accent" />
    </div>
  );
}

export const noor: ThemeSpec = {
  id: "noor",
  name: "Noor Gold",
  fonts: { display: '"Cinzel Variable", serif', script: '"Pinyon Script", cursive', body: '"Cormorant Garamond", serif' },
  bodySize: "text-lg",
  gate: "seal",
  Cover,
  Divider,
  title: `font-inv-display text-2xl uppercase tracking-[0.3em] ${goldText}`,
  card: "rounded-2xl border border-inv-accent/30 bg-inv-surface/70 p-7 backdrop-blur-sm",
  formCard: "rounded-2xl border border-inv-accent/30 bg-inv-surface/70 p-7 backdrop-blur-sm",
  photoFrame: "rounded-xl ring-1 ring-inv-accent/40",
  Backdrop: () => (
    <>
      <StarPattern opacity={0.05} />
      <GoldDust />
    </>
  ),
  inviteCard: true,
};
