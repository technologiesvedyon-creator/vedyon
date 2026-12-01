import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { capabilityCategories, engagementModels } from "@/content/services";
import { Reveal } from "@/components/ui/reveal";

export const metadata = createPageMetadata({
  title: "What We Do — Services & Capabilities",
  description:
    "Explore Vedyon Technologies' five core capabilities: Digital Products, Intelligent Systems, Business Infrastructure, Digital Transformation, and Continuous Evolution.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="eyebrow-label mb-5">WHAT WE DO // CAPABILITIES</p>
            <h1 className="heading-hero text-4xl sm:text-6xl lg:text-[4.75rem] text-text-primary max-w-5xl">
              SOLUTIONS ENGINEERED FOR COMMERCIAL IMPACT.
            </h1>
            <p className="mt-8 text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              We begin with the business challenge, determine the appropriate
              technological direction, and engineer systems built to remain
              dependable as your company grows.
            </p>
          </Reveal>

          {/* Quick Anchor Index */}
          <div className="mt-10 pt-8 border-t border-border flex flex-wrap gap-3">
            {capabilityCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 border border-border-strong text-xs font-mono tracking-wider uppercase text-text-primary hover:border-text-primary transition-colors"
              >
                <span className="text-accent">{cat.index}</span>
                <span>{cat.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Capability Breakdowns */}
      <section className="border-b border-border divide-y divide-border">
        {capabilityCategories.map((cat) => (
          <article
            key={cat.id}
            id={cat.id}
            className="scroll-mt-24 py-16 sm:py-24"
          >
            <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-border">
                  <div className="lg:col-span-6">
                    <span className="eyebrow-label">
                      CAPABILITY {cat.index}
                    </span>
                    <h2 className="mt-3 heading-section text-3xl sm:text-5xl text-text-primary">
                      {cat.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-6 flex items-end">
                    <p className="text-base text-text-secondary leading-relaxed">
                      {cat.summary}
                    </p>
                  </div>
                </div>

                {/* Structured 2x2 Matrix per Capability */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border border-border p-7 space-y-3 bg-bg-elevated/40">
                    <p className="eyebrow-label">01 // BUSINESS PROBLEM</p>
                    <p className="text-sm sm:text-base text-text-primary leading-relaxed">
                      {cat.businessProblem}
                    </p>
                  </div>

                  <div className="border border-border p-7 space-y-3 bg-bg-elevated/40">
                    <p className="eyebrow-label">
                      02 // TECHNOLOGICAL APPROACH
                    </p>
                    <p className="text-sm sm:text-base text-text-primary leading-relaxed">
                      {cat.technologicalApproach}
                    </p>
                  </div>

                  <div className="border border-border p-7 space-y-4">
                    <p className="eyebrow-label">
                      03 // WHAT CAN BE DEVELOPED
                    </p>
                    <ul className="space-y-2.5 text-sm text-text-secondary">
                      {cat.whatCanBeDeveloped.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="text-accent font-mono text-xs mt-1">
                            —
                          </span>
                          <span className="text-text-primary">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-border p-7 space-y-4">
                    <p className="eyebrow-label">
                      04 // EXPECTED BUSINESS OUTCOMES
                    </p>
                    <ul className="space-y-2.5 text-sm text-text-secondary">
                      {cat.expectedOutcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span className="text-accent font-mono text-xs mt-1">
                            +
                          </span>
                          <span className="text-text-primary">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      {/* Engagement Options */}
      <section className="border-b border-border py-20 sm:py-28 bg-bg-elevated/50">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="pb-12 border-b border-border">
            <p className="eyebrow-label mb-3">ENGAGEMENT OPTIONS</p>
            <h2 className="heading-section text-3xl sm:text-5xl text-text-primary">
              STRUCTURED FOR YOUR STAGE OF GROWTH.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {engagementModels.map((model) => (
              <div
                key={model.id}
                className="border border-border-strong bg-bg-primary p-8 sm:p-10 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-4">
                  <p className="eyebrow-label">{model.subtitle}</p>
                  <h3 className="font-display text-3xl uppercase text-text-primary">
                    {model.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {model.description}
                  </p>
                </div>

                <div className="space-y-3 border-t border-border pt-6">
                  <p className="font-mono text-xs tracking-widest uppercase text-text-secondary">
                    Well Suited For
                  </p>
                  <ul className="space-y-2 text-sm text-text-primary">
                    {model.bestFor.map((point) => (
                      <li key={point}>&bull; {point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Enquiry CTA */}
          <div className="mt-14 border border-border p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl uppercase text-text-primary">
                DISCUSS YOUR TECHNICAL REQUIREMENTS.
              </h3>
              <p className="text-sm text-text-secondary">
                Share your business challenge and we will propose an
                appropriate path forward.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-7 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-btn-hover transition-colors shrink-0"
            >
              <span>INITIATE ENQUIRY</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
