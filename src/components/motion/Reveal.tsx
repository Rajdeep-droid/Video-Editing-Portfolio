"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useIntroDone } from "@/lib/intro";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** ScrollTrigger start. Pass `false` to play as soon as the intro is done. */
  start?: string | false;
  id?: string;
};

/** Lifts every `[data-line]` inside it out of its mask, on scroll or on load. */
export function Reveal({ children, as: Tag = "div", className, delay = 0, stagger = 0.09, start = "top 85%", id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-line]",
          { y: 0, yPercent: 108, rotate: 2.5, transformOrigin: "0% 100%" },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.25,
            ease: "expo.out",
            stagger,
            delay,
            scrollTrigger: start ? { trigger: ref.current, start, once: true } : undefined,
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <Tag ref={ref} id={id} data-reveal className={className}>
      {children}
    </Tag>
  );
}
