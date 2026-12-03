import { expedition, type RoomType } from "@/config/expedition";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatEur, getPriceView } from "@/lib/price";
import { Placeholder } from "../Placeholder";
import { TrackLink } from "../TrackClick";

function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "ro" ? "ro-RO" : "ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}

export function Price({ dict, locale, now }: { dict: Dictionary; locale: string; now: Date }) {
  const p = dict.price;
  const rooms: { room: RoomType; title: string; note: string }[] = [
    { room: "dbl", title: p.dbl, note: p.dblNote },
    { room: "sgl", title: p.sgl, note: p.sglNote },
  ];
  const dblView = getPriceView("dbl", now);
  const fullDbl = expedition.prices.full.dbl;

  return (
    <section id="price" className="bg-paper text-coal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="eyebrow">{p.eyebrow}</p>
        <h2 className="rv mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-bold uppercase leading-[0.95]">{p.title}</h2>
        {dblView.tier === "early" && (
          <p className="mt-6 inline-block bg-flame px-4 py-2 font-head text-sm font-semibold uppercase tracking-wider">
            {p.earlyBadge}
          </p>
        )}

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {rooms.map(({ room, title, note }) => {
            const v = getPriceView(room, now);
            return (
              <div key={room} className="rv flex flex-col border border-paper-line bg-paper-2 p-8" style={{ "--d": room === "sgl" ? "0.15s" : "0s" } as React.CSSProperties}>
                <h3 className="text-2xl font-bold uppercase">{title}</h3>
                <p className="mt-2 text-paper-muted">{note}</p>
                <div className="mt-8 flex flex-wrap items-baseline gap-x-4">
                  {v.current !== null ? (
                    <>
                      <span className="font-head text-6xl font-bold">{formatEur(v.current, locale)}</span>
                      {v.crossed !== null && (
                        <s className="font-head text-2xl text-paper-muted">{formatEur(v.crossed, locale)}</s>
                      )}
                      <span className="w-full text-sm uppercase tracking-wider text-paper-muted">{p.perPerson}</span>
                    </>
                  ) : (
                    <span className="font-head text-3xl font-bold">{p.onRequest}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {dblView.tier === "early" && fullDbl !== null && (
          <p className="mt-4 text-paper-muted">{p.fullFrom.replace("{price}", formatEur(fullDbl, locale))}</p>
        )}

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold uppercase">{p.includedTitle}</h3>
            <ul className="mt-5 space-y-3">
              {p.included.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="font-bold text-flame">+</span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase">{p.extraTitle}</h3>
            <ul className="mt-5 space-y-3">
              {p.extra.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="font-bold text-paper-muted">−</span>
                  {i}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl font-bold uppercase">{p.paymentTitle}</h3>
            <p className="mt-4">{p.payment}</p>
            <p className="mt-3">
              {expedition.deposit !== null && expedition.balanceDueDate !== null ? (
                p.deposit
                  .replace("{deposit}", formatEur(expedition.deposit, locale))
                  .replace("{date}", formatDate(expedition.balanceDueDate, locale))
              ) : (
                <Placeholder label={p.depositPlaceholder} />
              )}
            </p>
          </div>
        </div>
        <TrackLink href="#apply" event="click_cta" params={{ place: "price" }} className="btn btn-flame mt-12">
          {p.cta}
        </TrackLink>
      </div>
    </section>
  );
}
