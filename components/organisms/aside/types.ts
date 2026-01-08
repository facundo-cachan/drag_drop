import type { Dispatch, SetStateAction } from "react";
import type { IconProps } from "@/components/types";

export interface SidebarDataProps {
  id: string;
  title: string;
  items: {
    id: string;
    name: string;
    icon: IconProps["name"];
    url?: string;
    submenus: {
      title: string;
      url: string;
    }[];
  }[];
}
export interface AsideProps {
  data: Array<SidebarDataProps>;
  setSidebar: Dispatch<SetStateAction<boolean>>;
  sidebarIsOpen: boolean;
}
export interface MenuItemProps {
  icon: IconProps["name"];
  name: string;
  submenus: { title: string; url: string }[];
  activeMenu: string;
  path: string;
  handleToggleMenu: (name: string) => void;
  handleSubmenuClick: (name: string) => void;
}