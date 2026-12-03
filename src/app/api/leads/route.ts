import { createHash } from "node:crypto";
import { after, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { leadSchema, toE164 } from "@/lib/lead-schema";
import { getPrice, getPriceTier, isSalesOpen } from "@/lib/price";
import { formatLeadNotice, sendTelegram } from "@/lib/telegram";
import { expedition } from "@/config/expedition";

const CONSENT_VERSION = "privacy-2026-12";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 3;

const ok = (priceTier: string) => NextResponse.json({ ok: true, priceTier });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", fields: parsed.error.issues.map((i) => i.path.join(".")) }, { status: 400 });
  }
  const lead = parsed.data;
  const now = new Date();
  const tier = getPriceTier(now);

  // Бот заполнил скрытое поле — делаем вид, что всё хорошо, но ничего не сохраняем.
  if (lead.website) return ok(tier);
  if (!isSalesOpen(now)) return NextResponse.json({ ok: false, error: "closed" }, { status: 409 });

  const phone = toE164(lead.phone);
  const price = getPrice(lead.room, tier);

  // Без Supabase (локальная разработка) — заявка только в консоль.
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    if (process.env.NODE_ENV === "production") {
      console.error("[leads] Supabase не настроен — заявка не сохранена");
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }
    console.info("[leads] DEV: заявка (не сохранена, нет Supabase)", { ...lead, phone, tier, price });
    return ok(tier);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const ipHash = ip ? createHash("sha256").update(`${process.env.IP_HASH_SALT ?? ""}:${ip}`).digest("hex") : null;
  const since = new Date(now.getTime() - WINDOW_MS).toISOString();
  const db = createAdminClient();

  // Лимит частоты и дубли: экран успеха, но без новой записи и без уведомления.
  const [byIp, byPhone] = await Promise.all([
    ipHash
      ? db.from("leads").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since)
      : Promise.resolve({ count: 0, error: null }),
    db.from("leads").select("id", { count: "exact", head: true }).eq("phone_e164", phone).gte("created_at", since),
  ]);
  if (byIp.error || byPhone.error) console.error("[leads] проверка лимитов", byIp.error ?? byPhone.error);
  if ((byIp.count ?? 0) >= MAX_PER_IP || (byPhone.count ?? 0) > 0) return ok(tier);

  const { data, error } = await db
    .from("leads")
    .insert({
      expedition: expedition.id,
      name: lead.name,
      phone_e164: phone,
      business: lead.business ?? null,
      room_type: lead.room,
      price_tier: tier,
      price_eur: price,
      comment: lead.comment ?? null,
      locale: lead.locale,
      utm_source: lead.utm_source ?? null,
      utm_medium: lead.utm_medium ?? null,
      utm_campaign: lead.utm_campaign ?? null,
      utm_content: lead.utm_content ?? null,
      utm_term: lead.utm_term ?? null,
      fbclid: lead.fbclid ?? null,
      gclid: lead.gclid ?? null,
      referrer: lead.referrer || null,
      landing_url: lead.landing_url || null,
      consent_given: true,
      consent_version: CONSENT_VERSION,
      ip_hash: ipHash,
      user_agent: request.headers.get("user-agent")?.slice(0, 500) ?? null,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("[leads] не удалось сохранить", error);
    return NextResponse.json({ ok: false, error: "db" }, { status: 500 });
  }

  // Уведомление — после ответа посетителю; результат пишем в заявку.
  after(async () => {
    const text = formatLeadNotice({
      name: lead.name,
      phone,
      business: lead.business,
      room: lead.room,
      tier,
      price,
      comment: lead.comment,
      locale: lead.locale,
      utmSource: lead.utm_source,
      utmCampaign: lead.utm_campaign,
      createdAt: now,
    });
    const tgError = await sendTelegram(text);
    const { error: updError } = await db
      .from("leads")
      .update(
        tgError
          ? { telegram_status: "failed", telegram_error: tgError, telegram_attempts: 1 }
          : { telegram_status: "sent", telegram_sent_at: new Date().toISOString(), telegram_attempts: 1 },
      )
      .eq("id", data.id);
    if (tgError) console.error("[leads] Telegram", tgError);
    if (updError) console.error("[leads] статус Telegram", updError);
  });

  return ok(tier);
}
