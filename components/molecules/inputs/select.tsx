import { Icon, Select, View } from "@/components";

import type { ReactNode } from "react";
import type { InputSelectIconProps } from "@/components/types";

/**
 * @component InputSelectIcon
 * @description A select input component with optional left and right icons that can have actions.
 *
 * @param {InputSelectIconProps} props - The props for the component.
 * @param {string} [props.className] - Additional class names for the container.
 * @param {IconProps} [props.iconLeft] - The icon to display on the left.
 * @param {() => void} [props.onPressLeftIcon] - The function to call when the left icon is pressed.
 * @param {IconProps} [props.iconRight] - The icon to display on the right.
 * @param {() => void} [props.onPressRightIcon] - The function to call when the right icon is pressed.
 * @param {string} [props.value=""] - The initial value of the input.
 * @param {(value: string) => void} [props.onChangeText] - The function to call when the input value changes.
 *
 * @returns {ReactNode} The rendered select input with icons.
 *
 * @example
 * ```tsx
 * <InputSelectIcon
 *   iconLeft={{ name: "search" }}
 *   iconRight={{ name: "times" }}
 *   placeholder="Select an option"
 *   options={[{ label: "Option 1", value: "1" }]}
 * />
 * ```
 */
// FIXME: Fix ts-ignore
const InputSelectIcon = ({
  className,
  iconLeft,
  styleText,
  ...props
}: InputSelectIconProps): ReactNode => (
  <View className={className?.concat(" input-icon button").trim()}>
    {iconLeft && (
      <Icon name={iconLeft.name ?? "circle-check"} className="mx-2" />
    )}
    {/* @ts-ignore */}
    <Select {...props} className={styleText} />
  </View>
);

export default InputSelectIcon;
