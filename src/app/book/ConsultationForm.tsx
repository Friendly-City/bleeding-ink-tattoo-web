"use client";

/**
 * ConsultationForm — for /book.
 * Server action: submitConsultation()
 */

import { useState, useTransition } from "react";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  INK_BLACK,
  POLICIES,
} from "@/lib/constants";
import { formatUSD } from "@/lib/utils";
import { submitConsultation } from "./actions";

export default function ConsultationForm() {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; error?: string } | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const r = await submitConsultation(formData);
      setResult(r);
      if (r.ok) {
        form.reset();
      }
    });
  }

  if (result?.ok) {
    return (
      <div
        style={{
          background: "rgba(230, 57, 70, 0.1)",
          border: `2px solid ${BLEED_RED_BRIGHT}`,
          padding: "32px 28px",
          borderRadius: 2,
        }}
        role="status"
      >
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 28,
            color: BONE_WHITE,
            margin: 0,
            marginBottom: 12,
            textTransform: "uppercase",
            letterSpacing: "-0.01em",
          }}
        >
          Got it — we&rsquo;ll be in touch
        </h3>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: BONE_WHITE, opacity: 0.88, margin: 0, marginBottom: 16 }}>
          You&rsquo;ll hear back within <strong>{POLICIES.responseSla}</strong>. We&rsquo;ll go over your idea, placement, sizing, and schedule.
        </p>
        <p style={{ fontSize: 14, color: BONE_WHITE, opacity: 0.78, margin: 0 }}>
          When you&rsquo;re ready to lock your slot, the{" "}
          <strong>
            {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit
          </strong>{" "}
          can be paid in person at the shop.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          style={{
            marginTop: 20,
            background: "transparent",
            color: BONE_WHITE,
            border: "2px solid rgba(245, 241, 232, 0.5)",
            padding: "10px 18px",
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            cursor: "pointer",
            borderRadius: 2,
          }}
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {result && !result.ok && result.error && (
        <div
          style={{
            background: "rgba(230, 57, 70, 0.16)",
            border: `2px solid ${BLEED_RED_BRIGHT}`,
            padding: 14,
            color: BONE_WHITE,
            fontSize: 14,
            borderRadius: 2,
          }}
          role="alert"
        >
          {result.error}
        </div>
      )}

      {/* Hidden anti-spam honeypot */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <label htmlFor="book-website">Website</label>
        <input id="book-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row-2">
        <Field label="Your name" name="name" required autoComplete="name" placeholder="Alex Smith" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" placeholder="(814) 555-0100" />
      </div>

      <div className="form-row-2">
        <Field label="Email" name="email" type="email" required autoComplete="email" placeholder="alex@example.com" />
        <Field label="Instagram (optional)" name="instagram" placeholder="@handle" />
      </div>

      <FieldTextarea
        label="Tell us about your idea"
        name="idea"
        required
        placeholder="What do you want? Describe the design, style, coverup details, or reference ideas. Even rough concepts are great."
      />

      <div className="form-row-2">
        <FieldSelect
          label="Approximate size"
          name="size"
          required
          defaultValue=""
          options={[
            { value: "", label: "Select..." },
            { value: "small", label: 'Small (under 4")' },
            { value: "medium", label: 'Medium (4"–7")' },
            { value: "large", label: 'Large (8"–12")' },
            { value: "xl", label: 'Extra Large (12"+ / sleeve / back piece)' },
            { value: "unsure", label: "Not sure yet" },
          ]}
        />
        <FieldSelect
          label="Placement"
          name="placement"
          required
          defaultValue=""
          options={[
            { value: "", label: "Select..." },
            { value: "forearm", label: "Forearm" },
            { value: "upper-arm", label: "Upper arm" },
            { value: "shoulder", label: "Shoulder" },
            { value: "back", label: "Back" },
            { value: "chest", label: "Chest" },
            { value: "ribs", label: "Ribs" },
            { value: "leg", label: "Leg / calf / thigh" },
            { value: "wrist", label: "Wrist / hand" },
            { value: "neck", label: "Neck" },
            { value: "other", label: "Other (describe above)" },
          ]}
        />
      </div>

      <div className="form-row-2">
        <Field
          label="Preferred timeframe"
          name="dates"
          placeholder="e.g. next 2–3 weeks or specific days"
        />
        <FieldSelect
          label="Artist preference"
          name="artist"
          defaultValue="no-preference"
          options={[
            { value: "no-preference", label: "No preference — match me" },
            { value: "isiah-jackson", label: "Isiah Jackson (Owner · Lead Artist)" },
            { value: "courtney-fetzer", label: "Courtney Fetzer (Apprentice Artist)" },
          ]}
        />
      </div>

      <FieldSelect
        label="Is this your first tattoo?"
        name="firstTattoo"
        defaultValue="no"
        options={[
          { value: "no", label: "No, I have others" },
          { value: "yes", label: "Yes — this will be my first" },
          { value: "first-with-shop", label: "First at Bleeding Ink, but I have others" },
        ]}
      />

      <button
        type="submit"
        disabled={pending}
        className="btn-ui"
        style={{
          background: pending ? "rgba(139, 0, 0, 0.55)" : BLEED_RED,
          color: BONE_WHITE,
          border: `2px solid ${BLEED_RED}`,
          padding: "16px 32px",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          cursor: pending ? "wait" : "pointer",
          fontFamily: "var(--font-body)",
          borderRadius: 2,
          marginTop: 8,
        }}
      >
        {pending ? "Sending..." : "Send Consultation Request"}
      </button>

      <p style={{ fontSize: 13, color: BONE_WHITE, opacity: 0.7, margin: 0, textAlign: "center" }}>
        Free consultation. We&rsquo;ll respond within {POLICIES.responseSla}.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: BONE_WHITE }}>
        {label} {required && <span style={{ color: BLEED_RED_BRIGHT }} aria-hidden="true">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="form-input"
        style={{ background: BONE_WHITE, color: INK_BLACK }}
      />
    </label>
  );
}

function FieldTextarea({
  label,
  name,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: BONE_WHITE }}>
        {label} {required && <span style={{ color: BLEED_RED_BRIGHT }} aria-hidden="true">*</span>}
      </span>
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        rows={4}
        className="form-input"
        style={{ background: BONE_WHITE, color: INK_BLACK, resize: "vertical", fontFamily: "inherit" }}
      />
    </label>
  );
}

function FieldSelect({
  label,
  name,
  required,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: BONE_WHITE }}>
        {label} {required && <span style={{ color: BLEED_RED_BRIGHT }} aria-hidden="true">*</span>}
      </span>
      <select
        name={name}
        required={required}
        className="form-input"
        style={{ background: BONE_WHITE, color: INK_BLACK }}
        defaultValue={defaultValue}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
