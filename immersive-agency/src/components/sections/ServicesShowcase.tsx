"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { serviceCategories } from "@/config/services";

const categoryImages: Record<string, string> = {
  "Performance Marketing": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
  "Web & Technology": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1400&auto=format&fit=crop",
  "AI & Automation": "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop",
  "Call Center & Sales": "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1400&auto=format&fit=crop",
  "Growth & Creative": "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?q=80&w=1400&auto=format&fit=crop",
  "Business Outsourcing": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1400&auto=format&fit=crop",
};

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative bg-[#0A0D14] section-pad overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="container-shell relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label mb-6">What we do</p>
              <h2 className="display-xl text-[#F4F2EC]">
                One partner.
                <br />
                <span className="italic text-[#F4F2EC]/55">Every capability.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <Reveal delay={0.1}>
              <p className="body-lg max-w-[440px]">
                From Google Ads and web development to AI automation and outsourced operations — we build the systems that help businesses grow.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Image */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="lg:sticky lg:top-24">
              <Reveal className="relative">
                <div className="img-frame relative aspect-[4/3] overflow-hidden border border-[rgba(244,242,236,0.12)] bg-[#0A0D14] sm:aspect-[16/10] lg:aspect-[4/5]">
                  {serviceCategories.map((cat, i) => (
                    <motion.div
                      key={cat.name}
                      className="absolute inset-0"
                      initial={false}
                      animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.04 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      style={reduce ? undefined : { y: active === i ? y : 0 }}
                    >
                      <img
                        src={categoryImages[cat.name]}
                        alt={cat.name}
                        className="duotone h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-transparent to-transparent" />
                    </motion.div>
                  ))}
                  <span className="hud-corner left-2 top-2 border-l border-t" />
                  <span className="hud-corner right-2 top-2 border-r border-t" />
                  <span className="hud-corner bottom-2 left-2 border-b border-l" />
                  <span className="hud-corner bottom-2 right-2 border-b border-r" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <p className="mono text-[#D7FF3A] mb-2">0{active + 1} / 0{serviceCategories.length}</p>
                    <p className="font-display text-[30px] md:text-[38px] leading-none tracking-[-0.03em] text-[#F4F2EC]">{serviceCategories[active].name}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="border-t border-[rgba(244,242,236,0.12)]">
              {serviceCategories.map((cat, i) => (
                <TransitionLink
                  key={cat.name}
                  href={cat.href}
                  className="group block border-b border-[rgba(244,242,236,0.12)] py-6 md:py-7"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <div className="flex items-start justify-between gap-6 transition-transform duration-500 group-hover:translate-x-1">
                    <div className="flex items-start gap-5 md:gap-8">
                      <span className={`mt-1.5 font-mono text-[12px] transition-colors ${active === i ? "text-[#D7FF3A]" : "text-[#F4F2EC]/65"}`}>0{i + 1}</span>
                      <div>
                        <h3 className={`font-display text-[30px] md:text-[46px] leading-[1] tracking-[-0.03em] transition-colors duration-300 ${active === i ? "text-[#F4F2EC]" : "text-[#F4F2EC]/80 group-hover:text-[#F4F2EC]"}`}>
                          {cat.name}
                        </h3>
                        <p className={`mt-3 max-w-[520px] text-[14px] leading-[1.75] transition-colors duration-300 ${active === i ? "text-[#F4F2EC]/70" : "text-[#F4F2EC]/65 group-hover:text-[#F4F2EC]/70"}`}>
                          {cat.description}
                        </p>
                      </div>
                    </div>
                    <span className={`mt-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${active === i ? "border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]" : "border-[rgba(244,242,236,0.28)] text-[#F4F2EC]/70 group-hover:border-[#D7FF3A] group-hover:text-[#D7FF3A]"}`}>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </TransitionLink>
              ))}
            </div>
            <div className="mt-8">
              <TransitionLink href="/services" className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC] transition-all hover:gap-4">
                View all services <ArrowUpRight className="h-4 w-4" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}