import { LinkNext } from ".";

import type LinkProps from "./types";

const LinkSSR = ({ children, target, className, ...props }: LinkProps) => (
  <LinkNext
    {...props}
    className={Array.isArray(className) ? className.join(" ") : className}
    target={target || "_self"}
  >
    {children}
  </LinkNext>
);

export default LinkSSR;
