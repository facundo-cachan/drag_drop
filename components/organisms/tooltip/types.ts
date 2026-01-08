import type { ClassName, IconProps } from "@/components/types";
import type { ReactNode } from "react";

export interface TooltipProps {
  icon?: IconProps["name"];
  message: ReactNode | ReactNode[];
  className?: ClassName;
  children?: React.ReactNode;
  position?: "top" | "right" | "bottom" | "left";
  delay?: number;
}
