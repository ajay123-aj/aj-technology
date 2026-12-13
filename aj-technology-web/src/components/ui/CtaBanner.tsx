import Link from "next/link";
import Icon from "@/components/Icon";

export default function CtaBanner({
  title = "Ready to put your business on autopilot?",
  subtitle = "Tell us what you’re building. We’ll help you pick the right product — or build something custom.",
  primary = { href: "/contact", label: "Talk to us" },
  secondary = { href: "/products", label: "Explore products" },
}: {
  title?: string;
  subtitle?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="section pt-0">
      <div className="container-x">
        <div className="cta-box reveal relative isolate overflow-hidden rounded-3xl border border-fg/10 bg-bg px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="cta-panel absolute inset-0 -z-10" />
          <div className="aurora -z-10" aria-hidden>
            <span />
            <span />
          </div>
          <div
            className="absolute inset-0 -z-10 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgb(var(--grid-line) / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / 0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
            }}
            aria-hidden
          />
          <h2 className="h-section mx-auto max-w-3xl">{title}</h2>
          <p className="lead mx-auto mt-5 max-w-2xl">{subtitle}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={primary.href} className="btn-primary px-6 py-3.5 text-base">
              {primary.label}
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link href={secondary.href} className="btn-ghost px-6 py-3.5 text-base">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
