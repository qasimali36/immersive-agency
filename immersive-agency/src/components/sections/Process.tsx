"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

const steps = [
  { num: "01", title: "Discover", description: "We learn your business, your audience, and what success actually looks like. No assumptions — just clarity." },
  { num: "02", title: "Strategize", description: "We build a practical plan: the right channels, the right message, the right structure. Every move has a reason." },
  { num: "03", title: "Build", description: "We bring the strategy to life — campaigns, websites, systems, and creative that work together." },
  { num: "04", title: "Launch", description: "We go live with confidence. Tracking is verified, details are checked, and everything is ready to perform." },
  { num: "05", title: "Optimize", description: "We measure, learn, and improve. Growth isn't a one-time event — it's a system we keep refining." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);

  return (
    <section ref={ref} className="bg-[#0A0D14] text-[#F4F2EC] section-pad overflow-hidden border-y border-[rgba(244,242,236,0.08)]">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-16 md:mb-20">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label label-light mb-6">How we work</p>
              <h2 className="display-xl text-[#F4F2EC]">
                A process built
                <br />
                <span className="text-[#D7FF3A] italic">for momentum.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:flex lg:items-end">
            <Reveal delay={0.1}>
              <p className="text-[17px] leading-[1.85] text-[#F4F2EC]/65 max-w-[440px]">
                Clear thinking. Disciplined execution. Continuous improvement. We keep the process simple so the work can be exceptional.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[15px] md:left-[27px] top-0 bottom-0 w-px bg-[#141210]/[0.12] hidden sm:block" aria-hidden="true">
            <motion.div
              className="w-full bg-[#D7FF3A] origin-top"
              style={reduce ? { scaleY: 1, height: "100%" } : { scaleY: lineScale, height: "100%" }}
            />
          </div>

          <div className="space-y-0">
            {steps.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.05}>
                <div className="grid grid-cols-1 sm:grid-cols-[56px_1fr] md:grid-cols-[56px_minmax(0,340px)_1fr] gap-4 md:gap-10 py-8 md:py-10 border-t border-[rgba(244,242,236,0.1)]">
                  <div className="flex items-start">
                    <span className="relative z-10 flex h-[32px] w-[32px] md:h-[56px] md:w-[56px] items-center justify-center rounded-full border border-[#F4F2EC]/15 bg-[#07090E] text-[11px] md:text-[12px] font-mono text-[#D7FF3A]">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-[36px] md:text-[52px] leading-[0.95] tracking-[-0.03em] text-[#F4F2EC]">
                    {step.title}
                  </h3>
                  <p className="text-[16px] leading-[1.85] text-[#F4F2EC]/65 max-w-[540px] sm:col-start-2 md:col-start-3 md:pt-2">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}