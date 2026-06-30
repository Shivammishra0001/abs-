"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";

/**
 * Floating-label input. The label sits inside the field and floats up on
 * focus or when filled (via the `peer` + placeholder-shown technique).
 */
function FloatingInput({
  id,
  label,
  type = "text",
  required,
  autoComplete,
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  textarea?: boolean;
}) {
  const shared =
    "peer w-full rounded-xl border border-line bg-white px-4 pb-2.5 pt-6 text-sm text-navy placeholder-transparent shadow-sm transition-all duration-200 focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/10";
  const labelCls =
    "pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-orange peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={id}
          required={required}
          rows={5}
          placeholder={label}
          className={cn(shared, "resize-none")}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={label}
          className={shared}
        />
      )}
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="text-orange"> *</span>}
      </label>
    </div>
  );
}

/**
 * Accessible, fully-working enquiry form with floating labels and an orange
 * focus highlight. Submits to a local handler (no backend for this static
 * build) with clear success feedback — swap the timeout for a real endpoint.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    e.currentTarget.reset();
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-orange/30 bg-orange-50/60 p-12 text-center shadow-card">
        <CheckCircle2 className="h-14 w-14 text-orange" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold text-navy">
          Thank you — message received
        </h3>
        <p className="mt-3 max-w-sm text-muted">
          Our logistics team will get back to you within one business day with a
          tailored response.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-orange hover:text-orange-dark"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FloatingInput id="name" label="Full name" required autoComplete="name" />
        <FloatingInput id="company" label="Company" autoComplete="organization" />
        <FloatingInput id="email" label="Work email" type="email" required autoComplete="email" />
        <FloatingInput id="phone" label="Phone" type="tel" autoComplete="tel" />
      </div>

      <div className="mt-5">
        <label htmlFor="service" className="mb-2 block text-sm font-medium text-navy/80">
          Service of interest
        </label>
        <select
          id="service"
          name="service"
          defaultValue=""
          className="w-full appearance-none rounded-xl border border-line bg-white px-4 py-3.5 text-sm text-navy shadow-sm transition-all duration-200 focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/10"
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Multiple / Not sure">Multiple / Not sure</option>
        </select>
      </div>

      <div className="mt-5">
        <FloatingInput id="message" label="How can we help?" required textarea />
      </div>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          By submitting you agree to our{" "}
          <a href="/privacy" className="font-medium text-orange underline-offset-2 hover:underline">
            privacy policy
          </a>
          .
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
