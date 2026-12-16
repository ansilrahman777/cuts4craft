"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ImageOff } from "lucide-react";
import { photos, photoSrcSet, photoUrl, type PhotoId, type PhotoMeta } from "@/lib/photos";

type Props = {
  id: PhotoId;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Width used for the fallback src */
  width?: number;
};

/**
 * Responsive remote photo with a graceful, on-theme fallback if the image
 * can't load (offline, blocked host, removed photo).
 */
export function Photo({ id, className, sizes = "100vw", priority = false, width = 1200 }: Props) {
  const p: PhotoMeta = photos[id];
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // Errors that happen before hydration never reach onError — check once mounted.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={p.alt}
        className={clsx(
          "grid place-items-center bg-linear-to-br from-inv-accent/45 via-inv-surface to-inv-accent-2/45 text-inv-muted",
          className,
        )}
      >
        <ImageOff className="size-6 opacity-40" aria-hidden />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={photoUrl(p.src, width)}
      srcSet={photoSrcSet(p.src)}
      sizes={sizes}
      alt={p.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={clsx("object-cover", className)}
      style={{ objectPosition: p.pos ?? "50% 50%" }}
    />
  );
}
