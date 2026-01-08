import { createElement } from "react";

import type { JSX } from "react";
import type { ViewProps } from "@/components/types";

const View = ({ children, type = "div", ...props }: ViewProps): JSX.Element =>
  createElement(type, props, children);

export default View;
