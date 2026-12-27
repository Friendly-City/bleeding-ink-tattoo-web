"use client";

/**
 * ConsultationForm — /book interactive consultation form.
 *
 * Features:
 * - Pre-fills artist, coverup toggle, and portfolio reference from URL params
 *   (?artist=...&style=...&service=...&ref=...)
 * - Saves in-progress text/select draft to localStorage with one-click restore & clear
 * - Conditional "Is this a coverup?" prompt for existing tattoo photos
 * - Up to 3 reference/coverup photos compressed client-side to compact JPEG before submit
 */

import { useRef, useState, useSyncExternalStore, useTransition } from "react";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  GOLD,
  INK_BLACK,
  POLICIES,
} from "@/lib/constants";
import { formatUSD } from "@/lib/utils";
import TurnstileField from "@/components/TurnstileField";
import { submitConsultation } from "./actions";

const DRAFT_KEY = "bleeding-ink:consult-draft:v1";
const VALID_ARTISTS = new Set(["no-preference", "isiah-jackson", "courtney-fetzer"]);
const MAX_PHOTOS = 3;

interface DraftFields {
  name: string;
  phone: string;
  email: string;
  instagram: string;
  idea: string;
  size: string;
  placement: string;
  dates: string;
  artist: string;
  firstTattoo: string;
  isCoverup: boolean;
}

interface CompressedPhoto {
  id: string;
  file: File;
  previewUrl: string;
  sizeKB: number;
}

const draftListeners = new Set<() => void>();

function subscribeDraft(listener: () => void): () => void {
  draftListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === DRAFT_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    draftListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getDraftSnapshot(): string | null {
  try {
    return window.localStorage.getItem(DRAFT_KEY);
  } catch {
    return null;
  }
}

function saveDraftStorage(draft: DraftFields | null): void {
  try {
    if (draft === null) {
      window.localStorage.removeItem(DRAFT_KEY);
    } else {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    }
    draftListeners.forEach((fn) => fn());
  } catch {
    // Ignore storage quota or private-browsing blocks
  }
}

async function compressImageFile(file: File): Promise<File> {
  if (typeof window === "undefined" || !file.type.startsWith("image/")) return file;

  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const maxDim = 1400;
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const stem = file.name.replace(/\.[^.]+$/, "");
          resolve(new File([blob], `${stem}.jpg`, { type: "image/jpeg" }));
        },
        "image/jpeg",
        0.82
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

function subscribeQuery(listener: () => void): () => void {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}

function getQuerySnapshot(): string {
  return window.location.search;
}

export default function ConsultationForm() {
  const queryString = useSyncExternalStore(subscribeQuery, getQuerySnapshot, () => "");
  const searchParams = new URLSearchParams(queryString);
  const paramArtist = searchParams.get("artist") ?? "";
  const paramStyle = searchParams.get("style") ?? "";
  const paramService = searchParams.get("service") ?? "";
  const paramRef = searchParams.get("ref") ?? "";

  const paramCoverup =
    paramService.toLowerCase() === "coverups" || paramStyle.toLowerCase() === "coverup";
  const paramValidArtist = VALID_ARTISTS.has(paramArtist) ? paramArtist : "";
  const initialRefLabel = [paramRef, paramStyle].filter(Boolean).join(" · ");
  const paramSeedIdea = paramRef
    ? `Interested in a ${paramStyle ? `${paramStyle} ` : ""}piece inspired by "${paramRef}". `
    : paramService === "coverups"
      ? "Looking for a coverup consultation for an existing tattoo. "
      : "";

  const defaultFields = (): DraftFields => ({
    name: "",
    phone: "",
    email: "",
    instagram: "",
    idea: "",
    size: "",
    placement: "",
    dates: "",
    artist: "no-preference",
    firstTattoo: "no",
    isCoverup: false,
  });

  const [fields, setFields] = useState<DraftFields>(defaultFields);
  const [touched, setTouched] = useState<{ artist?: boolean; idea?: boolean; isCoverup?: boolean }>({});
  const effectiveArtist = touched.artist ? fields.artist : paramValidArtist || fields.artist;
  const effectiveIdea = touched.idea ? fields.idea : fields.idea || paramSeedIdea;
  const effectiveCoverup = touched.isCoverup ? fields.isCoverup : paramCoverup || fields.isCoverup;
  const [photos, setPhotos] = useState<CompressedPhoto[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [dismissedDraftBanner, setDismissedDraftBanner] = useState(false);
  const [pending, startTransition] = useTransition();
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; error?: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const savedDraftJson = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    () => null
  );

  const hasSavedDraft =
    !dismissedDraftBanner &&
    Boolean(savedDraftJson) &&
    fields.name === "" &&
    fields.email === "" &&
    fields.phone === "";

  function updateField<K extends keyof DraftFields>(key: K, value: DraftFields[K]) {
    if (key === "artist" || key === "idea" || key === "isCoverup") {
      setTouched((prev) => ({ ...prev, [key]: true }));
    }
    setFields((prev) => {
      const next = { ...prev, [key]: value };
      saveDraftStorage(next);
      return next;
    });
  }

  function restoreDraft() {
    if (!savedDraftJson) return;
    try {
      const parsed = JSON.parse(savedDraftJson) as Partial<DraftFields>;
      setTouched({ artist: true, idea: true, isCoverup: true });
      setFields((prev) => ({
        ...prev,
        ...parsed,
        artist: parsed.artist && VALID_ARTISTS.has(parsed.artist) ? parsed.artist : prev.artist,
        isCoverup: typeof parsed.isCoverup === "boolean" ? parsed.isCoverup : prev.isCoverup,
      }));
      setDismissedDraftBanner(true);
    } catch {
      saveDraftStorage(null);
    }
  }

  function clearDraft() {
    saveDraftStorage(null);
    setTouched({ artist: true, idea: true, isCoverup: true });
    setFields(defaultFields());
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
    setPhotoError(null);
    setDismissedDraftBanner(true);
  }

  async function onFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    setPhotoError(null);
    const incoming = Array.from(e.target.files ?? []);
    if (incoming.length === 0) return;

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (incoming.length > remainingSlots) {
      setPhotoError(`You can attach up to ${MAX_PHOTOS} photos total.`);
    }

    const toAdd = incoming.slice(0, remainingSlots);
    const processed: CompressedPhoto[] = [];

    for (const raw of toAdd) {
      if (!raw.type.startsWith("image/")) {
        setPhotoError("Only JPG, PNG, or WebP images are supported.");
        continue;
      }
      const compressed = await compressImageFile(raw);
      if (compressed.size > 2 * 1024 * 1024) {
        setPhotoError(`"${raw.name}" is still larger than 2 MB after compression. Try a smaller image.`);
        continue;
      }
      processed.push({
        id: `${compressed.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        file: compressed,
        previewUrl: URL.createObjectURL(compressed),
        sizeKB: Math.max(1, Math.round(compressed.size / 1024)),
      });
    }

    if (processed.length > 0) {
      setPhotos((prev) => [...prev, ...processed]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function removePhoto(id: string) {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("isCoverup", effectiveCoverup ? "yes" : "no");
    formData.set("artist", effectiveArtist);
    formData.set("idea", effectiveIdea);
    if (initialRefLabel) {
      formData.set("referencePiece", initialRefLabel);
    }
    formData.delete("references");
    for (const p of photos) {
      formData.append("references", p.file);
    }

    startTransition(async () => {
      try {
        const r = await submitConsultation(formData);
        setResult(r);
        if (r.ok) {
          saveDraftStorage(null);
          photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
          setPhotos([]);
          setFields(defaultFields());
        }
      } finally {
        setTurnstileReset((n) => n + 1);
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
          can be paid in person or via our booking link once active.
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
      {hasSavedDraft && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "12px 16px",
            background: "rgba(201, 168, 76, 0.12)",
            border: `1px solid ${GOLD}`,
            fontSize: 13,
            color: BONE_WHITE,
          }}
        >
          <span>You have an unfinished consultation draft saved on this device.</span>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              onClick={restoreDraft}
              style={{
                background: GOLD,
                color: INK_BLACK,
                border: "none",
                padding: "6px 12px",
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Restore draft
            </button>
            <button
              type="button"
              onClick={clearDraft}
              style={{
                background: "transparent",
                color: BONE_WHITE,
                border: "1px solid rgba(245, 241, 232, 0.4)",
                padding: "6px 10px",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Discard
            </button>
          </div>
        </div>
      )}

      {initialRefLabel && (
        <div
          style={{
            padding: "10px 14px",
            background: "rgba(245, 241, 232, 0.06)",
            borderLeft: `3px solid ${BLEED_RED_BRIGHT}`,
            fontSize: 13,
            color: BONE_WHITE,
          }}
        >
          Reference selected: <strong>{initialRefLabel}</strong>
        </div>
      )}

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
        <Field
          label="Your name"
          name="name"
          required
          autoComplete="name"
          placeholder="Alex Smith"
          value={fields.name}
          onChange={(v) => updateField("name", v)}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="(814) 555-0100"
          value={fields.phone}
          onChange={(v) => updateField("phone", v)}
        />
      </div>

      <div className="form-row-2">
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="alex@example.com"
          value={fields.email}
          onChange={(v) => updateField("email", v)}
        />
        <Field
          label="Instagram (optional)"
          name="instagram"
          placeholder="@handle"
          value={fields.instagram}
          onChange={(v) => updateField("instagram", v)}
        />
      </div>

      {/* Coverup toggle */}
      <label
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
          padding: "14px 16px",
          background: effectiveCoverup ? "rgba(230, 57, 70, 0.12)" : "rgba(245, 241, 232, 0.04)",
          border: `1px solid ${effectiveCoverup ? BLEED_RED_BRIGHT : "rgba(245, 241, 232, 0.16)"}`,
          cursor: "pointer",
        }}
      >
        <input
          type="checkbox"
          name="isCoverup"
          value="yes"
          checked={effectiveCoverup}
          onChange={(e) => updateField("isCoverup", e.target.checked)}
          style={{ width: 18, height: 18, marginTop: 2, accentColor: BLEED_RED_BRIGHT }}
        />
        <span style={{ fontSize: 14, lineHeight: 1.5, color: BONE_WHITE }}>
          <strong>This is a coverup or rework of an existing tattoo</strong>
          <span style={{ display: "block", fontSize: 13, opacity: 0.78 }}>
            Attach a clear, well-lit photo of the current tattoo below so your artist can assess coverage options.
          </span>
        </span>
      </label>

      <FieldTextarea
        label="Tell us about your idea"
        name="idea"
        required
        placeholder="What do you want? Describe the design, style, coverup details, or reference ideas. Even rough concepts are great."
        value={effectiveIdea}
        onChange={(v) => updateField("idea", v)}
      />

      {/* Reference / existing tattoo photo uploader */}
      <div
        style={{
          padding: 16,
          background: "rgba(245, 241, 232, 0.04)",
          border: `1px dashed ${effectiveCoverup ? BLEED_RED_BRIGHT : "rgba(245, 241, 232, 0.28)"}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: BONE_WHITE }}>
            {effectiveCoverup ? "Existing tattoo & inspiration photos" : "Reference photos (optional)"}
          </span>
          <span style={{ fontSize: 12, opacity: 0.7, color: BONE_WHITE }}>
            {photos.length}/{MAX_PHOTOS} attached · JPG/PNG/WebP
          </span>
        </div>
        <p style={{ fontSize: 13, opacity: 0.75, margin: "0 0 12px", lineHeight: 1.5, color: BONE_WHITE }}>
          {effectiveCoverup
            ? "Upload a well-lit, in-focus photo of your old tattoo (plus 1–2 style references)."
            : "Attach up to 3 reference images or placement photos — compressed automatically before sending."}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          disabled={photos.length >= MAX_PHOTOS}
          onChange={onFilesSelected}
          aria-label="Attach reference photos"
          style={{ fontSize: 13, color: BONE_WHITE, maxWidth: "100%" }}
        />

        {photoError && (
          <p role="alert" style={{ fontSize: 13, color: BLEED_RED_BRIGHT, margin: "10px 0 0", fontWeight: 600 }}>
            {photoError}
          </p>
        )}

        {photos.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 14 }}>
            {photos.map((p) => (
              <div
                key={p.id}
                style={{
                  position: "relative",
                  width: 92,
                  border: "1px solid rgba(245, 241, 232, 0.25)",
                  background: INK_BLACK,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.previewUrl}
                  alt={p.file.name}
                  width={92}
                  height={92}
                  style={{ display: "block", width: 92, height: 92, objectFit: "cover" }}
                />
                <button
                  type="button"
                  onClick={() => removePhoto(p.id)}
                  aria-label={`Remove ${p.file.name}`}
                  style={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    width: 22,
                    height: 22,
                    background: "rgba(10, 10, 10, 0.88)",
                    color: BONE_WHITE,
                    border: "1px solid rgba(245, 241, 232, 0.5)",
                    cursor: "pointer",
                    fontSize: 12,
                    lineHeight: 1,
                    padding: 0,
                  }}
                >
                  ✕
                </button>
                <div style={{ fontSize: 10, padding: "3px 4px", textAlign: "center", opacity: 0.75 }}>
                  {p.sizeKB} KB
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="form-row-2">
        <FieldSelect
          label="Approximate size"
          name="size"
          required
          value={fields.size}
          onChange={(v) => updateField("size", v)}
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
          value={fields.placement}
          onChange={(v) => updateField("placement", v)}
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
          value={fields.dates}
          onChange={(v) => updateField("dates", v)}
        />
        <FieldSelect
          label="Artist preference"
          name="artist"
          value={effectiveArtist}
          onChange={(v) => updateField("artist", v)}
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
        value={fields.firstTattoo}
        onChange={(v) => updateField("firstTattoo", v)}
        options={[
          { value: "no", label: "No, I have others" },
          { value: "yes", label: "Yes — this will be my first" },
          { value: "first-with-shop", label: "First at Bleeding Ink, but I have others" },
        ]}
      />

      <TurnstileField action="consultation" resetNonce={turnstileReset} />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginTop: 8 }}>
        <button
          type="submit"
          disabled={pending}
          className="btn-ui"
          style={{
            flex: 1,
            minWidth: 220,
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
          }}
        >
          {pending ? "Sending..." : "Send Consultation Request"}
        </button>

        {(fields.name || effectiveIdea || photos.length > 0) && (
          <button
            type="button"
            onClick={clearDraft}
            style={{
              background: "transparent",
              color: BONE_WHITE,
              border: "1px solid rgba(245, 241, 232, 0.35)",
              padding: "16px 18px",
              fontSize: 13,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              cursor: "pointer",
              borderRadius: 2,
            }}
          >
            Clear draft
          </button>
        )}
      </div>

      <p style={{ fontSize: 13, color: BONE_WHITE, opacity: 0.7, margin: 0, textAlign: "center" }}>
        Free consultation. Draft saves locally on your device. We&rsquo;ll respond within {POLICIES.responseSla}.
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
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  onChange: (val: string) => void;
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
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
  value,
  onChange,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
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
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  value: string;
  onChange: (val: string) => void;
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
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
