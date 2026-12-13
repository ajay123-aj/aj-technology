import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/home/HeroSlider";
import TechMarquee from "@/components/home/TechMarquee";
import ProductCard from "@/components/products/ProductCard";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ProductMark from "@/components/ui/ProductMark";
import FAQ, { faqJsonLd } from "@/components/ui/FAQ";
import CtaBanner from "@/components/ui/CtaBanner";
import Icon, { type IconName } from "@/components/Icon";
import { PRODUCTS, getProduct } from "@/lib/products";

const STATS = [
  { value: "5", label: "products in one ecosystem" },
  { value: "1 day", label: "to launch a business website" },
  { value: "0", label: "agents needed on your servers" },
  { value: "₹499", label: "plans start per month" },
];

const USE_CASES: { need: string; slug: string }[] = [
  { need: "Get my business online — fast", slug: "aj-smart-biz" },
  { need: "Deploy apps to my own servers", slug: "aj-pilot" },
  { need: "Control farm pumps from my phone", slug: "aj-farm-pilot" },
  { need: "Design professional emails", slug: "aj-email-editor" },
  { need: "Reach customers on WhatsApp & SMS", slug: "customer-nurturing" },
];

const WHY: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", title: "Built for real businesses", text: "Every product solves one job end to end — no bloated suites, no learning curve." },
  { icon: "sparkles", title: "Automation first", text: "Schedules, auto-deploys and customer journeys run on their own so your team can focus on growth." },
  { icon: "shield", title: "Secure by default", text: "Free SSL, encrypted secrets, daily backups and role-based access come standard." },
  { icon: "rupee", title: "Honest, simple pricing", text: "Monthly plans from ₹499, free tiers where it makes sense, and no setup fees or lock-in contracts." },
  { icon: "whatsapp", title: "Human support", text: "Talk to the people who build the product — including support on WhatsApp." },
  { icon: "layers", title: "One growing ecosystem", text: "Website, email, messaging, servers and IoT from one team that keeps shipping." },
];

const STEPS = [
  { title: "Tell us your goal", text: "A quick call or WhatsApp chat to understand your business and what you need." },
  { title: "Pick the right product", text: "We recommend the product and plan that fits — or scope something custom." },
  { title: "Go live fast", text: "Websites in a day, deploys in minutes, farm kits installed and configured." },
  { title: "Grow on autopilot", text: "Automation runs in the background while we keep improving the product." },
];

const FAQS = [
  { q: "What does Aj Technology do?", a: "Aj Technology builds SaaS and IoT products for growing businesses: AJ Email Editor, Customer Nurturing, Aj Smart Biz, Aj Pilot and Aj Farm Pilot. We also take on custom software projects." },
  { q: "Which product is right for me?", a: "Need a website? Aj Smart Biz. Shipping apps to your own servers? Aj Pilot. Running a farm? Aj Farm Pilot. Designing emails? AJ Email Editor. Messaging customers on WhatsApp and SMS? Customer Nurturing. Not sure — contact us and we’ll help you choose." },
  { q: "How much do your products cost?", a: "Aj Smart Biz starts at ₹499/month, Aj Pilot has a free plan and paid plans from ₹499/month, and Aj Farm Pilot is quoted per farm. See each product page for full pricing." },
  { q: "Do you offer support?", a: "Yes. Our team supports customers directly, including on WhatsApp for Aj Smart Biz (Monday to Saturday, 10am–8pm IST)." },
];

const jsonLd = { "@context": "https://schema.org", ...faqJsonLd(FAQS) };

export default function Home() {
  const [first, second, ...rest] = PRODUCTS;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <HeroSlider />
        <TechMarquee />

        {/* Products bento */}
        <section id="products" className="section">
          <div className="container-x">
            <SectionHeader
              eyebrow="Our products"
              title={<>Five products. <span className="text-gradient">One mission.</span></>}
              subtitle="From your first website to your server fleet and your farm — each product automates a real part of running a business."
            />
            <div className="grid gap-5 lg:grid-cols-6">
              <div className="reveal lg:col-span-3"><ProductCard product={first} featured /></div>
              <div className="reveal lg:col-span-3" style={{ "--d": "80ms" } as React.CSSProperties}><ProductCard product={second} featured /></div>
              {rest.map((p, i) => (
                <div key={p.slug} className="reveal md:col-span-1 lg:col-span-2" style={{ "--d": `${(i + 2) * 80}ms` } as React.CSSProperties}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
            <div className="reveal mt-10 text-center">
              <Link href="/products" className="btn-ghost">
                Compare all products <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section aria-label="Aj Technology in numbers" className="pb-8">
          <div className="container-x">
            <div className="card reveal grid grid-cols-2 divide-fg/10 overflow-hidden lg:grid-cols-4 lg:divide-x">
              {STATS.map((s) => (
                <div key={s.label} className="p-6 text-center sm:p-8">
                  <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl"><span className="text-gradient">{s.value}</span></p>
                  <p className="mt-2 text-sm text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="section">
          <div className="container-x grid items-start gap-12 lg:grid-cols-2">
            <SectionHeader
              align="left"
              eyebrow="Find your fit"
              title={<>What do you want to <span className="text-gradient">automate?</span></>}
              subtitle="Pick the job you want done. We’ll point you to the product built for it."
              className="lg:sticky lg:top-32"
            />
            <ul className="space-y-3">
              {USE_CASES.map((u, i) => {
                const p = getProduct(u.slug)!;
                return (
                  <li key={u.slug} className="reveal" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                    <Link href={`/products/${p.slug}`} className="card card-hover group flex items-center gap-4 p-4 sm:p-5">
                      <ProductMark product={p} />
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-base font-semibold text-fg sm:text-lg">{u.need}</span>
                        <span className="text-sm text-muted">→ {p.name}</span>
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/10 text-muted transition group-hover:border-transparent group-hover:bg-primary group-hover:text-white">
                        <Icon name="arrow-up-right" className="h-4 w-4" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Why us */}
        <section className="section">
          <div className="container-x">
            <SectionHeader
              eyebrow="Why Aj Technology"
              title={<>Technology that <span className="text-gradient">just works.</span></>}
              subtitle="We sweat the infrastructure, security and automation so you get results on day one."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map((w, i) => (
                <div key={w.title} className="reveal" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <SpotlightCard className="h-full p-6 sm:p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-fg/10 bg-gradient-to-br from-primary/15 to-secondary/15 text-primary">
                      <Icon name={w.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="h-card mt-5">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section">
          <div className="container-x">
            <SectionHeader eyebrow="How it works" title={<>From first call to <span className="text-gradient">fully automated.</span></>} />
            <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent lg:block" aria-hidden />
              {STEPS.map((s, i) => (
                <li key={s.title} className="reveal relative" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary font-display text-lg font-bold text-white shadow-lg shadow-primary/30">
                    0{i + 1}
                  </span>
                  <h3 className="h-card mt-5">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="section">
          <div className="container-x">
            <SectionHeader eyebrow="FAQ" title="Questions, answered." />
            <FAQ items={FAQS} />
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
