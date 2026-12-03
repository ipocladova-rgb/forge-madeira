import { expedition, type RoomType } from "@/config/expedition";

/** Ссылка wa.me с готовым текстом на языке страницы. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${expedition.phone}?text=${encodeURIComponent(text)}`;
}

/** Текст сообщения о заявке: шаблон из словаря с подстановкой {name} и {room}. */
export function leadMessage(template: string, name: string, roomLabel: string): string {
  return template.replace("{name}", name.trim()).replace("{room}", roomLabel);
}

export type { RoomType };
