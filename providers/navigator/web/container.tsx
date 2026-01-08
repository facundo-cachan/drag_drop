"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useCallback,
} from "react";

import type { NavigatorContextType, NavigatorProviderProps } from "./types";

const NavigatorContext = createContext<NavigatorContextType | undefined>(
  undefined,
);

const NavigatorProvider = ({ children }: NavigatorProviderProps) => {
  const router = useRouter();

  useEffect(() => {
    globalThis.window.onpopstate = () => {
      globalThis.window.history.go(1);
      console.info("Button go back disabled");
    };
  }, [router]);

  const navigate = useCallback((path: string) => router.push(path), [router]);
  const goBack = useCallback(() => router.back(), [router]);
  const replace = useCallback((path: string) => router.replace(path), [router]);
  const reload = useCallback(() => globalThis.window.location.reload(), []);

  const value = useMemo(
    () => ({ navigate, goBack, replace, reload }),
    [navigate, goBack, replace, reload],
  );

  return (
    <NavigatorContext.Provider value={value}>
      {children}
    </NavigatorContext.Provider>
  );
};

export const useNavigator = () => {
  const context = useContext(NavigatorContext);
  if (!context) {
    throw new Error("useNavigator must be used within a NavigatorProvider");
  }
  return context;
};

export default NavigatorProvider;
