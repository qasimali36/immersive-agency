"use client";

import { motion, useReducedMotion } from "framer-motion";

const items = [
  "Google Ads",
  "Performance Marketing",
  "Web Development",
  "AI Automation",
  "Call Center Solutions",
  "Sales Outsourcing",
  "Creative & Branding",
];

export function TrustStrip() {
  const reduce = useReducedMotion();
  const doubled = [...items, ...items];
  return (
    <div id="trust-strip" className="relative overflow-hidden border-y border-[rgba(244,242,236,0.08)] bg-[#080A10] py-4 text-[#F4F2EC] md:py-5">
      <div className="flex items-center">
        <div className="relative z-10 mr-6 hidden flex-shrink-0 items-center gap-2 border-r border-[rgba(244,242,236,0.12)] bg-[#080A10] py-1 pl-6 pr-6 sm:flex md:pl-10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D7FF3A]" />
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/56">
            What we do
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <motion.div
            className="flex w-max items-center gap-8 whitespace-nowrap md:gap-10"
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={reduce ? undefined : { duration: 32, ease: "linear", repeat: Infinity }}
          >
            {doubled.map((item, i) => (
              <span key={`${item}-${i}`} className="inline-flex items-center gap-8 md:gap-10">
                <span className={`font-display text-[20px] font-medium tracking-[-0.035em] md:text-[25px] ${i % items.length === 0 ? "text-[#D7FF3A]" : "text-[#F4F2EC]/72"}`}>
                  {item}
                </span>
                <span className="h-1 w-1 flex-shrink-0 rounded-full bg-[#F4F2EC]/25" aria-hidden="true" />
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
