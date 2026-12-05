"use client";

import { useRef, type CSSProperties } from "react";
import { expertise } from "@/content/expertise";
import { gsap, useGSAP, MOTION_OK, SHORT } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { timecode } from "@/lib/timecode";

const TICKS = 40;

/** Deterministic pseudo-waveform for audio tracks. */
const WAVE = Array.from({ length: 120 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11) + Math.sin(i * 1.7) * 0.25);
  // Rounded so server and client render identical attribute strings.
  return Math.round((0.15 + Math.min(v, 1) * 0.85) * 100) / 100;
});

/**
 * Expertise as an editing timeline. The section pins, a playhead sweeps
 * across, and each track's clip "records" as the playhead passes it.
 */
export function Expertise() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, short: SHORT }, (ctx) => {
        const { motion, short } = ctx.conditions as { motion: boolean; short: boolean };
        if (!motion) return;
        const lane = root.current?.querySelector<HTMLElement>("[data-lane-measure]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          // Landscape phones are too short to pin the whole timeline, so the
          // playhead simply follows the scroll while the timeline passes by.
          scrollTrigger: short
            ? { trigger: "[data-timeline]", start: "top 70%", end: "bottom 45%", scrub: 0.6, invalidateOnRefresh: true }
            : {
                trigger: "[data-tl-pin]",
                start: "top top",
                end: "+=170%",
                scrub: 0.6,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
        });

        tl.fromTo("[data-playhead]", { x: 0 }, { x: () => lane?.offsetWidth ?? 0, duration: 1 }, 0);

        gsap.utils.toArray<HTMLElement>("[data-track]").forEach((row) => {
          const start = Number(row.dataset.start);
          const end = Number(row.dataset.end);
          tl.fromTo(row.querySelector("[data-fill]"), { scaleX: 0 }, { scaleX: 1, duration: end - start }, start)
            .fromTo(row.querySelectorAll("[data-dim]"), { opacity: 0.2 }, { opacity: 1, duration: 0.05 }, start)
            .fromTo(row.querySelector("[data-desc]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.06 }, start + 0.03)
            .fromTo(
              row.querySelector("[data-clip]"),
              { borderColor: "rgba(255,255,255,0.12)" },
              { borderColor: "rgba(45,91,255,0.95)", duration: 0.03 },
              start,
            );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="expertise" className="relative">
      <div data-tl-pin className="flex min-h-[100svh] flex-col px-[4vw] pb-[5svh] pt-20 short:min-h-0 short:py-16">
        <SectionLabel index="05" track="TL" title="Expertise" tc="00:02:06:17" />

        <div className="mt-6 flex items-end justify-between gap-6">
          <h2 className="display text-[11vw] md:text-[6.5vw]">Expertise</h2>
          <p className="label hidden pb-2 text-right text-mute md:block">
            {expertise.length} tracks
            <br />1 timeline
          </p>
        </div>

        {/* Timeline */}
        <div data-timeline className="relative mt-8 flex min-h-[380px] flex-1 flex-col border border-line bg-surface/40">
          {/* Ruler */}
          <div className="grid h-8 grid-cols-[3.25rem_1fr] border-b border-line md:grid-cols-[4.5rem_1fr]">
            <span className="label flex items-center justify-center border-r border-line text-[9px] text-mute">TC</span>
            <div data-lane-measure className="relative">
              {Array.from({ length: TICKS + 1 }, (_, i) => (
                <span
                  key={i}
                  className="absolute bottom-0 w-px bg-mute/50"
                  style={{ left: `${(i / TICKS) * 100}%`, height: i % 5 === 0 ? "60%" : "25%" }}
                />
              ))}
              {[0, 0.25, 0.5, 0.75].map((p) => (
                <span key={p} className="label absolute top-1 hidden pl-1.5 text-[9px] text-mute md:block" style={{ left: `${p * 100}%` }}>
                  {timecode(p * 24)}
                </span>
              ))}
            </div>
          </div>

          {/* Tracks */}
          {expertise.map((e) => (
            <div
              key={e.track}
              data-track
              data-start={e.clip.start}
              data-end={e.clip.end}
              className="grid flex-1 grid-cols-[3.25rem_1fr] border-b border-line last:border-b-0 md:grid-cols-[4.5rem_1fr]"
            >
              <div className="flex flex-col items-center justify-center gap-1.5 border-r border-line">
                <span data-dim className="label text-paper">
                  {e.track}
                </span>
                <span className="flex gap-1">
                  <span className="size-1.5 border border-mute/60" />
                  <span className="size-1.5 border border-mute/60" />
                </span>
              </div>

              <div className="relative">
                <div
                  data-clip
                  className="absolute inset-y-[12%] left-[calc(var(--s)*25%)] right-[calc((1-var(--e))*100%)] overflow-hidden rounded-[3px] border border-signal/90 bg-ink/70 md:left-[calc(var(--s)*100%)]"
                  style={{ "--s": e.clip.start, "--e": e.clip.end } as CSSProperties}
                >
                  <span data-fill className="absolute inset-0 origin-left bg-signal/20" />
                  {e.kind === "video" ? (
                    <span className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_63px,rgba(255,255,255,0.06)_63px_64px)]" />
                  ) : (
                    <svg className="absolute inset-0 size-full opacity-40" preserveAspectRatio="none" viewBox="0 0 120 20" aria-hidden>
                      {WAVE.map((h, i) => (
                        <rect key={i} x={i + 0.2} y={Math.round(1000 - h * 800) / 100} width={0.55} height={Math.round(h * 1600) / 100} className="fill-signal" />
                      ))}
                    </svg>
                  )}

                  <div className="absolute inset-0 flex flex-col justify-center px-3 md:px-5">
                    <h3 data-dim className="display-narrow whitespace-nowrap text-[min(18px,4.8vw)] md:text-[clamp(18px,3vw,56px)]">
                      {e.title}
                    </h3>
                    <p
                      data-desc
                      className="label mt-1 truncate text-[9px] text-paper/75 xl:absolute xl:bottom-2 xl:right-3 xl:mt-0 xl:max-w-[30%] xl:whitespace-normal xl:text-right xl:text-[11px]"
                    >
                      {e.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Playhead */}
          <div className="pointer-events-none absolute inset-y-0 left-[3.25rem] right-0 md:left-[4.5rem]">
            <div data-playhead className="absolute inset-y-0 left-0 w-px bg-signal">
              <span className="absolute -left-[5px] top-0 h-3 w-[11px] bg-signal [clip-path:polygon(0_0,100%_0,100%_60%,50%_100%,0_60%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
