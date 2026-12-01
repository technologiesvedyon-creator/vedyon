import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroArchitecturalVisual } from "@/components/brand/architectural-visuals";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-border overflow-hidden"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 relative z-10">
            <Reveal>
              <p className="eyebrow-label mb-6">
                VEDYON TECHNOLOGIES // HYBRID TECHNOLOGY COMPANY
              </p>

              {/* Editorial Serif Headline with subtle desktop overlap into visual boundary */}
              <h1
                id="hero-heading"
                className="heading-hero text-[3.1rem] sm:text-[4.6rem] md:text-[5.5rem] xl:text-[6.4rem] text-text-primary lg:-mr-16"
              >
                BUILD THE FUTURE.
                <br />
                STAY AHEAD.
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 sm:mt-10 max-w-xl space-y-4 border-l border-border-strong pl-5 sm:pl-6">
                <p className="text-base sm:text-lg text-text-primary leading-relaxed">
                  Technology is changing how businesses compete, operate and
                  grow.
                </p>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  Vedyon Technologies helps ambitious businesses leverage modern
                  technology to unlock growth, improve efficiency and build
                  scalable digital foundations.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-7 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-btn-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>START BUILDING</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center h-12 px-7 border border-border-strong text-text-primary text-xs font-medium tracking-[0.16em] uppercase hover:border-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  EXPLORE WHAT WE DO
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Architectural Visual */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <HeroArchitecturalVisual />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
