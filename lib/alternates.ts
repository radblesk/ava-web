import { routing } from "@/i18n/routing";

export const siteUrl = "https://ava.radobley.com";

// English is served without a prefix, e.g. /privacy and /sk/privacy
export function localizedUrl(locale: string, path: string = ""): string {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${siteUrl}${prefix}${path}`;
}

// Every language version of a page, used by both page metadata and sitemap
export function languageUrls(path: string = ""): Record<string, string> {
  return {
    "x-default": localizedUrl(routing.defaultLocale, path),
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, localizedUrl(locale, path)]),
    ),
  };
}

export function pageAlternates(locale: string, path: string = "") {
  return {
    canonical: localizedUrl(locale, path),
    languages: languageUrls(path),
  };
}
