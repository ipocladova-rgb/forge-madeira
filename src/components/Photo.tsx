import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  warm?: boolean;
};

/** Фото в эффекте Dotted из брендбука Forge. Контейнер задаёт размер через className. */
export function Photo({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", priority, warm }: Props) {
  return (
    <figure className={`dots ${warm ? "warm" : ""} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </figure>
  );
}
