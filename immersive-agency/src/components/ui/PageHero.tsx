"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { SignalScene } from "@/components/three/SignalScene";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  image?: string;
  imageAlt?: string;
  actions?: React.ReactNode;
  align?: "left" | "center";
  minH?: string;
  index?: string;
  motif?: "aurora" | "radar" | "columns" | "beams" | "orbit";
  keyword?: string;
  tone?: "lime" | "blue" | "mixed";
  scene?: "orbit" | "gate" | "prism";
  palette?: "signal" | "cobalt" | "coral" | "ice" | "violet";
};

const sceneFromMotif: Record<
  NonNullable<Props["motif"]>,
  { variant: NonNullable<Props["scene"]>; palette: NonNullable<Props["palette"]> }
> = {
  aurora: { variant: "orbit", palette: "signal" },
  radar: { variant: "gate", palette: "cobalt" },
  columns: { variant: "prism", palette: "violet" },
  beams: { variant: "prism", palette: "cobalt" },
  orbit: { variant: "orbit", palette: "ice" },
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  actions,
  align = "left",
  minH = "92svh",
  index = "01",
  motif = "beams",
  keyword = "Signal · Systems · Scale",
  tone = "lime",
  scene,
  palette,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const preset = sceneFromMotif[motif] ?? sceneFromMotif.beams;
  const variant = scene ?? preset.variant;
  const scenePalette = palette ?? preset.palette;

  const scrollToContent = () => {
    const el = ref.current?.nextElementSibling as HTMLElement | null;
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -72 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#07090E] text-[#F4F2EC]"
      style={{ minHeight: minH }}
    >
      <motion.div
        style={reduce ? undefined : { y: sceneY, scale: sceneScale }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <SignalScene
          variant={variant}
          palette={scenePalette}
          targetX={image ? 1.7 : 1.35}
          zoom={0.42}
          energy={0.95}
          className="opacity-90"
        />
      </motion.div>
      <Atmosphere variant={motif} tone={tone} className="opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#07090E_0%,rgba(7,9,14,0.9)_34%,rgba(7,9,14,0.36)_68%,rgba(7,9,14,0.5)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#07090E] via-[#07090E]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07090E] via-[#07090E]/50 to-transparent" />

      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="container-shell relative z-10 flex min-h-[inherit] flex-col justify-between pb-6 pt-28 md:pt-36"
      >
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="mono text-[#D7FF3A]">{index}</span>
            <span className="h-px w-10 bg-[#D7FF3A]/50" />
            <span className="mono text-[#F4F2EC]/60">Avidon / Index</span>
          </div>
          <span className="mono hidden text-right text-[#F4F2EC]/55 sm:block">
            Scroll-driven
            <br />
            Chapter {index}
          </span>
        </div>

        <div
          className={`grid flex-1 grid-cols-1 items-end gap-10 py-12 lg:grid-cols-12 lg:gap-10 ${
            align === "center" ? "text-center" : ""
          }`}
        >
          <motion.div
            style={reduce ? undefined : { y: titleY }}
            className={image ? "lg:col-span-7" : "lg:col-span-9"}
          >
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`label mb-7 ${align === "center" ? "justify-center" : ""}`}
            >
              {eyebrow}
            </motion.p>

            <div className="overflow-hidden pb-1">
              <motion.h1
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="display-hero text-[#F4F2EC]"
              >
                {title}
              </motion.h1>
            </div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`mt-8 max-w-[640px] text-[16px] leading-[1.8] text-[#F4F2EC]/66 md:text-[19px] ${
                align === "center" ? "mx-auto" : ""
              }`}
            >
              {description}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className={`mt-9 flex flex-wrap items-center gap-4 ${align === "center" ? "justify-center" : ""}`}
            >
              {actions}
              {!actions && (
                <button type="button" onClick={scrollToContent} className="btn-outline group">
                  Explore
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              )}
            </motion.div>
          </motion.div>

          {image && (
            <div className="clip-reveal relative lg:col-span-5">
              <div className="img-frame relative aspect-[16/10] w-full rounded-[24px] border border-[rgba(244,242,236,0.16)] shadow-[0_40px_120px_rgba(0,0,0,0.55)] lg:aspect-[4/5]">
                <img
                  src={image}
                  alt={imageAlt}
                  aria-hidden={imageAlt ? undefined : true}
                  className="duotone h-full w-full scale-[1.1] object-cover"
                  fetchPriority="high"
                  decoding="async"
                  data-parallax="24"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span className="mono text-[#D7FF3A]">{keyword}</span>
                  <span className="mono text-[#F4F2EC]/70">AVD—{index}</span>
                </div>
                <span className="hud-corner left-3 top-3 border-l border-t" />
                <span className="hud-corner right-3 top-3 border-r border-t" />
                <span className="hud-corner bottom-3 left-3 border-b border-l" />
                <span className="hud-corner bottom-3 right-3 border-b border-r" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5 border-t border-[rgba(244,242,236,0.12)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="overflow-hidden">
            <p className="mono text-[#F4F2EC]/55">{keyword}</p>
          </div>
          <div className="flex items-center gap-5">
            <span className="mono hidden text-[#F4F2EC]/45 md:block">{index} / AVD</span>
            <button
              onClick={scrollToContent}
              aria-label="Scroll down"
              className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/65 transition-colors hover:text-[#D7FF3A]"
            >
              Scroll
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,242,236,0.22)] transition-colors group-hover:border-[#D7FF3A] group-hover:bg-[#D7FF3A] group-hover:text-[#07090E]">
                <ArrowDown className="h-4 w-4 animate-bounce" style={{ animationDuration: "1.9s" }} />
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
