"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { PlayableVideo } from "@/types/content";
import { lockScroll } from "@/lib/scroll";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  open: boolean;
  onClose: () => void;
  video: PlayableVideo;
  poster?: string;
  title: string;
};

/** Fullscreen theatre for the showreel / project films. */
export function VideoModal({ open, onClose, video, poster, title }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 px-[4vw] backdrop-blur-sm"
          initial={{ clipPath: "inset(50% 0% 50% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(50% 0% 50% 0%)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="label absolute inset-x-[4vw] top-6 flex items-center justify-between text-paper">
            <span className="flex items-center gap-2">
              <span className="size-2 animate-blink rounded-full bg-signal" />
              {title}
            </span>
            <button type="button" onClick={onClose} className="-my-3 py-3 pl-6" autoFocus>
              Close<span className="hidden md:inline"> [Esc]</span>
            </button>
          </div>
          <motion.div
            className="w-full max-w-[min(100%,calc((100svh-9rem)*16/9))] short:max-w-[min(100%,calc((100svh-5.5rem)*16/9))]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <VideoPlayer video={video} poster={poster} title={title} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
