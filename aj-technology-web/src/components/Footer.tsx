import Link from "next/link";
import Icon, { LinkedInIcon, XLogoIcon, type IconName } from "@/components/Icon";
import { Logo } from "@/components/Navbar";
import ProductMark from "@/components/ui/ProductMark";
import { PRODUCTS, STATUS_LABEL } from "@/lib/products";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site";

const SOCIAL = [
  { href: SITE.social.linkedin, label: "Aj Technology on LinkedIn", icon: <LinkedInIcon className="h-4 w-4" /> },
  { href: SITE.social.x, label: "Aj Technology on X", icon: <XLogoIcon className="h-4 w-4" /> },
  { href: `mailto:${SITE.email}`, label: "Email Aj Technology", icon: <Icon name="mail" className="h-4 w-4" /> },
];

const CONTACT: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "mail", label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: "call", label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { icon: "map-pin", label: "Office", value: SITE.location.label },
];

export default function Footer() {
  return (
    <footer className="relative isolate mt-8 overflow-hidden border-t border-fg/10 bg-card/40">
      {/* Decoration */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--grid-line) / var(--grid-alpha)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / var(--grid-alpha)) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, #000, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="container-x pt-14 sm:pt-16">
        {/* Product strip */}
        <nav aria-label="Our products" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-fg/10 bg-card/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-fg/25 hover:shadow-[var(--shadow-hover)]"
            >
              <ProductMark product={p} size="sm" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-tight text-fg">{p.name}</span>
                <span className="flex items-center gap-1.5 text-[11px] text-muted">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      p.status === "coming-soon" ? "bg-amber-500" : p.status === "new" ? "bg-sky-500" : "bg-emerald-500"
                    }`}
                  />
                  {STATUS_LABEL[p.status]}
                </span>
              </span>
            </Link>
          ))}
        </nav>

        {/* Main grid */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-fg/10 pt-12 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.tagline}. We build focused tools for email, customer engagement, websites, DevOps and smart farming.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-fg/10 bg-card/70 text-muted transition hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-br hover:from-primary hover:to-secondary hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Company" className="col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-fg">Company</h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center text-sm text-muted transition hover:text-fg">
                    <span className="h-px w-0 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-fg">Services</h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(s.title)}`}
                    className="group inline-flex items-center text-sm text-muted transition hover:text-fg"
                  >
                    <span className="h-px w-0 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-2 lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-fg">Get in touch</h2>
            <ul className="mt-5 space-y-2.5">
              {CONTACT.map((c) => {
                const inner = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-secondary/15 text-primary">
                      <Icon name={c.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">{c.label}</span>
                      <span className="block truncate text-sm font-medium text-fg">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="flex items-center gap-3 rounded-xl border border-fg/10 bg-card/70 p-2.5 transition hover:border-fg/25">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 rounded-xl border border-fg/10 bg-card/70 p-2.5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" className="btn-primary mt-4 w-full">
              Talk to us <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-fg/10 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
            Designed &amp; built in {SITE.location.city}, India
          </p>
          <a
            href="#main"
            className="group inline-flex items-center gap-2 rounded-full border border-fg/10 bg-card/70 px-3.5 py-1.5 font-medium text-fg transition hover:border-fg/25"
          >
            Back to top
            <Icon name="arrow-right" className="h-3.5 w-3.5 -rotate-90 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Signature wordmark */}
      <div className="pointer-events-none select-none overflow-hidden" aria-hidden>
        <p className="footer-wordmark -mb-[0.22em] text-center font-display font-bold leading-none tracking-tighter">AJ TECHNOLOGY</p>
      </div>
    </footer>
  );
}
