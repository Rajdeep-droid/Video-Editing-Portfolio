import type { Expertise } from "@/types/content";

/** Expertise, shown as tracks on an editing timeline. */
export const expertise: Expertise[] = [
  {
    track: "V1",
    title: "Video Editing",
    description: "Story, pacing and rhythm — from rough cut to final delivery.",
    kind: "video",
    clip: { start: 0.0, end: 0.92 },
  },
  {
    track: "V2",
    title: "Motion Graphics",
    description: "Kinetic type, titles, transitions and animated systems.",
    kind: "video",
    clip: { start: 0.1, end: 0.86 },
  },
  {
    track: "V3",
    title: "Visual Storytelling",
    description: "Structuring ideas so every frame earns its place.",
    kind: "video",
    clip: { start: 0.2, end: 0.98 },
  },
  {
    track: "V4",
    title: "Graphic Design",
    description: "Thumbnails, key art, layouts and brand-ready assets.",
    kind: "video",
    clip: { start: 0.28, end: 0.9 },
  },
  {
    track: "A1",
    title: "AI Video Generation",
    description: "Generative footage, curated and composited with intent.",
    kind: "audio",
    clip: { start: 0.36, end: 1 },
  },
];
