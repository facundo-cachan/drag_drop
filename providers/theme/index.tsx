"use client";

import { createContext, useContext, useMemo } from "react";
import {
  ThemeProvider as NextThemeProvider,
  useTheme as hookTheme,
} from "next-themes";
import { defaultTheme } from "@/app/config/info";

interface ThemeContextType {
  theme?: string;
  setTheme: (theme: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const ThemeContextWrapper = ({ children }: { children: React.ReactNode }) => {
  const { theme, setTheme } = hookTheme();
  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <NextThemeProvider
      enableSystem={true}
      disableTransitionOnChange={false}
      storageKey="theme"
      defaultTheme={defaultTheme}
      attribute="class"
    >
      <ThemeContextWrapper>{children}</ThemeContextWrapper>
    </NextThemeProvider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export default ThemeProvider;
