"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { primaryNavCta, primaryNavItems } from "@/config/navigation";
import { VedyonLogo } from "@/components/brand/vedyon-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-nav-bg text-nav-text border-b border-nav-border transition-colors duration-300">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          href="/"
          aria-label="Vedyon Technologies — Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <VedyonLogo variant="full" tone="navbar" showSubtext />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {primaryNavItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[0.8125rem] tracking-[0.12em] uppercase transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isActive
                    ? "text-nav-text font-medium after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-px after:bg-nav-text"
                    : "text-nav-muted hover:text-nav-text"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href={primaryNavCta.href}
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 border border-nav-text text-nav-text text-[0.75rem] font-medium tracking-[0.16em] uppercase hover:bg-nav-text hover:text-nav-bg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {primaryNavCta.label}
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-nav-border text-nav-text hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-nav-bg text-nav-text border-t border-nav-border px-5 sm:px-8 py-8 min-h-[calc(100vh-4.5rem)] flex flex-col justify-between"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {primaryNavItems.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-baseline justify-between py-4 border-b border-nav-border font-display text-3xl uppercase tracking-wide transition-opacity",
                    isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs opacity-60">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 space-y-4">
            <Link
              href={primaryNavCta.href}
              className="flex items-center justify-center w-full h-12 bg-nav-text text-nav-bg text-xs font-medium tracking-[0.18em] uppercase"
            >
              {primaryNavCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
