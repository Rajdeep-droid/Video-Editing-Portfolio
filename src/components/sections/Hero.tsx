"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useIntroDone } from "@/lib/intro";
import { LazyVideo } from "@/components/media/LazyVideo";
import { KineticWord } from "@/components/motion/KineticWord";
import { scrollToTarget } from "@/lib/scroll";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const [l1, l2, l3] = site.headline;

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // ── Entrance ───────────────────────────────────────────────
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo("[data-bar]", { scaleY: 6.4 }, { scaleY: 1, duration: 1.5, ease: "expo.inOut" }, 0)
          .fromTo("[data-hero-media]", { scale: 1.3 }, { scale: 1, duration: 2.4 }, 0)
          .fromTo(
            "[data-line]",
            { y: 0, yPercent: 108, rotate: 3, transformOrigin: "0% 100%" },
            { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.12 },
            0.45,
          )
          .fromTo("[data-hero-meta]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.07 }, 0.9);

        // ── Scroll parallax ───────────────────────────────────────
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-parallax]", { yPercent: 22, ease: "none", scrollTrigger: st });
        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          gsap.to(el, { yPercent: -Number(el.dataset.speed) * 60, ease: "none", scrollTrigger: st });
        });
        gsap.to("[data-hero-type]", { opacity: 0.15, ease: "none", scrollTrigger: { ...st, start: "30% top" } });

        // ── Pointer drift (desktop) ───────────────────────────────
        const type = root.current?.querySelector("[data-hero-type]");
        if (type && window.matchMedia("(pointer: fine)").matches) {
          const qx = gsap.quickTo(type, "x", { duration: 1.4, ease: "power3.out" });
          const qy = gsap.quickTo(type, "y", { duration: 1.4, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            qx(((e.clientX / window.innerWidth) - 0.5) * -24);
            qy(((e.clientY / window.innerHeight) - 0.5) * -14);
          };
          window.addEventListener("pointermove", move, { passive: true });
          return () => window.removeEventListener("pointermove", move);
        }
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden short:min-h-0" data-reveal>
      {/* Background video */}
      <div data-hero-parallax className="absolute inset-0 will-change-transform">
        <div data-hero-media className="absolute inset-0">
          <LazyVideo eager source={site.heroVideo.loop} poster={site.heroVideo.poster} alt="" className="size-full" />
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.15)_20%,rgba(5,5,5,0.88)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between px-[4vw] pb-[calc(8svh+1.25rem)] pt-[calc(8svh+3.75rem)] short:pb-[calc(8svh+0.5rem)] short:pt-[calc(8svh+2.5rem)]">
        <div className="label flex items-start justify-between gap-6 text-paper">
          <span data-hero-meta className="flex items-center gap-2">
            <span className="size-2 animate-blink rounded-full bg-signal" />
            {site.name}
          </span>
          <span data-hero-meta className="text-right text-paper/80">
            {site.role}
          </span>
        </div>

        <h1
          data-hero-type
          className="display text-[16.5vw] wide:text-[min(13.2vw,24svh)] short:text-[min(12vw,21svh)]"
        >
          <span className="sr-only">{site.headline.join(" ")}</span>
          <span aria-hidden className="block">
            <span data-speed="0.6" className="-my-[0.08em] block overflow-hidden py-[0.08em]">
              <span data-line>{l1}</span>
            </span>
            <span data-speed="1" className="-my-[0.08em] block overflow-hidden py-[0.08em] wide:pl-[11vw]">
              <span data-line>{l2}</span>
            </span>
            <span data-speed="1.5" className="block text-right">
              <KineticWord text={l3.replace(/\.$/, "")} suffix="." active={ready} delay={0.75} />
            </span>
          </span>
        </h1>

        <div className="label flex items-end justify-between gap-6 text-mute">
          <span data-hero-meta className="hidden max-w-[18rem] md:block short:hidden">
            Editing, motion design &amp; visual storytelling for brands, artists and film.
          </span>
          <button
            type="button"
            data-hero-meta
            onClick={() => scrollToTarget("#showreel")}
            className="group flex items-center gap-3 text-paper"
          >
            <span className="relative block h-8 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_var(--ease-cinema)_infinite] bg-signal" />
            </span>
            Scroll
          </button>
          <span data-hero-meta className="tabular-nums">
            Reel {site.showreel.year} — {site.showreel.duration}
          </span>
        </div>
      </div>

      {/* Letterbox bars */}
      <div data-bar className="absolute inset-x-0 top-0 z-20 h-[8svh] origin-top bg-ink" />
      <div data-bar className="absolute inset-x-0 bottom-0 z-20 h-[8svh] origin-bottom bg-ink" />
    </section>
  );
}
