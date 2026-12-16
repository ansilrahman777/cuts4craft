"use client";

import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { InvEvent, Template } from "@/lib/templates";
import { formatLongDate } from "@/lib/dates";
import { Photo } from "../ui/Photo";
import type { ThemeSpec } from "./themes";
import { seeded } from "./ornaments";

type GateProps = { tpl: Template; spec: ThemeSpec; events: InvEvent[]; onOpen: () => void };

const ease = [0.22, 1, 0.36, 1] as const;

function Prompt({ tpl, opening }: { tpl: Template; opening: boolean }) {
  return (
    <motion.div animate={{ opacity: opening ? 0 : 1 }} className="mt-10 text-center text-inv-ink">
      <p className="font-inv-display text-lg">{tpl.content.headline}</p>
      <p className="mt-2 animate-pulse font-inv-body text-xs tracking-[0.35em] text-inv-muted uppercase">Tap to open</p>
    </motion.div>
  );
}

function Envelope({ tpl, spec, onOpen }: GateProps) {
  const [scope, animate] = useAnimate();
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();

  async function open() {
    if (opening) return;
    setOpening(true);
    if (!reduce) {
      await animate("[data-seal]", { scale: 0, opacity: 0 }, { duration: 0.35, ease });
      await animate("[data-flap]", { rotateX: 180 }, { duration: 0.6, ease });
      animate("[data-flap]", { zIndex: 0 }, { duration: 0 });
      await animate("[data-letter]", { y: "-62%" }, { duration: 0.7, ease });
      await animate(scope.current, { opacity: 0, scale: 1.04 }, { duration: 0.6, ease });
    }
    onOpen();
  }

  return (
    <div ref={scope} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-inv-bg">
      {spec.Backdrop && <spec.Backdrop />}
      <button type="button" onClick={open} aria-label={`Open the invitation: ${tpl.content.headline}`} className="relative">
        <div className="relative aspect-20/13 w-[min(20rem,86vw)] perspective-distant sm:w-96">
          <div className="absolute inset-0 rounded-md bg-inv-accent-2 shadow-2xl shadow-black/40" />
          <div data-letter className="absolute inset-x-[5%] top-[4%] z-1 flex h-[86%] flex-col items-center justify-center bg-inv-surface">
            <span className="font-inv-script text-4xl text-inv-accent">{tpl.content.monogram}</span>
            <span className="mt-1 font-inv-body text-xs tracking-[0.3em] text-inv-muted uppercase">You are invited</span>
          </div>
          <div
            className="absolute inset-0 z-2 rounded-md bg-inv-accent-2 brightness-110"
            style={{ clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)" }}
          />
          <svg className="pointer-events-none absolute inset-0 z-2 size-full text-black/25" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path d="M0 100 L50 54 L100 100" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div data-flap className="absolute inset-x-0 top-0 z-3 h-[62%] origin-top drop-shadow-[0_6px_8px_rgba(0,0,0,0.3)]" style={{ transformStyle: "preserve-3d" }}>
            <div className="size-full rounded-t-md bg-inv-accent-2 brightness-125" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
          </div>
          <span
            data-seal
            className="absolute top-[62%] left-1/2 z-4 grid size-18 -translate-1/2 place-items-center rounded-full bg-inv-accent font-inv-display text-lg text-inv-on-accent shadow-lg ring-4 ring-inv-accent/30"
          >
            <span className="absolute inset-1.5 rounded-full border border-dashed border-inv-on-accent/40" />
            {tpl.content.monogram}
          </span>
        </div>
      </button>
      <Prompt tpl={tpl} opening={opening} />
    </div>
  );
}

function Doors({ tpl, spec, onOpen }: GateProps) {
  const [scope, animate] = useAnimate();
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();

  async function open() {
    if (opening) return;
    setOpening(true);
    if (!reduce) {
      await animate("[data-medallion]", { scale: 0.6, opacity: 0 }, { duration: 0.4, ease });
      animate("[data-door='l']", { x: "-100%" }, { duration: 1.1, ease });
      await animate("[data-door='r']", { x: "100%" }, { duration: 1.1, ease });
    }
    onOpen();
  }

  const panel = "absolute inset-y-0 w-1/2 overflow-hidden bg-inv-bg";
  return (
    <div ref={scope} className="fixed inset-0 z-50">
      <div data-door="l" className={`${panel} left-0 border-r border-inv-accent/70`}>
        {spec.Backdrop && <spec.Backdrop />}
        <div className="absolute inset-y-16 right-6 left-8 rounded-t-full border border-inv-accent/40" />
      </div>
      <div data-door="r" className={`${panel} right-0 border-l border-inv-accent/70`}>
        {spec.Backdrop && <spec.Backdrop />}
        <div className="absolute inset-y-16 right-8 left-6 rounded-t-full border border-inv-accent/40" />
      </div>
      <button
        type="button"
        onClick={open}
        data-medallion
        aria-label={`Open the invitation: ${tpl.content.headline}`}
        className="absolute top-1/2 left-1/2 grid size-44 -translate-1/2 place-items-center rounded-full border border-inv-accent bg-inv-bg text-inv-ink shadow-2xl ring-8 ring-inv-bg"
      >
        <span className="absolute inset-2 rounded-full border border-dashed border-inv-accent/60" />
        <span className="flex flex-col items-center">
          {tpl.content.blessingArabic ? (
            <span dir="rtl" lang="ar" className="font-arabic text-sm text-inv-accent">
              {tpl.content.blessingArabic}
            </span>
          ) : null}
          <span className="font-inv-display text-4xl text-inv-accent">{tpl.content.monogram}</span>
          <span className="mt-2 animate-pulse font-inv-body text-xs tracking-[0.3em] text-inv-muted uppercase">Tap to open</span>
        </span>
      </button>
    </div>
  );
}

function Seal({ tpl, spec, onOpen }: GateProps) {
  const [scope, animate] = useAnimate();
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();
  const ring = `${tpl.content.headline} · Tap to open · `;

  async function open() {
    if (opening) return;
    setOpening(true);
    if (!reduce) {
      animate("[data-seal]", { scale: 6, opacity: 0 }, { duration: 1, ease });
      await animate(scope.current, { opacity: 0 }, { duration: 0.9, delay: 0.35, ease });
    }
    onOpen();
  }

  return (
    <div ref={scope} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-inv-bg">
      {spec.Backdrop && <spec.Backdrop />}
      <button
        type="button"
        data-seal
        onClick={open}
        aria-label={`Open the invitation: ${tpl.content.headline}`}
        className="relative grid size-60 place-items-center rounded-full"
      >
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-[spin_24s_linear_infinite] text-inv-accent" aria-hidden>
          <defs>
            <path id="seal-ring" d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0" />
          </defs>
          <text className="fill-current font-inv-body text-[11px] tracking-[0.2em] uppercase">
            <textPath href="#seal-ring" textLength={496} lengthAdjust="spacing">
              {ring}
            </textPath>
          </text>
        </svg>
        <span className="grid size-36 place-items-center rounded-full border border-inv-accent/60 bg-inv-surface/40 backdrop-blur-sm">
          <span className="font-inv-display text-5xl text-inv-accent italic">{tpl.content.monogram}</span>
        </span>
      </button>
    </div>
  );
}

const burst = (() => {
  const r = seeded(11);
  return Array.from({ length: 28 }, (_, i) => ({
    x: (r() - 0.5) * 520,
    y: -r() * 420 - 60,
    rot: r() * 540,
    tone: i % 2 ? "bg-inv-accent" : "bg-inv-accent-2",
  }));
})();

function Gift({ tpl, spec, onOpen }: GateProps) {
  const [scope, animate] = useAnimate();
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();

  async function open() {
    if (opening) return;
    setOpening(true);
    if (!reduce) {
      animate("[data-lid]", { y: -180, rotate: -24, opacity: 0 }, { duration: 0.8, ease });
      await animate("[data-piece]", { opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 0.8] }, { duration: 1.1, ease: "easeOut" });
      await animate(scope.current, { opacity: 0 }, { duration: 0.5 });
    }
    onOpen();
  }

  return (
    <div ref={scope} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-inv-bg">
      {spec.Backdrop && <spec.Backdrop />}
      <button type="button" onClick={open} aria-label={`Open the invitation: ${tpl.content.headline}`} className="relative mt-16">
        {burst.map((p, i) => (
          <motion.span
            key={i}
            data-piece
            initial={{ opacity: 0 }}
            animate={opening ? { x: p.x, y: p.y, rotate: p.rot } : undefined}
            transition={{ duration: 1.1, ease }}
            className={`absolute top-6 left-1/2 h-3 w-2 rounded-sm ${p.tone}`}
          />
        ))}
        <div data-lid className="relative z-2 mx-auto h-12 w-60 rounded-xl bg-inv-accent shadow-lg">
          <span className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-inv-accent-2" />
          <span className="absolute -top-9 left-1/2 flex -translate-x-1/2 gap-1">
            <span className="h-9 w-12 -rotate-12 rounded-full border-[6px] border-inv-accent-2" />
            <span className="h-9 w-12 rotate-12 rounded-full border-[6px] border-inv-accent-2" />
          </span>
        </div>
        <div className="relative mx-auto h-40 w-52 rounded-b-xl bg-inv-accent brightness-95">
          <span className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-inv-accent-2" />
        </div>
      </button>
      <Prompt tpl={tpl} opening={opening} />
    </div>
  );
}

/** Cinematic loader: progress count, then a title card with "Open the invitation". */
function Loader({ tpl, events, onOpen }: GateProps) {
  const [scope, animate] = useAnimate();
  const [pct, setPct] = useState(0);
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();
  const ready = pct >= 100;
  const hero = tpl.photos?.hero;

  useEffect(() => {
    if (reduce) {
      setPct(100);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / 1500) * 100);
      setPct(Math.round(p));
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  async function open() {
    if (opening) return;
    setOpening(true);
    if (!reduce) await animate(scope.current, { y: "-100%" }, { duration: 1.1, ease });
    onOpen();
  }

  return (
    <div ref={scope} className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black text-white">
      {hero && (
        <div className="absolute inset-0 scale-110 opacity-45 blur-md">
          <Photo id={hero} className="size-full" sizes="100vw" width={800} priority />
        </div>
      )}
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative w-full max-w-lg px-8 text-center">
        <p className="font-inv-script text-5xl text-inv-accent-2">{tpl.content.monogram}</p>
        <AnimatePresence mode="wait">
          {!ready ? (
            <motion.div key="load" exit={{ opacity: 0, y: -8 }} className="mt-6">
              <p className="font-inv-body text-xs tracking-[0.35em] text-white/70 uppercase">Setting the stage</p>
              <p className="mt-2 font-inv-display text-5xl tabular-nums" aria-live="polite">
                {pct}%
              </p>
              <div className="mx-auto mt-4 h-px w-48 bg-white/20">
                <div className="h-full bg-inv-accent-2" style={{ width: `${pct}%` }} />
              </div>
            </motion.div>
          ) : (
            <motion.div key="ready" initial={{ opacity: 0, y: 14 }} animate={{ opacity: opening ? 0 : 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              <p className="mt-5 font-inv-body text-xs tracking-[0.35em] text-white/70 uppercase">You are lovingly invited</p>
              <h1 className="mt-3 font-inv-display text-4xl leading-tight text-balance sm:text-6xl">{tpl.content.headline}</h1>
              <p className="mt-3 font-inv-body text-white/80">{formatLongDate(events[0].date)}</p>
              <button
                type="button"
                onClick={open}
                className="mt-9 rounded-full bg-white px-8 py-4 font-inv-body text-sm font-medium text-black transition-transform hover:scale-105"
              >
                Open the invitation
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Gate(props: GateProps) {
  switch (props.spec.gate) {
    case "loader":
      return <Loader {...props} />;
    case "doors":
      return <Doors {...props} />;
    case "seal":
      return <Seal {...props} />;
    case "gift":
      return <Gift {...props} />;
    default:
      return <Envelope {...props} />;
  }
}
