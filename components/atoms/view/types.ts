import type { ClassName } from "@/components/types";
import type {
  AriaRole,
  ChangeEvent,
  CSSProperties,
  FormEventHandler,
  HTMLAttributes,
  ReactNode,
  RefObject,
} from "react";

type ViewPropsType =
  | "article"
  | "aside"
  | "datalist"
  | "details"
  | "dialog"
  | "div"
  | "footer"
  | "form"
  | "header"
  | "li"
  | "main"
  | "menu"
  | "nav"
  | "ol"
  | "optgroup"
  | "option"
  | "section"
  | "select"
  | "summary"
  | "table"
  | "tbody"
  | "td"
  | "th"
  | "thead"
  | "tr"
  | "ul";
type NewsHTMLAttributes = {
  onSubmit?: FormEventHandler<never>;
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
  // NOTE: used in option elements, should be string | number
  value?: string | number;
  closedby?: string;
  open?: boolean;
  multiple?: boolean;
  label?: string;
};

export interface ViewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onSubmit'>, NewsHTMLAttributes {
  children?: ReactNode | Array<ReactNode>;
  className?: ClassName;
  id?: string;
  ref?: RefObject<unknown>;
  role?: AriaRole;
  style?: CSSProperties;
  type?: ViewPropsType;
  disabled?: boolean;
}
