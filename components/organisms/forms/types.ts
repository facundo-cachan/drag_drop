import type { ReactNode } from "react";

import type {
  ButtonIconProps,
  ImageProps,
  InputProps,
} from "@/components/types";

export interface FormProps {
  action: (data: FormData) => void;
  children?: ReactNode;
  className?: string;
  description?: string;
  id: string;
  image?: ImageProps;
  inputs: {
    className?: string;
    data: Array<InputProps>;
  };
  submit?: Omit<ButtonIconProps, "action">;
  title?: string;
}
