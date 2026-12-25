import { company } from "@/config/company";
import { serviceNavGroups } from "@/config/navigation";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { ArrowUpRight } from "lucide-react";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[rgba(244,242,236,0.08)] bg-[#07090E] text-[#F4F2EC]">
      <div className="pointer-events-none absolute -right-[12%] top-[-18%] h-[46vw] w-[46vw] rounded-full bg-[#6C8CFF]/[0.16] blur-[130px]" />
      <div className="pointer-events-none absolute -left-[10%] bottom-[-20%] h-[38vw] w-[38vw] rounded-full bg-[#D7FF3A]/[0.08] blur-[120px]" />

      <div className="container-shell relative pb-10 pt-[clamp(72px,9vw,140px)]">
        <div className="mb-16 flex flex-col gap-8 border-b border-[rgba(244,242,236,0.1)] pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono mb-5 text-[#D7FF3A]">Start a project — 00 / Contact</p>
            <h2 className="display-lg max-w-[780px] text-[#F4F2EC]">
              Ready to make your next move <span className="italic text-[#F4F2EC]/62">count?</span>
            </h2>
          </div>
          <TransitionLink href="/contact" className="btn-primary btn-accent self-start px-7 py-4 text-[14px] lg:self-auto">
            {company.cta.primary}
            <ArrowUpRight className="btn-arrow h-4 w-4" />
          </TransitionLink>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <TransitionLink href="/" className="inline-flex items-baseline gap-1">
              <span className="font-display text-[34px] font-semibold leading-none tracking-[-0.055em] text-[#F4F2EC]">{company.name.toLowerCase()}</span>
              <span className="font-display text-[14px] font-medium text-[#D7FF3A]">®</span>
            </TransitionLink>
            <p className="mt-6 max-w-[340px] text-[15px] leading-[1.8] text-[#F4F2EC]/58">
              {company.shortDescription}
            </p>
            <div className="mt-8 space-y-2 text-[14px] text-[#F4F2EC]/68">
              <p><a href={`mailto:${company.email}`} className="transition-colors hover:text-[#D7FF3A]">{company.email}</a></p>
              <p><a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-[#D7FF3A]">{company.phone}</a></p>
              <p className="text-[#F4F2EC]/45">{company.address}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/40">Company</p>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <TransitionLink href={l.href} className="text-[14px] text-[#F4F2EC]/64 transition-colors hover:text-[#F4F2EC]">{l.label}</TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/40">Services</p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {serviceNavGroups.flatMap((g) => g.items).filter((item, i, arr) => arr.findIndex((x) => x.href === item.href) === i).slice(0, 12).map((item) => (
                <li key={item.href + item.label}>
                  <TransitionLink href={item.href} className={`text-[13.5px] transition-colors ${item.featured ? "font-semibold text-[#D7FF3A] hover:text-[#E6FF7A]" : "text-[#F4F2EC]/64 hover:text-[#F4F2EC]"}`}>
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
            <TransitionLink href="/services" className="mt-5 inline-flex items-center gap-2 text-[13px] text-[#F4F2EC]/50 transition-colors hover:text-[#D7FF3A]">
              All services <ArrowUpRight className="h-3.5 w-3.5" />
            </TransitionLink>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/40">Newsletter</p>
            <p className="mb-5 text-[14px] leading-[1.7] text-[#F4F2EC]/56">
              Sharp notes on search, conversion, and growth. Occasional, never noisy.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="pointer-events-none relative mt-16 select-none overflow-hidden border-t border-[rgba(244,242,236,0.1)] pt-6" aria-hidden="true">
          <p className="bg-gradient-to-b from-[#F4F2EC]/[0.17] to-[#F4F2EC]/[0.02] bg-clip-text font-display text-[clamp(5rem,20vw,20rem)] font-bold leading-[0.7] tracking-[-0.075em] text-transparent">
            {company.name.toLowerCase()}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-[rgba(244,242,236,0.1)] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[12px] text-[#F4F2EC]/42">© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <TransitionLink href="/privacy-policy" className="text-[12px] text-[#F4F2EC]/48 transition-colors hover:text-[#F4F2EC]">Privacy Policy</TransitionLink>
            <TransitionLink href="/terms-and-conditions" className="text-[12px] text-[#F4F2EC]/48 transition-colors hover:text-[#F4F2EC]">Terms</TransitionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
