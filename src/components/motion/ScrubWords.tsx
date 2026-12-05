"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = { text: string; className?: string; highlight?: string[] };

/** Words light up from 15% → 100% as the paragraph scrolls through the viewport. */
export function ScrubWords({ text, className, highlight = [] }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const hl = new Set(highlight.map((w) => w.toLowerCase()));

  return (
    <p ref={ref} className={cn(className)}>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          data-word
          className={cn("inline-block", hl.has(w.replace(/[^\w']/g, "").toLowerCase()) && "text-signal")}
        >
          {w}&nbsp;
        </span>
      ))}
    </p>
  );
}
