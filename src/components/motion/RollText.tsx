import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type Props = { text: string; className?: string; color?: string };

/**
 * Letters roll up to reveal a coloured copy when an ancestor with the
 * `roll-trigger` class is hovered. Pure CSS (see globals.css).
 * Words are masked separately so long titles still wrap naturally.
 */
export function RollText({ text, className, color }: Props) {
  let i = 0;
  return (
    <span className={className} style={color ? ({ "--roll-color": color } as CSSProperties) : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className={cn("roll")}>
              {[...word].map((c) => {
                const idx = i++;
                return (
                  <span key={idx} className="roll-char" data-char={c} style={{ "--i": idx } as CSSProperties}>
                    {c}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
