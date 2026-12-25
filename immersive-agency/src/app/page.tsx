import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { GoogleAdsShowcase } from "@/components/sections/GoogleAdsShowcase";
import { DepthStory } from "@/components/sections/DepthStory";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { WhyUs } from "@/components/sections/WhyUs";
import { CaseStudiesPreview } from "@/components/sections/CaseStudiesPreview";
import { Process } from "@/components/sections/Process";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <TrustStrip />
      <GoogleAdsShowcase />
      <DepthStory />
      <ServicesShowcase />
      <WhyUs />
      <CaseStudiesPreview />
      <Process />
      <Industries />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
