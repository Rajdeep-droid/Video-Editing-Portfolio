"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, scrollToTarget } from "@/lib/scroll";

type Ctx = { navigate: (href: string, label?: string) => void };
const TransitionContext = createContext<Ctx>({ navigate: () => {} });

export const usePageTransition = () => useContext(TransitionContext);

/**
 * A "cut" between pages: a black panel wipes up over the page with a
 * slate label, the route changes underneath, then the panel wipes off.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    gsap.set(overlay.current, { yPercent: 100 });
  }, []);

  const navigate = useCallback(
    (href: string, nextLabel = "") => {
      if (pending.current) return;
      const url = new URL(href, window.location.href);

      // Same page → just scroll to the anchor.
      if (url.pathname === window.location.pathname) {
        if (url.hash) scrollToTarget(url.hash);
        else scrollToTarget(0);
        return;
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(href);
        return;
      }

      pending.current = href;
      setLabel(nextLabel);
      getLenis()?.stop();
      gsap.to(overlay.current, {
        yPercent: 0,
        duration: 0.75,
        ease: "expo.inOut",
        onComplete: () => router.push(href, { scroll: false }),
      });
    },
    [router],
  );

  // Route changed underneath the panel → reset scroll, then reveal.
  useEffect(() => {
    const href = pending.current;
    if (!href) return;
    pending.current = null;
    const { hash } = new URL(href, window.location.href);

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const lenis = getLenis();
      lenis?.start();
      if (hash) scrollToTarget(hash, true);
      else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);

      gsap.to(overlay.current, {
        yPercent: -100,
        duration: 0.9,
        delay: 0.15,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(overlay.current, { yPercent: 100 });
        },
      });
    });
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={overlay}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[85] flex flex-col items-center justify-center gap-4 bg-ink"
        style={{ transform: "translateY(100%)" }}
      >
        <span className="absolute inset-x-0 top-0 h-px bg-signal" />
        <span className="label text-mute">Cut to</span>
        <span className="display-narrow text-[clamp(28px,6vw,96px)] text-paper">{label || "•"}</span>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = ComponentProps<typeof Link> & {
  href: string;
  /** Text shown on the transition slate. */
  transitionLabel?: string;
};

/** Drop-in replacement for <Link> that plays the page "cut". */
export function TransitionLink({ href, transitionLabel, onClick, children, ...rest }: TransitionLinkProps) {
  const { navigate } = usePageTransition();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href, transitionLabel);
      }}
    >
      {children}
    </Link>
  );
}
