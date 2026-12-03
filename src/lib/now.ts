import { cacheLife } from "next/cache";

/**
 * «Сейчас» для страницы: кэшируется на час, поэтому страница остаётся предсобранной,
 * а цена сама переключается на полную не позже чем через час после дедлайна, без нового деплоя.
 * Сервер заявок берёт настоящее время, а не это.
 */
export async function getPageNow(): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Date.now();
}
