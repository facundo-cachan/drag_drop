"use client";

import { useState } from "react";

import { Button, View } from "../..";

import type { MenuProps, ItemProps } from "./types";

const Menu = ({ className, id: menuId, dir = "row", items }: MenuProps) => {
  const [menuOpen, setMenuOpen] = useState<ItemProps["id"]>();

  return (
    <View
      type="menu"
      id={menuId}
      className={`flex ${dir === "row" ? "flex-row" : "flex-col"} p-2 relative ${className} border-2 border-red-500`}
      // className={className}
      role="menubar"
    >
      {items?.map(({ id, name, items: its }: ItemProps) => (
        <View key={id} type="li">
          <Button action={() => setMenuOpen(id)}>{name}</Button>
          {its ? (
            <View
              type="ul"
              className={`flex flex-col z-10 absolute border rounded-xl ${menuOpen === id ? "" : "hidden"} bg-white dark:bg-gray-800 top-full mt-2 shadow-lg`}
            >
              {its?.map(({ id: i, name: l }: ItemProps) => (
                <View key={i} type="li" className="p-2 w-full">
                  {l}
                </View>
              ))}
            </View>
          ) : (
            <></>
          )}
        </View>
      ))}
    </View>
  );
};

export default Menu;
