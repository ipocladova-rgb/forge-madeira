import { expedition } from "@/config/expedition";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatEur, getPriceView, isSalesOpen } from "@/lib/price";
import { whatsappLink } from "@/lib/whatsapp";
import { ApplyForm } from "../ApplyForm";

export function Apply({ dict, locale, now }: { dict: Dictionary; locale: Locale; now: Date }) {
  const f = dict.form;
  const open = isSalesOpen(now);
  const priceLabel = (room: "dbl" | "sgl") => {
    const v = getPriceView(room, now);
    return v.current !== null ? `${formatEur(v.current, locale)} ${dict.price.perPerson}` : dict.price.onRequest;
  };
  return (
    <section id="apply" className="bg-ocean">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow">{f.eyebrow}</p>
          <h2 className="rv mt-4 text-[clamp(2.4rem,6vw,4.6rem)] font-bold uppercase leading-[0.95]">
            {open ? f.title : f.closedTitle}
          </h2>
          <p className="mt-6 text-lg text-fg/85">{open ? f.lead : f.closed}</p>
          <div className="mt-10 border-t border-ocean-line pt-6">
            <p className="text-sm text-fg/60">{f.contact}</p>
            <a href={`tel:+${expedition.phone}`} className="mt-2 block font-head text-2xl hover:text-flame">
              {expedition.phoneDisplay}
            </a>
          </div>
        </div>
        {open ? (
          <ApplyForm
            dict={f}
            locale={locale}
            rooms={[
              { value: "dbl", label: dict.price.dbl, price: priceLabel("dbl") },
              { value: "sgl", label: dict.price.sgl, price: priceLabel("sgl") },
            ]}
          />
        ) : (
          <a href={whatsappLink(f.closedTitle)} className="btn btn-flame self-start">
            {f.whatsapp}
          </a>
        )}
      </div>
    </section>
  );
}
