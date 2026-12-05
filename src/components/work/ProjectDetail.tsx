"use client";

import { useRef, useState } from "react";
import type { Project } from "@/types/content";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useIntroDone } from "@/lib/intro";
import { TransitionLink } from "@/components/providers/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskLines";
import { RollText } from "@/components/motion/RollText";
import { LazyVideo } from "@/components/media/LazyVideo";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { PlayButton } from "@/components/media/PlayButton";
import { Poster } from "@/components/media/Poster";
import { Footer } from "@/components/ui/Footer";

type Props = { project: Project; next: Project; index: number; total: number };

export function ProjectDetail({ project, next, index, total }: Props) {
  const root = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const [playing, setPlaying] = useState(false);
  const paragraphs = project.description.split(/\n\s*\n/);

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-media]",
          { clipPath: "inset(18% 8% 0% 8%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut", delay: 0.3 },
        );
        gsap.fromTo(
          "[data-media-inner]",
          { scale: 1.25 },
          { scale: 1, duration: 2.2, ease: "expo.out", delay: 0.3 },
        );
        gsap.fromTo(
          "[data-meta]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: "expo.out", delay: 0.5 },
        );
        gsap.fromTo(
          "[data-body]",
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-body-wrap]", start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  const meta = [
    { k: "Category", v: project.category },
    { k: "Year", v: String(project.year) },
    { k: "Role", v: project.role },
    { k: "Client", v: project.client },
  ].filter((m) => m.v);

  return (
    <article ref={root as React.RefObject<HTMLElement>}>
      {/* Header */}
      <header className="px-[4vw] pt-28 md:pt-32">
        <div className="label flex items-center justify-between text-mute">
          <TransitionLink href="/#work" transitionLabel="Selected work" className="roll-trigger text-paper">
            <RollText text="← All work" />
          </TransitionLink>
          <span className="tabular-nums">
            {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <Reveal as="h1" start={false} delay={0.15} className="display-narrow mt-10 text-[13vw] md:text-[8.4vw]">
          <MaskLines lines={[project.title]} />
        </Reveal>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k} data-meta>
              <dt className="label text-mute">{m.k}</dt>
              <dd className="mt-2 text-base md:text-lg">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Media */}
      <section className="mt-12 px-[4vw]">
        <div data-media className="relative aspect-video overflow-hidden bg-surface">
          {playing && project.video ? (
            <VideoPlayer video={project.video} poster={project.thumbnail} title={project.title} />
          ) : (
            <div data-media-inner className="absolute inset-0">
              <LazyVideo eager source={project.preview} poster={project.thumbnail} alt={project.title} className="size-full" />
              {project.video && (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  data-cursor="play"
                  data-cursor-label="Play film"
                  aria-label={`Play ${project.title}`}
                  className="absolute inset-0 flex items-center justify-center bg-ink/20"
                >
                  <PlayButton label="Play film" />
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Body */}
      <section data-body-wrap className="grid grid-cols-12 gap-y-12 px-[4vw] py-[14vh] md:gap-x-[4vw]">
        <div className="col-span-12 md:col-span-4">
          <p data-body className="label text-mute">
            Brief
          </p>
          {project.tools && (
            <div data-body className="mt-10">
              <p className="label text-mute">Tools</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <li key={t} className="label rounded-full border border-line px-3 py-1.5 text-paper">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="col-span-12 space-y-8 md:col-span-8">
          {paragraphs.map((p, i) => (
            <p
              key={i}
              data-body
              className={
                i === 0
                  ? "text-[clamp(22px,2.6vw,44px)] font-medium leading-[1.15] tracking-[-0.025em]"
                  : "max-w-prose text-base leading-relaxed text-mute md:text-lg"
              }
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Next project */}
      <TransitionLink
        href={`/work/${next.slug}`}
        transitionLabel={next.title}
        data-cursor="view"
        data-cursor-label="Next"
        className="roll-trigger group relative block overflow-hidden border-t border-line px-[4vw] py-[12vh]"
      >
        <span className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-expo group-hover:opacity-40">
          <Poster src={next.thumbnail} alt="" sizes="100vw" />
        </span>
        <span className="label relative text-mute">Next project →</span>
        <span className="display-narrow relative mt-6 block text-[12vw] md:text-[8vw]">
          <RollText text={next.title} />
        </span>
        <span className="label relative mt-6 block text-mute">
          {next.category} — {next.year}
        </span>
      </TransitionLink>

      <Footer />
    </article>
  );
}
