import { createPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/hero";
import { RealitySection } from "@/components/sections/reality";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { WhyVedyonSection } from "@/components/sections/why-vedyon";
import { VenturesSection } from "@/components/sections/ventures";
import { ProcessSection } from "@/components/sections/process";
import { FinalCtaSection } from "@/components/sections/final-cta";

export const metadata = createPageMetadata({
  title: "Vedyon Technologies — Build the Future. Stay Ahead.",
  description:
    "Vedyon Technologies partners with ambitious businesses to modernize operations, engineer scalable software, and build proprietary digital products.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RealitySection />
      <CapabilitiesSection />
      <WhyVedyonSection />
      <VenturesSection />
      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
