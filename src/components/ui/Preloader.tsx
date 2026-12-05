"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro";
import { timecode } from "@/lib/timecode";

const KEY = "rd-intro";

/**
 * First-visit slate: a frame counter runs to 100, then two panels part
 * like letterbox bars to reveal the hero. Skippable with a click.
 * Hidden instantly (no flash) on later visits via html[data-intro=seen].
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "seen") {
      setShow(false);
      markIntroDone();
      return;
    }

    html.style.overflow = "hidden";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { v: 0 };

    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({
          onComplete: () => {
            sessionStorage.setItem(KEY, "1");
            html.dataset.intro = "seen";
            setShow(false);
          },
        })
        .to(state, {
          v: 100,
          duration: reduced ? 0.3 : 1.5,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(state.v)).padStart(3, "0");
            if (tc.current) tc.current.textContent = timecode((state.v / 100) * 3.2);
          },
        })
        .to(bar.current, { scaleX: 1, duration: reduced ? 0.3 : 1.5, ease: "power2.inOut" }, 0)
        .to("[data-pre-fade]", { opacity: 0, duration: 0.3, ease: "power1.out" })
        .call(() => {
          html.style.overflow = "";
          markIntroDone();
        })
        .to("[data-panel='top']", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<")
        .to("[data-panel='bottom']", { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, "<");
    }, root);

    return () => {
      ctx.revert();
      html.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[80]"
      onClick={() => tl.current?.timeScale(4)}
      role="presentation"
    >
      <div data-panel="top" className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div data-panel="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" />

      <div data-pre-fade className="absolute inset-0 flex flex-col justify-between p-[4vw] pt-6">
        <div className="label flex justify-between text-mute">
          <span className="flex items-center gap-2">
            <span className="size-2 animate-blink rounded-full bg-signal" /> Rec
          </span>
          <span>Rajdeep Dutta — Reel 2026</span>
          <span className="hidden md:inline">Scene 01 / Take 01</span>
        </div>

        <div className="flex items-end justify-between">
          <span ref={counter} className="display text-[22vw] leading-none text-paper md:text-[14vw]">
            000
          </span>
          <span ref={tc} className="label mb-[2vw] text-signal">
            00:00:00:00
          </span>
        </div>

        <span className="relative block h-px w-full bg-line">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-paper" />
        </span>
      </div>
    </div>
  );
}
