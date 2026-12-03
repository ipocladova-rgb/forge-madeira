import type { Metadata } from "next";
import Link from "next/link";
import { privacy } from "@/content/privacy";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: `${dict.privacy.title} — Forge Academy`, robots: { index: false } };
}

export default async function PrivacyPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const doc = privacy[locale];
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <Link href={`/${locale}`} className="text-sm text-muted hover:text-flame">
        {dict.privacy.back}
      </Link>
      <h1 className="mt-8 text-4xl font-bold uppercase sm:text-5xl">{dict.privacy.title}</h1>
      <p className="mt-4 text-sm text-muted">{doc.updated}</p>
      {doc.sections.map((s) => (
        <section key={s.h} className="mt-10">
          <h2 className="text-xl font-bold uppercase text-flame">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-3 leading-relaxed text-fg/85">{t}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
