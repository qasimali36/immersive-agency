"use client";

import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";

const pillars = [
  {
    num: "01",
    title: "Performance first.",
    description: "We start with outcomes. Whether it's a Google Ads campaign or a customer support team, everything is built around measurable business impact.",
  },
  {
    num: "02",
    title: "One integrated partner.",
    description: "Strategy, ads, design, development, automation, and operations — under one roof. Fewer handoffs. More momentum.",
  },
  {
    num: "03",
    title: "Built to scale.",
    description: "We create systems, not one-offs. The work we do today should make your next stage of growth easier.",
  },
  {
    num: "04",
    title: "Clear communication.",
    description: "No jargon. No black boxes. You'll always know what we're doing, why we're doing it, and how it's performing.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-[#0A0D14] section-pad overflow-hidden">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label mb-6">Why Avidon</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Not just an agency.
                <br />
                <span className="italic text-[#F4F2EC]/55">A growth partner.</span>
              </h2>
              <p className="mt-8 body-lg max-w-[440px]">
                We combine performance marketing, technology, and operational expertise to help businesses attract customers, run smarter, and scale with confidence.
              </p>
              <div className="mt-10">
                <TransitionLink href="/about" className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#F4F2EC] group">
                  About our approach
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </TransitionLink>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="mt-14 hidden lg:block">
              <div className="relative aspect-[4/5] border border-[rgba(244,242,236,0.14)] overflow-hidden bg-[#0A0D14]">
                <div className="absolute inset-0 overflow-hidden" data-parallax-wrap><img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                  alt="A team collaborating around a laptop in a modern workspace"
                  className="duotone h-full w-full object-cover scale-[1.12]" data-parallax="28"
                  loading="lazy"
                /></div>
                <div className="absolute inset-0 bg-[#F4F2EC]/15" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-flex items-center gap-3 rounded-full bg-[#07090E]/95 backdrop-blur px-5 py-3 text-[13px] text-[#F4F2EC]">
                    <span className="h-2 w-2 rounded-full bg-[#D7FF3A]" />
                    Built for ambitious businesses
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-20">
            <div className="space-y-0 border-t border-[rgba(244,242,236,0.12)]">
              {pillars.map((p, i) => (
                <Reveal key={p.num} delay={i * 0.06}>
                  <div className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-8 md:py-10 border-b border-[rgba(244,242,236,0.12)]">
                    <span className="text-[12px] font-mono text-[#F4F2EC]/65 pt-2">{p.num}</span>
                    <div>
                      <h3 className="font-display text-[32px] md:text-[42px] leading-[1.05] tracking-[-0.03em] text-[#F4F2EC] mb-4">
                        {p.title}
                      </h3>
                      <p className="text-[16px] leading-[1.85] text-[#F4F2EC]/65 max-w-[560px]">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}