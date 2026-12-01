import { processStages } from "@/content/company";
import { Reveal } from "@/components/ui/reveal";

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-border">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow-label mb-4">05 // OUR PROCESS</p>
              <h2
                id="process-heading"
                className="heading-section text-4xl sm:text-5xl lg:text-[3.75rem] text-text-primary"
              >
                FROM POSSIBILITY
                <br />
                TO PROGRESS.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                A disciplined seven-stage lifecycle engineered to move ideas
                from initial clarity into reliable, continuously evolving
                production systems.
              </p>
            </Reveal>
          </div>
        </div>

        {/* 7-Stage Connected Process Timeline */}
        <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 border-t border-l border-border">
          {processStages.map((stage, idx) => (
            <li
              key={stage.step}
              className="border-r border-b border-border p-6 lg:p-5 xl:p-6 flex flex-col justify-between bg-bg-primary hover:bg-bg-elevated/70 transition-colors"
            >
              <Reveal delay={idx * 0.03}>
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
                    <span className="font-mono text-xs tracking-widest text-accent">
                      {stage.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-accent inline-block"
                    />
                  </div>
                  <h3 className="font-display text-xl xl:text-2xl uppercase tracking-tight text-text-primary">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium text-text-primary leading-snug">
                    {stage.description}
                  </p>
                  <p className="mt-2.5 text-xs text-text-secondary leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
