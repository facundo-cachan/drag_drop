"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useI18N } from "@/providers";
import { initialModalState, LayoutContext } from "./LayoutContext";
import { detectTypeOfString } from "@/utils/typeof";
import { Nav } from "@/components";

import type { JSX, ReactNode } from "react";
import type { User, LayoutType, ModalState } from "./LayoutContext";
import type { NavProps } from "@/components/types";

/**
 * Props for the LayoutProvider component.
 */
interface LayoutProviderProps {
  children: ReactNode;
}

/**
 * LayoutProvider component that manages the global layout state, user authentication, and translations.
 *
 * @param {LayoutProviderProps} props - The component props.
 * @returns {JSX.Element | null} The accessible context provider or null if not mounted.
 */
const LayoutProvider = ({ children }: LayoutProviderProps): JSX.Element => {
  const { t: translate } = useI18N();
  const [dir, setDir] = useState<string>("ltr");
  const [mounted, setMounted] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<ModalState>(initialModalState);
  const [layout, setLayout] = useState<LayoutType>("Vertical");
  const [sidebarIsOpen, setSidebarIsOpen] = useState<boolean>(false);

  // Initialize userAuth from sessionStorage
  const [userAuth, setUserAuth] = useState<Partial<User> | undefined>(() => {
    if (typeof globalThis === "undefined") return undefined;
    try {
      const session = globalThis.window.sessionStorage.getItem(
        String(process.env.NEXT_PUBLIC_APP_NAME),
      );
      return session ? JSON.parse(session) : undefined;
    } catch (error) {
      console.error("Failed to parse user session", error);
      return undefined;
    }
  });

  // Monitor sessionStorage for changes
  useEffect(() => {
    const dir = globalThis.window.localStorage.getItem("dir") || "ltr";
    const layout =
      (globalThis.window.localStorage.getItem("layout") as LayoutType) ||
      "Vertical";
    let lastSession = globalThis.window.sessionStorage.getItem(
      String(process.env.NEXT_PUBLIC_APP_NAME),
    );

    const interval = setInterval(() => {
      const currentSession = globalThis.window.sessionStorage.getItem(
        String(process.env.NEXT_PUBLIC_APP_NAME),
      );
      if (currentSession !== lastSession) {
        lastSession = currentSession;
        if (currentSession) {
          try {
            const user = JSON.parse(currentSession);
            setUserAuth(user);
          } catch (error) {
            console.error("Failed to parse user session", error);
            setUserAuth(undefined);
          }
        } else {
          setUserAuth(undefined);
        }
      }
      setMounted(true);
      setDir(dir);
      setLayout(layout);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  /**
   * Helper function to translate keys, capitalizing the first letter and replacing underscores with spaces if no translation is found.
   *
   * @param {string} key - The translation key.
   * @returns {string} The translated string or formatted key.
   */
  const t = useCallback(
    (key: string): string => {
      const k = translate(detectTypeOfString(key));
      if (k === key) {
        return (key.charAt(0).toUpperCase() + key.slice(1)).replaceAll(
          "_",
          " ",
        );
      }
      return k;
    },
    [translate],
  );

  const changeDir = useCallback((newDir: string) => {
    setDir(newDir);
    localStorage.setItem("dir", newDir);
  }, []);

  const changeLayout = useCallback((newLayout: LayoutType) => {
    setLayout(newLayout);
    localStorage.setItem("layout", newLayout);
  }, []);

  const values = useMemo(
    () => ({
      t,
      userAuth,
      layout,
      changeLayout,
      dir,
      changeDir,
      showModal,
      setShowModal,
    }),
    [
      t,
      userAuth,
      layout,
      changeLayout,
      dir,
      changeDir,
      showModal,
      setShowModal,
    ],
  );

  const layoutContext: NavProps = useMemo(
    () => ({ userAuth, layout, sidebarIsOpen, setSidebarIsOpen }),
    [userAuth, layout, sidebarIsOpen],
  );

  return (
    <LayoutContext.Provider value={values}>
      {mounted && <Nav {...layoutContext} />}
      {children}
    </LayoutContext.Provider>
  );
};

export default LayoutProvider;
