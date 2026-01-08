"use client";

/**
 * @component InputIcon
 * @description An input component that can include interactive icons on the left and right,
 * with special handling for password visibility toggling and clearing the input.
 *
 * @param {InputIconProps} props - The props for the component.
 * @param {string} [props.className] - Additional class names for the container.
 * @param {IconProps} [props.iconLeft] - Icon to display on the left. Changes to a checkmark when there is a value.
 * @param {() => void} [props.onPressLeftIcon] - Action for the left icon. Defaults to clearing the input.
 * @param {IconProps} [props.iconRight] - Icon to display on the right. Defaults to a clear icon when there is a value.
 * @param {() => void} [props.onPressRightIcon] - Action for the right icon. Defaults to clearing the input.
 * @param {string} [props.value=""] - The initial value of the input.
 * @param {(value: string) => void} [props.onChangeText] - Callback function that fires when the input value changes.
 * @param {string} [props.type] - The type of the input (e.g., "text", "password", "email").
 *
 * @returns {JSX.Element} The rendered input component with icons.
 *
 * @example
 * // Basic text input with a clear button
 * <InputIcon
 *   placeholder="Search..."
 *   iconLeft={{ name: "search" }}
 * />
 *
 * @example
 * // Password input with visibility toggle
 * <InputIcon
 *   type="password"
 *   placeholder="Enter your password"
 *   iconLeft={{ name: "lock" }}
 * />
 */
import { useState } from "react";
import { ButtonIcon, Input, View } from "@/components";

import type { ChangeEvent, JSX } from "react";
import type { InputIconProps } from "@/components/types";

const InputIcon = ({
  className = "",
  iconLeft,
  onPressLeftIcon,
  onPressRightIcon,
  iconRight,
  onChangeText,
  ...props
}: InputIconProps): JSX.Element => {
  const [searchValue, setSearchValue] = useState<string | number>(
    String(props.value || ""),
  );
  const [isPassword, _] = useState<boolean>(
    Boolean((props as any).type === "password"),
  );
  const [inputType, setInputType] = useState<string>(
    props.children ? "text" : props.type || "text",
  );
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchValue(newValue);
    if (onChangeText) {
      onChangeText(newValue);
    }
  };

  return (
    <View className={className?.concat(" input input-icon").trim()}>
      {iconLeft && (
        <ButtonIcon
          className="mx-2"
          iconLeft={{
            name: searchValue ? "circle-check" : iconLeft.name,
            className: searchValue ? "text-green-600" : iconLeft.className,
          }}
          action={onPressLeftIcon ?? (() => setSearchValue(""))}
        />
      )}
      <Input
        {...props}
        type={inputType}
        value={searchValue}
        onChange={handleInputChange}
        className={"input-icon_input ".concat(props?.styleText ?? "").trim()}
      />
      <ButtonIcon
        iconRight={{ name: inputType === "password" ? "eye-slash" : "eye" }}
        className={`mx-2 ${isPassword ? "block" : "hidden"}`}
        action={() =>
          setInputType(inputType === "password" ? "text" : "password")
        }
      />
      {!inputType.startsWith("date") &&
        Boolean(
          iconRight ||
            ((!iconRight || iconLeft) && searchValue.toString().length > 1),
        ) && (
          <ButtonIcon
            className="mx-2"
            iconRight={{
              name:
                searchValue.toString().length > 1 || !iconRight
                  ? "circle-xmark"
                  : iconRight?.name,
              className:
                searchValue.toString().length > 1 || !iconRight
                  ? "text-error"
                  : iconRight?.className,
            }}
            action={onPressRightIcon ?? (() => setSearchValue(""))}
          />
        )}
    </View>
  );
};

export default InputIcon;
