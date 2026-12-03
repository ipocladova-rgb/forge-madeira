import { describe, expect, it } from "vitest";
import { negotiateLocale } from "./negotiate";

describe("язык посетителя", () => {
  it("сохранённый выбор важнее браузера", () => {
    expect(negotiateLocale("ru-RU,ru;q=0.9", "ro")).toBe("ro");
  });

  it("неизвестное значение cookie игнорируется", () => {
    expect(negotiateLocale("ro", "de")).toBe("ro");
  });

  it("берёт язык браузера", () => {
    expect(negotiateLocale("ro-MD,ro;q=0.9", undefined)).toBe("ro");
    expect(negotiateLocale("ru-RU,ru;q=0.9", undefined)).toBe("ru");
  });

  it("учитывает вес q, а не порядок", () => {
    expect(negotiateLocale("ru;q=0.5,ro;q=0.9", undefined)).toBe("ro");
  });

  it("близкие языки: молдавский → румынский, украинский → русский", () => {
    expect(negotiateLocale("mo", undefined)).toBe("ro");
    expect(negotiateLocale("uk-UA,uk;q=0.9", undefined)).toBe("ru");
  });

  it("без подсказок — русский", () => {
    expect(negotiateLocale(null, undefined)).toBe("ru");
    expect(negotiateLocale("de,fr;q=0.8", undefined)).toBe("ru");
  });
});
