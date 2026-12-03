import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getPageNow } from "@/lib/now";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Manifest } from "@/components/sections/Manifest";
import { Trigger } from "@/components/sections/Trigger";
import { Route } from "@/components/sections/Route";
import { Days } from "@/components/sections/Days";
import { Author } from "@/components/sections/Author";
import { Stay } from "@/components/sections/Stay";
import { Price } from "@/components/sections/Price";
import { Prep } from "@/components/sections/Prep";
import { About } from "@/components/sections/About";
import { Apply } from "@/components/sections/Apply";
import { Footer } from "@/components/sections/Footer";

export default async function Page() {
  const [dict, locale, nowMs] = await Promise.all([getDictionary(), getLocale(), getPageNow()]);
  const now = new Date(nowMs);
  return (
    <>
      <Header dict={dict} locale={locale} />
      <main>
        <Hero dict={dict} locale={locale} now={now} />
        <Manifest dict={dict} />
        <Trigger dict={dict} />
        <Route dict={dict} />
        <Days dict={dict} />
        <Author dict={dict} />
        <Stay dict={dict} />
        <Price dict={dict} locale={locale} now={now} />
        <Prep dict={dict} />
        <About dict={dict} />
        <Apply dict={dict} locale={locale} now={now} />
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  );
}
