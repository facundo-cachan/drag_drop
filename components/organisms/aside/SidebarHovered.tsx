"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, Fragment } from "react";

import { useLayout } from "@/providers";
import { useWindowSize } from "@/hooks";
import { ButtonIcon, Image, Link, Text, View } from "@/components";

import type { JSX } from "react";
import type { AsideProps } from "@/components/types";

/**
 * @name SidebarHovered
 * @description Renders a sidebar that expands on hover. This layout is useful for maximizing screen real estate while keeping navigation accessible.
 * It handles responsive behavior, closing on small screens when clicking outside.
 *
 * @param {AsideProps} props - The component props.
 * @param {Array} props.data - The navigation data to render in the sidebar.
 * @param {Function} props.setSidebar - Function to toggle the sidebar state.
 * @param {boolean} props.sidebarIsOpen - Boolean indicating if the sidebar is currently open.
 * @returns {JSX.Element} The rendered sidebar component.
 */
const SidebarHovered = ({
  data,
  setSidebar,
  sidebarIsOpen,
}: AsideProps): JSX.Element => {
  const t = useLayout();
  const path = usePathname();
  const { windowSize } = useWindowSize();
  const [activeMenu, setActiveMenu] = useState("");
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  /**
   * Check if any submenu item corresponds to the current path.
   *
   * @param {Array<{ url: string }>} submenus - The list of submenus to check.
   * @returns {boolean} True if any submenu url matches the current path.
   */
  const isActive = (submenus: { url: string }[]): boolean =>
    submenus.some(({ url }) => path == url);

  /**
   * Handles clicks outside the sidebar to close it on smaller screens.
   *
   * @param {MouseEvent} event - The mouse event.
   */
  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      const currentWindowSize = window.innerWidth;

      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        if (currentWindowSize < 1400) {
          setSidebar(false);
        }
      }
    },
    [setSidebar],
  );

  /**
   * Find and set the active menu based on the current path.
   * Iterates through all menu items and their submenus to find a match.
   */
  useEffect(() => {
    if (!data) return;

    // Helper function to find matching menu name for current path
    const findActiveMenuName = (): string | null => {
      for (const section of data) {
        for (const item of section.items) {
          const hasMatchingSubmenu = item.submenus.some(
            (submenu) => submenu.url === path,
          );
          if (hasMatchingSubmenu) {
            return item.name;
          }
        }
      }
      return null;
    };

    const activeMenuName = findActiveMenuName();
    if (activeMenuName) {
      setTimeout(() => setActiveMenu(activeMenuName), 0);
    }
  }, [data, path]);

  /**
   * Toggles the active menu state.
   *
   * @param {string} menuName - The name of the menu to toggle.
   */
  const handleToggleMenu = useCallback((menuName: string) => {
    setActiveMenu((prev) => (prev === menuName ? "" : menuName));
  }, []);

  /**
   * Handles submenu item click.
   *
   * @param {string} menuName - The name of the parent menu.
   */
  const handleSubmenuClick = useCallback(
    (menuName: string) => {
      setActiveMenu(menuName);
      if (windowSize! < 1400) {
        setSidebar(!sidebarIsOpen);
      }
    },
    [windowSize, sidebarIsOpen, setSidebar],
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  return (
    <View type="aside"
      ref={sidebarRef}
      className={`xxl:w-20 group max-xxl:w-[320px] hover:xxl:w-[336px] z-[90] ${sidebarIsOpen
          ? "translate-x-0 visible"
          : "ltr:-translate-x-full rtl:translate-x-full invisible"
        } fixed ltr:left-0 rtl:right-0 shadow-lg h-full bg-n0 dark:bg-bg4 top-0`}
    >
      <View className={`p-4 group-hover:lg:p-6 group-hover:xxl:p-[30px]`}>
        <View className="flex justify-between xxl:justify-center group-hover:justify-between items-center">
          <Link href="/">
            <Image
              width={50}
              height={50}
              src="/icons/icon-96x96.png"
              alt="logo"
              className="xxl:hidden group-hover:xxl:block"
            />
            <Image
              width={36}
              height={36}
              src="/icons/icon-48x48.png"
              alt="logo"
              className="hidden xxl:block group-hover:hidden"
            />
          </Link>
          <button onClick={() => setSidebar(false)} className="xxl:hidden">
            <i className="fa-solid fa-bars text-xl" />
          </button>
        </View>
      </View>
      <View className="overflow-y-auto fixed right-0 left-0 h-full sidebar-hovered">
        <View className="px-4 group-hover:lg:px-6 group-hover:xxl:px-8 pb-24">
          {data?.map(({ id, items, title }) => (
            <Fragment key={id}>
              <p className="text-xs font-semibold py-3 group-hover:xxl:py-6 border-t-2 border-dashed border-primary/20">
                <span className="hidden group-hover:block">{title}</span>
              </p>
              <View type="ul" className="mb-5 flex flex-col gap-2 ">
                {items.map(
                  ({ id, icon, name, submenus }) =>
                    submenus && (
                      <View type="li" key={id}
                        className={`relative ${activeMenu == name &&
                          "bg-primary/5 dark:bg-bg3 rounded-xl xxl:rounded-full group-hover:rounded-xl"
                          }`}
                      >
                        <ButtonIcon
                          iconLeft={{ name: icon }}
                          action={() => handleToggleMenu(name)}
                          className={`max-lg:px-4 max-xxl:px-6 max-xxl:w-full max-xxl:py-3 group-hover:w-full group/btn xxl:bg-primary/5 group-hover:bg-n0 dark:group-hover:bg-bg4 group-hover:border-none xxl:border xxl:border-n30 xxl:dark:border-n500 flex max-xxl:justify-between group-hover:justify-between xxl:h-12 justify-center xxl:w-12 items-center group-hover:lg:px-6 py-2 group-hover:lg:py-3 max-xxl:rounded-2xl xxl:rounded-full group-hover:rounded-2xl hover:!bg-primary hover:text-n0 ${activeMenu == name && "!bg-primary text-n0"} ${path == name && "!bg-primary text-n0"} ${isActive(submenus) && "!bg-primary text-n0"}`}
                        >
                          <span className="flex items-center max-xl:gap-2 group-hover:gap-2">
                            <span className={`text-primary group-hover/btn:text-n0  ${activeMenu == name && " !text-n0"} ${isActive(submenus) && " !text-n0"}`}>
                              <i className={`fa-solid fa-${icon}`} />
                            </span>
                            <span className="font-medium xxl:hidden group-hover:block">
                              {name}
                            </span>
                          </span>
                          <i
                            className={`fa-solid fa-chevron-right xxl:hidden rtl:rotate-180 group-hover:block ${activeMenu == name &&
                              "ltr:rotate-90 rtl:rotate-90"
                              }`}
                          />
                        </ButtonIcon>
                        {/* <AnimateHeight height={activeMenu == name ? "auto" : 0}>
                          <ul
                            className={`px-4 xxl:px-5 py-3 xxl:hidden group-hover:block`}
                          >
                            {submenus.map(({ title, url }) => (
                              <li
                                onClick={() => handleSubmenuClick(name)}
                                key={title}
                              >
                                <Link
                                  className={`font-medium block text-sm lg:text-base py-2 md:py-3 px-6 ${path == url && "text-primary"
                                    }`}
                                  href={url}
                                >
                                  <span className="pr-1">•</span> {title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </AnimateHeight> */}
                      </View>
                    ),
                )}
              </View>
            </Fragment>
          ))}
        </View>
      </View>
    </View>
  );
};

export default SidebarHovered;
