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
  const canonical = localizePath("/terms-of-service", locale);
  return {
    title: "Terms of Service | First Person Boxing Games",
    description: "Review the terms for using this independent fan wiki, verifying game information, and avoiding misuse or unauthorized access.",
    alternates: {
      canonical,
      languages: languageAlternates("/terms-of-service"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service">
      <p>This site is an independent fan-made guide hub. Content is provided for informational and entertainment purposes only.</p>
      <p>Game lineups, prices, features, and update details may change without notice. Always verify important information on official store pages or through official channels.</p>
      <p>By using this site, you agree not to misuse it, attempt unauthorized access, or present this fan hub as an official property of any game studio or publisher.</p>
    </LegalPage>
  );
}
