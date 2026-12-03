import type { Dictionary } from "@/i18n/dictionaries";
import { photos } from "@/lib/photos";
import { Photo } from "../Photo";

export function Stay({ dict }: { dict: Dictionary }) {
  return (
    <section id="stay" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="eyebrow">{dict.stay.eyebrow}</p>
        <h2 className="rv mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95]">{dict.stay.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-fg/80">{dict.stay.lead}</p>
        <div className="mt-10 grid gap-2 sm:grid-cols-[1.5fr_1fr]">
          <Photo {...photos.pool} className="aspect-[16/10]" sizes="(max-width: 640px) 100vw, 60vw" />
          <Photo {...photos.funchal} delay={0.2} className="aspect-[16/10] sm:aspect-auto" sizes="(max-width: 640px) 100vw, 40vw" />
        </div>
        <ul className="mt-8 flex flex-wrap gap-3">
          {dict.stay.facts.map((f) => (
            <li key={f} className="border border-line px-4 py-2 font-head text-sm uppercase tracking-wider">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
