"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  text: string;
  /** Rendered after the word in the accent colour, e.g. a full stop. */
  suffix?: string;
  className?: string;
  /** Plays the entrance when true (e.g. once the intro is done). */
  active?: boolean;
  /** Or play when scrolled into view. */
  inView?: boolean;
  delay?: number;
  /** Re-run a smaller "smear" every few seconds. */
  loop?: boolean;
};

const GHOSTS = [
  { blur: 4, opacity: 0.55, color: "var(--color-signal)" },
  { blur: 10, opacity: 0.35, color: "var(--color-paper)" },
  { blur: 22, opacity: 0.2, color: "var(--color-signal)" },
];

/**
 * A word that arrives with a motion-blur smear: blurred ghost copies
 * trail behind it and collapse into place.
 */
export function KineticWord({ text, suffix, className, active = true, inView = false, delay = 0, loop = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!active) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const main = "[data-kw-main]";
        const ghosts = gsap.utils.toArray<HTMLElement>("[data-kw-ghost]");

        const tl = gsap.timeline({
          delay,
          scrollTrigger: inView ? { trigger: ref.current, start: "top 85%", once: true } : undefined,
        });
        tl.fromTo(
          main,
          { xPercent: -55, skewX: -22, opacity: 0 },
          { xPercent: 0, skewX: 0, opacity: 1, duration: 1.3, ease: "expo.out" },
        );
        ghosts.forEach((g, i) => {
          tl.fromTo(
            g,
            { xPercent: -70 - i * 18, opacity: GHOSTS[i].opacity },
            { xPercent: 0, opacity: 0, duration: 1.4 + i * 0.25, ease: "expo.out" },
            0,
          );
        });

        if (loop) {
          const smear = gsap.timeline({ repeat: -1, repeatDelay: 3.2, delay: 2.4 });
          smear
            .to(main, { xPercent: 4, skewX: -10, duration: 0.12, ease: "power2.in" })
            .to(main, { xPercent: 0, skewX: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" });
          ghosts.forEach((g, i) => {
            smear.fromTo(
              g,
              { xPercent: -18 - i * 10, opacity: GHOSTS[i].opacity },
              { xPercent: 0, opacity: 0, duration: 0.8 + i * 0.15, ease: "expo.out" },
              0.1,
            );
          });
          tl.add(smear, ">");
        }
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [active] },
  );

  return (
    <span ref={ref} className={cn("relative inline-block", className)}>
      <span className="sr-only">
        {text}
        {suffix}
      </span>
      <span aria-hidden data-kw-main className="relative z-10 inline-block">
        {text}
        {suffix && <span className="text-signal">{suffix}</span>}
      </span>
      {GHOSTS.map((g, i) => (
        <span
          key={i}
          aria-hidden
          data-kw-ghost
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{ filter: `blur(${g.blur}px)`, color: g.color }}
        >
          {text}
          {suffix}
        </span>
      ))}
    </span>
  );
}
