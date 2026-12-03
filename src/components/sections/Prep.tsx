import type { Dictionary } from "@/i18n/dictionaries";

export function Prep({ dict }: { dict: Dictionary }) {
  const p = dict.prep;
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="eyebrow">{p.eyebrow}</p>
        <h2 className="rv mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95]">{p.title}</h2>
        <div className="rv mt-12 grid gap-px bg-line md:grid-cols-3">
          <div className="bg-coal p-6 sm:p-8">
            <h3 className="text-xl font-bold uppercase text-flame">{p.flightTitle}</h3>
            <p className="mt-4 text-fg/85">{p.flight}</p>
          </div>
          <div className="bg-coal p-6 sm:p-8">
            <h3 className="text-xl font-bold uppercase text-flame">{p.weatherTitle}</h3>
            <p className="mt-4 text-fg/85">{p.weather}</p>
          </div>
          <div className="bg-coal p-6 sm:p-8">
            <h3 className="text-xl font-bold uppercase text-flame">{p.packTitle}</h3>
            <ul className="mt-4 space-y-2 text-fg/85">
              {p.pack.map((i) => (
                <li key={i}>— {i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
