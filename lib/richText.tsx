import type { ReactNode } from "react";

// Shared tags for t.rich()
export const richText = {
  highlighted: (chunks: ReactNode) => (
    <span className="font-medium text-zinc-950 dark:text-zinc-50">
      {chunks}
    </span>
  ),
  br: () => <br />,
};
