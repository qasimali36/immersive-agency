"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollDeck, type DeckItem } from "@/components/motion/ScrollDeck";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/ui/PageHero";
import { caseStudies } from "@/content/case-studies";

const deckTitles: Record<string, [string, string]> = {
  "luma-clinic-lead-engine": ["A lead engine", "built for intent."],
  "northlane-commerce-growth": ["A storefront that", "sells the story."],
  "harbor-support-experience": ["Support that feels", "human at scale."],
};

const workItems: DeckItem[] = caseStudies.map((cs, i) => ({
  id: String(i + 1).padStart(2, "0"),
  kicker: cs.industry,
  title: deckTitles[cs.slug] || [cs.title.split(" ").slice(0, 3).join(" "), cs.title.split(" ").slice(3).join(" ")],
  body: cs.excerpt,
  points: cs.services,
  image: cs.image,
  imageAlt: `${cs.title} — sample concept visual`,
  figure: { value: "Sample", label: `${cs.industry} concept — illustrative only` },
  href: `/work/${cs.slug}`,
  cta: "View project",
  accent: cs.accent,
}));

export function WorkPage() {
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="02"
        motif="columns"
        keyword="Concepts / Systems / Outcomes"
        eyebrow="Our work"
        title={<>Work that means <br /><span className="text-[#D7FF3A] italic">business.</span></>}
        description="A selection of concept projects showing how we think about growth, experience, and performance. Real client case studies will be published here as they become available."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000&auto=format&fit=crop"
      />

      <ScrollDeck
        id="work-deck"
        index="02"
        section="Selected work"
        variant="reel"
        items={workItems}
        stepVh={106}
        background="#07090E"
        hudNote="Three concepts, swinging through depth"
        intro={{
          eyebrow: "Selected projects",
          title: (
            <h2 className="display-lg text-[#F4F2EC]">
              Sample concept <span className="italic text-[#F4F2EC]/55">work.</span>
            </h2>
          ),
          description:
            "These projects are clearly marked as sample concepts for demonstration. Scroll to move through each one — every card links to the full concept story.",
        }}
      />

      <section className="section-pad bg-[#0A0D14] text-[#F4F2EC]">
        <div className="container-shell text-center max-w-[900px] mx-auto">
          <Reveal>
            <p className="label label-light justify-center mb-6">Your project here</p>
            <h2 className="display-xl text-[#F4F2EC]">Ready to be our <br /><span className="text-[#D7FF3A] italic">next success story?</span></h2>
            <p className="mt-7 text-[18px] leading-[1.8] text-[#F4F2EC]/65 max-w-[600px] mx-auto">Let&apos;s build something worth showing off.</p>
            <div className="mt-10">
              <TransitionLink href="/contact" className="btn-primary btn-accent">Start a project <ArrowUpRight className="btn-arrow h-4 w-4" /></TransitionLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
