"use client";

import { useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { Template } from "@/lib/templates";
import { CoverMotionProvider, themeStyle, themes } from "../invitation/themes";

export const PREVIEW_W = 375;
export const PREVIEW_H = 750;

/** Renders a template's real cover at phone size, scaled to fit its box. */
export function TemplatePreview({ tpl, className }: { tpl: Template; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const spec = themes[tpl.theme];

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / PREVIEW_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className={clsx("relative aspect-1/2 overflow-hidden", className)} aria-hidden>
      <div
        className={clsx("absolute top-0 left-0 origin-top-left transition-opacity duration-500", scale ? "opacity-100" : "opacity-0")}
        style={{ ...themeStyle(tpl, spec), width: PREVIEW_W, height: PREVIEW_H, transform: `scale(${scale ?? 1})` }}
      >
        <CoverMotionProvider value={{ still: true, play: false }}>
          <spec.Cover tpl={tpl} events={tpl.content.events} />
        </CoverMotionProvider>
      </div>
    </div>
  );
}

export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("relative rounded-[2.6rem] bg-plum p-2.5 shadow-2xl shadow-plum/30 ring-1 ring-black/10", className)}>
      <div className="relative overflow-hidden rounded-[2.1rem] bg-paper">
        {children}
        <span className="absolute top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-plum" />
      </div>
    </div>
  );
}
