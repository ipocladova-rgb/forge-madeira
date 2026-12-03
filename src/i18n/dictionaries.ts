import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

const dictionaries = {
  ru: () => import("../../messages/ru.json").then((m) => m.default),
  ro: (): Promise<Dictionary> => import("../../messages/ro.json").then((m) => m.default),
};

/** Структура задаётся русским словарём; румынский обязан ей соответствовать (проверяет TypeScript). */
export type Dictionary = typeof import("../../messages/ru.json");

/** Текущий язык из URL (/{lang}/...). Только для серверных компонентов. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
