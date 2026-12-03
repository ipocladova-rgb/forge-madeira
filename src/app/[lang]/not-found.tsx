import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function NotFound() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-32 text-center">
      <h1 className="text-4xl font-bold uppercase">{dict.notFound.heading}</h1>
      <Link href={`/${locale}`} className="btn btn-line mt-8">
        {dict.notFound.back}
      </Link>
    </main>
  );
}
