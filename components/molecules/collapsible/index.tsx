import { Icon, View } from "../..";

import type CollapsibleProps from "./types";

const Collapsible = ({
  children,
  className = "",
  iconRight,
  iconLeft = "dots",
  label,
}: CollapsibleProps) => (
  <View type="details" className={className}>
    <View
      type="summary"
      className="flex w-full justify-between items-center cursor-pointer"
    >
      <Icon name={iconLeft} />
      {label || "Click to Expand/Collapse"}
      <Icon name={iconRight || "chevron-down"} />
    </View>
    {children}
  </View>
);

export default Collapsible;
