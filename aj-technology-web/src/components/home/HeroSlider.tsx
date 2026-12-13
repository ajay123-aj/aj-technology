"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Icon, { type IconName } from "@/components/Icon";
import ControlCentre from "@/components/home/ControlCentre";
import ProductWindow from "@/components/products/ProductWindow";
import ProductMark from "@/components/ui/ProductMark";
import { PRODUCTS, STATUS_LABEL, productGradient, type Product } from "@/lib/products";
import { SERVICES } from "@/lib/site";

const DURATION_MS = 7000;
const BRAND: [string, string] = ["#7b61ff", "#00e5ff"];

type Slide = {
  id: string;
  label: string;
  short: string;
  colors: [string, string];
  mark?: Product;
  render: (focusable: boolean) => { content: ReactNode; visual: ReactNode };
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Checks({ items, colors }: { items: string[]; colors?: [string, string] }) {
  return (
    <ul className="slide-in mt-6 short:mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-muted lg:justify-start" style={d(240)}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full text-white"
            style={{ background: colors ? `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` : "#10b981" }}
          >
            <Icon name="check" className="h-3 w-3" strokeWidth={3} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

function buildSlides(): Slide[] {
  const company: Slide = {
    id: "company",
    label: "Aj Technology",
    short: "Overview",
    colors: BRAND,
    render: (f) => ({
      content: (
        <>
          <div className="slide-in mb-5 flex justify-center gap-2 lg:hidden" style={d(0)}>
            {PRODUCTS.map((p) => (
              <ProductMark key={p.slug} product={p} size="sm" />
            ))}
          </div>
          <span className="eyebrow slide-in mb-5 short:mb-4" style={d(0)}>
            <span className="eyebrow-dot" />5 products · SaaS + IoT · Made in India
          </span>
          <h1 className="slide-title slide-in" style={d(60)}>
            Software that puts your business on <span className="text-gradient">autopilot.</span>
          </h1>
          <p className="slide-lead slide-in mx-auto max-w-xl lg:mx-0" style={d(120)}>
            Focused SaaS and IoT products that design your emails, launch your website, deploy your apps and run your
            farm — automatically.
          </p>
          <div className="slide-in mt-7 short:mt-6 flex flex-wrap justify-center gap-3 lg:justify-start" style={d(180)}>
            <Link href="/products" className="btn-primary px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
              Explore products <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-ghost px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
              Book a free demo
            </Link>
          </div>
          <Checks items={["Plans from ₹499/month", "Free plan on Aj Pilot", "WhatsApp support"]} />
        </>
      ),
      visual: <ControlCentre />,
    }),
  };

  const products: Slide[] = PRODUCTS.map((p) => ({
    id: p.slug,
    label: p.name,
    short: p.name.replace(/^AJ? /i, ""),
    colors: p.colors,
    mark: p,
    render: (f) => {
      const comingSoon = p.status === "coming-soon";
      return {
        content: (
          <>
            <div className="slide-in mb-5 flex justify-center lg:hidden" style={d(0)}>
              <ProductMark product={p} size="lg" />
            </div>
            <span className="eyebrow slide-in mb-5 short:mb-4" style={d(0)}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.colors[0], boxShadow: `0 0 10px ${p.colors[0]}` }} />
              {p.category} · {STATUS_LABEL[p.status]}
            </span>
            <h2 className="slide-title slide-in" style={d(60)}>
              {p.name}
              <span className="mt-2 block text-xl font-semibold leading-tight tracking-tight sm:text-2xl xl:text-3xl short:text-2xl">
                <span className="product-text bg-clip-text text-transparent" style={{ backgroundImage: productGradient(p, 90) }}>
                  {p.tagline}
                </span>
              </span>
            </h2>
            <p className="slide-lead slide-in mx-auto max-w-xl lg:mx-0" style={d(120)}>
              {p.pitch}
            </p>
            <div className="slide-in mt-7 short:mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={d(180)}>
              <Link href={`/products/${p.slug}`} className="btn-primary px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
                Features &amp; pricing <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              {comingSoon ? (
                <Link href={`/contact?subject=${encodeURIComponent(p.name)}`} className="btn-ghost px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
                  Request early access
                </Link>
              ) : (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
                  {p.ctaLabel} <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
              )}
            </div>
            <Checks items={[...p.features.slice(0, 2).map((x) => x.title), p.startingPrice ?? "Get started today"]} colors={p.colors} />
          </>
        ),
        visual: <ProductWindow product={p} compact />,
      };
    },
  }));

  const services: Slide = {
    id: "services",
    label: "Services",
    short: "Services",
    colors: ["#ec4899", "#7b61ff"],
    render: (f) => ({
      content: (
        <>
          <span className="eyebrow slide-in mb-5 short:mb-4" style={d(0)}>
            <span className="eyebrow-dot" />
            Services · Custom solutions
          </span>
          <h2 className="slide-title slide-in" style={d(60)}>
            Need something custom? <span className="text-gradient">We build it.</span>
          </h2>
          <p className="slide-lead slide-in mx-auto max-w-xl lg:mx-0" style={d(120)}>
            The team behind our products also builds custom SaaS, AI automation, cloud and IoT solutions — end to end.
          </p>
          <div className="slide-in mt-7 short:mt-6 flex flex-wrap justify-center gap-3 lg:justify-start" style={d(180)}>
            <Link href="/contact?subject=Custom%20project" className="btn-primary px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
              Start a project <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link href="/about" className="btn-ghost px-5 py-3 sm:px-6 sm:py-3.5 sm:text-base" tabIndex={f ? undefined : -1}>
              About us
            </Link>
          </div>
          <Checks items={["Product-grade engineering", "AI & automation", "Support after launch"]} colors={["#ec4899", "#7b61ff"]} />
        </>
      ),
      visual: (
        <div className="device card border-beam overflow-hidden rounded-3xl bg-card/90" role="img" aria-label="Services we offer">
          <div className="device-bar flex items-center gap-2 border-b border-fg/10 px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 font-mono text-xs text-muted">your-next-project.ts</span>
          </div>
          <div className="grid grid-cols-2 gap-3 p-5 short:gap-2 short:p-4">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="device-row rounded-2xl border border-fg/[0.06] bg-fg/[0.04] p-4" style={{ animation: `float 7s ease-in-out ${i * -1.5}s infinite` }}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-primary text-white">
                  <Icon name={s.icon as IconName} className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-fg">{s.title}</p>
                <p className="mt-1 text-xs leading-snug text-muted short:hidden">{s.text}</p>
              </div>
            ))}
          </div>
          <pre className="device-foot border-t border-fg/10 bg-fg/[0.03] px-5 py-4 font-mono text-[11px] leading-6 text-muted sm:text-xs">
            <span className="text-pink-600 dark:text-pink-400">const</span> project = <span className="text-cyan-600 dark:text-cyan-300">await</span> aj.
            <span className="text-violet-600 dark:text-violet-300">build</span>({"{"} idea, <span className="text-emerald-600 dark:text-emerald-300">ai</span>: true {"}"});
            {"\n"}
            <span className="text-muted/60">{"// → designed, shipped & supported"}</span>
          </pre>
        </div>
      ),
    }),
  };

  return [company, ...products, services];
}

const SLIDES = buildSlides();

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [hoverPause, setHoverPause] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const pointerX = useRef<number | null>(null);
  const n = SLIDES.length;

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const next = useCallback(() => go(active + 1), [active, go]);
  const prev = useCallback(() => go(active - 1), [active, go]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoplay(false);
  }, []);

  const paused = hoverPause || !autoplay;
  const current = SLIDES[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Aj Technology and our products"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-5 pt-24 sm:pb-6 lg:h-[100svh] lg:min-h-[620px] lg:max-h-[1000px] lg:pt-28 short:pt-[5.5rem]"
      onMouseEnter={() => setHoverPause(true)}
      onMouseLeave={() => setHoverPause(false)}
      onFocus={() => setHoverPause(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHoverPause(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") pointerX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (pointerX.current === null) return;
        const dx = e.clientX - pointerX.current;
        pointerX.current = null;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }}
    >
      {/* Per-slide colour glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {SLIDES.map((s, i) => (
          <div key={s.id} className={`slider-glow absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}>
            <span className="absolute -left-[10%] -top-[20%] h-[560px] w-[560px] rounded-full blur-[110px]" style={{ background: s.colors[0] }} />
            <span className="absolute -right-[8%] top-[10%] h-[480px] w-[480px] rounded-full blur-[110px]" style={{ background: s.colors[1] }} />
          </div>
        ))}
      </div>

      <div className="container-x relative flex min-h-0 flex-1 flex-col">
        <div className="grid min-h-0 flex-1 items-center">
          {SLIDES.map((s, i) => {
            const on = i === active;
            const { content, visual } = s.render(on);
            return (
              <div
                key={s.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}: ${s.label}`}
                aria-hidden={!on}
                className={`slide grid items-center gap-10 transition-opacity duration-700 [grid-area:1/1] lg:grid-cols-[1.1fr_1fr] lg:gap-14 ${
                  on ? "is-active z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                }`}
              >
                <div className="text-center lg:text-left">{content}</div>
                <div className="slide-visual relative mx-auto hidden w-full max-w-xl lg:block short:max-w-[30rem]">
                  <div
                    className="hero-halo absolute -inset-6 -z-10 rounded-[2rem] blur-3xl"
                    style={{ background: `linear-gradient(45deg, ${s.colors[0]}55, transparent 50%, ${s.colors[1]}55)` }}
                    aria-hidden
                  />
                  {visual}
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center gap-3 lg:mt-8 short:mt-4">
          <button type="button" onClick={prev} aria-label="Previous slide" className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-fg/10 bg-card/70 text-fg backdrop-blur transition hover:border-fg/25 sm:flex">
            <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
          </button>

          <div role="tablist" aria-label="Choose slide" className="no-scrollbar flex flex-1 gap-1 overflow-x-auto rounded-2xl border border-fg/10 bg-card/60 p-1 backdrop-blur sm:gap-2 sm:p-1.5">
            {SLIDES.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={s.label}
                  onClick={() => go(i)}
                  className={`relative flex min-w-fit flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl px-1 py-1.5 text-xs font-semibold sm:px-3 sm:py-2.5 transition sm:text-sm ${
                    on ? "bg-fg/[0.07] text-fg" : "text-muted hover:bg-fg/[0.04] hover:text-fg"
                  }`}
                >
                  {s.mark ? (
                    <ProductMark product={s.mark} size="sm" />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white" style={{ background: `linear-gradient(135deg, ${s.colors[0]}, ${s.colors[1]})` }}>
                      <Icon name={s.id === "company" ? "sparkles" : "code"} className="h-[18px] w-[18px]" strokeWidth={2} />
                    </span>
                  )}
                  <span className="hidden whitespace-nowrap lg:inline">{s.short}</span>
                  {on && (
                    <span className="absolute inset-x-2 bottom-0 h-0.5 overflow-hidden rounded-full bg-fg/10">
                      <span
                        key={`${s.id}-${active}`}
                        className="slider-progress block h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${s.colors[0]}, ${s.colors[1]})`,
                          animationDuration: `${DURATION_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                          ...(autoplay ? {} : { animation: "none", width: "100%" }),
                        }}
                        onAnimationEnd={next}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button type="button" onClick={next} aria-label="Next slide" className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-fg/10 bg-card/70 text-fg backdrop-blur transition hover:border-fg/25 sm:flex">
            <Icon name="arrow-right" className="h-4 w-4" />
          </button>
        </div>
        <p className="sr-only" aria-live={paused ? "polite" : "off"}>
          Slide {active + 1} of {n}: {current.label}
        </p>
      </div>
    </section>
  );
}
