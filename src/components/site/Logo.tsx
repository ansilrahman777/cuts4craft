import Link from "next/link";
import clsx from "clsx";
import { InvitoWordmark } from "./InvitoLogo";

/** Minimal INVITO wordmark — letters only. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={clsx("inline-flex items-center py-1", className)} aria-label="INVITO — home">
      <InvitoWordmark
        title=""
        aria-hidden
        className={clsx("h-8 w-auto transition-colors duration-500 sm:h-9", light ? "text-paper" : "text-plum")}
      />
    </Link>
  );
}
