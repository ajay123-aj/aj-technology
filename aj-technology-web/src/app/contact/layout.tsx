import type { Metadata } from "next";

const description =
  "Contact Aj Technology for product demos, pricing, support or custom software projects. Talk to the team behind Aj Pilot, Aj Smart Biz, Aj Farm Pilot, AJ Email Editor and Customer Nurturing.";

export const metadata: Metadata = {
  title: "Contact Us — Demos, Pricing & Support",
  description,
  openGraph: { title: "Contact | Aj Technology", description, url: "/contact" },
  twitter: { card: "summary_large_image", title: "Contact | Aj Technology", description },
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
