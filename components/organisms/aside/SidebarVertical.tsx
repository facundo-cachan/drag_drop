"use client";

import { usePathname } from "next/navigation";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";

import { useWindowSize } from "@/hooks";
import { useLayout } from "@/providers";
import { AnimateHeight, Button, Icon, Image, Link, Text, View } from "@/components";

import type { JSX } from "react";
import type { AsideProps, MenuItemProps, SidebarDataProps } from "@/components/types";

/**
 * @name MenuItem
 * @description Renders a single menu item with its submenus.
 *
 * @param {Object} props - Component props.
 * @returns {JSX.Element} The rendered menu item.
 */
const MenuItem = ({
  icon,
  name,
  submenus,
  activeMenu,
  path,
  handleToggleMenu,
  handleSubmenuClick,
}: MenuItemProps): JSX.Element => {
  const { t } = useLayout();
  const isOpen = activeMenu === name;
  const isSubActive = submenus.some(({ url }) => path === url);

  return (
    <View type="li" className="relative rounded-xl bg-primary/5 dark:bg-bg3 border">
      <Button action={() => handleToggleMenu(name)}
        className={`px-4 w-full group flex justify-between items-center xxxl:px-6 py-2.5 lg:py-3 rounded-xl xxxl:rounded-2xl hover:bg-primary hover:text-n0 duration-300 ${isOpen && "bg-primary text-n0"} ${path === name && "bg-primary text-n0"} ${isSubActive && "bg-primary text-n0"}`}
      >
        <View className="flex items-center gap-2">
          <View className={`text-primary group-hover:text-n0 ${isOpen && " !text-n0"} ${isSubActive && " !text-n0"}`}>
            <Icon name={icon} />
            <Text className="text-sm lg:text-base font-medium ml-2">{t(name)}</Text>
          </View>
        </View>
        <Icon name="chevron-down" className={`duration-300 w-5 h-5 lg:w-6 lg:h-6 rtl:rotate-180 transition-transform ${isOpen && "ltr:rotate-90 rtl:rotate-90"}`} />
      </Button>
      <AnimateHeight height={isOpen ? "auto" : 0}>
        <View type="ul" className={`px-3 4xl:px-5 py-3`}>
          {submenus.map(({ title, url }) => (
            <View type="li" key={title.replaceAll(" ", "_")} className="hover:text-blue-600/100 dark:hover:text-sky-400/100">
              <Link href={url} onClick={() => handleSubmenuClick(name)} className={`font-medium block py-2.5 md:py-3 text-sm lg:text-base hover:text-primary duration-300 capitalize px-3 xxxl:px-6 ${path === url && "text-primary"}`}>
                <Icon name={icon} />
                <Text className="ml-2">{t(title)}</Text>
              </Link>
            </View>
          ))}
        </View>
      </AnimateHeight>
    </View>
  );
};

/**
 * @name SidebarVertical
 * @description Renders a vertical sidebar layout. This is the default sidebar for mobile and desktop screens.
 *
 * @param {AsideProps} props - The component props.
 * @param {Array} props.data - The navigation data to render in the sidebar.
 * @param {Function} props.setSidebar - Function to toggle the sidebar state.
 * @param {boolean} props.sidebarIsOpen - Boolean indicating if the sidebar is currently open.
 * @returns {JSX.Element} The rendered sidebar component.
 */
const SidebarVertical = ({
  data,
  setSidebar,
  sidebarIsOpen,
}: AsideProps): JSX.Element => {
  const { t } = useLayout();
  const path = usePathname();
  const { windowSize } = useWindowSize();
  const [activeMenu, setActiveMenu] = useState("");
  const sidebarRef = useRef<HTMLDivElement | null>(null);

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
    <View type="aside" ref={sidebarRef}
      className={`shadow-sm z-[21] ${sidebarIsOpen
        ? "translate-x-0 visible"
        : "ltr:-translate-x-full rtl:translate-x-full invisible"
        } sidebar fixed ltr:left-0 rtl:right-0 h-full top-2`}
    >
      <View className="px-4 xxl:px-6 xxxl:px-[30px]">
        <View className="flex justify-between items-center align-center">
          <Link href="/">
            <Image width={50} height={50} src="/icons/icon-96x96.png" alt="logo" />
          </Link>
          <Button action={() => setSidebar(false)} className="xxl:hidden">
            <Icon name="xmark" className="w-5 h-5 lg:w-6 lg:h-6 rtl:rotate-180 transition-transform" />
          </Button>
        </View>
      </View>
      <View className="overflow-y-auto fixed right-0 left-0 h-full">
        {data && (
          <View className="px-4 xxl:px-6 xxxl:px-8">
            {data?.map((section, index: number) => (
              <Fragment key={section.id}>
                <Text type="p" className={`text-xs font-semibold py-4 lg:py-6 ${index > 0 ? "border-t-2 border-dashed border-primary/20" : ""}`}>
                  {t(section.title)}
                </Text>
                <View type="ul" className="mb-5 flex flex-col gap-2">
                  {section.items.map((item) =>
                    item.url ? (
                      <Link key={item.id} href={item.url} onClick={() => handleSubmenuClick(item.name)} className="px-4 xxl:px-6 xxxl:px-8 w-full">
                        <Icon name={item.icon || "circle-chevron-right"} />
                        <Text className="ml-2">{t(item.name)}</Text>
                      </Link>
                    ) : (
                      item.submenus && (
                        <MenuItem key={item.id} {...item} activeMenu={activeMenu} path={path} handleToggleMenu={handleToggleMenu} handleSubmenuClick={handleSubmenuClick} />
                      )
                    ),
                  )}
                </View>
              </Fragment>
            ))}
          </View>
        )}
        <View className="px-4 xxl:px-6 xxxl:px-8">
          <Link
            href="/signOut"
            className="px-4 w-full group flex justify-between items-center xxxl:px-6 py-2.5 lg:py-3 rounded-2xl hover:bg-primary hover:text-n0 duration-300 cursor-pointer border border-n30 dark:border-n500"
          >
            <Icon name="power-off" />
            <Text>{t("signOff")}</Text>
          </Link>
        </View>
      </View>
    </View>
  );
};

export default SidebarVertical;
