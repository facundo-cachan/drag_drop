import type { ClassName } from "@/components/types";

export enum IconSizes {
  xs = "Extra Small",
  sm = "Small",
  md = "Medium",
  lg = "Large",
  xl = "Extra Large",
  "2xl" = "Extra Extra Large",
  "3xl" = "Bigger",
  "4xl" = "Biggest",
}
export enum IconSources {
  fa = 0, // Fontawesome
  bx = 1, // Boxicons
}
export enum IconTypes {
  solid = 0,
  logo = 1,
  brands = 2,
  regular = 3,
}
export type IconProps = {
  className?: ClassName;
  name: string;
  size?: keyof typeof IconSizes;
};
