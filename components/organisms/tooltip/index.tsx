import { Icon, View } from "../..";

import type { ReactNode } from "react";
import type { TooltipProps } from "./types";

const Tooltip = ({
  className,
  icon = "circle-info",
  message,
}: TooltipProps): ReactNode => (
  <View
    role="tooltip"
    className={className?.concat(" group relative inline-block")}
  >
    <Icon name={icon} />
    <View className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-opacity absolute z-10 size-max p-2 text-sm text-white bg-gray-800 rounded-md shadow-xl bottom-full left-1/2 -translate-x-1/2 mb-2">
      {message}
    </View>
  </View>
);

export default Tooltip;
