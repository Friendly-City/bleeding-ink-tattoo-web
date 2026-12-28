"use client";

/**
 * Env-gated Cloudflare Turnstile explicit-render widget for Server Action forms.
 *
 * - Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY is unset.
 * - Loads api.js?render=explicit once, binds action + dark theme, writes the
 *   single-use token to hidden input `cf-turnstile-response`, and resets the
 *   retained widget ID whenever resetNonce increments after a form attempt.
 */

import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";

type TurnstileWidgetId = string;

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: "light" | "dark" | "auto";
      "response-field"?: boolean;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove?: (widgetId: TurnstileWidgetId) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface TurnstileFieldProps {
  action: "contact" | "consultation";
  resetNonce: number;
}

export default function TurnstileField({ action, resetNonce }: TurnstileFieldProps) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const containerRef = useRef<HTMLDivElement>(null);
  const tokenInputRef = useRef<HTMLInputElement>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);
  const prevResetNonceRef = useRef(resetNonce);

  const renderWidget = useCallback(() => {
    if (!siteKey || !containerRef.current || !window.turnstile) return;
    if (widgetIdRef.current !== null) return;

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action,
      theme: "dark",
      "response-field": false,
      callback: (nextToken: string) => {
        if (tokenInputRef.current) tokenInputRef.current.value = nextToken;
      },
      "expired-callback": () => {
        if (tokenInputRef.current) tokenInputRef.current.value = "";
      },
      "error-callback": () => {
        if (tokenInputRef.current) tokenInputRef.current.value = "";
      },
    });
  }, [action, siteKey]);

  useEffect(() => {
    if (!siteKey) return;
    const tokenInput = tokenInputRef.current;
    if (window.turnstile) {
      renderWidget();
    }
    return () => {
      if (widgetIdRef.current !== null) {
        window.turnstile?.remove?.(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      if (tokenInput) tokenInput.value = "";
    };
  }, [renderWidget, siteKey]);

  useEffect(() => {
    if (!siteKey) return;
    if (resetNonce === prevResetNonceRef.current) return;
    prevResetNonceRef.current = resetNonce;
    if (tokenInputRef.current) tokenInputRef.current.value = "";
    if (widgetIdRef.current !== null) {
      window.turnstile?.reset(widgetIdRef.current);
    }
  }, [resetNonce, siteKey]);

  if (!siteKey) return null;

  return (
    <div>
      <Script
        id="cf-turnstile-api"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={renderWidget}
      />
      <div ref={containerRef} />
      <input
        ref={tokenInputRef}
        type="hidden"
        name="cf-turnstile-response"
        defaultValue=""
      />
    </div>
  );
}
