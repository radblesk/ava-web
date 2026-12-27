import type { Metadata } from "next";
import Markdown from "@/components/Markdown";
import { pageAlternates } from "@/lib/alternates";
import { socialMetadata } from "@/lib/socialMetadata";
import type { LocalePageProps } from "@/types/pages";
import { policy } from "@/lib/policy";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const title = t("privacy.title");
  const description = t("privacy.description");

  return {
    title,
    description,
    alternates: pageAlternates(locale, "/privacy"),
    ...socialMetadata({
      locale,
      path: "/privacy",
      title: `${title} | Ava`,
      description,
      siteName: t("metadata.title"),
    }),
  };
}

export default async function Page() {
  return (
    <article className="prose safe-inset-container dark:prose-invert mx-auto max-w-6xl py-10">
      <Markdown>{policy}</Markdown>
    </article>
  );
}
