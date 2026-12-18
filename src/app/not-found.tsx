import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-6 text-center">
      <div>
        <p className="font-display text-8xl text-rose">404</p>
        <h1 className="mt-4 font-brand text-4xl">This page has gone missing</h1>
        <p className="mt-3 text-plum-soft">The link may be old or mistyped.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-plum px-6 py-3 text-sm text-paper">
            Go home
          </Link>
          <Link href="/templates" className="rounded-full border border-plum/20 px-6 py-3 text-sm">
            Browse designs
          </Link>
        </div>
      </div>
    </main>
  );
}
