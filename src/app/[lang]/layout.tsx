import type { Metadata } from "next";
import { Anonymous_Pro, Tektur } from "next/font/google";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { SITE_URL } from "@/lib/site";
import { CookieConsent } from "@/components/CookieConsent";
import { RevealObserver } from "@/components/RevealObserver";
import "../globals.css";

const tektur = Tektur({ variable: "--font-tektur", subsets: ["latin", "latin-ext", "cyrillic"], weight: ["500", "600", "700"] });
const anonymous = Anonymous_Pro({ variable: "--font-anonymous", subsets: ["latin", "latin-ext", "cyrillic"], weight: ["400", "700"] });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { canonical: `/${locale}`, languages: { ru: "/ru", ro: "/ro" } },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: locale === "ro" ? "ro_MD" : "ru_MD",
      type: "website",
      siteName: "Forge Academy",
    },
    icons: { icon: "/img/logo-short.png" },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <html lang={locale} className={`${tektur.variable} ${anonymous.variable} antialiased`}>
      <body className="min-h-dvh">
        {children}
        <CookieConsent dict={dict.cookies} />
        <RevealObserver />
      </body>
    </html>
  );
}
