"use client";

/**
 * ConsultationForm - Progressive 3-step Obsidian Atelier booking wizard for /book.
 *
 * Step 1: Your Piece (coverup toggle, visual size cards, placement pills, idea, 3-photo uploader)
 * Step 2: Artist & Timing (visual artist cards, first tattoo toggle, timeframe)
 * Step 3: Contact & Send (contact fields, live recap, $65 deposit clarity, Turnstile)
 *
 * Preserves:
 * - Exact submitConsultation FormData keys across all step transitions
 * - URL query prefill (?artist=...&style=...&service=...&ref=...) via useSyncExternalStore
 * - localStorage draft save/restore (bleeding-ink:consult-draft:v1) via useSyncExternalStore
 * - Client-side JPEG compression for up to 3 reference/coverup images
 */

import { useRef, useState, useSyncExternalStore, useTransition } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  ImageSquare,
  PaperPlaneTilt,
  Sparkle,
  Trash,
  UploadSimple,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import TurnstileField from "@/components/TurnstileField";
import { ARTISTS } from "@/data/artists";
import {
  ARTIST_OPTIONS,
  FIRST_TATTOO_OPTIONS,
  PLACEMENT_OPTIONS,
  SIZE_OPTIONS,
  createEmptyDraft,
  parseBookSearchParams,
  validateStep1,
  validateStep3,
  type BookingDraft,
} from "@/lib/booking-wizard";
import { DEPOSIT_MIN, DEPOSIT_POLICY, POLICIES, SHOP, STUDIO_IMAGE } from "@/lib/constants";
import { cleanPunctuation, formatUSD } from "@/lib/utils";
import { submitConsultation } from "./actions";

const DRAFT_KEY = "bleeding-ink:consult-draft:v1";
const VALID_ARTISTS = new Set(["no-preference", "isiah-jackson", "courtney-fetzer"]);
const MAX_PHOTOS = 3;

type WizardStep = 1 | 2 | 3;

const WIZARD_STEPS: readonly { step: WizardStep; title: string; subtitle: string }[] = [
  { step: 1, title: "Your Piece", subtitle: "Size, spot & photos" },
  { step: 2, title: "Artist & Timing", subtitle: "Artist & timeframe" },
  { step: 3, title: "Contact & Send", subtitle: "Review & send" },
];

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

function saveDraftStorage(draft: BookingDraft | null): void {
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
  const parsed = parseBookSearchParams(queryString);

  const [step, setStep] = useState<WizardStep>(1);
  const [fields, setFields] = useState<BookingDraft>(createEmptyDraft);
  const [touched, setTouched] = useState<{
    artist?: boolean;
    idea?: boolean;
    isCoverup?: boolean;
  }>({});

  const effectiveArtist = touched.artist ? fields.artist : parsed.artist || fields.artist;
  const effectiveIdea = touched.idea ? fields.idea : fields.idea || parsed.seedIdea;
  const effectiveCoverup = touched.isCoverup
    ? fields.isCoverup
    : parsed.isCoverup || fields.isCoverup;

  const [photos, setPhotos] = useState<CompressedPhoto[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dismissedDraftBanner, setDismissedDraftBanner] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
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

  function updateField<K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) {
    if (key === "artist" || key === "idea" || key === "isCoverup") {
      setTouched((prev) => ({ ...prev, [key]: true }));
    }
    setDismissedDraftBanner(true);
    setStepError(null);
    setFields((prev) => {
      const next = { ...prev, [key]: value };
      saveDraftStorage(next);
      return next;
    });
  }

  function restoreDraft() {
    if (!savedDraftJson) return;
    try {
      const parsedDraft = JSON.parse(savedDraftJson) as Partial<BookingDraft>;
      setTouched({ artist: true, idea: true, isCoverup: true });
      setFields((prev) => ({
        ...prev,
        ...parsedDraft,
        artist:
          parsedDraft.artist && VALID_ARTISTS.has(parsedDraft.artist)
            ? parsedDraft.artist
            : prev.artist,
        isCoverup:
          typeof parsedDraft.isCoverup === "boolean"
            ? parsedDraft.isCoverup
            : prev.isCoverup,
      }));
      setDismissedDraftBanner(true);
      setStepError(null);
    } catch {
      saveDraftStorage(null);
    }
  }

  function clearDraft() {
    saveDraftStorage(null);
    setTouched({ artist: true, idea: true, isCoverup: true });
    setFields(createEmptyDraft());
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
    setPhotoError(null);
    setStepError(null);
    setResult(null);
    setStep(1);
    setDismissedDraftBanner(true);
  }

  async function processIncomingFiles(incoming: File[]) {
    setPhotoError(null);
    if (incoming.length === 0) return;

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setPhotoError(`You can attach up to ${MAX_PHOTOS} photos total.`);
      return;
    }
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
        setPhotoError(
          `"${raw.name}" is still larger than 2 MB after compression. Try a smaller image.`
        );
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

  async function onFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    await processIncomingFiles(Array.from(e.target.files ?? []));
  }

  async function onDropFiles(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    await processIncomingFiles(Array.from(e.dataTransfer.files ?? []));
  }

  function removePhoto(id: string) {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  }

  function goToStep(target: WizardStep) {
    setResult(null);
    if (target <= step) {
      setStepError(null);
      setStep(target);
      return;
    }
    if (step === 1) {
      const err1 = validateStep1({
        size: fields.size,
        placement: fields.placement,
        idea: effectiveIdea,
      });
      if (err1) {
        setStepError(err1);
        return;
      }
    }
    setStepError(null);
    setStep(target);
  }

  function handleNextFromStep1() {
    const err = validateStep1({
      size: fields.size,
      placement: fields.placement,
      idea: effectiveIdea,
    });
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    setStep(2);
  }

  function handleNextFromStep2() {
    setStepError(null);
    setStep(3);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1) {
      handleNextFromStep1();
      return;
    }
    if (step === 2) {
      handleNextFromStep2();
      return;
    }
    setResult(null);

    const err1 = validateStep1({
      size: fields.size,
      placement: fields.placement,
      idea: effectiveIdea,
    });
    if (err1) {
      setStep(1);
      setStepError(err1);
      return;
    }

    const err3 = validateStep3({
      name: fields.name,
      phone: fields.phone,
      email: fields.email,
    });
    if (err3) {
      setStepError(err3);
      return;
    }

    setStepError(null);

    // Construct FormData cleanly from React state + compressed files + DOM Turnstile/honeypot
    const formData = new FormData(e.currentTarget);
    formData.set("name", fields.name.trim());
    formData.set("email", fields.email.trim());
    formData.set("phone", fields.phone.trim());
    formData.set("instagram", fields.instagram.trim());
    formData.set("idea", effectiveIdea.trim());
    formData.set("size", fields.size);
    formData.set("placement", fields.placement);
    formData.set("dates", fields.dates.trim());
    formData.set("artist", effectiveArtist);
    formData.set("firstTattoo", fields.firstTattoo);
    formData.set("isCoverup", effectiveCoverup ? "yes" : "");

    if (parsed.refLabel) {
      formData.set("referencePiece", parsed.refLabel);
    } else {
      formData.delete("referencePiece");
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
          setFields(createEmptyDraft());
          setStep(1);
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

  const sizeLabel = SIZE_OPTIONS.find((s) => s.value === fields.size)?.label ?? "Not set";
  const placementLabel =
    PLACEMENT_OPTIONS.find((p) => p.value === fields.placement)?.label ?? "Not set";
  const artistLabel =
    ARTIST_OPTIONS.find((a) => a.value === effectiveArtist)?.label ?? "No preference";
  const isiahPhoto = ARTISTS.find((a) => a.slug === "isiah-jackson")?.photo ?? STUDIO_IMAGE;
  const ideaChars = effectiveIdea.trim().length;
  const step1Complete =
    validateStep1({ size: fields.size, placement: fields.placement, idea: effectiveIdea }) ===
    null;

  if (result?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-status-open/40 bg-surface-raised p-7 sm:p-9"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-status-open/15 text-status-open">
            <CheckCircle size={24} weight="regular" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="m-0 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Got it, we will be in touch
            </h3>
            <p className="mt-3 mb-0 text-base leading-relaxed text-ink-secondary">
              You will hear back within{" "}
              <strong className="font-semibold text-ink-primary">
                {cleanPunctuation(POLICIES.responseSla)}
              </strong>
              . We will review your idea, placement, sizing, and schedule.
            </p>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
              When you are ready to lock your slot, the{" "}
              <strong className="font-mono font-semibold text-ink-primary">
                {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY}
              </strong>{" "}
              deposit applies toward your tattoo and can be paid in person or via our booking link.
            </p>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="btn-secondary mt-6 border-white/40 hover:border-white/60"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {/* Hidden anti-spam honeypot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="book-website">Website</label>
        <input id="book-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Saved draft prompt */}
      {hasSavedDraft && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/30 bg-surface-raised px-4 py-3 text-sm text-ink-primary">
          <span>You have an unfinished consultation draft saved on this device.</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={restoreDraft}
              className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer"
            >
              Restore draft
            </button>
            <button
              type="button"
              onClick={clearDraft}
              className="rounded-full border border-white/40 px-3 py-1.5 text-xs font-semibold text-ink-primary transition-colors hover:border-white/60 cursor-pointer"
            >
              Discard
            </button>
          </div>
        </div>
      )}

      {/* Portfolio reference notice */}
      {parsed.refLabel && (
        <div className="flex items-center gap-3 rounded-xl border border-accent-text/40 bg-accent/10 px-4 py-3 text-sm text-ink-primary">
          <ImageSquare size={18} weight="regular" aria-hidden="true" className="shrink-0 text-accent-text" />
          <span>
            Reference selected: <strong className="font-semibold">{parsed.refLabel}</strong>
          </span>
        </div>
      )}

      {/* Clickable 3-step progress bar */}
      <nav aria-label="Consultation progress" className="grid grid-cols-3 gap-2 sm:gap-3">
        {WIZARD_STEPS.map((item) => {
          const isCurrent = step === item.step;
          const isDone =
            (item.step === 1 && step > 1 && step1Complete) ||
            (item.step === 2 && step > 2);

          return (
            <button
              key={item.step}
              type="button"
              onClick={() => goToStep(item.step)}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer sm:px-4 sm:py-3 ${
                isCurrent
                  ? "border-accent-text bg-accent/15 text-ink-primary"
                  : isDone
                    ? "border-status-open/45 bg-surface-raised/80 text-ink-primary hover:border-white/60"
                    : "border-white/40 bg-surface-raised/40 text-ink-secondary hover:border-white/60 hover:text-ink-primary"
              }`}
            >
              <span className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider">
                {isDone ? (
                  <Check size={12} weight="bold" aria-hidden="true" className="text-status-open" />
                ) : (
                  <span className={isCurrent ? "text-accent-text" : "text-ink-muted"}>
                    0{item.step}
                  </span>
                )}
                <span className="hidden sm:inline">{item.subtitle}</span>
              </span>
              <span className="mt-0.5 text-xs font-semibold text-ink-primary sm:text-sm">
                {item.title}
              </span>
            </button>
          );
        })}
      </nav>

      {/* STEP 1: Your Piece */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Coverup toggle card */}
          <label
            htmlFor="book-coverup-toggle"
            className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
              effectiveCoverup
                ? "border-accent-text bg-accent/15"
                : "border-white/40 bg-surface-raised/50 hover:border-white/60"
            }`}
          >
            <input
              id="book-coverup-toggle"
              type="checkbox"
              checked={effectiveCoverup}
              onChange={(e) => updateField("isCoverup", e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-accent cursor-pointer"
            />
            <span className="text-sm leading-relaxed text-ink-primary">
              <strong className="block font-semibold">
                Covering or reworking an existing tattoo?
              </strong>
              <span className="mt-0.5 block text-xs text-ink-secondary">
                {effectiveCoverup
                  ? "Coverup mode active: attach a clear, well-lit photo of the current tattoo below so your artist can assess coverage and sizing."
                  : "Check this if we are working over or refreshing an older piece."}
              </span>
            </span>
          </label>

          {/* Visual selectable Size cards */}
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
              Approximate size <span className="text-accent-text">*</span>
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SIZE_OPTIONS.map((opt) => {
                const selected = fields.size === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("size", opt.value)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-accent-text bg-accent/15 text-ink-primary"
                        : "border-white/40 bg-surface-raised/50 text-ink-primary hover:border-white/60"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{opt.label}</span>
                      <span
                        className={`font-mono text-xs ${
                          selected ? "text-accent-text" : "text-ink-muted"
                        }`}
                      >
                        {opt.guide}
                      </span>
                    </div>
                    <span className="mt-1 text-xs text-ink-secondary">{opt.detail}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Tap-to-select Placement pills */}
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
              Body placement <span className="text-accent-text">*</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {PLACEMENT_OPTIONS.map((opt) => {
                const selected = fields.placement === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("placement", opt.value)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      selected
                        ? "border-accent bg-accent text-white"
                        : "border-white/40 bg-surface-raised/50 text-ink-primary hover:border-white/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Tattoo idea textarea */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="book-idea"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
              >
                Tell us about your idea <span className="text-accent-text">*</span>
              </label>
              <span
                className={`font-mono text-xs ${
                  ideaChars >= 20 ? "text-status-open" : "text-ink-muted"
                }`}
              >
                {ideaChars} / 20 min chars
              </span>
            </div>
            <textarea
              id="book-idea"
              name="idea"
              rows={4}
              required
              value={effectiveIdea}
              onChange={(e) => updateField("idea", e.target.value)}
              placeholder="Describe the subject, style (black & grey, color, fine line), coverup notes, or rough concept."
              className="form-input resize-y min-h-[120px]"
            />
          </div>

          {/* Drag/tap 3-photo reference uploader */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (photos.length < MAX_PHOTOS) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDropFiles}
            className={`rounded-xl border border-dashed p-4 transition-colors sm:p-5 ${
              isDragging
                ? "border-accent-text bg-accent/15"
                : effectiveCoverup
                  ? "border-accent-text/70 bg-surface-raised/70"
                  : "border-white/40 bg-surface-raised/50 hover:border-white/60"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
                {effectiveCoverup
                  ? "Existing tattoo & style photos"
                  : "Reference photos (optional)"}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {photos.length}/{MAX_PHOTOS} attached
              </span>
            </div>
            <p className="mt-1.5 mb-3 text-xs leading-relaxed text-ink-secondary">
              {effectiveCoverup
                ? "Upload a clear, in-focus photo of your current tattoo plus 1 to 2 style references. Compressed automatically before sending."
                : "Drop or tap to add up to 3 reference images or placement photos (JPG, PNG, WebP). Compressed automatically."}
            </p>

            <input
              ref={fileInputRef}
              id="book-photos"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={photos.length >= MAX_PHOTOS}
              onChange={onFilesSelected}
              aria-label="Attach reference photos"
              className="sr-only"
            />

            <button
              type="button"
              disabled={photos.length >= MAX_PHOTOS}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-canvas px-4 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-white/60 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <UploadSimple size={16} weight="regular" aria-hidden="true" />
              <span>
                {photos.length >= MAX_PHOTOS ? "Maximum 3 photos attached" : "Choose photos"}
              </span>
            </button>

            {photoError && (
              <p role="alert" className="mt-3 mb-0 text-xs font-semibold text-accent-text">
                {photoError}
              </p>
            )}

            {photos.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {photos.map((p) => (
                  <div
                    key={p.id}
                    className="relative w-24 overflow-hidden rounded-xl border border-white/25 bg-canvas"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.previewUrl}
                      alt={p.file.name}
                      width={96}
                      height={96}
                      className="block h-24 w-24 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(p.id)}
                      aria-label={`Remove ${p.file.name}`}
                      className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/40 bg-canvas/90 text-ink-primary transition-colors hover:border-white/80 cursor-pointer"
                    >
                      <X size={12} weight="bold" aria-hidden="true" />
                    </button>
                    <div className="px-2 py-1 text-center font-mono text-[11px] text-ink-secondary">
                      {p.sizeKB} KB
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2: Artist & Timing */}
      {step === 2 && (
        <div className="space-y-6">
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
              Artist preference
            </legend>
            <div className="grid grid-cols-1 gap-3">
              {ARTIST_OPTIONS.map((opt) => {
                const selected = effectiveArtist === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("artist", opt.value)}
                    className={`flex items-center gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-accent-text bg-accent/15"
                        : "border-white/40 bg-surface-raised/50 hover:border-white/60"
                    }`}
                  >
                    {opt.value === "isiah-jackson" ? (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-canvas">
                        <OptimizedPhoto
                          src={isiahPhoto}
                          alt="Isiah Jackson"
                          width={112}
                          height={112}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    ) : opt.value === "courtney-fetzer" ? (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-canvas font-display text-lg font-bold text-ink-primary">
                        CF
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-canvas text-accent-text">
                        <Sparkle size={22} weight="regular" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base font-semibold text-ink-primary">
                          {opt.label}
                        </span>
                        <span className="font-mono text-xs text-accent-text">{opt.role}</span>
                      </div>
                      <p className="mt-1 mb-0 text-xs leading-relaxed text-ink-secondary">
                        {opt.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* First tattoo segmented pills */}
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
              Is this your first tattoo?
            </legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {FIRST_TATTOO_OPTIONS.map((opt) => {
                const selected = fields.firstTattoo === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("firstTattoo", opt.value)}
                    className={`rounded-full border px-4 py-2.5 text-center text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      selected
                        ? "border-accent bg-accent text-white"
                        : "border-white/40 bg-surface-raised/50 text-ink-primary hover:border-white/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Optional preferred timeframe */}
          <div>
            <label
              htmlFor="book-dates"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
            >
              Preferred timeframe (optional)
            </label>
            <input
              id="book-dates"
              name="dates"
              type="text"
              value={fields.dates}
              onChange={(e) => updateField("dates", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleNextFromStep2();
                }
              }}
              placeholder="e.g. Next 2 to 3 weeks, Fridays, or afternoons"
              className="form-input"
            />
          </div>
        </div>
      )}

      {/* STEP 3: Contact & Send */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="form-row-2">
            <div>
              <label
                htmlFor="book-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
              >
                Your name <span className="text-accent-text">*</span>
              </label>
              <input
                id="book-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Alex Smith"
                value={fields.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="form-input"
              />
            </div>

            <div>
              <label
                htmlFor="book-phone"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
              >
                Phone <span className="text-accent-text">*</span>
              </label>
              <input
                id="book-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(814) 555-0100"
                value={fields.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label
                htmlFor="book-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
              >
                Email <span className="text-accent-text">*</span>
              </label>
              <input
                id="book-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="alex@example.com"
                value={fields.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="form-input"
              />
            </div>

            <div>
              <label
                htmlFor="book-instagram"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
              >
                Instagram (optional)
              </label>
              <input
                id="book-instagram"
                name="instagram"
                type="text"
                placeholder="@handle"
                value={fields.instagram}
                onChange={(e) => updateField("instagram", e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          {/* Live selection recap + $65 deposit clarity */}
          <div className="rounded-xl border border-white/20 bg-canvas p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary">
                Request Summary
              </span>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="font-semibold text-accent-text hover:underline cursor-pointer"
                >
                  Edit piece
                </button>
                <button
                  type="button"
                  onClick={() => goToStep(2)}
                  className="font-semibold text-accent-text hover:underline cursor-pointer"
                >
                  Edit artist
                </button>
              </div>
            </div>

            <dl className="mt-3 mb-0 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-ink-muted">Size</dt>
                <dd className="m-0 font-semibold text-ink-primary">{sizeLabel}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Placement</dt>
                <dd className="m-0 font-semibold text-ink-primary">{placementLabel}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Artist</dt>
                <dd className="m-0 font-semibold text-ink-primary">{artistLabel}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Coverup</dt>
                <dd className="m-0 font-semibold text-ink-primary">
                  {effectiveCoverup ? "Yes" : "No"}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Photos</dt>
                <dd className="m-0 font-mono font-semibold text-ink-primary">
                  {photos.length}/{MAX_PHOTOS}
                </dd>
              </div>
              {fields.dates.trim() && (
                <div>
                  <dt className="text-ink-muted">Timeframe</dt>
                  <dd className="m-0 truncate font-semibold text-ink-primary">
                    {fields.dates.trim()}
                  </dd>
                </div>
              )}
            </dl>

            <p className="mt-3.5 mb-0 border-t border-white/10 pt-3 text-xs leading-relaxed text-ink-secondary">
              Consultations are free. Once you approve the design and lock your date, a{" "}
              <strong className="font-mono text-ink-primary">
                {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY}
              </strong>{" "}
              deposit applies toward the final cost of your tattoo.
            </p>
          </div>

          <TurnstileField action="consultation" resetNonce={turnstileReset} />
        </div>
      )}

      {/* Scoped inline validation / submission alert */}
      <div aria-live="polite" className="min-h-0">
        {(stepError || (result && !result.ok && result.error)) && (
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
            <span>{stepError ?? result?.error}</span>
          </div>
        )}
      </div>

      {/* Step navigation & submit actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <div className="flex items-center gap-2.5">
          {step > 1 && (
            <button
              type="button"
              onClick={() => goToStep((step - 1) as WizardStep)}
              className="btn-secondary border-white/40 hover:border-white/60"
            >
              <ArrowLeft size={16} weight="regular" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}

          {(fields.name || fields.size || fields.placement || effectiveIdea || photos.length > 0) && (
            <button
              type="button"
              onClick={clearDraft}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-4 py-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-white/60 hover:text-ink-primary cursor-pointer"
            >
              <Trash size={14} weight="regular" aria-hidden="true" />
              <span>Clear draft</span>
            </button>
          )}
        </div>

        {step === 1 && (
          <button
            type="button"
            onClick={handleNextFromStep1}
            className="btn-primary ml-auto"
          >
            <span>Next: Artist &amp; Timing</span>
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </button>
        )}

        {step === 2 && (
          <button
            type="button"
            onClick={handleNextFromStep2}
            className="btn-primary ml-auto"
          >
            <span>Next: Contact &amp; Send</span>
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </button>
        )}

        {step === 3 && (
          <button
            type="submit"
            disabled={pending}
            className="btn-primary ml-auto min-w-[220px] disabled:cursor-wait disabled:opacity-65"
          >
            <PaperPlaneTilt size={16} weight="regular" aria-hidden="true" />
            <span>{pending ? "Sending..." : "Send Consultation Request"}</span>
          </button>
        )}
      </div>

      <p className="m-0 text-center text-xs text-ink-muted">
        Free consultation. Draft saves locally on your device. We respond within{" "}
        {cleanPunctuation(POLICIES.responseSla)}.
      </p>
    </form>
  );
}
