import Image from "next/image";
import { cn } from "@/lib/cn";
import { isSvg } from "@/lib/video";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Optimised still that fills its (relative) parent. SVG placeholders skip the optimiser. */
export function Poster({ src, alt, className, priority, sizes = "100vw" }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      unoptimized={isSvg(src)}
      className={cn("object-cover", className)}
    />
  );
}
