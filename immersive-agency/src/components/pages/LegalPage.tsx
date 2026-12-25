import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { company } from "@/config/company";

export function LegalPage({ title }: { title: string }) {
  const isPrivacy = title.toLowerCase().includes("privacy");
  return (
    <main className="bg-[#07090E] text-[#F4F2EC]">
      <section className="pt-32 md:pt-40 pb-16 bg-[#0A0D14] text-[#F4F2EC]">
        <div className="container-shell">
          <p className="label label-light mb-6">Legal</p>
          <h1 className="display-xl text-[#F4F2EC]">{title}<span className="text-[#D7FF3A]">.</span></h1>
          <p className="mt-6 text-[16px] text-[#F4F2EC]/65 max-w-[620px]">
            This page provides general information. Replace with your finalized legal text before publishing.
          </p>
        </div>
      </section>
      <section className="section-pad bg-[#07090E]">
        <div className="container-shell max-w-[860px]">
          <Reveal>
            <div className="prose-custom space-y-8 text-[16px] leading-[1.9] text-[#F4F2EC]/72">
              <div>
                <h2 className="font-display text-[32px] tracking-[-0.02em] text-[#F4F2EC] mb-3">Overview</h2>
                <p>
                  {isPrivacy
                    ? `${company.legalName} ("${company.name}", "we", "us") respects your privacy. This policy explains how we collect, use, and protect information when you visit our website or contact us.`
                    : `These terms govern your use of the ${company.name} website. By accessing this site, you agree to these terms.`}
                </p>
              </div>
              <div>
                <h2 className="font-display text-[32px] tracking-[-0.02em] text-[#F4F2EC] mb-3">{isPrivacy ? "Information we collect" : "Use of this website"}</h2>
                <p>
                  {isPrivacy
                    ? "We may collect information you provide directly, such as your name, email address, company name, phone number, and project details when you submit a form or contact us. We may also collect basic usage data through analytics tools to improve our website."
                    : "You may use this website for lawful purposes only. You agree not to misuse the site, attempt unauthorized access, or interfere with its operation."}
                </p>
              </div>
              <div>
                <h2 className="font-display text-[32px] tracking-[-0.02em] text-[#F4F2EC] mb-3">{isPrivacy ? "How we use information" : "Intellectual property"}</h2>
                <p>
                  {isPrivacy
                    ? "We use your information to respond to inquiries, provide services, communicate about projects, improve our offerings, and maintain website security. We do not sell your personal information."
                    : "All content on this website, including text, visuals, design, and branding, is owned by or licensed to Avidon and is protected by applicable intellectual property laws."}
                </p>
              </div>
              <div>
                <h2 className="font-display text-[32px] tracking-[-0.02em] text-[#F4F2EC] mb-3">{isPrivacy ? "Cookies & analytics" : "Disclaimers"}</h2>
                <p>
                  {isPrivacy
                    ? "Our website may use cookies or similar technologies for functionality and analytics. You can control cookies through your browser settings."
                    : "This website is provided for general information. While we strive for accuracy, we make no guarantees that all content is complete, current, or error-free. Services are subject to specific agreements."}
                </p>
              </div>
              <div>
                <h2 className="font-display text-[32px] tracking-[-0.02em] text-[#F4F2EC] mb-3">{isPrivacy ? "Your choices" : "Limitation of liability"}</h2>
                <p>
                  {isPrivacy
                    ? "You may request access to, correction of, or deletion of personal information you have provided to us by contacting us."
                    : "To the fullest extent permitted by law, Avidon shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website."}
                </p>
              </div>
              <div>
                <h2 className="font-display text-[32px] tracking-[-0.02em] text-[#F4F2EC] mb-3">Contact</h2>
                <p>
                  For questions about this {isPrivacy ? "privacy policy" : "terms"}, contact us at{" "}
                  <a className="underline underline-offset-4 text-[#F4F2EC]" href={`mailto:${company.email}`}>{company.email}</a>.
                </p>
              </div>
              <p className="text-[13px] text-[#F4F2EC]/65 pt-4 border-t border-[rgba(244,242,236,0.1)]">
                Last updated: {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}. This is placeholder legal content and should be reviewed by a qualified professional before publication.
              </p>
            </div>
          </Reveal>
          <div className="mt-12">
            <TransitionLink href="/contact" className="btn-outline">Contact us</TransitionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
