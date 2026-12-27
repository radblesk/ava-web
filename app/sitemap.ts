import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageUrls, localizedUrl } from "@/lib/alternates";

const pages = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "/release-notes", changeFrequency: "weekly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority }) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
