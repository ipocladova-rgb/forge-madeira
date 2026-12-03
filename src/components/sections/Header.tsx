import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Logo } from "../Logo";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { TrackLink } from "../TrackClick";

export function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const links = [
    ["#program", dict.nav.program],
    ["#author", dict.nav.author],
    ["#stay", dict.nav.stay],
    ["#price", dict.nav.price],
  ] as const;
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-coal/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
        <a href="#top" aria-label={dict.nav.home} className="mr-auto flex text-fg">
          <Logo className="w-24 sm:w-32" />
        </a>
        <nav aria-label={dict.nav.label} className="hidden gap-6 lg:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-xs uppercase tracking-widest text-muted transition-colors hover:text-flame">
              {label}
            </a>
          ))}
        </nav>
        <LanguageSwitcher current={locale} label={dict.nav.lang} />
        <TrackLink href="#apply" event="click_cta" params={{ place: "header" }} className="btn btn-flame btn-sm">
          {dict.nav.cta}
        </TrackLink>
      </div>
    </header>
  );
}
