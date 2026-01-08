import { LinkNext } from ".";
// import { useNavigator } from "@repo/providers/navigator";

import type { JSX } from "react";
import type LinkProps from "./types";

const LinkCSR = ({ children, className, ...props }: LinkProps): JSX.Element => {
  // const { navigate } = useNavigator();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // navigate(props.href.toString());
  };

  return (
    <LinkNext
      {...props}
      className={Array.isArray(className) ? className.join(" ") : className}
      rel="noopener noreferrer"
      onClick={handleClick}
    >
      {children}
    </LinkNext>
  );
};

export default LinkCSR;
