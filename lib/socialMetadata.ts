import type { Metadata } from "next";
import { localizedUrl } from "@/lib/alternates";

const ogLocaleMap: Record<string, string> = {
  en: "en_US",
  sk: "sk_SK",
  cs: "cs_CZ",
  es: "es_ES",
  de: "de_DE",
  fr: "fr_FR",
  pl: "pl_PL",
  pt: "pt_BR",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR",
  ru: "ru_RU",
};

type Options = {
  locale: string;
  path?: string;
  title: string;
  description: string;
  siteName: string;
};

// Link previews. Next.js replaces these objects as a whole instead of merging
// them with the layout, so every page needs the complete set
export function socialMetadata({
  locale,
  path,
  title,
  description,
  siteName,
}: Options): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: localizedUrl(locale, path),
      siteName,
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 800,
          height: 600,
        },
      ],
      locale: ogLocaleMap[locale] || "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image.jpg"],
    },
  };
}
