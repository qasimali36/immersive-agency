"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";

export type DeckItem = {
  id: string;
  kicker: string;
  /** Two-line headline: first line solid, second line accent-italic. */
  title: [string, string];
  body: string;
  points?: string[];
  image?: string;
  imageAlt?: string;
  /** Optional large figure rendered over the image. */
  figure?: { value: string; label: string };
  href?: string;
  cta?: string;
  accent: string;
};

export type DeckVariant = "stack" | "reel" | "rise" | "flip" | "film" | "orbit";

type Props = {
  id?: string;
  index: string;
  section: string;
  variant: DeckVariant;
  items: DeckItem[];
  intro: {
    eyebrow: string;
    title: ReactNode;
    description: string;
  };
  /** Vertical scroll distance per card, in vh. */
  stepVh?: number;
  background?: string;
  hudNote?: string;
  className?: string;
};

function goToItem(track: HTMLDivElement | null, index: number, count: number) {
  if (!track) return;
  const top = track.getBoundingClientRect().top + window.scrollY;
  const distance = Math.max(0, track.offsetHeight - window.innerHeight);
  const p = index === 0 ? 0 : index / count + 0.035;
  const target = top + distance * p + 2;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
  if (lenis?.scrollTo) lenis.scrollTo(target, { duration: 1.1 });
  else window.scrollTo({ top: target, behavior: "smooth" });
}

function CardShell({ item, index, total }: { item: DeckItem; index: number; total: number }) {
  return (
    <div className="relative flex h-full w-full overflow-hidden rounded-[26px] border border-[rgba(244,242,236,0.14)] bg-[#0B0F18]/95 shadow-[0_50px_140px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-[360px] w-[360px] rounded-full opacity-[0.18] blur-[110px]"
        style={{ background: item.accent }}
        aria-hidden="true"
      />

      {/* Copy column */}
      <div className="relative flex min-w-0 flex-1 flex-col p-5 md:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(244,242,236,0.1)] pb-3">
          <span className="mono flex items-center gap-2.5" style={{ color: item.accent }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.accent }} />
            {item.id} — {item.kicker}
          </span>
          <span className="mono text-[#F4F2EC]/45">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-5 font-display text-[clamp(1.9rem,3.5vw,3.5rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-[#F4F2EC]">
          {item.title[0]}
          <br />
          <span className="italic" style={{ color: item.accent }}>
            {item.title[1]}
          </span>
        </h3>
        <p className="mt-4 max-w-[460px] text-[14px] leading-[1.68] text-[#F4F2EC]/70 md:text-[14.5px]">{item.body}</p>

        {item.points && item.points.length > 0 && (
          <ul className="mt-4 hidden grid-cols-1 gap-1.5 border-t border-[rgba(244,242,236,0.1)] pt-3.5 sm:grid">
            {item.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[12.5px] leading-[1.5] text-[#F4F2EC]/78">
                <span className="mt-[6px] h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: item.accent }} />
                {point}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-4 pt-5">
          {item.href && item.cta ? (
            <TransitionLink
              href={item.href}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#F4F2EC] px-5 py-2.5 text-[12px] font-semibold text-[#07090E] transition-all duration-300 hover:bg-[#D7FF3A] hover:shadow-[0_10px_36px_rgba(215,255,58,0.25)]"
            >
              {item.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </TransitionLink>
          ) : (
            <span className="mono text-[#F4F2EC]/45">{item.kicker}</span>
          )}
          <span className="mono hidden text-[#F4F2EC]/36 sm:block">{item.figure?.label || "Avidon"}</span>
        </div>
      </div>

      {/* Visual column */}
      {item.image && (
        <div className="relative hidden w-[40%] flex-shrink-0 overflow-hidden border-l border-[rgba(244,242,236,0.08)] md:block">
          <img src={item.image} alt={item.imageAlt || ""} className="duotone h-full w-full scale-[1.04] object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="mono mb-1" style={{ color: item.accent }}>
              {item.kicker}
            </p>
            {item.figure ? (
              <>
                <p className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-[#F4F2EC]">
                  {item.figure.value}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.55] text-[#F4F2EC]/65">{item.figure.label}</p>
              </>
            ) : (
              <p className="text-[12.5px] leading-[1.55] text-[#F4F2EC]/65">Illustrative visual</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Per-variant choreography. Every keyframe list is [enter, settle, hold, exit]; the fourth
 * value equals the third for the last card so the deck always rests on the final card at p=1.
 */
function useDeckMotion(
  progress: MotionValue<number>,
  variant: DeckVariant,
  input: number[],
  isFirst: boolean,
  isLast: boolean,
  dir: number,
) {
  const enterZ = (v: number) => (isFirst ? 0 : v);
  const exitZ = (v: number) => (isLast ? 0 : v);
  const exitOf = (v: string) => (isLast ? "0%" : v);
  const exitDeg = (v: number) => (isLast ? 0 : v);

  const z = useTransform(progress, input, [
    enterZ(variant === "stack" ? -700 : variant === "reel" ? -420 : variant === "rise" ? -320 : variant === "flip" ? -200 : variant === "film" ? -460 : -560),
    0,
    0,
    exitZ(variant === "stack" ? -300 : variant === "reel" ? -420 : variant === "rise" ? -240 : variant === "flip" ? -260 : variant === "film" ? -460 : -220),
  ]);

  const x = useTransform(
    progress,
    input,
    variant === "reel"
      ? isFirst
        ? ["0%", "0%", "0%", exitOf("-58%")]
        : [`${dir * 62}%`, "0%", "0%", exitOf(`${-dir * 62}%`)]
      : variant === "flip"
        ? isFirst
          ? ["0%", "0%", "0%", exitOf("-8%")]
          : [`${dir * 9}%`, "0%", "0%", exitOf(`${-dir * 9}%`)]
        : variant === "film"
          ? isFirst
            ? ["0%", "0%", "0%", exitOf("-106%")]
            : ["106%", "0%", "0%", exitOf("-104%")]
          : variant === "orbit"
            ? isFirst
              ? ["0%", "0%", "0%", exitOf("-30%")]
              : [`${dir * 38}%`, "0%", "0%", exitOf(`${-dir * 24}%`)]
            : ["0%", "0%", "0%", "0%"],
  );

  const y = useTransform(
    progress,
    input,
    variant === "stack"
      ? [isFirst ? "0%" : "-38%", "0%", "0%", exitOf("5%")]
      : variant === "rise"
        ? [isFirst ? "0%" : "30%", "0%", "0%", exitOf("-16%")]
        : variant === "orbit"
          ? [isFirst ? "0%" : "12%", "0%", "0%", exitOf("-10%")]
          : ["0%", "0%", "0%", "0%"],
  );

  const rotateY = useTransform(
    progress,
    input,
    variant === "reel"
      ? isFirst
        ? [0, 0, 0, exitDeg(-42)]
        : [dir * 42, 0, 0, exitDeg(-dir * 42)]
      : variant === "flip"
        ? isFirst
          ? [0, 0, 0, exitDeg(-68)]
          : [dir * 72, 0, 0, exitDeg(-dir * 68)]
        : variant === "film"
          ? isFirst
            ? [0, 0, 0, exitDeg(-18)]
            : [18, 0, 0, exitDeg(-18)]
          : variant === "orbit"
            ? isFirst
              ? [0, 0, 0, exitDeg(-26)]
              : [dir * 34, 0, 0, exitDeg(-dir * 26)]
            : [isFirst ? 0 : dir * 8, 0, 0, exitDeg(-dir * 6)],
  );

  const rotateX = useTransform(
    progress,
    input,
    variant === "stack"
      ? [isFirst ? 0 : 34, 0, 0, 0]
      : variant === "rise"
        ? [isFirst ? 0 : 26, 0, 0, exitDeg(-12)]
        : variant === "orbit"
          ? [isFirst ? 0 : -10, 0, 0, exitDeg(8)]
          : [isFirst ? 0 : 6, 0, 0, 0],
  );

  const scale = useTransform(progress, input, [
    isFirst ? 1 : variant === "orbit" ? 0.86 : 0.9,
    1,
    1,
    isLast ? 1 : 0.93,
  ]);

  const opacity = useTransform(progress, input, [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]);

  const filter = useTransform(
    progress,
    input,
    variant === "rise"
      ? ["blur(10px)", "blur(0px)", "blur(0px)", isLast ? "blur(0px)" : "blur(8px)"]
      : variant === "stack"
        ? ["blur(8px)", "blur(0px)", "blur(0px)", "blur(0px)"]
        : ["blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"],
  );

  return { z, x, y, rotateY, rotateX, scale, opacity, filter };
}

function DeckCard({
  item,
  index,
  total,
  progress,
  active,
  variant,
}: {
  item: DeckItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  variant: DeckVariant;
}) {
  const span = 1 / total;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const dir = index % 2 === 0 ? 1 : -1;

  const startIn = isFirst ? 0 : Math.max(0, index * span - 0.018);
  const settle = isFirst ? 0.028 : Math.min(0.97, index * span + 0.034);
  const hold = isLast ? 0.968 : (index + 1) * span - 0.034;
  const exit = isLast ? 1 : Math.min(1, (index + 1) * span + 0.018);
  const input = [startIn, settle, hold, exit];

  const { z, x, y, rotateY, rotateX, scale, opacity, filter } = useDeckMotion(progress, variant, input, isFirst, isLast, dir);

  return (
    <motion.div
      style={{
        z,
        x,
        y,
        rotateY,
        rotateX,
        scale,
        opacity,
        filter,
        transformStyle: "preserve-3d",
        pointerEvents: active ? "auto" : "none",
      }}
      className="absolute inset-0 will-change-transform"
      inert={!active}
    >
      <CardShell item={item} index={index} total={total} />
    </motion.div>
  );
}

export function ScrollDeck({
  id,
  index,
  section,
  variant,
  items,
  intro,
  stepVh = 92,
  background = "#080B11",
  hudNote = "Scroll-driven choreography",
  className = "",
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    if (reduce) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;

      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const distance = Math.max(1, track.offsetHeight - window.innerHeight);
      const progress = (window.scrollY - trackTop) / distance;
      scrollYProgress.set(Math.max(0, Math.min(1, progress)));
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduce, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    const next = Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length + 0.0001)));
    setActive((current) => (current === next ? current : next));
  });

  const accent = items[0]?.accent || "#D7FF3A";

  const header = (
    <div className="container-shell">
      <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <div className="mb-5 flex items-center gap-4">
              <span className="mono" style={{ color: accent }}>
                {index} — {section}
              </span>
              <span className="h-px w-12" style={{ background: `${accent}66` }} />
              <span className="label">{intro.eyebrow}</span>
            </div>
            {intro.title}
          </Reveal>
        </div>
        <div className="md:col-span-5 md:flex md:justify-end">
          <Reveal delay={0.08}>
            <p className="body-lg max-w-[420px]">{intro.description}</p>
            {!reduce && (
              <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC]/50">
                Keep scrolling
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" style={{ color: accent, animationDuration: "1.9s" }} />
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );

  if (reduce) {
    return (
      <section id={id} style={{ background }} className={`relative overflow-hidden text-[#F4F2EC] ${className}`}>
        <div className="pb-10 pt-[clamp(64px,8vw,120px)]">{header}</div>
        <div className="container-shell pb-[clamp(64px,8vw,120px)]">
          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.id} className="relative h-auto min-h-[420px] md:min-h-[460px]">
                <CardShell item={item} index={items.indexOf(item)} total={items.length} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} style={{ background }} className={`relative overflow-hidden text-[#F4F2EC] ${className}`}>
      <div className="relative pb-8 pt-[clamp(64px,8vw,120px)]">{header}</div>

      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${Math.max(360, items.length * stepVh)}vh` }}
        data-sticky-scroll
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 transition-[background] duration-700"
            style={{
              background: `radial-gradient(ellipse 60% 55% at 50% 46%, ${items[active]?.accent || "#D7FF3A"}14, transparent 70%)`,
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-36"
            style={{ background: `linear-gradient(to bottom, ${background}, transparent)` }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{ background: `linear-gradient(to top, ${background}, transparent)` }}
            aria-hidden="true"
          />

          <div className="container-shell relative flex h-full flex-col pb-4 pt-[92px] md:pb-5 md:pt-[104px]">
            {/* Stage nav */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="mono whitespace-nowrap" style={{ color: items[active]?.accent || "#D7FF3A" }}>
                  {index} — {section}
                </span>
                <span className="hidden h-px w-8 bg-[#F4F2EC]/20 sm:block" />
                <span className="mono hidden truncate text-[#F4F2EC]/45 md:block">{hudNote}</span>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label={`${section} chapters`}>
                {items.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    aria-label={`Show ${item.id}: ${item.kicker}`}
                    onClick={() => goToItem(trackRef.current, i, items.length)}
                    className={`flex items-center gap-2 rounded-full border px-2.5 py-1.5 transition-all duration-300 ${
                      active === i
                        ? "text-[#F4F2EC]"
                        : "border-[rgba(244,242,236,0.1)] text-[#F4F2EC]/45 hover:border-[rgba(244,242,236,0.25)] hover:text-[#F4F2EC]"
                    }`}
                    style={
                      active === i
                        ? {
                            borderColor: `${item.accent}99`,
                            background: `${item.accent}1a`,
                            color: item.accent,
                          }
                        : undefined
                    }
                  >
                    <span className="font-mono text-[10px]">{item.id}</span>
                    <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] lg:inline">
                      {item.kicker}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3D stage */}
            <div className="scene-3d relative min-h-0 flex-1">
              <div className="preserve-3d absolute inset-0">
                {items.map((item, i) => (
                  <DeckCard
                    key={item.id}
                    item={item}
                    index={i}
                    total={items.length}
                    progress={scrollYProgress}
                    active={active === i}
                    variant={variant}
                  />
                ))}
              </div>
            </div>

            {/* Bottom HUD */}
            <div className="mt-3 flex items-center justify-between gap-4">
              <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
                {items.map((item, i) => (
                  <span key={item.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#F4F2EC]/10">
                    <span
                      className="block h-full rounded-full transition-all duration-500"
                      style={{
                        width: active >= i ? "100%" : "0%",
                        backgroundImage: `linear-gradient(to right, ${item.accent}, #d7ff3a)`,
                      }}
                    />
                  </span>
                ))}
              </div>
              <span className="mono hidden text-[#F4F2EC]/40 sm:block">{hudNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
