import type { LinkProps as Props } from "next/link";
import type { HTMLAttributeAnchorTarget, ReactNode } from "react";

import type { ClassName } from "@/components/types";

type LinkProps = Props & {
  as?: "csr" | "ssr" | "prefetch";
  target?: HTMLAttributeAnchorTarget;
  children: ReactNode;
  href: string;
  className?: ClassName;
};

export default LinkProps;
