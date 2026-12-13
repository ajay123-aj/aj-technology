import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import JsonLd from "@/components/JsonLd";
import WebLeadCollector from "@/components/WebLeadCollector";
import RevealObserver from "@/components/ui/RevealObserver";
import { getMetadataBase, getPublicSiteUrl } from "@/lib/publicSiteUrl";
import { KEYWORDS, SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const siteUrl = getPublicSiteUrl();
const defaultTitle = "Aj Technology — SaaS & IoT Products That Put Your Business on Autopilot";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: { default: defaultTitle, template: "%s | Aj Technology" },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: KEYWORDS,
  authors: [{ name: SITE.name, url: siteUrl }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: SITE.name,
    title: defaultTitle,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: SITE.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/logo-mark.svg", type: "image/svg+xml" },
      { url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#060814",
  width: "device-width",
  initialScale: 1,
};

/** Runs before paint: applies the saved theme (dark by default) (no flash) and enables scroll-reveal with a no-JS-safe fallback. */
const bootScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark'}d.classList.remove('light','dark');d.classList.add(t);d.style.colorScheme=t;d.classList.add('js-reveal');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.remove('js-reveal')},2500)}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <div className="bg-grid-page" aria-hidden />
        <JsonLd />
        <WebLeadCollector />
        <RevealObserver />
        <div id="main">{children}</div>
      </body>
    </html>
  );
}
