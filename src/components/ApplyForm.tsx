"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { expedition } from "@/config/expedition";
import type { Dictionary } from "@/i18n/dictionaries";
import { leadSchema, type LeadErrorKey, type LeadInput } from "@/lib/lead-schema";
import { track } from "@/lib/track";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

type Room = { value: "dbl" | "sgl"; label: string; price: string };
type Status = "idle" | "sending" | "success" | "fail";

const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"] as const;
const STORAGE_KEY = "forge-madeira-tracking";

/** UTM и click-id из адреса первого захода сохраняются на время сессии. */
function readTracking(): Record<string, string> {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved) return saved;
    const params = new URLSearchParams(window.location.search);
    const data: Record<string, string> = { referrer: document.referrer, landing_url: window.location.href };
    for (const k of TRACKING_KEYS) {
      const v = params.get(k);
      if (v) data[k] = v;
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return {};
  }
}

export function ApplyForm({ dict, locale, rooms }: { dict: Dictionary["form"]; locale: "ru" | "ro"; rooms: Room[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { locale, name: "", phone: "", business: "", comment: "", website: "" },
    shouldFocusError: true,
  });

  // Запоминаем UTM и адрес входа сразу, пока человек не ушёл со страницы с метками.
  useEffect(() => {
    readTracking();
  }, []);

  const [name = "", room, consent] = useWatch({ control, name: ["name", "room", "consent"] });
  const roomShort = room ? dict.roomShort[room] : "—";
  const waHref = whatsappLink(leadMessage(dict.waMessage, name || "—", roomShort));

  const err = (key?: string) => (key ? dict.errors[key as LeadErrorKey] ?? dict.errors.name : undefined);

  const onSubmit = handleSubmit(async (values) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...readTracking(), ...values, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      track("generate_lead", { room_type: values.room, price_tier: (await res.json()).priceTier });
    } catch {
      setStatus("fail");
    }
  });

  const onFirstInput = () => {
    if (started.current) return;
    started.current = true;
    track("form_start");
  };

  const waButton = (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("click_whatsapp", { place: status })}
      className="btn btn-flame"
    >
      {dict.whatsapp}
    </a>
  );

  if (status === "success") {
    return (
      <div role="status" className="border border-ocean-line bg-coal/40 p-8">
        <h3 className="text-3xl font-bold uppercase text-flame">{dict.successTitle}</h3>
        <p className="mt-4 text-lg">{dict.success}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {waButton}
          <button
            type="button"
            className="btn btn-line"
            onClick={async () => {
              await navigator.clipboard?.writeText(expedition.phoneDisplay);
              setCopied(true);
            }}
          >
            {copied ? dict.copied : dict.copy}
          </button>
        </div>
        <button type="button" className="mt-6 text-sm text-fg/70 underline hover:text-flame" onClick={() => setStatus("idle")}>
          {dict.edit}
        </button>
      </div>
    );
  }

  const field = "mt-2 w-full border border-ocean-line bg-coal/50 px-4 py-3 text-base text-fg placeholder:text-fg/40 focus:border-flame focus:outline-none";
  const label = "block font-head text-sm uppercase tracking-wider";
  const errText = "mt-2 text-sm text-heat";

  return (
    <form onSubmit={onSubmit} onInput={onFirstInput} noValidate className="grid gap-6">
      <div>
        <label htmlFor="name" className={label}>{dict.name}</label>
        <input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" {...register("name")} />
        {errors.name && <p id="name-err" className={errText}>{err(errors.name.message)}</p>}
      </div>
      <div>
        <label htmlFor="phone" className={label}>{dict.phone}</label>
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={dict.phoneHint}
          className={field}
          aria-invalid={!!errors.phone}
          aria-describedby="phone-err"
          {...register("phone")}
        />
        {errors.phone && <p id="phone-err" className={errText}>{err(errors.phone.message)}</p>}
      </div>
      <div>
        <label htmlFor="business" className={label}>
          {dict.business} <span className="normal-case tracking-normal text-fg/50">({dict.optional})</span>
        </label>
        <input id="business" className={field} {...register("business")} />
        {errors.business && <p className={errText}>{err(errors.business.message)}</p>}
      </div>
      <fieldset aria-invalid={!!errors.room}>
        <legend className={label}>{dict.room}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {rooms.map((r) => (
            <label
              key={r.value}
              className="flex cursor-pointer items-start gap-3 border border-ocean-line bg-coal/50 p-4 has-[:checked]:border-flame"
            >
              <input type="radio" value={r.value} className="mt-1 accent-[#ff7b09]" {...register("room")} />
              <span>
                <span className="block font-head uppercase">{r.label}</span>
                <span className="text-sm text-fg/70">{r.price}</span>
              </span>
            </label>
          ))}
        </div>
        {errors.room && <p className={errText}>{err(errors.room.message)}</p>}
      </fieldset>
      <div>
        <label htmlFor="comment" className={label}>
          {dict.comment} <span className="normal-case tracking-normal text-fg/50">({dict.optional})</span>
        </label>
        <textarea id="comment" rows={3} className={field} {...register("comment")} />
        {errors.comment && <p className={errText}>{err(errors.comment.message)}</p>}
      </div>
      {/* Ловушка для ботов: скрыта от людей и скринридеров. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-[#ff7b09]" {...register("consent")} />
          <span>
            {dict.consent}{" "}
            <Link href={`/${locale}/privacy`} target="_blank" className="underline hover:text-flame">
              {dict.consentLink}
            </Link>
          </span>
        </label>
        {errors.consent && <p className={errText}>{err(errors.consent.message)}</p>}
      </div>

      {status === "fail" && (
        <div role="alert" className="border border-heat p-5">
          <p className="font-head text-lg uppercase text-heat">{dict.failTitle}</p>
          <p className="mt-2">{dict.fail}</p>
          <div className="mt-4">{waButton}</div>
        </div>
      )}

      <button type="submit" disabled={status === "sending" || !consent} className="btn btn-flame w-full sm:w-auto sm:justify-self-start">
        {status === "sending" ? dict.sending : dict.submit}
      </button>
      {!consent && <p className="-mt-3 text-sm text-fg/60">{dict.errors.consent}</p>}
    </form>
  );
}
