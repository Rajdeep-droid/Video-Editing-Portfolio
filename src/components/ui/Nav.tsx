"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { timecode } from "@/lib/timecode";
import { TransitionLink } from "@/components/providers/PageTransition";
import { RollText } from "@/components/motion/RollText";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

/** Length of the "reel" the scroll timecode maps onto, in seconds. */
const REEL_SECONDS = 204;

export function Nav() {
  const tc = useRef<HTMLSpanElement>(null);

  // Scroll position → running timecode, written straight to the DOM.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (tc.current) tc.current.textContent = timecode(p * REEL_SECONDS);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav className="label grid grid-cols-2 items-center px-[4vw] py-2.5 text-paper md:py-3.5 md:grid-cols-3">
        <TransitionLink href="/" transitionLabel="Home" className="flex items-center gap-3 py-2" aria-label="Home">
          <span className="display text-base tracking-normal">{site.shortName}</span>
          <span className="hidden text-mute lg:inline">{site.name}</span>
        </TransitionLink>

        <span className="hidden items-center justify-center gap-2 md:flex">
          <span className="size-1.5 animate-blink rounded-full bg-paper" />
          <span ref={tc} className="tabular-nums">
            00:00:00:00
          </span>
        </span>

        <ul className="flex justify-end gap-4 sm:gap-5 md:gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <TransitionLink href={l.href} transitionLabel={l.label} className="roll-trigger block py-2.5">

                <RollText text={l.label} color="var(--color-paper)" />
              </TransitionLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
