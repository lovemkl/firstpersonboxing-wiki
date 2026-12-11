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
  const canonical = localizePath("/about", locale);
  return {
    title: "About | First Person Boxing Games",
    description: "Learn about this independent fan wiki, its community contributors, and its informational game guides.",
    alternates: {
      canonical,
      languages: languageAlternates("/about"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>First Person Boxing Games is an independent fan-built hub covering first person boxing games on PC and in VR — the game library ranked, genre guides, VR deep dives and fight-winning tips.</p>
      <p>From realistic sims like Shuruka Boxing to life-sim journeys like Rising Spirit, arcade classics like Beast Boxing Turbo and full-contact VR boxing, every game that puts you inside the gloves gets tracked here.</p>
    </LegalPage>
  );
}
