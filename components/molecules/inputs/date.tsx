/**
 * @component InputDate
 * @description A date input component that allows for controlled and uncontrolled state,
 * and can be customized with icons and date range limits.
 *
 * @param {InputIconProps} props - The props for the component.
 * @param {string} [props.className=""] - Additional class names for the input.
 * @param {string} [props.placeholder="Select date..."] - The placeholder text.
 * @param {string | number | readonly string[]} [props.value] - The value of the date input (controlled).
 * @param {(e: ChangeEvent<HTMLInputElement>) => void} [props.onChange] - Callback for when the date changes.
 * @param {string} [props.min] - The minimum allowed date in 'YYYY-MM-DD' format.
 * @param {string} [props.max] - The maximum allowed date in 'YYYY-MM-DD' format.
 * @param {IconProps} [props.iconLeft] - Icon to display on the left.
 * @param {IconProps} [props.iconRight] - Icon to display on the right.
 *
 * @returns {ReactNode} The rendered date input component.
 *
 * @example
 * // Uncontrolled date input with a placeholder
 * <InputDate placeholder="Enter your birth date" />
 *
 * @example
 * // Controlled date input with min and max dates
 * const [date, setDate] = useState('2023-10-27');
 * <InputDate
 *   value={date}
 *   onChange={(e) => setDate(e.target.value)}
 *   min="2023-01-01"
 *   max="2023-12-31"
 * />
 */
"use client";

import { Input } from "../..";
import { useState } from "react";

import type { ReactNode, ChangeEvent } from "react";
import type { InputIconProps } from "./types";

const InputDate = ({
  className = "",
  placeholder = "Select date...",
  value,
  onChange,
  min,
  max,
  iconLeft,
  iconRight,
  ...props
}: InputIconProps): ReactNode => {
  const [internalValue, setInternalValue] = useState(value || "");
  const currentValue = value !== undefined ? value : internalValue;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    if (value === undefined) {
      setInternalValue(newValue);
    }

    if (onChange) {
      onChange(e);
    }
  };

  return (
    <Input
      {...props}
      type="date"
      placeholder={placeholder}
      value={currentValue}
      onChangeText={handleInputChange}
      min={min}
      max={max}
      className={`w-full bg-transparent border-none outline-none focus-within:border-none ${iconLeft ? "pl-10" : "pl-4"} ${iconRight || currentValue ? "pr-10" : "pr-4"} py-2 ${className}`.trim()}
    />
  );
};

export default InputDate;
