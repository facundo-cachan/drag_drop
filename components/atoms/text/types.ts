import type { ReactNode } from "react";
import type { ClassName } from "@/components/types";

export type TextPropsType =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "i"
  | "p"
  | "pre"
  | "label"
  | "legend"
  | "span"
  | "sup"
  | "textarea"
  | "progress";

export interface TextProps {
  htmlFor?: string;
  children: string | ReactNode;
  className?: ClassName;
  id?: string;
  type?: TextPropsType;
}
