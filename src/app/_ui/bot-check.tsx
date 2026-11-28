"use client";

// Cloudflare Turnstile in managed mode, shown only when Cloudflare wants an interaction, so most
// visitors never see it. Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY is unset (inlined at build).

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { TURNSTILE_ACTION } from "@/lib/contracts";

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null;

interface Turnstile {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  remove(id: string): void;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

// Remount (change its key) after each use: a token is single-use.
export function BotCheck({ onToken, onFail }: { onToken: (t: string | null) => void; onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const cb = useRef({ onToken, onFail });
  useEffect(() => {
    cb.current = { onToken, onFail };
  });

  useEffect(() => {
    const ts = window.turnstile;
    if (!ready || !ts || !box.current || !TURNSTILE_SITE_KEY) return;
    const id = ts.render(box.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action: TURNSTILE_ACTION,
      appearance: "interaction-only",
      size: "flexible",
      theme: "light",
      "refresh-expired": "auto",
      callback: (t: string) => cb.current.onToken(t),
      "expired-callback": () => cb.current.onToken(null),
      // Turnstile keeps retrying after an error; a later success calls `callback`, which clears the failure.
      "error-callback": () => {
        cb.current.onToken(null);
        cb.current.onFail();
      },
      "unsupported-callback": () => cb.current.onFail(),
    });
    return () => {
      cb.current.onToken(null);
      ts.remove(id);
    };
  }, [ready]);

  if (!TURNSTILE_SITE_KEY) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => setReady(true)} onError={() => cb.current.onFail()} />
      <div ref={box} className="basis-full" />
    </>
  );
}
