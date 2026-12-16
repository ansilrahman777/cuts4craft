"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { categories, type CategorySlug } from "@/lib/categories";
import { templates, type ThemeId } from "@/lib/templates";
import { TemplateCard } from "./Blocks";

const styles: { id: ThemeId; label: string }[] = [
  { id: "royal", label: "Royal" },
  { id: "floral", label: "Floral" },
  { id: "editorial", label: "Modern" },
  { id: "arabesque", label: "Arabesque" },
  { id: "kasavu", label: "Kerala kasavu" },
  { id: "celestial", label: "Celestial" },
  { id: "confetti", label: "Playful" },
  { id: "arch", label: "Boho arch" },
  { id: "cinematic", label: "Cinematic photo" },
  { id: "mughal", label: "Mughal arch" },
  { id: "scrapbook", label: "Scrapbook" },
  { id: "noor", label: "Premium gold" },
];

export function TemplateGallery({ initialCategory }: { initialCategory?: CategorySlug }) {
  const [cat, setCat] = useState<CategorySlug | "all">(initialCategory ?? "all");
  const [style, setStyle] = useState<ThemeId | "all">("all");

  const list = useMemo(
    () => templates.filter((t) => (cat === "all" || t.category === cat) && (style === "all" || t.theme === style)),
    [cat, style],
  );

  return (
    <div>
      <div className="sticky top-18 z-30 -mx-5 border-y border-wine/10 bg-paper/90 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div className="flex items-center gap-3 overflow-x-auto [scrollbar-width:none] lg:items-start lg:overflow-visible" role="group" aria-label="Filter by occasion">
          <span className="w-16 shrink-0 text-sm text-wine-soft lg:pt-2">Occasion</span>
          <FilterRow
            id="cat"
            value={cat}
            onChange={(v) => setCat(v as CategorySlug | "all")}
            options={[{ id: "all", label: "All" }, ...categories.map((c) => ({ id: c.slug, label: c.name }))]}
          />
        </div>
        <div className="mt-2 flex items-center gap-3 overflow-x-auto [scrollbar-width:none] lg:items-start lg:overflow-visible" role="group" aria-label="Filter by style">
          <span className="w-16 shrink-0 text-sm text-wine-soft lg:pt-2">Style</span>
          <FilterRow id="style" value={style} onChange={(v) => setStyle(v as ThemeId | "all")} options={[{ id: "all", label: "All" }, ...styles]} />
        </div>
      </div>

      <p className="mt-8 text-sm text-wine-soft" aria-live="polite">
        {list.length} {list.length === 1 ? "design" : "designs"}
      </p>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((t) => (
            <motion.div
              key={t.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <TemplateCard tpl={t} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-wine/25 p-10 text-center">
          <p className="font-display text-2xl">No preset in this combination yet</p>
          <p className="mt-2 text-wine-soft">Pick another style, or ask us to design this one for you.</p>
          <button type="button" onClick={() => setStyle("all")} className="mt-6 rounded-full bg-wine px-6 py-3 text-sm text-paper">
            Show all styles
          </button>
        </div>
      )}
    </div>
  );
}

function FilterRow({
  id,
  value,
  onChange,
  options,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <div className="flex gap-1 lg:flex-wrap">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          aria-pressed={value === o.id}
          className={clsx(
            "relative rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors",
            value === o.id ? "text-paper" : "text-wine hover:text-rosewood",
          )}
        >
          {value === o.id && <motion.span layoutId={`pill-${id}`} className="absolute inset-0 rounded-full bg-wine" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

