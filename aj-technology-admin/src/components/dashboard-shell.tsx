"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoutIconButton } from "@/components/logout-button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/contexts/auth-context";

type NavItem = { href: string; label: string };
type NavGroup = { label?: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  {
    items: [{ href: "/dashboard", label: "Dashboard" }],
  },
  {
    items: [{ href: "/admins", label: "Admins" }],
  },
  {
    label: "AJ Web",
    items: [
      { href: "/aj-web/leads", label: "Leads" },
      { href: "/aj-web/contacts", label: "Contact leads" },
      { href: "/aj-web/blogs", label: "Blogs" },
    ],
  },
  {
    label: "AJ Email Editor",
    items: [
      { href: "/aj-email-editor/leads", label: "Leads" },
      { href: "/aj-email-editor/contacts", label: "Contact leads" },
    ],
  },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      {open ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      )}
    </svg>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout, isSuperAdmin } = useAuth();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (!navOpen) {
      document.body.style.overflow = "";
      return;
    }
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => {
      document.body.style.overflow = mq.matches ? "hidden" : "";
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  function closeNav() {
    setNavOpen(false);
  }

  return (
    <div className="flex min-h-screen min-w-0 bg-[var(--background)] text-[var(--foreground)]">
      {navOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-zinc-900/40 backdrop-blur-[2px] dark:bg-black/60 lg:hidden"
          onClick={closeNav}
        />
      ) : null}

      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-56 shrink-0 flex-col border-r border-[var(--menu-border)] bg-[var(--menu-surface)] shadow-[4px_0_24px_-12px_rgba(0,0,0,0.08)] transition-transform duration-200 ease-out dark:shadow-[4px_0_32px_-12px_rgba(0,0,0,0.45)] lg:static lg:z-auto lg:translate-x-0 lg:shadow-none ${
          navOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="border-b border-[var(--menu-border)] bg-[var(--menu-surface-muted)] px-4 py-4">
          <Link href="/dashboard" onClick={closeNav} className="block">
            <Logo />
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-4 overflow-y-auto bg-[var(--menu-surface)] p-2">
          {navGroups.map((group, gi) => (
            <div key={gi}>
              {group.label ? (
                <p
                  className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--menu-group-label)" }}
                >
                  {group.label}
                </p>
              ) : null}
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeNav}
                      className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "text-[var(--menu-nav-active-fg)]"
                          : "text-zinc-600 hover:bg-[var(--menu-nav-hover)] dark:text-zinc-400"
                      }`}
                      style={
                        active
                          ? { backgroundColor: "var(--menu-nav-active-bg)" }
                          : undefined
                      }
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-[var(--menu-border)] bg-[var(--menu-surface-muted)] p-3 text-xs text-zinc-500 dark:text-zinc-400">
          {isSuperAdmin ? "Super admin" : "Admin"}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col bg-[var(--background)] lg:min-h-screen">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-[var(--menu-border)] bg-[var(--menu-surface)] px-3 sm:gap-3 sm:px-6">
          <button
            type="button"
            className="rounded-lg p-2 text-zinc-700 lg:hidden dark:text-zinc-300"
            onClick={() => setNavOpen((o) => !o)}
            aria-expanded={navOpen}
            aria-controls="dashboard-sidebar"
          >
            <span className="sr-only">
              {navOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
            <MenuIcon open={navOpen} />
          </button>
          <span className="min-w-0 flex-1 truncate text-sm text-zinc-600 dark:text-zinc-400">
            {user?.email}
          </span>
          <ThemeToggle />
          <LogoutIconButton
            onClick={() => {
              closeNav();
              logout();
            }}
          />
        </header>
        <main className="min-w-0 flex-1 overflow-x-auto overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
