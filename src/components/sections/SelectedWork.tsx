"use client";

import { useRef, useState } from "react";
import { projects } from "@/content/projects";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { TransitionLink } from "@/components/providers/PageTransition";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskLines";
import { RollText } from "@/components/motion/RollText";
import { LazyVideo } from "@/components/media/LazyVideo";
import { HoverPreview } from "@/components/work/HoverPreview";

export function SelectedWork() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const fine = useFinePointer();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true } })
            .fromTo(row.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut" })
            .fromTo(
              row.querySelectorAll("[data-row-in]"),
              { y: 0, yPercent: 110 },
              { yPercent: 0, duration: 1.2, stagger: 0.05, ease: "expo.out" },
              0.15,
            );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="relative px-[4vw] py-[16vh]">
      <SectionLabel index="03" track="V3" title="Selected work" tc="00:00:48:12" />

      <div className="mt-14 flex items-end justify-between gap-6">
        <Reveal as="h2" className="display text-[14.5vw] md:text-[11vw]">
          <MaskLines lines={["Selected", <span key="w" className="outline-text">Work</span>]} />
        </Reveal>
        <p className="label hidden text-right text-mute md:block">
          ({String(projects.length).padStart(2, "0")}) Projects
          <br />
          {Math.min(...projects.map((p) => p.year))} — {Math.max(...projects.map((p) => p.year))}
        </p>
      </div>

      <ul
        className="mt-16 md:mt-24 [@media(hover:hover)]:[&:hover>li:not(:hover)]:opacity-25"
        onPointerLeave={() => setActive(null)}
      >
        {projects.map((p, i) => (
          <li
            key={p.slug}
            data-row
            className="relative transition-opacity duration-500"
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
          >
            <span data-rule className="absolute inset-x-0 top-0 block h-px origin-left bg-line" />
            <TransitionLink
              href={`/work/${p.slug}`}
              transitionLabel={p.title}
              data-cursor="view"
              data-cursor-label="View project"
              className="roll-trigger grid grid-cols-12 items-baseline gap-x-4 py-6 md:py-9"
            >
              <Cell className="label col-span-1 text-mute">{String(i + 1).padStart(2, "0")}</Cell>
              <Cell className="display-narrow col-span-11 text-[8.5vw] md:col-span-6 md:text-[4.6vw] lg:col-span-7 lg:text-[4.8vw]">
                <RollText text={p.title} />
              </Cell>
              <Cell className="label col-span-6 col-start-2 mt-3 whitespace-nowrap text-mute md:col-span-3 md:col-start-auto md:mt-0 lg:col-span-2">
                {p.category}
              </Cell>
              <Cell className="label col-span-3 mt-3 text-mute md:col-span-1 md:mt-0">{p.year}</Cell>
              <Cell className="col-span-2 mt-3 justify-self-end md:col-span-1 md:mt-0">
                <span className="inline-block text-2xl transition-transform duration-500 ease-expo [@media(hover:hover)]:[.roll-trigger:hover_&]:rotate-45 [@media(hover:hover)]:[.roll-trigger:hover_&]:text-signal">
                  ↗
                </span>
              </Cell>

              {/* Touch devices: inline preview instead of the cursor-follow one */}
              <div className="col-span-12 mt-6 aspect-video md:col-span-8 md:col-start-2 [@media(hover:hover)]:hidden">
                <LazyVideo source={p.preview} poster={p.thumbnail} alt={p.title} sizes="92vw" className="size-full" />
              </div>
            </TransitionLink>
          </li>
        ))}
        <li aria-hidden className="h-px bg-line" />
      </ul>

      {fine && <HoverPreview projects={projects} active={active} />}
    </section>
  );
}

function Cell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${className ?? ""} overflow-hidden py-[0.06em]`}>
      <span data-row-in className="block">
        {children}
      </span>
    </span>
  );
}
