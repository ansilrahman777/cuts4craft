"use client";

import "@fontsource/gilda-display/400.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource-variable/jost";
import "@fontsource/amiri/400.css";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Rise, cityOf, coverDate, useCoverMotion, useCoverSizes, type CoverProps, type ThemeSpec } from "./shared";

/** Full-bleed photo cover in the style of a film title card. */
function Cover({ tpl, events }: CoverProps) {
  const d = coverDate(events);
  const c = tpl.content;
  const { still } = useCoverMotion();
  const sizes = useCoverSizes();
  const hero = tpl.photos?.hero;
  const share = `https://wa.me/?text=${encodeURIComponent(`You're invited — ${c.headline}`)}`;

  return (
    <div className="@container relative flex size-full flex-col justify-end overflow-hidden bg-inv-ink text-white">
      {hero && (
        <div className={`absolute inset-0 ${still ? "" : "animate-kenburns"}`}>
          <Photo id={hero} className="size-full" sizes={sizes} priority={!still} width={still ? 480 : 1800} />
        </div>
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-black/40" />
      <div className="relative z-1 px-6 pt-24 pb-28 text-center @3xl:px-16 @3xl:pb-28 @3xl:text-left">
        {c.blessingArabic ? (
          <Rise i={0} as="p" className="font-arabic text-xl text-white/85 @3xl:text-2xl">
            <span dir="rtl" lang="ar">
              {c.blessingArabic}
            </span>
          </Rise>
        ) : (
          <Rise i={0} as="p" className="font-inv-body text-xs tracking-[0.35em] text-white/80 uppercase">
            {c.blessing}
          </Rise>
        )}
        <Rise i={1} as="h1" className="mt-4 font-inv-display fs-56 leading-[0.98] text-balance @3xl:fs-120">
          {c.names ? (
            <>
              {c.names[0]} <span className="font-inv-display text-inv-accent-2 italic">&amp;</span> {c.names[1]}
            </>
          ) : (
            c.headline
          )}
        </Rise>
        <Rise i={2} as="p" className="mx-auto mt-4 max-w-md font-inv-body text-base text-white/85 @3xl:mx-0 @3xl:text-lg">
          {c.occasion}
        </Rise>
        <Rise
          i={3}
          className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 font-inv-body text-sm text-white/90 @3xl:justify-start @3xl:text-base"
        >
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4 text-inv-accent-2" aria-hidden /> {d.weekdayShort}, {d.day} {d.month} {d.year}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4 text-inv-accent-2" aria-hidden /> {d.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-inv-accent-2" aria-hidden /> {cityOf(events[0].address)}
          </span>
        </Rise>
        {!still && (
          <Rise i={4} className="mt-8 flex flex-wrap justify-center gap-3 @3xl:justify-start">
            <a href="#invite" className="rounded-full bg-white px-6 py-3 font-inv-body text-sm font-medium text-black hover:bg-white/90">
              View invitation
            </a>
            <a
              href={share}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/50 px-6 py-3 font-inv-body text-sm font-medium text-white hover:bg-white/10"
            >
              Invite on WhatsApp
            </a>
          </Rise>
        )}
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-inv-accent">
      <span className="h-px w-14 bg-inv-accent/50" />
      <span className="size-2 rotate-45 bg-inv-accent" />
      <span className="h-px w-14 bg-inv-accent/50" />
    </div>
  );
}

export const cinematic: ThemeSpec = {
  id: "cinematic",
  name: "Cinematic Photo",
  fonts: { display: '"Gilda Display", serif', script: '"Pinyon Script", cursive', body: '"Jost Variable", sans-serif' },
  bodySize: "text-base md:text-lg",
  gate: "loader",
  Cover,
  Divider,
  title: "font-inv-display text-4xl md:text-5xl text-inv-ink",
  card: "rounded-3xl bg-inv-surface p-7 shadow-xl shadow-black/5 ring-1 ring-inv-ink/5 md:p-9",
  formCard: "rounded-3xl bg-inv-surface p-7 shadow-xl shadow-black/5 ring-1 ring-inv-ink/5 md:p-9",
  photoFrame: "rounded-2xl",
  layout: "full",
  nav: true,
  inviteCard: true,
};
