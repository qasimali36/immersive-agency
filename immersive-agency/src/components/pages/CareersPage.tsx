"use client";

import { ArrowUpRight, MapPin, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";

const openings = [
  { title: "Google Ads Specialist", type: "Full-time / Remote", location: "Global", desc: "Own campaign strategy, execution, and optimization for clients who care about real results." },
  { title: "Full-Stack Web Developer", type: "Full-time / Remote", location: "Global", desc: "Build fast, beautiful, conversion-focused web experiences with modern tools." },
  { title: "Customer Support Representative", type: "Full-time / Remote", location: "Global", desc: "Be the calm, helpful voice our clients' customers rely on." },
  { title: "Sales Development Representative", type: "Full-time / Remote", location: "Global", desc: "Start meaningful conversations and open doors for ambitious businesses." },
];

const perks = ["Remote-friendly culture", "Real ownership", "Growth-focused work", "Smart, kind teammates", "Global clients", "Room to grow"];

export function CareersPage() {
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="06"
        motif="orbit"
        keyword="Craft / Ownership / Growth"
        eyebrow="Careers"
        title={<>Do great work. <br /><span className="text-[#D7FF3A] italic">Grow with us.</span></>}
        description="We're building a team of sharp, curious people who care about craft, performance, and making a real impact for clients."
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop"
        actions={<a href="#openings" className="btn-primary btn-accent">See openings <ArrowUpRight className="btn-arrow h-4 w-4" /></a>}
      />

      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label mb-6">Life at Avidon</p>
              <h2 className="display-lg text-[#F4F2EC]">Build work <span className="italic text-[#F4F2EC]/55">you&apos;re proud of.</span></h2>
              <p className="mt-7 body-lg max-w-[420px]">
                We value clarity, ownership, and people who care about the details. If you like solving real problems and seeing your work make a difference — you&apos;ll fit in.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {perks.map((p) => (
                  <div key={p} className="rounded-[20px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-6">
                    <span className="block h-2 w-2 rounded-full bg-[#D7FF3A] mb-4" />
                    <p className="text-[16px] font-display tracking-[-0.01em] text-[#F4F2EC]">{p}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#0A0D14]" id="openings">
        <div className="container-shell">
          <Reveal>
            <div className="flex items-end justify-between gap-8 mb-14">
              <div>
                <p className="label mb-6">Open roles</p>
                <h2 className="display-lg text-[#F4F2EC]">Come build <span className="italic text-[#F4F2EC]/55">with us.</span></h2>
                <p className="mt-6 text-[14px] leading-[1.7] text-[#F4F2EC]/65">
                  Example openings for demonstration. Live roles will be published here as they open.
                </p>
              </div>
            </div>
          </Reveal>
          <div className="space-y-4">
            {openings.map((job, i) => (
              <Reveal key={job.title} delay={i * 0.04}>
                <div className="rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#07090E] p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 border border-[#D7FF3A]/25 bg-[#D7FF3A]/[0.06] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC]">
                      Sample opening
                    </div>
                    <h3 className="font-display text-[30px] md:text-[36px] tracking-[-0.02em] text-[#F4F2EC] mb-2">{job.title}</h3>
                    <p className="text-[15px] leading-[1.75] text-[#F4F2EC]/62 max-w-[620px] mb-4">{job.desc}</p>
                    <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#F4F2EC]/65">
                      <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{job.type}</span>
                      <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{job.location}</span>
                    </div>
                  </div>
                  <a href={`mailto:hello@avidon.co?subject=${encodeURIComponent(`Application: ${job.title}`)}`} className="btn-outline self-start md:self-center">
                    Apply <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 text-[15px] text-[#F4F2EC]/65">
              Don&apos;t see your role? Send your profile to <a className="underline underline-offset-4 text-[#F4F2EC]" href="mailto:hello@avidon.co">hello@avidon.co</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
