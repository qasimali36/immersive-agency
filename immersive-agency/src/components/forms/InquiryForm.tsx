"use client";

import { useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/config/services";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  website: z.string().optional(),
  country: z.string().optional(),
  industry: z.string().optional(),
  services: z.array(z.string()).min(1, "Select at least one service."),
  budget: z.string().optional(),
  message: z.string().min(10, "Please tell us a bit more (at least 10 characters)."),
  preferredContact: z.string().optional(),
  type: z.enum(["project", "consultation", "contact", "booking"]).default("project"),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  timezone: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const serviceOptions = services.map((s) => ({ value: s.slug, label: s.name, flagship: !!s.flagship }));

export function InquiryForm({
  sourcePage,
  sourceService,
  compact = false,
  defaultType = "project",
  title = "Start a project",
}: {
  sourcePage?: string;
  sourceService?: string;
  compact?: boolean;
  defaultType?: "project" | "consultation" | "contact" | "booking";
  title?: string;
}) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const uid = useId().replace(/:/g, "");
  const fid = (name: string) => `${uid}-${name}`;

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "",
      email: "",
      company: "",
      website: "",
      country: "",
      industry: "",
      services: sourceService ? [sourceService] : [],
      budget: "",
      message: "",
      preferredContact: "Email",
      type: defaultType,
      preferredDate: "",
      preferredTime: "",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    },
    mode: "onTouched",
  });

  const values = watch();
  const selectedServices = values.services || [];

  const steps = useMemo(() => {
    const base = [
      { id: "needs", label: "Your needs", fields: ["services", "message"] as const },
      { id: "details", label: "Your details", fields: ["name", "email"] as const },
      { id: "finish", label: "Finalize", fields: [] as const },
    ];
    return base;
  }, []);

  const toggleService = (slug: string) => {
    const next = selectedServices.includes(slug)
      ? selectedServices.filter((s) => s !== slug)
      : [...selectedServices, slug];
    setValue("services", next, { shouldValidate: true });
  };

  const next = async () => {
    const fields = steps[step].fields as unknown as (keyof FormValues)[];
    const ok = fields.length ? await trigger(fields) : true;
    if (ok) setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: FormValues) => {
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          sourcePage: sourcePage || window.location.pathname,
          sourceService: sourceService || data.services[0] || "",
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload?.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch (e: any) {
      setStatus("error");
      setErrorMsg(e?.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="signal-card rounded-[28px] p-8 md:p-12 text-[#F4F2EC]">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D7FF3A] text-[#07090E] mb-6">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display text-[36px] md:text-[48px] tracking-[-0.03em] leading-[0.95] mb-4">We&apos;ve got your message.</h3>
        <p className="text-[17px] leading-[1.8] text-[#F4F2EC]/68 max-w-[520px]">
          Thank you for reaching out. A member of our team will review your inquiry and get back to you soon. If it&apos;s urgent, email us directly at <a href="mailto:hello@avidon.co" className="underline underline-offset-4 decoration-[#D7FF3A]">hello@avidon.co</a>.
        </p>
        <div className="mt-8 p-5 bg-[#F4F2EC]/[0.04] rounded-2xl border border-[rgba(244,242,236,0.06)]">
          <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65 mb-2">What happens next</p>
          <ol className="space-y-2 text-[15px] text-[#F4F2EC]/72">
            <li>1. We review your goals and requirements.</li>
            <li>2. We follow up with the right questions or a proposed next step.</li>
            <li>3. If it&apos;s a fit, we map out a plan together.</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit as any)} className="signal-card text-[#F4F2EC] rounded-[28px] p-6 md:p-10" noValidate>
      <div className="flex items-start justify-between gap-6 mb-8">
        <div>
          <p className="label mb-4">{title}</p>
          <h3 className="font-display text-[32px] md:text-[42px] tracking-[-0.03em] leading-[1]">Tell us about your goals.</h3>
        </div>
        <div className="hidden sm:block text-right">
          <p className="text-[12px] font-mono text-[#F4F2EC]/65">Step {step + 1} / {steps.length}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-2 mb-10">
        {steps.map((s, i) => (
          <div key={s.id} className="flex-1">
            <div className={`h-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-[#D7FF3A]" : "bg-[#F4F2EC]/12"}`} />
            <p className={`mt-2 text-[11px] tracking-[0.04em] ${i === step ? "text-[#F4F2EC]" : "text-[#F4F2EC]/65"}`}>{s.label}</p>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-8">
          <div>
            <span className="field-label">What do you need help with? *</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
              {serviceOptions.map((opt) => {
                const active = selectedServices.includes(opt.value);
                return (
                  <button
                    type="button"
                    key={opt.value}
                    onClick={() => toggleService(opt.value)}
                    className={`text-left px-4 py-3.5 rounded-xl border text-[14px] leading-[1.35] transition-all duration-200 ${
                      active
                        ? "bg-[#D7FF3A] text-[#07090E] border-[#D7FF3A]"
                        : "bg-transparent text-[#F4F2EC]/75 border-[rgba(244,242,236,0.14)] hover:border-[rgba(215,255,58,0.45)]"
                    }`}
                    aria-pressed={active}
                  >
                    <span className="flex items-center gap-2">
                      {opt.flagship && <span className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${active ? "bg-[#07090E]" : "bg-[#D7FF3A]"}`} />}
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.services && <p className="field-error">{errors.services.message}</p>}
          </div>

          <div>
            <label className="field-label" htmlFor={fid("message")}>Tell us about your project or goals *</label>
            <textarea id={fid("message")} className="field-input field-area" placeholder="What are you trying to achieve? What challenges are you facing?" {...register("message")} />
            {errors.message && <p className="field-error">{errors.message.message}</p>}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
          <div className="sm:col-span-1">
            <label className="field-label" htmlFor={fid("name")}>Full name *</label>
            <input id={fid("name")} className="field-input" placeholder="Your name" autoComplete="name" {...register("name")} />
            {errors.name && <p className="field-error">{errors.name.message}</p>}
          </div>
          <div className="sm:col-span-1">
            <label className="field-label" htmlFor={fid("email")}>Work email *</label>
            <input id={fid("email")} type="email" className="field-input" placeholder="you@company.com" autoComplete="email" {...register("email")} />
            {errors.email && <p className="field-error">{errors.email.message}</p>}
          </div>
          <div>
            <label className="field-label" htmlFor={fid("company")}>Company</label>
            <input id={fid("company")} className="field-input" placeholder="Company name" autoComplete="organization" {...register("company")} />
          </div>
          <div>
            <label className="field-label" htmlFor={fid("website")}>Website</label>
            <input id={fid("website")} className="field-input" placeholder="https://" autoComplete="url" {...register("website")} />
          </div>
          <div>
            <label className="field-label" htmlFor={fid("country")}>Country</label>
            <input id={fid("country")} className="field-input" placeholder="Where are you based?" autoComplete="country-name" {...register("country")} />
          </div>
          <div>
            <label className="field-label" htmlFor={fid("industry")}>Industry</label>
            <input id={fid("industry")} className="field-input" placeholder="e.g. E-commerce, Healthcare" {...register("industry")} />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
            <div>
              <label className="field-label" htmlFor={fid("budget")}>Estimated budget</label>
              <select id={fid("budget")} className="field-input field-select" {...register("budget")}>
                <option value="">Select a range</option>
                <option value="under-2k">Under $2,000 / month</option>
                <option value="2k-5k">$2,000 – $5,000 / month</option>
                <option value="5k-10k">$5,000 – $10,000 / month</option>
                <option value="10k-25k">$10,000 – $25,000 / month</option>
                <option value="25k-plus">$25,000+ / month</option>
                <option value="one-time">One-time project</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor={fid("preferredContact")}>Preferred contact method</label>
              <select id={fid("preferredContact")} className="field-input field-select" {...register("preferredContact")}>
                <option value="Email">Email</option>
                <option value="Phone">Phone</option>
                <option value="Video call">Video call</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>
            </div>
          </div>

          {(defaultType === "consultation" || defaultType === "booking") && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-7 p-5 rounded-2xl bg-[#F4F2EC]/[0.04] border border-[rgba(244,242,236,0.06)]">
              <div className="sm:col-span-3 -mb-2">
                <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65">Preferred consultation time</p>
                <p className="mt-2 text-[13px] text-[#F4F2EC]/65">Optional, but helpful if you&apos;d like us to propose a time.</p>
              </div>
              <div>
                <label className="field-label" htmlFor={fid("preferredDate")}>Preferred date</label>
                <input id={fid("preferredDate")} type="date" className="field-input" {...register("preferredDate")} />
              </div>
              <div>
                <label className="field-label" htmlFor={fid("preferredTime")}>Preferred time</label>
                <input id={fid("preferredTime")} type="time" className="field-input" {...register("preferredTime")} />
              </div>
              <div>
                <label className="field-label" htmlFor={fid("timezone")}>Time zone</label>
                <input id={fid("timezone")} className="field-input" placeholder="e.g. UTC, EST, PKT" {...register("timezone")} />
              </div>
            </div>
          )}

          <div className="p-5 rounded-2xl bg-[#F4F2EC]/[0.04] border border-[rgba(244,242,236,0.06)]">
            <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F4F2EC]/65 mb-3">Your inquiry summary</p>
            <div className="space-y-2 text-[14px] text-[#F4F2EC]/72">
              <p><span className="text-[#F4F2EC]/65">Services:</span> {selectedServices.length ? selectedServices.map(s => services.find(x => x.slug === s)?.shortName || s).join(", ") : "—"}</p>
              <p><span className="text-[#F4F2EC]/65">Name:</span> {values.name || "—"}</p>
              <p><span className="text-[#F4F2EC]/65">Email:</span> {values.email || "—"}</p>
            </div>
          </div>

          {status === "error" && (
            <div className="p-4 rounded-xl bg-[#EA4335]/[0.14] border border-[#EA4335]/40 text-[14px] text-[#FFB4AA]">
              {errorMsg}
            </div>
          )}

          <p className="text-[12px] leading-[1.7] text-[#F4F2EC]/65">
            By submitting this form, you agree to be contacted about your inquiry. We respect your privacy and never sell your data.
          </p>
        </div>
      )}

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-[rgba(244,242,236,0.1)] pt-6">
        <button
          type="button"
          onClick={back}
          className={`inline-flex items-center gap-2 text-[14px] font-medium text-[#F4F2EC]/65 hover:text-[#F4F2EC] transition-colors ${step === 0 ? "invisible" : ""}`}
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        {step < steps.length - 1 ? (
          <button type="button" onClick={next} className="btn-primary">
            Continue <ArrowRight className="h-4 w-4 btn-arrow" />
          </button>
        ) : (
          <button type="submit" disabled={status === "submitting"} className="btn-primary btn-accent disabled:opacity-60 disabled:cursor-not-allowed">
            {status === "submitting" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>) : (<>Send inquiry <ArrowRight className="h-4 w-4 btn-arrow" /></>)}
          </button>
        )}
      </div>
    </form>
  );
}
