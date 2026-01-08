/**
 * @name Select
 * @description Select component
 * @constructor
 * @param {SelectProps} props
 * @return {ReactNode} Select element
 */
"use client";

import { useState } from "react";

import { ButtonIcon, View } from "../..";

import type { ReactNode } from "react";
import type { SelectProps } from "./types";

const Select = ({
  placeholder,
  className,
  options,
  ...props
}: SelectProps): ReactNode => {
  const [selectedOption, setSelectedOption] = useState<
    string | number | undefined
  >(undefined);
  props.name = props.name || props.id;

  return (
    <View className="w-full input">
      <View type="select" {...props} value={selectedOption}>
        {/* placeholder && <View type="option" className={className}>{placeholder}</View> */}
        {options.map((option) => {
          if ("label" in option && "options" in option) {
            return (
              <View type="optgroup" label={option.label} key={option.label}>
                {option.options.map(({ label, value }) => (
                  <ButtonIcon
                    type="option"
                    key={value}
                    value={value}
                    action={() => setSelectedOption(value)}
                  >
                    <>{label ?? value}</>
                  </ButtonIcon>
                ))}
              </View>
            );
          }
          return (
            <View type="option" key={option.value} value={option.value}>
              {option.label ?? option.value}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default Select;
