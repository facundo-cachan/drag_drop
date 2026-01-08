import type { SidebarDataProps } from "@/components/types";

export default [
  {
    id: 1,
    title: "Dashboard",
    items: [
      {
        id: 1,
        name: "Organizations",
        icon: "fa-solid fa-sitemap",
        url: "/backoffice/organizations",
        submenus: [
          { icon: "fa-solid fa-person-circle-plus", title: "Add", url: "/backoffice/organizations/new" },
          { icon: "fa-solid fa-person-circle-question", title: "All", url: "/backoffice/organizations/" },
        ],
      },
    ],
  },
] as unknown as Array<SidebarDataProps>;
