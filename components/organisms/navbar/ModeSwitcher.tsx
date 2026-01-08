"use client";

import { useEffect, useState } from "react";

import { ButtonIcon } from "@/components";
import { useTheme } from "@/providers";

const ModeSwitcher = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }
  const handleThemeSwitch = () => {
    theme == "light" ? setTheme("dark") : setTheme("light");
  };
  return (
    <ButtonIcon
      aria-label="dark mode switch"
      action={handleThemeSwitch}
      iconLeft={{ name: theme == "light" ? "moon" : "sun" }}
    />
  );
};

export default ModeSwitcher;
