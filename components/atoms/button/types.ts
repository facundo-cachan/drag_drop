import type {
  ButtonHTMLAttributes,
  DOMAttributes,
  MouseEventHandler,
  ReactNode,
} from "react";
import type { ClassName } from "@/components/types";

export type ButtonProps = Partial<ButtonHTMLAttributes<HTMLButtonElement>> & {
  label?: string;
  children?: string | ReactNode;
  className?: ClassName;
  description?: string;
  styleText?: string;
  loading?: boolean;
  action:
    | DOMAttributes<HTMLButtonElement>["onClick"]
    | MouseEventHandler<HTMLButtonElement>;
};
export type ButtonGProps = ButtonProps | { type?: "option" };
