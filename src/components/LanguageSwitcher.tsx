"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { LOCALE_COOKIE } from "@/i18n/negotiate";

/** Переключает язык на той же странице и сохраняет позицию (якорь). */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const router = useRouter();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-xs font-bold">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest ? `/${rest}` : ""}`}
          hrefLang={l}
          onClick={(e) => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
            if (window.location.hash) {
              e.preventDefault();
              router.push(`/${l}${rest ? `/${rest}` : ""}${window.location.hash}`);
            }
          }}
          aria-current={l === current ? "true" : undefined}
          className={
            l === current
              ? "bg-flame px-2 py-1 text-coal"
              : "px-2 py-1 text-muted hover:text-fg"
          }
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
