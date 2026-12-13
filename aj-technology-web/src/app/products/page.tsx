import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CustomSolutions from "@/components/ui/CustomSolutions";
import ProductExplorer from "@/components/products/ProductExplorer";
import ProductMark from "@/components/ui/ProductMark";
import StatusBadge from "@/components/ui/StatusBadge";
import Icon from "@/components/Icon";
import { PRODUCTS } from "@/lib/products";
import { getPublicSiteUrl } from "@/lib/publicSiteUrl";

const description =
  "Explore Aj Technology products: AJ Email Editor (drag-and-drop email templates), Customer Nurturing (AI SMS & WhatsApp automation), Aj Smart Biz (business website live in one day), Aj Pilot (Ubuntu server deployment panel) and Aj Farm Pilot (smart farm & pump automation).";

export const metadata: Metadata = {
  title: "Products — Email, Messaging, Websites, DevOps & Smart Farming",
  description,
  keywords: ["Aj Technology products", "SaaS products India", ...PRODUCTS.flatMap((p) => p.seo.keywords.slice(0, 2))],
  openGraph: { title: "Products | Aj Technology", description, url: "/products" },
  twitter: { card: "summary_large_image", title: "Products | Aj Technology", description },
  alternates: { canonical: "/products" },
};

const base = getPublicSiteUrl();
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Aj Technology products",
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${base}/products/${p.slug}`,
    name: p.name,
  })),
};

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <PageHero
          eyebrow="Products"
          title={<>Tools that run your business <span className="text-gradient">while you grow it.</span></>}
          subtitle="Five focused products across marketing, customer engagement, websites, DevOps and smart farming — each built to automate one job really well."
        />

        <section className="pb-20 sm:pb-28">
          <div className="container-x">
            <ProductExplorer />
          </div>
        </section>

        {/* Comparison */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="At a glance" title={<>Compare <span className="text-gradient">every product</span></>} />
            <div className="card reveal overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <caption className="sr-only">Comparison of Aj Technology products</caption>
                <thead>
                  <tr className="border-b border-fg/10 text-xs uppercase tracking-[0.14em] text-muted">
                    <th scope="col" className="px-6 py-4 font-semibold">Product</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Best for</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Status</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Pricing</th>
                    <th scope="col" className="px-6 py-4"><span className="sr-only">Link</span></th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p) => (
                    <tr key={p.slug} className="border-b border-fg/[0.06] last:border-0 transition hover:bg-fg/[0.03]">
                      <th scope="row" className="px-6 py-4">
                        <Link href={`/products/${p.slug}`} className="group flex items-center gap-3">
                          <ProductMark product={p} size="sm" />
                          <span>
                            <span className="block font-semibold text-fg transition group-hover:text-primary">{p.name}</span>
                            <span className="text-xs font-normal text-muted">{p.category}</span>
                          </span>
                        </Link>
                      </th>
                      <td className="px-6 py-4 text-muted">{p.audience.slice(0, 3).join(", ")}</td>
                      <td className="px-6 py-4"><StatusBadge status={p.status} /></td>
                      <td className="px-6 py-4 font-semibold text-fg">{p.startingPrice ?? "—"}</td>
                      <td className="px-6 py-4 text-right">
                        <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2 transition-all">
                          Details <Icon name="arrow-right" className="h-4 w-4" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <CustomSolutions />
      </main>
      <Footer />
    </>
  );
}
