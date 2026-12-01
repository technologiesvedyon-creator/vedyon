import Link from "next/link";
import { primaryNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { VedyonLogo } from "@/components/brand/vedyon-logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-primary text-text-primary">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-border">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              aria-label="Vedyon Technologies — Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <VedyonLogo variant="full" tone="surface" showSubtext />
            </Link>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              {siteConfig.philosophy}
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-xs tracking-wider text-text-primary underline underline-offset-4 decoration-border-strong hover:decoration-accent transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="eyebrow-label">Navigation</p>
            <ul className="space-y-2.5">
              {primaryNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ventures & Direction Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="eyebrow-label">Ventures &amp; Solutions</p>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link
                  href="/services"
                  className="hover:text-text-primary transition-colors"
                >
                  Business Technology Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/ventures"
                  className="hover:text-text-primary transition-colors"
                >
                  Proprietary Product Development
                </Link>
              </li>
              <li>
                <a
                  href="https://www.slyth.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-text-primary hover:text-accent transition-colors"
                >
                  <span>Slyth (Active Venture)</span>
                  <span aria-hidden="true" className="text-xs">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Positioning */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-secondary">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.7rem] tracking-[0.16em] uppercase">
            BUILD THE FUTURE. STAY AHEAD.
          </p>
        </div>
      </div>
    </footer>
  );
}
