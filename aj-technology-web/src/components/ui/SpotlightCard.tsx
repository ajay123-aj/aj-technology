"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/** Card whose border and background glow follow the cursor. `glow` is an RGB triplet, e.g. "0 229 255". */
export default function SpotlightCard({
  children,
  className = "",
  glow,
  style,
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`card spotlight ${className}`}
      style={{ ...(glow ? ({ "--glow": glow } as CSSProperties) : {}), ...style }}
    >
      {children}
    </div>
  );
}
