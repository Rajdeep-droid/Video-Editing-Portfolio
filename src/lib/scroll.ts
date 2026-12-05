"use client";

import type Lenis from "lenis";

/** Module-level handle so any component can drive the smooth scroller. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;

export function scrollToTarget(target: string | number | HTMLElement, immediate = false) {
  const el =
    typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;

  if (instance) {
    instance.scrollTo(el, {
      immediate,
      force: true,
      duration: 1.6,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  if (typeof el === "number") {
    window.scrollTo({ top: el, behavior: immediate ? "auto" : "smooth" });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

export function lockScroll(lock: boolean) {
  if (instance) {
    if (lock) instance.stop();
    else instance.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}
