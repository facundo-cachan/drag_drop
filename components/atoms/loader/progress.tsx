"use client";

import React, { memo, useMemo } from "react";
import { Text, View } from "../..";

interface ProgressProps {
  percent: number;
  className?: string;
  labelInBar?: boolean;
}

const Progress: React.FC<ProgressProps> = ({
  percent,
  className = "",
  labelInBar = false,
}) => {
  const cls = useMemo(() => {
    const base = Array.isArray(className) ? className.join(" ") : className;
    return `${base} progress-bar`.trim();
  }, [className]);

  const style = useMemo(() => ({ width: `${percent}%` }), [percent]);

  return (
    <View className={cls} style={style}>
      {labelInBar ? (
        <Text className="progress-bar-label">{percent}%</Text>
      ) : (
        <View className={`${className}`} style={{ width: `${percent}%` }} />
      )}
    </View>
  );
};

export default memo(Progress);
