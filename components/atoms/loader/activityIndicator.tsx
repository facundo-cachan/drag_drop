"use client";

import React, { memo } from "react";
import { View } from "../..";

export interface ActivityIndicatorProps {
  className?: string;
}

const ActivityIndicator: React.FC<ActivityIndicatorProps> = ({
  className = "",
}) => (
  <View
    className={(Array.isArray(className) ? className.join(" ") : className)
      .concat(" activityIndicator")
      .trim()}
  />
);

export default memo(ActivityIndicator);
