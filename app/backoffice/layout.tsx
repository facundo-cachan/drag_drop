"use client";

import { useEffect, useMemo, useState } from "react";

import type { JSX } from "react";

import { useLayout } from "@/providers";
import { useWindowSize } from "@/hooks";
import { SidebarHovered, SidebarVertical } from "@/components";

import sidebarData from "@/mocks/menu";

import type { LayoutType } from "@/providers";

/**
 * @description Props for the BackOfficeLayout component
 * @interface BackOfficeLayoutProps
 * @property {React.ReactNode} children - Child components to render within the layout
 */
interface BackOfficeLayoutProps {
  readonly children: React.ReactNode;
}

/**
 * Breakpoint constant for responsive sidebar behavior
 */
const SIDEBAR_BREAKPOINT = 1400;

/**
 * @description Layout component for the backoffice section
 * Manages sidebar visibility and layout variations based on screen size and user preferences
 *
 * @component
 * @example
 * ```tsx
 * <BackOfficeLayout>
 *   <YourContent />
 * </BackOfficeLayout>
 * ```
 *
 * @param {BackOfficeLayoutProps} props - Component props
 * @returns {JSX.Element} The backoffice layout structure
 */
export default function BackOfficeLayout({
  children,
}: BackOfficeLayoutProps): JSX.Element {
  const { layout } = useLayout();
  const { windowSize } = useWindowSize();
  const [sidebarIsOpen, setSidebarIsOpen] = useState(false);

  /**
   * Determine if the current layout should use vertical sidebar
   */
  const isVerticalLayout = useMemo(() => layout === "Vertical", [layout]);

  /**
   * Determine if the current layout should use horizontal layout
   */
  const isHorizontalLayout = useMemo(() => layout === "Horizontal", [layout]);

  /**
   * Determine if the screen is in desktop mode
   */
  const isDesktop = useMemo(
    () => (windowSize ?? 0) > SIDEBAR_BREAKPOINT,
    [windowSize],
  );

  /**
   * Calculate main content classes based on layout and sidebar state
   */
  const mainClasses = useMemo(() => {
    const baseClasses =
      "pt-[72px] md:pt-20 xl:pt-[98px] transition-all duration-500";
    const layoutClasses: Record<LayoutType, string> = {
      Vertical: sidebarIsOpen
        ? "ltr:xxl:ml-[280px] ltr:xxxl:ml-[336px] rtl:xxl:mr-[280px] rtl:xxxl:mr-[336px]"
        : "",
      "Two Column": sidebarIsOpen
        ? "ltr:xxl:ml-[280px] ltr:xxxl:ml-[360px] rtl:xxl:mr-[280px] rtl:xxxl:mr-[360px]"
        : "",
      Hovered: sidebarIsOpen ? "ltr:xxl:ml-20 rtl:xxl:mr-20" : "",
      Horizontal: isDesktop ? "!pt-[172px]" : "",
    };

    return `${baseClasses} ${layoutClasses[layout] || ""} px-4`.trim();
  }, [layout, sidebarIsOpen, isDesktop]);

  /**
   * Calculate container classes based on layout
   */
  const containerClasses = useMemo(() => {
    const baseClasses = "px-3 sm:px-4 xxxl:px-6 py-6 lg:py-8 duration-300";
    const horizontalClasses = isHorizontalLayout
      ? "max-w-[1700px] mx-auto xxl:px-3"
      : "";

    return `${baseClasses} ${horizontalClasses}`.trim();
  }, [isHorizontalLayout]);

  /**
   * Handle sidebar visibility based on window resize
   */
  useEffect(() => {
    const handleResize = () => {
      const shouldOpen = window.innerWidth > SIDEBAR_BREAKPOINT;
      if (shouldOpen !== sidebarIsOpen) {
        setSidebarIsOpen(shouldOpen);
      }
    };

    // Initialize sidebar state on mount
    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [sidebarIsOpen]);

  return (
    <>
      {isVerticalLayout ? (
        <SidebarVertical
          data={sidebarData}
          sidebarIsOpen={sidebarIsOpen}
          setSidebar={setSidebarIsOpen}
        />
      ) : (
        <SidebarHovered
          data={sidebarData}
          sidebarIsOpen={sidebarIsOpen}
          setSidebar={setSidebarIsOpen}
        />
      )}

      <main className={mainClasses}>
        <div className={containerClasses}>{children}</div>
        {/* <Footer /> */}
        {/* <Customizer /> */}
      </main>
    </>
  );
}
