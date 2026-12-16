"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="w-64 rounded-2xl bg-paper p-4 shadow-2xl shadow-wine/20 ring-1 ring-wine/10"
          >
            <p className="font-display text-lg">Chat with us</p>
            <p className="mt-1 text-sm text-wine-soft">Pick the number closest to you.</p>
            <div className="mt-3 grid gap-2">
              {site.whatsapp.map((w) => (
                <a
                  key={w.number}
                  href={whatsappLink("Hi Cuts 4 Craft! I'd like to know more about your invitations.", w.label)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-paper-deep px-3 py-2.5 text-sm hover:bg-blush"
                >
                  <span className="font-medium">{w.label}</span>
                  <span className="text-wine-soft">{w.display}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp options" : "Chat on WhatsApp"}
        className="grid size-14 place-items-center rounded-full bg-rosewood text-paper shadow-xl shadow-rosewood/30 transition-transform hover:scale-105"
      >
        {open ? <X className="size-6" /> : <WhatsAppIcon className="size-6" />}
      </button>
    </div>
  );
}
