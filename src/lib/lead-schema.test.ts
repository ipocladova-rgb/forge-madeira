import { describe, expect, it } from "vitest";
import { leadSchema, toE164 } from "./lead-schema";
import { leadMessage, whatsappLink } from "./whatsapp";

const base = { name: "Ион", phone: "069 123 456", room: "dbl", consent: true, locale: "ru" } as const;

describe("заявка", () => {
  it("принимает минимальную заявку", () => {
    expect(leadSchema.safeParse(base).success).toBe(true);
  });
  it("без согласия не принимается", () => {
    const r = leadSchema.safeParse({ ...base, consent: false });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].message).toBe("consent");
  });
  it("неверный телефон", () => {
    const r = leadSchema.safeParse({ ...base, phone: "12" });
    expect(r.error?.issues[0].message).toBe("phone");
  });
  it("иностранный номер с кодом страны", () => {
    expect(leadSchema.safeParse({ ...base, phone: "+40 712 345 678" }).success).toBe(true);
  });
  it("неизвестный тип номера отклоняется", () => {
    expect(leadSchema.safeParse({ ...base, room: "suite" }).success).toBe(false);
  });
  it("пустые необязательные поля становятся undefined", () => {
    const r = leadSchema.parse({ ...base, business: "  ", comment: "" });
    expect(r.business).toBeUndefined();
    expect(r.comment).toBeUndefined();
  });
  it("E.164 для молдавского номера без кода", () => {
    expect(toE164("069 123 456")).toBe("+37369123456");
  });
});

describe("WhatsApp", () => {
  it("кодирует текст в ссылке", () => {
    const text = leadMessage("Здравствуйте! Я {name}, номер: {room}", " Ана ", "двухместный");
    expect(text).toBe("Здравствуйте! Я Ана, номер: двухместный");
    expect(whatsappLink(text)).toBe(`https://wa.me/37369179183?text=${encodeURIComponent(text)}`);
  });
});
