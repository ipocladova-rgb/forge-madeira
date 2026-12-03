"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Choice = { analytics: boolean; marketing: boolean };

const STORAGE_KEY = "forge-consent-v1";
const OPEN_EVENT = "forge:open-cookie-settings";
const CHANGE_EVENT = "forge:consent-changed";

/** Сохранённый выбор как внешнее хранилище: на сервере — "server" (баннер не рендерится). */
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}
const getSnapshot = () => localStorage.getItem(STORAGE_KEY);
const getServerSnapshot = () => "server";
const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

function readChoice(): Choice | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

function addScript(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Google Analytics 4 с Consent Mode v2: по умолчанию всё запрещено, разрешаем только выбранное. */
function loadGa(choice: Choice) {
  if (!GA_ID) return;
  window.dataLayer = window.dataLayer ?? [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag требует именно объект arguments
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }
  window.gtag("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
  });
}

/** Meta Pixel — только после согласия на маркетинг. */
function loadPixel() {
  if (!PIXEL_ID || window.fbq) return;
  type Fbq = ((...args: unknown[]) => void) & { queue: unknown[]; callMethod?: (...a: unknown[]) => void; loaded?: boolean; version?: string; push?: unknown };
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;
  window.fbq = fbq;
  (window as unknown as { _fbq: Fbq })._fbq = fbq;
  addScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}

function apply(choice: Choice) {
  if (choice.analytics || choice.marketing) loadGa(choice);
  if (choice.marketing) loadPixel();
}

export function CookieConsent({ dict }: { dict: Dictionary["cookies"] }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [forced, setForced] = useState(false);
  const [details, setDetails] = useState(false);
  const [draft, setDraft] = useState<Choice>({ analytics: false, marketing: false });

  // Уже сохранённый выбор — подключаем разрешённые скрипты при загрузке.
  useEffect(() => {
    const saved = readChoice();
    if (saved) apply(saved);
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setDraft(readChoice() ?? { analytics: false, marketing: false });
      setDetails(true);
      setForced(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const open = forced || stored === null;

  const save = (choice: Choice) => {
    const previous = readChoice();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
    setForced(false);
    window.dispatchEvent(new Event(CHANGE_EVENT));
    // Отзыв согласия: уже загруженные скрипты выгружаются только перезагрузкой.
    if (previous && ((previous.analytics && !choice.analytics) || (previous.marketing && !choice.marketing))) {
      window.location.reload();
      return;
    }
    apply(choice);
  };

  if (!open) return null;

  return (
    <div role="dialog" aria-label={dict.title} className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4">
      <div className="mx-auto max-w-3xl border border-line bg-coal-2 p-5 shadow-2xl sm:p-6">
        <p className="text-sm text-fg/85">{dict.text}</p>
        {details && (
          <div className="mt-4 space-y-3 text-sm">
            <label className="flex items-center gap-3 text-fg/60">
              <input type="checkbox" checked disabled className="h-4 w-4" />
              {dict.necessary} — {dict.necessaryNote}
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#ff7b09]"
                checked={draft.analytics}
                onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })}
              />
              {dict.analytics}
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#ff7b09]"
                checked={draft.marketing}
                onChange={(e) => setDraft({ ...draft, marketing: e.target.checked })}
              />
              {dict.marketing}
            </label>
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn btn-flame btn-sm" onClick={() => save({ analytics: true, marketing: true })}>
            {dict.acceptAll}
          </button>
          <button type="button" className="btn btn-line btn-sm" onClick={() => save({ analytics: false, marketing: false })}>
            {dict.rejectAll}
          </button>
          {details ? (
            <button type="button" className="btn btn-line btn-sm" onClick={() => save(draft)}>
              {dict.save}
            </button>
          ) : (
            <button type="button" className="btn btn-line btn-sm" onClick={() => setDetails(true)}>
              {dict.settings}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Ссылка в футере: снова открыть настройки cookie. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="text-left hover:text-flame" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}
