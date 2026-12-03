import type { Dictionary } from "@/i18n/dictionaries";
import { Photo } from "../Photo";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 className="rv mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95]">{a.title}</h2>
          <p className="mt-6 text-lg text-fg/80">{a.text}</p>
        </div>
        <h3 className="mt-14 text-xs font-normal uppercase tracking-widest text-muted">{a.pastTitle}</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {a.past.map((e, i) => (
            <article key={e.title}>
              <Photo src={e.img} alt={e.title} delay={i * 0.12} className="aspect-[4/3]" sizes="(max-width: 640px) 100vw, 25vw" />
              <h4 className="mt-4 text-xl font-bold uppercase">{e.title}</h4>
              <p className="mt-1 text-sm text-flame">{e.meta}</p>
              <p className="mt-2 text-fg/75">{e.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
