import type { PlayableVideo } from "@/types/content";

/** Turns a YouTube / Vimeo URL (or bare id) into an autoplaying embed URL. */
export function embedUrl(video: Exclude<PlayableVideo, { type: "file" }>) {
  const raw = video.src.trim();

  if (video.type === "youtube") {
    const id =
      raw.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? raw;
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  }

  const id = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1] ?? raw;
  return `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
}

export const isSvg = (src: string) => src.toLowerCase().endsWith(".svg");
