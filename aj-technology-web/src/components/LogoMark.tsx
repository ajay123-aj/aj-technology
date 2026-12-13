import { useId } from "react";

/** Aj Technology brand mark: an "A" peak flowing into a "j" with a signal-node dot. */
export default function LogoMark({ className = "h-9 w-9", title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7C4DFF" />
          <stop offset="0.55" stopColor="#3B64F6" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id={`${id}gl`} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}bg)`} />
      <rect width="64" height="64" rx="16" fill={`url(#${id}gl)`} />
      <g fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11.5 47 L24 17 L36.5 47 H38 a9.5 9.5 0 0 0 9.5 -9.5 V27" />
        <path d="M17.5 37.5 H30.5" />
      </g>
      <circle cx="47.5" cy="16.5" r="6.5" fill="#fff" fillOpacity="0.3" className="animate-pulse-dot" />
      <circle cx="47.5" cy="16.5" r="3.6" fill="#fff" />
    </svg>
  );
}
