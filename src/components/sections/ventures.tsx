import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { venturesList } from "@/content/ventures";
import { Reveal } from "@/components/ui/reveal";

export function VenturesSection() {
  const featuredVenture = venturesList.find((v) => v.featured) ?? venturesList[0];
  const secondaryVentures = venturesList.filter((v) => v.id !== featuredVenture?.id);

  return (
    <section
      aria-labelledby="ventures-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-border">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow-label mb-4">04 // VEDYON VENTURES</p>
              <h2
                id="ventures-heading"
                className="heading-section text-4xl sm:text-5xl lg:text-[3.75rem] text-text-primary"
              >
                WE BUILD WHAT&apos;S NEXT.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Alongside client partnerships, Vedyon independently develops
                proprietary digital products and platforms—turning internal
                insights into focused software ventures.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Featured Active Venture: Slyth */}
        {featuredVenture && (
          <Reveal delay={0.08}>
            <div className="mt-14 border border-border bg-bg-elevated grid grid-cols-1 lg:grid-cols-12">
              {/* Left Typographic Product Showcase */}
              <div className="lg:col-span-5 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between bg-bg-subtle/60 min-h-[280px]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.68rem] tracking-[0.18em] uppercase px-2.5 py-1 border border-accent text-accent">
                    {featuredVenture.status}
                  </span>
                  <span className="font-mono text-xs text-text-secondary">
                    VENTURE // 01
                  </span>
                </div>

                <div className="my-10">
                  <p className="font-wordmark font-bold text-5xl sm:text-6xl tracking-tight text-text-primary">
                    {featuredVenture.name}
                  </p>
                  <p className="mt-2 font-mono text-xs tracking-widest uppercase text-text-secondary">
                    slyth.in
                  </p>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between text-xs text-text-secondary">
                  <span>{featuredVenture.category}</span>
                  <span>VEDYON PRODUCT STUDIO</span>
                </div>
              </div>

              {/* Right Verified Venture Details */}
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <p className="eyebrow-label">{featuredVenture.tagline}</p>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase text-text-primary">
                    {featuredVenture.name}
                  </h3>
                  <p className="text-base text-text-secondary leading-relaxed max-w-2xl">
                    {featuredVenture.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="font-mono text-xs tracking-widest uppercase text-text-secondary">
                    Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {featuredVenture.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-3.5 py-1.5 border border-border-strong text-xs text-text-primary bg-bg-primary"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  {featuredVenture.url && (
                    <a
                      href={featuredVenture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-btn-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>VISIT SLYTH.IN</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href="/ventures"
                    className="inline-flex items-center justify-center h-11 px-6 border border-border-strong text-xs font-medium tracking-[0.16em] uppercase text-text-primary hover:border-text-primary transition-colors"
                  >
                    EXPLORE VENTURE ROADMAP
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Pipeline: In Development & Future Explorations */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondaryVentures.map((venture, idx) => (
            <Reveal key={venture.id} delay={idx * 0.06}>
              <article className="h-full border border-border p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-accent">
                      {venture.status}
                    </span>
                    <span className="font-mono text-[0.68rem] tracking-widest uppercase text-text-secondary">
                      {venture.category}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl uppercase text-text-primary">
                    {venture.name}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {venture.description}
                  </p>
                </div>

                <div className="border-t border-border pt-4 flex flex-wrap gap-2">
                  {venture.focusAreas.map((focus) => (
                    <span
                      key={focus}
                      className="font-mono text-[0.68rem] text-text-secondary"
                    >
                      &bull; {focus}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
