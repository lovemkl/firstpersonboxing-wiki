import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

function localizePath(path: string, locale: string): string {
  return locale === routing.defaultLocale && true ? path : `/${locale}${path}`;
}

function languageAlternates(path: string): Record<string, string> {
  const base = "https://firstpersonboxing.xyz";
  return { ...Object.fromEntries(routing.locales.map((locale) => [locale, base + localizePath(path, locale)])), "x-default": base + localizePath(path, routing.defaultLocale) };
} 

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const canonical = localizePath("/copyright", locale);
  return {
    title: "Copyright | First Person Boxing Games",
    description: "Read the ownership notice for game content and related media, this wiki's unofficial status, and how to raise a rights concern.",
    alternates: {
      canonical,
      languages: languageAlternates("/copyright"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function CopyrightPage() {
  return (
    <LegalPage title="Copyright">
      <p>All games covered on this site — including their logos, characters, and media — are the property of their respective developers and publishers. All trademarks belong to their respective owners.</p>
      <p>This clone is a non-official fan wiki implementation for educational and guide presentation purposes.</p>
      <p>If you own rights to content displayed here and have a concern, please contact the site operator for review.</p>
    </LegalPage>
  );
}
