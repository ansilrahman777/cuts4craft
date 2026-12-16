import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-6 text-center">
      <div>
        <p className="font-display text-8xl text-rosewood">404</p>
        <h1 className="mt-4 font-display text-4xl">This page was cut out</h1>
        <p className="mt-3 text-wine-soft">The link may be old or mistyped.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-wine px-6 py-3 text-sm text-paper">
            Go home
          </Link>
          <Link href="/templates" className="rounded-full border border-wine/20 px-6 py-3 text-sm">
            Browse designs
          </Link>
        </div>
      </div>
    </main>
  );
}
