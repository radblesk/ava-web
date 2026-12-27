import type { ReactNode } from "react";

export type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export type LocaleLayoutProps = LocalePageProps & {
  children: ReactNode;
};
