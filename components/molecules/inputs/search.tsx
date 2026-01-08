/**
 * @component InputSearch
 * @description A search input component with integrated icons and clear functionality.
 *
 * @param {InputIconProps} props - The props for the component.
 * @param {string} [props.className=""] - Additional class names for the container.
 * @param {IconProps} [props.iconLeft] - The icon to display on the left, defaults to a search icon.
 * @param {() => void} [props.onPressLeftIcon] - Action for the left icon.
 * @param {IconProps} [props.iconRight] - The icon to display on the right. If the input has a value, it defaults to a clear icon ('x').
 * @param {() => void} [props.onPressRightIcon] - Action for the right icon.
 * @param {string} [props.placeholder="Search..."] - The placeholder text for the input.
 * @param {string} [props.dir] - The direction of the component layout.
 * @param {string} [props.id="inputSearch"] - A unique identifier for the input.
 * @param {(e: ChangeEvent<HTMLInputElement>) => void} [props.onChangeText] - Callback that fires when the input value changes.
 *
 * @returns {ReactNode} The rendered search input component.
 *
 * @example
 * <InputSearch
 *   placeholder="Find a user..."
 *   onPressRightIcon={() => console.log('Clear clicked')}
 * />
 */
"use client";

import { useState } from "react";
import { ButtonIcon, Input, View } from "../..";

import type { ReactNode, ChangeEvent } from "react";
import type { InputIconProps } from "./types";

const InputSearch = ({
  className = "",
  iconLeft,
  onPressLeftIcon,
  onPressRightIcon,
  iconRight,
  placeholder = "Search...",
  dir,
  id = "inputSearch",
  onChangeText,
  ...props
}: InputIconProps): ReactNode => {
  const [searchValue, setSearchValue] = useState("");
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    setSearchValue(value.trim());
    onChangeText?.(e);
  };

  return (
    <View className={`w-full ${dir}`.trim()}>
      <View
        className={`relative flex w-full items-center border focus-within:ring-0 focus-within:border-current ${className}`.trim()}
      >
        <ButtonIcon
          iconLeft={{
            size: "lg",
            name: iconLeft?.name ?? "search",
          }}
          action={onPressLeftIcon}
          className="ml-4"
        />
        <Input
          {...props}
          id={id}
          type="search"
          placeholder={placeholder}
          value={searchValue}
          onChangeText={(value) => handleInputChange(value)}
          className="w-full bg-transparent border-none outline-none focus-within:border-none mx-4"
        />
        {iconRight && (
          <ButtonIcon
            iconRight={{
              size: "lg",
              name: searchValue.length ? "x" : iconRight.name,
            }}
            action={onPressRightIcon}
            className="mr-4"
          />
        )}
      </View>
    </View>
  );
};

export default InputSearch;
