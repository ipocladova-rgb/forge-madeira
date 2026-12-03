/**
 * Все факты экспедиции в одном месте. null = данных пока нет (плейсхолдер):
 * на сайте такое значение не выдумывается — показывается «по запросу» или блок скрывается.
 * Открытые пункты: docs/specs/forge-madeira-landing.md, раздел «Подтвердить / заполнить».
 */
export const expedition = {
  id: "madeira-2027",
  startDate: "2027-06-09",
  endDate: "2027-06-13",
  nights: 4,
  groupSize: { min: 12, max: 20 },
  hotel: { name: "Pestana Carlton Madeira Premium Ocean Resort", stars: 5 },
  /** Портрет Анжелы: файл в public/img (например "/img/angela.jpg"). null — фирменная заглушка. */
  authorPhoto: "/img/angela.jpg" as string | null,

  currency: "EUR",
  /** Ранняя цена действует до этого момента (не включительно): 31.03.2027 23:59 по Кишинёву. */
  earlyDeadline: "2027-04-01T00:00:00+03:00",
  /** Последний день ранней цены — для текста «до 31 марта». */
  earlyLastDay: "2027-03-31",
  prices: {
    early: { dbl: 1800, sgl: null as number | null },
    full: { dbl: 2100, sgl: null as number | null },
  },
  deposit: null as number | null, // предоплата, €
  balanceDueDate: null as string | null, // YYYY-MM-DD, срок оплаты остатка

  /** Номер для WhatsApp и звонков, только цифры, с кодом страны. [ПОДТВЕРДИТЬ: общий номер или менеджер] */
  phone: "37369179183",
  phoneDisplay: "+373 69 179 183",

  /** Приём заявок. После окончания поездки форма закрывается автоматически. */
  salesOpen: true,
  salesCloseAt: "2027-06-13T23:59:59+03:00",
  /** «Осталось N мест»: null — не показывать. */
  seatsLeft: null as number | null,
} as const;

export type RoomType = "dbl" | "sgl";
export type PriceTier = "early" | "full";
