"use client";

import { useState } from "react";
import { LinkNext } from ".";

import type { JSX } from "react";
import type LinkProps from "./types";

const LinkPrefetch = ({ href, children }: LinkProps): JSX.Element => {
  const [active, setActive] = useState(false);

  return (
    <LinkNext
      href={href}
      prefetch={active}
      onMouseEnter={() => setActive(true)}
    >
      {children}
    </LinkNext>
  );
};

export default LinkPrefetch;
