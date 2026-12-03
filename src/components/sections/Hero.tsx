import Image from "next/image";
import { expedition } from "@/config/expedition";
import type { Dictionary } from "@/i18n/dictionaries";
import { photos } from "@/lib/photos";
import { formatEur, getPriceView } from "@/lib/price";
import { Photo } from "../Photo";
import { TrackLink } from "../TrackClick";

export function Hero({ dict, locale, now }: { dict: Dictionary; locale: string; now: Date }) {
  const price = getPriceView("dbl", now);
  // Число в начале подзаголовка («5 дней…») выделяем крупно.
  const [, lead, rest] = dict.hero.subtitle.match(/^(\d+)\s+([\s\S]*)$/) ?? [null, "", dict.hero.subtitle];
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-57px)] items-end overflow-hidden">
      <Photo {...photos.hero} warm priority reveal={false} sizes="100vw" className="anim-kenburns !absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/55 to-coal/10" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:pb-16">
        <p className="eyebrow anim-rise inline-block bg-coal/80 px-3 py-1.5">{dict.hero.eyebrow}</p>
        <h1 className="anim-rise mt-4 text-[clamp(4rem,17vw,13rem)] font-bold uppercase leading-[0.85] tracking-tight">
          {dict.hero.title}
        </h1>
        <div className="anim-rise mt-6 flex max-w-2xl items-center gap-4 sm:gap-5">
          {expedition.authorPhoto && (
            <Image
              src={expedition.authorPhoto}
              alt={dict.author.name}
              width={96}
              height={96}
              priority
              className="size-16 shrink-0 rounded-full border-2 border-flame object-cover object-top sm:size-24"
            />
          )}
          <p className="text-lg sm:text-xl">
            {lead && <span className="mr-1.5 font-head text-3xl font-bold text-flame sm:text-4xl">{lead}</span>}
            {rest}
          </p>
        </div>
        <ul className="anim-rise mt-8 flex flex-wrap gap-x-6 gap-y-2 font-head text-sm uppercase tracking-wider text-fg/90">
          <li className="text-flame">{dict.hero.dates}</li>
          <li>{dict.hero.place}</li>
          <li>{dict.hero.group}</li>
        </ul>
        <div className="anim-rise mt-10 flex flex-wrap items-center gap-4">
          <TrackLink href="#apply" event="click_cta" params={{ place: "hero" }} className="btn btn-flame anim-glow">
            {dict.hero.cta}
          </TrackLink>
          <a href="#program" className="btn btn-line">
            {dict.hero.more}
          </a>
          {price.current !== null && (
            <p className="font-head text-lg">
              {dict.hero.priceFrom.replace("{price}", formatEur(price.current, locale))}
              {price.tier === "early" && <span className="ml-3 text-sm text-heat">{dict.hero.earlyBadge}</span>}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
