import { expedition, type PriceTier, type RoomType } from "@/config/expedition";

/** Этап цены на момент `now`. Одна функция и для страницы, и для сервера заявок. */
export function getPriceTier(now: Date): PriceTier {
  return now.getTime() < Date.parse(expedition.earlyDeadline) ? "early" : "full";
}

/** Цена за человека для размещения на этапе; null — цены нет (по запросу). */
export function getPrice(room: RoomType, tier: PriceTier): number | null {
  return expedition.prices[tier][room];
}

/** Что показать в блоке цены: текущая и, на ранней стадии, зачёркнутая полная. */
export function getPriceView(room: RoomType, now: Date) {
  const tier = getPriceTier(now);
  const current = getPrice(room, tier);
  const full = getPrice(room, "full");
  const crossed = tier === "early" && current !== null && full !== null && full > current ? full : null;
  return { tier, current, crossed };
}

export function isSalesOpen(now: Date): boolean {
  return expedition.salesOpen && now.getTime() <= Date.parse(expedition.salesCloseAt);
}

export function formatEur(value: number, locale: string): string {
  return new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "ru-RU", {
    style: "currency",
    currency: "EUR",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(value);
}
