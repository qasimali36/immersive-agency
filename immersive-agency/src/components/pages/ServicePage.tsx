"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { SignalScene } from "@/components/three/SignalScene";
import type { Service } from "@/config/services";
import { getService } from "@/config/services";

const categoryImages: Record<string, string> = {
  "Performance Marketing": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1800&auto=format&fit=crop",
  "Web & Technology": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1800&auto=format&fit=crop",
  "AI & Automation": "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1800&auto=format&fit=crop",
  "Call Center & Sales": "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1800&auto=format&fit=crop",
  "Growth & Creative": "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?q=80&w=1800&auto=format&fit=crop",
  "Business Outsourcing": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1800&auto=format&fit=crop",
};

const categorySideImages: Record<string, string> = {
  "Performance Marketing": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  "Web & Technology": "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1200&auto=format&fit=crop",
  "AI & Automation": "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1200&auto=format&fit=crop",
  "Call Center & Sales": "https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=1200&auto=format&fit=crop",
  "Growth & Creative": "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop",
  "Business Outsourcing": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
};

type SceneVariant = "orbit" | "gate" | "prism";
type ScenePalette = "signal" | "cobalt" | "coral" | "ice" | "violet";
type MotionPattern = "flip" | "zoom" | "slide" | "tilt" | "rise";

const categoryVisuals: Record<string, { variant: SceneVariant; palette: ScenePalette; pattern: MotionPattern }> = {
  "Performance Marketing": { variant: "gate", palette: "cobalt", pattern: "flip" },
  "Web & Technology": { variant: "prism", palette: "ice", pattern: "flip" },
  "AI & Automation": { variant: "orbit", palette: "violet", pattern: "zoom" },
  "Call Center & Sales": { variant: "orbit", palette: "coral", pattern: "slide" },
  "Growth & Creative": { variant: "prism", palette: "coral", pattern: "tilt" },
  "Business Outsourcing": { variant: "gate", palette: "signal", pattern: "rise" },
};

function patternMotion(pattern: MotionPattern, i: number) {
  switch (pattern) {
    case "flip":
      return {
        initial: { opacity: 0, rotateY: i % 2 === 0 ? -44 : 44, y: 22 },
        whileInView: { opacity: 1, rotateY: 0, y: 0 },
      };
    case "zoom":
      return {
        initial: { opacity: 0, scale: 0.86, filter: "blur(8px)" },
        whileInView: { opacity: 1, scale: 1, filter: "blur(0px)" },
      };
    case "slide":
      return {
        initial: { opacity: 0, x: i % 2 === 0 ? -48 : 48 },
        whileInView: { opacity: 1, x: 0 },
      };
    case "tilt":
      return {
        initial: { opacity: 0, rotate: i % 2 === 0 ? -2.5 : 2.5, y: 38 },
        whileInView: { opacity: 1, rotate: 0, y: 0 },
      };
    default:
      return {
        initial: { opacity: 0, y: 46 },
        whileInView: { opacity: 1, y: 0 },
      };
  }
}

export function ServicePage({ service }: { service: Service }) {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroImage = categoryImages[service.category];
  const sideImage = categorySideImages[service.category];
  const visual = categoryVisuals[service.category] ?? { variant: "prism" as SceneVariant, palette: "cobalt" as ScenePalette, pattern: "rise" as MotionPattern };
  const related = service.related.map((s) => getService(s)).filter(Boolean) as Service[];

  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const sceneY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const sceneScale = useTransform(heroProgress, [0, 1], [1, 1.09]);
  const copyY = useTransform(heroProgress, [0, 1], ["0%", "12%"]);

  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[92svh] overflow-hidden bg-[#07090E] text-[#F4F2EC]">
        <motion.div style={reduce ? undefined : { y: sceneY, scale: sceneScale }} className="absolute inset-0" aria-hidden="true">
          <SignalScene variant={visual.variant} palette={visual.palette} targetX={1.65} zoom={0.4} energy={0.95} />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#07090E_0%,rgba(7,9,14,0.9)_36%,rgba(7,9,14,0.32)_70%,rgba(7,9,14,0.5)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#07090E] via-[#07090E]/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07090E] via-[#07090E]/55 to-transparent" />

        <motion.div
          style={reduce ? undefined : { y: copyY }}
          className="container-shell relative z-10 flex min-h-[92svh] flex-col justify-center pb-10 pt-28"
        >
          <div className="flex items-center gap-4">
            <span className="mono text-[#D7FF3A]">S/</span>
            <span className="h-px w-10 bg-[#D7FF3A]/50" />
            <span className="mono text-[#F4F2EC]/60">{service.category}</span>
          </div>

          <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="label label-light mb-5">
                {service.shortName}
              </motion.p>
              <div className="overflow-hidden pb-1">
                <motion.h1 initial={reduce ? false : { y: "112%" }} animate={{ y: "0%" }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.18 }} className="display-hero text-[#F4F2EC]">
                  {service.name.split(" ").slice(0, -1).join(" ") || service.name}
                  <br />
                  <span className="italic" style={{ color: service.accent === "#4285F4" ? "#D7FF3A" : service.accent }}>{service.name.split(" ").slice(-1)[0]}.</span>
                </motion.h1>
              </div>
              <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55 }} className="mt-6 max-w-[620px] text-[16px] leading-[1.8] text-[#F4F2EC]/68 md:text-[19px]">
                {service.description}
              </motion.p>
              <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-8 flex flex-wrap items-center gap-4">
                <TransitionLink href={`/contact?service=${service.slug}`} className="btn-primary btn-accent">
                  {service.cta} <ArrowUpRight className="btn-arrow h-4 w-4" />
                </TransitionLink>
                <TransitionLink href="/services/google-ads-management" className="btn-outline">
                  See Google Ads
                </TransitionLink>
              </motion.div>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
              className="hidden lg:col-span-5 lg:block"
            >
              <div className="img-frame relative aspect-[4/5] rounded-[24px] border border-[rgba(244,242,236,0.14)] shadow-[0_40px_120px_rgba(0,0,0,0.5)]">
                <img src={heroImage} alt="" aria-hidden="true" className="duotone h-full w-full scale-[1.1] object-cover" fetchPriority="high" decoding="async" data-parallax="24" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span className="mono text-[#D7FF3A]">{service.category}</span>
                  <span className="mono text-[#F4F2EC]/70">AVD—S</span>
                </div>
                <span className="hud-corner left-3 top-3 border-l border-t" />
                <span className="hud-corner right-3 top-3 border-r border-t" />
                <span className="hud-corner bottom-3 left-3 border-b border-l" />
                <span className="hud-corner bottom-3 right-3 border-b border-r" />
              </div>
            </motion.div>
          </div>

          <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-10 grid grid-cols-2 gap-6 border-t border-[#F4F2EC]/12 pt-6 md:grid-cols-4">
            {service.outcomes.slice(0, 4).map((o, i) => (
              <div key={i}>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7FF3A]">Outcome 0{i + 1}</p>
                <p className="text-[13px] leading-[1.6] text-[#F4F2EC]/72">{o}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* OVERVIEW */}
      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label mb-6">Overview</p>
              <h2 className="display-lg text-[#F4F2EC]">
                {service.heroStatement.split(".")[0]}
                <span className="italic text-[#F4F2EC]/55">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 hidden md:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[rgba(244,242,236,0.1)] bg-[#1A1F28]">
                <img src={sideImage} alt="" className="duotone h-full w-full scale-[1.08] object-cover" data-parallax="22" loading="lazy" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgba(7,9,14,0.85), transparent 55%, ${service.accent}18)` }} />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-full border border-[rgba(244,242,236,0.16)] bg-[#07090E]/65 px-4 py-2.5 backdrop-blur-md">
                  <span className="mono text-[#F4F2EC]/72">{service.shortName}</span>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: service.accent }} />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-10">
            <Reveal delay={0.1}>
              <p className="body-lg mb-8">{service.description}</p>
              <p className="body-md mb-10">
                We approach {service.shortName.toLowerCase()} with a clear strategy, disciplined execution, and a focus on outcomes that matter to your business. No fluff — just work that moves the needle.
              </p>
              <div className="space-y-4">
                {service.outcomes.map((o) => (
                  <div key={o} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#D7FF3A]">
                      <Check className="h-3 w-3 text-[#07090E]" />
                    </span>
                    <span className="text-[15.5px] leading-[1.7] text-[#F4F2EC]/75">{o}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="relative overflow-hidden bg-[#0A0D14] py-[clamp(76px,10vw,164px)] text-[#F4F2EC]">
        <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full opacity-[0.13] blur-[130px]" style={{ background: service.accent }} />
        <div className="container-shell relative">
          <div className="mb-12 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <Reveal>
                <p className="label label-light mb-6">What you get</p>
                <h2 className="display-xl text-[#F4F2EC]">
                  Everything you need.
                  <br />
                  <span className="italic" style={{ color: service.accent === "#4285F4" ? "#D7FF3A" : service.accent }}>Nothing you don&apos;t.</span>
                </h2>
              </Reveal>
            </div>
            <p className="text-[16px] leading-[1.8] text-[#F4F2EC]/62 md:col-span-5">
              A clear scope, a disciplined process, and deliverables built around your goals.
            </p>
          </div>

          <div className="scene-3d grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((d, i) => {
              const motionProps = patternMotion(visual.pattern, i);
              return (
                <motion.div
                  key={d}
                  initial={reduce ? undefined : motionProps.initial}
                  whileInView={reduce ? undefined : motionProps.whileInView}
                  viewport={{ once: true, margin: "-6% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1000 }}
                  className="h-full"
                >
                  <div className="group relative h-full overflow-hidden rounded-[22px] border border-[rgba(244,242,236,0.1)] bg-[#07090E] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(244,242,236,0.24)]">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="mono text-[#D7FF3A]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="h-1.5 w-1.5 rounded-full opacity-70" style={{ background: service.accent }} />
                    </div>
                    <p className="font-display text-[17.5px] leading-[1.45] tracking-[-0.015em] text-[#F4F2EC]/90">{d}</p>
                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D7FF3A] transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="label mb-6">How it works</p>
                <h2 className="display-lg text-[#F4F2EC]">
                  A process that <span className="italic text-[#F4F2EC]/55">makes sense.</span>
                </h2>
                <p className="mt-7 max-w-[340px] text-[15px] leading-[1.8] text-[#F4F2EC]/62">
                  Simple steps. Serious thinking. Consistent momentum.
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: service.accent }} />
                  <span className="mono text-[#F4F2EC]/45">{service.process.length} stages · one team</span>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="border-t border-[rgba(244,242,236,0.12)] md:col-span-7 md:col-start-6">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05}>
                <div className="group grid grid-cols-[auto_1fr] gap-6 border-b border-[rgba(244,242,236,0.12)] py-8 transition-colors hover:border-[rgba(215,255,58,0.35)]">
                  <span className="pt-1 font-mono text-[12px] text-[#D7FF3A]">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="mb-3 font-display text-[28px] tracking-[-0.025em] text-[#F4F2EC] md:text-[36px]">{step.title}</h3>
                    <p className="max-w-[520px] text-[15px] leading-[1.85] text-[#F4F2EC]/65">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-[#0A0D14]">
        <div className="container-shell grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="label mb-6">FAQ</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Common <span className="italic text-[#F4F2EC]/55">questions.</span>
              </h2>
            </Reveal>
          </div>
          <div className="border-t border-[rgba(244,242,236,0.12)] md:col-span-7 md:col-start-6">
            {service.faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <Reveal key={faq.q} delay={i * 0.03}>
                  <div className="border-b border-[rgba(244,242,236,0.12)]">
                    <button className="flex w-full items-start justify-between gap-6 py-6 text-left" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen}>
                      <span className="pr-4 font-display text-[22px] leading-[1.15] tracking-[-0.02em] text-[#F4F2EC] md:text-[27px]">{faq.q}</span>
                      <span className={`mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${isOpen ? "rotate-45 border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]" : "border-[rgba(244,242,236,0.18)] text-[#F4F2EC]"}`}>
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-7 pr-12">
                        <p className="max-w-[640px] text-[15.5px] leading-[1.85] text-[#F4F2EC]/65">{faq.a}</p>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="section-pad bg-[#07090E]">
          <div className="container-shell">
            <Reveal>
              <div className="mb-12 flex items-end justify-between gap-8">
                <div>
                  <p className="label mb-6">Related services</p>
                  <h2 className="display-lg text-[#F4F2EC]">Explore more.</h2>
                </div>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.slice(0, 3).map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.05}>
                  <TransitionLink href={r.slug === "google-ads-management" ? "/services/google-ads-management" : `/services/${r.slug}`} className="group block h-full rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(215,255,58,0.4)]">
                    <div className="mb-8 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC]/50">{r.category}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#F4F2EC]/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D7FF3A]" />
                    </div>
                    <h3 className="mb-3 font-display text-[28px] leading-[1.05] tracking-[-0.025em] text-[#F4F2EC]">{r.name}</h3>
                    <p className="text-[14.5px] leading-[1.75] text-[#F4F2EC]/62">{r.tagline}</p>
                  </TransitionLink>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA + FORM */}
      <section className="relative overflow-hidden bg-[#080B11] text-[#F4F2EC]">
        <SignalScene variant={visual.variant} palette={visual.palette} targetX={-2.3} zoom={0.5} energy={0.65} className="opacity-30" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#080B11_0%,rgba(8,11,17,0.84)_45%,rgba(8,11,17,0.92)_100%)]" />
        <div className="container-shell relative grid grid-cols-1 items-start gap-10 py-[clamp(76px,10vw,150px)] md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label label-light mb-6">Get started</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Let&apos;s talk about
                <br />
                <span className="italic" style={{ color: service.accent === "#4285F4" ? "#D7FF3A" : service.accent }}>{service.shortName.toLowerCase()}.</span>
              </h2>
              <p className="mt-7 max-w-[420px] text-[16px] leading-[1.85] text-[#F4F2EC]/65">
                Tell us where you are and where you want to go. We&apos;ll bring the strategy and the execution.
              </p>
              <div className="mt-9 space-y-4 text-[15px] text-[#F4F2EC]/75">
                <div className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D7FF3A]" /><span>Practical recommendations, not a sales pitch</span></div>
                <div className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D7FF3A]" /><span>Clear scope and next steps</span></div>
                <div className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D7FF3A]" /><span>A team built to deliver</span></div>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={0.1}>
              <InquiryForm sourcePage={`/services/${service.slug}`} sourceService={service.slug} title={`${service.shortName} inquiry`} />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
