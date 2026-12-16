"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CalendarPlus, Check, ChevronLeft, ChevronRight, MapPin, Minus, Plus, X } from "lucide-react";
import clsx from "clsx";
import type { InvEvent, Template } from "@/lib/templates";
import type { ThemeSpec } from "./themes";
import { formatDateParts, formatLongDate, formatTime, msUntil } from "@/lib/dates";
import { downloadIcs, googleCalendarUrl, mapsUrl } from "@/lib/calendar";
import { photos, type PhotoId } from "@/lib/photos";
import { Photo } from "../ui/Photo";

type S = { tpl: Template; spec: ThemeSpec };

export function Reveal({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={clsx("relative scroll-mt-16 px-6 py-16 text-center sm:px-10 md:py-20", className)}
    >
      {children}
    </motion.section>
  );
}

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-85";
const btnSolid = `${btn} bg-inv-accent text-inv-on-accent`;
const btnGhost = `${btn} border border-inv-accent/60 text-inv-ink`;

/* ------------------------------------------------------------------ Intro */
export function Intro({ tpl, spec }: S) {
  const c = tpl.content;
  return (
    <Reveal id="invite">
      <spec.Divider />
      <p className={clsx("mx-auto mt-8 max-w-md leading-relaxed text-inv-ink", spec.bodySize)}>{c.message}</p>
      {c.verse && (
        <figure className="mx-auto mt-10 max-w-md">
          {c.verse.arabic && (
            <p dir="rtl" lang="ar" className="font-arabic text-2xl leading-loose text-inv-accent">
              {c.verse.arabic}
            </p>
          )}
          <blockquote className="mt-2 font-inv-body text-lg text-inv-muted italic">“{c.verse.text}”</blockquote>
          <figcaption className="mt-1 font-inv-body text-xs tracking-widest text-inv-muted uppercase">{c.verse.ref}</figcaption>
        </figure>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ People */
export function People({ tpl, spec, wide }: S & { wide?: boolean }) {
  const people = tpl.content.people;
  if (!people?.length) return null;
  return (
    <Reveal>
      <div className={clsx("mx-auto grid max-w-3xl gap-10", wide && "md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6")}>
        {people.map((p, i) => (
          <div key={p.name} className="contents">
            {i > 0 && <p className="font-inv-body text-4xl text-inv-accent italic md:text-5xl">&amp;</p>}
            <div>
              <p className="font-inv-body text-xs tracking-[0.3em] text-inv-muted uppercase">{p.role}</p>
              <p className="mt-2 font-inv-display text-3xl text-inv-ink">{p.name}</p>
              {p.detail && <p className={clsx("mx-auto mt-2 max-w-xs text-inv-muted", spec.bodySize)}>{p.detail}</p>}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------- Scratch-to-reveal card */
function ScratchReveal({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const drawing = useRef(false);
  const moves = useRef(0);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const paint = () => {
      const { width, height } = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = width * dpr;
      cv.height = height * dpr;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, width, height);
      ["#a7792a", "#f3d98a", "#c49a45", "#fbe9b0", "#b8892f"].forEach((c, i) => g.addColorStop(i / 4, c));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      for (let i = 0; i < 140; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`;
        ctx.fillRect(Math.random() * width, Math.random() * height, 1.5, 1.5);
      }
      ctx.fillStyle = "rgba(70,45,10,0.75)";
      ctx.font = "500 15px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch to reveal the date", width / 2, height / 2);
    };
    paint();
    const ro = new ResizeObserver(() => !done && paint());
    ro.observe(el);
    return () => ro.disconnect();
  }, [done]);

  const scratch = useCallback((x: number, y: number) => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const r = cv.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x - r.left, y - r.top, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    if (++moves.current % 12 === 0) {
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * 40) {
        total++;
        if (data[i] === 0) clear++;
      }
      if (clear / total > 0.5) setDone(true);
    }
  }, []);

  return (
    <div ref={wrap} className="relative mt-7 overflow-hidden rounded-2xl ring-1 ring-inv-accent/40">
      <div className="px-5 py-5">{children}</div>
      <AnimatePresence>
        {!done && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
            <canvas
              ref={canvas}
              aria-hidden
              className="size-full cursor-grab touch-none"
              onPointerDown={(e) => {
                drawing.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratch(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => drawing.current && scratch(e.clientX, e.clientY)}
              onPointerUp={() => (drawing.current = false)}
              onPointerCancel={() => (drawing.current = false)}
            />
            <button
              type="button"
              onClick={() => setDone(true)}
              className="absolute right-2 bottom-2 rounded-full bg-black/35 px-3 py-1 font-inv-body text-xs text-white backdrop-blur-sm"
            >
              Reveal
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function InviteCard({ tpl, spec, events }: S & { events: InvEvent[] }) {
  const c = tpl.content;
  const portrait = tpl.photos?.portrait ?? tpl.photos?.hero;
  const d = formatDateParts(events[0].date);
  return (
    <Reveal id="card">
      <div className={clsx("relative mx-auto max-w-md", spec.formCard ?? spec.card)}>
        {portrait && (
          <div className="mx-auto aspect-3/4 w-36 overflow-hidden rounded-t-full ring-1 ring-inv-accent/50 sm:w-44">
            <Photo id={portrait} className="size-full" sizes="176px" width={480} />
          </div>
        )}
        {c.blessingArabic && (
          <p dir="rtl" lang="ar" className="mt-6 font-arabic text-xl text-inv-accent">
            {c.blessingArabic}
          </p>
        )}
        <p className="mt-3 font-inv-body text-sm text-inv-muted">{c.blessing}</p>
        <p className="mt-4 font-inv-display text-3xl leading-tight text-inv-ink sm:text-4xl">{c.headline}</p>
        <p className="mt-2 font-inv-body text-sm text-inv-muted">{c.occasion}</p>
        <ScratchReveal>
          <p className="font-inv-body text-xs tracking-[0.3em] text-inv-muted uppercase">{d.weekday}</p>
          <p className="mt-1 font-inv-display text-3xl text-inv-accent">
            {d.day} {d.month} {d.year}
          </p>
          <p className="mt-1 font-inv-body text-sm text-inv-ink">
            {formatTime(events[0].start)} · {events[0].venue}
          </p>
        </ScratchReveal>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ Story */
export function Story({ tpl, spec }: S) {
  const story = tpl.story;
  const track = useRef<HTMLDivElement>(null);
  if (!story?.length) return null;
  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <Reveal id="story">
      <h2 className={spec.title}>Our story</h2>
      <div
        ref={track}
        tabIndex={0}
        aria-label="Story chapters"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] sm:-mx-10 sm:px-10"
      >
        {story.map((s) => (
          <article key={s.title} className="w-[78%] shrink-0 snap-center text-left sm:w-[46%] lg:w-[32%]">
            {s.photo && (
              <div className={clsx("aspect-4/5 overflow-hidden", spec.photoFrame ?? "rounded-2xl")}>
                <Photo id={s.photo} className="size-full" sizes="(min-width: 1024px) 30vw, 75vw" width={800} />
              </div>
            )}
            <p className="mt-4 font-inv-body text-xs tracking-[0.3em] text-inv-accent uppercase">{s.when}</p>
            <h3 className="mt-1 font-inv-display text-2xl text-inv-ink">{s.title}</h3>
            <p className="mt-2 font-inv-body text-base leading-relaxed text-inv-muted">{s.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        <button type="button" onClick={() => step(-1)} aria-label="Previous chapter" className="grid size-11 place-items-center rounded-full border border-inv-ink/20">
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next chapter" className="grid size-11 place-items-center rounded-full border border-inv-ink/20">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ Countdown */
function useCountdown(e: InvEvent) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(msUntil(e.date, e.start));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [e.date, e.start]);
  return left;
}

export function Countdown({ spec, events }: S & { events: InvEvent[] }) {
  const left = useCountdown(events[0]);
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  const parts =
    left === null
      ? labels.map((l) => ({ v: 0, l }))
      : [
          { v: Math.floor(left / 86_400_000), l: "Days" },
          { v: Math.floor(left / 3_600_000) % 24, l: "Hours" },
          { v: Math.floor(left / 60_000) % 60, l: "Minutes" },
          { v: Math.floor(left / 1000) % 60, l: "Seconds" },
        ];
  return (
    <Reveal id="moments">
      <h2 className={spec.title}>Counting down</h2>
      {left !== null && left <= 0 ? (
        <p className="mt-6 font-inv-display text-2xl">The celebration has begun</p>
      ) : (
        <div className="mx-auto mt-8 grid max-w-md grid-cols-4" aria-live="off">
          {parts.map((p) => (
            <div key={p.l} className="flex flex-col items-center border-inv-accent/30 not-last:border-r">
              <span className="font-inv-display text-[clamp(1.75rem,8vw,2.75rem)] leading-none text-inv-accent tabular-nums">
                {String(p.v).padStart(2, "0")}
              </span>
              <span className="mt-2 font-inv-body text-[0.65rem] tracking-widest text-inv-muted uppercase sm:text-xs">{p.l}</span>
            </div>
          ))}
        </div>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ Events */
export function Events({ tpl, spec, events, wide }: S & { events: InvEvent[]; wide?: boolean }) {
  return (
    <Reveal id="venue">
      <h2 className={spec.title}>{events.length > 1 ? "The celebrations" : "When & where"}</h2>
      <div className={clsx("mt-10 grid gap-8", wide && events.length > 1 && "md:grid-cols-2", wide && events.length > 2 && "lg:grid-cols-3")}>
        {events.map((e) => (
          <article key={e.title + e.date} className={clsx("text-center", spec.card)}>
            <h3 className="font-inv-display text-2xl text-inv-ink">{e.title}</h3>
            <p className={clsx("mt-3 text-inv-ink", spec.bodySize)}>{formatLongDate(e.date)}</p>
            <p className="font-inv-body text-base text-inv-muted">
              {formatTime(e.start)}
              {e.end ? ` – ${formatTime(e.end)}` : ""}
            </p>
            <div className="mx-auto my-4 h-px w-10 bg-inv-accent/50" />
            <p className="font-inv-display text-lg text-inv-ink">{e.venue}</p>
            <p className="mx-auto max-w-xs font-inv-body text-base text-inv-muted">{e.address}</p>
            {e.note && <p className="mt-2 font-inv-body text-sm text-inv-muted italic">{e.note}</p>}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <a href={mapsUrl(e)} target="_blank" rel="noopener noreferrer" className={btnSolid}>
                <MapPin className="size-4" aria-hidden /> Open in Maps
              </a>
              <a href={googleCalendarUrl(e, tpl.content.headline)} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <CalendarPlus className="size-4" aria-hidden /> Add to calendar
              </a>
            </div>
            <button
              type="button"
              onClick={() => downloadIcs(e, tpl.content.headline)}
              className="mt-3 font-inv-body text-xs text-inv-muted underline underline-offset-4"
            >
              Apple / Outlook calendar file
            </button>
          </article>
        ))}
      </div>
      {tpl.content.dressCode && (
        <p className={clsx("mt-10 text-inv-muted", spec.bodySize)}>
          Dress code <span className="font-inv-display text-inv-ink">{tpl.content.dressCode}</span>
        </p>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ Gallery */
const shapes = ["aspect-3/4", "aspect-square", "aspect-4/5", "aspect-4/3"];

export function Gallery({ tpl, spec, wide }: S & { wide?: boolean }) {
  const ids = tpl.photos?.gallery;
  const [open, setOpen] = useState<number | null>(null);
  if (!ids?.length) return null;
  return (
    <Reveal id="gallery">
      <h2 className={spec.title}>Moments</h2>
      <div className={clsx("mt-10 columns-2 gap-3 text-left", wide && "md:columns-3 md:gap-4")}>
        {ids.map((id, i) => (
          <button
            key={id}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo: ${photos[id].alt}`}
            className={clsx("mb-3 block w-full break-inside-avoid overflow-hidden md:mb-4", spec.photoFrame ?? "rounded-2xl")}
          >
            <Photo
              id={id}
              width={800}
              sizes={wide ? "(min-width: 768px) 33vw, 50vw" : "(min-width: 1024px) 25vw, 50vw"}
              className={clsx("w-full transition-transform duration-700 hover:scale-105", shapes[i % shapes.length])}
            />
          </button>
        ))}
      </div>
      <Lightbox ids={ids} index={open} onIndex={setOpen} />
    </Reveal>
  );
}

function Lightbox({ ids, index, onIndex }: { ids: PhotoId[]; index: number | null; onIndex: (i: number | null) => void }) {
  const go = useCallback((d: number) => index !== null && onIndex((index + d + ids.length) % ids.length), [index, ids.length, onIndex]);
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go, onIndex]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-80 flex flex-col items-center justify-center bg-black/92 p-4"
          onClick={() => onIndex(null)}
        >
          <motion.div
            key={ids[index]}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              if (info.offset.x > 60) go(-1);
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82svh] w-full max-w-4xl justify-center"
          >
            <Photo id={ids[index]} width={1800} sizes="100vw" className="max-h-[82svh] w-auto max-w-full rounded-lg object-contain!" />
          </motion.div>
          <p className="mt-4 max-w-lg text-center font-sans text-xs text-white/60">
            {photos[ids[index]].alt} · Photo: {photos[ids[index]].credit} / Unsplash
          </p>
          <button type="button" aria-label="Close" onClick={() => onIndex(null)} className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white">
            <X className="size-5" />
          </button>
          {ids.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ Section nav */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);
  return (
    <nav aria-label="Invitation sections" className="sticky top-0 z-30 border-b border-inv-ink/10 bg-inv-bg/85 backdrop-blur-md">
      <ul className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] md:justify-center">
        {items.map((it) => (
          <li key={it.id} className="shrink-0">
            <a
              href={`#${it.id}`}
              aria-current={active === it.id ? "true" : undefined}
              className={clsx(
                "block rounded-full px-4 py-2 font-inv-body text-sm transition-colors",
                active === it.id ? "bg-inv-accent text-inv-on-accent" : "text-inv-ink hover:text-inv-accent",
              )}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ RSVP */
export function Rsvp({ tpl, spec }: S) {
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [sent, setSent] = useState(false);

  function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();
    if (tpl.rsvpWhatsapp) {
      const text = `RSVP for ${tpl.content.headline}\nName: ${name}\n${
        attending === "yes" ? `Attending with ${guests} guest${guests > 1 ? "s" : ""}` : "Unable to attend"
      }${note ? `\nMessage: ${note}` : ""}`;
      window.open(`https://wa.me/${tpl.rsvpWhatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-inv-ink/15 bg-inv-bg/60 px-4 py-3 font-inv-body text-base text-inv-ink placeholder:text-inv-muted focus:border-inv-accent focus:outline-none";

  return (
    <Reveal id="rsvp">
      <h2 className={spec.title}>RSVP</h2>
      <p className={clsx("mx-auto mt-4 max-w-xs text-inv-muted", spec.bodySize)}>Let the hosts know if you can make it.</p>
      <div className={clsx("mx-auto mt-8 max-w-md text-left", spec.formCard ?? spec.card)}>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-inv-accent text-inv-on-accent">
                <Check className="size-7" aria-hidden />
              </span>
              <p className="mt-4 font-inv-display text-2xl">RSVP sent</p>
              <p className="mx-auto mt-2 max-w-xs font-inv-body text-sm text-inv-muted">
                {tpl.rsvpWhatsapp
                  ? "Thank you! Your reply has opened in WhatsApp — just press send."
                  : "This is a demo. In your invitation, replies go straight to your WhatsApp or guest list."}
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="grid gap-4">
              <label className="grid gap-1.5">
                <span className="font-inv-body text-sm text-inv-muted">Your name</span>
                <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
              </label>
              <fieldset className="grid grid-cols-2 gap-2">
                <legend className="mb-1.5 font-inv-body text-sm text-inv-muted">Will you attend?</legend>
                {(["yes", "no"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={attending === v}
                    onClick={() => setAttending(v)}
                    className={clsx(
                      "rounded-xl border px-3 py-3 font-inv-body text-sm transition-colors",
                      attending === v ? "border-inv-accent bg-inv-accent text-inv-on-accent" : "border-inv-ink/15 text-inv-ink",
                    )}
                  >
                    {v === "yes" ? "Joyfully accept" : "Regretfully decline"}
                  </button>
                ))}
              </fieldset>
              {attending === "yes" && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-inv-ink/15 px-4 py-2">
                  <span className="font-inv-body text-sm text-inv-muted">Number of guests</span>
                  <div className="flex items-center gap-3">
                    <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid size-9 place-items-center rounded-full border border-inv-ink/20">
                      <Minus className="size-4" />
                    </button>
                    <span className="w-6 text-center font-inv-display text-lg tabular-nums" aria-live="polite">
                      {guests}
                    </span>
                    <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(20, g + 1))} className="grid size-9 place-items-center rounded-full border border-inv-ink/20">
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>
              )}
              <label className="grid gap-1.5">
                <span className="font-inv-body text-sm text-inv-muted">Message for the hosts (optional)</span>
                <textarea name="note" rows={3} className={field} placeholder="Your wishes" />
              </label>
              <button type="submit" className={clsx(btnSolid, "mt-2 w-full py-3.5")}>
                Send RSVP
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ Closing */
export function Closing({ tpl, spec }: S) {
  const c = tpl.content;
  return (
    <Reveal className="pb-36">
      <spec.Divider />
      <p className="mx-auto mt-8 max-w-md font-inv-script text-4xl leading-snug text-inv-accent">{c.closing}</p>
      <p className={clsx("mt-6 text-inv-ink", spec.bodySize)}>{c.signoff}</p>
      {c.hashtag && <p className="mt-2 font-inv-body text-sm tracking-wider text-inv-muted">{c.hashtag}</p>}
    </Reveal>
  );
}
