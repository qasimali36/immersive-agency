"use client";

import { useId, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

export function NewsletterForm() {
  const uid = useId().replace(/:/g, "");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload?.ok) {
        throw new Error(payload?.error || "Could not subscribe right now. Please try again.");
      }
      setStatus("success");
      setMessage(payload.message || "You're in. Watch your inbox for the next signal.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not subscribe right now. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl border border-[#D7FF3A]/25 bg-[#D7FF3A]/[0.06] p-4">
        <p className="flex items-start gap-2.5 text-[13.5px] leading-[1.65] text-[#F4F2EC]">
          <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#D7FF3A] text-[#07090E]">
            <Check className="h-3 w-3" />
          </span>
          {message}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setEmail("");
            setMessage("");
          }}
          className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D7FF3A] transition-colors hover:text-[#F4F2EC]"
        >
          Add another email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-2">
      <div className="flex items-end gap-2 border-b border-[rgba(244,242,236,0.2)] pb-3 transition-colors focus-within:border-[#D7FF3A]">
        <label className="sr-only" htmlFor={`${uid}-email`}>
          Email address
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage("");
            }
          }}
          placeholder="Email address"
          aria-invalid={status === "error"}
          aria-describedby={message ? `${uid}-status` : undefined}
          className="w-full min-w-0 bg-transparent text-[14px] text-[#F4F2EC] outline-none placeholder:text-[#F4F2EC]/36"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex flex-shrink-0 items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#D7FF3A] transition-colors hover:text-[#F4F2EC] disabled:cursor-wait disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Joining
            </>
          ) : (
            <>
              Join <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
      {status === "error" && message ? (
        <p id={`${uid}-status`} role="alert" className="text-[12px] leading-[1.6] text-[#FFB4AA]">
          {message}
        </p>
      ) : (
        <p className="text-[11px] text-[#F4F2EC]/40">No spam. Unsubscribe anytime.</p>
      )}
    </form>
  );
}
