/**
 * Фото Мадейры со стока Unsplash (Unsplash License, коммерческое использование разрешено).
 * Источники и авторы — docs/photo-credits.md. Заменить на свои — поменять src здесь.
 */
const u = (id: string) => `https://images.unsplash.com/${id}?w=2400&q=80`;

export const photos = {
  hero: { src: u("photo-1762029198761-aeff595ad71f"), alt: "Цветы «гордость Мадейры» и облака, стекающие с горных вершин" },
  bay: { src: u("photo-1674333362725-84e9996aa6fb"), alt: "Бухта Фуншала и бугенвиллея" },
  funchal: { src: u("photo-1619162600582-1c24c605a5fa"), alt: "Черепичные крыши Фуншала и океан" },
  monte: { src: u("photo-1770018896184-a2a613bc5508"), alt: "Канатная дорога над Фуншалом в Монте" },
  cliff: { src: u("photo-1556368373-ecd7e850f56d"), alt: "Вид вниз с утёса Кабу-Жиран" },
  boats: { src: u("photo-1690207212094-92cb86fd6ee1"), alt: "Лодки в гавани Камара-ди-Лобуш" },
  peaks: { src: u("photo-1786976819468-5fe8a1a5ff51"), alt: "Тропа на Пику-ду-Арейру над облаками" },
  santana: { src: u("photo-1674131155568-21ee676e46b9"), alt: "Домик с соломенной крышей в Сантане" },
  north: { src: u("photo-1628413283166-a7666966d26b"), alt: "Зелёные скалы северного побережья" },
  coast: { src: u("photo-1757440156710-574dcfae0bcc"), alt: "Водопад Вэу-да-Нойва над океаном" },
  pool: { src: u("photo-1781773377990-9ecd999415d9"), alt: "Бассейн у океана" },
} as const;

/** Фото к дням программы (по порядку). */
export const dayPhotos = [
  [photos.bay],
  [photos.funchal, photos.monte],
  [photos.cliff, photos.boats],
  [photos.peaks, photos.santana, photos.north],
  [photos.coast],
] as const;
