"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrubWords } from "@/components/motion/ScrubWords";
import { Poster } from "@/components/media/Poster";

export function About() {
  const root = useRef<HTMLElement>(null);
  const { about } = site;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Portrait: frame wipes open, image drifts inside it.
        gsap.fromTo(
          "[data-portrait]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: "[data-portrait]", start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          "[data-portrait-img]",
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.05,
            ease: "none",
            scrollTrigger: { trigger: "[data-portrait]", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-stat]",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-stats]", start: "top 90%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative px-[4vw] py-[16vh]">
      <SectionLabel index="04" track="V4" title="About" tc="00:01:22:03" />

      <div className="mt-14 grid grid-cols-12 gap-y-16 md:gap-x-[4vw]">
        {/* Portrait */}
        {/* Phone: stacked · Tablet: portrait + stats side by side · Desktop: left column */}
        <div className="col-span-12 grid gap-8 md:grid-cols-2 md:items-end lg:col-span-4 lg:block">
          <div data-portrait className="group relative aspect-[4/5] overflow-hidden bg-surface md:aspect-[3/4]">
            <div data-portrait-img className="absolute inset-0">
              <Poster
                src={about.portrait}
                alt={`Portrait of ${site.name}`}
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                className="grayscale transition-[filter] duration-700 group-hover:grayscale-0"
              />
            </div>
            {/* Blue duotone wash, lifts on hover */}
            <span className="absolute inset-0 bg-signal mix-blend-color opacity-70 transition-opacity duration-700 group-hover:opacity-0" />
            <span className="label absolute left-3 top-3 text-paper">Cam A — 50mm</span>
            <span className="label absolute bottom-3 right-3 text-paper">{site.shortName} — {new Date().getFullYear()}</span>
          </div>

          <dl
            data-stats
            className="grid grid-cols-3 gap-4 border-t border-line pt-6 md:grid-cols-1 md:gap-0 md:border-t-0 md:pt-0 lg:mt-8 lg:grid-cols-3 lg:gap-4 lg:border-t lg:pt-6"
          >
            {about.stats.map((s) => (
              <div
                key={s.label}
                data-stat
                className="flex flex-col-reverse md:border-t md:border-line md:py-5 lg:border-t-0 lg:py-0"
              >
                <dt className="label mt-2 text-mute">{s.label}</dt>
                <dd className="display text-[clamp(26px,8vw,44px)] md:text-[7vw] lg:text-[clamp(28px,3.2vw,52px)]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Statement */}
        <div className="col-span-12 flex flex-col justify-between gap-12 md:gap-16 lg:col-span-8">
          <ScrubWords
            text={about.statement}
            highlight={["frame", "rhythm,", "motion"]}
            className="text-[clamp(26px,4.8vw,46px)] font-medium leading-[1.06] tracking-[-0.035em] lg:text-[clamp(28px,3.7vw,66px)] lg:leading-[1.04]"
          />

          <div className="grid gap-8 md:grid-cols-2">
            <p className="label flex items-center gap-2 self-start text-paper">
              <span className="size-2 animate-blink rounded-full bg-signal" />
              {about.availability}
            </p>
            <p className="max-w-prose text-base leading-relaxed text-mute md:text-lg">{about.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
