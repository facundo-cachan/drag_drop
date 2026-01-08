"use client";

import { useState, ChangeEvent } from "react";
import { View } from "@/components";

import type { DropdownProps } from "./types";

const Dropdown = ({
  children,
  items,
  onSelect,
}: DropdownProps) => {
  const [selected, setSelected] = useState<string>(items.length > 0 ? items[0] : "");

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelected(value);
    onSelect(value);
  };

  return (
    <View className="flex items-center gap-2">
      {children}
      <View type="select"
        className="bg-transparent border border-n30 dark:border-n500 rounded-md px-2 py-1 text-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary dark:bg-bg3 dark:text-n0"
        value={selected}
        onChange={handleChange}
      >
        {items.map((item) => (
          <View type="option" key={item} value={item} className="text-black dark:text-white bg-white dark:bg-bg3">
            {item}
          </View>
        ))}
      </View>
    </View>
  );
};

export default Dropdown;
