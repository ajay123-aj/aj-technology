import type { Metadata } from "next";

const description =
  "Aj Technology is an Ahmedabad-based product company building SaaS and IoT tools — Aj Pilot, Aj Smart Biz, Aj Farm Pilot, AJ Email Editor and Customer Nurturing. Meet the team and learn our mission.";

export const metadata: Metadata = {
  title: "About Us — The Team Behind Aj Technology",
  description,
  openGraph: { title: "About | Aj Technology", description, url: "/about" },
  twitter: { card: "summary_large_image", title: "About | Aj Technology", description },
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
