import { useId } from "react";

/** Aj Technology brand mark — same artwork as aj-technology-web (public/brand/logo-mark.svg) and src/app/icon.svg. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  // useId output can contain characters that break url(#…) references
  const id = `aj-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Aj Technology">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7C4DFF" />
          <stop offset="0.55" stopColor="#3B64F6" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id={`${id}-gl`} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}-bg)`} />
      <rect width="64" height="64" rx="16" fill={`url(#${id}-gl)`} />
      <g fill="none" stroke="#fff" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M11.5 47 L24 17 L36.5 47 H38 a9.5 9.5 0 0 0 9.5 -9.5 V27" />
        <path d="M17.5 37.5 H30.5" />
      </g>
      <circle cx="47.5" cy="16.5" r="6.5" fill="#fff" fillOpacity={0.28} />
      <circle cx="47.5" cy="16.5" r="3.6" fill="#fff" />
    </svg>
  );
}

/** Mark + "Aj Technology / Admin" wordmark (gradient matches the website logo). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <div className="min-w-0 leading-tight">
        <p className="truncate text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Aj{" "}
          <span className="bg-gradient-to-r from-[#7C4DFF] via-[#3B64F6] to-[#06B6D4] bg-clip-text text-transparent">
            Technology
          </span>
        </p>
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Admin</p>
      </div>
    </div>
  );
}
