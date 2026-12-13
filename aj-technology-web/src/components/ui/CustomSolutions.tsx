import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import { SERVICES } from "@/lib/site";

const BENEFITS = [
  { title: "Product-grade engineering", text: "Built by the team behind five live products." },
  { title: "Clear scope & timelines", text: "Fixed milestones, regular demos, no surprises." },
  { title: "Support after launch", text: "We host, monitor and keep improving what we ship." },
];

const STEPS = [
  { title: "Discover", text: "Understand your goals" },
  { title: "Design", text: "Plan & prototype" },
  { title: "Build", text: "Ship in sprints" },
  { title: "Launch & support", text: "Go live, keep growing" },
];

/** "Need something custom?" — custom-development showcase used on Products and About pages. */
export default function CustomSolutions() {
  return (
    <section className="section pt-0" aria-labelledby="custom-solutions-title">
      <div className="container-x">
        <div className="card border-beam reveal relative overflow-hidden rounded-[2rem] p-6 !backdrop-blur-none sm:p-10 lg:p-14">
          {/* Decorative background */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="glow-blob absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary blur-[100px]" />
            <div className="glow-blob absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-pink-500 blur-[110px]" />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgb(var(--grid-line) / var(--grid-alpha)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / var(--grid-alpha)) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
                maskImage: "radial-gradient(ellipse 70% 60% at 30% 40%, #000 20%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 30% 40%, #000 20%, transparent 75%)",
              }}
            />
          </div>

          <div className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            {/* Pitch */}
            <div>
              <span className="eyebrow mb-6">
                <span className="eyebrow-dot" />
                Custom solutions
              </span>
              <h2 id="custom-solutions-title" className="h-section">
                Need something custom? <span className="text-gradient">We’ll build it.</span>
              </h2>
              <p className="lead mt-5">
                Beyond our products, we design and build custom software, AI automation, cloud and IoT solutions —
                shaped around how your business actually works.
              </p>

              <ul className="mt-8 space-y-4">
                {BENEFITS.map((b) => (
                  <li key={b.title} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-md shadow-primary/30">
                      <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block font-semibold text-fg">{b.title}</span>
                      <span className="text-sm text-muted">{b.text}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact?subject=Custom%20project" className="btn-primary px-6 py-3.5 text-base">
                  Start a project <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-ghost px-6 py-3.5 text-base">
                  Book a free consultation
                </Link>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <Icon name="clock" className="h-4 w-4 text-primary" />
                We usually reply within one business day.
              </p>
            </div>

            {/* Services */}
            <ul className="grid gap-4 sm:grid-cols-2">
              {SERVICES.map((s, i) => (
                <li
                  key={s.title}
                  className={`group relative overflow-hidden rounded-2xl border border-fg/10 bg-card/80 p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-fg/20 sm:p-6 ${
                    i % 2 === 1 ? "sm:translate-y-6 sm:hover:translate-y-5" : ""
                  }`}
                  style={{ boxShadow: "var(--shadow)" }}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 opacity-80 transition-opacity group-hover:opacity-100"
                    style={{ background: `linear-gradient(90deg, ${s.colors[0]}, ${s.colors[1]})` }}
                    aria-hidden
                  />
                  <span
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: s.colors[0] }}
                    aria-hidden
                  />
                  <span
                    className="relative flex h-12 w-12 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    style={{ background: `linear-gradient(135deg, ${s.colors[0]}, ${s.colors[1]})`, boxShadow: `0 10px 24px -10px ${s.colors[0]}` }}
                  >
                    <Icon name={s.icon as IconName} className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <h3 className="relative mt-5 font-display text-lg font-semibold tracking-tight text-fg">{s.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  <ul className="relative mt-4 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-md border border-fg/10 bg-fg/[0.04] px-2 py-0.5 text-[11px] font-medium text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          {/* Process */}
          <ol className="relative mt-14 grid grid-cols-2 gap-6 border-t border-fg/10 pt-10 sm:mt-16 lg:grid-cols-4">
            <span className="absolute left-[12%] right-[12%] top-[3.6rem] hidden h-px bg-gradient-to-r from-primary/0 via-primary/50 to-secondary/0 lg:block" aria-hidden />
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-fg/10 bg-card font-display text-sm font-bold text-primary shadow-[var(--shadow)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 font-semibold text-fg">{step.title}</span>
                <span className="text-sm text-muted">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
