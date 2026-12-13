import type { IconName } from "@/components/Icon";

export type ProductStatus = "live" | "coming-soon" | "new";

export type ProductCategory = "Marketing" | "Customer Engagement" | "Websites" | "DevOps" | "IoT & AgriTech";

export interface ProductFeature {
  title: string;
  text: string;
  icon: IconName;
}

export interface ProductPlan {
  name: string;
  price: string;
  period?: string;
  note?: string;
  items: string[];
  popular?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  status: ProductStatus;
  icon: IconName;
  /** Two hex colours used for the product's gradient. */
  colors: [string, string];
  /** RGB triplet for spotlight glow. */
  glow: string;
  url: string;
  tagline: string;
  summary: string;
  /** One-line pitch used in the home slider (keep under ~110 characters). */
  pitch: string;
  description: string;
  audience: string[];
  stats: { value: string; label: string }[];
  features: ProductFeature[];
  plans?: ProductPlan[];
  pricingNote: string;
  startingPrice?: string;
  ctaLabel: string;
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string; keywords: string[] };
}

export const PRODUCTS: Product[] = [
  {
    slug: "aj-pilot",
    name: "Aj Pilot",
    category: "DevOps",
    status: "live",
    icon: "server",
    colors: ["#3b82f6", "#00e5ff"],
    glow: "0 229 255",
    url: "https://pilot.ajtechhub.com/",
    tagline: "Autopilot for your Ubuntu servers.",
    summary:
      "Deploy apps from GitHub or GitLab, run Docker and databases, and connect domains with free SSL — all from one panel, with zero agents on your servers.",
    pitch: "Deploy from GitHub or GitLab, run Docker and databases, and add domains with free SSL — from one panel.",
    description:
      "Aj Pilot is a control panel for your own Ubuntu servers. It connects over SSH with no agent to install, detects your framework, deploys on every push or merge, and puts your app on a domain with Nginx and free Let's Encrypt SSL or a Cloudflare Zero Trust tunnel. Agencies, startups, freelancers and IT teams get a Vercel-style workflow on infrastructure they already own.",
    audience: ["Agencies", "Startups", "Freelancers", "IT & DevOps teams"],
    stats: [
      { value: "0", label: "agents on your servers" },
      { value: "7", label: "frameworks auto-detected" },
      { value: "8", label: "one-click services" },
      { value: "AES-256", label: "on every secret" },
    ],
    features: [
      { icon: "git", title: "Auto-deploy on push", text: "Connect GitHub or GitLab and ship every merge or push, per branch — no manual SSH sessions." },
      { icon: "cpu", title: "Framework detection", text: "Next.js, NestJS, Nuxt, Angular, React, Vue, Vite, Node.js and static sites are detected and built automatically." },
      { icon: "database", title: "One-click Docker & databases", text: "Spin up MySQL, PostgreSQL, MongoDB, Redis or Elasticsearch in a click and manage connections in one place." },
      { icon: "lock", title: "Encrypted environments", text: "Named environments with AES-256 encrypted secrets, plus server users and SSH key management." },
      { icon: "globe", title: "Domains with free SSL", text: "Point a domain and get Nginx plus Let's Encrypt SSL, or publish privately through Cloudflare tunnels." },
      { icon: "activity", title: "Live monitoring & audit", text: "Watch server health live, run CI runners, and keep a full activity log with admin, editor and viewer roles." },
    ],
    plans: [
      { name: "Free", price: "₹0", note: "Valid for 30 days", items: ["1 server", "1 app", "1 team member", "1 database connection", "1 domain"] },
      { name: "Starter", price: "₹499", period: "/month", note: "or ₹4,990 / year", popular: true, items: ["Up to 5 servers", "20 apps", "5 team members", "5 database connections", "10 domains", "CI runners", "Email support"] },
      { name: "Unlimited", price: "₹999", period: "/month", note: "or ₹9,990 / year", items: ["Unlimited servers & apps", "Unlimited team members", "Unlimited databases & domains", "CI runners", "Priority support"] },
    ],
    pricingNote: "Start free on one server. Upgrade when your team grows.",
    startingPrice: "Free to start",
    ctaLabel: "Launch Aj Pilot",
    faqs: [
      { q: "Do I need to install an agent on my server?", a: "No. Aj Pilot connects to your Ubuntu server over SSH, so nothing extra runs on your machine." },
      { q: "Which frameworks can it deploy?", a: "Next.js, NestJS, Nuxt, Angular, React, Vue, Vite, Node.js and static sites are detected automatically. Docker workloads and databases are supported too." },
      { q: "Is there a free plan?", a: "Yes — the Free plan covers one server, one app and one domain for 30 days, so you can try the full deploy flow." },
    ],
    seo: {
      title: "Aj Pilot — Ubuntu Server Control Panel & App Deployment",
      description:
        "Aj Pilot is an agentless control panel for Ubuntu servers. Auto-deploy from GitHub or GitLab, run Docker and databases, connect domains with free SSL. Free plan available.",
      keywords: ["server control panel", "deploy from GitHub", "Ubuntu deployment tool", "self-hosted Vercel alternative", "Docker database panel", "free SSL Nginx"],
    },
  },
  {
    slug: "aj-smart-biz",
    name: "Aj Smart Biz",
    category: "Websites",
    status: "live",
    icon: "store",
    colors: ["#f59e0b", "#f97316"],
    glow: "249 115 22",
    url: "https://smart-biz.ajtechhub.com/",
    tagline: "Your business, online by tomorrow.",
    summary:
      "A professional business website on your own domain, live in one working day — hosting, SSL, backups and unlimited edits included in one monthly recharge.",
    pitch: "A professional website on your own domain in one working day — hosting, SSL, backups and edits included.",
    description:
      "Aj Smart Biz builds your business website and gives you a simple dashboard to run it. Domain, DNS, hosting, uptime, SSL, security, daily backups, edits and WhatsApp support are all handled for one monthly recharge — no setup fee, no contract and no notice period. Built for shops, salons, clinics, restaurants, gyms, coaching classes and 14+ other kinds of business.",
    audience: ["Retail & shops", "Salons & clinics", "Restaurants", "Education & gyms", "Real estate & services"],
    stats: [
      { value: "1 day", label: "to go live" },
      { value: "14+", label: "kinds of business" },
      { value: "17", label: "features to switch on" },
      { value: "₹499", label: "a month, all in" },
    ],
    features: [
      { icon: "rocket", title: "Live in one working day", text: "Share your details today and your website is on your own domain by tomorrow." },
      { icon: "layout", title: "Pages that sell", text: "Services, About, Contact with map and form, a “Your numbers” stats section and a shareable link." },
      { icon: "message", title: "WhatsApp built in", text: "A WhatsApp chat button for customers, and team support on WhatsApp for you." },
      { icon: "shield", title: "Hosting, SSL & backups", text: "Domain and DNS, hosting and uptime, SSL and security, plus daily backups — handled for you." },
      { icon: "edit", title: "Unlimited edits", text: "Need a new price, photo or offer? Ask and it’s done — edits are included in your plan." },
      { icon: "cart", title: "Grows with you", text: "Switch on bookings, product catalogue, online orders, customer accounts, multi-branch and stock as you scale." },
    ],
    plans: [
      { name: "Starter", price: "₹499", period: "/month", items: ["1 branch", "1 admin login", "1 GB storage", "Hosting, SSL & backups", "Unlimited edits"] },
      { name: "Growth", price: "₹999", period: "/month", popular: true, items: ["2 branches", "3 admin logins", "4 GB storage", "Everything in Starter"] },
      { name: "Business", price: "₹1,999", period: "/month", items: ["5 branches", "8 admin logins", "10 GB storage", "Online bookings & orders", "Product catalogue", "Customer accounts"] },
      { name: "Enterprise", price: "₹3,999", period: "/month", items: ["25 branches", "25 admin logins", "50 GB storage", "Warehouse & stock", "Staff roles", "Named account manager"] },
    ],
    pricingNote: "No setup fee · No contract · No notice period. Support Mon–Sat, 10am–8pm IST.",
    startingPrice: "From ₹499/mo",
    ctaLabel: "Get my website",
    faqs: [
      { q: "How fast will my website be live?", a: "In one working day. Share your business details and your site goes live on your own domain." },
      { q: "What is included in the monthly recharge?", a: "Domain and DNS handling, hosting and uptime, SSL and security, daily backups, unlimited edits on request and team support on WhatsApp." },
      { q: "Is there a contract or setup fee?", a: "No. There is no setup fee, no contract and no notice period — you recharge monthly." },
    ],
    seo: {
      title: "Aj Smart Biz — Business Website Live in One Day, from ₹499/month",
      description:
        "Get a professional business website on your own domain in one working day. Hosting, SSL, backups, WhatsApp button and unlimited edits included from ₹499/month. No setup fee.",
      keywords: ["business website in one day", "small business website India", "website for shop", "managed website ₹499", "website with WhatsApp button"],
    },
  },
  {
    slug: "aj-farm-pilot",
    name: "Aj Farm Pilot",
    category: "IoT & AgriTech",
    status: "new",
    icon: "sprout",
    colors: ["#84cc16", "#10b981"],
    glow: "34 197 94",
    url: "https://farm-pilot.ajtechhub.com/",
    tagline: "Your whole farm, in your pocket.",
    summary:
      "Smart farm automation and a mobile pump controller — switch pumps and lights, track tank levels and soil moisture, and get power-cut alerts from your phone.",
    pitch: "Control pumps and lights, watch tank level and soil moisture, and get power-cut alerts on your phone.",
    description:
      "Aj Farm Pilot pairs a smart controller board at your farm with a mobile and web app. It switches lights and water pumps — including borewell motors through a starter — and reads tank level, soil moisture, mains power and battery. Schedules and pump guards run on the board itself, so your farm keeps working even without internet. Made for real Indian farms: drip irrigation, orchards, borewells, greenhouses and areas with frequent power cuts.",
    audience: ["Drip irrigation", "Orchards", "Borewells & tanks", "Greenhouses", "Areas with power cuts"],
    stats: [
      { value: "8", label: "relay outputs (4 lights, 4 pumps)" },
      { value: "6", label: "schedule rules per output" },
      { value: "∞", label: "farms in one account" },
      { value: "Offline", label: "schedules keep running" },
    ],
    features: [
      { icon: "droplet", title: "Pump control your way", text: "Run 4 water pumps manually, on a schedule, or automatically from tank level — borewell motors included." },
      { icon: "sprout", title: "Soil-moisture irrigation", text: "Water only when the soil needs it, using live moisture readings from the field." },
      { icon: "gauge", title: "Live tank level", text: "See water level in % and litres at any moment, from anywhere." },
      { icon: "bulb", title: "Smart lights", text: "4 light outputs with timetables — up to 6 rules per output." },
      { icon: "zap", title: "Power-cut & battery alerts", text: "Know the moment mains power drops, track battery health and save power automatically." },
      { icon: "wifi-off", title: "Works without internet", text: "Schedules and pump guards live on the board, so automation continues through network outages." },
    ],
    pricingNote:
      "Every farm is different. Tell us how many lights and pumps you have and your tank size, and we’ll send a quote for the M1 kit. Prefer to build it yourself? A DIY route with low-cost parts and a wiring guide is available.",
    startingPrice: "Custom quote",
    ctaLabel: "Explore Farm Pilot",
    faqs: [
      { q: "Does it work when the internet is down?", a: "Yes. Schedules and pump guards run on the controller board at the farm, so automation continues without internet." },
      { q: "Can it run a borewell motor?", a: "Yes. Pumps — including borewell motors through a starter — can run manually, on a schedule or by tank level." },
      { q: "How much does it cost?", a: "Pricing depends on your farm. Share your number of lights, pumps and tank size and the team sends a quote for the M1 kit. A DIY option is also available." },
    ],
    seo: {
      title: "Aj Farm Pilot — Smart Farm Automation & Mobile Pump Controller",
      description:
        "Control farm pumps and lights from your phone. Live tank level, soil-moisture irrigation, power-cut alerts and schedules that run even without internet. Built for Indian farms.",
      keywords: ["mobile pump controller", "smart farm automation India", "borewell motor controller app", "IoT irrigation controller", "water tank level monitor", "drip irrigation automation"],
    },
  },
  {
    slug: "aj-email-editor",
    name: "AJ Email Editor",
    category: "Marketing",
    status: "live",
    icon: "mail",
    colors: ["#a855f7", "#ec4899"],
    glow: "168 85 247",
    url: "https://mail.ajtechhub.com/",
    tagline: "Create beautiful email templates in minutes.",
    summary:
      "An intuitive drag-and-drop editor for professional, responsive email templates — no HTML required.",
    pitch: "A drag-and-drop editor for professional, responsive email templates — no HTML needed.",
    description:
      "AJ Email Editor lets marketers, founders and support teams design polished email templates visually. Drag blocks into place, apply your brand, preview the result and reuse your templates for newsletters, promotions and transactional emails — without writing a line of HTML.",
    audience: ["Marketers", "Founders", "Agencies", "Support teams"],
    stats: [
      { value: "No-code", label: "visual builder" },
      { value: "Minutes", label: "from idea to template" },
      { value: "Responsive", label: "on mobile & desktop" },
      { value: "Reusable", label: "templates for every send" },
    ],
    features: [
      { icon: "layout", title: "Drag-and-drop builder", text: "Assemble emails from ready-made blocks — text, images, buttons and columns — by simply dragging them into place." },
      { icon: "phone", title: "Responsive by design", text: "Templates adapt to phones and desktops so every reader gets a clean layout." },
      { icon: "palette", title: "On-brand styling", text: "Apply your colours, fonts and logo so every email looks unmistakably yours." },
      { icon: "copy", title: "Reusable templates", text: "Save designs once and reuse them for newsletters, offers and transactional emails." },
      { icon: "eye", title: "Live preview", text: "See exactly what your audience will see as you design." },
      { icon: "zap", title: "Built for speed", text: "Go from a blank canvas to a professional template in minutes." },
    ],
    pricingNote: "Open the editor to get started.",
    ctaLabel: "Open the editor",
    faqs: [
      { q: "Do I need to know HTML?", a: "No. Everything is built visually with drag-and-drop blocks." },
      { q: "Will my emails look good on mobile?", a: "Yes. Templates are designed to be responsive across phones and desktops." },
    ],
    seo: {
      title: "AJ Email Editor — Drag-and-Drop Email Template Builder",
      description:
        "Create beautiful, responsive email templates in minutes with AJ Email Editor's intuitive drag-and-drop builder. No coding required.",
      keywords: ["email template builder", "drag and drop email editor", "responsive email templates", "newsletter designer", "no-code email builder"],
    },
  },
  {
    slug: "customer-nurturing",
    name: "Customer Nurturing",
    category: "Customer Engagement",
    status: "coming-soon",
    icon: "message",
    colors: ["#10b981", "#06b6d4"],
    glow: "16 185 129",
    url: "https://nurturing.ajtechhub.com/",
    tagline: "SMS, WhatsApp, notifications and more — with AI built in.",
    summary:
      "One place to reach customers on every channel and automate their journey end to end — from first touch to repeat purchase.",
    pitch: "SMS, WhatsApp and notifications in one place, with AI-powered automated customer journeys.",
    description:
      "Customer Nurturing brings SMS, WhatsApp, push and in-app notifications and bulk messaging into a single platform with AI integration. Design automated customer journeys once and let them run, while integrating easily with the stack you already use. It is launching soon — talk to us for an early demo.",
    audience: ["D2C & e-commerce", "Service businesses", "SaaS teams", "Sales & support"],
    stats: [
      { value: "4+", label: "channels in one place" },
      { value: "AI", label: "built into every flow" },
      { value: "Bulk", label: "messaging at scale" },
      { value: "Any", label: "stack, easy integration" },
    ],
    features: [
      { icon: "message", title: "SMS to customers", text: "Send timely SMS updates, reminders and offers." },
      { icon: "whatsapp", title: "WhatsApp reach", text: "Meet customers on the app they open the most." },
      { icon: "bell", title: "Push & in-app notifications", text: "Re-engage users right inside your product." },
      { icon: "send", title: "Bulk messaging at scale", text: "Reach your whole audience at once, reliably." },
      { icon: "flow", title: "Auto-nurturing journeys", text: "Automated customer journey flows that move people from interest to loyalty." },
      { icon: "plug", title: "Easy integration", text: "Plug into any tech stack with minimal effort." },
    ],
    pricingNote: "Launching soon. Contact us for a demo and early-access timing.",
    startingPrice: "Coming soon",
    ctaLabel: "Visit product page",
    faqs: [
      { q: "When is Customer Nurturing launching?", a: "It is launching soon. Contact us and the team will follow up with a demo and timing." },
      { q: "Which channels are supported?", a: "SMS, WhatsApp, push and in-app notifications, and bulk messaging — with automated journey flows and AI integration." },
    ],
    seo: {
      title: "Customer Nurturing — AI SMS, WhatsApp & Notification Automation",
      description:
        "Automate customer journeys across SMS, WhatsApp, push and in-app notifications with AI. Bulk messaging and easy integration. Launching soon — request a demo.",
      keywords: ["customer nurturing software", "WhatsApp marketing automation", "SMS automation", "customer journey automation", "AI marketing automation India"],
    },
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const PRODUCT_CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));

export const STATUS_LABEL: Record<ProductStatus, string> = {
  live: "Live",
  new: "New",
  "coming-soon": "Coming soon",
};

export const productGradient = (p: Pick<Product, "colors">, angle = 135) =>
  `linear-gradient(${angle}deg, ${p.colors[0]}, ${p.colors[1]})`;
