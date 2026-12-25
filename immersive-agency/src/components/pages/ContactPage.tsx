"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, Phone, Clock, Globe } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { company } from "@/config/company";
import { TransitionLink } from "@/components/motion/TransitionLink";

const faqs = [
  { q: "How fast can we get started?", a: "After a quick consultation, we can usually define next steps within a few business days. Timelines depend on scope and access to the right assets." },
  { q: "Do you work with international clients?", a: "Yes. We serve clients across the US, UK, Canada, Australia, Europe, the Middle East, and beyond." },
  { q: "What should I prepare for the consultation?", a: "A clear goal, any relevant links (website, ads account, etc.), and a sense of your timeline and budget range. We'll handle the rest." },
];

export function ContactPage({ sourceService }: { sourceService?: string } = {}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <PageHero
        index="07"
        motif="aurora"
        keyword="Start / Scope / Build"
        eyebrow="Contact"
        title={<>Let&apos;s build <br /><span className="text-[#D7FF3A] italic">something that works.</span></>}
        description="Tell us what you're trying to achieve. We'll bring the strategy, the craft, and the team to make it happen."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2000&auto=format&fit=crop"
        actions={
          <>
            <a href="#inquiry" className="btn-primary btn-accent">Start a project <ArrowUpRight className="btn-arrow h-4 w-4" /></a>
            <a href="#booking" className="btn-outline">Book a consultation</a>
          </>
        }
      />

      <section className="section-pad bg-[#07090E]" id="inquiry">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label mb-6">Get in touch</p>
              <h2 className="display-lg text-[#F4F2EC]">The first step is <span className="italic text-[#F4F2EC]/55">easy.</span></h2>
              <p className="mt-7 body-md max-w-[360px]">
                Share a few details and we&apos;ll come back with a clear, practical recommendation. No pressure. No jargon.
              </p>

              <div className="mt-10 space-y-6">
                <a href={`mailto:${company.email}`} className="flex items-start gap-4 group">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F2EC]/[0.05] border border-[rgba(244,242,236,0.08)] flex-shrink-0"><Mail className="h-4 w-4 text-[#F4F2EC]/70" /></span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65 mb-1">Email</p>
                    <p className="text-[16px] text-[#F4F2EC] group-hover:text-[#F4F2EC]/70 transition-colors">{company.email}</p>
                  </div>
                </a>
                <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="flex items-start gap-4 group">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F2EC]/[0.05] border border-[rgba(244,242,236,0.08)] flex-shrink-0"><Phone className="h-4 w-4 text-[#F4F2EC]/70" /></span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65 mb-1">Phone</p>
                    <p className="text-[16px] text-[#F4F2EC] group-hover:text-[#F4F2EC]/70 transition-colors">{company.phone}</p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F2EC]/[0.05] border border-[rgba(244,242,236,0.08)] flex-shrink-0"><Clock className="h-4 w-4 text-[#F4F2EC]/70" /></span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65 mb-1">Hours</p>
                    <p className="text-[16px] text-[#F4F2EC]">{company.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F2EC]/[0.05] border border-[rgba(244,242,236,0.08)] flex-shrink-0"><Globe className="h-4 w-4 text-[#F4F2EC]/70" /></span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65 mb-1">Location</p>
                    <p className="text-[16px] text-[#F4F2EC]">{company.address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 rounded-[24px] bg-[#0A0D14] text-[#F4F2EC]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7FF3A] mb-3">Prefer Google Ads?</p>
                <p className="font-display text-[26px] tracking-[-0.02em] leading-[1.1] mb-4">Start with our flagship service.</p>
                <p className="text-[14px] leading-[1.75] text-[#F4F2EC]/62 mb-5">We&apos;ll review your goals and map out a Google Ads strategy built for qualified leads.</p>
                <TransitionLink href="/services/google-ads-management" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#D7FF3A]">
                  Explore Google Ads <ArrowUpRight className="h-4 w-4" />
                </TransitionLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <InquiryForm key={sourceService ?? "project"} sourcePage="/contact" sourceService={sourceService} title="Project inquiry" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="section-pad bg-[#0A0D14]" id="booking">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label mb-6">Book a consultation</p>
              <h2 className="display-lg text-[#F4F2EC]">A good conversation <span className="italic text-[#F4F2EC]/55">changes everything.</span></h2>
              <p className="mt-7 body-md max-w-[420px]">
                Book a free consultation and we&apos;ll talk through your goals, challenges, and the smartest next step. No obligation.
              </p>
              <div className="mt-8 space-y-4 text-[15px] text-[#F4F2EC]/72">
                <p className="flex gap-3"><span className="text-[#F4F2EC]">01</span> <span>We learn about your business and goals.</span></p>
                <p className="flex gap-3"><span className="text-[#F4F2EC]">02</span> <span>We identify the biggest opportunities.</span></p>
                <p className="flex gap-3"><span className="text-[#F4F2EC]">03</span> <span>You leave with a clear next step.</span></p>
              </div>
              {process.env.NEXT_PUBLIC_CALENDLY_URL ? (
                <a href={process.env.NEXT_PUBLIC_CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-10 inline-flex">
                  Open booking calendar <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-10 text-[13px] text-[#F4F2EC]/65 border-l-2 border-[#D7FF3A] pl-4">
                  Calendar booking integration can be connected via <code className="text-[12px]">NEXT_PUBLIC_CALENDLY_URL</code>. In the meantime, use the form to request a consultation time.
                </p>
              )}
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <InquiryForm sourcePage="/contact#booking" title="Consultation request" defaultType="consultation" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-[#07090E]">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label mb-6">Before you reach out</p>
              <h2 className="display-lg text-[#F4F2EC]">A few quick <span className="italic text-[#F4F2EC]/55">answers.</span></h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 border-t border-[rgba(244,242,236,0.12)]">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={faq.q} className="border-b border-[rgba(244,242,236,0.12)]">
                  <button className="w-full py-6 flex items-start justify-between gap-3 text-left sm:gap-6" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen}>
                    <span className="min-w-0 flex-1 font-display text-[18px] leading-[1.15] tracking-[-0.02em] text-[#F4F2EC] sm:pr-4 sm:text-[24px] md:text-[28px]">{faq.q}</span>
                    <span className={`mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(244,242,236,0.15)] flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45 bg-[#D7FF3A] text-[#07090E] border-[#D7FF3A]" : "text-[#F4F2EC]"}`}>+</span>
                  </button>
                  {isOpen && <div className="pb-7 pr-12"><p className="text-[16px] leading-[1.85] text-[#F4F2EC]/65 max-w-[640px]">{faq.a}</p></div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

