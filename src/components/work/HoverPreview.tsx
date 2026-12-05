"use client";

import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { useEffect } from "react";
import type { Project } from "@/types/content";
import { LazyVideo } from "@/components/media/LazyVideo";

/**
 * Floating preview that trails the cursor over the project index.
 * Each project's clip wipes in with a clip-path reveal; it tilts with
 * pointer velocity. Only the hovered project's video is ever loaded.
 */
export function HoverPreview({ projects, active }: { projects: Project[]; active: number | null }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });
  const vx = useVelocity(sx);
  const rotate = useTransform(vx, [-2500, 2500], [-9, 9], { clamp: true });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  const visible = active !== null;
  const current = active !== null ? projects[active] : null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 aspect-video w-[30vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2"
      style={{ x: sx, y: sy, rotate }}
    >
      <motion.div
        className="relative size-full overflow-hidden"
        initial={false}
        animate={{ scale: visible ? 1 : 0.5, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {projects.map((p, i) => (
          <div
            key={p.slug}
            className="absolute inset-0 transition-[clip-path] duration-700 ease-expo"
            style={{
              clipPath: active === i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
              zIndex: active === i ? 2 : 1,
            }}
          >
            <LazyVideo source={p.preview} poster={p.thumbnail} alt="" active={active === i} sizes="30vw" className="size-full" />
          </div>
        ))}
        <span className="label absolute bottom-3 left-3 z-10 flex items-center gap-2 text-paper">
          <span className="size-1.5 rounded-full bg-signal" />
          {current ? `${current.category} — ${current.year}` : ""}
        </span>
      </motion.div>
    </motion.div>
  );
}
