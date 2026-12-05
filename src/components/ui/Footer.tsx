"use client";

import { site } from "@/content/site";
import { scrollToTarget } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="label grid grid-cols-2 items-center gap-4 border-t border-line px-[4vw] py-4 text-mute md:grid-cols-3">
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <span className="hidden items-center justify-center gap-2 text-paper md:flex">
        <span className="size-1.5 bg-signal" /> End of reel
      </span>
      <button type="button" onClick={() => scrollToTarget(0)} className="justify-self-end py-2.5 text-paper">
        Back to top ↑
      </button>
    </footer>
  );
}
