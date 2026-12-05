"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PlayableVideo } from "@/types/content";
import { embedUrl } from "@/lib/video";
import { timecode } from "@/lib/timecode";
import { cn } from "@/lib/cn";

type Props = {
  video: PlayableVideo;
  poster?: string;
  title: string;
  autoPlay?: boolean;
  className?: string;
};

/**
 * Full player. Files get custom "timeline" controls; YouTube / Vimeo
 * render as a privacy-friendly embed.
 */
export function VideoPlayer({ video, poster, title, autoPlay = true, className }: Props) {
  if (video.type !== "file") {
    return (
      <div className={cn("relative aspect-video w-full bg-black", className)}>
        <iframe
          src={embedUrl(video)}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }
  return <FilePlayer src={video.src.webm ?? video.src.mp4} fallback={video.src.mp4} poster={poster} title={title} autoPlay={autoPlay} className={className} />;
}

function FilePlayer({
  src,
  fallback,
  poster,
  title,
  autoPlay,
  className,
}: {
  src: string;
  fallback: string;
  poster?: string;
  title: string;
  autoPlay: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const v = useRef<HTMLVideoElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number>(0);

  const [currentSrc, setCurrentSrc] = useState(src);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const [idle, setIdle] = useState(false);

  // Smooth progress via rAF, written to the DOM directly.
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const el = v.current;
      if (el && el.duration) {
        const p = el.currentTime / el.duration;
        if (fill.current) fill.current.style.transform = `scaleX(${p})`;
        if (head.current) head.current.style.left = `${p * 100}%`;
        if (current.current) current.current.textContent = timecode(el.currentTime);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggle = useCallback(() => {
    const el = v.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }, []);

  const seekBy = useCallback((s: number) => {
    const el = v.current;
    if (el) el.currentTime = Math.min(Math.max(0, el.currentTime + s), el.duration || 0);
  }, []);

  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setIdle(true), 2600);
  }, []);

  // Keyboard: space / k toggle, arrows seek, m mute, f fullscreen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === " " || e.key === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "ArrowRight") seekBy(5);
      else if (e.key === "ArrowLeft") seekBy(-5);
      else if (e.key === "m") setMuted((m) => !m);
      else if (e.key === "f") void wrap.current?.requestFullscreen?.();
      wake();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, seekBy, wake]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const seekTo = (clientX: number) => {
    const el = v.current;
    const r = track.current?.getBoundingClientRect();
    if (!el || !r || !el.duration) return;
    el.currentTime = Math.min(Math.max(0, (clientX - r.left) / r.width), 1) * el.duration;
  };

  if (error) {
    return (
      <div className={cn("flex aspect-video w-full flex-col items-center justify-center gap-3 bg-surface text-center", className)}>
        <span className="label text-signal">No signal</span>
        <span className="display-narrow text-2xl md:text-4xl">Video coming soon</span>
        {process.env.NODE_ENV !== "production" && (
          <span className="label max-w-md px-6 text-mute">Dev hint: add {fallback} to /public</span>
        )}
      </div>
    );
  }

  return (
    <div
      ref={wrap}
      className={cn("group/player relative aspect-video w-full overflow-hidden bg-black", idle && playing && "cursor-none", className)}
      onPointerMove={wake}
    >
      <video
        ref={v}
        src={currentSrc}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-contain"
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onError={() => {
          if (currentSrc !== fallback) setCurrentSrc(fallback);
          else setError(true);
        }}
        aria-label={title}
      />

      {/* Controls */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-16 transition-opacity duration-500 md:px-6",
          idle && playing ? "opacity-0" : "opacity-100",
        )}
      >
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          className="relative flex h-6 cursor-pointer items-center"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            seekTo(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) seekTo(e.clientX);
          }}
        >
          <span className="absolute inset-x-0 h-px bg-paper/25" />
          <span ref={fill} className="absolute inset-x-0 h-0.5 origin-left scale-x-0 bg-signal" />
          <span ref={head} className="absolute top-0 h-6 w-px -translate-x-1/2 bg-signal">
            <span className="absolute -left-[3px] -top-1 size-[7px] rotate-45 bg-signal" />
          </span>
        </div>

        <div className="label mt-2 flex items-center gap-5 text-paper">
          <button type="button" onClick={toggle} className="w-12 text-left" aria-label={playing ? "Pause" : "Play"}>
            {playing ? "Pause" : "Play"}
          </button>
          <span className="tabular-nums">
            <span ref={current}>00:00:00:00</span>
            <span className="text-mute"> / {timecode(duration)}</span>
          </span>
          <span className="flex-1" />
          <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? "Sound off" : "Sound on"}
          </button>
          <button type="button" onClick={() => void wrap.current?.requestFullscreen?.()} aria-label="Fullscreen">
            Full
          </button>
        </div>
      </div>
    </div>
  );
}
