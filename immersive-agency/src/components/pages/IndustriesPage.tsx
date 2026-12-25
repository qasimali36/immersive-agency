"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollDeck, type DeckItem } from "@/components/motion/ScrollDeck";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/ui/PageHero";

const industries: { name: string; theme: string; desc: string; image: string }[] = [
  { name: "E-commerce", theme: "Buy intent, captured.", desc: "Drive sales with high-intent Google Ads, conversion-focused stores, and retention systems.", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1400&auto=format&fit=crop" },
  { name: "Healthcare", theme: "Trust at the moment of need.", desc: "Attract the right patients with compliant, intent-driven campaigns and trusted digital experiences.", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1400&auto=format&fit=crop" },
  { name: "Real Estate", theme: "Local demand, qualified.", desc: "Generate qualified buyer and seller leads with local search ads and high-converting landing pages.", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1400&auto=format&fit=crop" },
  { name: "Professional Services", theme: "Expertise, found first.", desc: "Turn expertise into inquiries with search campaigns built around trust and intent.", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop" },
  { name: "SaaS & Technology", theme: "Demos that start conversations.", desc: "Scale demos, trials, and sign-ups with performance marketing and sharp product experiences.", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop" },
  { name: "Home Services", theme: "Booked jobs, not just clicks.", desc: "Capture local demand when customers need you most with Google Ads and call tracking.", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1400&auto=format&fit=crop" },
  { name: "Education", theme: "Enrollment-ready journeys.", desc: "Fill enrollments with targeted campaigns and clear, conversion-focused journeys.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1400&auto=format&fit=crop" },
  { name: "Hospitality", theme: "Bookings, direct.", desc: "Drive bookings and visibility with search, social, and beautiful digital experiences.", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop" },
];

const accents = ["#D7FF3A", "#66E5FF", "#6C8CFF", "#FF7A66"];

const industryDeck: DeckItem[] = industries.map((ind, i) => ({
  id: String(i + 1).padStart(2, "0"),
  kicker: ind.name,
  title: [`${ind.name},`, ind.theme],
  body: ind.desc,
  image: ind.image,
  imageAlt: `${ind.name} industry`,
  figure: { value: String(i + 1).padStart(2, "0"), label: `${ind.name} — how we help` },
  href: [0, 1, 2, 4, 5].includes(i) ? "/services/google-ads-management" : "/services",
  cta: [0, 1, 2, 4, 5].includes(i) ? "See Google Ads" : "Explore services",
  accent: accents[i % accents.length],
}));

export function IndustriesPage() {
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="04"
        motif="beams"
        keyword="Context / Fit / Focus"
        eyebrow="Industries"
        title={<>Expertise that adapts <br /><span className="text-[#D7FF3A] italic">to your world.</span></>}
        description="Every industry has its own language, customers, and challenges. We bring the strategy and systems that fit yours."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
      />

      <ScrollDeck
        id="industries-deck"
        index="04"
        section="Industries"
        variant="rise"
        items={industryDeck}
        stepVh={76}
        background="#07090E"
        hudNote="Eight markets, rising through depth"
        intro={{
          eyebrow: "Industries we serve",
          title: (
            <h2 className="display-lg text-[#F4F2EC]">
              Context matters. <span className="italic text-[#F4F2EC]/55">We get it.</span>
            </h2>
          ),
          description:
            "Good marketing understands the market. We tailor our approach to the realities of your industry — the intent, the competition, and the customer journey.",
        }}
      />

      <section className="section-pad bg-[#0A0D14] text-[#F4F2EC]">
        <div className="container-shell text-center max-w-[900px] mx-auto">
          <Reveal>
            <p className="label label-light justify-center mb-6">Your industry, our focus</p>
            <h2 className="display-xl text-[#F4F2EC]">Let&apos;s grow in <span className="text-[#D7FF3A] italic">your market.</span></h2>
            <p className="mt-7 text-[18px] leading-[1.8] text-[#F4F2EC]/65 max-w-[600px] mx-auto">No matter the industry, the goal is the same: the right people, the right message, real results.</p>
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
