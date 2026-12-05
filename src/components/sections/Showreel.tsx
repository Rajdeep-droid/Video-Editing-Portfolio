"use client";

import { useCallback, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP, MOTION_OK, WIDE } from "@/lib/gsap";
import { LazyVideo } from "@/components/media/LazyVideo";
import { PlayButton } from "@/components/media/PlayButton";
import { VideoModal } from "@/components/media/VideoModal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Showreel() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const reel = site.showreel;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, desktop: WIDE }, (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        gsap
          .timeline({
            scrollTrigger: {
              trigger: "[data-reel-pin]",
              start: "top top",
              end: "+=130%",
              scrub: 0.8,
              pin: true,
              anticipatePin: 1,
            },
          })
          .fromTo(
            "[data-reel-frame]",
            { clipPath: desktop ? "inset(26% 28% 26% 28% round 14px)" : "inset(33% 5% 33% 5% round 10px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" },
            0,
          )
          .fromTo("[data-reel-media]", { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
          .to("[data-reel-word='left']", desktop ? { xPercent: -70, opacity: 0 } : { yPercent: -140, opacity: 0 }, 0)
          .to("[data-reel-word='right']", desktop ? { xPercent: 70, opacity: 0 } : { yPercent: 140, opacity: 0 }, 0)
          .fromTo("[data-reel-ui]", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, 0.72);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="showreel" className="relative">
      <div data-reel-pin className="relative h-[100svh] overflow-hidden">
        <SectionLabel
          index="02"
          track="V2"
          title="Showreel"
          tc="00:00:12:08"
          className="absolute inset-x-[4vw] top-20 z-20 mix-blend-difference"
        />

        {/* Words behind the frame */}
        <div
          aria-hidden
          className="display pointer-events-none absolute inset-0 z-20 flex flex-col mix-blend-difference items-center justify-between py-[18svh] text-[19vw] wide:flex-row wide:px-[3vw] wide:py-0 wide:text-[11.5vw]"
        >
          <span data-reel-word="left">Show</span>
          <span data-reel-word="right" className="outline-text">
            Reel
          </span>
        </div>

        {/* Expanding frame */}
        <button
          type="button"
          data-reel-frame
          data-cursor="play"
          data-cursor-label="Play reel"
          onClick={() => setOpen(true)}
          aria-label={`Play showreel ${reel.year}`}
          className="absolute inset-0 z-10 block overflow-hidden"
        >
          <div data-reel-media className="absolute inset-0">
            <LazyVideo source={reel.preview} poster={reel.poster} alt="" className="size-full" sizes="100vw" />
          </div>
          <span className="absolute inset-0 bg-ink/25" />

          <span className="absolute inset-0 flex items-center justify-center">
            <PlayButton />
          </span>

          {/* Viewfinder UI, fades in once full-bleed */}
          <span data-reel-ui className="label pointer-events-none absolute inset-0 text-paper">
            <span className="absolute left-[4vw] top-32 flex items-center gap-2">
              <span className="size-2 animate-blink rounded-full bg-signal" /> RD_Showreel_{reel.year}.mov
            </span>
            <span className="absolute right-[4vw] top-32">{reel.duration}</span>
            <span className="absolute bottom-10 left-[4vw] hidden sm:block">4K • 24fps • 2.39:1</span>
            <span className="absolute bottom-10 right-[4vw]">Play with sound</span>
            {/* Corner marks */}
            {["left-6 top-24 border-l border-t", "right-6 top-24 border-r border-t", "bottom-6 left-6 border-b border-l", "bottom-6 right-6 border-b border-r"].map((c) => (
              <span key={c} className={`absolute size-6 border-paper/60 ${c}`} />
            ))}
          </span>
        </button>
      </div>

      <VideoModal open={open} onClose={close} video={reel.video} poster={reel.poster} title={`Showreel ${reel.year}`} />
    </section>
  );
}
