import type { OptionHTMLAttributes, SelectHTMLAttributes } from "react";

export interface OptionProps
  extends Omit<OptionHTMLAttributes<HTMLOptionElement>, "value"> {
  value: string | number;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  styleText?: string;
  placeholder?: string;
  options:
  | OptionProps[]
  | Array<{
    label: string;
    options: OptionProps[];
  }>;
}
