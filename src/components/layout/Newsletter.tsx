"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

type Status = "idle" | "submitting" | "done";

/** Footer newsletter sign-up with inline success feedback. */
export function Newsletter() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("submitting");
    // Simulated subscribe — wire to your ESP endpoint when ready.
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("done");
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur transition-colors focus-within:border-orange/60">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          placeholder="you@company.com"
          disabled={status === "done"}
          className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status !== "idle"}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-orange px-5 text-sm font-semibold text-white transition-all hover:bg-orange-dark hover:shadow-glow disabled:opacity-80"
        >
          {status === "idle" && (
            <>
              Subscribe
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
          {status === "submitting" && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          {status === "done" && (
            <>
              Subscribed
              <Check className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 pl-4 text-xs text-white/45">
        {status === "done"
          ? "You're on the list — thank you!"
          : "Join 12,000+ logistics professionals."}
      </p>
    </form>
  );
}
