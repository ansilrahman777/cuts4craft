"use client";

import { createContext, useContext, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import type { InvEvent, Template, ThemeId } from "@/lib/templates";
import { formatDateParts, formatTime } from "@/lib/dates";

export type CoverProps = { tpl: Template; events: InvEvent[] };

export type GateKind = "envelope" | "doors" | "seal" | "gift" | "loader";

export type ThemeSpec = {
  id: ThemeId;
  name: string;
  fonts: { display: string; script: string; body: string };
  /** Body text size — Cormorant needs to run larger than a sans */
  bodySize: string;
  gate: GateKind;
  Cover: ComponentType<CoverProps>;
  Divider: ComponentType;
  /** Section heading treatment */
  title: string;
  /** Card treatment for events */
  card: string;
  /** Card for the RSVP form / invite card, where an arch-topped card would clip inputs */
  formCard?: string;
  /** Frame around gallery photos */
  photoFrame?: string;
  /** Decorative layer behind the content sections */
  Backdrop?: ComponentType;
  /**
   * split (default): on desktop the cover stays pinned on the left while the
   * details scroll on the right. full: a full-width, photo-led website layout.
   */
  layout?: "split" | "full";
  /** Sticky in-page navigation (full layouts) */
  nav?: boolean;
  /** Formal invitation card with a scratch-to-reveal date */
  inviteCard?: boolean;
};

/* Cover motion: still in thumbnails, staged after the gate opens in demos. */
const CoverMotion = createContext<{ still: boolean; play: boolean }>({ still: true, play: false });
export const CoverMotionProvider = CoverMotion.Provider;
export const useCoverMotion = () => useContext(CoverMotion);

export function Rise({
  children,
  i = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  i?: number;
  className?: string;
  as?: "div" | "p" | "h1" | "span";
}) {
  const { still, play } = useCoverMotion();
  // Thumbnails sit on listing pages, which have their own <h1>.
  const tag = still && as === "h1" ? "p" : as;
  if (still) {
    const Tag = tag;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[tag];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      animate={play ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 1, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

export const coverDate = (events: InvEvent[]) => {
  const first = events[0];
  return { ...formatDateParts(first.date), time: formatTime(first.start) };
};

/** "Punkunnam, Thrissur, Kerala" → "Thrissur, Kerala" */
export const cityOf = (address: string) => address.split(",").map((s) => s.trim()).slice(-2).join(", ");

/** Heading tag for cover titles written without <Rise>. */
export const useCoverHeading = () => (useCoverMotion().still ? "p" : "h1");

/** Image `sizes` for covers: tiny in thumbnails, full width in demos. */
export const useCoverSizes = (full = "100vw") => (useCoverMotion().still ? "260px" : full);

export const themeStyle = (tpl: Template, spec: ThemeSpec) =>
  ({
    "--inv-bg": tpl.palette.bg,
    "--inv-surface": tpl.palette.surface,
    "--inv-ink": tpl.palette.ink,
    "--inv-muted": tpl.palette.muted,
    "--inv-accent": tpl.palette.accent,
    "--inv-accent-2": tpl.palette.accent2,
    "--inv-on-accent": tpl.palette.onAccent,
    "--inv-font-display": spec.fonts.display,
    "--inv-font-script": spec.fonts.script,
    "--inv-font-body": spec.fonts.body,
  }) as CSSProperties;

/** Names stacked with an ampersand, or the single headline. */
export function Names({
  tpl,
  nameClass,
  ampClass,
  i = 2,
}: {
  tpl: Template;
  nameClass: string;
  ampClass: string;
  i?: number;
}) {
  const { names, headline } = tpl.content;
  if (!names) {
    return (
      <Rise i={i} as="h1" className={nameClass}>
        {headline}
      </Rise>
    );
  }
  return (
    <Rise i={i} as="h1" className="flex flex-col items-center">
      <span className={nameClass}>{names[0]}</span>
      <span className={ampClass} aria-label="and">
        &amp;
      </span>
      <span className={nameClass}>{names[1]}</span>
    </Rise>
  );
}
