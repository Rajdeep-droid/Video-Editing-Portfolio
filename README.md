# ✦ Rajdeep Dutta — Personal Portfolio

<img width="1834" height="845" alt="image" src="https://github.com/user-attachments/assets/d0113dcd-8469-4acf-9650-6bd51e250b36" />

A modern, interactive, and motion-driven personal portfolio showcasing my creative work, projects, technical expertise, and experience.

Built with **Next.js 16**, **TypeScript**, and **Tailwind CSS 4**, featuring immersive animations, smooth scrolling, and cinematic transitions.

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
</p>

---

## 🚀 Live Portfolio

🌐 **[Visit My Portfolio](https://rjportfolio-rd.vercel.app/)**

---

## ✨ Key Features

- **Modern UI/UX** — Clean layouts, bold typography, and minimalist aesthetics.
- **Smooth Scrolling** — Lenis-powered scrolling experience.
- **Advanced Animations** — GSAP, ScrollTrigger, and Framer Motion.
- **Interactive Elements** — Magnetic interactions, custom cursor, and kinetic typography.
- **Project Showcase** — Dedicated project pages with video previews.
- **Responsive Design** — Optimized for desktop, tablet, and mobile.
- **Performance Focused** — Lazy-loaded videos and optimized media handling.
- **Accessibility** — Respects reduced-motion and data-saving preferences.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| GSAP | Advanced animations |
| ScrollTrigger | Scroll-based animations |
| Framer Motion | UI transitions |
| Lenis | Smooth scrolling |
| React | UI development |

---

## ⚡ Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Rajdeep-droid/my-portfolio.git
```

**2. Navigate to the project directory**

```bash
cd my-portfolio
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
```

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── home page
│   ├── work/[slug]/
│   └── 404
│
├── content/
│   ├── site.ts
│   ├── projects.ts
│   └── expertise.ts
│
├── components/
│   ├── sections/
│   ├── work/
│   ├── media/
│   ├── motion/
│   ├── ui/
│   └── providers/
│
└── lib/
    ├── gsap setup
    ├── scroll helpers
    ├── timecode
    └── video helpers

public/
├── images/
├── videos/
└── resume.pdf
```

---

## ✏️ Customizing Content

All website content is separated from the UI components and maintained inside `src/content/`.

| File | Description |
|---|---|
| `site.ts` | Personal information, headline, email, social links, resume, hero video, showreel, about section, and statistics. |
| `projects.ts` | Selected projects and their respective details. |
| `expertise.ts` | Skills and expertise categories. |

**Note:** Replace all `PLACEHOLDER` values with your actual information.

The order of projects in `projects.ts` determines their display order on the website.

---

## 🎬 Adding Media & Assets

Place your media files inside the `public/` directory.

| Asset | File Path | Recommended Format |
|---|---|---|
| Hero Video | `public/videos/hero.mp4` | 6–10 seconds, 1280×720 |
| Showreel Preview | `public/videos/showreel-preview.mp4` | 6–10 seconds |
| Full Showreel | `public/videos/showreel.mp4` | MP4 or Vimeo/YouTube |
| Project Thumbnail | `public/images/work/<slug>.jpg` | 1920×1080 |
| Project Preview | `public/videos/work/<slug>.mp4` | 5–8 seconds |
| Portrait | `public/images/portrait.jpg` | 3:4 aspect ratio |
| Resume | `public/resume.pdf` | PDF |

Missing videos automatically fall back to their poster images.

Placeholder artwork and resume assets can be generated using:

```bash
node scripts/generate-placeholders.mjs
```

### Video Optimization

For optimized video previews, use FFmpeg:

```bash
ffmpeg -i input.mov -t 8 -vf "scale=854:-2,fps=24" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart output.mp4
```

---

## 🔤 Typography & Design System

The portfolio uses three carefully selected typefaces:

- **Archivo** — Display typography.
- **Inter Tight** — Body text.
- **JetBrains Mono** — Labels and technical details.

Fonts are loaded using `next/font/google` and self-hosted during the production build.

Design tokens, including colors and easing configurations, are maintained in:

```text
src/app/globals.css
```

---

## ⚡ Performance & Accessibility

- Videos load only when approaching the viewport.
- Off-screen videos automatically pause.
- Hover previews load only when needed.
- Reduced-motion preferences disable smooth scrolling, pinning, parallax, and animated grain.
- Save-Data preferences are respected.
- Touch devices receive mobile-friendly interactions.
- All primary content remains accessible without motion effects.

---

## 🤖 Development

This portfolio was developed with assistance from **Claude Code**, combining AI-assisted development with custom design decisions, implementation, and refinement.

---

## 📬 Connect With Me

**Rajdeep Dutta**

- 🌐 Portfolio: https://rjportfolio-rd.vercel.app/
- 💻 GitHub: https://github.com/Rajdeep-droid
- 💼 LinkedIn: [LinkedIn Profile](https://linkedin.com/)
- 📧 Email: [Your Email]

---

<p align="center">
  Designed & Developed with ❤️ by <b>Rajdeep Dutta</b>
  <br/>
  <sub>Creative Thinking × Technology × Motion</sub>
</p>
