"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

// Each language is listed under its own name, so visitors can always find theirs
const languageNames: Record<Locale, string> = {
  en: "English",
  cs: "Čeština",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  ja: "日本語",
  ko: "한국어",
  pl: "Polski",
  pt: "Português",
  ru: "Русский",
  sk: "Slovenčina",
  zh: "中文",
};

export default function LanguageSwitcher() {
  const t = useTranslations("homepage.footer");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="relative">
      <select
        aria-label={t("language")}
        value={locale}
        onChange={(event) =>
          router.replace(pathname, {
            locale: event.target.value as Locale,
            scroll: false,
          })
        }
        className="bg-background field-sizing-content cursor-pointer appearance-none rounded-full border border-zinc-400 py-1.5 pr-9 pl-4 transition-colors hover:border-orange-600 dark:border-zinc-600 dark:hover:border-orange-500"
      >
        {routing.locales.map((code) => (
          <option key={code} value={code} lang={code}>
            {languageNames[code]}
          </option>
        ))}
      </select>
      {/* Custom chevron, the native one can't be moved away from the edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-1/2 right-3.5 size-3 -translate-y-1/2"
      >
        <path d="M2.5 4.5 6 8l3.5-3.5" />
      </svg>
    </div>
  );
}
