"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const faqs = [
  { q: "What services does Avidon offer?", a: "We offer Google Ads management, performance marketing, web and software development, AI automation, call center and customer support services, sales outsourcing, lead generation, branding, and business process outsourcing. Our services can be combined into a single growth system." },
  { q: "Is Google Ads right for my business?", a: "Google Ads is often a strong fit when people are actively searching for your product or service. We look at your offer, margins, market, and goals to determine the right strategy — and we'll be honest if another channel makes more sense." },
  { q: "Which countries do you serve?", a: "We work with businesses in the United States, United Kingdom, Canada, Australia, Europe, the Middle East, and beyond. Our team operates globally." },
  { q: "Can you handle more than just marketing?", a: "Yes. Many clients come to us for Google Ads and also rely on us for landing pages, tracking, automation, customer support, or sales operations. We can act as one integrated partner." },
  { q: "How do we get started?", a: "Start with a consultation. We'll learn about your goals, review your current situation, and recommend a practical next step. From there, we define scope, timeline, and the right engagement model." },
  { q: "Do you offer dedicated teams for outsourcing?", a: "Yes. For call center, customer support, sales, and BPO services, we offer flexible engagement models including dedicated team options based on your needs." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="bg-[#07090E] section-pad">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label mb-6">Questions</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Good answers
                <br />
                <span className="italic text-[#F4F2EC]/55">build confidence.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-[rgba(244,242,236,0.12)]">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={faq.q} delay={i * 0.03}>
                    <div className="border-b border-[rgba(244,242,236,0.12)]">
                      <button
                        className="w-full py-6 md:py-7 flex items-start justify-between gap-6 text-left"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                      >
                        <span className="font-display text-[24px] md:text-[30px] leading-[1.15] tracking-[-0.02em] text-[#F4F2EC] pr-4">{faq.q}</span>
                        <span className={`mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(244,242,236,0.15)] flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45 bg-[#D7FF3A] text-[#07090E] border-[#D7FF3A]" : "text-[#F4F2EC]"}`}>
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-7 pr-12 text-[16px] leading-[1.85] text-[#F4F2EC]/65 max-w-[640px]">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}