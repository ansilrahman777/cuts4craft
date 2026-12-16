"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Plus } from "lucide-react";
import clsx from "clsx";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul>
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `faq-${i}`;
        return (
          <li key={f.q} className="border-b border-wine/10">
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl sm:text-2xl"
              >
                {f.q}
                <Plus className={clsx("size-5 shrink-0 text-rosewood transition-transform duration-300", isOpen && "rotate-45")} aria-hidden />
              </button>
            </h2>
            <motion.div
              id={id}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
              inert={!isOpen}
            >
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-wine-soft">{f.a}</p>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}
