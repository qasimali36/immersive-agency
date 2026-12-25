"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/ui/PageHero";
import type { CaseStudy } from "@/content/case-studies";
import { caseStudies } from "@/content/case-studies";

export function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  const others = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 2);
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        eyebrow={`${cs.industry} — ${cs.isSample ? "Sample concept" : "Case study"}`}
        title={<>{cs.title.split(".")[0]}<span className="text-[#D7FF3A] italic">.</span></>}
        description={cs.excerpt}
        image={cs.image}
      />

      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="space-y-8 lg:sticky lg:top-28">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F4F2EC]/65 mb-2">Client</p>
                  <p className="text-[16px] text-[#F4F2EC]">{cs.client}</p>
                  {cs.isSample && <p className="text-[13px] text-[#F4F2EC]/65 mt-1">Sample concept project for demonstration.</p>}
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F4F2EC]/65 mb-2">Industry</p>
                  <p className="text-[16px] text-[#F4F2EC]">{cs.industry}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F4F2EC]/65 mb-2">Services</p>
                  <div className="flex flex-wrap gap-2">
                    {cs.services.map((s) => <span key={s} className="rounded-full border border-[rgba(244,242,236,0.12)] px-3 py-1.5 text-[12px] text-[#F4F2EC]/70">{s}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-14">
            <Reveal>
              <p className="label mb-5">The challenge</p>
              <p className="font-display text-[30px] md:text-[40px] leading-[1.2] tracking-[-0.02em] text-[#F4F2EC]">{cs.challenge}</p>
            </Reveal>
            <Reveal>
              <p className="label mb-5">Our approach</p>
              <p className="body-lg">{cs.approach}</p>
            </Reveal>
            <Reveal>
              <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden bg-[#1A1F28]">
                <div className="absolute inset-0 overflow-hidden" data-parallax-wrap><img src={cs.image} alt={cs.title} className="h-full w-full object-cover scale-[1.12]" data-parallax="28" loading="lazy" /></div>
              </div>
            </Reveal>
            <Reveal>
              <p className="label mb-5">The solution</p>
              <p className="body-lg">{cs.solution}</p>
            </Reveal>
            <Reveal>
              <p className="label mb-5">Deliverables</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cs.deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-3 py-3 border-b border-[rgba(244,242,236,0.1)]">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D7FF3A] flex-shrink-0" />
                    <span className="text-[15px] leading-[1.7] text-[#F4F2EC]/75">{d}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <p className="label mb-5">Outcomes</p>
              <div className="space-y-3">
                {cs.outcomes.map((o) => (
                  <div key={o} className="rounded-2xl bg-[#0A0D14] border border-[rgba(244,242,236,0.06)] px-5 py-4 text-[15px] leading-[1.75] text-[#F4F2EC]/75">{o}</div>
                ))}
              </div>
              <p className="mt-4 text-[12px] text-[#F4F2EC]/65">This is a sample concept project. No real client results are claimed.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#0A0D14] text-[#F4F2EC]">
        <div className="container-shell">
          <Reveal>
            <div className="flex items-end justify-between gap-8 mb-12">
              <div>
                <p className="label label-light mb-6">More work</p>
                <h2 className="display-lg text-[#F4F2EC]">Keep exploring.</h2>
              </div>
              <TransitionLink href="/work" className="hidden md:inline-flex items-center gap-2 text-[14px] font-semibold text-[#D7FF3A]">All work <ArrowUpRight className="h-4 w-4" /></TransitionLink>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {others.map((o) => (
              <Reveal key={o.slug}>
                <TransitionLink href={`/work/${o.slug}`} className="group block">
                  <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#1a1a1a]">
                    <div className="absolute inset-0 overflow-hidden" data-parallax-wrap><img src={o.image} alt={o.title} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] scale-[1.12]" data-parallax="28" loading="lazy" /></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-7">
                      <p className="mb-2 text-[12px] text-[#D7FF3A]">{o.industry}</p>
                      <h3 className="font-display text-[34px] leading-[1] tracking-[-0.02em] text-[#F4F2EC]">{o.title}</h3>
                    </div>
                  </div>
                </TransitionLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#07090E]">
        <div className="container-shell text-center max-w-[900px] mx-auto">
          <Reveal>
            <p className="label justify-center mb-6">Like what you see?</p>
            <h2 className="display-xl text-[#F4F2EC]">Let&apos;s build <span className="italic text-[#F4F2EC]/55">yours.</span></h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <TransitionLink href="/contact" className="btn-primary btn-accent">Start a project <ArrowUpRight className="btn-arrow h-4 w-4" /></TransitionLink>
              <TransitionLink href="/services/google-ads-management" className="btn-outline">Explore Google Ads</TransitionLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
