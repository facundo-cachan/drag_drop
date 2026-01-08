export { default as LinkNext } from "next/link";

import LinkCSR from "./link-csr";
import LinkSSR from "./link-ssr";
import LinkPrefetch from "./link-prefetch";

import type { JSX } from "react";
import type LinkProps from "./types";

const Link = ({ children, as, ...props }: LinkProps): JSX.Element => {
  switch (as) {
    case "csr":
      return <LinkCSR {...props}>{children}</LinkCSR>;
    case "prefetch":
      return <LinkPrefetch {...props}>{children}</LinkPrefetch>;
    default:
      return <LinkSSR {...props}>{children}</LinkSSR>;
  }
};

export default Link;
