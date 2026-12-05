import { cn } from "@/lib/cn";

/** Circular play button with rotating text ring. Purely visual — wrap in a <button>. */
export function PlayButton({ label = "Play showreel", className }: { label?: string; className?: string }) {
  const text = `${label} • ${label} • `.toUpperCase();
  return (
    <span className={cn("group/play relative flex size-32 items-center justify-center md:size-40", className)}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
        <defs>
          <path id="play-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text className="fill-paper font-mono text-[13px] tracking-[0.32em]">
          <textPath href="#play-ring" textLength="508">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="flex size-16 items-center justify-center rounded-full bg-paper text-ink transition-all duration-500 ease-expo group-hover/play:scale-110 group-hover/play:bg-signal group-hover/play:text-paper md:size-20">
        <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" aria-hidden className="ml-1">
          <path d="M0 0l16 9-16 9z" />
        </svg>
      </span>
    </span>
  );
}
