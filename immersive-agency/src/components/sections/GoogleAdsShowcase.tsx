"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { SignalScene } from "@/components/three/SignalScene";

const stages = [
  {
    label: "Impressions",
    metric: "Visibility",
    note: "Show up at the moment intent is highest.",
    detail: "Intent-led keyword strategy, tight themes, and negative lists that keep waste out.",
    color: "#4285F4",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
  },
  {
    label: "Clicks",
    metric: "Traffic",
    note: "Earn attention with the right message.",
    detail: "Ad copy and extensions built around what your customer is actually searching for.",
    color: "#EA4335",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  },
  {
    label: "Leads",
    metric: "Inquiries",
    note: "Turn interest into a real conversation.",
    detail: "Landing pages, forms, and follow-up designed to convert without friction.",
    color: "#F2A900",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1600&auto=format&fit=crop",
  },
  {
    label: "Qualified",
    metric: "Opportunity",
    note: "Filter for fit before sales spends time.",
    detail: "Qualification logic, better targeting, and tracking that reflects pipeline, not just clicks.",
    color: "#34A853",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
  },
  {
    label: "Customers",
    metric: "Revenue",
    note: "Scale what works. Cut what doesn't.",
    detail: "Continuous testing and a clear view of cost per acquisition and return.",
    color: "#D7FF3A",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop",
  },
];

const campaignTypes = ["Search", "Display", "YouTube", "Shopping", "Performance Max", "Remarketing"];

function StageCard({
  stage,
  index,
  progress,
}: {
  stage: (typeof stages)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const total = stages.length;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const start = index / total;
  const end = (index + 1) / total;
  // Keep keyframe offsets inside [0, 1] and non-decreasing: Framer Motion 15
  // accelerates these into a WAAPI scroll timeline and pads with 0 and 1.
  const enterStart = isFirst ? 0 : Math.max(0, start - 0.04);
  const centerIn = isFirst ? 0.02 : start + 0.035;
  const centerOut = isLast ? 0.97 : end - 0.035;
  const exitEnd = isLast ? 1 : end + 0.04;
  const input = [enterStart, centerIn, centerOut, exitEnd];

  const z = useTransform(progress, input, [isFirst ? 0 : -820, 0, 0, isLast ? 40 : 300]);
  const y = useTransform(progress, input, [isFirst ? "0%" : "11%", "0%", "0%", isLast ? "-2%" : "-8%"]);
  const rotateY = useTransform(progress, input, [isFirst ? 0 : 20, 0, 0, isLast ? -4 : -15]);
  const rotateX = useTransform(progress, input, [isFirst ? 0 : -6, 0, 0, isLast ? 1 : 4]);
  const scale = useTransform(progress, input, [isFirst ? 1 : 0.86, 1, 1, isLast ? 0.97 : 0.9]);
  const opacity = useTransform(progress, input, [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]);

  return (
    <motion.div
      style={{ opacity, z, y, rotateY, rotateX, scale, transformStyle: "preserve-3d" }}
      className="absolute inset-0 will-change-transform"
    >
      <div className="relative h-full w-full overflow-hidden rounded-[26px] border border-[rgba(244,242,236,0.14)] bg-[#0C0F17] shadow-[0_50px_120px_rgba(0,0,0,0.6)]">
        <img
          src={stage.image}
          alt=""
          aria-hidden="true"
          loading={index === 0 ? "eager" : "lazy"}
          className="duotone h-full w-full scale-[1.03] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/25 to-[#07090E]/10" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#07090E]/50 to-transparent" />

        <div className="absolute left-5 top-5 flex items-center gap-2.5 md:left-6 md:top-6">
          <span className="rounded-full border border-[rgba(244,242,236,0.18)] bg-[#07090E]/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/80 backdrop-blur-md">
            {stage.metric}
          </span>
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: stage.color }} />
        </div>

        <span className="pointer-events-none absolute right-5 top-4 font-display text-[64px] font-semibold leading-none tracking-[-0.06em] text-[#F4F2EC]/25 md:right-7 md:text-[88px]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:hidden">
          <p className="mono mb-2" style={{ color: stage.color }}>{String(index + 1).padStart(2, "0")} / {stage.metric}</p>
          <h3 className="font-display text-[40px] font-medium leading-[0.92] tracking-[-0.05em] text-[#F4F2EC] md:text-[56px]">
            {stage.label}
            <span style={{ color: stage.color }}>.</span>
          </h3>
          <p className="mt-3 max-w-[360px] text-[13.5px] leading-[1.65] text-[#F4F2EC]/70">{stage.note}</p>
          <p className="mt-1.5 max-w-[380px] text-[12px] leading-[1.65] text-[#F4F2EC]/48">{stage.detail}</p>
        </div>

        <div className="absolute inset-x-0 bottom-0 hidden items-end justify-between gap-4 p-7 lg:flex">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,242,236,0.2)] bg-[#07090E]/45 text-[#F4F2EC] backdrop-blur-md">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            <span className="mono text-[#F4F2EC]/60">Live acquisition stage</span>
          </div>
          <div className="h-14 w-14 rounded-full border border-[rgba(244,242,236,0.18)] bg-[#07090E]/35 backdrop-blur-md" />
        </div>
      </div>
    </motion.div>
  );
}

function StageCopy({ active, stage }: { active: number; stage: (typeof stages)[number] }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="mono text-[#F4F2EC]/48">The acquisition loop</span>
        <span className="mono text-[#D7FF3A]">{String(active + 1).padStart(2, "0")} / 05</span>
      </div>

      <div className="mt-7 flex gap-1.5">
        {stages.map((s, i) => (
          <span
            key={s.label}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-[#D7FF3A]" : "bg-[#F4F2EC]/12"}`}
          />
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-9"
      >
        <p className="mono text-[#D7FF3A]">{stage.metric}</p>
        <h3 className="mt-4 font-display text-[clamp(3.8rem,5.6vw,6.6rem)] font-medium leading-[0.88] tracking-[-0.06em] text-[#F4F2EC]">
          {stage.label}
          <span className="italic text-[#D7FF3A]">.</span>
        </h3>
        <p className="mt-6 max-w-[380px] text-[17px] leading-[1.65] text-[#F4F2EC]/76">{stage.note}</p>
        <p className="mt-4 max-w-[390px] text-[13.5px] leading-[1.8] text-[#F4F2EC]/48">{stage.detail}</p>
      </motion.div>

      <p className="mt-8 max-w-[340px] text-[10px] leading-[1.7] tracking-[0.04em] text-[#F4F2EC]/34">
        Illustrative funnel. Real performance depends on market, offer, budget, and execution.
      </p>
    </>
  );
}

export function GoogleAdsShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    const next = Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length)));
    setActive((current) => (current === next ? current : next));
  });

  const stage = stages[active];

  const goToStage = (index: number) => {
    if (reduce) {
      setActive(index);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = Math.max(0, el.offsetHeight - window.innerHeight);
    const p = index === 0 ? 0 : index / stages.length + 0.02;
    const target = top + distance * p;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  if (reduce) {
    return (
      <section className="relative bg-[#07090E] text-[#F4F2EC]">
        <div className="container-shell pb-16 pt-[clamp(76px,10vw,150px)]">
          <p className="label mb-6">Flagship service</p>
          <h2 className="display-xl max-w-[900px] text-[#F4F2EC]">
            Google Ads, <span className="italic text-[#D7FF3A]">engineered for growth.</span>
          </h2>
        </div>
        <div className="container-shell grid grid-cols-1 gap-10 pb-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              {stages.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors ${i === active ? "border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]" : "border-[rgba(244,242,236,0.16)] text-[#F4F2EC]/66"}`}
                >
                  {String(i + 1).padStart(2, "0")} {s.label}
                </button>
              ))}
            </div>
            <div className="mt-8">
              <p className="mono text-[#D7FF3A]">{stage.metric}</p>
              <h3 className="mt-3 font-display text-[52px] font-medium leading-[0.92] tracking-[-0.05em]">{stage.label}.</h3>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#F4F2EC]/70">{stage.note}</p>
              <p className="mt-3 text-[14px] leading-[1.75] text-[#F4F2EC]/50">{stage.detail}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-[rgba(244,242,236,0.14)] bg-[#0C0F17]">
              <img src={stage.image} alt="" aria-hidden="true" className="duotone h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-[#07090E] text-[#F4F2EC]" data-no-kinetic>
      <div className="container-shell relative pt-[clamp(76px,10vw,150px)]">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[rgba(244,242,236,0.1)] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-6 flex flex-wrap items-center gap-4">
                <span className="label">Flagship service</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7FF3A]/25 bg-[#D7FF3A]/[0.07] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F4F2EC]/80">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#D7FF3A]" />
                  Search · Shopping · YouTube
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-xl text-[#F4F2EC]">
                Google Ads,
                <br />
                <span className="italic text-[#D7FF3A]">engineered for growth.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="max-w-[500px] text-[15px] leading-[1.85] text-[#F4F2EC]/62 md:text-[16px]">
                We don&apos;t just run ads. We build acquisition systems — from search intent and campaign
                structure to conversion tracking and landing page optimization.
              </p>
              <TransitionLink href="/services/google-ads-management" className="group mt-6 inline-flex items-center gap-3 text-[13px] font-semibold text-[#D7FF3A] transition-colors hover:text-[#E6FF7A]">
                Explore Google Ads Management
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </TransitionLink>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Scroll-driven 3D funnel */}
      <div ref={ref} className="relative h-[520vh]" data-sticky-scroll>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <SignalScene variant="gate" palette="cobalt" targetX={0.55} zoom={0.1} energy={0.72} className="opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_68%_50%,transparent_5%,rgba(7,9,14,0.5)_75%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07090E] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090E] to-transparent" />

          <div className="container-shell relative flex h-full items-center pb-6 pt-[88px] md:pb-8 md:pt-[104px]">
            <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="hidden h-full flex-col justify-center lg:col-span-5 lg:flex">
                <StageCopy active={active} stage={stage} />
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {stages.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => goToStage(i)}
                      className={`h-1.5 w-9 transition-colors ${i === active ? "bg-[#D7FF3A]" : "bg-[#F4F2EC]/16 hover:bg-[#F4F2EC]/35"}`}
                      aria-label={`Show ${s.label}`}
                      aria-pressed={i === active}
                    />
                  ))}
                </div>
              </div>

              <div className="scene-3d relative col-span-1 h-[62svh] max-h-[620px] min-h-[380px] w-full lg:col-span-7 lg:h-[72vh]">
                <div className="preserve-3d absolute inset-0">
                  {stages.map((s, i) => (
                    <StageCard key={s.label} stage={s} index={i} progress={scrollYProgress} />
                  ))}
                </div>

                {/* mobile scroll dots overlay */}
                <div className="absolute -bottom-1 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 lg:hidden">
                  {stages.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => goToStage(i)}
                      className={`h-1.5 rounded-full transition-all ${i === active ? "w-7 bg-[#D7FF3A]" : "w-2 bg-[#F4F2EC]/25"}`}
                      aria-label={`Show ${s.label}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign types + CTA */}
      <div className="container-shell relative py-16 md:py-24">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label mb-5">Campaign types we manage</p>
            <div className="flex flex-wrap gap-2.5">
              {campaignTypes.map((t) => (
                <span key={t} className="inline-flex items-center rounded-full border border-[rgba(244,242,236,0.14)] bg-[#0C0F17]/60 px-4 py-2 text-[12px] text-[#F4F2EC]/66 transition-colors hover:border-[#D7FF3A]/50 hover:text-[#F4F2EC]">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex md:col-span-5 md:justify-end">
            <TransitionLink href="/contact?service=google-ads-management" className="btn-primary btn-accent">
              Get a Google Ads Strategy
              <ArrowUpRight className="btn-arrow h-4 w-4" />
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
