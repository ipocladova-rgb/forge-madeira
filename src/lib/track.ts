"use client";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const META_EVENTS: Record<string, string> = { generate_lead: "Lead" };

/** Событие в GA4 и Meta. Если посетитель не дал согласия, скрипты не загружены — вызов ничего не делает. */
export function track(event: string, params: Params = {}) {
  window.gtag?.("event", event, params);
  const meta = META_EVENTS[event];
  if (meta) window.fbq?.("track", meta, params);
  else window.fbq?.("trackCustom", event, params);
}
