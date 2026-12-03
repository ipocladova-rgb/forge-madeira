/**
 * Фото Мадейры со стока Unsplash (Unsplash License, коммерческое использование разрешено).
 * Источники и авторы — docs/photo-credits.md. Заменить на свои — поменять src здесь.
 */
const u = (id: string) => `https://images.unsplash.com/${id}?w=2400&q=80`;

export const photos = {
  hero: { src: u("photo-1630061945673-6b40216122de"), alt: "Зелёные горы Мадейры над океаном" },
  funchal: { src: u("photo-1672446063068-680ca91d7082"), alt: "Фуншал с океана" },
  monte: { src: u("photo-1784310929839-d942830d3663"), alt: "Традиционные сани в Монте" },
  cliff: { src: u("photo-1532017754072-c23ff26ea268"), alt: "Утёсы южного берега" },
  boats: { src: u("photo-1619361034832-09d155da143f"), alt: "Рыбацкая лодка" },
  peaks: { src: u("photo-1745776115068-f21ba1da5cd6"), alt: "Горный хребет над облаками" },
  forest: { src: u("photo-1708268328567-dbe0290aaa1a"), alt: "Лесной ручей" },
  santana: { src: u("photo-1674131155568-21ee676e46b9"), alt: "Домик с соломенной крышей" },
  coast: { src: u("photo-1762705003137-67a2f8e3a2c8"), alt: "Посёлок на склоне у океана" },
  fireworks: { src: u("photo-1637596205148-8ff6e184afb9"), alt: "Фейерверк над городом" },
  ocean: { src: u("photo-1734631620517-0a8bd80756f4"), alt: "Вид на океан с утёса" },
  pool: { src: u("photo-1781773377990-9ecd999415d9"), alt: "Бассейн у океана" },
} as const;

/** Фото к дням программы (по порядку). */
export const dayPhotos = [
  [photos.ocean],
  [photos.funchal, photos.monte],
  [photos.cliff, photos.boats],
  [photos.peaks, photos.santana, photos.fireworks],
  [photos.coast],
] as const;
