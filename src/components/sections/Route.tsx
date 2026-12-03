import type { Dictionary } from "@/i18n/dictionaries";

// Примерные позиции по координатам (долгота/широта → схема 1000×420). Схема, не карта.
const POINTS = [
  { key: "caboGirao", x: 436, y: 333, dx: -12, anchor: "end" },
  { key: "camara", x: 475, y: 341, dx: 0, dy: 34, anchor: "middle" },
  { key: "funchal", x: 572, y: 341, dx: 14, dy: 22, anchor: "start" },
  { key: "monte", x: 590, y: 312, dx: 14, anchor: "start" },
  { key: "arieiro", x: 545, y: 232, dx: -12, anchor: "end" },
  { key: "ribeiroFrio", x: 610, y: 232, dx: 14, anchor: "start" },
  { key: "santana", x: 616, y: 150, dx: -12, anchor: "end" },
  { key: "portoCruz", x: 689, y: 184, dx: 14, anchor: "start" },
] as const;

const ISLAND =
  "M65,131 C120,80 160,55 195,60 C280,95 330,140 384,140 C470,128 540,120 616,130 C650,150 680,165 700,172 C780,190 850,200 900,214 L905,222 C850,228 810,240 776,262 C700,300 640,345 572,352 C500,358 420,330 355,318 C290,300 230,275 181,252 C130,225 90,180 65,131 Z";

const PATH = "M572,341 L590,312 L572,341 L475,341 L436,333 M572,341 L545,232 L610,232 L616,150 L689,184";

export function Route({ dict }: { dict: Dictionary }) {
  const labels = dict.route.points as Record<string, string>;
  return (
    <section className="bg-ocean">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow">{dict.route.eyebrow}</p>
          <h2 className="rv mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95]">{dict.route.title}</h2>
          <p className="mt-4 text-lg text-fg/80">{dict.route.lead}</p>
        </div>
        <figure className="route mt-12 overflow-x-auto">
          <svg viewBox="0 0 1000 420" className="min-w-[640px] w-full" role="img" aria-label={Object.values(labels).join(", ")}>
            <path d={ISLAND} fill="#163a44" stroke="#21505c" strokeWidth="2" />
            <path d={PATH} fill="none" stroke="#ff7b09" strokeWidth="2.5" className="route-line" />
            {POINTS.map((p, i) => (
              <g key={p.key} className="route-pt" style={{ transitionDelay: `${0.4 + i * 0.22}s` }}>
                <circle cx={p.x} cy={p.y} r="7" fill="#ff7b09" stroke="#0c2a33" strokeWidth="3" />
                <text
                  x={p.x + p.dx}
                  y={p.y + ("dy" in p ? p.dy : 5)}
                  textAnchor={p.anchor}
                  className="fill-fg font-head text-[17px] uppercase tracking-wider"
                >
                  {labels[p.key]}
                </text>
              </g>
            ))}
            <text x="500" y="405" textAnchor="middle" className="fill-[#5f8f9a] font-text text-[15px] uppercase tracking-[0.3em]">
              {dict.route.ocean}
            </text>
          </svg>
          <figcaption className="mt-2 text-xs text-fg/50">{dict.route.note}</figcaption>
        </figure>
      </div>
    </section>
  );
}
