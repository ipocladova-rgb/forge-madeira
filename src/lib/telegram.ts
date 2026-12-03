import "server-only";

/** Сообщение в Telegram-чат менеджера. Возвращает текст ошибки или null при успехе. */
export async function sendTelegram(text: string): Promise<string | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return "TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы";
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return null;
    const body = await res.text();
    return `HTTP ${res.status}: ${body.slice(0, 300)}`;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type LeadNotice = {
  name: string;
  phone: string;
  business?: string;
  room: "dbl" | "sgl";
  tier: "early" | "full";
  price: number | null;
  comment?: string;
  locale: string;
  utmSource?: string;
  utmCampaign?: string;
  createdAt: Date;
};

export function formatLeadNotice(l: LeadNotice): string {
  const time = new Intl.DateTimeFormat("ru-RU", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Chisinau" }).format(l.createdAt);
  const room = l.room === "dbl" ? "двухместный" : "одноместный";
  const price = l.price !== null ? `${l.price} €` : "цена по запросу";
  const lines = [
    "🔥 <b>Madeira 2027 · новая заявка</b>",
    `👤 ${esc(l.name)}`,
    `📞 <a href="tel:${l.phone}">${l.phone}</a> · <a href="https://wa.me/${l.phone.slice(1)}">WhatsApp</a>`,
    l.business && `💼 ${esc(l.business)}`,
    `🛏 ${room} · ${l.tier === "early" ? "ранняя" : "полная"} цена · ${price}`,
    l.comment && `💬 ${esc(l.comment)}`,
    `🌐 ${l.locale.toUpperCase()}${l.utmSource ? ` · ${esc(l.utmSource)}` : ""}${l.utmCampaign ? ` / ${esc(l.utmCampaign)}` : ""}`,
    `🕐 ${time}`,
  ];
  return lines.filter(Boolean).join("\n");
}
