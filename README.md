# Rajdeep Dutta — Portfolio

Next.js 16 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Lenis

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Editing content

All content is kept apart from the layout, in `src/content/`:

| File | What's in it |
|---|---|
| `site.ts` | Name, headline, email, socials, resume, hero video, showreel, about text, stats |
| `projects.ts` | Selected work. Array order = order on the site |
| `expertise.ts` | Expertise tracks |

Anything marked `PLACEHOLDER` needs your real details.

## Adding media

Drop files into `/public` using the paths from the content files. You don't need to change any code. A missing video just shows its poster.

| Media | Path | Recommended |
|---|---|---|
| Hero loop | `public/videos/hero.mp4` | 6–10s, 1280×720, H.264, muted, < 3 MB |
| Showreel preview | `public/videos/showreel-preview.mp4` | 6–10s loop, < 3 MB |
| Showreel (full) | `public/videos/showreel.mp4`, **or** a Vimeo/YouTube link in `site.ts` | Vimeo/YouTube is best for long files |
| Project thumbnail | `public/images/work/<slug>.jpg`, then update `thumbnail` | 1920×1080 still |
| Project hover preview | `public/videos/work/<slug>.mp4` | 5–8s, 854×480, ~1 MB |
| Portrait | `public/images/portrait.jpg`, then update `about.portrait` | 3:4 |
| Resume | `public/resume.pdf` | |

The placeholder artwork (SVGs and the placeholder resume) comes from `node scripts/generate-placeholders.mjs`.

Compress video with ffmpeg:

```powershell
ffmpeg -i input.mov -t 8 -vf "scale=854:-2,fps=24" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart output.mp4
```

## Structure

```
src/
  app/            layout, home page, /work/[slug] pages, 404
  content/        ← your content
  components/
    sections/     Hero, Showreel, SelectedWork, About, Expertise, Contact
    work/         HoverPreview, ProjectDetail
    media/        LazyVideo, VideoPlayer, VideoModal, PlayButton, Poster
    motion/       Reveal, MaskLines, RollText, ScrubWords, Magnetic, KineticWord
    ui/           Nav, Cursor, Grain, Preloader, SectionLabel, Footer
    providers/    SmoothScroll (Lenis ↔ ScrollTrigger), PageTransition
  lib/            gsap setup, scroll helpers, timecode, video helpers
```

Design tokens (colors, easing) live in `src/app/globals.css` under `@theme`.

## Fonts

The site uses Archivo (expanded width) for display, Inter Tight for body and JetBrains Mono for labels. All three load through `next/font/google`, so they're self-hosted at build time. To use Clash Display or another licensed font, add the files under `src/app/fonts/`, load them with `next/font/local` in `layout.tsx`, and point `--font-display` at them.

## Performance and accessibility

- Videos are created only when they come near the viewport, pause when off-screen, and are skipped for reduced-motion and Save-Data users.
- Hover previews load only the clip being hovered.
- `prefers-reduced-motion` turns off smooth scroll, pinning, parallax and grain motion. All content stays visible.
- The custom cursor and hover previews are mouse-only. Touch devices get inline previews instead.
