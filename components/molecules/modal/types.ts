import type { ReactNode } from "react";

import type { ClassName } from "@/components/types";

export type ModalProps = {
  title: string;
  description?: string;
  isOpen?: boolean;
  className?: ClassName;
  children?: ReactNode | ReactNode[];
  onClose?: () => void;
};
