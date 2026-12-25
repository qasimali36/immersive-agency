"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Loader2, LogOut, RefreshCw, Search, Shield, Star, Users } from "lucide-react";
import { services } from "@/config/services";
import { AdminReviews } from "@/components/pages/AdminReviews";
import { AdminSubscribers } from "@/components/pages/AdminSubscribers";

type Lead = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company?: string;
  services: string[];
  budget?: string;
  message: string;
  sourcePage?: string;
  sourceService?: string;
  type: string;
  status: string;
  notes?: string;
  preferredDate?: string;
  preferredTime?: string;
  timezone?: string;
};

type AdminTab = "leads" | "reviews" | "newsletter";

const statuses = ["new", "contacted", "qualified", "proposal", "negotiation", "won", "lost"] as const;

const serviceLabel = (slug: string) => services.find((s) => s.slug === slug)?.name ?? slug;

const friendlyServices = (slugs?: string[]) => (slugs?.length ? slugs.map(serviceLabel).join(", ") : "—");

const showsConsultationTime = (lead: Lead) =>
  lead.type === "consultation" || lead.type === "booking" || Boolean(lead.preferredDate || lead.preferredTime);

const tabs: { id: AdminTab; label: string; icon: typeof Users }[] = [
  { id: "leads", label: "Leads", icon: Users },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "newsletter", label: "Newsletter", icon: ArrowRight },
];

export function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loginPending, setLoginPending] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadsError, setLeadsError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<Lead | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState("");
  const [saveError, setSaveError] = useState("");
  const [tab, setTab] = useState<AdminTab>("leads");
  const [subscriberCount, setSubscriberCount] = useState<number | null>(null);
  const [reviewCount, setReviewCount] = useState<number | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const loadCounts = useCallback(async () => {
    try {
      const [reviewsRes, subsRes] = await Promise.all([
        fetch("/api/admin/testimonials", { cache: "no-store" }),
        fetch("/api/admin/subscribers", { cache: "no-store" }),
      ]);
      if (reviewsRes.ok) {
        const data = await reviewsRes.json();
        setReviewCount(Array.isArray(data.testimonials) ? data.testimonials.length : 0);
      } else if (reviewsRes.status === 401) {
        setAuthed(false);
      }
      if (subsRes.ok) {
        const data = await subsRes.json();
        setSubscriberCount(Array.isArray(data.subscribers) ? data.subscribers.length : 0);
      }
    } catch {
      /* counts are supplementary; ignore network errors here */
    }
  }, []);

  const load = useCallback(async () => {
    setLeadsLoading(true);
    setLeadsError("");
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      if (res.status === 401) {
        setAuthed(false);
        setLeads([]);
        return;
      }
      if (!res.ok) throw new Error("Failed to load leads");
      const data = await res.json();
      setLeads(data.leads || []);
      setAuthed(true);
      loadCounts();
    } catch {
      setLeadsError("Could not load leads. Please try again.");
      setAuthed(true);
    } finally {
      setLeadsLoading(false);
    }
  }, [loadCounts]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!selected || tab !== "leads") return;
    if (typeof window === "undefined" || window.matchMedia("(min-width: 1024px)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [selected?.id, tab]);

  useEffect(() => {
    if (!saveNotice) return;
    const timer = window.setTimeout(() => setSaveNotice(""), 2800);
    return () => window.clearTimeout(timer);
  }, [saveNotice]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPending) return;
    setError("");
    if (!password.trim()) {
      setError("Enter the admin password.");
      return;
    }
    setLoginPending(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Invalid password.");
        return;
      }
      setPassword("");
      setAuthed(true);
      setTab("leads");
      load();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoginPending(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      /* still clear local state */
    }
    setAuthed(false);
    setLeads([]);
    setSelected(null);
    setReviewCount(null);
    setSubscriberCount(null);
    setTab("leads");
  };

  const saveLead = async (patch: Partial<Lead>) => {
    if (!selected) return;
    setSaving(true);
    setSaveError("");
    setSaveNotice("");
    try {
      const res = await fetch(`/api/admin/leads/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.lead) {
        if (res.status === 401) {
          setAuthed(false);
          return;
        }
        throw new Error(data?.error || "Could not save changes.");
      }
      setLeads((prev) => prev.map((l) => (l.id === data.lead.id ? data.lead : l)));
      setSelected((prev) => (prev && prev.id === data.lead.id ? data.lead : prev));
      setSaveNotice("Saved");
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Could not save changes.");
    } finally {
      setSaving(false);
    }
  };

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const matchQ =
        !query ||
        [l.name, l.email, l.company, l.message, ...(l.services || []), ...(l.services || []).map(serviceLabel)]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchS = statusFilter === "all" || l.status === statusFilter;
      return matchQ && matchS;
    });
  }, [leads, query, statusFilter]);

  const stats = useMemo(() => {
    const now = Date.now();
    const week = now - 7 * 24 * 60 * 60 * 1000;
    return {
      total: leads.length,
      new: leads.filter((l) => l.status === "new").length,
      week: leads.filter((l) => +new Date(l.createdAt) >= week).length,
      won: leads.filter((l) => l.status === "won").length,
    };
  }, [leads]);

  if (authed === null) {
    return (
      <main className="flex min-h-screen items-center bg-[#07090E] pb-16 pt-28">
        <div className="container-shell">
          <p className="flex items-center gap-2 text-[#F4F2EC]/65">
            <Loader2 className="h-4 w-4 animate-spin" /> Checking your session...
          </p>
        </div>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center bg-[#0A0D14] pb-16 pt-28 text-[#F4F2EC]">
        <div className="container-shell">
          <div className="mx-auto max-w-[520px] rounded-[28px] border border-[#F4F2EC]/10 bg-[#0C0F17] p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D7FF3A]/10 text-[#D7FF3A]">
                <Shield className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4F2EC]/65">Avidon</p>
                <h1 className="font-display text-[34px] tracking-[-0.02em]">Admin access</h1>
              </div>
            </div>
            <p className="mb-8 text-[15px] leading-[1.75] text-[#F4F2EC]/62">
              Sign in to manage inquiries, client reviews, and newsletter subscribers. Set{" "}
              <code className="text-[#D7FF3A]">ADMIN_PASSWORD</code> in your environment for production.
            </p>
            <form onSubmit={login} className="space-y-5" noValidate>
              <div>
                <label className="field-label !text-[#F4F2EC]/65" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  className="field-input !border-[#F4F2EC]/20 !text-[#F4F2EC] focus:!border-[#D7FF3A]"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter admin password"
                  aria-invalid={Boolean(error)}
                />
              </div>
              {error && (
                <p className="text-sm text-[#FF9B8E]" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" disabled={loginPending} className="btn-primary btn-accent w-full justify-center disabled:cursor-wait disabled:opacity-70">
                {loginPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Signing in...
                  </>
                ) : (
                  <>
                    Sign in <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#07090E] pb-16 pt-28 text-[#F4F2EC]">
      <div className="container-shell">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label mb-4">Admin</p>
            <h1 className="font-display text-[44px] leading-[0.95] tracking-[-0.03em] md:text-[60px]">
              {tab === "leads" ? "Lead inbox" : tab === "reviews" ? "Client reviews" : "Newsletter"}
            </h1>
            <p className="mt-4 text-[15px] text-[#F4F2EC]/65">
              {tab === "leads"
                ? "Manage inquiries, update statuses, and keep track of opportunities."
                : tab === "reviews"
                  ? "Approve submitted reviews, feature the strongest ones, and publish real client feedback."
                  : "Everyone who signed up through the website footer."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {tab === "leads" && (
              <button
                type="button"
                onClick={load}
                disabled={leadsLoading}
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.15)] px-5 py-3 text-[13px] font-medium hover:bg-[#F4F2EC]/[0.04] disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${leadsLoading ? "animate-spin" : ""}`} /> Refresh
              </button>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.15)] px-5 py-3 text-[13px] font-medium hover:bg-[#F4F2EC]/[0.04]"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>

        <div role="tablist" aria-label="Admin sections" className="mb-8 inline-flex flex-wrap gap-1.5 rounded-full border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-1.5">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            const count = item.id === "leads" ? leads.length : item.id === "reviews" ? reviewCount : subscriberCount;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors ${
                  active ? "bg-[#D7FF3A] text-[#07090E]" : "text-[#F4F2EC]/68 hover:bg-[#F4F2EC]/[0.05] hover:text-[#F4F2EC]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
                {count !== null && (
                  <span className={`font-mono text-[10px] ${active ? "text-[#07090E]/60" : "text-[#F4F2EC]/40"}`}>{count}</span>
                )}
              </button>
            );
          })}
        </div>

        {tab === "leads" && (
          <>
            {leadsError && (
              <div role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EA4335]/40 bg-[#EA4335]/[0.14] px-4 py-3.5 text-[13px] text-[#FFB4AA]">
                {leadsError}
                <button type="button" onClick={load} className="font-semibold text-[#F4F2EC] underline underline-offset-4">
                  Retry
                </button>
              </div>
            )}

            <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: "Total leads", value: stats.total },
                { label: "New", value: stats.new },
                { label: "This week", value: stats.week },
                { label: "Won", value: stats.won },
              ].map((s) => (
                <div key={s.label} className="rounded-[22px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-6">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/65">{s.label}</p>
                  <p className="font-display text-[42px] tracking-[-0.03em] text-[#F4F2EC]">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17]">
                  <div className="flex flex-col gap-3 border-b border-[rgba(244,242,236,0.08)] p-5 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F4F2EC]/65" />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search leads by name, email, service, or message..."
                        aria-label="Search leads"
                        className="w-full rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#07090E] py-3 pl-10 pr-4 text-[14px] outline-none focus:border-[rgba(244,242,236,0.25)]"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      aria-label="Filter leads by status"
                      className="rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#07090E] px-4 py-3 text-[14px] capitalize outline-none"
                    >
                      <option value="all">All statuses</option>
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="max-h-[680px] divide-y divide-[rgba(244,242,236,0.08)] overflow-auto">
                    {leadsLoading && leads.length === 0 ? (
                      <div className="flex items-center justify-center gap-2 p-10 text-[14px] text-[#F4F2EC]/65">
                        <Loader2 className="h-4 w-4 animate-spin" /> Loading leads...
                      </div>
                    ) : filtered.length === 0 ? (
                      <div className="p-10 text-center text-[15px] text-[#F4F2EC]/65">
                        {leads.length === 0 ? "No leads yet. Submissions from the website will appear here." : "No leads match your filters."}
                        {leads.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setQuery("");
                              setStatusFilter("all");
                            }}
                            className="mt-3 block w-full text-[12px] font-semibold text-[#D7FF3A] underline underline-offset-4"
                          >
                            Clear filters
                          </button>
                        )}
                      </div>
                    ) : (
                      filtered.map((lead) => (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => {
                            setSelected(lead);
                            setSaveError("");
                            setSaveNotice("");
                          }}
                          aria-pressed={selected?.id === lead.id}
                          className={`w-full p-5 text-left transition-colors hover:bg-[#07090E] ${selected?.id === lead.id ? "bg-[#07090E]" : ""}`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <div className="mb-1.5 flex flex-wrap items-center gap-3">
                                <p className="text-[16px] font-medium text-[#F4F2EC]">{lead.name}</p>
                                <span
                                  className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                    lead.status === "new"
                                      ? "bg-[#D7FF3A] text-[#07090E]"
                                      : lead.status === "won"
                                        ? "bg-[#34A853]/20 text-[#7CE2A0]"
                                        : lead.status === "lost"
                                          ? "bg-[#EA4335]/15 text-[#FF9B8E]"
                                          : "bg-[#F4F2EC]/5 text-[#F4F2EC]/65"
                                  }`}
                                >
                                  {lead.status}
                                </span>
                              </div>
                              <p className="truncate text-[13px] text-[#F4F2EC]/65">
                                {lead.email}
                                {lead.company ? ` · ${lead.company}` : ""}
                              </p>
                              <p className="mt-2 line-clamp-2 text-[13px] text-[#F4F2EC]/65">{lead.message}</p>
                            </div>
                            <div className="flex-shrink-0 text-right">
                              <p className="text-[11px] text-[#F4F2EC]/65">{new Date(lead.createdAt).toLocaleDateString()}</p>
                              <p className="mt-1 text-[11px] capitalize text-[#F4F2EC]/65">{lead.type}</p>
                            </div>
                          </div>
                          {lead.services?.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {lead.services.slice(0, 3).map((s) => (
                                <span key={s} className="rounded-full border border-[rgba(244,242,236,0.08)] bg-[#F4F2EC]/[0.05] px-2.5 py-1 text-[10px] text-[#F4F2EC]/70">
                                  {serviceLabel(s)}
                                </span>
                              ))}
                            </div>
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div ref={detailRef} className="scroll-mt-8 rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17] p-6 lg:sticky lg:top-28">
                  {!selected ? (
                    <div className="py-16 text-center text-[15px] text-[#F4F2EC]/55">Select a lead to view details.</div>
                  ) : (
                    <div>
                      <div className="mb-6">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/65">Lead details</p>
                        <h2 className="font-display text-[34px] tracking-[-0.02em] text-[#F4F2EC]">{selected.name}</h2>
                        <p className="mt-1 text-[14px] text-[#F4F2EC]/65">{selected.email}</p>
                      </div>

                      <div className="space-y-4 text-[14px]">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/55">Company</p>
                            <p>{selected.company || "—"}</p>
                          </div>
                          <div>
                            <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/55">Budget</p>
                            <p>{selected.budget || "—"}</p>
                          </div>
                        </div>
                        <div>
                          <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/55">Services</p>
                          <p>{friendlyServices(selected.services)}</p>
                        </div>
                        <div>
                          <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/55">Source</p>
                          <p>
                            {selected.sourcePage || "—"} {selected.sourceService ? `(${serviceLabel(selected.sourceService)})` : ""}
                          </p>
                        </div>
                        {showsConsultationTime(selected) && (
                          <div>
                            <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/55">Preferred consultation time</p>
                            <p>{[selected.preferredDate, selected.preferredTime, selected.timezone].filter(Boolean).join(" · ") || "Not specified"}</p>
                          </div>
                        )}
                        <div>
                          <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/55">Message</p>
                          <p className="whitespace-pre-wrap leading-[1.75] text-[#F4F2EC]/72">{selected.message}</p>
                        </div>
                      </div>

                      <div className="mt-6 space-y-4 border-t border-[rgba(244,242,236,0.1)] pt-6">
                        <div>
                          <label className="field-label" htmlFor="lead-status">
                            Status
                          </label>
                          <select
                            id="lead-status"
                            className="field-input field-select capitalize"
                            value={selected.status}
                            disabled={saving}
                            onChange={(e) => saveLead({ status: e.target.value })}
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="field-label" htmlFor="lead-notes">
                            Notes
                          </label>
                          <textarea
                            id="lead-notes"
                            className="field-input field-area !min-h-[120px]"
                            value={selected.notes || ""}
                            onChange={(e) => {
                              setSelected({ ...selected, notes: e.target.value });
                              if (saveError) setSaveError("");
                            }}
                            placeholder="Add internal notes..."
                          />
                        </div>
                        {saveError && (
                          <p role="alert" className="text-[13px] text-[#FFB4AA]">
                            {saveError}
                          </p>
                        )}
                        {saveNotice && (
                          <p role="status" className="flex items-center gap-2 text-[13px] text-[#D7FF3A]">
                            <Check className="h-4 w-4" /> {saveNotice}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => saveLead({ notes: selected.notes || "" })}
                          disabled={saving}
                          className="btn-primary w-full justify-center disabled:cursor-wait disabled:opacity-60"
                        >
                          {saving ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                            </>
                          ) : (
                            "Save notes"
                          )}
                        </button>
                        <p className="text-[11.5px] leading-[1.6] text-[#F4F2EC]/45">
                          Changing status saves immediately. Use the notes button to keep internal context.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "reviews" && <AdminReviews />}
        {tab === "newsletter" && <AdminSubscribers />}
      </div>
    </main>
  );
}
