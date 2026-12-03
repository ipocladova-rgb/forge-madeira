import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  warm?: boolean;
  /** Проявление шторкой при прокрутке (по умолчанию да). */
  reveal?: boolean;
  delay?: number;
};

/** Фото в эффекте Dotted из брендбука Forge. Контейнер задаёт размер через className. */
export function Photo({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", priority, warm, reveal = true, delay = 0 }: Props) {
  return (
    <figure
      className={`dots ${warm ? "warm" : ""} ${reveal ? "rv-photo" : ""} ${className}`}
      style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </figure>
  );
}
