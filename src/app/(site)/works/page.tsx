import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Blocks";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Works — Invitations We've Made",
  description: "A showcase of real invitations and craft work by Cuts 4 Craft. Coming soon — browse our live invitation designs in the meantime.",
  path: "/works",
});

export default function WorksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Works", path: "/works" }]}
        title="Our works"
        intro="Real invitations and handmade pieces from celebrations we've been part of will appear here soon."
      />
      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="grid items-center gap-10 rounded-[2.5rem] border border-dashed border-wine/25 p-8 sm:p-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl leading-tight">The showcase is being put together</h2>
            <p className="mt-4 text-lg text-wine-soft">
              Meanwhile, every design in our gallery is a working invitation you can open and try.
            </p>
            <Link href="/templates" className="mt-8 inline-flex rounded-full bg-wine px-7 py-4 text-sm font-medium text-paper hover:bg-rosewood">
              Browse the designs
            </Link>
          </div>
          <div aria-hidden className="grid grid-cols-3 gap-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={`aspect-3/4 rounded-t-full border border-dashed border-rosewood/40 ${i % 2 ? "bg-blush/60" : "bg-paper-deep"}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
