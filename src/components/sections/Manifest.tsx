import type { Dictionary } from "@/i18n/dictionaries";

export function Manifest({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow">{dict.manifest.eyebrow}</p>
          <p className="rv mt-6 font-head text-[clamp(1.6rem,3.6vw,2.8rem)] font-medium leading-tight">{dict.manifest.text}</p>
          <p className="rv mt-8 border-l-2 border-flame pl-4 text-lg text-fg/90" style={{ "--d": "0.15s" } as React.CSSProperties}>{dict.manifest.theme}</p>
        </div>
        <dl className="grid grid-cols-2 gap-px bg-line">
          {dict.manifest.facts.map((f, i) => (
            <div key={f.label} className="rv flex flex-col-reverse bg-coal p-6" style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}>
              <dt className="mt-2 text-sm uppercase tracking-wider text-muted">{f.label}</dt>
              <dd className="font-head text-5xl font-bold text-flame">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
