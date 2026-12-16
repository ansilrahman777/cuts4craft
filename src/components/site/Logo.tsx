import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={clsx("group inline-flex items-center gap-3", className)} aria-label="Cuts 4 Craft — home">
      <Image src="/logo.png" alt="" width={44} height={44} priority className="size-11 rounded-full transition-transform duration-500 ease-paper group-hover:rotate-12" />
      <span className="flex flex-col leading-none">
        <span className={clsx("font-display text-xl font-medium tracking-tight", light ? "text-paper" : "text-wine")}>Cuts 4 Craft</span>
        <span className={clsx("mt-1 text-xs tracking-wide", light ? "text-blush/70" : "text-wine-soft")}>Art &amp; Craft</span>
      </span>
    </Link>
  );
}
