"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { company } from "@/config/company";
import { mainNav, serviceNavGroups } from "@/config/navigation";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }).__lenis;
    lenis?.stop?.();
    return () => {
      document.body.style.overflow = prev;
      lenis?.start?.();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isHome = pathname === "/";
  const solid = scrolled || megaOpen || mobileOpen || !isHome;
  const opaque = megaOpen || mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-[120] transition-[background-color,border-color,backdrop-filter] duration-500",
          opaque && "border-b border-[rgba(244,242,236,0.08)] bg-[#07090E]",
          !opaque && solid && "border-b border-[rgba(244,242,236,0.08)] bg-[#07090E]/78 backdrop-blur-xl",
          !solid && "border-b border-transparent bg-transparent",
        )}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-[72px] w-[min(100%-40px,1600px)] items-center justify-between md:h-[86px] md:w-[min(100%-80px,1600px)]">
          <TransitionLink href="/" className="relative z-[2] flex items-baseline gap-1" aria-label={`${company.name} home`}>
            <span className="font-display text-[27px] font-semibold leading-none tracking-[-0.055em] text-[#F4F2EC] md:text-[30px]">
              {company.name.toLowerCase()}
            </span>
            <span className="font-display text-[13px] font-medium leading-none text-[#D7FF3A]">®</span>
          </TransitionLink>

          <nav
            className="hidden items-center gap-1 rounded-full border border-[rgba(244,242,236,0.09)] bg-[#0C0F17]/55 px-2 py-1.5 backdrop-blur-xl lg:flex"
            aria-label="Primary navigation"
          >
            {mainNav.map((item) => {
              const active = item.href === "/services" ? pathname.startsWith("/services") : pathname === item.href;
              if (item.label === "Services") {
                return (
                  <div key={item.label} className="relative" onMouseEnter={() => setMegaOpen(true)}>
                    <button
                      className={cn(
                        "group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors",
                        active || megaOpen
                          ? "bg-[rgba(244,242,236,0.08)] text-[#F4F2EC]"
                          : "text-[#F4F2EC]/68 hover:text-[#F4F2EC]",
                      )}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onClick={() => setMegaOpen((v) => !v)}
                    >
                      <span>Services</span>
                      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", megaOpen && "rotate-180")} />
                    </button>
                  </div>
                );
              }
              return (
                <TransitionLink
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors",
                    active
                      ? "bg-[rgba(244,242,236,0.08)] text-[#F4F2EC]"
                      : "text-[#F4F2EC]/68 hover:text-[#F4F2EC]",
                  )}
                >
                  {item.label}
                </TransitionLink>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <TransitionLink
              href="/services/google-ads-management"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-[12px] font-medium tracking-[0.02em] text-[#F4F2EC]/68 transition-colors hover:text-[#D7FF3A] xl:inline-flex"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D7FF3A] opacity-50" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D7FF3A]" />
              </span>
              Google Ads
            </TransitionLink>
            <TransitionLink
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D7FF3A] px-5 py-3 text-[13px] font-semibold tracking-[0.01em] text-[#07090E] transition-all duration-300 hover:bg-[#F4F2EC] hover:shadow-[0_0_34px_rgba(215,255,58,0.22)]"
            >
              {company.cta.talk}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </TransitionLink>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <TransitionLink
              href="/services/google-ads-management"
              className="hidden items-center gap-2 rounded-full border border-[rgba(244,242,236,0.12)] bg-[#0C0F17]/55 px-3.5 py-2.5 text-[12px] font-medium text-[#F4F2EC]/78 backdrop-blur-xl transition-colors hover:border-[#D7FF3A]/45 hover:text-[#D7FF3A] sm:inline-flex"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D7FF3A] opacity-50" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D7FF3A]" />
              </span>
              Google Ads
            </TransitionLink>
            <TransitionLink
              href="/contact"
              className="group hidden items-center gap-1.5 rounded-full bg-[#D7FF3A] px-4 py-2.5 text-[12.5px] font-semibold text-[#07090E] transition-all duration-300 hover:bg-[#F4F2EC] sm:inline-flex"
            >
              {company.cta.talk}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </TransitionLink>
            <button
              className="relative z-[2] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,242,236,0.14)] bg-[#0C0F17]/55 text-[#F4F2EC] backdrop-blur-xl"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-full hidden w-full border-t border-[rgba(244,242,236,0.06)] bg-[#07090E] shadow-[0_40px_120px_rgba(0,0,0,0.6)] lg:block"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <div className="mx-auto grid w-[min(100%-80px,1600px)] grid-cols-12 gap-8 py-9">
                <div className="col-span-4">
                  <TransitionLink href="/services/google-ads-management" className="group relative block overflow-hidden rounded-[24px] bg-[#D7FF3A] p-7 text-[#07090E]">
                    <div className="pointer-events-none absolute -right-14 -top-16 h-56 w-56 rounded-full border border-[#07090E]/15" />
                    <div className="pointer-events-none absolute -right-4 -top-6 h-40 w-40 rounded-full border border-[#07090E]/10" />
                    <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#07090E]/[0.07] blur-2xl" />
                    <div className="relative flex min-h-[238px] flex-col justify-between">
                      <div>
                        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#07090E]/64">Flagship service · Google Ads</p>
                        <h3 className="font-display text-[34px] font-medium leading-[0.95] tracking-[-0.05em] text-[#07090E]">
                          Turn intent
                          <br />
                          <span className="font-display italic font-normal">into revenue.</span>
                        </h3>
                      </div>
                      <div className="mt-7 flex items-center justify-between gap-4">
                        <span className="text-[13px] font-semibold">Explore Google Ads Management</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#07090E] text-[#D7FF3A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </TransitionLink>
                  <TransitionLink
                    href="/services"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.14)] px-4 py-2 text-[12px] font-medium text-[#F4F2EC]/72 transition-colors hover:border-[#D7FF3A]/50 hover:text-[#D7FF3A]"
                  >
                    View all services <ArrowUpRight className="h-3.5 w-3.5" />
                  </TransitionLink>
                </div>

                <div className="col-span-8 grid grid-cols-3 gap-x-8 gap-y-8">
                  {serviceNavGroups.map((group) => (
                    <div key={group.label}>
                      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/42">{group.label}</p>
                      <ul className="space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item.href + item.label}>
                            <TransitionLink
                              href={item.href}
                              className={cn(
                                "group flex items-start gap-2 text-[13.5px] leading-[1.4] transition-colors",
                                item.featured ? "font-semibold text-[#D7FF3A]" : "text-[#F4F2EC]/68 hover:text-[#F4F2EC]",
                              )}
                            >
                              {item.featured && <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D7FF3A]" />}
                              <span>{item.label}</span>
                            </TransitionLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-1 rounded-[18px] border border-[rgba(244,242,236,0.09)] bg-[#0C0F17] p-5">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/42">Not sure where to start?</p>
                    <p className="font-display text-[22px] leading-[1.08] tracking-[-0.035em] text-[#F4F2EC]">
                      One call. A clear next move.
                    </p>
                    <TransitionLink href="/contact" className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold text-[#D7FF3A]">
                      Book a consultation <ArrowUpRight className="h-3.5 w-3.5" />
                    </TransitionLink>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] overflow-y-auto bg-[#07090E] lg:hidden"
          >
            <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#6C8CFF]/20 blur-[90px]" />
            <div className="pointer-events-none absolute -left-24 bottom-24 h-72 w-72 rounded-full bg-[#D7FF3A]/10 blur-[90px]" />
            <div className="relative flex min-h-full flex-col px-6 pb-10 pt-28">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                <TransitionLink href="/" className="flex items-baseline justify-between border-b border-[rgba(244,242,236,0.1)] py-4 text-[30px] font-display font-medium tracking-[-0.045em] text-[#F4F2EC]">
                  Home <span className="font-mono text-[10px] tracking-[0.16em] text-[#F4F2EC]/40">00</span>
                </TransitionLink>
                <TransitionLink href="/services/google-ads-management" className="flex items-center gap-3 border-b border-[rgba(244,242,236,0.1)] py-4 text-[30px] font-display font-medium tracking-[-0.045em] text-[#F4F2EC]">
                  <span className="h-2 w-2 rounded-full bg-[#D7FF3A] shadow-[0_0_12px_rgba(215,255,58,0.8)]" />
                  Google Ads
                  <span className="ml-auto text-[9px] font-bold uppercase tracking-[0.16em] text-[#D7FF3A]">Flagship</span>
                </TransitionLink>
                <button
                  className="flex items-center justify-between border-b border-[rgba(244,242,236,0.1)] py-4 text-left text-[30px] font-display font-medium tracking-[-0.045em] text-[#F4F2EC]"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  aria-expanded={mobileServicesOpen}
                >
                  Services
                  <ChevronDown className={cn("h-5 w-5 text-[#F4F2EC]/50 transition-transform", mobileServicesOpen && "rotate-180")} />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-b border-[rgba(244,242,236,0.1)]"
                    >
                      <div className="space-y-5 py-5">
                        {serviceNavGroups.map((g) => (
                          <div key={g.label}>
                            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/40">{g.label}</p>
                            <div className="flex flex-col gap-2">
                              {g.items.map((item) => (
                                <TransitionLink
                                  key={item.href + item.label}
                                  href={item.href}
                                  className={cn("py-1 text-[15px]", item.featured ? "font-semibold text-[#D7FF3A]" : "text-[#F4F2EC]/72")}
                                >
                                  {item.label}
                                </TransitionLink>
                              ))}
                            </div>
                          </div>
                        ))}
                        <TransitionLink href="/services" className="inline-flex items-center gap-2 pt-2 text-[14px] font-medium text-[#F4F2EC]">
                          View all services <ArrowUpRight className="h-4 w-4 text-[#D7FF3A]" />
                        </TransitionLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {mainNav.filter((i) => i.label !== "Services").map((item, idx) => (
                  <TransitionLink
                    key={item.label}
                    href={item.href}
                    className="flex items-baseline justify-between border-b border-[rgba(244,242,236,0.1)] py-4 text-[30px] font-display font-medium tracking-[-0.045em] text-[#F4F2EC]"
                  >
                    {item.label}
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#F4F2EC]/40">0{idx + 2}</span>
                  </TransitionLink>
                ))}
              </nav>

              <div className="mt-auto space-y-5 pt-10">
                <TransitionLink href="/contact" className="btn-primary btn-accent w-full justify-between">
                  {company.cta.talk} <ArrowUpRight className="h-4 w-4" />
                </TransitionLink>
                <p className="text-sm text-[#F4F2EC]/50">{company.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
