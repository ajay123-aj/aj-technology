/**
 * Generates a branded 1600×900 banner (SVG) for every starter blog post.
 *
 *   npm run banners:generate
 *
 * Reads titles from ./blogPosts.js and writes ./banners/<slug>.svg. `npm run seed:blogs` copies them
 * into the server's uploads folder (uploads/blog-banners/) — the same place admin uploads go.
 * Colours match each product's gradient in aj-technology-web/src/lib/products.ts (services: SERVICES in
 * aj-technology-web/src/lib/site.ts); icons are the same paths as aj-technology-web/src/components/Icon.tsx.
 */
const fs = require("fs");
const path = require("path");

const { BLOG_POSTS } = require("./blogPosts");

const OUT_DIR = path.join(__dirname, "banners");

const ICONS = {
  server: "M3 4h18v7H3zM3 13h18v7H3zM7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6",
  store: "M3 9l1.5-5h15L21 9M3 9h18M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M5 12v8h14v-8M10 20v-5h4v5",
  sprout: "M7 20h10M12 20v-9M12 11c0-3-2-6-7-6 0 4 3 6 7 6zM12 13c0-3 2-6 7-6 0 4-3 6-7 6z",
  mail: "M2 6a2 2 0 012-2h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2zM22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7",
  message: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2zM8 9h8M8 13h5",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  bot: "M3 11h18v10H3zM12 7a2 2 0 100-4 2 2 0 000 4zM12 7v4M8 16h.01M16 16h.01",
  cloud: "M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z",
  cpu: "M6 6h12v12H6zM9 9h6v6H9zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4",
};

/** Visual theme per post: label shown in the chip, gradient colours and icon. */
const THEMES = {
  "deploy-from-github-to-ubuntu-server": { label: "Aj Pilot", colors: ["#3b82f6", "#00e5ff"], icon: "server" },
  "agentless-server-management-aj-pilot": { label: "Aj Pilot", colors: ["#3b82f6", "#00e5ff"], icon: "server" },
  "get-your-business-online-in-one-day": { label: "Aj Smart Biz", colors: ["#f59e0b", "#f97316"], icon: "store" },
  "whats-included-499-business-website": { label: "Aj Smart Biz", colors: ["#f59e0b", "#f97316"], icon: "store" },
  "control-borewell-pump-from-phone": { label: "Aj Farm Pilot", colors: ["#84cc16", "#10b981"], icon: "sprout" },
  "farm-automation-without-internet": { label: "Aj Farm Pilot", colors: ["#84cc16", "#10b981"], icon: "sprout" },
  "design-responsive-email-templates-without-html": { label: "AJ Email Editor", colors: ["#a855f7", "#ec4899"], icon: "mail" },
  "reusable-email-templates-for-small-business": { label: "AJ Email Editor", colors: ["#a855f7", "#ec4899"], icon: "mail" },
  "customer-nurturing-coming-soon": { label: "Customer Nurturing", colors: ["#10b981", "#06b6d4"], icon: "message" },
  "what-is-an-automated-customer-journey": { label: "Customer Nurturing", colors: ["#10b981", "#06b6d4"], icon: "message" },
  "when-to-build-custom-saas-software": { label: "Custom SaaS", colors: ["#7b61ff", "#3b82f6"], icon: "code" },
  "automate-repetitive-tasks-with-ai": { label: "AI & Automation", colors: ["#ec4899", "#a855f7"], icon: "bot" },
  "devops-checklist-ci-cd-docker-monitoring": { label: "Cloud & DevOps", colors: ["#06b6d4", "#3b82f6"], icon: "cloud" },
  "how-we-build-iot-solutions": { label: "IoT Solutions", colors: ["#84cc16", "#10b981"], icon: "cpu" },
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Greedy word wrap using an average glyph width for a bold sans-serif. */
function wrap(text, fontSize, maxWidth, maxLines) {
  const maxChars = Math.floor(maxWidth / (fontSize * 0.54));
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = w;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s,.:;—-]+$/, "")}…`;
    return kept;
  }
  return lines;
}

function banner(post, theme) {
  const [c1, c2] = theme.colors;
  const W = 1600;
  const H = 900;
  // Shrink the title for long headlines so it fits in 4 lines.
  let fontSize = 76;
  let lines = wrap(post.title, fontSize, 900, 4);
  while (lines.length > 3 && fontSize > 60) {
    fontSize -= 4;
    lines = wrap(post.title, fontSize, 900, 4);
  }
  const lineH = Math.round(fontSize * 1.14);
  const blockH = lineH * lines.length;
  const titleTop = 450 - blockH / 2 + fontSize * 0.8;
  const chipW = Math.round(theme.label.length * 12.4 + 74);
  const tspans = lines
    .map((l, i) => `<tspan x="112" y="${Math.round(titleTop + i * lineH)}">${esc(l)}</tspan>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>${esc(post.title)}</title>
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#7C4DFF"/>
      <stop offset="0.55" stop-color="#3B64F6"/>
      <stop offset="1" stop-color="#06B6D4"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${c1}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${c1}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${c2}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${c2}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M56 0H0V56" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#060814" stop-opacity="0.85"/>
      <stop offset="0.6" stop-color="#060814" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#060814" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#060814"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <circle cx="1270" cy="300" r="560" fill="url(#glow1)"/>
  <circle cx="1450" cy="760" r="480" fill="url(#glow2)"/>
  <circle cx="160" cy="900" r="420" fill="url(#glow2)" opacity="0.5"/>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>

  <!-- Feature tile with icon -->
  <g transform="translate(1290 450) rotate(-8)">
    <rect x="-210" y="-210" width="420" height="420" rx="96" fill="url(#g)" opacity="0.18"/>
    <rect x="-170" y="-170" width="340" height="340" rx="80" fill="url(#g)"/>
    <rect x="-170" y="-170" width="340" height="340" rx="80" fill="#ffffff" opacity="0.08"/>
    <path transform="translate(-108 -108) scale(9)" d="${ICONS[theme.icon]}" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <circle cx="1060" cy="190" r="10" fill="${c2}" opacity="0.9"/>
  <circle cx="1530" cy="170" r="6" fill="#ffffff" opacity="0.5"/>
  <circle cx="1100" cy="740" r="7" fill="${c1}" opacity="0.8"/>

  <!-- Category chip -->
  <g transform="translate(112 132)">
    <rect width="${chipW}" height="52" rx="26" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.16"/>
    <circle cx="28" cy="26" r="7" fill="url(#g)"/>
    <text x="48" y="34" font-family="'Space Grotesk','Inter','Segoe UI',Arial,sans-serif" font-size="24" font-weight="600" fill="#E8ECF5">${esc(theme.label)}</text>
  </g>

  <!-- Title -->
  <text font-family="'Space Grotesk','Inter','Segoe UI',Arial,sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="-1.5" fill="#ffffff">${tspans}</text>
  <rect x="112" y="${Math.round(titleTop + (lines.length - 1) * lineH + 40)}" width="120" height="8" rx="4" fill="url(#g)"/>

  <!-- Brand footer -->
  <g transform="translate(112 752)">
    <g transform="scale(0.8125)">
      <rect width="64" height="64" rx="16" fill="url(#brand)"/>
      <g fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11.5 47 L24 17 L36.5 47 H38 a9.5 9.5 0 0 0 9.5 -9.5 V27"/>
        <path d="M17.5 37.5 H30.5"/>
      </g>
      <circle cx="47.5" cy="16.5" r="3.6" fill="#fff"/>
    </g>
    <text x="70" y="34" font-family="'Space Grotesk','Inter','Segoe UI',Arial,sans-serif" font-size="26" font-weight="700" fill="#ffffff">Aj Technology</text>
    <text x="272" y="34" font-family="'Inter','Segoe UI',Arial,sans-serif" font-size="22" fill="#949EB8">ajtechhub.com/blog</text>
  </g>
</svg>
`;
}

fs.mkdirSync(OUT_DIR, { recursive: true });
let count = 0;
for (const post of BLOG_POSTS) {
  const theme = THEMES[post.slug];
  if (!theme) {
    console.warn(`  ! no theme for ${post.slug} — skipped`);
    continue;
  }
  fs.writeFileSync(path.join(OUT_DIR, `${post.slug}.svg`), banner(post, theme));
  count += 1;
  console.log(`  + src/seed/banners/${post.slug}.svg`);
}
console.log(`\n${count} banners written.`);
