/**
 * @component CheckBox
 * @description A checkbox or radio button component with a label.
 *
 * @param {Props} props - The props for the component.
 * @param {string} props.label - The text to display for the label.
 * @param {"checkbox" | "radio"} props.type - The type of input, either "checkbox" or "radio".
 * @param {3 | 5 | 8 | 14} [props.size=5] - The size of the input, affecting its height, width, and the label's margin.
 * @param {string} [props.className=""] - Additional class names for the container.
 * @param {string} [props.labelStyle=""] - Additional class names for the label.
 * @param {string} [props.id] - A unique identifier for the input. If not provided, it's generated from the label.
 *
 * @returns {ReactNode} The rendered checkbox or radio button component.
 *
 * @example
 * // Checkbox example
 * <CheckBox type="checkbox" label="Accept terms and conditions" />
 *
 * @example
 * // Radio button example with a larger size
 * <CheckBox type="radio" label="Option A" name="options" size={8} />
 */
import { Input, Text, View } from "../..";

import type { ReactNode } from "react";
import type { InputProps } from "@/components/types";

type Props = Omit<InputProps, "type"> & {
  size?: 3 | 5 | 8 | 14;
  label: string;
  labelStyle?: string;
  type: "checkbox" | "radio";
};

const marginLeft = (s: Props["size"]): string => {
  switch (s) {
    case 5:
      return "ml-6";
    case 8:
      return "ml-9";
    case 14:
      return "ml-12";
    default:
      return "ml-2";
  }
};
const CheckBox = ({
  size = 5,
  className = "",
  labelStyle = "",
  label,
  ...props
}: Props): ReactNode => (
  <View className={className.concat(" flex items-center cursor-pointer")}>
    {/* NOTE: Check classes */}
    <Input
      {...props}
      id={props.id || label.replace(/\s+/g, "-").toLowerCase()}
      className={`absolute h-${size} w-${size}`}
    />
    <Text
      type="label"
      htmlFor={label}
      className={
        labelStyle ? labelStyle.concat(" ", marginLeft(size)) : marginLeft(size)
      }
    >
      {label}
    </Text>
  </View>
);

export default CheckBox;
