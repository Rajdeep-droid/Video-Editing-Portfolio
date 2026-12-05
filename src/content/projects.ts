import type { Project } from "@/types/content";

/**
 * ────────────────────────────────────────────────────────────────
 *  SELECTED WORK — add, remove or reorder projects here.
 *  The order of this array is the order on the site.
 *
 *  Media conventions (all optional except thumbnail):
 *    thumbnail → /public/images/work/<slug>.jpg   (16:9 still)
 *    preview   → /public/videos/work/<slug>.mp4   (5–8s muted loop, ~1MB)
 *    video     → full piece: file, Vimeo or YouTube
 *
 *  All projects below are PLACEHOLDERS — replace with your real work.
 * ────────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    slug: "neon-monsoon",
    title: "Neon Monsoon",
    category: "Music Video",
    year: 2026,
    thumbnail: "/images/work/neon-monsoon.svg",
    preview: { mp4: "/videos/work/neon-monsoon.mp4" },
    video: { type: "file", src: { mp4: "/videos/work/neon-monsoon-full.mp4" } },
    summary: "Rain-soaked city nights cut to a 128 BPM pulse.",
    description:
      "A music video built around rhythm-first editing — every cut lands on the kick, every speed ramp rides the synth swell. Shot over two nights in the rain, the footage was graded into a palette of sodium orange and electric cyan.\n\nI handled the edit, speed ramps, VFX clean-up and the final colour grade, plus a set of vertical cut-downs for release week.",
    role: "Edit, Colour, VFX",
    client: "Independent artist",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  },
  {
    slug: "signal-noise",
    title: "Signal / Noise",
    category: "Brand Film",
    year: 2025,
    thumbnail: "/images/work/signal-noise.svg",
    preview: { mp4: "/videos/work/signal-noise.mp4" },
    summary: "A 60-second manifesto for a tech brand launch.",
    description:
      "A launch film about cutting through the noise — literally. The edit moves from chaotic, overlapping fragments to a single clean frame, mirroring the product story.\n\nDelivered as a 60s hero film, 15s and 6s social edits, and a motion toolkit the brand team still uses.",
    role: "Edit, Motion Design",
    client: "Tech startup",
    tools: ["Premiere Pro", "After Effects", "Cinema 4D"],
  },
  {
    slug: "kinetic-type-vol-2",
    title: "Kinetic Type Vol.2",
    category: "Motion Graphics",
    year: 2025,
    thumbnail: "/images/work/kinetic-type-vol-2.svg",
    preview: { mp4: "/videos/work/kinetic-type-vol-2.mp4" },
    summary: "Personal series exploring type as choreography.",
    description:
      "A personal study in kinetic typography — letters treated like dancers, each word with its own physics. Built entirely in After Effects with expressions-driven rigs so the system can be re-timed to any track.",
    role: "Design, Animation",
    client: "Personal",
    tools: ["After Effects", "Illustrator"],
  },
  {
    slug: "the-last-ferry",
    title: "The Last Ferry",
    category: "Short Film",
    year: 2024,
    thumbnail: "/images/work/the-last-ferry.svg",
    preview: { mp4: "/videos/work/the-last-ferry.mp4" },
    summary: "A quiet 12-minute drama, edited for silence.",
    description:
      "A 12-minute short about the last crossing of a river ferry before a new bridge opens. The challenge was restraint: long takes, held silences and an edit that lets the audience sit with the characters.\n\nEdit, sound design assembly and the festival deliverables.",
    role: "Editor",
    client: "Independent production",
    tools: ["DaVinci Resolve", "Audition"],
  },
  {
    slug: "synthetic-dreams",
    title: "Synthetic Dreams",
    category: "AI Video",
    year: 2026,
    thumbnail: "/images/work/synthetic-dreams.svg",
    preview: { mp4: "/videos/work/synthetic-dreams.mp4" },
    summary: "Generative imagery shaped by a human edit.",
    description:
      "An experiment in AI video generation — hundreds of generated shots, curated, composited and cut into a coherent dream sequence. The AI made the frames; the edit made the story.",
    role: "Direction, AI Generation, Edit",
    client: "Experimental",
    tools: ["Runway", "After Effects", "Premiere Pro"],
  },
  {
    slug: "pulse-athletics",
    title: "Pulse Athletics",
    category: "Commercial",
    year: 2024,
    thumbnail: "/images/work/pulse-athletics.svg",
    preview: { mp4: "/videos/work/pulse-athletics.mp4" },
    summary: "High-energy sportswear spot with graphic overlays.",
    description:
      "A 30-second sportswear commercial mixing fast-cut action with bold graphic overlays and tracked typography. Built for broadcast, then re-framed for vertical and square placements.",
    role: "Edit, Motion Graphics",
    client: "Sportswear brand",
    tools: ["Premiere Pro", "After Effects"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
