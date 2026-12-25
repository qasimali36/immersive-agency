"use client";

import { Reveal } from "@/components/motion/Reveal";

const industries = [
  "E-commerce",
  "Healthcare",
  "Real Estate",
  "Professional Services",
  "SaaS & Technology",
  "Education",
  "Home Services",
  "Hospitality",
  "Finance",
  "Logistics",
  "Retail",
  "Startups",
];

export function Industries() {
  return (
    <section className="bg-[#07090E] section-pad">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label mb-6">Industries</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Built for
                <br />
                <span className="italic text-[#F4F2EC]/55">your world.</span>
              </h2>
              <p className="mt-7 body-md max-w-[360px]">
                We adapt our strategies to the realities of your market — because good marketing understands context.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-0 border-t border-[rgba(244,242,236,0.1)]">
              {industries.map((ind, i) => (
                <Reveal key={ind} delay={i * 0.03}>
                  <div className="border-b border-[rgba(244,242,236,0.1)] py-5 md:py-6 flex items-baseline gap-4 group">
                    <span className="text-[11px] font-mono text-[#F4F2EC]/65">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[22px] md:text-[28px] tracking-[-0.02em] text-[#F4F2EC]/78 group-hover:text-[#F4F2EC] transition-colors">{ind}</span>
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