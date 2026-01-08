import { Image, Text, View } from "../..";

import type { ReactNode } from "react";
import type { AvatarProps } from "./types";

const Avatar = ({
  className = "",
  styleText,
  ...props
}: AvatarProps): ReactNode =>
  props.src ? (
    <Image className={className.concat(" avatar")} {...props} />
  ) : (
    <View className={className.concat(" avatar")} aria-describedby={props.alt}>
      <Text className={styleText}>{props.alt?.charAt(0).toUpperCase()}</Text>
    </View>
  );

export default Avatar;
