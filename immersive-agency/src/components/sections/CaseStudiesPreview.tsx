import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies } from "@/content/case-studies";

export function CaseStudiesPreview() {
  const featured = caseStudies.filter((c) => c.featured).slice(0, 3);
  return (
    <section className="relative bg-[#0A0D14] section-pad border-t border-[rgba(244,242,236,0.08)]">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container-shell relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4 mb-6">
                <span className="mono text-[#D7FF3A]">02</span>
                <span className="h-px w-10 bg-[#D7FF3A]/50" />
                <span className="label">Selected Work</span>
              </div>
              <h2 className="display-xl text-[#F4F2EC]">
                Built for impact.
                <br />
                <span className="italic text-[#F4F2EC]/55">Designed to perform.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <Reveal delay={0.1}>
              <div>
                <p className="body-lg max-w-[420px] mb-6">
                  A look at how we approach growth, experience, and performance. These are sample concept projects shown for demonstration until client work is published.
                </p>
                <TransitionLink href="/work" className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC] group">
                  View all work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </TransitionLink>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {featured.map((cs, i) => {
            const isLarge = i === 0;
            return (
              <Reveal key={cs.slug} delay={i * 0.08} className={isLarge ? "lg:col-span-7" : "lg:col-span-5"}>
                <TransitionLink href={`/work/${cs.slug}`} className="group block">
                  <div className={`relative overflow-hidden border border-[rgba(244,242,236,0.14)] bg-[#0A0D14] ${isLarge ? "aspect-[4/3] md:aspect-[5/4]" : "aspect-[4/3] md:aspect-[4/4.2]"}`}>
                    <div className="absolute inset-0 overflow-hidden" data-parallax-wrap><img
                      src={cs.image}
                      alt={cs.title}
                      className="duotone h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] scale-[1.12]" data-parallax="28"
                      loading="lazy"
                    /></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/88 via-[#07090E]/5 to-transparent" />
                    <div className="absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2 md:inset-x-5 md:top-5">
                      <div className="flex flex-wrap gap-2">
                        {cs.services.slice(0, 1).map((s) => (
                          <span key={s} className="inline-flex border border-[#F4F2EC]/25 bg-[#07090E]/55 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#F4F2EC]/85 backdrop-blur">
                            {s}
                          </span>
                        ))}
                      </div>
                      {cs.isSample && (
                        <span className="inline-flex border border-[#F4F2EC]/25 bg-[#07090E]/55 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#D7FF3A] backdrop-blur">
                          Sample concept
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8">
                      <p className="mono mb-2 text-[#D7FF3A]">{cs.industry}</p>
                      <h3 className={`font-display tracking-[-0.02em] text-[#F4F2EC] ${isLarge ? "text-[30px] sm:text-[38px] md:text-[46px]" : "text-[28px] sm:text-[32px] md:text-[36px]"} leading-[0.98]`}>
                        {cs.title}
                      </h3>
                      <div className="mt-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/65 transition-colors group-hover:text-[#F4F2EC]">
                        View project
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F4F2EC]/30 transition-all group-hover:border-[#D7FF3A] group-hover:bg-[#D7FF3A] group-hover:text-[#07090E]">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 max-w-[520px] text-[14px] leading-[1.7] text-[#F4F2EC]/65">{cs.excerpt}</p>
                </TransitionLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}