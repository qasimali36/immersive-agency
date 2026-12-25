"use client";

import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { SignalScene } from "@/components/three/SignalScene";
import { company } from "@/config/company";

const strip = [
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200&auto=format&fit=crop",
    label: "Consult",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    label: "Build",
  },
  {
    src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
    label: "Scale",
  },
];

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-[rgba(244,242,236,0.08)] bg-[#080B11] text-[#F4F2EC]">
      <SignalScene variant="prism" palette="signal" targetX={2.2} zoom={0.55} energy={0.95} className="opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#080B11_0%,rgba(8,11,17,0.88)_36%,rgba(8,11,17,0.28)_70%,rgba(8,11,17,0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07090E] to-transparent" />

      <div className="pointer-events-none absolute -right-[2%] top-[6%] select-none" aria-hidden="true">
        <span className="display-mega text-outline block opacity-50">AVD</span>
      </div>

      <div className="container-shell relative py-[clamp(72px,10vw,140px)]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal>
              <div className="mb-7 flex items-center gap-4">
                <span className="mono text-[#D7FF3A]">08 / Contact</span>
                <span className="h-px w-12 bg-[#D7FF3A]/40" />
                <span className="mono text-[#F4F2EC]/50">Ready when you are</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-hero text-[#F4F2EC]">
                Let&apos;s build
                <br />
                <span className="italic text-[#D7FF3A]">your next win.</span>
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-4">
            <Reveal delay={0.1}>
              <p className="max-w-[360px] text-[15px] leading-[1.75] text-[#F4F2EC]/68">
                Whether you need more qualified leads from Google Ads, a website that converts, or a team that scales with you — it starts with a conversation.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <TransitionLink href="/contact" className="btn-primary btn-accent justify-between">
                  {company.cta.primary}
                  <ArrowUpRight className="btn-arrow h-4 w-4" />
                </TransitionLink>
                <TransitionLink href="/contact#booking" className="btn-outline justify-between">
                  Book a free consultation
                  <ArrowUpRight className="h-4 w-4" />
                </TransitionLink>
              </div>
              <p className="mt-6 text-[12px] text-[#F4F2EC]/55">
                Or email{" "}
                <a
                  href={`mailto:${company.email}`}
                  className="font-semibold text-[#F4F2EC] underline decoration-[#D7FF3A]/60 underline-offset-4 transition-colors hover:text-[#D7FF3A]"
                >
                  {company.email}
                </a>
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-2 border-t border-[rgba(244,242,236,0.12)] pt-4 md:gap-3">
          {strip.map((item, i) => (
            <div
              key={item.label}
              className="group relative h-[110px] overflow-hidden rounded-2xl border border-[rgba(244,242,236,0.12)] md:h-[190px]"
            >
              <div className="absolute inset-0 overflow-hidden" data-parallax-wrap>
                <img
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="duotone h-full w-full scale-[1.16] object-cover transition-transform duration-[1.2s] group-hover:scale-[1.05]"
                  data-parallax="20"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 md:p-4">
                <span className="mono rounded-full border border-[rgba(244,242,236,0.16)] bg-[#07090E]/65 px-2.5 py-1 text-[#F4F2EC]/85 backdrop-blur-md">
                  {String(i + 1).padStart(2, "0")} / {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#D7FF3A] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
