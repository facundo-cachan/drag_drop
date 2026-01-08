import { View } from "@/components";
import type { MenuContextProps } from "@/components/types";

const MenuContext = ({ left, top, items, onSelect }: MenuContextProps) => (
  <View type="menu" className={`absolute top-[${top}px] left-[${left}px] z-99 border rounded shadow-sm`}>
    {items.map((item) => (
      <View type="li" key={item} onClick={() => onSelect(item)} className="p-2 w-full hover:bg-purple-1000 dark:hover:bg-dark-purple-1000">
        {item}
      </View>
    ))}
  </View>
);

export default MenuContext;