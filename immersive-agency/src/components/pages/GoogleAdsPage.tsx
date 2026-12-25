"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Search,
  MousePointerClick,
  Target,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Zap,
  LineChart,
  Plus,
} from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { SignalScene } from "@/components/three/SignalScene";
import { caseStudies } from "@/content/case-studies";

const sampleQueries = [
  "google ads agency for b2b",
  "ppc management services",
  "performance marketing partner",
];

const funnel = [
  { label: "Impressions", icon: Search, color: "#4285F4", text: "Show up when your customers are searching with intent.", caption: "Mapped to real search demand" },
  { label: "Clicks", icon: MousePointerClick, color: "#EA4335", text: "Earn the click with the right message at the right moment.", caption: "Message matched to query" },
  { label: "Leads", icon: Target, color: "#F2A900", text: "Turn interest into inquiries with conversion-focused landing experiences.", caption: "Pages built to convert" },
  { label: "Qualified Leads", icon: ShieldCheck, color: "#34A853", text: "Filter for fit so your sales team spends time on real opportunities.", caption: "Quality signals in view" },
  { label: "Customers", icon: TrendingUp, color: "#D7FF3A", text: "Scale what works and turn ad spend into predictable growth.", caption: "Scale what proves itself" },
];

const campaignTypes = [
  { name: "Search Ads", desc: "Capture high-intent demand right when people are looking.", color: "#4285F4" },
  { name: "Display Ads", desc: "Build awareness and stay visible across the web.", color: "#EA4335" },
  { name: "YouTube Ads", desc: "Tell your story with video that moves people to act.", color: "#F2A900" },
  { name: "Shopping Ads", desc: "Put your products in front of ready-to-buy customers.", color: "#34A853" },
  { name: "Performance Max", desc: "Reach customers across all of Google from one campaign.", color: "#6C8CFF" },
  { name: "Remarketing", desc: "Bring back visitors who didn't convert the first time.", color: "#D7FF3A" },
];

const faqs = [
  { q: "What types of Google Ads campaigns do you manage?", a: "We manage Search, Display, YouTube, Shopping, Performance Max, and Remarketing campaigns. The right mix depends on your goals, audience, budget, and offer." },
  { q: "How do you measure success?", a: "We define success around your business goals — qualified leads, cost per acquisition, conversion rate, and revenue signals. We set up conversion tracking so performance is visible, not guessed." },
  { q: "Do you work with existing Google Ads accounts?", a: "Yes. We can audit and restructure an existing account, or build a new one from the ground up depending on what will perform best." },
  { q: "Will I own my ad account and data?", a: "Absolutely. Your account, data, and tracking belong to you. We believe in transparent partnerships." },
  { q: "How quickly can we get started?", a: "After an initial consultation and access to the right assets, we can move from strategy to launch efficiently. Timelines depend on scope, creative needs, and tracking setup." },
  { q: "Do you also build landing pages?", a: "Yes. We can design and build conversion-focused landing pages that match your ads and turn more clicks into leads." },
];

const pillars = [
  { icon: Search, title: "Keyword & intent mapping", desc: "We target searches that signal real buying intent — not just traffic." },
  { icon: Zap, title: "Campaigns built for control", desc: "Clean structure, clear ad groups, and messaging that matches the search." },
  { icon: LineChart, title: "Tracking before scaling", desc: "GA4, GTM, and conversion tracking so every decision is based on reality." },
  { icon: TrendingUp, title: "Continuous optimization", desc: "We test, refine, and scale what works — and cut what doesn't." },
];

function FunnelPlane({
  stage,
  index,
  progress,
}: {
  stage: (typeof funnel)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const total = funnel.length;
  const Icon = stage.icon;

  const z = useTransform(progress, (p) => -(index - p * (total - 1)) * 360);
  const x = useTransform(progress, (p) => (index - p * (total - 1)) * (index % 2 === 0 ? -36 : 36));
  const y = useTransform(progress, (p) => -(index - p * (total - 1)) * 22);
  const rotateX = useTransform(progress, (p) => -(index - p * (total - 1)) * 5.5);
  const opacity = useTransform(progress, (p) => {
    const d = index - p * (total - 1);
    return Math.max(0, Math.min(1, 1 - Math.abs(d) * 0.5));
  });
  const filter = useTransform(progress, (p) => {
    const d = index - p * (total - 1);
    return `blur(${Math.min(9, Math.abs(d) * 4.2)}px)`;
  });

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <motion.div
        style={{
          z,
          x,
          y,
          rotateX,
          opacity,
          filter,
          width: `${100 - index * 8}%`,
          background: `linear-gradient(125deg, ${stage.color}${index === total - 1 ? "3d" : "2b"} 0%, rgba(11,15,24,0.94) 46%, rgba(11,15,24,0.9) 100%)`,
          transformStyle: "preserve-3d",
        }}
        className="relative overflow-hidden rounded-[22px] border border-[rgba(244,242,236,0.18)] shadow-[0_40px_110px_rgba(0,0,0,0.55)] backdrop-blur-md"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(to right, transparent, ${stage.color}, transparent)` }}
        />
        <div className="flex items-center gap-4 px-5 py-4 md:gap-5 md:px-7 md:py-5">
          <span
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(244,242,236,0.16)] md:h-14 md:w-14"
            style={{ background: `${stage.color}26`, color: stage.color }}
          >
            <Icon className="h-5 w-5 md:h-6 md:w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-[25px] font-medium leading-none tracking-[-0.04em] text-[#F4F2EC] md:text-[34px]">
                {stage.label}
              </h3>
              <span className="font-mono text-[11px] text-[#F4F2EC]/50">0{index + 1}</span>
            </div>
            <p className="mt-1.5 hidden text-[12.5px] leading-[1.5] text-[#F4F2EC]/60 sm:block">{stage.caption}</p>
          </div>
          <span className="hidden h-9 w-px flex-shrink-0 bg-[rgba(244,242,236,0.12)] md:block" />
          <span
            className="hidden flex-shrink-0 font-display text-[46px] font-semibold leading-none tracking-[-0.06em] md:block"
            style={{ color: `${stage.color}` }}
          >
            0{index + 1}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function GoogleAdsPage() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const funnelRef = useRef<HTMLDivElement>(null);
  const [activeFunnel, setActiveFunnel] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [queryIndex, setQueryIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setQueryIndex((i) => (i + 1) % sampleQueries.length);
    }, 3400);
    return () => clearInterval(id);
  }, [reduce]);

  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroCopyY = useTransform(heroProgress, [0, 1], ["0%", "16%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.9], [1, 0.1]);
  const sceneY = useTransform(heroProgress, [0, 1], ["0%", "12%"]);
  const sceneScale = useTransform(heroProgress, [0, 1], [1, 1.08]);

  const { scrollYProgress: funnelProgress } = useScroll({
    target: funnelRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(funnelProgress, "change", (v) => {
    if (reduce) return;
    const next = Math.min(funnel.length - 1, Math.max(0, Math.round(v * (funnel.length - 1))));
    setActiveFunnel((current) => (current === next ? current : next));
  });

  const goToStage = (index: number) => {
    const el = funnelRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = Math.max(0, el.offsetHeight - window.innerHeight);
    const target = top + distance * (index / (funnel.length - 1));
    if (reduce) {
      window.scrollTo({ top: target, behavior: "auto" });
      setActiveFunnel(index);
      return;
    }
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis?.scrollTo) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  const query = sampleQueries[queryIndex];
  const stage = funnel[activeFunnel];

  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] overflow-hidden bg-[#07090E] text-[#F4F2EC]"
      >
        <motion.div style={reduce ? undefined : { y: sceneY, scale: sceneScale }} className="absolute inset-0" aria-hidden="true">
          <SignalScene variant="gate" palette="cobalt" targetX={1.55} zoom={0.46} energy={1.02} />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#07090E_0%,rgba(7,9,14,0.9)_36%,rgba(7,9,14,0.3)_68%,rgba(7,9,14,0.42)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#07090E] via-[#07090E]/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07090E] via-[#07090E]/60 to-transparent" />

        <motion.div
          style={reduce ? undefined : { opacity: heroOpacity }}
          className="container-shell relative z-10 flex min-h-[100svh] flex-col justify-center pb-8 pt-28 md:pb-10"
        >
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
            <motion.div
              style={reduce ? undefined : { y: heroCopyY }}
              className="md:col-span-7"
            >
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mb-6 flex flex-wrap items-center gap-4"
              >
                <span className="label label-light">Flagship Service</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#4285F4]/35 bg-[#4285F4]/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8C7FA]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" /> Google Ads
                </span>
              </motion.div>

              <div className="overflow-hidden pb-1">
                <motion.h1
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  className="display-hero text-[#F4F2EC]"
                >
                  Turn search intent
                  <br />
                  <span className="italic text-[#D7FF3A]">into real growth.</span>
                </motion.h1>
              </div>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-6 max-w-[560px] text-[16px] leading-[1.75] text-[#F4F2EC]/68 md:mt-7 md:text-[19px]"
              >
                We build Google Ads systems that attract the right people, convert the right clicks, and give you
                clarity on what&apos;s actually driving business.
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.75 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <TransitionLink href="/contact?service=google-ads-management" className="btn-primary btn-accent">
                  Get a Google Ads Strategy <ArrowUpRight className="btn-arrow h-4 w-4" />
                </TransitionLink>
                <a href="#google-ads-funnel" className="btn-outline">
                  See how it works
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="relative md:col-span-5"
            >
              <div className="relative rounded-[20px] border border-[rgba(244,242,236,0.14)] bg-[#0A0D14]/80 backdrop-blur-md shadow-[0_40px_110px_rgba(0,0,0,0.5)]">
                <span className="hud-corner -left-px -top-px border-l border-t" />
                <span className="hud-corner -right-px -top-px border-r border-t" />
                <span className="hud-corner -bottom-px -left-px border-b border-l" />
                <span className="hud-corner -bottom-px -right-px border-b border-r" />

                <div className="flex items-center justify-between border-b border-[rgba(244,242,236,0.1)] px-4 py-3">
                  <span className="mono text-[#F4F2EC]/60">Search intent / live demo</span>
                  <span className="mono flex items-center gap-2 text-[#6C8CFF]">
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#6C8CFF]" />
                    Sample
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-3 rounded-lg border border-[rgba(244,242,236,0.16)] bg-[#07090E] px-4 py-3">
                    <Search className="h-4 w-4 flex-shrink-0 text-[#F4F2EC]/60" />
                    <span key={query} className="truncate text-[13.5px] text-[#F4F2EC]/85">{query}</span>
                    <span className="ml-auto h-4 w-px animate-pulse-soft bg-[#D7FF3A]" />
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="rounded-lg border border-[#4285F4]/30 bg-[#4285F4]/[0.08] p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-sm bg-[#D7FF3A] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#07090E]">Ad</span>
                        <span className="text-[11px] text-[#A8C7FA]">avidon.com/google-ads</span>
                      </div>
                      <p className="mt-2 text-[15px] leading-snug text-[#F4F2EC]">Capture demand the moment it happens.</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#F4F2EC]/60">
                        Intent-led campaigns, clean tracking, and landing pages built to convert. This is an illustrative example.
                      </p>
                    </div>
                    {[
                      ["Organic result", "How intent-led campaigns are structured"],
                      ["Organic result", "Tracking that tells you what actually works"],
                    ].map(([label, text]) => (
                      <div key={text} className="rounded-lg border border-[rgba(244,242,236,0.07)] p-3.5">
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#F4F2EC]/50">{label}</p>
                        <p className="mt-1.5 text-[13px] text-[#F4F2EC]/60">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-[rgba(244,242,236,0.1)]">
                  {[
                    ["Intent", "Mapped"],
                    ["Tracking", "Verified"],
                    ["Learning", "Continuous"],
                  ].map(([k, v]) => (
                    <div key={k} className="border-r border-[rgba(244,242,236,0.08)] px-4 py-3 last:border-r-0">
                      <p className="mono text-[#F4F2EC]/50">{k}</p>
                      <p className="mt-1 text-[12px] text-[#D7FF3A]">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 grid grid-cols-2 gap-5 border-t border-[#F4F2EC]/12 pt-5 md:mt-12 md:grid-cols-4 md:gap-6 md:pt-6"
          >
            {[
              { k: "Focus", v: "Qualified leads, not vanity clicks" },
              { k: "Coverage", v: "Search, Display, YouTube & more" },
              { k: "Foundation", v: "Tracking built before scaling" },
              { k: "Mindset", v: "Test. Learn. Optimize. Scale." },
            ].map((item) => (
              <div key={item.k}>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/50">{item.k}</p>
                <p className="text-[12.5px] leading-[1.55] text-[#F4F2EC]/75">{item.v}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* INTRO */}
      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label mb-6">The opportunity</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Your customers are searching.
                <br />
                <span className="italic text-[#F4F2EC]/55">Be the answer.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.1}>
              <p className="body-lg mb-6">
                Google Ads is the most powerful way to capture demand at the exact moment someone is looking for what you offer. But running ads isn&apos;t the same as running them well.
              </p>
              <p className="body-md mb-8">
                Most wasted ad spend comes from the same problems: poor structure, weak tracking, broad targeting, and landing pages that don&apos;t convert. We fix the foundation first — then scale what works.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {["Intent-driven keyword strategy", "Clean campaign architecture", "Conversion tracking you can trust", "Landing pages built to convert"].map((t) => (
                  <div key={t} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#D7FF3A]">
                      <Check className="h-3 w-3 text-[#07090E]" />
                    </span>
                    <span className="text-[14.5px] leading-[1.7] text-[#F4F2EC]/75">{t}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SCROLL STORY / FUNNEL */}
      <section id="google-ads-funnel" className="relative bg-[#080B11] text-[#F4F2EC]">
        <div className="container-shell pb-8 pt-[clamp(64px,8vw,120px)]">
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="label label-light mb-5">How it works</p>
                <h2 className="display-xl text-[#F4F2EC]">
                  From click
                  <br />
                  <span className="italic text-[#D7FF3A]">to customer.</span>
                </h2>
              </div>
              <div className="md:col-span-5">
                <p className="text-[16px] leading-[1.8] text-[#F4F2EC]/65">
                  Every stage of the funnel matters. Scroll to move through the five stages — we design the full journey, not just the ad.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div ref={funnelRef} className="relative h-[420vh]" data-sticky-scroll>
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <SignalScene variant="gate" palette="cobalt" targetX={1.8} zoom={0.12} energy={0.62} className="opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_70%_at_68%_50%,transparent_12%,rgba(8,11,17,0.72)_86%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080B11] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B11] to-transparent" />

            <div className="container-shell relative flex h-full flex-col pb-4 pt-[92px] md:pb-5 md:pt-[104px]">
              <div className="flex flex-1 items-center">
                <div className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="mono text-[#D7FF3A]">Funnel stage</span>
                      <span className="h-px w-8 bg-[#F4F2EC]/20" />
                      <span className="mono text-[#F4F2EC]/45">{String(activeFunnel + 1).padStart(2, "0")} / 05</span>
                    </div>

                    <motion.div
                      key={activeFunnel}
                      initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-4"
                    >
                      <h3 className="font-display text-[clamp(2.4rem,4.8vw,4.8rem)] font-medium leading-[0.9] tracking-[-0.055em] text-[#F4F2EC]">
                        {stage.label}
                        <span className="italic" style={{ color: stage.color }}>.</span>
                      </h3>
                      <p className="mt-4 max-w-[400px] text-[15px] leading-[1.7] text-[#F4F2EC]/72 md:text-[16px]">
                        {stage.text}
                      </p>
                    </motion.div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {funnel.map((s, i) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => goToStage(i)}
                          aria-pressed={activeFunnel === i}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                            activeFunnel === i
                              ? "border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]"
                              : "border-[rgba(244,242,236,0.14)] text-[#F4F2EC]/60 hover:border-[rgba(244,242,236,0.32)] hover:text-[#F4F2EC]"
                          }`}
                        >
                          <span className="font-mono text-[10px]">0{i + 1}</span>
                          {s.label}
                        </button>
                      ))}
                    </div>

                    <p className="mt-5 max-w-[330px] text-[10px] leading-[1.7] tracking-[0.04em] text-[#F4F2EC]/38">
                      Illustrative funnel. Real performance depends on market, offer, budget, and execution.
                    </p>
                  </div>

                  <div className="scene-3d relative h-[44svh] min-h-[280px] md:col-span-7 md:h-[62vh]">
                    <div className="preserve-3d absolute inset-0">
                      {funnel.map((s, i) => (
                        <FunnelPlane key={s.label} stage={s} index={i} progress={funnelProgress} />
                      ))}
                    </div>

                    <div className="absolute -bottom-1 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 md:hidden">
                      {funnel.map((s, i) => (
                        <span
                          key={s.label}
                          className={`h-1.5 rounded-full transition-all ${activeFunnel === i ? "w-6 bg-[#D7FF3A]" : "w-1.5 bg-[#F4F2EC]/25"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3" aria-hidden="true">
                <BarChart3 className="h-4 w-4 flex-shrink-0 text-[#F4F2EC]/35" />
                <div className="flex flex-1 gap-1.5">
                  {funnel.map((s, i) => (
                    <span key={s.label} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#F4F2EC]/10">
                      <span
                        className="block h-full rounded-full transition-all duration-500"
                        style={{ width: activeFunnel >= i ? "100%" : "0%", backgroundColor: s.color }}
                      />
                    </span>
                  ))}
                </div>
                <span className="mono hidden text-[#F4F2EC]/40 sm:block">Five stages, one system</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container-shell pb-20 pt-12 md:pb-24 md:pt-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="h-full rounded-[22px] border border-[rgba(244,242,236,0.1)] bg-[#07090E]/70 p-6">
                    <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,242,236,0.12)] bg-[#F4F2EC]/[0.05]">
                      <Icon className="h-5 w-5 text-[#D7FF3A]" />
                    </div>
                    <h3 className="mb-2 font-display text-[20px] tracking-[-0.02em] text-[#F4F2EC]">{item.title}</h3>
                    <p className="text-[13.5px] leading-[1.7] text-[#F4F2EC]/62">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAMPAIGN TYPES */}
      <section id="search" className="section-pad scroll-mt-24 bg-[#07090E]">
        <div className="container-shell">
          <Reveal>
            <div className="mb-12 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="label mb-6">Campaign types</p>
                <h2 className="display-xl text-[#F4F2EC]">
                  The right channel.
                  <br />
                  <span className="italic text-[#F4F2EC]/55">The right moment.</span>
                </h2>
              </div>
              <p className="body-lg md:col-span-5">
                We choose campaign types based on your goals, audience, and offer — not trends.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campaignTypes.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.04}>
                <div
                  className="group relative h-full overflow-hidden rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(244,242,236,0.24)] md:p-8"
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-25"
                    style={{ background: c.color }}
                    aria-hidden="true"
                  />
                  <div className="relative mb-8 flex items-center justify-between">
                    <span className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                      <span className="mono text-[#F4F2EC]/45">0{i + 1}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#F4F2EC]/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D7FF3A]" />
                  </div>
                  <h3 className="relative mb-3 font-display text-[30px] tracking-[-0.03em] text-[#F4F2EC]">{c.name}</h3>
                  <p className="relative text-[14.5px] leading-[1.75] text-[#F4F2EC]/62">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad bg-[#0A0D14]">
        <div className="container-shell grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label mb-6">Our process</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Built to perform.
                <br />
                <span className="italic text-[#F4F2EC]/55">Built to last.</span>
              </h2>
              <p className="mt-7 body-lg max-w-[420px]">
                A disciplined process that turns ad spend into a growth system.
              </p>
              <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-[28px] border border-[rgba(244,242,236,0.1)] bg-[#1A1F28] md:block">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop"
                  alt="Team reviewing marketing strategy on a laptop"
                  className="duotone h-full w-full scale-[1.1] object-cover"
                  data-parallax="22"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-full border border-[rgba(244,242,236,0.16)] bg-[#07090E]/65 px-4 py-2.5 backdrop-blur-md">
                  <span className="mono text-[#D7FF3A]">Always-on optimization</span>
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#D7FF3A]" />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="border-t border-[rgba(244,242,236,0.12)]">
              {[
                { n: "01", title: "Discover & audit", desc: "We learn your business, margins, customers, and goals. If you have an existing account, we audit what's working and what's wasting money." },
                { n: "02", title: "Strategy & structure", desc: "We map search intent, define campaign architecture, plan messaging, and build the measurement foundation." },
                { n: "03", title: "Launch with confidence", desc: "Campaigns go live with clean structure, purposeful ad copy, and conversion tracking verified." },
                { n: "04", title: "Optimize & scale", desc: "We analyze performance, test improvements, refine targeting, and scale the winners — continuously." },
              ].map((step, i) => (
                <Reveal key={step.n} delay={i * 0.05}>
                  <div className="group grid grid-cols-[auto_1fr] gap-6 border-b border-[rgba(244,242,236,0.12)] py-8">
                    <span className="pt-1 font-mono text-[12px] text-[#D7FF3A]">{step.n}</span>
                    <div>
                      <h3 className="mb-3 font-display text-[28px] tracking-[-0.025em] text-[#F4F2EC] md:text-[34px]">{step.title}</h3>
                      <p className="max-w-[520px] text-[14.5px] leading-[1.85] text-[#F4F2EC]/65">{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="section-pad bg-[#07090E]">
        <div className="container-shell">
          <Reveal>
            <div className="mb-12 flex items-end justify-between gap-8">
              <div>
                <p className="label mb-6">Related work</p>
                <h2 className="display-lg text-[#F4F2EC]">Strategy in action.</h2>
              </div>
              <TransitionLink href="/work" className="hidden items-center gap-2 text-[14px] font-semibold text-[#D7FF3A] md:inline-flex">
                View all work <ArrowUpRight className="h-4 w-4" />
              </TransitionLink>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {caseStudies.filter((c) => c.services.some((s) => s.toLowerCase().includes("google"))).slice(0, 2).map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 0.06}>
                <TransitionLink href={`/work/${cs.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#1A1F28]">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="duotone h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-[#07090E]/10 to-transparent" />
                    <div className="absolute left-5 top-5 flex gap-2">
                      {cs.services.slice(0, 2).map((s) => (
                        <span key={s} className="rounded-full border border-[#F4F2EC]/20 bg-[#07090E]/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#F4F2EC]/90 backdrop-blur">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <p className="mb-2 text-[12px] text-[#D7FF3A]">{cs.industry} · <span className="text-[#F4F2EC]/70">Sample concept</span></p>
                      <h3 className="font-display text-[32px] leading-[1] tracking-[-0.025em] text-[#F4F2EC] md:text-[38px]">{cs.title}</h3>
                    </div>
                  </div>
                </TransitionLink>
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
              <p className="label mb-6">Google Ads FAQ</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Questions, <span className="italic text-[#F4F2EC]/55">answered.</span>
              </h2>
            </Reveal>
          </div>
          <div className="border-t border-[rgba(244,242,236,0.12)] md:col-span-7 md:col-start-6">
            {faqs.map((faq, i) => {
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

      {/* CTA + FORM */}
      <section className="relative overflow-hidden bg-[#080B11] text-[#F4F2EC]" id="google-ads-form">
        <SignalScene variant="orbit" palette="signal" targetX={-2.4} zoom={0.5} energy={0.7} className="opacity-35" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#080B11_0%,rgba(8,11,17,0.82)_45%,rgba(8,11,17,0.9)_100%)]" />
        <div className="container-shell relative grid grid-cols-1 items-start gap-10 py-[clamp(76px,10vw,150px)] md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label label-light mb-6">Let&apos;s grow</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Ready to make
                <br />
                <span className="italic text-[#D7FF3A]">every click count?</span>
              </h2>
              <p className="mt-7 max-w-[420px] text-[16px] leading-[1.85] text-[#F4F2EC]/65">
                Tell us about your business and goals. We&apos;ll come back with a clear, practical recommendation — no pressure, no jargon.
              </p>
              <div className="mt-9 space-y-4 text-[15px] text-[#F4F2EC]/75">
                <div className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D7FF3A]" /><span>Google Ads strategy tailored to your business</span></div>
                <div className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D7FF3A]" /><span>Honest advice on what will actually move the needle</span></div>
                <div className="flex gap-3"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#D7FF3A]" /><span>Clear next steps, no obligation</span></div>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={0.1}>
              <InquiryForm sourcePage="/services/google-ads-management" sourceService="google-ads-management" title="Google Ads inquiry" />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
