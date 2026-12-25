"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollDeck, type DeckItem } from "@/components/motion/ScrollDeck";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/ui/PageHero";
import { serviceCategories, services } from "@/config/services";

const catImage: Record<string, string> = {
  "Performance Marketing": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
  "Web & Technology": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1400&auto=format&fit=crop",
  "AI & Automation": "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop",
  "Call Center & Sales": "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1400&auto=format&fit=crop",
  "Growth & Creative": "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?q=80&w=1400&auto=format&fit=crop",
  "Business Outsourcing": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1400&auto=format&fit=crop",
};

const categoryHeadlines: Record<string, [string, string]> = {
  "Performance Marketing": ["Performance that", "pays off."],
  "Web & Technology": ["Technology that", "performs."],
  "AI & Automation": ["Systems that", "work for you."],
  "Call Center & Sales": ["People who", "represent you."],
  "Growth & Creative": ["Brands that", "get remembered."],
  "Business Outsourcing": ["Operations,", "handled."],
};

const categoryAccents = ["#D7FF3A", "#6C8CFF", "#66E5FF", "#FF7A66", "#E6FF7A", "#4285F4"];

const categoryDeck: DeckItem[] = serviceCategories.map((cat, i) => {
  const catServices = services.filter((s) => s.category === cat.name);
  const lead = catServices.find((s) => s.flagship) || catServices[0];
  return {
    id: String(i + 1).padStart(2, "0"),
    kicker: cat.name,
    title: categoryHeadlines[cat.name] || [cat.name, "built for growth."],
    body: cat.description,
    points: catServices.slice(0, 4).map((s) => s.shortName),
    image: catImage[cat.name],
    imageAlt: `${cat.name} services`,
    figure: {
      value: String(catServices.length).padStart(2, "0"),
      label: `services in ${cat.name}`,
    },
    href: lead ? `/services/${lead.slug}` : "/services",
    cta: lead ? `Explore ${lead.shortName}` : "See services",
    accent: categoryAccents[i % categoryAccents.length],
  };
});

export function ServicesIndexPage() {
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="03"
        motif="radar"
        keyword="Acquire / Convert / Scale"
        eyebrow="Our services"
        title={<>Built to grow <br /><span className="text-[#D7FF3A] italic">your business.</span></>}
        description="From Google Ads and performance marketing to web development, AI automation, and outsourced operations — everything you need to attract, convert, and scale."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
        actions={
          <>
            <TransitionLink href="/services/google-ads-management" className="btn-primary btn-accent">Explore Google Ads <ArrowUpRight className="btn-arrow h-4 w-4" /></TransitionLink>
            <TransitionLink href="/contact" className="btn-outline">Start a project</TransitionLink>
          </>
        }
      />

      {/* Flagship callout */}
      <section className="bg-[#0A0D14] text-[#F4F2EC] py-8 border-b border-[#F4F2EC]/10">
        <div className="container-shell flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D7FF3A]/10 border border-[#D7FF3A]/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D7FF3A]" /> Flagship
            </span>
            <p className="text-[15px] text-[#F4F2EC]/75">Google Ads Management is our core growth engine.</p>
          </div>
          <TransitionLink href="/services/google-ads-management" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#D7FF3A]">
            See Google Ads <ArrowUpRight className="h-4 w-4" />
          </TransitionLink>
        </div>
      </section>

      <ScrollDeck
        id="capabilities"
        index="03"
        section="Capabilities"
        variant="flip"
        items={categoryDeck}
        stepVh={88}
        background="#07090E"
        hudNote="Six capability groups, turned in depth"
        intro={{
          eyebrow: "Capability map",
          title: (
            <h2 className="display-lg text-[#F4F2EC]">
              Six disciplines. <br />
              <span className="text-[#D7FF3A] italic">One growth system.</span>
            </h2>
          ),
          description:
            "Scroll to turn through each group. Google Ads leads the map — every other capability is built to support it or stand on its own.",
        }}
      />

      {/* Categories */}
      {serviceCategories.map((cat, idx) => {
        const catServices = services.filter((s) => s.category === cat.name);
        const flip = idx % 2 === 1;
        return (
          <section key={cat.name} className={`section-pad ${idx % 2 === 0 ? "bg-[#07090E]" : "bg-[#0A0D14]"}`}>
            <div className="container-shell">
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start ${flip ? "" : ""}`}>
                <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                  <Reveal>
                    <p className="label mb-6">{cat.name}</p>
                    <h2 className="display-lg text-[#F4F2EC] mb-6">{cat.name === "Performance Marketing" ? <>Performance that <span className="italic text-[#F4F2EC]/55">pays off.</span></> : cat.name === "Web & Technology" ? <>Technology that <span className="italic text-[#F4F2EC]/55">performs.</span></> : cat.name === "AI & Automation" ? <>Systems that <span className="italic text-[#F4F2EC]/55">work for you.</span></> : cat.name === "Call Center & Sales" ? <>People who <span className="italic text-[#F4F2EC]/55">represent you.</span></> : cat.name === "Growth & Creative" ? <>Brands that <span className="italic text-[#F4F2EC]/55">get remembered.</span></> : <>Operations, <span className="italic text-[#F4F2EC]/55">handled.</span></>}</h2>
                    <p className="body-lg max-w-[420px] mb-8">{cat.description}</p>
                    <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#1A1F28]">
                      <div className="absolute inset-0 overflow-hidden" data-parallax-wrap><img src={catImage[cat.name]} alt={cat.name} className="h-full w-full object-cover scale-[1.12]" data-parallax="28" loading="lazy" /></div>
                    </div>
                  </Reveal>
                </div>
                <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
                  <div className="border-t border-[rgba(244,242,236,0.12)]">
                    {catServices.map((s, i) => (
                      <Reveal key={s.slug} delay={i * 0.04}>
                        <TransitionLink href={s.slug === "google-ads-management" ? "/services/google-ads-management" : `/services/${s.slug}`} className="group flex min-w-0 items-start justify-between gap-3 py-6 border-b border-[rgba(244,242,236,0.12)] sm:gap-6">
                          <div className="flex min-w-0 items-start gap-3 sm:gap-5">
                            <span className="mt-1.5 flex-shrink-0 text-[11px] font-mono text-[#F4F2EC]/65">{String(i + 1).padStart(2, "0")}</span>
                            <div className="min-w-0">
                              <div className="mb-2 flex flex-wrap items-center gap-2 sm:gap-3">
                                <h3 className="break-words font-display text-[22px] leading-[1.05] tracking-[-0.02em] text-[#F4F2EC] group-hover:text-[#F4F2EC] sm:text-[28px] md:text-[34px]">{s.name}</h3>
                                {s.flagship && <span className="inline-flex flex-shrink-0 rounded-full bg-[#D7FF3A] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#07090E]">Flagship</span>}
                              </div>
                              <p className="text-[15px] leading-[1.75] text-[#F4F2EC]/65 max-w-[540px]">{s.tagline}</p>
                            </div>
                          </div>
                          <span className="mt-2 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,242,236,0.15)] text-[#F4F2EC]/65 group-hover:bg-[#D7FF3A] group-hover:text-[#07090E] group-hover:border-[#D7FF3A] transition-all flex-shrink-0">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </TransitionLink>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Bottom CTA */}
      <section className="section-pad bg-[#0A0D14] text-[#F4F2EC]">
        <div className="container-shell text-center max-w-[900px] mx-auto">
          <Reveal>
            <p className="label label-light justify-center mb-6">Not sure where to start?</p>
            <h2 className="display-xl text-[#F4F2EC]">Let&apos;s find the <span className="text-[#D7FF3A] italic">right move.</span></h2>
            <p className="mt-7 text-[18px] leading-[1.8] text-[#F4F2EC]/65 max-w-[600px] mx-auto">
              Tell us what you&apos;re trying to achieve. We&apos;ll recommend the service mix that makes sense for your business.
            </p>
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
