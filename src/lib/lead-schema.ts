import { z } from "zod";
import { isValidPhoneNumber, parsePhoneNumberFromString } from "libphonenumber-js";

/** Ключи ошибок — переводятся на клиенте через словарь (form.errors.*). */
export type LeadErrorKey = "name" | "phone" | "room" | "consent" | "tooLong";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { message: "tooLong" })
    .optional()
    .transform((v) => (v ? v : undefined));

const tracking = z.string().trim().max(300).optional();

/** Одна схема для формы (клиент) и приёма заявки (сервер). */
export const leadSchema = z.object({
  name: z.string().trim().min(2, { message: "name" }).max(100, { message: "tooLong" }),
  phone: z
    .string()
    .trim()
    .refine((v) => isValidPhoneNumber(v, "MD"), { message: "phone" }),
  business: optionalText(200),
  room: z.enum(["dbl", "sgl"], { message: "room" }),
  comment: optionalText(1000),
  consent: z.literal(true, { message: "consent" }),
  locale: z.enum(["ru", "ro"]),
  /** Поле-ловушка для ботов: люди его не видят и не заполняют. */
  website: z.string().max(200).optional(),
  utm_source: tracking,
  utm_medium: tracking,
  utm_campaign: tracking,
  utm_content: tracking,
  utm_term: tracking,
  fbclid: tracking,
  gclid: tracking,
  referrer: z.string().trim().max(1000).optional(),
  landing_url: z.string().trim().max(1000).optional(),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** Телефон в формате E.164 (+37369123456). Номер без кода страны считается молдавским. */
export function toE164(phone: string): string {
  const parsed = parsePhoneNumberFromString(phone, "MD");
  if (!parsed) throw new Error("invalid phone");
  return parsed.number;
}
