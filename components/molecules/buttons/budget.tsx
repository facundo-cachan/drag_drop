/**
 * Represent a Pressable Button.
 * @constructor
 * @param {ButtonIconProps} props
 * @return {ReactNode} Button
 */

import { Button, Icon, Text } from "../..";

import { faIconSpinner } from "./types";

import type { JSX } from "react/jsx-runtime";
import type { ButtonIconProps } from "./types";
import type { IconProps } from "@/components/types";

type Props = Omit<ButtonIconProps, "children"> & {
  font?: string;
  children: number;
  icon: IconProps["name"];
  isLoading?: boolean;
};

const ButtonBudget = ({
  action,
  font,
  children,
  className = "",
  icon,
  styleText = "",
  isLoading = false,
  ...props
}: Props): JSX.Element => (
  <Button
    {...props}
    action={action}
    className={(!className ? "border-none fixed flex-centered" : "")
      .concat(` ${className}`)
      .trim()}
  >
    <Icon name={isLoading ? faIconSpinner : icon} className={styleText} />
    <Text
      className={styleText
        .concat(` absolute mb-2  ${font} ${isLoading ? "animate-spin" : ""}`)
        .trim()}
    >
      {children}
    </Text>
  </Button>
);

export default ButtonBudget;
