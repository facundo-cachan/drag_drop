import type { ReactNode } from "react";
import type { ClassName } from "@/components/types";

export interface LabelProps {
  children: ReactNode;
  name: string;
  className?: ClassName;
}
