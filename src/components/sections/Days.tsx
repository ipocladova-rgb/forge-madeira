import type { Dictionary } from "@/i18n/dictionaries";
import { dayPhotos } from "@/lib/photos";
import { Photo } from "../Photo";

export function Days({ dict }: { dict: Dictionary }) {
  return (
    <section id="program" className="bg-paper text-coal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="eyebrow">{dict.days.eyebrow}</p>
        <h2 className="rv mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95]">{dict.days.title}</h2>
        <nav className="sticky top-[57px] z-10 -mx-4 mt-10 flex gap-2 overflow-x-auto bg-paper/95 px-4 py-3 backdrop-blur">
          {dict.days.items.map((d, i) => (
            <a
              key={i}
              href={`#day-${i + 1}`}
              className="shrink-0 border border-paper-line px-3 py-2 font-head text-xs uppercase tracking-wider hover:border-flame hover:text-flame"
            >
              {dict.days.dayLabel.replace("{n}", String(i + 1))}
            </a>
          ))}
        </nav>
        <ol className="mt-6 divide-y divide-paper-line border-y border-paper-line">
          {dict.days.items.map((d, i) => (
            <li key={i} id={`day-${i + 1}`} className="grid scroll-mt-32 gap-8 py-10 lg:grid-cols-[1fr_1.2fr]">
              <div className="rv">
                <p className="font-head text-sm uppercase tracking-widest text-flame">
                  {dict.days.dayLabel.replace("{n}", String(i + 1))} · {d.date}
                </p>
                <h3 className="mt-3 text-3xl font-bold uppercase sm:text-4xl">{d.title}</h3>
                <ul className="mt-6 space-y-3">
                  {d.steps.map((s) => (
                    <li key={s} className="flex gap-3 text-lg leading-snug">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-flame" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`grid gap-2 ${dayPhotos[i].length > 1 ? "grid-cols-2" : ""}`}>
                {dayPhotos[i].map((p, j) => (
                  <Photo
                    key={p.src}
                    {...p}
                    delay={j * 0.15}
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className={`aspect-[4/3] ${dayPhotos[i].length === 3 && j === 0 ? "col-span-2 aspect-[16/7]" : ""}`}
                  />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
