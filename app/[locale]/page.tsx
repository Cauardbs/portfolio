import { notFound } from "next/navigation";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getDictionary, hasLocale, type Locale } from "./dictionaries";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const typedLocale: Locale = locale;
  const dict = await getDictionary(typedLocale);

  return (
    <>
      <Navbar locale={typedLocale} dict={dict} />
      <main id="main" className="flex-1">
        <section className="mx-auto flex w-full max-w-5xl flex-col items-start justify-center gap-8 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {dict.hero.available}
          </p>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            {dict.hero.name}
          </h1>
          <p className="font-mono text-sm text-muted-foreground sm:text-base">
            {dict.hero.title}
          </p>
          <p className="max-w-2xl text-lg text-foreground/80 sm:text-xl">
            {dict.hero.pitch}
          </p>
        </section>
      </main>
      <Footer dict={dict} />
    </>
  );
}
