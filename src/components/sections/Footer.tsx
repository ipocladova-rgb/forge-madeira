import Link from "next/link";
import { expedition } from "@/config/expedition";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Logo } from "../Logo";
import { CookieSettingsButton } from "../CookieConsent";

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center">
        <Logo className="w-28 text-fg" />
        <a href={`tel:+${expedition.phone}`} className="hover:text-flame">
          {expedition.phoneDisplay}
        </a>
        <span className="sm:mr-auto">{dict.footer.rights}</span>
        <Link href={`/${locale}/privacy`} className="hover:text-flame">
          {dict.footer.privacy}
        </Link>
        <CookieSettingsButton label={dict.footer.cookies} />
      </div>
    </footer>
  );
}
