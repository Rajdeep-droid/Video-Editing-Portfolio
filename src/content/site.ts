import type { SiteConfig } from "@/types/content";

/**
 * ────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit everything about you here.
 *  Media lives in /public. Drop a file in with the same name as the
 *  path below and it shows up — missing videos fall back to the poster.
 *  Items marked PLACEHOLDER need your real details.
 * ────────────────────────────────────────────────────────────────
 */
export const site: SiteConfig = {
  name: "Rajdeep Dutta",
  shortName: "RD",
  role: "Video Editor / Motion Designer",
  headline: ["I make", "visuals", "move."],
  description:
    "Rajdeep Dutta is a video editor and motion designer crafting cinematic edits, kinetic typography and motion systems for brands, artists and filmmakers.",
  url: "https://rjportfolio-rd.vercel.app", // change if you add a custom domain

  email: "hello@rajdeepdutta.com", // PLACEHOLDER
  socials: [
    { label: "Instagram", href: "https://instagram.com/" }, // PLACEHOLDER
    { label: "LinkedIn", href: "https://www.linkedin.com/in/" }, // PLACEHOLDER
  ],
  resume: { href: "/resume.pdf", fileName: "Rajdeep-Dutta-Resume.pdf" }, // replace /public/resume.pdf

  heroVideo: {
    poster: "/images/hero-poster.svg",
    loop: { mp4: "/videos/hero.mp4", webm: undefined },
  },

  showreel: {
    year: 2026,
    duration: "02:14",
    poster: "/images/showreel-poster.svg",
    preview: { mp4: "/videos/showreel-preview.mp4" },
    // Self-hosted file, or swap to: { type: "vimeo", src: "https://vimeo.com/123456789" }
    //                         or: { type: "youtube", src: "https://youtu.be/XXXXXXXXXXX" }
    video: { type: "file", src: { mp4: "/videos/showreel.mp4" } },
  },

  about: {
    statement:
      "I'm Rajdeep — an editor and motion designer who treats every frame like a decision. I cut for rhythm, design for motion and build visuals that hold attention from the first frame to the last.",
    body:
      "From music videos and brand films to kinetic type and AI-assisted visuals, I work across the whole post pipeline — story, edit, motion, grade and delivery. I care about pacing more than presets, and about ideas that still feel good on the tenth watch.",
    portrait: "/images/portrait.svg",
    availability: "Available for freelance & collaborations",
    // PLACEHOLDER numbers — update to your own
    stats: [
      { value: "06+", label: "Years cutting" },
      { value: "150+", label: "Projects delivered" },
      { value: "40+", label: "Brands & artists" },
    ],
  },

  contact: {
    headline: ["Let's make", "something", "move."],
    prompt: "Have a project, a reel or a wild idea? Let's talk.",
  },
};
