"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import clsx from "clsx";
import type { Category, CategorySlug } from "@/lib/categories";
import type { PhotoId } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { Balloon, Crescent, Lamp, Sparkle } from "../invitation/ornaments";
import { StarField } from "../invitation/themes/celestial";
import { KasavuBorder } from "../invitation/themes/kasavu";
import { ConfettiField } from "../invitation/themes/confetti";

type Scene = "balloons" | "night" | "lamp" | "door" | "stage";

/** What fills each occasion's arch: a photo, or a small animated scene where a photo wouldn't fit. */
const visuals: Record<CategorySlug, { photo?: PhotoId; scene?: Scene; vars?: Record<string, string>; light?: boolean }> = {
  wedding: { photo: "hinduBrideRed" },
  nikah: { photo: "nikahEmerald" },
  engagement: { photo: "nikahSage" },
  "save-the-date": { photo: "nikahIceBlue" },
  "haldi-mehendi": { photo: "haldiCouple" },
  anniversary: { photo: "receptionCouple" },
  corporate: { scene: "stage", light: true },
  birthday: {
    scene: "balloons",
    vars: { "--inv-accent": "#ef6f9a", "--inv-accent-2": "#ffc94d", "--inv-muted": "#b98aa0" },
  },
  "baby-shower": {
    scene: "night",
    light: true,
    vars: { "--inv-ink": "#ffffff", "--inv-accent": "#f6d9a6" },
  },
  "naming-ceremony": {
    scene: "lamp",
    vars: { "--inv-accent": "#c4973b", "--inv-accent-2": "#2f6b3a" },
  },
  housewarming: { scene: "door" },
};

function SceneArt({ scene }: { scene: Scene }) {
  switch (scene) {
    case "balloons":
      return (
        <div className="absolute inset-0 bg-linear-to-b from-[#fff0f4] to-[#ffd9e4]">
          <ConfettiField opacity={0.7} />
          <Balloon color="var(--inv-accent)" className="absolute top-[10%] left-[14%] w-[28%] animate-float-slow transition-transform duration-700 ease-paper group-hover:-translate-y-6" />
          <Balloon
            color="var(--inv-accent-2)"
            className="absolute top-[18%] left-[42%] w-[22%] animate-float-slow transition-transform delay-75 duration-700 ease-paper group-hover:-translate-y-8"
            style={{ animationDelay: "1.1s" }}
          />
          <Balloon
            color="#a98be0"
            className="absolute top-[8%] right-[10%] w-[25%] animate-float-slow transition-transform delay-150 duration-700 ease-paper group-hover:-translate-y-5"
            style={{ animationDelay: "0.5s" }}
          />
        </div>
      );
    case "night":
      return (
        <div className="absolute inset-0 bg-linear-to-b from-[#1f2756] via-[#2a3466] to-[#8d9be0]">
          <StarField />
          <Crescent className="absolute top-[14%] left-1/2 w-[42%] -translate-x-1/2 transition-transform duration-1000 ease-paper group-hover:scale-110 group-hover:-rotate-12" />
          <Sparkle className="absolute top-[42%] left-[18%] size-3 text-[#f6d9a6]" />
          <Sparkle className="absolute top-[30%] right-[16%] size-2 text-[#f6d9a6]" />
        </div>
      );
    case "lamp":
      return (
        <div className="absolute inset-0 bg-linear-to-b from-[#fffbef] to-[#f4e7c4]">
          <KasavuBorder side="left" />
          <KasavuBorder side="right" />
          <div className="absolute top-[10%] left-1/2 h-[46%] -translate-x-1/2 transition-transform duration-700 ease-paper group-hover:scale-110">
            <Lamp className="h-full w-auto" />
          </div>
        </div>
      );
    case "stage":
      return (
        <div className="absolute inset-0 bg-linear-to-b from-[#1c1418] via-[#2d2024] to-[#4a3036]">
          {/* spotlights sweep in on hover */}
          <div className="absolute top-0 left-[18%] h-[85%] w-[40%] origin-top -rotate-12 bg-linear-to-b from-white/35 to-transparent transition-transform duration-1000 ease-paper [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)] group-hover:-rotate-4" />
          <div className="absolute top-0 right-[18%] h-[85%] w-[40%] origin-top rotate-12 bg-linear-to-b from-[#f1d9d5]/35 to-transparent transition-transform duration-1000 ease-paper [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)] group-hover:rotate-4" />
          <div className="absolute inset-x-[14%] bottom-[30%] h-[3%] rounded-full bg-white/25 blur-sm" />
          <div className="absolute bottom-[26%] left-1/2 h-[14%] w-[18%] -translate-x-1/2 rounded-t-md bg-[#f1d9d5]/80" />
          <Sparkle className="absolute top-[18%] left-[30%] size-3 text-white/80" />
          <Sparkle className="absolute top-[26%] right-[26%] size-2 text-white/70" />
        </div>
      );
    case "door":
      return (
        <div className="absolute inset-0 bg-linear-to-b from-[#fdf3d8] to-[#f3dca6]">
          {/* toran: marigolds and mango leaves */}
          <div className="absolute inset-x-[8%] top-[16%] z-2 flex justify-between">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="flex flex-col items-center">
                <span className={clsx("size-3 rounded-full", i % 2 ? "bg-[#f0a20b]" : "bg-[#e8590c]")} />
                {i % 2 === 0 && <span className="mt-0.5 h-4 w-2 rounded-b-full bg-[#5e8a2f]" />}
              </span>
            ))}
          </div>
          {/* doorway with warm light behind two leaves that swing open */}
          <div className="absolute top-[20%] bottom-0 left-1/2 w-[58%] -translate-x-1/2 rounded-t-full bg-[#ffd27a] shadow-[0_0_60px] shadow-[#ffd27a]/70 perspective-normal">
            <div className="absolute inset-0 overflow-hidden rounded-t-full">
              <div className="absolute inset-y-0 left-0 w-1/2 origin-left border-r border-[#3d220f]/40 bg-[#7a4b2a] transition-transform duration-1000 ease-paper group-hover:-rotate-y-62">
                <span className="absolute top-1/2 right-2 size-1.5 rounded-full bg-[#e9cf8a]" />
              </div>
              <div className="absolute inset-y-0 right-0 w-1/2 origin-right bg-[#7a4b2a] transition-transform duration-1000 ease-paper group-hover:rotate-y-62">
                <span className="absolute top-1/2 left-2 size-1.5 rounded-full bg-[#e9cf8a]" />
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export function OccasionTile({ c, count }: { c: Category; count: number }) {
  const v = visuals[c.slug];
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);

  // Gentle 3D tilt that follows the mouse (desktop only).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  const tilt = fine && !reduce;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  const onPhoto = !!v.photo || v.light;

  return (
    <Link href={`/services/${c.slug}`} className="group block perspective-distant" aria-label={`${c.name} invitations — ${count} designs`}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX: tilt ? rx : 0, rotateY: tilt ? ry : 0, background: c.tone.bg, ...(v.vars as CSSProperties) }}
        className="@container relative aspect-3/4 overflow-hidden rounded-t-full shadow-lg shadow-plum/10 transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-plum/20"
      >
        {v.photo && (
          <Photo
            id={v.photo}
            width={700}
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
            className="absolute inset-0 size-full transition-transform duration-1200 ease-paper group-hover:scale-110"
          />
        )}
        {v.scene && <SceneArt scene={v.scene} />}
        <div
          className={clsx(
            "absolute inset-0",
            onPhoto ? "bg-linear-to-t from-black/75 via-black/15 to-transparent" : "bg-linear-to-t from-white/85 via-white/10 to-transparent",
          )}
        />
        <span className="absolute inset-2.5 rounded-t-full border border-dashed border-white/0 transition-colors duration-500 group-hover:border-white/60" />
        <div className={clsx("absolute inset-x-0 bottom-0 px-[9cqw] pb-[8cqw]", onPhoto ? "text-paper" : "text-plum")}>
          <p className="font-display text-[min(1.875rem,12.5cqw)] leading-tight">{c.name}</p>
          <p className="mt-1 flex items-center justify-between gap-2 text-sm">
            <span className="opacity-80">
              {count} {count === 1 ? "design" : "designs"}
            </span>
            <span className="translate-y-1 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">View</span>
          </p>
        </div>
      </motion.div>
      <p className="mt-3 text-sm leading-relaxed text-plum-soft">{c.short}</p>
    </Link>
  );
}
