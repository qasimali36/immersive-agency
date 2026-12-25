"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollDeck, type DeckItem } from "@/components/motion/ScrollDeck";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/ui/PageHero";
import { company } from "@/config/company";

const values: DeckItem[] = [
  {
    id: "01",
    kicker: "Clarity",
    title: ["Clarity over", "noise."],
    body: "We cut through complexity and focus on what actually moves the business forward.",
    points: ["Plain-language strategy", "Fewer, sharper priorities", "Decisions tied to outcomes"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Performance dashboard on a screen",
    figure: { value: "01", label: "Principle one" },
    accent: "#D7FF3A",
  },
  {
    id: "02",
    kicker: "Craft",
    title: ["Craft with", "purpose."],
    body: "Beautiful work matters — but only when it serves a real outcome.",
    points: ["Design judged by conversion", "Copy written to persuade", "Details that build trust"],
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Modern architecture with strong geometry",
    figure: { value: "02", label: "Principle two" },
    accent: "#6C8CFF",
  },
  {
    id: "03",
    kicker: "Ownership",
    title: ["Ownership,", "always."],
    body: "We treat your growth like our own. No black boxes, no hand-waving.",
    points: ["Direct access to the people doing the work", "Honest reporting — wins and misses", "Accountability for the numbers"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Team collaborating around a table",
    figure: { value: "03", label: "Principle three" },
    accent: "#FF7A66",
  },
  {
    id: "04",
    kicker: "Scale",
    title: ["Built to", "scale."],
    body: "We create systems, not one-offs. Today's work should make tomorrow easier.",
    points: ["Documented playbooks", "Tracking that grows with you", "Automation where it removes drag"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Connected globe at night",
    figure: { value: "04", label: "Principle four" },
    accent: "#66E5FF",
  },
];

export function AboutPage() {
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="01"
        motif="orbit"
        keyword="People / Craft / Accountability"
        eyebrow="About Avidon"
        title={<>We build growth <br /><span className="text-[#D7FF3A] italic">with intention.</span></>}
        description="Avidon is a performance marketing and digital solutions partner helping ambitious businesses attract customers, run smarter, and scale with confidence."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
        actions={<TransitionLink href="/contact" className="btn-primary btn-accent">Work with us <ArrowUpRight className="btn-arrow h-4 w-4" /></TransitionLink>}
      />

      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label mb-6">Our story</p>
              <h2 className="display-lg text-[#F4F2EC]">More than an agency. <span className="italic text-[#F4F2EC]/55">A growth partner.</span></h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="body-lg mb-6">
                {company.name} was built on a simple belief: businesses deserve a partner who can connect the dots — from the ad that earns the click, to the website that converts it, to the system that scales it.
              </p>
              <p className="body-md mb-6">
                We bring together performance marketing, digital engineering, AI automation, and business outsourcing under one roof. That means fewer handoffs, clearer accountability, and work that actually compounds.
              </p>
              <p className="body-md">
                Our flagship is Google Ads management — because when you capture the right intent at the right moment, growth becomes measurable. Around that core, we build everything a business needs to turn attention into revenue.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ScrollDeck
        id="principles"
        index="01"
        section="Principles"
        variant="stack"
        items={values}
        stepVh={90}
        background="#0A0D14"
        hudNote="Four principles, stacked in depth"
        intro={{
          eyebrow: "What we believe",
          title: (
            <h2 className="display-lg text-[#F4F2EC]">
              Principles that <br />
              <span className="text-[#D7FF3A] italic">guide the work.</span>
            </h2>
          ),
          description:
            "Four beliefs shape every campaign, page, and system we build. Scroll to bring each one forward.",
        }}
      />

      <section className="section-pad bg-[#0A0D14]">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-[#1A1F28]">
                <div className="absolute inset-0 overflow-hidden" data-parallax-wrap><img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop" alt="Strategy session" className="h-full w-full object-cover scale-[1.12]" data-parallax="28" loading="lazy" /></div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="label mb-6">How we work</p>
              <h2 className="display-lg text-[#F4F2EC]">Strategy first. <br /><span className="italic text-[#F4F2EC]/55">Always.</span></h2>
              <p className="mt-7 body-md mb-6">
                We don&apos;t start with tactics. We start with understanding — your business, your customers, your margins, and what a real win looks like.
              </p>
              <p className="body-md mb-8">
                Then we build the right system: the ads, the pages, the tracking, the automations, the team. Everything connected. Everything measurable.
              </p>
              <TransitionLink href="/services/google-ads-management" className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#F4F2EC] group">
                See our flagship service <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </TransitionLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#07090E]">
        <div className="container-shell text-center max-w-[920px] mx-auto">
          <Reveal>
            <p className="label justify-center mb-6">Let&apos;s work together</p>
            <h2 className="display-xl text-[#F4F2EC]">Your next chapter <br /><span className="italic text-[#F4F2EC]/55">starts here.</span></h2>
            <p className="mt-7 body-lg max-w-[600px] mx-auto">Bring the ambition. We&apos;ll bring the strategy, the craft, and the execution.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <TransitionLink href="/contact" className="btn-primary btn-accent">Start a project <ArrowUpRight className="btn-arrow h-4 w-4" /></TransitionLink>
              <TransitionLink href="/services" className="btn-outline">Explore services</TransitionLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
