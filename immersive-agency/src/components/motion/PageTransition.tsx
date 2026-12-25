"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { company } from "@/config/company";

type Ctx = { navigate: (href: string) => void; busy: boolean };
const TransitionCtx = createContext<Ctx>({ navigate: () => {}, busy: false });
export const usePageTransition = () => useContext(TransitionCtx);

type Mode = "curtain" | "slide" | "iris";

type TransitionConfig = {
  mode: Mode;
  accent: string;
  index: string;
  kicker: string;
  label: string;
};

type LenisLike = {
  scrollTo: (target: number | Element | string, options?: Record<string, unknown>) => void;
  stop?: () => void;
  start?: () => void;
};

const COVER_DURATION = 0.62;
const REVEAL_DURATION = 0.72;
const HEADER_OFFSET = -88;
const SAFETY_MS = 3600;

const getLenis = (): LenisLike | undefined =>
  (window as unknown as { __lenis?: LenisLike }).__lenis;

const pathOnly = (href: string) => {
  const [path] = href.split(/[?#]/);
  return path || "/";
};

const labelFor = (path: string) => {
  if (!path || path === "/") return company.name;
  const seg = path.split("/").filter(Boolean).pop() || company.name;
  return decodeURIComponent(seg).replace(/-/g, " ");
};

const configFor = (href: string): TransitionConfig => {
  const path = pathOnly(href);
  const label = labelFor(path);
  if (path === "/") return { mode: "curtain", accent: "#D7FF3A", index: "00", kicker: "Home", label: company.name };
  if (path.includes("google-ads")) return { mode: "iris", accent: "#4285F4", index: "01", kicker: "Flagship", label };
  if (path.startsWith("/services")) return { mode: "slide", accent: "#D7FF3A", index: "03", kicker: "Services", label };
  if (path.startsWith("/work")) return { mode: "slide", accent: "#6C8CFF", index: "02", kicker: "Work", label };
  if (path.startsWith("/about")) return { mode: "iris", accent: "#6C8CFF", index: "04", kicker: "Studio", label };
  if (path.startsWith("/contact")) return { mode: "iris", accent: "#D7FF3A", index: "07", kicker: "Contact", label };
  if (path.startsWith("/industries")) return { mode: "curtain", accent: "#66E5FF", index: "05", kicker: "Industries", label };
  if (path.startsWith("/insights")) return { mode: "slide", accent: "#6C8CFF", index: "06", kicker: "Insights", label };
  if (path.startsWith("/careers")) return { mode: "iris", accent: "#FF7A66", index: "08", kicker: "Careers", label };
  if (path.startsWith("/privacy") || path.startsWith("/terms")) return { mode: "curtain", accent: "#F4F2EC", index: "09", kicker: "Legal", label };
  return { mode: "curtain", accent: "#D7FF3A", index: "05", kicker: "Page", label };
};

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<"idle" | "cover" | "reveal">("idle");
  const [config, setConfig] = useState<TransitionConfig>(() => configFor("/"));

  const stageRef = useRef(stage);
  stageRef.current = stage;

  const pendingHref = useRef<string | null>(null);
  const pendingHash = useRef<string | null>(null);
  const pendingSamePath = useRef(false);
  const lastPath = useRef(pathname);
  const popped = useRef(false);

  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallback = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refreshTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearSafety = useCallback(() => {
    if (safety.current) {
      clearTimeout(safety.current);
      safety.current = null;
    }
  }, []);

  const clearFallback = useCallback(() => {
    if (fallback.current) {
      clearTimeout(fallback.current);
      fallback.current = null;
    }
  }, []);

  const armSafety = useCallback(
    (ms = SAFETY_MS) => {
      clearSafety();
      safety.current = setTimeout(() => {
        safety.current = null;
        if (stageRef.current === "cover") {
          // The navigation never confirmed (offline, aborted, or interrupted): reveal anyway so the UI never locks.
          pendingHref.current = null;
          pendingHash.current = null;
          setStage("reveal");
          armSafety(1800);
        } else {
          pendingHref.current = null;
          pendingHash.current = null;
          setStage("idle");
        }
      }, ms);
    },
    [clearSafety],
  );

  const clearRefreshTimers = useCallback(() => {
    refreshTimers.current.forEach((timer) => clearTimeout(timer));
    refreshTimers.current = [];
  }, []);

  const scrollToTop = useCallback(() => {
    const lenis = getLenis();
    if (lenis?.scrollTo) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const scrollToHashNow = useCallback((hash: string) => {
    if (hashTimer.current) clearTimeout(hashTimer.current);
    hashTimer.current = setTimeout(() => {
      hashTimer.current = null;
      const el = document.getElementById(hash);
      const lenis = getLenis();
      if (el) {
        if (lenis?.scrollTo) lenis.scrollTo(el, { offset: HEADER_OFFSET, immediate: true, force: true });
        else el.scrollIntoView({ behavior: "auto", block: "start" });
      } else {
        scrollToTop();
      }
    }, 140);
  }, [scrollToTop]);

  const scrollToIdSmooth = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = getLenis();
      if (lenis?.scrollTo) lenis.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.05 });
      else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    },
    [reduce],
  );

  const scheduleRefresh = useCallback(() => {
    clearRefreshTimers();
    refreshTimers.current = [
      setTimeout(() => (window as unknown as { ScrollTrigger?: { refresh: () => void } }).ScrollTrigger?.refresh?.(), 140),
      setTimeout(() => (window as unknown as { ScrollTrigger?: { refresh: () => void } }).ScrollTrigger?.refresh?.(), 560),
    ];
  }, [clearRefreshTimers]);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(
    () => () => {
      clearSafety();
      clearFallback();
      if (hashTimer.current) clearTimeout(hashTimer.current);
      clearRefreshTimers();
    },
    [clearSafety, clearFallback, clearRefreshTimers],
  );

  // Pause smooth scrolling while an overlay is on screen so the page underneath cannot drift.
  useEffect(() => {
    const lenis = getLenis();
    if (!lenis?.stop || !lenis?.start) return;
    if (stage === "idle") lenis.start();
    else lenis.stop();
  }, [stage]);

  // A route change has committed: settle scroll, then reveal the new page.
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;

    const internal = pendingHref.current !== null;
    const hash = pendingHash.current;
    const wasPopped = popped.current;
    pendingHref.current = null;
    pendingHash.current = null;
    pendingSamePath.current = false;
    popped.current = false;
    clearSafety();
    clearFallback();

    if (internal) {
      if (hash) scrollToHashNow(hash);
      else scrollToTop();
    } else if (!wasPopped) {
      // A plain navigation (for example a link outside TransitionLink) still lands at the top.
      scrollToTop();
    }

    scheduleRefresh();

    if (pathname.startsWith("/admin")) {
      // The admin area is a utility surface: skip the cinematic overlay entirely.
      setStage("idle");
      pendingHref.current = null;
      pendingHash.current = null;
      return;
    }

    if (reduce) {
      setStage("idle");
      return;
    }

    if (!internal) setConfig(configFor(pathname));
    setStage("reveal");
    armSafety(2400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, reduce]);

  const finishSamePath = useCallback(
    (hash: string | null) => {
      pendingHref.current = null;
      pendingHash.current = null;
      pendingSamePath.current = false;
      clearFallback();
      if (hash) scrollToHashNow(hash);
      else scrollToTop();
      scheduleRefresh();
      if (reduce) {
        setStage("idle");
        return;
      }
      setStage("reveal");
      armSafety(2000);
    },
    [armSafety, clearFallback, reduce, scheduleRefresh, scrollToHashNow, scrollToTop],
  );

  const navigate = useCallback(
    (href: string) => {
      if (!href) return;
      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.location.href = href;
        return;
      }

      if (href.startsWith("#")) {
        scrollToIdSmooth(href.slice(1));
        return;
      }

      const [rawPath, hashPart] = href.split("#");
      const pathPart = rawPath || pathname;
      const hash = hashPart || null;
      const targetPathname = pathOnly(pathPart);
      const currentPathname = window.location.pathname.replace(/\/$/, "") || "/";
      const normalizedTarget = targetPathname.replace(/\/$/, "") || "/";

      // Same page. If only the query changed we still run the transition; otherwise just handle the hash.
      if (normalizedTarget === currentPathname) {
        const queryIndex = pathPart.indexOf("?");
        const targetSearch = queryIndex >= 0 ? pathPart.slice(queryIndex) : "";
        if (targetSearch === window.location.search) {
          if (hash) scrollToIdSmooth(hash);
          return;
        }
      }

      if (stageRef.current !== "idle" || pendingHref.current) return;

      const samePath = normalizedTarget === currentPathname;
      pendingHref.current = href;
      pendingHash.current = hash;
      pendingSamePath.current = samePath;

      if (reduce) {
        router.push(href);
        if (samePath) {
          // The pathname effect does not fire for query-only changes, so settle it manually.
          fallback.current = setTimeout(() => finishSamePath(hash), 220);
        }
        return;
      }

      setConfig(configFor(pathPart));
      setStage("cover");
      armSafety();
    },
    [armSafety, finishSamePath, pathname, reduce, router, scrollToIdSmooth],
  );

  const onCoverComplete = () => {
    if (stageRef.current !== "cover") return;
    const href = pendingHref.current;
    if (!href) {
      setStage("idle");
      return;
    }

    router.push(href);
    const samePath = pendingSamePath.current;

    // Safety net for navigations that do not trigger a pathname change or take longer than expected.
    clearFallback();
    fallback.current = setTimeout(
      () => {
        fallback.current = null;
        if (pendingHref.current !== href) return;
        if (samePath) finishSamePath(pendingHash.current);
        else if (stageRef.current === "cover") {
          pendingHref.current = null;
          pendingHash.current = null;
          setStage("reveal");
          armSafety(2200);
        }
      },
      samePath ? 260 : 2000,
    );
  };

  const onRevealComplete = () => {
    if (stageRef.current !== "reveal") return;
    clearSafety();
    clearFallback();
    pendingHref.current = null;
    pendingHash.current = null;
    pendingSamePath.current = false;
    setStage("idle");
  };

  const coverMotion =
    config.mode === "curtain"
      ? { initial: { scaleY: 0 }, animate: { scaleY: 1 }, style: { transformOrigin: "bottom" as const } }
      : config.mode === "slide"
        ? { initial: { x: "-101%" }, animate: { x: "0%" }, style: { transformOrigin: "left" as const } }
        : { initial: { clipPath: "circle(0% at 50% 55%)" }, animate: { clipPath: "circle(150% at 50% 55%)" }, style: {} };

  const revealMotion =
    config.mode === "curtain"
      ? { initial: { scaleY: 1 }, animate: { scaleY: 0 }, style: { transformOrigin: "top" as const } }
      : config.mode === "slide"
        ? { initial: { x: "0%" }, animate: { x: "101%" }, style: { transformOrigin: "left" as const } }
        : { initial: { clipPath: "circle(150% at 50% 55%)" }, animate: { clipPath: "circle(0% at 50% 55%)" }, style: {} };

  return (
    <TransitionCtx.Provider value={{ navigate, busy: stage !== "idle" }}>
      {children}

      <AnimatePresence>
        {stage === "cover" && (
          <motion.div
            key={`cover-${config.mode}`}
            className="page-curtain"
            initial={coverMotion.initial}
            animate={coverMotion.animate}
            transition={{ duration: COVER_DURATION, ease: [0.76, 0, 0.24, 1] }}
            style={coverMotion.style}
            onAnimationComplete={onCoverComplete}
            aria-hidden="true"
          >
            <CurtainContent config={config} mode="in" />
          </motion.div>
        )}
        {stage === "reveal" && (
          <motion.div
            key={`reveal-${config.mode}`}
            className="page-curtain"
            initial={revealMotion.initial}
            animate={revealMotion.animate}
            transition={{ duration: REVEAL_DURATION, ease: [0.76, 0, 0.24, 1] }}
            style={revealMotion.style}
            onAnimationComplete={onRevealComplete}
            aria-hidden="true"
          >
            <CurtainContent config={config} mode="out" />
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionCtx.Provider>
  );
}

function CurtainContent({ config, mode }: { config: TransitionConfig; mode: "in" | "out" }) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 55% 45% at 20% 30%, ${config.accent}22, transparent 62%), radial-gradient(ellipse 45% 40% at 82% 72%, rgba(66,133,244,0.16), transparent 62%)`,
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${config.accent}, transparent)` }} />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${config.accent}55, transparent)` }} />

      <motion.div
        initial={{ opacity: mode === "in" ? 0 : 1, y: mode === "in" ? 26 : 0, filter: mode === "in" ? "blur(8px)" : "blur(0px)" }}
        animate={mode === "in" ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: -20, filter: "blur(6px)" }}
        transition={{ duration: mode === "in" ? 0.36 : 0.3, delay: mode === "in" ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center gap-4 px-6 text-center"
      >
        <span className="mono" style={{ color: config.accent }}>
          {config.kicker} — {config.index}
        </span>
        <span className="page-curtain-label" style={{ textTransform: "capitalize", opacity: 1 }}>
          {config.label}
        </span>
        <span className="h-px w-20" style={{ background: `${config.accent}88` }} />
      </motion.div>
    </>
  );
}
