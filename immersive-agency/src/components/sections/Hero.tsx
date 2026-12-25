"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { company } from "@/config/company";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { SignalScene } from "@/components/three/SignalScene";

const capabilities = ["Search", "Shopping", "YouTube", "Performance Max"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.05]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-[#07090E] text-[#F4F2EC]"
      data-hero="home"
    >
      <motion.div
        style={reduce ? undefined : { y: sceneY, scale: sceneScale }}
        className="absolute inset-0"
      >
        <SignalScene variant="orbit" palette="signal" targetX={-1.7} zoom={0.48} energy={1.04} />
      </motion.div>

      {/* Readability + edge grading */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,14,0.86)_0%,rgba(7,9,14,0.52)_37%,rgba(7,9,14,0.04)_64%,rgba(7,9,14,0.18)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#07090E]/85 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07090E] via-[#07090E]/55 to-transparent" />

      {/* Side HUD */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 items-center gap-3 md:flex lg:right-10" aria-hidden="true">
        <span className="mono [writing-mode:vertical-rl] text-[#F4F2EC]/36">Signal engine — live render</span>
        <span className="h-20 w-px bg-gradient-to-b from-transparent via-[#D7FF3A]/70 to-transparent" />
      </div>
      <div className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex" aria-hidden="true">
        <span className="h-14 w-px bg-gradient-to-b from-transparent to-[#F4F2EC]/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7FF3A]" />
        <span className="h-14 w-px bg-gradient-to-t from-transparent to-[#F4F2EC]/30" />
      </div>

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="container-shell relative z-10 flex min-h-[100svh] flex-col pb-6 pt-[104px] md:pb-8 md:pt-[126px]"
      >
        <div className="flex items-start justify-between gap-6">
          <p className="mono flex items-center gap-3 text-[#F4F2EC]/62">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D7FF3A] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D7FF3A]" />
            </span>
            Google Ads–led growth studio
          </p>
          <p className="mono hidden text-right text-[#F4F2EC]/44 sm:block">
            Independent / Global
            <br />
            Working worldwide
          </p>
        </div>

        <div className="flex flex-1 flex-col justify-center py-8 md:py-6">
          <div className="max-w-[860px]">
            <p className="label mb-7">Performance · Digital · Systems</p>

            <h1 className="display-hero text-[clamp(3.6rem,9.3vw,10rem)] text-[#F4F2EC]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={reduce ? false : { y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
                  className="block"
                >
                  Demand,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={reduce ? false : { y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
                  className="block italic text-[#D7FF3A]"
                >
                  engineered.
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-7 grid max-w-[600px] grid-cols-1 gap-6 sm:grid-cols-[1fr_auto] sm:items-end"
            >
              <p className="max-w-[455px] text-[15px] leading-[1.75] text-[#F4F2EC]/68 md:text-[17px]">
                We turn search intent into pipeline with Google Ads, then build the pages, systems,
                and support that make every click count.
              </p>
              <span className="mono hidden shrink-0 pb-1 text-right text-[#F4F2EC]/38 lg:block">
                51°N / 0°W
                <br />
                Always-on
              </span>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.68 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <TransitionLink href="/services/google-ads-management" className="btn-primary btn-accent">
                {company.cta.primary}
                <ArrowUpRight className="btn-arrow h-4 w-4" />
              </TransitionLink>
              <TransitionLink href="/contact" className="btn-outline">
                Book a consultation
              </TransitionLink>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/44"
            >
              {capabilities.map((item, i) => (
                <span key={item} className="flex items-center gap-4">
                  {i > 0 && <span className="h-3 w-px bg-[#F4F2EC]/18" aria-hidden="true" />}
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[rgba(244,242,236,0.12)] pt-4">
          <div className="flex items-center gap-4">
            <span className="mono text-[#F4F2EC]/52">01 — Signal</span>
            <span className="hidden h-3 w-px bg-[#F4F2EC]/18 sm:block" />
            <span className="mono hidden text-[#F4F2EC]/38 sm:block">Scroll-driven experience</span>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("trust-strip");
              if (!el) return;
              const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
              if (lenis) lenis.scrollTo(el, { offset: -80 });
              else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
            }}
            className="group inline-flex items-center gap-3 rounded-full border border-[rgba(244,242,236,0.18)] bg-[#07090E]/35 py-1.5 pl-5 pr-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/72 backdrop-blur-md transition-colors hover:border-[#D7FF3A]/60 hover:text-[#D7FF3A]"
            aria-label="Scroll to content"
          >
            Scroll to explore
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F2EC] text-[#07090E] transition-colors group-hover:bg-[#D7FF3A]">
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
