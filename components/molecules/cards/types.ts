import { StaticImport } from "next/dist/shared/lib/get-img-props";

export interface CardProps {
  subtitle?: string;
  title: string;
  image: string | StaticImport;
  footer?: string;
}
