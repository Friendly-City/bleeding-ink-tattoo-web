"use client";

/**
 * ContactForm - Obsidian Atelier client component for /contact.
 * Uses the server action submitContact() defined in ./actions.ts.
 */

import { useState, useTransition } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import TurnstileField from "@/components/TurnstileField";
import { POLICIES, SHOP } from "@/lib/constants";
import { cleanPunctuation } from "@/lib/utils";
import { submitContact } from "./actions";

const SUBJECTS = [
  "General inquiry",
  "Custom tattoo consultation",
  "Coverup consultation",
  "Walk-in question",
  "Other",
];

export default function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [result, setResult] = useState<{
    ok: boolean;
    error?: string;
    preview?: Record<string, string>;
  } | null>(null);

  const responseWindow = cleanPunctuation(POLICIES.responseSla);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      try {
        const res = await submitContact(formData);
        setResult(res);
        if (res.ok) {
          form.reset();
        }
      } catch {
        setResult({
          ok: false,
          error: `Could not send your request right now. Check your connection and try again, or call ${SHOP.phone.display}.`,
        });
      } finally {
        setTurnstileReset((n) => n + 1);
      }
    });
  }

  if (result?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-status-open/40 bg-surface-raised p-7 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-status-open/15 text-status-open">
            <CheckCircle size={24} weight="regular" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="m-0 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Message received
            </h3>
            <p className="mt-2.5 mb-0 text-base leading-relaxed text-ink-secondary">
              We will respond within{" "}
              <strong className="font-semibold text-ink-primary">{responseWindow}</strong>. For
              anything urgent, give us a call during shop hours.
            </p>

            {result.preview && (
              <details className="mt-5 border-t border-white/10 pt-4">
                <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
                  Your submission
                </summary>
                <dl className="mt-3 mb-0 space-y-2 text-xs text-ink-secondary">
                  {Object.entries(result.preview).map(([k, v]) => (
                    <div key={k} className="flex flex-wrap gap-1.5">
                      <dt className="font-semibold capitalize text-ink-primary">{k}:</dt>
                      <dd className="m-0 break-words">{v}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}

            <button
              type="button"
              onClick={() => setResult(null)}
              className="btn-secondary mt-6 border-white/40 hover:border-white/60"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Hidden anti-spam honeypot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
        >
          Your name <span className="text-accent-text">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Alex Smith"
          className="form-input"
        />
      </div>

      <div className="form-row-2">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
          >
            Email <span className="text-accent-text">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="alex@example.com"
            className="form-input"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
          >
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(814) 555-0100"
            className="form-input"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
        >
          What can we help with?
        </label>
        <select
          id="subject"
          name="subject"
          className="form-input"
          defaultValue="General inquiry"
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s} className="bg-surface text-ink-primary">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
        >
          Tell us about your idea <span className="text-accent-text">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          className="form-input resize-y min-h-[140px]"
          placeholder="Style, size, placement, or questions for our artists."
        />
      </div>

      <div aria-live="polite" className="min-h-0">
        {result?.error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-accent-text bg-accent/15 p-3.5 text-sm text-ink-primary"
          >
            <WarningCircle
              size={18}
              weight="regular"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent-text"
            />
            <span>{result.error}</span>
          </div>
        )}
      </div>

      <TurnstileField action="contact" resetNonce={turnstileReset} />

      <button
        type="submit"
        disabled={pending}
        className="btn-primary w-full py-3.5 text-base disabled:cursor-wait disabled:opacity-65 sm:w-auto sm:px-8"
      >
        <PaperPlaneTilt size={17} weight="regular" aria-hidden="true" />
        <span>{pending ? "Sending..." : "Send Message"}</span>
      </button>

      <p className="m-0 text-xs text-ink-muted">
        We respond within {responseWindow}. Your info stays with us and is never shared or sold.
      </p>
    </form>
  );
}
