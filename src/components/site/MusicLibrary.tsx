"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Pause, Play } from "lucide-react";
import { trackIds, tracks, type TrackId } from "@/lib/music";

/** Preview player for the background-music library. */
export function MusicLibrary() {
  const audio = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<TrackId | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    a.addEventListener("timeupdate", onTime);
    return () => a.removeEventListener("timeupdate", onTime);
  }, []);

  function toggle(id: TrackId) {
    const a = audio.current;
    if (!a) return;
    if (current === id) {
      a.pause();
      setCurrent(null);
      return;
    }
    a.src = tracks[id].file;
    a.volume = 0.7;
    a.play().then(() => setCurrent(id)).catch(() => setCurrent(null));
  }

  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {trackIds.map((id) => {
          const on = current === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => toggle(id)}
                aria-pressed={on}
                className={clsx(
                  "group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl border p-4 text-left transition-colors",
                  on ? "border-rosewood bg-rosewood text-paper" : "border-wine/10 bg-white/50 hover:border-rosewood",
                )}
              >
                <span
                  className={clsx(
                    "grid size-12 shrink-0 place-items-center rounded-full transition-colors",
                    on ? "bg-paper text-rosewood" : "bg-rosewood text-paper",
                  )}
                >
                  {on ? <Pause className="size-5" /> : <Play className="size-5 translate-x-px" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-xl">{tracks[id].title}</span>
                  <span className={clsx("block text-sm", on ? "text-paper/80" : "text-wine-soft")}>{tracks[id].mood}</span>
                  <span className={clsx("block text-xs", on ? "text-paper/70" : "text-wine-soft/80")}>{tracks[id].suits}</span>
                </span>
                {on && <span className="absolute inset-x-0 bottom-0 h-1 origin-left bg-paper/60" style={{ transform: `scaleX(${progress})` }} />}
              </button>
            </li>
          );
        })}
      </ul>
      <audio ref={audio} loop preload="none" onPause={() => setCurrent((c) => (audio.current?.paused ? null : c))} />
    </div>
  );
}
