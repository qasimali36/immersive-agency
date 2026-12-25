"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function useGsapReveal() {
  const pathname = usePathname();
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let killed = false;

    const run = async () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      if (killed) return;
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      (window as any).ScrollTrigger = ScrollTrigger;

      ctx = gsap.context(() => {
        const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
        items.forEach((el) => {
          if (el.dataset.revealBound === "1") return;
          el.dataset.revealBound = "1";
          const type = el.dataset.reveal;
          const delay = Number(el.dataset.delay || 0);
          const y = type === "fade" ? 0 : 40;
          const x = type === "left" ? -40 : type === "right" ? 40 : 0;
          gsap.fromTo(el, { autoAlpha: 0, y, x }, {
            autoAlpha: 1, y: 0, x: 0, duration: 1, delay, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        const pars = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
        pars.forEach((el) => {
          if (el.dataset.parallaxBound === "1") return;
          el.dataset.parallaxBound = "1";
          const speed = Number(el.dataset.parallax || 28);
          gsap.fromTo(el, { yPercent: -speed / 3, scale: 1.12 }, {
            yPercent: speed / 3,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        // cinematic image reveal for non-parallax content images
        const imgs = Array.from(document.querySelectorAll<HTMLElement>("main img:not([data-parallax])")).filter((img) => !img.closest("[data-no-reveal]"));
        imgs.forEach((img) => {
          if ((img as any).dataset.revealImg === "1") return;
          (img as any).dataset.revealImg = "1";
          const wrap = img.parentElement as HTMLElement | null;
          if (!wrap) return;
          gsap.fromTo(img, { scale: 1.06 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: 1.2 },
          });
        });

        // section glow lines
        const lines = Array.from(document.querySelectorAll<HTMLElement>("[data-line-reveal]"));
        lines.forEach((el) => {
          if (el.dataset.lineBound === "1") return;
          el.dataset.lineBound = "1";
          gsap.fromTo(el, { scaleX: 0, transformOrigin: "left center" }, {
            scaleX: 1, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      });

      setTimeout(() => ScrollTrigger.refresh(), 120);
      setTimeout(() => ScrollTrigger.refresh(), 500);
    };

    run();
    return () => {
      killed = true;
      if (ctx) ctx.revert();
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => {
          const trig = t.trigger as Element | null;
          if (trig && !document.documentElement.contains(trig)) t.kill();
        });
      }).catch(() => {});
    };
  }, [pathname]);
}
