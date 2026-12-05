/** A short looping clip used for previews / backgrounds (muted, no controls). */
export type VideoSource = {
  /** H.264 MP4 — required, plays everywhere. e.g. "/videos/work/neon-monsoon.mp4" */
  mp4: string;
  /** Optional WebM/AV1 — smaller, used when the browser supports it. */
  webm?: string;
};

/** A full-length video with sound, opened in the player. */
export type PlayableVideo =
  | { type: "file"; src: VideoSource }
  | { type: "youtube"; src: string /* URL or 11-char id */ }
  | { type: "vimeo"; src: string /* URL or numeric id */ };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: number;
  /** Still frame / poster — 16:9, ideally 1920×1080 JPG/AVIF/WebP. */
  thumbnail: string;
  /** 5–8s muted loop shown on hover and in the project header. */
  preview?: VideoSource;
  /** Full video shown on the project page. */
  video?: PlayableVideo;
  /** One-liner used on the index. */
  summary: string;
  /** Long description — separate paragraphs with a blank line. */
  description: string;
  role?: string;
  client?: string;
  tools?: string[];
};

export type Expertise = {
  track: string;
  title: string;
  description: string;
  kind: "video" | "audio";
  /** Where the clip sits on the timeline, 0 → 1. */
  clip: { start: number; end: number };
};

export type SocialLink = { label: string; href: string };

export type SiteConfig = {
  name: string;
  shortName: string;
  role: string;
  headline: string[];
  description: string;
  url: string;
  email: string;
  socials: SocialLink[];
  resume: { href: string; fileName: string };
  heroVideo: { poster: string; loop?: VideoSource };
  showreel: { poster: string; preview?: VideoSource; video: PlayableVideo; duration: string; year: number };
  about: {
    statement: string;
    body: string;
    portrait: string;
    availability: string;
    stats: { value: string; label: string }[];
  };
  contact: { headline: string[]; prompt: string };
};
