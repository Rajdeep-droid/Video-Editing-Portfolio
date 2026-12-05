import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string | ((i: number) => string);
};

/**
 * Renders each line inside an overflow mask. The inner `[data-line]`
 * starts below the mask (CSS) and is lifted in by <Reveal> or a section
 * timeline.
 */
export function MaskLines({ lines, className, lineClassName }: Props) {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, i) => (
        <span key={i} className="-my-[0.08em] block overflow-hidden py-[0.08em]">
          <span
            data-line
            className={typeof lineClassName === "function" ? lineClassName(i) : lineClassName}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
