import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ProductMark from "@/components/ui/ProductMark";
import StatusBadge from "@/components/ui/StatusBadge";
import FAQ, { faqJsonLd } from "@/components/ui/FAQ";
import CtaBanner from "@/components/ui/CtaBanner";
import ProductCard from "@/components/products/ProductCard";
import ProductWindow from "@/components/products/ProductWindow";
import { PRODUCTS, getProduct, productGradient } from "@/lib/products";
import { getPublicSiteUrl } from "@/lib/publicSiteUrl";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  const url = `/products/${p.slug}`;
  return {
    title: { absolute: `${p.seo.title} | Aj Technology` },
    description: p.seo.description,
    keywords: p.seo.keywords,
    openGraph: { title: p.seo.title, description: p.seo.description, url, type: "website" },
    twitter: { card: "summary_large_image", title: p.seo.title, description: p.seo.description },
    alternates: { canonical: url },
  };
}

export default function ProductPage({ params }: Props) {
  const p = getProduct(params.slug);
  if (!p) notFound();

  const base = getPublicSiteUrl();
  const comingSoon = p.status === "coming-soon";
  const contactHref = `/contact?subject=${encodeURIComponent(p.name)}`;
  const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const others = PRODUCTS.filter((o) => o.slug !== p.slug).slice(0, 3);

  const numericPrices = (p.plans ?? [])
    .map((pl) => Number(pl.price.replace(/[^\d.]/g, "")))
    .filter((n) => !Number.isNaN(n));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: p.name,
        description: p.description,
        url: p.url,
        applicationCategory: p.category === "IoT & AgriTech" ? "UtilitiesApplication" : "BusinessApplication",
        operatingSystem: "Web",
        publisher: { "@id": `${base}/#organization` },
        featureList: p.features.map((f) => f.title),
        ...(numericPrices.length
          ? {
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "INR",
                lowPrice: Math.min(...numericPrices),
                highPrice: Math.max(...numericPrices),
                offerCount: numericPrices.length,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Products", item: `${base}/products` },
          { "@type": "ListItem", position: 3, name: p.name, item: `${base}/products/${p.slug}` },
        ],
      },
      faqJsonLd(p.faqs),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full blur-[120px] product-hero-glow" style={{ background: productGradient(p) }} aria-hidden />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
            <div>
              <nav aria-label="Breadcrumb" className="reveal mb-6 text-sm text-muted">
                <Link href="/" className="hover:text-fg">Home</Link>
                <span className="mx-2">/</span>
                <Link href="/products" className="hover:text-fg">Products</Link>
                <span className="mx-2">/</span>
                <span className="text-fg">{p.name}</span>
              </nav>
              <div className="reveal flex items-center gap-4">
                <ProductMark product={p} size="lg" />
                <div>
                  <StatusBadge status={p.status} />
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{p.category}</p>
                </div>
              </div>
              <h1 className="h-display reveal mt-7" style={{ "--d": "60ms" } as React.CSSProperties}>
                {p.name}
                <span className="mt-3 block text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                  <span className="product-text bg-clip-text text-transparent" style={{ backgroundImage: productGradient(p, 90) }}>{p.tagline}</span>
                </span>
              </h1>
              <p className="lead reveal mt-6 max-w-xl" style={{ "--d": "120ms" } as React.CSSProperties}>{p.summary}</p>
              <div className="reveal mt-9 flex flex-wrap gap-3" style={{ "--d": "180ms" } as React.CSSProperties}>
                {comingSoon ? (
                  <>
                    <Link href={contactHref} className="btn-primary px-6 py-3.5 text-base">
                      Request early access <Icon name="arrow-right" className="h-4 w-4" />
                    </Link>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost px-6 py-3.5 text-base">
                      {p.ctaLabel} <Icon name="arrow-up-right" className="h-4 w-4" />
                    </a>
                  </>
                ) : (
                  <>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3.5 text-base">
                      {p.ctaLabel} <Icon name="arrow-up-right" className="h-4 w-4" />
                    </a>
                    <Link href={contactHref} className="btn-ghost px-6 py-3.5 text-base">Book a demo</Link>
                  </>
                )}
              </div>
            </div>

            {/* Product visual */}
            <div className="reveal relative" style={{ "--d": "160ms" } as React.CSSProperties}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the ${p.name} website (opens in a new tab)`}
                className="group block rounded-3xl transition-transform duration-300 hover:-translate-y-1"
              >
                <ProductWindow product={p} showHeader={false} />
                <span className="pointer-events-none absolute inset-x-0 -bottom-5 flex justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl" style={{ background: productGradient(p) }}>
                    Visit {host} <Icon name="arrow-up-right" className="h-4 w-4" />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="section pt-0">
          <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="reveal">
              <h2 className="h-section">What is {p.name}?</h2>
              <p className="lead mt-5">{p.description}</p>
            </div>
            <div className="card reveal self-start p-6 sm:p-8" style={{ "--d": "80ms" } as React.CSSProperties}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Made for</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.audience.map((a) => (
                  <li key={a} className="chip text-sm text-fg">{a}</li>
                ))}
              </ul>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex items-center gap-4 rounded-2xl border border-fg/10 bg-fg/[0.03] p-4 transition hover:border-fg/25 hover:bg-fg/[0.06]"
              >
                <ProductMark product={p} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-fg">Visit the {p.name} website</span>
                  <span className="block truncate font-mono text-xs text-muted">{host}</span>
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-transform group-hover:rotate-45" style={{ background: productGradient(p) }}>
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="Features" title={<>Everything you need, <span className="text-gradient">nothing you don’t.</span></>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {p.features.map((f, i) => (
                <div key={f.title} className="reveal" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <SpotlightCard glow={p.glow} className="h-full p-6 sm:p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ background: productGradient(p), boxShadow: `0 10px 30px -12px ${p.colors[0]}` }}>
                      <Icon name={f.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="h-card mt-5">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section pt-0" id="pricing">
          <div className="container-x">
            <SectionHeader eyebrow="Pricing" title={p.plans ? <>Simple, <span className="text-gradient">transparent</span> pricing</> : "Pricing"} subtitle={p.pricingNote} />
            {p.plans ? (
              <div className={`grid gap-5 md:grid-cols-2 ${p.plans.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {p.plans.map((plan, i) => (
                  <div key={plan.name} className="reveal" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                    <div className={`card flex h-full flex-col p-6 sm:p-7 ${plan.popular ? "border-beam bg-card/90" : ""}`}>
                      <div className="flex items-center justify-between">
                        <h3 className="h-card">{plan.name}</h3>
                        {plan.popular && (
                          <span className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white" style={{ background: productGradient(p) }}>
                            Most popular
                          </span>
                        )}
                      </div>
                      <p className="mt-5 flex items-baseline gap-1">
                        <span className="font-display text-4xl font-bold tracking-tight text-fg">{plan.price}</span>
                        {plan.period && <span className="text-sm text-muted">{plan.period}</span>}
                      </p>
                      <p className="mt-1 h-5 text-xs text-muted">{plan.note}</p>
                      <ul className="mt-6 flex-1 space-y-3">
                        {plan.items.map((it) => (
                          <li key={it} className="flex items-start gap-2.5 text-sm text-fg/90">
                            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={2.5} />
                            {it}
                          </li>
                        ))}
                      </ul>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className={`mt-8 w-full ${plan.popular ? "btn-primary" : "btn-ghost"}`}>
                        Choose {plan.name}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="reveal text-center">
                <Link href={comingSoon || p.startingPrice ? contactHref : p.url} className="btn-primary px-6 py-3.5 text-base">
                  {p.startingPrice === "Custom quote" ? "Get a quote" : comingSoon ? "Request a demo" : "Get started"}
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="FAQ" title={`${p.name} — questions answered`} />
            <FAQ items={p.faqs} />
          </div>
        </section>

        {/* More products */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="Explore more" title="More from Aj Technology" />
            <div className="grid gap-5 md:grid-cols-3">
              {others.map((o, i) => (
                <div key={o.slug} className="reveal" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                  <ProductCard product={o} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title={comingSoon ? `Be first to try ${p.name}` : `Start with ${p.name} today`}
          subtitle={comingSoon ? "Join the early-access list and we’ll reach out with a demo and launch timing." : "Questions about plans, setup or migration? Our team is one message away."}
          primary={comingSoon ? { href: contactHref, label: "Request early access" } : { href: contactHref, label: "Talk to us" }}
          secondary={{ href: "/products", label: "All products" }}
        />
      </main>
      <Footer />
    </>
  );
}
