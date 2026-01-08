import type { JSX, ReactNode } from "react";
import type { Metadata } from "next";

interface RootLayoutProps {
  readonly children: ReactNode;
}

export const metadata: Metadata = {
  title: "Operadores",
  description: "Operadores",
};

export default function LayoutOperadores({
  children,
}: RootLayoutProps): JSX.Element {
  return (<>{children}</>)
}
