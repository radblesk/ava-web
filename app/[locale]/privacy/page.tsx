import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { pageAlternates } from "@/lib/alternates";
import { socialMetadata } from "@/lib/socialMetadata";
import type { LocalePageProps } from "@/types/pages";
import { policy } from "@/lib/policy";
import remarkGfm from "remark-gfm";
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
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 dark:text-orange-500"
            >
              {children}
            </a>
          ),
        }}
      >
        {policy}
      </ReactMarkdown>
    </article>
  );
}
