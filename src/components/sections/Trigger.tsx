import type { Dictionary } from "@/i18n/dictionaries";
import { TrackLink } from "../TrackClick";

/** «Эта поездка для вас, если…» — боли собственников, которые решает экспедиция. */
export function Trigger({ dict }: { dict: Dictionary }) {
  const t = dict.trigger;
  return (
    <section className="border-b border-line bg-coal-2">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="rv mt-4 max-w-4xl text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.95]">{t.title}</h2>
        <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <li key={item} className="rv flex gap-4 bg-coal p-6" style={{ "--d": `${(i % 3) * 0.1}s` } as React.CSSProperties}>
              <span aria-hidden className="font-head text-2xl font-bold leading-none text-flame">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-lg leading-snug text-fg/90">{item}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="rv max-w-3xl border-l-2 border-flame pl-4 font-head text-xl leading-snug sm:text-2xl">{t.outcome}</p>
          <TrackLink href="#apply" event="click_cta" params={{ place: "trigger" }} className="btn btn-flame shrink-0">
            {t.cta}
          </TrackLink>
        </div>
      </div>
    </section>
  );
}
