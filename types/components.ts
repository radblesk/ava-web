export type ButtonProps = {
  title: string;
  url: string;
  symbol: string;
  alt: string;
  disabled?: boolean;
};

export type CompatibilityCardProps = {
  os: string;
  atLaunch?: boolean;
  index: number;
};

export type SectionHeaderProps = {
  text: string;
};

export type LinkButton = {
  key: string;
  symbol: string;
  url: string;
  disabled?: boolean;
};

export type MarkdownProps = {
  children: string;
};
