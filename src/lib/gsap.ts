"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1 });
  // Mobile browsers resize the viewport as the address bar shows/hides;
  // don't recalculate (and jump) every pinned section when that happens.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Landscape phone: too short to pin a full-screen scene. */
export const SHORT = "(orientation: landscape) and (max-height: 520px)";
/** Wide landscape screens get the side-by-side compositions. */
export const WIDE = "(min-width: 768px) and (orientation: landscape)";

export const EASE = {
  cinema: "power4.inOut",
  expo: "expo.out",
  expoInOut: "expo.inOut",
} as const;

/** Query matching motion-enabled users. Use with gsap.matchMedia(). */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
