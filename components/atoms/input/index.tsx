import { forwardRef } from "react";

import type { InputProps } from "@/components/types";

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { autoComplete = "off", onChangeText, onChange, className = "", ...props },
    ref,
  ) => {
    props.type = props.type || "text";
    props.inputMode = props.inputMode || "text";
    props.name = props.name || props.id || "input";

    return (
      <input
        {...props}
        autoComplete={autoComplete}
        onChange={(e) => {
          if (onChange) onChange(e);
          if (onChangeText) onChangeText(e.target.value);
        }}
        ref={ref}
        className={(Array.isArray(className)
          ? className.join(" ")
          : className
        ).trim()}
      />
    );
  },
);

export default Input;
