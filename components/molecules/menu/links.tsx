import { Link, View } from "../..";

import type { MenuProps, ItemProps } from "./types";

const Menu = ({ className, id: menuId, dir = "row", items }: MenuProps) => (
  <View
    type="menu"
    id={menuId}
    className={`flex ${dir === "row" ? "flex-row" : "flex-col"} p-2 relative w-full ${className}`}
  >
    {items?.map(({ id, name, url, label }: ItemProps) => (
      <View
        key={id}
        type="li"
        className="p-2 w-full hover:bg-purple-1000 dark:hover:bg-dark-purple-1000"
      >
        <Link href={url} aria-label={label}>
          {name}
        </Link>
      </View>
    ))}
  </View>
);

export default Menu;
