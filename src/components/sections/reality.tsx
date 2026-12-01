import { changingWorldForces } from "@/content/company";
import { siteConfig } from "@/config/site";
import { SystemsBridgeVisual } from "@/components/brand/architectural-visuals";
import { Reveal } from "@/components/ui/reveal";

export function RealitySection() {
  return (
    <section
      aria-labelledby="reality-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-14 border-b border-border">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow-label mb-4">01 // MARKET REALITY</p>
              <h2
                id="reality-heading"
                className="heading-section text-4xl sm:text-5xl lg:text-[3.75rem] text-text-primary"
              >
                THE WORLD IS CHANGING.
                <br />
                BUSINESS MUST TOO.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <blockquote className="border-l-2 border-accent pl-5 py-1 text-base sm:text-lg text-text-primary font-editorial italic leading-relaxed">
                &ldquo;{siteConfig.philosophy}&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Asymmetric Split: Bridge Diagram + Structured Forces */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <p className="text-base text-text-secondary leading-relaxed">
                Across every industry, operational speed and digital capability
                now separate market leaders from organizations struggling to
                keep pace. Vedyon serves as the structural bridge between where
                your business operates today and the technological foundation it
                requires tomorrow.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <SystemsBridgeVisual />
            </Reveal>
          </div>

          <div className="lg:col-span-7 divide-y divide-border border-t border-b border-border">
            {changingWorldForces.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 0.04}>
                <div className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs tracking-widest text-accent">
                    {item.code}
                  </span>
                  <h3 className="sm:col-span-4 font-sans font-medium text-base text-text-primary">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
