"use client";

import { useEffect, useState } from "react";

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState<number | null>(null);

  const handleResize = () => {
    const width = globalThis.window?.innerWidth;
    setWindowSize(width);
  };

  useEffect(() => {
    // Initial setup
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleResize();

    // Add event listener for window resize
    globalThis.window?.addEventListener("resize", handleResize);

    // Cleanup on component unmount
    return () => {
      globalThis.window?.removeEventListener("resize", handleResize);
    };
  }, []);

  return { windowSize };
};

export default useWindowSize;
