"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { SignalScene } from "@/components/three/SignalScene";

type Chapter = {
  id: string;
  kicker: string;
  tag: string;
  title: [string, string];
  body: string;
  points: string[];
  image: string;
  alt: string;
  href: string;
  cta: string;
  accent: string;
};

const chapters: Chapter[] = [
  {
    id: "01",
    kicker: "Signal",
    tag: "Find the intent",
    title: ["Find the", "intent."],
    body: "We map the searches that actually precede revenue — then build the account, offer, and tracking around them.",
    points: ["Search and competitor mapping", "Offer and keyword architecture", "Tracking tied to pipeline"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
    alt: "Analytics charts on a laptop screen",
    href: "/services/google-ads-management",
    cta: "Explore Google Ads",
    accent: "#d7ff3a",
  },
  {
    id: "02",
    kicker: "Architecture",
    tag: "Build the machine",
    title: ["Build the", "machine."],
    body: "Strategy, pages, creative, and automation stop living in separate decks. Everything is designed to move one number forward.",
    points: ["Conversion-first web experiences", "Creative built for the channel", "Automation that removes drag"],
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1600&auto=format&fit=crop",
    alt: "Modern concrete architecture with strong geometry",
    href: "/services",
    cta: "See every capability",
    accent: "#6c8cff",
  },
  {
    id: "03",
    kicker: "Launch",
    tag: "Put it in motion",
    title: ["Put it in", "motion."],
    body: "Clean structure, purposeful messaging, and verified tracking go live together — so the first week of data is already useful.",
    points: ["Campaigns built for control", "Tracking verified before spend", "Clear naming and measurement"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
    alt: "Earth at night with connected city lights",
    href: "/services/google-ads-management",
    cta: "See how we launch",
    accent: "#66e5ff",
  },
  {
    id: "04",
    kicker: "Measurement",
    tag: "See what moves",
    title: ["See what", "moves."],
    body: "No vanity dashboards. We connect spend to qualified conversations and revenue signals, then read the numbers together.",
    points: ["GA4 and Tag Manager foundations", "Cost per qualified lead in view", "Weekly signal reviews"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    alt: "Performance dashboard with charts on a screen",
    href: "/services/analytics-tracking",
    cta: "Explore analytics & tracking",
    accent: "#ff7a66",
  },
  {
    id: "05",
    kicker: "Compounding",
    tag: "Make it compound",
    title: ["Make it", "compound."],
    body: "More of what works, less of what doesn't. We stay in the numbers, keep testing, and build the operating rhythm that holds.",
    points: ["Budget moved to proven demand", "Continuous creative and page tests", "Systems that survive growth"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
    alt: "A team reviewing work together at a table",
    href: "/work",
    cta: "See selected work",
    accent: "#d7ff3a",
  },
];

function goToChapter(track: HTMLDivElement | null, index: number, reduce: boolean) {
  if (!track) return;
  const total = chapters.length;
  const top = track.getBoundingClientRect().top + window.scrollY;
  const distance = Math.max(0, track.offsetHeight - window.innerHeight);
  const p = index === 0 ? 0 : index / total + 0.03;
  const target = top + distance * p + 2;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
  if (reduce) {
    window.scrollTo({ top: target, behavior: "auto" });
  } else if (lenis?.scrollTo) {
    lenis.scrollTo(target, { duration: 1.1 });
  } else {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}

function CardInner({ chapter }: { chapter: Chapter }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[26px] border border-[rgba(244,242,236,0.14)] bg-[#0B0F18]/95 shadow-[0_50px_140px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <div
        className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: chapter.accent }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between border-b border-[rgba(244,242,236,0.1)] px-5 py-3 md:px-8 md:py-3.5">
        <span className="mono flex items-center gap-2.5" style={{ color: chapter.accent }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: chapter.accent }} />
          {chapter.id} — {chapter.kicker}
        </span>
        <span className="mono text-[#F4F2EC]/45">Avidon / Method</span>
      </div>

      <div className="relative grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12">
        <div className="relative order-2 hidden overflow-hidden border-r border-[rgba(244,242,236,0.1)] md:order-1 md:col-span-5 md:block">
          <img
            src={chapter.image}
            alt={chapter.alt}
            loading="lazy"
            className="duotone h-full w-full scale-[1.04] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-transparent to-[#07090E]/25" />
          <span
            className="pointer-events-none absolute -bottom-5 left-3 font-display text-[128px] font-semibold leading-none tracking-[-0.07em] text-[#F4F2EC]/15"
            aria-hidden="true"
          >
            {chapter.id}
          </span>
          <span className="absolute bottom-5 left-5 rounded-full border border-[rgba(244,242,236,0.18)] bg-[#07090E]/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/80 backdrop-blur-md">
            {chapter.tag}
          </span>
        </div>

        <div className="order-1 flex min-h-0 flex-col p-5 md:order-2 md:col-span-7 md:p-7 lg:p-9">
          <p className="mono mb-3" style={{ color: chapter.accent }}>
            {chapter.tag}
          </p>
          <h3 className="font-display text-[clamp(2.15rem,4.1vw,4.4rem)] font-medium leading-[0.9] tracking-[-0.055em] text-[#F4F2EC]">
            {chapter.title[0]}
            <br />
            <span className="italic" style={{ color: chapter.accent }}>
              {chapter.title[1]}
            </span>
          </h3>
          <p className="mt-4 max-w-[440px] text-[13.5px] leading-[1.7] text-[#F4F2EC]/68 md:text-[14.5px]">
            {chapter.body}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-1.5 border-t border-[rgba(244,242,236,0.1)] pt-3.5">
            {chapter.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#F4F2EC]/76">
                <span className="mt-[6px] h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: chapter.accent }} />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-4 pt-5">
            <TransitionLink
              href={chapter.href}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#F4F2EC] px-5 py-2.5 text-[12px] font-semibold text-[#07090E] transition-all duration-300 hover:bg-[#D7FF3A] hover:shadow-[0_10px_36px_rgba(215,255,58,0.25)]"
            >
              {chapter.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </TransitionLink>
            <span className="mono hidden text-[#F4F2EC]/36 sm:block">
              {chapter.id} / {String(chapters.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-[rgba(244,242,236,0.1)] px-5 py-2.5 md:px-8">
        <span className="mono text-[#F4F2EC]/40">Illustrative method overview</span>
        <span className="mono text-[#F4F2EC]/40">Scroll driven</span>
      </div>
    </div>
  );
}

function DepthCard({
  chapter,
  index,
  progress,
  active,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
  active: boolean;
}) {
  const total = chapters.length;
  const span = 1 / total;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const dir = index % 2 === 0 ? 1 : -1;

  const startIn = isFirst ? 0 : index * span - 0.018;
  const settle = isFirst ? 0.024 : index * span + 0.034;
  const hold = isLast ? 0.966 : (index + 1) * span - 0.034;
  const exit = isLast ? 1 : (index + 1) * span + 0.018;
  const input = [startIn, settle, hold, exit];

  const z = useTransform(progress, input, [isFirst ? 0 : -1100, 0, 0, isLast ? 140 : 480]);
  const x = useTransform(
    progress,
    input,
    isFirst ? ["0%", "0%", "0%", "-6%"] : [`${dir * 24}%`, "0%", "0%", `${-dir * 11}%`],
  );
  const y = useTransform(
    progress,
    input,
    isFirst ? ["0%", "0%", "0%", "-4%"] : ["7%", "0%", "0%", "-4%"],
  );
  const rotateY = useTransform(
    progress,
    input,
    isFirst ? [0, 0, 0, -16] : [dir * 28, 0, 0, -dir * 18],
  );
  const rotateX = useTransform(progress, input, [isFirst ? 0 : 11, 0, 0, -5]);
  const opacity = useTransform(progress, input, [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]);
  const filter = useTransform(
    progress,
    input,
    ["blur(11px)", "blur(0px)", "blur(0px)", isLast ? "blur(0px)" : "blur(7px)"],
  );

  return (
    <motion.div
      style={{
        z,
        x,
        y,
        rotateY,
        rotateX,
        opacity,
        filter,
        transformStyle: "preserve-3d",
        pointerEvents: active ? "auto" : "none",
      }}
      className="absolute inset-0 will-change-transform"
      aria-hidden={!active}
    >
      <CardInner chapter={chapter} />
    </motion.div>
  );
}

export function DepthStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    const next = Math.min(chapters.length - 1, Math.max(0, Math.floor(v * chapters.length + 0.0001)));
    setActive((current) => (current === next ? current : next));
  });

  if (reduce) {
    return (
      <section id="method" className="section-pad relative bg-[#080B11] text-[#F4F2EC]">
        <div className="container-shell">
          <div className="mb-10 flex items-end justify-between gap-8 border-b border-[rgba(244,242,236,0.1)] pb-6">
            <div>
              <p className="label mb-5">Method / 01—05</p>
              <h2 className="display-lg text-[#F4F2EC]">
                Layered, <span className="italic text-[#F4F2EC]/60">not listed.</span>
              </h2>
            </div>
            <span className="mono hidden text-[#F4F2EC]/50 sm:block">Static view / reduced motion</span>
          </div>
          <div className="space-y-5">
            {chapters.map((chapter) => (
              <div
                key={chapter.id}
                className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[rgba(244,242,236,0.14)] bg-[#0B0F18] md:grid-cols-12"
              >
                <div className="relative h-[220px] md:col-span-5 md:h-auto">
                  <img src={chapter.image} alt={chapter.alt} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 to-transparent" />
                </div>
                <div className="p-6 md:col-span-7 md:p-8">
                  <p className="mono mb-3" style={{ color: chapter.accent }}>
                    {chapter.id} — {chapter.kicker}
                  </p>
                  <h3 className="font-display text-[40px] font-medium leading-[0.92] tracking-[-0.045em] text-[#F4F2EC]">
                    {chapter.title[0]}{" "}
                    <span className="italic" style={{ color: chapter.accent }}>{chapter.title[1]}</span>
                  </h3>
                  <p className="mt-4 max-w-[520px] text-[14.5px] leading-[1.75] text-[#F4F2EC]/68">{chapter.body}</p>
                  <TransitionLink
                    href={chapter.href}
                    className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#F4F2EC] px-5 py-2.5 text-[12px] font-semibold text-[#07090E]"
                  >
                    {chapter.cta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TransitionLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="method" className="relative bg-[#080B11] text-[#F4F2EC]">
      {/* Intro */}
      <div className="container-shell pb-8 pt-[clamp(64px,8vw,120px)]">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="mono text-[#D7FF3A]">Method / 01—05</span>
                <span className="h-px w-12 bg-[#D7FF3A]/40" />
                <span className="label">Scroll to advance</span>
              </div>
              <h2 className="display-xl text-[#F4F2EC]">
                How the work
                <br />
                <span className="italic text-[#F4F2EC]/55">moves.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:flex md:justify-end">
            <Reveal delay={0.08}>
              <p className="body-lg max-w-[420px]">
                One layer finds the demand. The next builds the machine. Each one comes forward as you
                scroll — and stays connected to the last.
              </p>
              <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC]/50">
                Keep scrolling
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#D7FF3A]" style={{ animationDuration: "1.9s" }} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Depth track */}
      <div ref={trackRef} className="relative h-[500vh]" data-sticky-scroll>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <SignalScene variant="prism" palette="violet" targetX={2.1} zoom={0.15} energy={0.6} className="opacity-55" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,transparent_15%,rgba(8,11,17,0.72)_88%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#080B11] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B11] to-transparent" />

          <div className="container-shell relative flex h-full flex-col pb-4 pt-[92px] md:pb-5 md:pt-[104px]">
            {/* Stage nav */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="mono whitespace-nowrap text-[#D7FF3A]">03 — Method</span>
                <span className="hidden h-px w-8 bg-[#F4F2EC]/20 sm:block" />
                <span className="mono hidden truncate text-[#F4F2EC]/45 md:block">Five layers, one growth system</span>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Method chapters">
                {chapters.map((chapter, i) => (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    aria-label={`Show chapter ${chapter.id}: ${chapter.kicker}`}
                    onClick={() => goToChapter(trackRef.current, i, false)}
                    className={`flex items-center gap-2 rounded-full border px-2.5 py-1.5 transition-all duration-300 ${
                      active === i
                        ? "border-[#D7FF3A]/60 bg-[#D7FF3A]/10 text-[#D7FF3A]"
                        : "border-[rgba(244,242,236,0.1)] text-[#F4F2EC]/45 hover:border-[rgba(244,242,236,0.25)] hover:text-[#F4F2EC]"
                    }`}
                  >
                    <span className="font-mono text-[10px]">{chapter.id}</span>
                    <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] lg:inline">
                      {chapter.kicker}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3D scene */}
            <div className="scene-3d relative min-h-0 flex-1">
              <div className="preserve-3d absolute inset-0">
                {chapters.map((chapter, i) => (
                  <DepthCard
                    key={chapter.id}
                    chapter={chapter}
                    index={i}
                    progress={scrollYProgress}
                    active={active === i}
                  />
                ))}
              </div>
            </div>

            {/* Bottom HUD */}
            <div className="mt-3 flex items-center justify-between gap-4">
              <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
                {chapters.map((chapter, i) => (
                  <span
                    key={chapter.id}
                    className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#F4F2EC]/10"
                  >
                    <span
                      className="block h-full rounded-full transition-all duration-500"
                      style={{
                        width: active >= i ? "100%" : "0%",
                        backgroundImage: `linear-gradient(to right, ${chapter.accent}, #d7ff3a)`,
                      }}
                    />
                  </span>
                ))}
              </div>
              <span className="mono hidden text-[#F4F2EC]/40 sm:block">Depth choreography</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
