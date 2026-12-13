import type { ReactNode } from "react";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={`reveal ${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} mb-12 sm:mb-16 ${className}`}>
      {eyebrow && (
        <span className="eyebrow mb-5">
          <span className="eyebrow-dot" />
          {eyebrow}
        </span>
      )}
      <h2 className="h-section">{title}</h2>
      {subtitle && <p className={`lead mt-5 ${centered ? "mx-auto max-w-2xl" : ""}`}>{subtitle}</p>}
    </div>
  );
}
