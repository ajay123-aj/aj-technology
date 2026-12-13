import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamCard from "@/components/TeamCard";
import CompanyActivityGallery from "@/components/CompanyActivityGallery";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import CtaBanner from "@/components/ui/CtaBanner";
import CustomSolutions from "@/components/ui/CustomSolutions";
import ProductMark from "@/components/ui/ProductMark";
import Icon, { type IconName } from "@/components/Icon";
import { PRODUCTS } from "@/lib/products";

/** Leadership photos: CEO uses local `/team/`; others may use Unsplash until you add files. Update `social` with real URLs. */
const team = [
  {
    name: "Vijay Mithapara",
    role: "CEO",
    description: "Leading vision and strategy for AI-powered SaaS and company growth.",
    imageUrl: "/team/vijay-mithapara.png",
    social: {
      linkedinUrl: "https://www.linkedin.com/in/ajaymithapara",
      twitterUrl: "https://x.com/ajtechnology",
      email: "ajay.mithapara@ajtechnology.com",
    },
  },
  {
    name: "Neha Sharma",
    role: "CTO",
    description: "Architecture, cloud infrastructure, and scalable systems.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=85&auto=format&fit=crop",
    social: {
      linkedinUrl: "https://www.linkedin.com/in/neha-sharma",
      twitterUrl: "https://x.com/ajtechnology",
      email: "neha.sharma@ajtechnology.com",
    },
  },
  {
    name: "Rahul Mehta",
    role: "Lead Developer",
    description: "Core platform development and technical leadership.",
    imageUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=85&auto=format&fit=crop",
    social: {
      linkedinUrl: "https://www.linkedin.com/in/rahul-mehta",
      email: "rahul.mehta@ajtechnology.com",
    },
  },
  {
    name: "Shailesh Gabu",
    role: "Project Manager",
    description: "Plans every release, keeps projects on schedule and makes sure clients get what they need.",
    imageUrl: "/team/shailesh-gabu.png",
    social: {
      twitterUrl: "https://x.com/ajtechnology",
    },
  },
  {
    name: "Vikram Singh",
    role: "UI/UX Designer",
    description: "User experience and modern interface design.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85&auto=format&fit=crop",
    social: {
      linkedinUrl: "https://www.linkedin.com/in/vikram-singh",
      twitterUrl: "https://x.com/ajtechnology",
      email: "vikram.singh@ajtechnology.com",
    },
  },
];

const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", title: "Solve real problems", text: "We start from a real job — launching a website, shipping code, watering a field — and build only what gets it done." },
  { icon: "zap", title: "Ship fast, improve always", text: "Products go live early and get better every week based on what customers actually use." },
  { icon: "shield", title: "Trust by default", text: "Security, backups and privacy are built in from the first line of code, not bolted on later." },
  { icon: "heart", title: "Fair to customers", text: "Transparent pricing, no lock-in contracts and support from the people who build the product." },
];


export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="About us"
          title={<>We build software that <span className="text-gradient">does the work.</span></>}
          subtitle="Aj Technology is a product company from Ahmedabad, India. We turn everyday business headaches into simple, automated products — and we’re just getting started."
        />

        {/* Story */}
        <section className="section pt-0">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal">
              <span className="eyebrow mb-5"><span className="eyebrow-dot" />Our story</span>
              <h2 className="h-section">From one idea to a <span className="text-gradient">product ecosystem.</span></h2>
              <div className="mt-6 space-y-4 text-muted leading-relaxed">
                <p>
                  We started Aj Technology to make powerful technology practical for businesses of every size. Too many
                  owners were stuck juggling developers, hosting, servers and spreadsheets just to run the basics.
                </p>
                <p>
                  So we build focused products that each take one job off your plate: AJ Email Editor for beautiful
                  emails, Customer Nurturing for reaching customers on every channel, Aj Smart Biz for a website live in
                  one day, Aj Pilot for deploying apps to your own servers, and Aj Farm Pilot for running a farm from your
                  phone.
                </p>
              </div>
            </div>
            <div className="reveal grid grid-cols-2 gap-4" style={{ "--d": "100ms" } as React.CSSProperties}>
              {PRODUCTS.slice(0, 4).map((p, i) => (
                <div key={p.slug} className={`card p-5 ${i % 2 ? "translate-y-6" : ""}`}>
                  <ProductMark product={p} />
                  <p className="mt-4 font-display font-semibold text-fg">{p.name}</p>
                  <p className="mt-1 text-xs text-muted">{p.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & vision */}
        <section className="section pt-0">
          <div className="container-x grid gap-5 md:grid-cols-2">
            {[
              { icon: "rocket" as IconName, label: "Mission", text: "Empower every business — from a neighbourhood shop to a growing tech team — with intelligent software that simplifies operations and accelerates growth." },
              { icon: "globe" as IconName, label: "Vision", text: "Become India’s most trusted builder of practical SaaS and IoT products, used by businesses around the world." },
            ].map((m, i) => (
              <div key={m.label} className="reveal" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <SpotlightCard className="h-full p-8 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
                    <Icon name={m.icon} className="h-6 w-6" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold text-fg">{m.label}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{m.text}</p>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="Our values" title={<>What we <span className="text-gradient">stand for</span></>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((v, i) => (
                <div key={v.title} className="card card-hover reveal p-6" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <Icon name={v.icon} className="h-7 w-7 text-primary" />
                  <h3 className="h-card mt-4">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <CustomSolutions />

        {/* Team */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="Leadership" title={<>The people <span className="text-gradient">behind the products</span></>} subtitle="Hover a portrait to connect, or use the links on smaller screens." />
            <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-4 sm:gap-5 lg:gap-6">
              {team.map((member, i) => (
                <TeamCard key={member.name} {...member} delay={i * 0.06} />
              ))}
            </div>
          </div>
        </section>

        {/* Life */}
        <section className="section pt-0">
          <div className="container-x">
            <SectionHeader eyebrow="Culture" title={<>Life at <span className="text-gradient">Aj Technology</span></>} subtitle="Workshops, milestones, offsites and day-to-day collaboration across the company." />
            <CompanyActivityGallery />
          </div>
        </section>

        <CtaBanner title="Let’s build something together" subtitle="Whether you need one of our products or a custom solution, we’d love to hear from you." />
      </main>
      <Footer />
    </>
  );
}
