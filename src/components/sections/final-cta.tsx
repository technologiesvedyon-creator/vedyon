import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="py-24 sm:py-32 bg-bg-elevated/60"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <Reveal>
            <p className="eyebrow-label mb-5">06 // INITIATE CONVERSATION</p>
            <h2
              id="final-cta-heading"
              className="heading-hero text-4xl sm:text-6xl lg:text-[4.75rem] text-text-primary"
            >
              THE FUTURE WON&apos;T WAIT.
              <br />
              NEITHER SHOULD YOUR BUSINESS.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-7 text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              Whether you&apos;re modernizing an existing business, developing a
              digital product or exploring new possibilities with technology,
              the next step begins with a conversation.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 h-13 px-8 py-4 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.18em] uppercase hover:bg-btn-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>LET&apos;S BUILD SOMETHING REMARKABLE.</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
