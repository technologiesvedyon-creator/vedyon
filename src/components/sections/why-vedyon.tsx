import { whyVedyonPillars } from "@/content/company";
import { Reveal } from "@/components/ui/reveal";

export function WhyVedyonSection() {
  return (
    <section
      aria-labelledby="why-vedyon-heading"
      className="border-b border-border py-20 sm:py-28 bg-bg-elevated/50"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-border">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow-label mb-4">03 // WHY VEDYON</p>
              <h2
                id="why-vedyon-heading"
                className="heading-section text-4xl sm:text-5xl lg:text-[3.75rem] text-text-primary"
              >
                BUILT BY BUILDERS.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg text-text-primary leading-relaxed">
                We think like founders, not outsourced developers.
              </p>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Because Vedyon conceives, architects, and operates its own
                proprietary digital products, we bring firsthand experience in
                product strategy, engineering execution, scalability, and
                real-world operational trade-offs to every client engagement.
              </p>
            </Reveal>
          </div>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {whyVedyonPillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={idx * 0.04}>
              <article className="h-full p-7 sm:p-9 border-r border-b border-border bg-bg-primary/60 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs tracking-widest text-accent">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl uppercase tracking-tight text-text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
