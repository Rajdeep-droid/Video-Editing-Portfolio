import { cn } from "@/lib/cn";

type Props = {
  index: string;
  track: string;
  title: string;
  tc: string;
  className?: string;
};

/** Mono slate line that opens each section: 02 — V2 / SHOWREEL ········ 00:00:12:08 */
export function SectionLabel({ index, track, title, tc, className }: Props) {
  return (
    <div className={cn("label flex items-center gap-4 text-mute", className)}>
      <span className="text-paper">{index}</span>
      <span>
        {track} / {title}
      </span>
      <span className="h-px flex-1 bg-line" />
      <span className="tabular-nums">{tc}</span>
    </div>
  );
}
