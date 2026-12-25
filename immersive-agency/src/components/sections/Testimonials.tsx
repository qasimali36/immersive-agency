"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2, PenLine, Quote, Star, X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { sampleTestimonials, type Review } from "@/content/testimonials";
import { services } from "@/config/services";

const serviceLabel = (slug?: string) => {
  if (!slug) return "General";
  const match = services.find((s) => s.slug === slug);
  return match?.shortName || match?.name || slug.replace(/-/g, " ");
};

const serviceName = (slug?: string) => (slug ? services.find((s) => s.slug === slug)?.name || serviceLabel(slug) : "General");

const formatDate = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
};

const initialsOf = (name: string) =>
  name
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "AV";

function StarRating({ value, size = 14, label }: { value: number; size?: number; label?: string }) {
  const clamped = Math.max(0, Math.min(5, value));
  const width = size * 5 + 4 * 3;
  const stars = [0, 1, 2, 3, 4];
  return (
    <span className="inline-flex items-center gap-2" aria-label={label || `${clamped.toFixed(1)} out of 5 stars`}>
      <span className="relative inline-flex flex-shrink-0" style={{ width, height: size }}>
        <span className="flex gap-[3px] text-[#F4F2EC]/16">
          {stars.map((i) => (
            <Star key={i} style={{ width: size, height: size }} strokeWidth={1.5} />
          ))}
        </span>
        <span
          className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${(clamped / 5) * 100}%` }}
        >
          <span className="flex gap-[3px] text-[#D7FF3A]" style={{ width }}>
            {stars.map((i) => (
              <Star key={i} style={{ width: size, height: size }} strokeWidth={1.5} fill="currentColor" />
            ))}
          </span>
        </span>
      </span>
    </span>
  );
}

export function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(sampleTestimonials);
  const [filter, setFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetch("/api/testimonials", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.testimonials)) return;
        setReviews(data.testimonials as Review[]);
      })
      .catch(() => {
        /* keep the labelled sample fallback if the store is unavailable */
      });
    return () => {
      active = false;
    };
  }, []);

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    reviews.forEach((review) => {
      if (!review.serviceSlug) return;
      counts.set(review.serviceSlug, (counts.get(review.serviceSlug) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([slug, count]) => ({ slug, count, label: serviceLabel(slug) }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [reviews]);

  useEffect(() => {
    if (filter !== "all" && !filters.some((f) => f.slug === filter)) setFilter("all");
  }, [filter, filters]);

  const stats = useMemo(() => {
    const count = reviews.length;
    const average = count ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;
    const distribution = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: reviews.filter((r) => Math.round(r.rating) === star).length,
    }));
    const sampleCount = reviews.filter((r) => r.isSample).length;
    return { count, average, distribution, sampleCount };
  }, [reviews]);

  const visible = useMemo(
    () => (filter === "all" ? reviews : reviews.filter((review) => review.serviceSlug === filter)),
    [filter, reviews],
  );

  return (
    <section id="reviews" className="relative overflow-hidden bg-[#080B11] py-[clamp(76px,10vw,164px)] text-[#F4F2EC]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[#6C8CFF]/[0.12] blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[440px] w-[440px] rounded-full bg-[#D7FF3A]/[0.07] blur-[120px]" aria-hidden="true" />

      <div className="container-shell relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="mono text-[#D7FF3A]">06</span>
                <span className="h-px w-10 bg-[#D7FF3A]/50" />
                <span className="label !mb-0">Client voices</span>
              </div>
              <h2 className="display-xl text-[#F4F2EC]">
                Trust is built
                <br />
                <span className="italic text-[#D7FF3A]">in the work.</span>
              </h2>
              <p className="mt-7 max-w-[520px] text-[16px] leading-[1.8] text-[#F4F2EC]/66">
                Real feedback is specific: what changed, how it felt to work together, and what happened next. Read what clients say about the
                process, the craft, and the outcomes.
              </p>
              <p className="mt-4 max-w-[520px] text-[12.5px] leading-[1.7] text-[#F4F2EC]/55">
                Reviews marked <span className="text-[#F4F2EC]/78">Sample review</span> are illustrative placeholders for launch and can be replaced
                with approved client feedback from the admin. Ratings are shown exactly as submitted.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.08}>
              <div className="signal-card rounded-[28px] p-6 md:p-8">
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <p className="mono mb-3 text-[#F7F4EC]/52">Overall rating</p>
                    <div className="flex items-end gap-3">
                      <span className="font-display text-[58px] font-semibold leading-[0.82] tracking-[-0.06em] text-[#F4F2EC]">
                        {stats.average.toFixed(1)}
                      </span>
                      <span className="pb-1 text-[13px] leading-[1.4] text-[#F4F2EC]/55">
                        out of 5
                        <br />
                        {stats.count} {stats.count === 1 ? "review" : "reviews"}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <StarRating value={stats.average} size={18} />
                    <p className="mt-2 text-[11px] leading-[1.5] text-[#F4F2EC]/50">
                      {stats.sampleCount === stats.count ? "Sample reviews only" : stats.sampleCount > 0 ? `${stats.sampleCount} sample · ${stats.count - stats.sampleCount} client` : "All from clients"}
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-2.5 border-t border-[rgba(244,242,236,0.1)] pt-6">
                  {stats.distribution.map((row) => (
                    <div key={row.star} className="flex items-center gap-3">
                      <span className="w-3 text-right text-[11px] font-mono text-[#F4F2EC]/55">{row.star}</span>
                      <Star className="h-3 w-3 flex-shrink-0 text-[#D7FF3A]" fill="currentColor" strokeWidth={1.5} />
                      <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#F4F2EC]/[0.08]">
                        <span
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#6C8CFF] to-[#D7FF3A] transition-[width] duration-700"
                          style={{ width: `${stats.count ? (row.count / stats.count) * 100 : 0}%` }}
                        />
                      </span>
                      <span className="w-5 text-right text-[11px] font-mono text-[#F4F2EC]/45">{row.count}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setDialogOpen(true)}
                  className="btn-primary btn-accent mt-7 w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <PenLine className="h-4 w-4" /> Write a review
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-65">Share your experience</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-[rgba(244,242,236,0.1)] pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter reviews by service">
            <button
              type="button"
              onClick={() => setFilter("all")}
              aria-pressed={filter === "all"}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition-colors ${
                filter === "all"
                  ? "border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]"
                  : "border-[rgba(244,242,236,0.14)] text-[#F4F2EC]/70 hover:border-[#D7FF3A]/45 hover:text-[#F4F2EC]"
              }`}
            >
              All reviews
              <span className={`text-[10px] font-mono ${filter === "all" ? "text-[#07090E]/60" : "text-[#F4F2EC]/40"}`}>{reviews.length}</span>
            </button>
            {filters.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setFilter(item.slug)}
                aria-pressed={filter === item.slug}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition-colors ${
                  filter === item.slug
                    ? "border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]"
                    : "border-[rgba(244,242,236,0.14)] text-[#F4F2EC]/70 hover:border-[#D7FF3A]/45 hover:text-[#F4F2EC]"
                }`}
              >
                {item.label}
                <span className={`text-[10px] font-mono ${filter === item.slug ? "text-[#07090E]/60" : "text-[#F4F2EC]/40"}`}>{item.count}</span>
              </button>
            ))}
          </div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#F4F2EC]/40" aria-live="polite">
            Showing {visible.length} of {reviews.length}
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="mt-8 rounded-[26px] border border-dashed border-[rgba(244,242,236,0.16)] px-6 py-14 text-center">
            <p className="font-display text-[28px] tracking-[-0.03em] text-[#F4F2EC]">No reviews published yet.</p>
            <p className="mx-auto mt-3 max-w-[440px] text-[14px] leading-[1.75] text-[#F4F2EC]/60">
              Be the first to share an experience. Submitted reviews appear here once they are approved.
            </p>
            <button type="button" onClick={() => setDialogOpen(true)} className="btn-primary btn-accent mt-7">
              <PenLine className="h-4 w-4" /> Write the first review
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((review) => (
                <motion.article
                  key={review.id}
                  layout
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: reduce ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[rgba(244,242,236,0.11)] bg-[#0C0F17]/90 p-6 transition-colors duration-300 hover:border-[#D7FF3A]/30 md:p-7"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#6C8CFF]/[0.08] blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" aria-hidden="true" />

                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <StarRating value={review.rating} size={13} label={`${review.rating} out of 5 stars`} />
                      <span className="text-[12px] font-mono text-[#F4F2EC]/55">{review.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#F4F2EC]/40">{formatDate(review.createdAt)}</span>
                  </div>

                  <div className="relative mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,242,236,0.12)] bg-[#F4F2EC]/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F4F2EC]/68">
                      {serviceLabel(review.serviceSlug)}
                    </span>
                    {review.isSample && (
                      <span className="inline-flex items-center rounded-full border border-[#D7FF3A]/25 bg-[#D7FF3A]/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#D7FF3A]">
                        Sample review
                      </span>
                    )}
                    {review.featured && !review.isSample && (
                      <span className="inline-flex items-center rounded-full border border-[#6C8CFF]/30 bg-[#6C8CFF]/[0.1] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#AABDFF]">
                        Featured
                      </span>
                    )}
                  </div>

                  <Quote className="relative mt-6 h-6 w-6 text-[#D7FF3A]/80" aria-hidden="true" />
                  <blockquote className="relative mt-3 flex-1 font-display text-[19px] leading-[1.55] tracking-[-0.02em] text-[#F4F2EC]/90 md:text-[20px]">
                    {review.quote}
                  </blockquote>

                  <footer className="relative mt-7 flex items-center gap-3.5 border-t border-[rgba(244,242,236,0.09)] pt-5">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(244,242,236,0.12)] bg-[radial-gradient(circle_at_30%_25%,rgba(108,140,255,0.3),rgba(215,255,58,0.08))] text-[12px] font-semibold tracking-[0.04em] text-[#F4F2EC]">
                      {initialsOf(review.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#F4F2EC]">{review.name}</p>
                      <p className="truncate text-[12px] leading-[1.5] text-[#F4F2EC]/52">
                        {[review.role, review.company].filter(Boolean).join(", ") || "Verified reviewer"}
                      </p>
                      {review.industry && (
                        <p className="mt-0.5 truncate text-[11px] text-[#F4F2EC]/36">{review.industry}</p>
                      )}
                    </div>
                  </footer>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {dialogOpen && <ReviewDialog onClose={() => setDialogOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}

function ReviewDialog({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [values, setValues] = useState({
    name: "",
    role: "",
    company: "",
    industry: "",
    serviceSlug: "google-ads-management",
    rating: 5,
    quote: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const lenis = (window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }).__lenis;
    lenis?.stop?.();
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 60);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lenis?.start?.();
      previousFocus?.focus?.();
    };
  }, [onClose]);

  const update = <K extends keyof typeof values>(key: K, value: (typeof values)[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    if (values.name.trim().length < 2) {
      setStatus("error");
      setMessage("Please add your name.");
      return;
    }
    if (values.quote.trim().length < 24) {
      setStatus("error");
      setMessage("Please share a little more detail (at least 24 characters).");
      return;
    }
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload?.error || "Could not submit your review. Please try again.");
      setStatus("success");
      setMessage(payload?.message || "Thanks for sharing. Your review is queued for approval.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not submit your review. Please try again.");
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[320] flex items-start justify-center overflow-y-auto bg-[#03050A]/80 px-4 py-8 backdrop-blur-md md:items-center md:py-12"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.25 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-dialog-title"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="signal-card relative my-auto w-full max-w-[720px] rounded-[28px] p-6 text-[#F4F2EC] md:p-9"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close review form"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,242,236,0.14)] text-[#F4F2EC]/65 transition-colors hover:border-[#D7FF3A]/50 hover:text-[#D7FF3A]"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "success" ? (
          <div className="py-6 text-center">
            <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D7FF3A] text-[#07090E]">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <p className="label justify-center mb-4">Review received</p>
            <h3 id="review-dialog-title" className="display-md text-[#F4F2EC]">
              Thank you for sharing.
            </h3>
            <p className="mx-auto mt-5 max-w-[430px] text-[15px] leading-[1.8] text-[#F4F2EC]/66">{message}</p>
            <button type="button" onClick={onClose} className="btn-primary btn-accent mt-8">
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="label mb-4">Share your experience</p>
            <h3 id="review-dialog-title" className="display-md max-w-[460px] text-[#F4F2EC]">
              Write a review.
            </h3>
            <p className="mt-4 max-w-[540px] text-[14px] leading-[1.75] text-[#F4F2EC]/60">
              Tell us what the work was like and what changed. Reviews are read by our team before they appear on the site.
            </p>

            <form onSubmit={submit} noValidate className="mt-7 space-y-6">
              <fieldset>
                <legend className="field-label">Your rating</legend>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Rating from 1 to 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={values.rating === star}
                        aria-label={`${star} star${star === 1 ? "" : "s"}`}
                        onClick={() => update("rating", star)}
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                          star <= values.rating
                            ? "border-[#D7FF3A]/50 bg-[#D7FF3A]/[0.1] text-[#D7FF3A]"
                            : "border-[rgba(244,242,236,0.14)] text-[#F4F2EC]/28 hover:text-[#F4F2EC]/60"
                        }`}
                      >
                        <Star className="h-[18px] w-[18px]" fill={star <= values.rating ? "currentColor" : "none"} strokeWidth={1.5} />
                      </button>
                    ))}
                  </div>
                  <span className="text-[13px] text-[#F4F2EC]/60">
                    {values.rating} / 5 {values.rating === 5 ? "— excellent" : values.rating === 4 ? "— very good" : values.rating === 3 ? "— good" : values.rating === 2 ? "— fair" : "— poor"}
                  </span>
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="review-name">
                    Your name *
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="review-name"
                    className="field-input"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="review-role">
                    Role
                  </label>
                  <input
                    id="review-role"
                    className="field-input"
                    value={values.role}
                    onChange={(e) => update("role", e.target.value)}
                    placeholder="e.g. Marketing Director"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="review-company">
                    Company
                  </label>
                  <input
                    id="review-company"
                    className="field-input"
                    value={values.company}
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Company or brand"
                    autoComplete="organization"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="review-service">
                    Service
                  </label>
                  <select id="review-service" className="field-input field-select" value={values.serviceSlug} onChange={(e) => update("serviceSlug", e.target.value)}>
                    {services.map((service) => (
                      <option key={service.slug} value={service.slug}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="review-quote">
                  Your review *
                </label>
                <textarea
                  id="review-quote"
                  className="field-input field-area"
                  value={values.quote}
                  onChange={(e) => update("quote", e.target.value)}
                  placeholder="What did we help you achieve? What stood out about the process or the results?"
                  maxLength={1200}
                  required
                />
                <div className="mt-1.5 flex items-center justify-between gap-4">
                  <p className="text-[11px] text-[#F4F2EC]/40">Minimum 24 characters. Please don&apos;t include confidential information.</p>
                  <span className="flex-shrink-0 text-[11px] font-mono text-[#F4F2EC]/40">{values.quote.length}/1200</span>
                </div>
              </div>

              {status === "error" && message && (
                <div role="alert" className="rounded-xl border border-[#EA4335]/40 bg-[#EA4335]/[0.14] p-4 text-[14px] text-[#FFB4AA]">
                  {message}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-[rgba(244,242,236,0.1)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-[1.65] text-[#F4F2EC]/42">
                  By submitting, you agree that we may publish your first name, role, company, rating, and review.
                </p>
                <button type="submit" disabled={status === "submitting"} className="btn-primary btn-accent flex-shrink-0 disabled:cursor-not-allowed disabled:opacity-60">
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      Submit review <Star className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
