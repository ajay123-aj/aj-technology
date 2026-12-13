"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LogoMark from "@/components/LogoMark";
import Icon from "@/components/Icon";
import ThemeToggle from "@/components/ui/ThemeToggle";
import ProductMark from "@/components/ui/ProductMark";
import StatusBadge from "@/components/ui/StatusBadge";
import { NAV_LINKS } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group inline-flex items-center gap-2.5" aria-label="Aj Technology home">
      <LogoMark className="h-9 w-9 drop-shadow-[0_6px_14px_rgb(var(--primary)/0.35)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="font-display text-lg font-bold tracking-tight text-fg">
        Aj<span className="text-gradient"> Technology</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const openMenu = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 140);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          scrolled || mobileOpen
            ? "border-fg/10 bg-bg/70 shadow-[var(--shadow)] backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Main navigation" className="flex h-16 items-center justify-between px-3 sm:px-5">
          <Logo onClick={() => setMobileOpen(false)} />

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) =>
              link.href === "/products" ? (
                <li key={link.href} className="relative" onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
                  <Link
                    href={link.href}
                    className={`nav-link inline-flex items-center gap-1 ${isActive(link.href) ? "active" : ""}`}
                    aria-haspopup="true"
                    aria-expanded={menuOpen}
                    onFocus={openMenu}
                  >
                    {link.label}
                    <svg className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </Link>
                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-3"
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget as Node)) setMenuOpen(false);
                        }}
                      >
                        <div className="card grid grid-cols-2 gap-1 bg-card/95 p-2">
                          {PRODUCTS.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/products/${p.slug}`}
                              className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-fg/[0.05]"
                            >
                              <ProductMark product={p} size="sm" />
                              <span className="min-w-0">
                                <span className="flex items-center gap-2 text-sm font-semibold text-fg">
                                  {p.name}
                                  {p.status !== "live" && <StatusBadge status={p.status} />}
                                </span>
                                <span className="mt-0.5 line-clamp-1 text-xs text-muted">{p.tagline}</span>
                              </span>
                            </Link>
                          ))}
                          <Link
                            href="/products"
                            className="flex items-center justify-between rounded-xl bg-gradient-to-r from-primary/15 to-secondary/15 p-3 text-sm font-semibold text-fg transition hover:from-primary/25 hover:to-secondary/25"
                          >
                            View all products
                            <Icon name="arrow-right" className="h-4 w-4" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={link.href}>
                  <Link href={link.href} className={`nav-link ${isActive(link.href) ? "active" : ""}`}>
                    {link.label}
                    {isActive(link.href) && (
                      <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-primary to-secondary" />
                    )}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact" className="btn-primary hidden px-4 py-2.5 md:inline-flex">
              Get started
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-fg/10 bg-card/60 text-fg md:hidden"
              onClick={() => setMobileOpen((o) => !o)}
            >
              <Icon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden md:hidden"
            >
              <div className="space-y-1 border-t border-fg/10 px-3 pb-4 pt-3">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium ${
                      isActive(link.href) ? "bg-fg/[0.06] text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <p className="px-3 pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Products</p>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {PRODUCTS.map((p) => (
                    <Link key={p.slug} href={`/products/${p.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-fg/[0.05]">
                      <ProductMark product={p} size="sm" />
                      <span className="text-sm font-medium text-fg">{p.name}</span>
                    </Link>
                  ))}
                </div>
                <Link href="/contact" className="btn-primary mt-3 w-full">
                  Get started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
