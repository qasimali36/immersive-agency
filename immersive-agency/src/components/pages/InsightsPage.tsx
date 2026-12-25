"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/ui/PageHero";

const posts = [
  {
    title: "What makes a Google Ads campaign actually profitable?",
    excerpt: "Clicks are easy. Profitable growth comes from intent, structure, tracking, and landing pages that do their job.",
    category: "Google Ads",
    date: "Sample post",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "The landing page mistakes that waste ad spend",
    excerpt: "Your ads can be perfect and still fail if the page doesn't match the promise. Here's what to fix first.",
    category: "Conversion",
    date: "Sample post",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "When to automate — and when to keep it human",
    excerpt: "Automation is powerful, but the best systems know where human judgment matters most.",
    category: "AI & Automation",
    date: "Sample post",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop",
  },
];

export function InsightsPage() {
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="05"
        motif="columns"
        keyword="Ideas / Signals / Systems"
        eyebrow="Insights"
        title={<>Ideas for <br /><span className="text-[#D7FF3A] italic">smarter growth.</span></>}
        description="Perspectives on Google Ads, performance marketing, design, technology, and building businesses that scale."
        image="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="section-pad bg-[#07090E]">
        <div className="container-shell">
          <Reveal>
            <div className="flex items-end justify-between gap-8 mb-14">
              <div>
                <p className="label mb-6">From the team</p>
                <h2 className="display-lg text-[#F4F2EC]">Thinking out <span className="italic text-[#F4F2EC]/65">loud.</span></h2>
              </div>
              <p className="text-[14px] text-[#F4F2EC]/65 max-w-[280px] hidden md:block">Sample posts for layout demonstration. Connect a CMS to publish real insights.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <Reveal key={post.title} delay={i * 0.05}>
                <article className="group">
                  <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#1A1F28] mb-6">
                    <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]" loading="lazy" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65">{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-[#F4F2EC]/30" />
                    <span className="text-[11px] text-[#F4F2EC]/65">{post.date}</span>
                  </div>
                  <h3 className="font-display text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.02em] text-[#F4F2EC] mb-3">{post.title}</h3>
                  <p className="text-[15px] leading-[1.75] text-[#F4F2EC]/62">{post.excerpt}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#0A0D14] text-[#F4F2EC]">
        <div className="container-shell text-center max-w-[900px] mx-auto">
          <Reveal>
            <p className="label label-light justify-center mb-6">Want results, not just ideas?</p>
            <h2 className="display-xl text-[#F4F2EC]">Let&apos;s put strategy <br /><span className="text-[#D7FF3A] italic">to work.</span></h2>
            <div className="mt-10">
              <TransitionLink href="/contact" className="btn-primary btn-accent">Start a project <ArrowUpRight className="btn-arrow h-4 w-4" /></TransitionLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
