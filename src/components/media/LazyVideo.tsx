"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoSource } from "@/types/content";
import { cn } from "@/lib/cn";
import { Poster } from "./Poster";

type Props = {
  source?: VideoSource;
  poster: string;
  alt: string;
  className?: string;
  /** Poster gets `priority` and the video loads straight away. */
  eager?: boolean;
  /**
   * Controlled playback (hover previews). When omitted the video plays
   * whenever it is on screen.
   */
  active?: boolean;
  sizes?: string;
};

/**
 * Muted, looping, performance-minded video:
 *  • poster image always underneath (so a missing file just shows the still)
 *  • the <video> isn't even created until it's near the viewport / activated
 *  • pauses off-screen, respects reduced-motion and Save-Data
 *  • fades in only once frames are actually playing (no black flash)
 */
export function LazyVideo({ source, poster, alt, className, eager = false, active, sizes }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [allowed, setAllowed] = useState(true);

  const controlled = active !== undefined;
  const wantPlay = controlled ? active && visible : visible;

  // Decide whether this device should get video at all.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setAllowed(!reduced && !saveData);
  }, []);

  // Track visibility.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: eager ? "50% 0px" : "15% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [eager]);

  // Create the <video> the first time it's needed.
  useEffect(() => {
    if (!allowed || !source || failed) return;
    if (controlled ? active : visible || eager) setLoad(true);
  }, [allowed, source, failed, controlled, active, visible, eager]);

  // Play / pause.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (wantPlay) v.play().catch(() => {});
    else v.pause();
  }, [wantPlay, load]);

  const src = source
    ? source.webm && typeof document !== "undefined" && document.createElement("video").canPlayType("video/webm") !== ""
      ? source.webm
      : source.mp4
    : undefined;

  return (
    <div ref={wrap} className={cn("relative overflow-hidden bg-surface", className)}>
      <Poster
        src={poster}
        alt={alt}
        priority={eager}
        sizes={sizes}
        className={cn(failed || !source || !allowed ? "animate-kenburns" : "")}
      />
      {load && src && !failed && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          preload={eager ? "auto" : "metadata"}
          aria-hidden
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-700",
            playing ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}
