import { describe, expect, it } from "vitest";
import { getPrice, getPriceTier, getPriceView, isSalesOpen } from "./price";

describe("этап цены", () => {
  it("31 марта 23:59 по Кишинёву — ещё ранняя", () => {
    expect(getPriceTier(new Date("2027-03-31T23:59:59+03:00"))).toBe("early");
  });
  it("1 апреля 00:00 по Кишинёву — уже полная", () => {
    expect(getPriceTier(new Date("2027-04-01T00:00:00+03:00"))).toBe("full");
  });
  it("сейчас (декабрь 2026) — ранняя", () => {
    expect(getPriceTier(new Date("2026-12-03T12:00:00Z"))).toBe("early");
  });
});

describe("цены", () => {
  it("DBL: 1800 ранняя, 2100 полная", () => {
    expect(getPrice("dbl", "early")).toBe(1800);
    expect(getPrice("dbl", "full")).toBe(2100);
  });
  it("ранняя DBL показывает зачёркнутую полную", () => {
    expect(getPriceView("dbl", new Date("2027-01-10T10:00:00Z"))).toEqual({ tier: "early", current: 1800, crossed: 2100 });
  });
  it("после дедлайна без зачёркивания", () => {
    expect(getPriceView("dbl", new Date("2027-04-02T10:00:00Z"))).toEqual({ tier: "full", current: 2100, crossed: null });
  });
  it("SGL пока без цены — null, без зачёркивания", () => {
    expect(getPriceView("sgl", new Date("2027-01-10T10:00:00Z"))).toEqual({ tier: "early", current: null, crossed: null });
  });
});

describe("приём заявок", () => {
  it("открыт до конца поездки и закрыт после", () => {
    expect(isSalesOpen(new Date("2027-06-13T20:00:00+03:00"))).toBe(true);
    expect(isSalesOpen(new Date("2027-06-14T00:00:01+03:00"))).toBe(false);
  });
});
