export const SITE = {
  name: "Aj Technology",
  shortName: "Aj Tech",
  tagline: "SaaS & IoT products that put your business on autopilot",
  description:
    "Aj Technology builds practical SaaS and IoT products for growing businesses — an email template editor, AI customer nurturing, managed business websites, a server deployment panel and smart farm automation. Built in Ahmedabad, India.",
  email: "hello@ajtechhub.com",
  phone: "+91 63554 71022",
  phoneHref: "tel:+916355471022",
  location: { city: "Ahmedabad", region: "Gujarat", country: "IN", label: "Ahmedabad, Gujarat, India" },
  social: {
    linkedin: "https://www.linkedin.com/in/ajaymithapara",
    x: "https://x.com/ajtechnology",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const KEYWORDS = [
  "Aj Technology",
  "AJ Tech Hub",
  "SaaS products India",
  "email template builder",
  "drag and drop email editor",
  "customer nurturing software",
  "WhatsApp and SMS automation",
  "business website in one day",
  "website for small business India",
  "Ubuntu server control panel",
  "deploy apps from GitHub",
  "self-hosted deployment panel",
  "smart farm automation",
  "mobile pump controller",
  "IoT irrigation controller India",
  "Ahmedabad software company",
];

export const SERVICES = [
  {
    icon: "code",
    title: "Custom SaaS development",
    text: "Web apps, portals and dashboards tailored to your workflows, built to scale.",
    tags: ["Web apps", "Dashboards", "Portals"],
    colors: ["#7b61ff", "#3b82f6"],
  },
  {
    icon: "bot",
    title: "AI & workflow automation",
    text: "Automate repetitive work with AI assistants, smart integrations and workflows.",
    tags: ["AI assistants", "Integrations", "Workflows"],
    colors: ["#ec4899", "#a855f7"],
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    text: "Secure, scalable infrastructure with automated deployments and monitoring.",
    tags: ["CI/CD", "Docker", "Monitoring"],
    colors: ["#06b6d4", "#3b82f6"],
  },
  {
    icon: "cpu",
    title: "IoT solutions",
    text: "Connected hardware and apps — from sensors and controllers to live dashboards.",
    tags: ["ESP32", "Sensors", "Mobile apps"],
    colors: ["#84cc16", "#10b981"],
  },
] as const;
