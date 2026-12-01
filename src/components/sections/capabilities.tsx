"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { capabilityCategories } from "@/content/services";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function CapabilitiesSection() {
  const [openId, setOpenId] = useState<string>(capabilityCategories[0]?.id ?? "digital-products");

  const toggleCategory = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-border">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow-label mb-4">02 // WHAT WE DO</p>
              <h2
                id="capabilities-heading"
                className="heading-section text-4xl sm:text-5xl lg:text-[3.75rem] text-text-primary"
              >
                COMPLEX CHALLENGES.
                <br />
                THOUGHTFUL TECHNOLOGY.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                We organize our client work into five disciplined capability
                areas—each designed to solve concrete operational problems and
                build durable competitive advantage.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Editorial Accordion */}
        <div className="divide-y divide-border border-b border-border">
          {capabilityCategories.map((category) => {
            const isOpen = openId === category.id;
            const panelId = `capability-panel-${category.id}`;
            const buttonId = `capability-trigger-${category.id}`;

            return (
              <div key={category.id} className="transition-colors">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCategory(category.id)}
                    className="w-full py-7 sm:py-9 text-left grid grid-cols-12 gap-4 items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-xs tracking-widest text-accent">
                      {category.index}
                    </span>

                    <span className="col-span-8 sm:col-span-5 font-display text-2xl sm:text-3xl lg:text-[2.15rem] uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors">
                      {category.title}
                    </span>

                    <span className="hidden sm:block sm:col-span-5 text-sm text-text-secondary pr-4">
                      {category.tagline}
                    </span>

                    <span className="col-span-2 sm:col-span-1 flex justify-end">
                      <span
                        className={cn(
                          "w-9 h-9 border border-border-strong inline-flex items-center justify-center transition-colors",
                          isOpen
                            ? "bg-btn-bg text-btn-text border-btn-bg"
                            : "text-text-primary group-hover:border-text-primary"
                        )}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-9 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8"
                  >
                    <div className="lg:col-start-2 lg:col-span-5 space-y-4">
                      <p className="text-sm sm:text-base text-text-primary leading-relaxed">
                        {category.summary}
                      </p>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        <strong className="font-medium text-text-primary">
                          Business value:{" "}
                        </strong>
                        {category.expectedOutcomes[0]}
                      </p>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="eyebrow-label mb-3">Core Scope</p>
                      <ul className="space-y-2 border-l border-border-strong pl-4">
                        {category.deliverables.map((item) => (
                          <li
                            key={item}
                            className="text-sm text-text-primary"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-2 flex lg:items-end lg:justify-end">
                      <Link
                        href={`/services#${category.id}`}
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.15em] uppercase text-text-primary border-b border-text-primary pb-1 hover:text-accent hover:border-accent transition-colors"
                      >
                        <span>Explore Scope</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            Available through structured project engagements or ongoing
            technology partnerships.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 h-11 px-6 border border-border-strong text-xs font-medium tracking-[0.16em] uppercase text-text-primary hover:border-text-primary transition-colors"
          >
            <span>VIEW FULL CAPABILITIES</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
