// Generates lightweight placeholder artwork so the site looks finished
// before real media is added. Safe to re-run; it overwrites only the
// placeholder files listed below.  Usage: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const out = (p, data) => {
  const f = join(root, p);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, data);
  console.log("wrote", p);
};

// Small seeded PRNG so output is stable between runs.
function rng(seed) {
  let s = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

function frame({ id, a, b, c = "#ffffff", w = 1600, h = 900, streaks = 14, angle = -18 }) {
  const r = rng(id);
  const lines = Array.from({ length: streaks }, (_, i) => {
    const y = r() * h;
    const len = 300 + r() * 900;
    const x = -200 + r() * w;
    const th = 1 + r() * (i % 4 === 0 ? 16 : 4);
    const col = [a, b, c][i % 3];
    const op = (0.15 + r() * 0.55).toFixed(2);
    return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${len.toFixed(0)}" height="${th.toFixed(1)}" fill="url(#s-${i % 3})" opacity="${op}"/>`;
  }).join("");

  const ax = 0.2 + r() * 0.3, ay = 0.25 + r() * 0.4, bx = 0.55 + r() * 0.3, by = 0.4 + r() * 0.4;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
<defs>
  <radialGradient id="ga" cx="${ax}" cy="${ay}" r="0.55"><stop offset="0" stop-color="${a}" stop-opacity="0.85"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
  <radialGradient id="gb" cx="${bx}" cy="${by}" r="0.6"><stop offset="0" stop-color="${b}" stop-opacity="0.7"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.9"/></radialGradient>
  ${[a, b, c].map((col, i) => `<linearGradient id="s-${i}" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset="0.5" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient>`).join("")}
</defs>
<rect width="100%" height="100%" fill="#060608"/>
<rect width="100%" height="100%" fill="url(#ga)"/>
<rect width="100%" height="100%" fill="url(#gb)"/>
<g transform="rotate(${angle} ${w / 2} ${h / 2})" style="mix-blend-mode:screen">${lines}</g>
<rect width="100%" height="100%" fill="url(#vig)"/>
</svg>`;
}

const projects = [
  ["neon-monsoon", "#00c8ff", "#ff7a1a", -14],
  ["signal-noise", "#2d5bff", "#e9e9e9", 0],
  ["kinetic-type-vol-2", "#c6ff3d", "#2d5bff", -32],
  ["the-last-ferry", "#d89a4a", "#1b6b72", -4],
  ["synthetic-dreams", "#8a5cff", "#ff4fa3", -24],
  ["pulse-athletics", "#ff3b2f", "#f2f1ec", -38],
];

for (const [slug, a, b, angle] of projects) {
  out(`images/work/${slug}.svg`, frame({ id: slug, a, b, angle }));
}
out("images/hero-poster.svg", frame({ id: "hero", a: "#2d5bff", b: "#0d1a40", c: "#9db3ff", streaks: 22, angle: -10 }));
out("images/showreel-poster.svg", frame({ id: "reel", a: "#2d5bff", b: "#00c8ff", c: "#ffffff", streaks: 18, angle: -20 }));

// Portrait placeholder: silhouette with a blue rim light.
out(
  "images/portrait.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">
<defs>
  <radialGradient id="bg" cx="0.7" cy="0.25" r="0.9"><stop offset="0" stop-color="#2d5bff" stop-opacity="0.55"/><stop offset="1" stop-color="#060608" stop-opacity="0"/></radialGradient>
  <linearGradient id="rim" x1="1" x2="0"><stop offset="0" stop-color="#9db3ff"/><stop offset="0.25" stop-color="#2d5bff" stop-opacity="0.4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
</defs>
<rect width="100%" height="100%" fill="#060608"/>
<rect width="100%" height="100%" fill="url(#bg)"/>
<g fill="#0b0b0e" stroke="url(#rim)" stroke-width="4">
  <ellipse cx="450" cy="470" rx="165" ry="205"/>
  <path d="M120 1200 C130 930 260 820 450 805 C640 820 770 930 780 1200 Z"/>
  <rect x="385" y="640" width="130" height="190" rx="40"/>
</g>
</svg>`,
);

// App icon
out(
  "../src/app/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#050505"/><text x="32" y="42" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="26" fill="#f2f1ec">RD</text><circle cx="52" cy="14" r="4" fill="#2d5bff"/></svg>`,
);

// Placeholder one-page resume PDF.
function pdf(lines) {
  const text = lines
    .map((l, i) => `BT /F1 ${i === 0 ? 22 : 12} Tf 72 ${740 - i * (i === 0 ? 0 : 22) - (i ? 30 : 0)} Td (${l.replace(/[()\\]/g, "\\$&")}) Tj ET`)
    .join("\n");
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${Buffer.byteLength(text)} >>\nstream\n${text}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let body = "%PDF-1.4\n";
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(Buffer.byteLength(body));
    body += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = Buffer.byteLength(body);
  body += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  body += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return body;
}
out(
  "resume.pdf",
  pdf([
    "Rajdeep Dutta - Resume",
    "Video Editor / Motion Designer",
    "",
    "This is a placeholder file.",
    "Replace public/resume.pdf with your real resume.",
  ]),
);
