import type { ClassName } from "@/components/types";
import type { ReactNode } from "react";

type CollapsibleProps = {
  children: ReactNode | ReactNode[];
  className?: ClassName;
  label?: string;
  iconRight?: string;
  iconLeft?: string;
};

export default CollapsibleProps;
