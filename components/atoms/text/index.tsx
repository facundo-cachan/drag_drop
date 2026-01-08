import { createElement } from "react";

import type { JSX } from "react";
import type { TextProps } from "@/components/types";

const View = ({ children, type = "span", ...props }: TextProps): JSX.Element =>
  createElement(type, props, children);

export default View;
