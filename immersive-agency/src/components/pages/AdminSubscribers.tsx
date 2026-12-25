"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Copy, Loader2, Mail, RefreshCw, Search, X } from "lucide-react";

type Subscriber = {
  id: string;
  email: string;
  source: string;
  createdAt: string;
};

export function AdminSubscribers() {
  const [items, setItems] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/subscribers", { cache: "no-store" });
      if (res.status === 401) {
        setError("Your session has expired. Sign out and sign in again.");
        return;
      }
      const data = await res.json();
      setItems(Array.isArray(data.subscribers) ? data.subscribers : []);
    } catch {
      setError("Could not load newsletter subscribers. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((s) => [s.email, s.source].join(" ").toLowerCase().includes(q));
  }, [items, query]);

  const copyAll = async () => {
    if (filtered.length === 0) return;
    try {
      await navigator.clipboard.writeText(filtered.map((s) => s.email).join("\n"));
      setCopied(true);
    } catch {
      setError("Your browser blocked clipboard access. You can still select and copy emails from the list.");
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[13px] leading-[1.7] text-[#F4F2EC]/60">
            {items.length} {items.length === 1 ? "subscriber" : "subscribers"} collected from the site footer. Use this list to send your newsletter from
            your email provider.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={copyAll}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.15)] px-4 py-2.5 text-[12px] font-medium transition-colors hover:bg-[#F4F2EC]/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#D7FF3A]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy emails"}
          </button>
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,242,236,0.15)] px-4 py-2.5 text-[12px] font-medium transition-colors hover:bg-[#F4F2EC]/[0.04] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="mb-5 rounded-xl border border-[#EA4335]/40 bg-[#EA4335]/[0.14] p-3.5 text-[13px] text-[#FFB4AA]">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-[24px] border border-[rgba(244,242,236,0.1)] bg-[#0C0F17]">
        <div className="border-b border-[rgba(244,242,236,0.08)] p-5">
          <div className="relative max-w-[460px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F4F2EC]/45" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by email or source..."
              aria-label="Search subscribers"
              className="w-full rounded-xl border border-[rgba(244,242,236,0.08)] bg-[#07090E] py-3 pl-10 pr-9 text-[14px] outline-none focus:border-[rgba(244,242,236,0.25)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear subscriber search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F4F2EC]/45 transition-colors hover:text-[#F4F2EC]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {loading && items.length === 0 ? (
          <div className="flex items-center justify-center gap-2 p-10 text-[14px] text-[#F4F2EC]/60">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading subscribers...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(244,242,236,0.12)] text-[#D7FF3A]">
              <Mail className="h-5 w-5" />
            </span>
            <p className="text-[15px] text-[#F4F2EC]/70">
              {items.length === 0 ? "No newsletter subscribers yet." : "No subscribers match your search."}
            </p>
            {items.length > 0 && (
              <button type="button" onClick={() => setQuery("")} className="mt-3 text-[12px] font-semibold text-[#D7FF3A] underline underline-offset-4">
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[rgba(244,242,236,0.08)]">
            {filtered.map((subscriber) => (
              <div key={subscriber.id} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium text-[#F4F2EC]">{subscriber.email}</p>
                  <p className="mt-1 text-[12px] text-[#F4F2EC]/45">
                    Source: {subscriber.source || "footer"} · Joined{" "}
                    {new Date(subscriber.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <a
                  href={`mailto:${subscriber.email}`}
                  className="inline-flex flex-shrink-0 items-center gap-2 self-start rounded-full border border-[rgba(244,242,236,0.14)] px-3.5 py-2 text-[12px] text-[#F4F2EC]/72 transition-colors hover:border-[#D7FF3A]/50 hover:text-[#D7FF3A] sm:self-auto"
                >
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
