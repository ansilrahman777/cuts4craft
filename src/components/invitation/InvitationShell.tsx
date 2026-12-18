"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft, Check, Music2, Share2, VolumeX } from "lucide-react";
import { musicFor, type Template } from "@/lib/templates";
import { rollForward } from "@/lib/dates";
import { trackIds, tracks, type TrackId } from "@/lib/music";
import { whatsappLink, pricingMessage } from "@/lib/whatsapp";
import { CoverMotionProvider, themeStyle, themes } from "./themes";
import { Gate } from "./Gate";
import { Closing, Countdown, Events, Gallery, Intro, InviteCard, People, Rsvp, SectionNav, Story } from "./Sections";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const VOLUME = 0.55;

function Equalizer({ on }: { on: boolean }) {
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden>
      {[0, 0.25, 0.5, 0.15].map((d, i) => (
        <span
          key={i}
          className={clsx("w-0.75 origin-bottom rounded-full bg-current", on ? "animate-eq" : "scale-y-30")}
          style={{ height: "100%", animationDelay: `${d}s` }}
        />
      ))}
    </span>
  );
}

export function InvitationShell({ tpl, demo = true, shareUrl }: { tpl: Template; demo?: boolean; shareUrl?: string }) {
  const spec = themes[tpl.theme];
  const full = spec.layout === "full";
  const [opened, setOpened] = useState(false);
  const [events, setEvents] = useState(tpl.content.events);
  const [track, setTrack] = useState<TrackId | null>(musicFor(tpl));
  const [playing, setPlaying] = useState(false);
  const [picker, setPicker] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const wasPlaying = useRef(false);
  const style = useMemo(() => themeStyle(tpl, spec), [tpl, spec]);

  // Keep demo dates in the future for whoever is viewing.
  useEffect(() => setEvents(rollForward(tpl.content.events)), [tpl]);

  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [opened]);

  /* ---------------- music ---------------- */
  const fadeIn = useCallback((a: HTMLAudioElement) => {
    a.volume = 0;
    const start = performance.now();
    const step = (t: number) => {
      a.volume = Math.min(VOLUME, Math.max(0, ((t - start) / 1800) * VOLUME));
      if (a.volume < VOLUME && !a.paused) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a || !a.src) return;
    a.play()
      .then(() => {
        fadeIn(a);
        setPlaying(true);
      })
      .catch(() => setPlaying(false));
  }, [fadeIn]);

  const pause = useCallback(() => {
    audio.current?.pause();
    setPlaying(false);
  }, []);

  // Pause when the tab is hidden, resume when it returns.
  useEffect(() => {
    const onVis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) {
        wasPlaying.current = !a.paused;
        a.pause();
      } else if (wasPlaying.current) {
        a.play().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  function chooseTrack(id: TrackId | null) {
    setPicker(false);
    setTrack(id);
    if (!id) {
      pause();
      return;
    }
    // Wait for the <audio> src to update, then play (this click is a user gesture).
    requestAnimationFrame(() => {
      const a = audio.current;
      if (!a) return;
      a.load();
      play();
    });
  }

  function handleOpen() {
    setOpened(true);
    window.scrollTo({ top: 0 });
    play();
  }

  async function share() {
    const url = shareUrl ? new URL(shareUrl, window.location.origin).href : window.location.href;
    const data = { title: tpl.content.headline, text: `You're invited — ${tpl.content.headline}`, url };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setToast("Link copied");
        setTimeout(() => setToast(null), 2200);
      }
    } catch {
      /* share sheet dismissed */
    }
  }

  /* ---------------- sections ---------------- */
  const navItems = [
    { id: "invite", label: "Welcome" },
    ...(tpl.story?.length ? [{ id: "story", label: "Story" }] : []),
    ...(spec.inviteCard ? [{ id: "card", label: "Invitation" }] : []),
    { id: "moments", label: "Countdown" },
    { id: "venue", label: "Venue" },
    ...(tpl.photos?.gallery?.length ? [{ id: "gallery", label: "Gallery" }] : []),
    { id: "rsvp", label: "RSVP" },
  ];

  const sections = (
    <>
      <Intro tpl={tpl} spec={spec} />
      {tpl.story?.length ? <Story tpl={tpl} spec={spec} /> : null}
      {spec.inviteCard && <InviteCard tpl={tpl} spec={spec} events={events} />}
      <People tpl={tpl} spec={spec} wide={full} />
      <Countdown tpl={tpl} spec={spec} events={events} />
      <Events tpl={tpl} spec={spec} events={events} wide={full} />
      <Gallery tpl={tpl} spec={spec} wide={full} />
      <Rsvp tpl={tpl} spec={spec} />
      <Closing tpl={tpl} spec={spec} />
    </>
  );

  const cover = (
    <CoverMotionProvider value={{ still: false, play: opened }}>
      <spec.Cover tpl={tpl} events={events} />
    </CoverMotionProvider>
  );

  return (
    <div style={style} className="min-h-svh bg-inv-bg font-inv-body text-inv-ink">
      <AnimatePresence>{!opened && <Gate key="gate" tpl={tpl} spec={spec} events={events} onOpen={handleOpen} />}</AnimatePresence>

      {full ? (
        <main className="relative overflow-x-clip">
          <section id="home" aria-label="Invitation cover" className="relative h-svh min-h-140">
            {cover}
          </section>
          {spec.nav && <SectionNav items={navItems} />}
          <div className="relative">
            {spec.Backdrop && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <spec.Backdrop />
              </div>
            )}
            <div className="relative mx-auto max-w-5xl">{sections}</div>
          </div>
        </main>
      ) : (
        <main className="relative md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* Cover: full screen on phones; pinned on the left on tablets and desktop */}
          <section
            id="home"
            aria-label="Invitation cover"
            className={clsx("relative h-svh min-h-140 md:sticky md:top-0 md:min-h-0 md:self-start", demo && "pb-18 md:pb-0")}
          >
            {cover}
          </section>
          <div className="relative overflow-hidden md:border-l md:border-inv-ink/10">
            {spec.Backdrop && (
              <div className="pointer-events-none absolute inset-0">
                <spec.Backdrop />
              </div>
            )}
            <div className="relative mx-auto max-w-xl">{sections}</div>
          </div>
        </main>
      )}

      {/* Floating guest controls (live invitations — demos carry these in the demo bar) */}
      {!demo && (
        <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2 sm:right-6 sm:bottom-6">
          {track && (
            <button
              type="button"
              onClick={() => (playing ? pause() : play())}
              aria-label={playing ? "Pause music" : "Play music"}
              aria-pressed={playing}
              className="grid size-11 place-items-center rounded-full bg-inv-accent text-inv-on-accent shadow-lg ring-1 ring-black/5"
            >
              {playing ? <Equalizer on /> : <VolumeX className="size-5" />}
            </button>
          )}
          <button
            type="button"
            onClick={share}
            aria-label="Share this invitation"
            className="grid size-11 place-items-center rounded-full bg-inv-surface text-inv-ink shadow-lg ring-1 ring-inv-ink/10"
          >
            <Share2 className="size-5" />
          </button>
        </div>
      )}
      <audio ref={audio} src={track ? tracks[track].file : undefined} loop preload="none" onEnded={() => setPlaying(false)} />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 left-1/2 z-90 -translate-x-1/2 rounded-full bg-plum px-4 py-2 font-sans text-sm text-paper"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {demo && (
        <div className="fixed inset-x-0 bottom-3 z-60 flex justify-center px-3 font-sans">
          <div className="relative flex w-full max-w-lg items-center gap-1.5 rounded-full bg-plum/95 p-1.5 text-paper shadow-2xl ring-1 ring-white/10 backdrop-blur">
            <Link href="/templates" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10" aria-label="Back to all designs">
              <ArrowLeft className="size-4" />
            </Link>
            {track && (
              <button
                type="button"
                onClick={() => (playing ? pause() : play())}
                aria-label={playing ? "Pause music" : "Play music"}
                aria-pressed={playing}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-mist hover:bg-white/15"
              >
                {playing ? <Equalizer on /> : <VolumeX className="size-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setPicker((p) => !p)}
              aria-expanded={picker}
              aria-label="Choose background music"
              className="flex min-w-0 flex-1 items-center gap-2 rounded-full px-2 py-2 text-left text-sm hover:bg-white/10"
            >
              {!track && <Music2 className="size-4 shrink-0 text-mist" />}
              <span className="truncate">
                <span className="text-mist/70">Music </span>
                {track ? tracks[track].title : "Off"}
              </span>
            </button>
            <a
              href={whatsappLink(pricingMessage(tpl.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-rose px-4 py-2.5 text-sm font-medium hover:bg-rose-deep"
            >
              <WhatsAppIcon className="size-4" />
              <span className="hidden min-[380px]:inline">Order this design</span>
              <span className="min-[380px]:hidden">Order</span>
            </a>

            <AnimatePresence>
              {picker && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute inset-x-0 bottom-full mb-2 overflow-hidden rounded-3xl bg-plum p-2 shadow-2xl ring-1 ring-white/10"
                >
                  <p className="px-3 pt-2 pb-1 text-xs text-mist/70">
                    Background music — original tracks, or send us your own song
                  </p>
                  <ul className="max-h-[50svh] overflow-y-auto">
                    {trackIds.map((id) => (
                      <li key={id}>
                        <button
                          type="button"
                          onClick={() => chooseTrack(id)}
                          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-white/10"
                        >
                          <span className="grid size-5 shrink-0 place-items-center">{track === id && <Check className="size-4 text-mist" />}</span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium">{tracks[id].title}</span>
                            <span className="block truncate text-xs text-paper/60">
                              {tracks[id].mood} · {tracks[id].suits}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={() => chooseTrack(null)}
                        className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-white/10"
                      >
                        <span className="grid size-5 shrink-0 place-items-center">{!track && <Check className="size-4 text-mist" />}</span>
                        <span className="text-sm font-medium">No music</span>
                      </button>
                    </li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
