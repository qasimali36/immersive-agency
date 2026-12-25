"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Loader2, Plus, RefreshCw, Search, Star, Trash2, X } from "lucide-react";
import { services } from "@/config/services";

type AdminReview = {
  id: string;
  createdAt: string;
  name: string;
  role?: string;
  company?: string;
  industry?: string;
  quote: string;
  rating: number;
  serviceSlug?: string;
  featured: boolean;
  published: boolean;
  isSample: boolean;
  sortOrder: number;
};

type Draft = {
  name: string;
  role: string;
  company: string;
  industry: string;
  quote: string;
  rating: number;
  serviceSlug: string;
  featured: boolean;
  published: boolean;
  isSample: boolean;
  sortOrder: number;
};

const emptyDraft = (sortOrder: number): Draft => ({
  name: "",
  role: "",
  company: "",
  industry: "",
  quote: "",
  rating: 5,
  serviceSlug: "google-ads-management",
  featured: false,
  published: true,
  isSample: false,
  sortOrder,
});

const toDraft = (review: AdminReview): Draft => ({
  name: review.name,
  role: review.role || "",
  company: review.company || "",
  industry: review.industry || "",
  quote: review.quote,
  rating: review.rating,
  serviceSlug: review.serviceSlug || "",
  featured: review.featured,
  published: review.published,
  isSample: review.isSample,
  sortOrder: review.sortOrder,
});

const initials = (name: string) =>
  name
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "AV";

const serviceName = (slug?: string) => (slug ? services.find((service) => service.slug === slug)?.name || slug : "General");

export function AdminReviews() {
  const [items, setItems] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "pending" | "featured" | "sample">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/testimonials", { cache: "no-store" });
      if (res.status === 401) {
        setError("Your session has expired. Sign out and sign in again.");
        return;
      }
      const data = await res.json();
      setItems(Array.isArray(data.testimonials) ? data.testimonials : []);
    } catch {
      setError("Could not load reviews. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const stats = useMemo(
    () => ({
      total: items.length,
      published: items.filter((r) => r.published).length,
      pending: items.filter((r) => !r.published).length,
      featured: items.filter((r) => r.featured).length,
      samples: items.filter((r) => r.isSample).length,
    }),
    [items],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((review) => {
        if (filter === "published" && !review.published) return false;
        if (filter === "pending" && review.published) return false;
        if (filter === "featured" && !review.featured) return false;
        if (filter === "sample" && !review.isSample) return false;
        if (!q) return true;
        return [review.name, review.role, review.company, review.industry, review.quote, serviceName(review.serviceSlug)]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [items, query, filter]);

  const filterChips: { id: typeof filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: stats.total },
    { id: "published", label: "Published", count: stats.published },
    { id: "pending", label: "Pending", count: stats.pending },
    { id: "featured", label: "Featured", count: stats.featured },
    { id: "sample", label: "Sample", count: stats.samples },
  ];

  const selectReview = (review: AdminReview) => {
    setSelectedId(review.id);
    setDraft(toDraft(review));
    setError("");
    setConfirmDelete(false);
  };

  const startNew = () => {
    setSelectedId("new");
    setDraft(emptyDraft(items.length + 1));
    setError("");
    setNotice("");
    setConfirmDelete(false);
  };

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
    if (error) setError("");
  };

  const save = async () => {
    if (!draft || saving) return;
    if (draft.name.trim().length < 2) {
      setError("Please enter a reviewer name (at least 2 characters).");
      return;
    }
    if (draft.quote.trim().length < 24) {
      setError("The review needs at least 24 characters.");
      return;
    }
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const isNew = selectedId === "new";
      const res = await fetch(isNew ? "/api/admin/testimonials" : `/api/admin/testimonials/${selectedId}`, {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.testimonial) {
        throw new Error(data?.error || "Could not save this review.");
      }
      const saved = data.testimonial as AdminReview;
      setItems((prev) => (isNew ? [...prev, saved] : prev.map((r) => (r.id === saved.id ? saved : r))));
      setSelectedId(saved.id);
      setDraft(toDraft(saved));
      setNotice(isNew ? "Review created." : "Review saved.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save this review.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!selectedId || selectedId === "new" || deleting) return;
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/testimonials/${selectedId}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Could not delete this review.");
      setItems((prev) => prev.filter((r) => r.id !== selectedId));
      setSelectedId(null);
      setDraft(null);
      setConfirmDelete(false);
      setNotice("Review deleted.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not delete this review.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {filterChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilter(chip.id)}
              aria-pressed={filter === chip.id}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                filter === chip.id
                  ? "border-[#D7FF3A] bg-[#D7FF3A] text-[#07090E]"
                  : "border-[rgba(244,242,236,0.14)] text-[#F4F2EC]/68 hover:border-[#D7FF3A]/40 hover:text-[#F4F2EC]"
              }`}
            >
              {chip.label}
              <span className={`font-mono text-[10px] ${filter === chip.id ? "text-[#07090E]/60" : "text-[#F4F2EC]/40"}`}>{chip.count}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.15)] px-4 py-2.5 text-[12px] font-medium transition-colors hover:bg-[#F4F2EC]/[0.04] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button type="button" onClick={startNew} className="btn-primary btn-accent !px-5 !py-2.5 !text-[12px]">
            <Plus className="h-4 w-4" /> New review
          </button>
        </div>
      </div>

      {notice && (
        <div role="status" className="mb-5 flex items-center gap-2.5 rounded-2xl border border-[#D7FF3A]/25 bg-[#D7FF3A]/[0.07] px-4 py-3 text-[13px] text-[#F4F2EC]">
          <Check className="h-4 w-4 text-[#D7FF3A]" /> {notice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17]">
            <div className="border-b border-[rgba(244,242,236,0.08)] p-5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F4F2EC]/45" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search reviews by name, company, service, or text..."
                  aria-label="Search reviews"
                  className="w-full rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#07090E] py-3 pl-10 pr-9 text-[14px] outline-none focus:border-[rgba(244,242,236,0.25)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear review search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F4F2EC]/45 transition-colors hover:text-[#F4F2EC]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-3 text-[12px] text-[#F4F2EC]/45">
                {filtered.length} of {items.length} reviews shown. Published reviews appear on the homepage and service pages; pending reviews are waiting for approval.
              </p>
            </div>

            <div className="max-h-[720px] divide-y divide-[rgba(244,242,236,0.08)] overflow-auto">
              {loading && items.length === 0 ? (
                <div className="flex items-center justify-center gap-2 p-10 text-[14px] text-[#F4F2EC]/60">
                  <Loader2 className="h-4 w-4 animate-spin" /> Loading reviews...
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-[15px] text-[#F4F2EC]/70">{items.length === 0 ? "No reviews yet." : "No reviews match these filters."}</p>
                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setFilter("all");
                      }}
                      className="mt-3 text-[12px] font-semibold text-[#D7FF3A] underline underline-offset-4"
                    >
                      Clear search and filters
                    </button>
                  )}
                </div>
              ) : (
                filtered.map((review) => {
                  const active = selectedId === review.id;
                  return (
                    <button
                      key={review.id}
                      type="button"
                      onClick={() => selectReview(review)}
                      aria-pressed={active}
                      className={`w-full p-5 text-left transition-colors hover:bg-[#07090E] ${active ? "bg-[#07090E]" : ""}`}
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(244,242,236,0.1)] bg-[#F4F2EC]/[0.04] text-[11px] font-semibold text-[#F4F2EC]/80">
                          {initials(review.name)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[15px] font-semibold text-[#F4F2EC]">{review.name}</p>
                            <span className="inline-flex items-center gap-1 text-[#D7FF3A]">
                              <Star className="h-3 w-3" fill="currentColor" strokeWidth={1.5} />
                              <span className="text-[11px] font-mono text-[#F4F2EC]/65">{review.rating}/5</span>
                            </span>
                            {review.published ? (
                              <span className="rounded-full bg-[#34A853]/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#7CE2A0]">Published</span>
                            ) : (
                              <span className="rounded-full bg-[#F2A900]/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#FFD37A]">Pending</span>
                            )}
                            {review.featured && (
                              <span className="rounded-full bg-[#6C8CFF]/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#B4C3FF]">Featured</span>
                            )}
                            {review.isSample && (
                              <span className="rounded-full border border-[#D7FF3A]/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#D7FF3A]">Sample</span>
                            )}
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.65] text-[#F4F2EC]/62">{review.quote}</p>
                          <p className="mt-2 text-[11px] text-[#F4F2EC]/42">
                            {serviceName(review.serviceSlug)} · {new Date(review.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-6 lg:sticky lg:top-28">
            {!draft ? (
              <div className="py-16 text-center">
                <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(244,242,236,0.12)] text-[#D7FF3A]">
                  <Star className="h-5 w-5" />
                </span>
                <p className="text-[15px] text-[#F4F2EC]/62">Select a review to edit it, or create a new one.</p>
                <button type="button" onClick={startNew} className="btn-outline mt-6 !py-3 !text-[12px]">
                  <Plus className="h-4 w-4" /> Add a review
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/55">{selectedId === "new" ? "New review" : "Edit review"}</p>
                    <h2 className="font-display text-[30px] leading-[1.02] tracking-[-0.03em] text-[#F4F2EC]">
                      {selectedId === "new" ? "Add client feedback" : draft.name || "Untitled review"}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(null);
                      setDraft(null);
                      setError("");
                      setConfirmDelete(false);
                    }}
                    aria-label="Close review editor"
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(244,242,236,0.12)] text-[#F4F2EC]/55 transition-colors hover:text-[#F4F2EC]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="field-label" htmlFor="admin-review-name">Name *</label>
                      <input id="admin-review-name" className="field-input" value={draft.name} onChange={(e) => update("name", e.target.value)} placeholder="Client name" />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="admin-review-rating">Rating</label>
                      <select id="admin-review-rating" className="field-input field-select" value={draft.rating} onChange={(e) => update("rating", Number(e.target.value))}>
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} star{n === 1 ? "" : "s"}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="field-label" htmlFor="admin-review-role">Role</label>
                      <input id="admin-review-role" className="field-input" value={draft.role} onChange={(e) => update("role", e.target.value)} placeholder="Marketing Director" />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="admin-review-company">Company</label>
                      <input id="admin-review-company" className="field-input" value={draft.company} onChange={(e) => update("company", e.target.value)} placeholder="Company or brand" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="field-label" htmlFor="admin-review-service">Service</label>
                      <select id="admin-review-service" className="field-input field-select" value={draft.serviceSlug} onChange={(e) => update("serviceSlug", e.target.value)}>
                        <option value="">General</option>
                        {services.map((service) => (
                          <option key={service.slug} value={service.slug}>{service.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="field-label" htmlFor="admin-review-order">Sort order</label>
                      <input id="admin-review-order" type="number" min={0} max={999} className="field-input" value={draft.sortOrder} onChange={(e) => update("sortOrder", Number(e.target.value) || 0)} />
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="admin-review-industry">Industry</label>
                    <input id="admin-review-industry" className="field-input" value={draft.industry} onChange={(e) => update("industry", e.target.value)} placeholder="e.g. E-commerce" />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="admin-review-quote">Review *</label>
                    <textarea id="admin-review-quote" className="field-input field-area !min-h-[150px]" value={draft.quote} onChange={(e) => update("quote", e.target.value)} placeholder="What did the client say?" />
                    <p className="mt-1 text-right text-[11px] font-mono text-[#F4F2EC]/40">{draft.quote.length}/1200</p>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-[rgba(244,242,236,0.08)] bg-[#07090E] p-4 text-[13px]">
                    {([
                      ["published", "Published on site"],
                      ["featured", "Featured review"],
                      ["isSample", "Sample / illustrative"],
                    ] as const).map(([key, label]) => (
                      <label key={key} className="inline-flex cursor-pointer items-center gap-2 text-[#F4F2EC]/75">
                        <input type="checkbox" checked={draft[key]} onChange={(e) => update(key, e.target.checked)} className="h-4 w-4 accent-[#D7FF3A]" />
                        {label}
                      </label>
                    ))}
                  </div>

                  {error && (
                    <div role="alert" className="rounded-xl border border-[#EA4335]/40 bg-[#EA4335]/[0.14] p-3.5 text-[13px] text-[#FFB4AA]">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 border-t border-[rgba(244,242,236,0.1)] pt-5">
                    <button type="button" onClick={save} disabled={saving || deleting} className="btn-primary btn-accent flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-60">
                      {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : <><Check className="h-4 w-4" /> {selectedId === "new" ? "Create review" : "Save changes"}</>}
                    </button>
                    {selectedId !== "new" && !confirmDelete && (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        disabled={saving || deleting}
                        className="inline-flex items-center gap-2 rounded-full border border-[#EA4335]/30 px-4 py-3 text-[12px] font-medium text-[#FFB4AA] transition-colors hover:bg-[#EA4335]/10 disabled:opacity-60"
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    )}
                  </div>

                  {confirmDelete && selectedId !== "new" && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EA4335]/35 bg-[#EA4335]/[0.1] p-4">
                      <p className="text-[13px] text-[#FFD0C8]">Delete this review permanently?</p>
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => setConfirmDelete(false)} className="text-[12px] font-medium text-[#F4F2EC]/70 hover:text-[#F4F2EC]">Cancel</button>
                        <button
                          type="button"
                          onClick={remove}
                          disabled={deleting}
                          className="inline-flex items-center gap-2 rounded-full bg-[#EA4335] px-4 py-2 text-[12px] font-semibold text-[#190604] disabled:opacity-60"
                        >
                          {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />} Delete permanently
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
