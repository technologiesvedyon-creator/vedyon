import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { venturesList } from "@/content/ventures";
import { Reveal } from "@/components/ui/reveal";

export const metadata = createPageMetadata({
  title: "Ventures — Vedyon Product Studio",
  description:
    "Explore Vedyon Technologies' proprietary product initiatives, led by our active venture Slyth (slyth.in).",
  path: "/ventures",
});

export default function VenturesPage() {
  const activeVentures = venturesList.filter(
    (v) => v.status === "ACTIVE PRODUCT"
  );
  const pipelineVentures = venturesList.filter(
    (v) => v.status !== "ACTIVE PRODUCT"
  );

  return (
    <div>
      {/* Header */}
      <section className="border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="eyebrow-label mb-5">VEDYON VENTURES</p>
            <h1 className="heading-hero text-4xl sm:text-6xl lg:text-[4.75rem] text-text-primary max-w-5xl">
              PROPRIETARY PRODUCTS.
              <br />
              BUILT FROM FIRST PRINCIPLES.
            </h1>
            <p className="mt-8 text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              Vedyon Technologies is not solely a client solutions firm. We
              invest our own engineering, strategy, and capital into developing
              independent digital products—gaining firsthand operational
              insight into what makes software endure.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Active Products */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="pb-10 border-b border-border">
            <p className="eyebrow-label mb-2">STAGE 01 // LIVE INITIATIVES</p>
            <h2 className="heading-section text-3xl sm:text-5xl text-text-primary">
              ACTIVE PRODUCTS.
            </h2>
          </div>

          <div className="mt-12 space-y-10">
            {activeVentures.map((venture) => (
              <Reveal key={venture.id}>
                <article className="border border-border-strong bg-bg-elevated grid grid-cols-1 lg:grid-cols-12">
                  {/* Editorial Typographic Monolith */}
                  <div className="lg:col-span-5 p-8 sm:p-12 bg-bg-subtle/70 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between min-h-[300px]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.68rem] tracking-[0.18em] uppercase px-2.5 py-1 border border-accent text-accent">
                        {venture.status}
                      </span>
                      <span className="font-mono text-xs text-text-secondary">
                        01
                      </span>
                    </div>

                    <div className="my-10">
                      <p className="font-wordmark font-bold text-5xl sm:text-6xl text-text-primary">
                        {venture.name}
                      </p>
                      <p className="mt-2 font-mono text-xs tracking-widest uppercase text-text-secondary">
                        https://www.slyth.in/
                      </p>
                    </div>

                    <p className="font-mono text-[0.68rem] tracking-widest uppercase text-text-secondary border-t border-border pt-4">
                      {venture.category}
                    </p>
                  </div>

                  {/* Verified Description & Link */}
                  <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                    <div className="space-y-4">
                      <p className="eyebrow-label">{venture.tagline}</p>
                      <h3 className="font-display text-3xl sm:text-4xl uppercase text-text-primary">
                        {venture.name}
                      </h3>
                      <p className="text-base text-text-secondary leading-relaxed">
                        {venture.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <p className="font-mono text-xs tracking-widest uppercase text-text-secondary">
                        Core Areas
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {venture.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="border border-border bg-bg-primary p-3.5 text-xs text-text-primary"
                          >
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {venture.url && (
                      <div>
                        <a
                          href={venture.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2.5 h-12 px-7 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-btn-hover transition-colors"
                        >
                          <span>VISIT OFFICIAL WEBSITE</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* In Development & Future Explorations */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="pb-10 border-b border-border">
            <p className="eyebrow-label mb-2">
              STAGE 02 &amp; 03 // VENTURE PIPELINE
            </p>
            <h2 className="heading-section text-3xl sm:text-5xl text-text-primary">
              IN DEVELOPMENT &amp; FUTURE EXPLORATIONS.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {pipelineVentures.map((item) => (
              <article
                key={item.id}
                className="border border-border p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-[0.68rem] tracking-[0.16em] uppercase px-2.5 py-1 border border-border-strong text-accent">
                    {item.status}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase text-text-primary">
                    {item.name}
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  {item.focusAreas.map((area) => (
                    <p
                      key={area}
                      className="font-mono text-xs text-text-secondary"
                    >
                      &bull; {area}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 border border-border bg-bg-elevated/60 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl uppercase text-text-primary">
                EXPLORING A PRODUCT PARTNERSHIP OR VENTURE IDEA?
              </h3>
              <p className="text-sm text-text-secondary">
                Reach out to discuss product architecture, co-development, or
                strategic collaboration.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-btn-bg text-btn-text text-xs font-medium tracking-[0.16em] uppercase hover:bg-btn-hover transition-colors shrink-0"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
