import type { ReactNode } from "react";

/** Hero used by inner pages: aurora glow, eyebrow, big title and optional actions/children. */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="aurora" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="container-x relative text-center">
        {eyebrow && (
          <span className="eyebrow reveal mb-6">
            <span className="eyebrow-dot" />
            {eyebrow}
          </span>
        )}
        <h1 className="h-display reveal mx-auto max-w-4xl" style={{ "--d": "60ms" } as React.CSSProperties}>
          {title}
        </h1>
        {subtitle && (
          <p className="lead reveal mx-auto mt-6 max-w-2xl" style={{ "--d": "120ms" } as React.CSSProperties}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="reveal mt-9" style={{ "--d": "180ms" } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
