"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

type Theme = "light" | "dark";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "light" ? "dark" : "light";
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.classList.remove("light", "dark");
    root.classList.add(next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
    window.setTimeout(() => root.classList.remove("theme-switching"), 350);
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Dark mode" : "Light mode"}
      className={`relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-fg/10 bg-card/60 text-fg backdrop-blur transition hover:border-fg/25 hover:bg-card ${className}`}
    >
      <span
        className={`absolute transition-all duration-500 ${isLight ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      >
        <Icon name="moon" className="h-[18px] w-[18px]" />
      </span>
      <span
        className={`absolute transition-all duration-500 ${isLight ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
      >
        <Icon name="sun" className="h-[18px] w-[18px]" />
      </span>
    </button>
  );
}
