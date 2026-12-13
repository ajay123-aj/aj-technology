/**
 * Generates the starter blog banners (1600×900) for every post in ./blogPosts.js.
 *
 *   npm run banners:generate
 *
 * 1. Writes an SVG design per post to ./banners/svg/<slug>.svg
 * 2. Renders each to ./banners/<slug>.png with headless Microsoft Edge / Chrome (if found)
 *
 * `npm run seed:blogs` copies the PNGs into uploads/blog-banners/ — the folder admin uploads use.
 * Colours match each product's gradient in aj-technology-web/src/lib/products.ts (services: SERVICES
 * in aj-technology-web/src/lib/site.ts).
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const { BLOG_POSTS } = require("./blogPosts");

const OUT_DIR = path.join(__dirname, "banners");
const SVG_DIR = path.join(OUT_DIR, "svg");
const W = 1600;
const H = 900;
const FONT = "'Segoe UI','Inter','Helvetica Neue',Arial,sans-serif";

/** Visual theme per post: chip label, gradient [from, to], illustration. */
const THEMES = {
  "deploy-from-github-to-ubuntu-server": { label: "Aj Pilot", colors: ["#2563eb", "#06b6d4"], art: "deploy" },
  "agentless-server-management-aj-pilot": { label: "Aj Pilot", colors: ["#1d4ed8", "#0ea5e9"], art: "servers" },
  "get-your-business-online-in-one-day": { label: "Aj Smart Biz", colors: ["#f59e0b", "#ea580c"], art: "website" },
  "whats-included-499-business-website": { label: "Aj Smart Biz", colors: ["#f97316", "#e11d48"], art: "pricing" },
  "control-borewell-pump-from-phone": { label: "Aj Farm Pilot", colors: ["#65a30d", "#059669"], art: "pump" },
  "farm-automation-without-internet": { label: "Aj Farm Pilot", colors: ["#15803d", "#0d9488"], art: "offline" },
  "design-responsive-email-templates-without-html": { label: "AJ Email Editor", colors: ["#9333ea", "#db2777"], art: "email" },
  "reusable-email-templates-for-small-business": { label: "AJ Email Editor", colors: ["#7c3aed", "#c026d3"], art: "templates" },
  "customer-nurturing-coming-soon": { label: "Customer Nurturing", colors: ["#059669", "#0891b2"], art: "channels" },
  "what-is-an-automated-customer-journey": { label: "Customer Nurturing", colors: ["#0d9488", "#2563eb"], art: "journey" },
  "when-to-build-custom-saas-software": { label: "Custom SaaS", colors: ["#6d28d9", "#2563eb"], art: "dashboard" },
  "automate-repetitive-tasks-with-ai": { label: "AI & Automation", colors: ["#db2777", "#7c3aed"], art: "ai" },
  "devops-checklist-ci-cd-docker-monitoring": { label: "Cloud & DevOps", colors: ["#0891b2", "#4f46e5"], art: "pipeline" },
  "how-we-build-iot-solutions": { label: "IoT Solutions", colors: ["#16a34a", "#0284c7"], art: "iot" },
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrap(text, fontSize, maxWidth, maxLines) {
  const maxChars = Math.floor(maxWidth / (fontSize * 0.53));
  const lines = [];
  let line = "";
  for (const w of text.split(/\s+/)) {
    const next = line ? `${line} ${w}` : w;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s,.:;—-]+$/, "")}…`;
    return kept;
  }
  return lines;
}

// ---------------------------------------------------------------- building blocks
const card = (x, y, w, h, r = 28, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#ffffff" filter="url(#shadow)" ${extra}/>`;
const bar = (x, y, w, h, fill, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r ?? h / 2}" fill="${fill}"/>`;
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const txt = (x, y, s, size, fill, weight = 600, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const check = (cx, cy, c) =>
  `${dot(cx, cy, 15, c)}<path d="M${cx - 7} ${cy} l5 5 l9 -10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Window with traffic-light dots and a title. */
const windowFrame = (x, y, w, h, title, c) =>
  `${card(x, y, w, h)}${dot(x + 34, y + 34, 8, "#f87171")}${dot(x + 60, y + 34, 8, "#fbbf24")}${dot(x + 86, y + 34, 8, "#34d399")}${
    title ? txt(x + w / 2, y + 41, title, 20, "#64748b", 600, "middle") : ""
  }<line x1="${x}" y1="${y + 66}" x2="${x + w}" y2="${y + 66}" stroke="#e2e8f0" stroke-width="2"/>${c || ""}`;

// ---------------------------------------------------------------- illustrations (right half, ~ x 860–1520)
const ART = {
  deploy: (a, b) => `
    ${windowFrame(880, 210, 600, 400, "deploy · main")}
    ${[["$ git push origin main", "#0f172a"], ["→ Detected Next.js", "#475569"], ["→ Building… done in 38s", "#475569"], ["→ Nginx + SSL configured", "#475569"]]
      .map(([s, f], i) => txt(918, 330 + i * 52, s, 24, f, i ? 500 : 700))
      .join("")}
    ${bar(918, 530, 220, 46, a, 23)}${txt(1028, 561, "Live ✓", 22, "#fff", 700, "middle")}
    ${card(1290, 560, 230, 150, 24)}${txt(1405, 615, "Deploys", 20, "#64748b", 600, "middle")}${txt(1405, 672, "on push", 34, b, 800, "middle")}`,
  servers: (a, b) => `
    ${[0, 1, 2]
      .map(
        (i) => `${card(900, 200 + i * 150, 520, 120, 26)}${dot(950, 260 + i * 150, 12, i === 1 ? b : a)}
      ${bar(985, 248 + i * 150, 190, 22, "#e2e8f0")}${bar(985, 280 + i * 150, 120, 14, "#f1f5f9")}
      ${bar(1260, 246 + i * 150, 120, 30, i === 1 ? b : a, 15)}${txt(1320, 268 + i * 150, ["MySQL", "Redis", "MongoDB"][i], 18, "#fff", 700, "middle")}`
      )
      .join("")}
    ${card(1310, 640, 220, 110, 24)}${txt(1420, 685, "Agents", 20, "#64748b", 600, "middle")}${txt(1420, 728, "0", 40, a, 800, "middle")}`,
  website: (a, b) => `
    ${windowFrame(870, 190, 620, 470, "yourbusiness.in")}
    ${bar(910, 290, 540, 150, a, 18)}${txt(940, 360, "Your Business", 38, "#fff", 800)}${txt(940, 402, "Open today · 10am–8pm", 22, "#ffffff", 500)}
    ${[0, 1, 2].map((i) => `${bar(910 + i * 184, 465, 170, 110, "#f1f5f9", 14)}${bar(930 + i * 184, 545, 100, 14, "#cbd5e1")}`).join("")}
    ${card(1330, 610, 200, 120, 60)}${dot(1390, 670, 30, "#22c55e")}<path d="M1378 672 l8 8 l16 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${txt(1460, 680, "Live", 26, "#0f172a", 800, "middle")}`,
  pricing: (a, b) => `
    ${card(900, 180, 560, 540, 32)}
    ${txt(1180, 270, "Starter", 30, "#334155", 700, "middle")}
    ${txt(1180, 360, "₹499", 84, a, 800, "middle")}${txt(1180, 400, "per month · all in", 22, "#64748b", 500, "middle")}
    ${["Hosting & SSL", "Daily backups", "Unlimited edits", "WhatsApp support"].map((s, i) => `${check(980, 460 + i * 56, b)}${txt(1012, 469 + i * 56, s, 26, "#0f172a", 600)}`).join("")}`,
  pump: (a, b) => `
    <rect x="1010" y="150" width="330" height="620" rx="52" fill="#0f172a" filter="url(#shadow)"/>
    <rect x="1026" y="166" width="298" height="588" rx="40" fill="#ffffff"/>
    ${txt(1175, 230, "My Farm", 26, "#0f172a", 800, "middle")}
    ${txt(1060, 300, "Tank level", 20, "#64748b", 600)}
    <rect x="1060" y="316" width="230" height="130" rx="18" fill="#f1f5f9"/><rect x="1060" y="361" width="230" height="85" rx="18" fill="${b}" opacity="0.85"/>${txt(1175, 410, "68%", 36, "#fff", 800, "middle")}
    ${["Borewell pump", "Drip line", "Lights"].map((s, i) => `${txt(1060, 506 + i * 74, s, 22, "#0f172a", 600)}<rect x="1222" y="${484 + i * 74}" width="68" height="36" rx="18" fill="${i === 2 ? "#cbd5e1" : a}"/>${dot(i === 2 ? 1240 : 1272, 502 + i * 74, 14, "#fff")}`).join("")}
    ${card(1360, 560, 190, 120, 24)}${txt(1455, 607, "Soil", 20, "#64748b", 600, "middle")}${txt(1455, 655, "Moist", 30, b, 800, "middle")}`,
  offline: (a, b) => `
    ${card(900, 200, 560, 470, 32)}
    <g transform="translate(1180 330)" fill="none" stroke="#cbd5e1" stroke-width="12" stroke-linecap="round">
      <path d="M-90 -10 a130 130 0 0 1 180 0"/><path d="M-55 25 a80 80 0 0 1 110 0"/><path d="M-20 60 a30 30 0 0 1 40 0"/>
      <line x1="-110" y1="-60" x2="110" y2="100" stroke="#f87171"/>
    </g>
    ${txt(1180, 480, "No internet?", 34, "#0f172a", 800, "middle")}${txt(1180, 520, "Schedules keep running on the board", 22, "#64748b", 500, "middle")}
    ${bar(990, 560, 380, 54, a, 27)}${txt(1180, 595, "⚡ Power-cut alert sent", 22, "#fff", 700, "middle")}`,
  email: (a, b) => `
    ${card(880, 170, 300, 560, 26)}
    ${["Text", "Image", "Button", "Columns", "Divider"].map((s, i) => `${bar(910, 220 + i * 96, 240, 74, "#f1f5f9", 14)}${bar(930, 247 + i * 96, 40, 20, i % 2 ? b : a, 6)}${txt(990, 265 + i * 96, s, 22, "#334155", 600)}`).join("")}
    ${card(1210, 210, 330, 480, 26)}${bar(1240, 240, 270, 120, a, 14)}${bar(1240, 385, 220, 18, "#cbd5e1")}${bar(1240, 418, 250, 14, "#e2e8f0")}${bar(1240, 444, 200, 14, "#e2e8f0")}
    ${bar(1240, 490, 150, 48, b, 24)}${txt(1315, 521, "Shop now", 18, "#fff", 700, "middle")}${bar(1240, 570, 270, 90, "#f8fafc", 12)}`,
  templates: (a, b) => `
    ${["Welcome", "Newsletter", "Offer", "Confirmation", "Reminder"]
      .map((s, i) => {
        const x = 900 + (i % 3) * 210 + (i > 2 ? 105 : 0);
        const y = 190 + (i > 2 ? 270 : 0);
        return `${card(x, y, 190, 240, 22)}${bar(x + 18, y + 18, 154, 96, i % 2 ? b : a, 12)}${bar(x + 18, y + 134, 120, 14, "#cbd5e1")}${bar(x + 18, y + 158, 150, 10, "#e2e8f0")}${txt(x + 95, y + 214, s, 19, "#334155", 700, "middle")}`;
      })
      .join("")}`,
  channels: (a, b) => `
    ${[["SMS", "Your order has shipped 🚚", a, 0], ["WhatsApp", "Hi! Your appointment is tomorrow", "#22c55e", 1], ["Push", "Your cart is waiting 🛒", b, 2], ["In-app", "New offer unlocked", a, 3]]
      .map(([t, s, c, i]) => `${card(900 + (i % 2) * 70, 175 + i * 140, 520, 110, 55)}${dot(960 + (i % 2) * 70, 230 + i * 140, 28, c)}${txt(1008 + (i % 2) * 70, 220 + i * 140, t, 20, "#64748b", 700)}${txt(1008 + (i % 2) * 70, 254 + i * 140, s, 24, "#0f172a", 600)}`)
      .join("")}`,
  journey: (a, b) => {
    const steps = [["Sign-up", a], ["Wait 1 day", "#94a3b8"], ["WhatsApp", "#22c55e"], ["Bought?", b], ["Offer SMS", a]];
    return `${card(880, 170, 640, 560, 32)}
      ${steps
        .map(([s, c], i) => {
          const y = 215 + i * 100;
          return `${i ? `<line x1="1200" y1="${y - 36}" x2="1200" y2="${y}" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="8 8"/>` : ""}${bar(1030, y, 340, 64, c, 32)}${txt(1200, y + 41, s, 24, "#fff", 700, "middle")}`;
        })
        .join("")}`;
  },
  dashboard: (a, b) => `
    ${windowFrame(870, 190, 640, 480, "portal.yourcompany.com")}
    ${bar(900, 286, 150, 360, "#f8fafc", 14)}${[0, 1, 2, 3].map((i) => bar(920, 312 + i * 56, 110, 16, i ? "#e2e8f0" : a)).join("")}
    ${[0, 1, 2].map((i) => `${bar(1075 + i * 140, 286, 125, 90, "#f1f5f9", 14)}${txt(1095 + i * 140, 344, ["128", "₹4.2L", "96%"][i], 28, i === 1 ? b : a, 800)}`).join("")}
    ${[110, 160, 90, 190, 140, 220, 175].map((h, i) => bar(1090 + i * 56, 640 - h, 36, h, i % 2 ? b : a, 8)).join("")}`,
  ai: (a, b) => `
    ${card(900, 200, 560, 160, 30)}${txt(940, 262, "Customer", 20, "#64748b", 700)}${txt(940, 306, "Do you deliver to Surat?", 28, "#0f172a", 600)}
    ${card(980, 400, 540, 200, 30)}${dot(1035, 455, 26, a)}<path d="M1035 441 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#fff"/>${txt(1078, 463, "AI assistant", 20, "#64748b", 700)}${txt(1020, 520, "Yes! Delivery to Surat takes", 26, "#0f172a", 600)}${txt(1020, 558, "2 days. Want me to place it?", 26, "#0f172a", 600)}
    ${card(1240, 640, 250, 90, 45)}${check(1290, 685, b)}${txt(1395, 694, "Auto-replied", 22, "#0f172a", 700, "middle")}`,
  pipeline: (a, b) => {
    const steps = ["Commit", "Build", "Test", "Docker", "Deploy"];
    return `${card(870, 230, 660, 300, 32)}
      ${steps
        .map((s, i) => {
          const cx = 935 + i * 132;
          return `${i ? `<line x1="${cx - 104}" y1="340" x2="${cx - 28}" y2="340" stroke="${a}" stroke-width="5"/>` : ""}${check(cx, 340, i === 4 ? b : a).replace(/r="15"/, 'r="28"').replace(/stroke-width="3.5"/, 'stroke-width="5"')}${txt(cx, 410, s, 21, "#334155", 700, "middle")}`;
        })
        .join("")}
      ${txt(1200, 480, "All checks passed · 2m 14s", 24, "#64748b", 600, "middle")}
      ${card(960, 580, 480, 140, 28)}${txt(1000, 632, "CPU", 20, "#64748b", 700)}${bar(1000, 650, 390, 16, "#e2e8f0")}${bar(1000, 650, 160, 16, a)}${txt(1000, 700, "Memory", 20, "#64748b", 700)}${bar(1100, 686, 290, 16, "#e2e8f0")}${bar(1100, 686, 170, 16, b)}`;
  },
  iot: (a, b) => `
    ${card(880, 300, 260, 260, 30)}
    <rect x="950" y="370" width="120" height="120" rx="14" fill="${a}"/><rect x="980" y="400" width="60" height="60" rx="8" fill="#ffffff" opacity="0.9"/>
    ${[0, 1, 2].map((i) => `<line x1="${975 + i * 35}" y1="350" x2="${975 + i * 35}" y2="370" stroke="${a}" stroke-width="6"/><line x1="${975 + i * 35}" y1="490" x2="${975 + i * 35}" y2="510" stroke="${a}" stroke-width="6"/>`).join("")}
    ${txt(1010, 540, "ESP32", 22, "#334155", 700, "middle")}
    <path d="M1150 430 C1210 430 1210 330 1270 330" fill="none" stroke="#ffffff" stroke-width="5" stroke-dasharray="10 10"/>
    <path d="M1150 430 C1210 430 1210 530 1270 530" fill="none" stroke="#ffffff" stroke-width="5" stroke-dasharray="10 10"/>
    ${card(1270, 250, 260, 160, 26)}${txt(1300, 300, "Temperature", 20, "#64748b", 700)}${txt(1300, 360, "24.6°C", 40, a, 800)}
    ${card(1270, 450, 260, 160, 26)}${txt(1300, 500, "Level", 20, "#64748b", 700)}${bar(1300, 525, 200, 22, "#e2e8f0")}${bar(1300, 525, 140, 22, b)}${txt(1300, 585, "70%", 26, "#0f172a", 800)}`,
};

function banner(post, theme) {
  const [c1, c2] = theme.colors;
  let fontSize = 68;
  let lines = wrap(post.title, fontSize, 700, 4);
  while (lines.length > 3 && fontSize > 54) {
    fontSize -= 4;
    lines = wrap(post.title, fontSize, 700, 4);
  }
  const lineH = Math.round(fontSize * 1.16);
  const titleTop = 470 - (lineH * lines.length) / 2 + fontSize * 0.8;
  const chipW = Math.round(theme.label.length * 12.2 + 66);
  const tspans = lines.map((l, i) => `<tspan x="100" y="${Math.round(titleTop + i * lineH)}">${esc(l)}</tspan>`).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>${esc(post.title)}</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="shine" cx="0.15" cy="0.1" r="0.8">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#7C4DFF"/><stop offset="0.55" stop-color="#3B64F6"/><stop offset="1" stop-color="#06B6D4"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#0f172a" flood-opacity="0.28"/>
    </filter>
    <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="2" fill="#ffffff" fill-opacity="0.13"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <rect width="${W}" height="${H}" fill="url(#shine)"/>
  <circle cx="1480" cy="-40" r="300" fill="#ffffff" opacity="0.08"/>
  <circle cx="1240" cy="980" r="360" fill="#ffffff" opacity="0.07"/>

  <g>${ART[theme.art](c1, c2)}</g>

  <!-- Label -->
  <g transform="translate(100 120)">
    <rect width="${chipW}" height="50" rx="25" fill="#ffffff"/>
    <circle cx="26" cy="25" r="8" fill="url(#bg)"/>
    <text x="44" y="33" font-family="${FONT}" font-size="22" font-weight="700" fill="#0f172a">${esc(theme.label)}</text>
  </g>

  <!-- Title -->
  <text font-family="${FONT}" font-size="${fontSize}" font-weight="800" letter-spacing="-1.2" fill="#ffffff">${tspans}</text>

  <!-- Brand -->
  <g transform="translate(100 752)">
    <rect x="-6" y="-6" width="64" height="64" rx="17" fill="#ffffff" opacity="0.95"/>
    <g transform="scale(0.8125)">
      <rect width="64" height="64" rx="16" fill="url(#brand)"/>
      <g fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11.5 47 L24 17 L36.5 47 H38 a9.5 9.5 0 0 0 9.5 -9.5 V27"/><path d="M17.5 37.5 H30.5"/>
      </g>
      <circle cx="47.5" cy="16.5" r="3.6" fill="#fff"/>
    </g>
    <text x="76" y="34" font-family="${FONT}" font-size="26" font-weight="800" fill="#ffffff">Aj Technology</text>
    <text x="306" y="34" font-family="${FONT}" font-size="22" font-weight="500" fill="#ffffff" fill-opacity="0.8">ajtechhub.com/blog</text>
  </g>
</svg>
`;
}

function findBrowser() {
  const candidates = [
    process.env.BANNER_BROWSER,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
}

function main() {
  fs.mkdirSync(SVG_DIR, { recursive: true });
  const browser = findBrowser();
  if (!browser) console.warn("No Edge/Chrome found — writing SVGs only (set BANNER_BROWSER to render PNGs).");
  let count = 0;
  for (const post of BLOG_POSTS) {
    const theme = THEMES[post.slug];
    if (!theme) {
      console.warn(`  ! no theme for ${post.slug} — skipped`);
      continue;
    }
    const svgPath = path.join(SVG_DIR, `${post.slug}.svg`);
    fs.writeFileSync(svgPath, banner(post, theme));
    if (browser) {
      const pngPath = path.join(OUT_DIR, `${post.slug}.png`);
      execFileSync(
        browser,
        [
          "--headless=new",
          "--disable-gpu",
          "--hide-scrollbars",
          "--force-device-scale-factor=1",
          `--window-size=${W},${H}`,
          `--screenshot=${pngPath}`,
          `file:///${svgPath.replace(/\\/g, "/")}`,
        ],
        { stdio: "ignore" }
      );
    }
    count += 1;
    console.log(`  + ${post.slug}${browser ? ".png" : ".svg"}`);
  }
  console.log(`\n${count} banners generated in src/seed/banners/.`);
}

main();
