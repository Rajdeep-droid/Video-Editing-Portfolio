"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/hooks/useMediaQuery";

type CursorState = { type: "default" | "link" | "play" | "view" | "hidden"; label?: string };

const SCALE: Record<CursorState["type"], number> = {
  default: 0.3,
  link: 0.55,
  play: 1,
  view: 1,
  hidden: 0,
};

/**
 * Custom cursor. Any element can change it with:
 *   data-cursor="play" | "view" | "link" | "hidden"
 *   data-cursor-label="Play reel"
 * Only rendered on mouse/trackpad devices.
 */
export function Cursor() {
  const fine = useFinePointer();
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const rx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });
  const [state, setState] = useState<CursorState>({ type: "default" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      if (tagged) {
        setState({
          type: (tagged.dataset.cursor as CursorState["type"]) ?? "default",
          label: tagged.dataset.cursorLabel,
        });
        return;
      }
      if (target?.closest("a, button, [role='button'], label")) setState({ type: "link" });
      else setState({ type: "default" });
    };

    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  const big = state.type === "play" || state.type === "view";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0 }}>
      {/* Ring / bubble */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="-ml-14 -mt-14 flex size-28 items-center justify-center rounded-full"
          animate={{
            scale: SCALE[state.type],
            backgroundColor: big ? "rgba(45,91,255,1)" : "rgba(45,91,255,0)",
            borderColor: big ? "rgba(45,91,255,0)" : "rgba(242,241,236,0.55)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          style={{ borderWidth: 1.5, borderStyle: "solid" }}
        >
          <motion.span
            className="label flex items-center gap-1.5 text-center text-[10px] leading-tight text-paper"
            animate={{ opacity: big ? 1 : 0 }}
          >
            {state.type === "play" && (
              <svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor">
                <path d="M0 0l8 4.5L0 9z" />
              </svg>
            )}
            {state.label ?? (state.type === "play" ? "Play" : "View")}
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Dot */}
      <motion.div className="absolute left-0 top-0 mix-blend-difference" style={{ x, y }}>
        <motion.div
          className="-ml-[3px] -mt-[3px] size-1.5 rounded-full bg-paper"
          animate={{ scale: big || state.type === "hidden" ? 0 : 1 }}
        />
      </motion.div>
    </div>
  );
}
