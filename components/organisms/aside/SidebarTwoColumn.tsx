"use client";

import { usePathname } from "next/navigation";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";

import { Image, Link } from "@/components";
import { useWindowSize } from "@/hooks";

import type { JSX } from "react";
import type { AsideProps } from "@/components/types";

/**
 * @interface MenuIconProps
 * @description Props for the MenuIcon component.
 */
interface MenuIconProps {
  id: string;
  icon: React.ReactNode;
  name: string;
  submenus: { url: string; title: string }[];
  activeMenu: string;
  path: string;
  onSetActiveMenu: (name: string) => void;
  isActive: (submenus: { url: string }[]) => boolean;
}

/**
 * @name MenuIcon
 * @description Renders a single menu icon button in the first column of the sidebar.
 *
 * @param {MenuIconProps} props - The component props.
 * @returns {JSX.Element} The rendered menu icon.
 */
const MenuIcon = ({
  id,
  icon,
  name,
  submenus,
  activeMenu,
  path,
  onSetActiveMenu,
  isActive,
}: MenuIconProps): JSX.Element => {
  const isMenuActive = activeMenu === name;
  const isPathActive = path === name;
  const hasActiveSubmenu = isActive(submenus);
  const shouldHighlight = isMenuActive || isPathActive || hasActiveSubmenu;

  return (
    <li key={id} className="inline-block rounded-xl duration-300">
      <button
        onClick={() => onSetActiveMenu(name)}
        className={`group p-3 rounded-full hover:bg-primary bg-n0 border border-n30 dark:bg-bg3 dark:border-n500 hover:text-n0 duration-300 ${
          shouldHighlight && "bg-primary text-n0 dark:bg-primary"
        }`}
      >
        <span
          className={`text-primary group-hover:text-n0 ${
            shouldHighlight && "!text-n0"
          }`}
        >
          {typeof icon === "string" ? (
            <i
              className={`text-primary group-hover:text-n0 ${
                shouldHighlight && "!text-n0"
              } ${icon}`}
            />
          ) : (
            icon
          )}
        </span>
      </button>
    </li>
  );
};

/**
 * @interface MenuSectionProps
 * @description Props for the MenuSection component.
 */
interface MenuSectionProps {
  id: string;
  title: string;
  items: Array<{
    id: string;
    icon: React.ReactNode;
    name: string;
    submenus: { url: string; title: string }[];
  }>;
  activeMenu: string;
  path: string;
  onSetActiveMenu: (name: string) => void;
  isActive: (submenus: { url: string }[]) => boolean;
}

/**
 * @name MenuSection
 * @description Renders a section of menu icons with a title in the first column.
 *
 * @param {MenuSectionProps} props - The component props.
 * @returns {JSX.Element} The rendered menu section.
 */
const MenuSection = ({
  id,
  title,
  items,
  activeMenu,
  path,
  onSetActiveMenu,
  isActive,
}: MenuSectionProps): JSX.Element => (
  <Fragment key={id}>
    <p className="text-xs font-semibold py-4 lg:py-6 border-t-2 border-dashed border-primary/20">
      {title}
    </p>
    <ul className="mb-5 flex flex-col gap-4 xxxl:gap-6 border-t-2 border-dashed border-primary/20 pt-4 lg:pt-6">
      {items.map(({ id, icon, name, submenus }) =>
        submenus ? (
          <MenuIcon
            key={id}
            id={id}
            icon={icon}
            name={name}
            submenus={submenus}
            activeMenu={activeMenu}
            path={path}
            onSetActiveMenu={onSetActiveMenu}
            isActive={isActive}
          />
        ) : null,
      )}
    </ul>
  </Fragment>
);

/**
 * @interface SubmenuListProps
 * @description Props for the SubmenuList component.
 */
interface SubmenuListProps {
  name: string;
  submenus: { url: string; title: string }[];
  activeMenu: string;
  path: string;
  onSubmenuClick: (name: string) => void;
}

/**
 * @name SubmenuList
 * @description Renders the list of submenu items for an active menu in the second column.
 *
 * @param {SubmenuListProps} props - The component props.
 * @returns {JSX.Element | null} The rendered submenu list or null if not active.
 */
const SubmenuList = ({
  name,
  submenus,
  activeMenu,
  path,
  onSubmenuClick,
}: SubmenuListProps): JSX.Element | null => {
  if (activeMenu !== name) return null;

  return (
    <ul className="pt-4 max-xxl:pt-10">
      {submenus.map(({ title, url }) => (
        <li key={title}>
          <Link
            onClick={() => onSubmenuClick(name)}
            className={`font-medium text-sm lg:text-base block hover:text-primary duration-300 py-2 md:py-3 px-2.5 xxxl:px-6 ${
              path === url && "text-primary"
            }`}
            href={url}
          >
            <span className="pr-1">•</span> {title}
          </Link>
        </li>
      ))}
    </ul>
  );
};

/**
 * @name SidebarTwoColumn
 * @description Renders a two-column sidebar layout. The first column displays main categories as icons,
 * and the second column displays the sub-items for the selected category.
 *
 * @param {AsideProps} props - The component props.
 * @param {Array} props.data - The navigation data to render in the sidebar.
 * @param {Function} props.setSidebar - Function to toggle the sidebar state.
 * @param {boolean} props.sidebarIsOpen - Boolean indicating if the sidebar is currently open.
 * @returns {JSX.Element} The rendered sidebar component.
 */
const SidebarTwoColumn = ({
  data,
  setSidebar,
  sidebarIsOpen,
}: AsideProps): JSX.Element => {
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
   * Check if any submenu item corresponds to the current path.
   *
   * @param {Array<{ url: string }>} submenus - The list of submenus to check.
   * @returns {boolean} True if any submenu url matches the current path.
   */
  const isActive = useCallback(
    (submenus: { url: string }[]): boolean =>
      submenus.some(({ url }) => path == url),
    [path],
  );

  /**
   * Sets the active menu.
   *
   * @param {string} menuName - The name of the menu to set as active.
   */
  const handleSetActiveMenu = useCallback((menuName: string) => {
    setActiveMenu(menuName);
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
    <aside
      className={`w-[280px] xxxl:w-[360px] z-[21] bg-n0 dark:bg-bg3 ${
        sidebarIsOpen
          ? "translate-x-0 visible"
          : "ltr:-translate-x-full rtl:translate-x-full invisible"
      } duration-300 sidebar fixed ltr:left-0 rtl:right-0 h-full top-0`}
      ref={sidebarRef}
    >
      <div className="flex">
        <div className="h-screen shrink-0 bg-primary/5 dark:bg-bg3">
          <div className="p-4 xxxl:p-6 ">
            <div className="flex justify-between items-center">
              <Link
                href="/"
                className="rounded-full p-2 inline-block border-n30 dark:border-n500 bg-n0 dark:bg-bg3"
              >
                <Image
                  width={36}
                  height={36}
                  src="/images/logoicon.png"
                  className="w-full"
                  alt="logo"
                />
              </Link>
            </div>
          </div>
          <div className="overflow-y-auto fixed h-full sidebar-hovered">
            <div className="px-4 xxxl:px-6 pb-20">
              {data?.map(({ id, items, title }) => (
                <MenuSection
                  key={id}
                  id={id}
                  title={title}
                  items={items}
                  activeMenu={activeMenu}
                  path={path}
                  onSetActiveMenu={handleSetActiveMenu}
                  isActive={isActive}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="relative grow h-screen bg-n0 dark:bg-bg4">
          <div className="sticky top-0 bg-n0 dark:bg-bg4 w-full">
            <button
              onClick={() => setSidebar(false)}
              className="xxl:hidden absolute top-3 right-3 z-20"
            >
              <i className="fa-solid fa-xmark text-primary group-hover:text-n0" />
            </button>
            {data?.map(({ items, id }) => (
              <div key={id}>
                {items.map(({ id, name, submenus }) => (
                  <SubmenuList
                    key={id}
                    name={name}
                    submenus={submenus}
                    activeMenu={activeMenu}
                    path={path}
                    onSubmenuClick={handleSubmenuClick}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarTwoColumn;
