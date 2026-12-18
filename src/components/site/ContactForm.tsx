"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { categories } from "@/lib/categories";
import { site } from "@/lib/site";
import { whatsappLink, type WhatsAppRegion } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const field =
  "w-full rounded-2xl border border-plum/15 bg-paper px-4 py-3.5 text-base text-plum placeholder:text-plum-soft/60 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20";

export function ContactForm() {
  const [region, setRegion] = useState<WhatsAppRegion>("India");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lines = [
      "Hi INVITO! I'd like an invitation.",
      `Name: ${d.get("name")}`,
      `Occasion: ${d.get("occasion")}`,
      d.get("date") ? `Event date: ${d.get("date")}` : "",
      d.get("design") ? `Design I like: ${d.get("design")}` : "",
      d.get("message") ? `Details: ${d.get("message")}` : "",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n"), region), "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm text-plum-soft">Your name</span>
          <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-plum-soft">Occasion</span>
          <select name="occasion" className={field} defaultValue="Wedding">
            {categories.map((c) => (
              <option key={c.slug}>{c.name}</option>
            ))}
            <option>Something else</option>
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-plum-soft">Event date</span>
          <input name="date" type="date" className={field} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-plum-soft">Design you liked (optional)</span>
          <input name="design" className={field} placeholder="e.g. Maharani" />
        </label>
      </div>
      <label className="grid gap-2">
        <span className="text-sm text-plum-soft">Tell us about your celebration</span>
        <textarea name="message" rows={4} className={field} placeholder="Number of events, language, colours you love…" />
      </label>
      <fieldset>
        <legend className="text-sm text-plum-soft">Send to</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {site.whatsapp.map((w) => (
            <button
              key={w.label}
              type="button"
              aria-pressed={region === w.label}
              onClick={() => setRegion(w.label)}
              className={clsx(
                "rounded-2xl border px-4 py-3 text-left text-sm transition-colors",
                region === w.label ? "border-rose bg-rose text-paper" : "border-plum/15 hover:border-rose",
              )}
            >
              <span className="block font-medium">{w.label}</span>
              <span className={region === w.label ? "text-paper/80" : "text-plum-soft"}>{w.display}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-plum px-7 py-4 text-sm font-medium text-paper hover:bg-rose">
        <WhatsAppIcon className="size-4" />
        Continue on WhatsApp
      </button>
      <p className="text-xs text-plum-soft">This opens WhatsApp with your message filled in — nothing is stored on this website.</p>
    </form>
  );
}
