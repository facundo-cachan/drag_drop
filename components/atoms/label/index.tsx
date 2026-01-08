import type { LabelProps } from "@/components/types";

const Label = ({ children, name, className = "" }: LabelProps) => (
  <label
    htmlFor={name}
    className={(Array.isArray(className) ? className.join(" ") : className)
      .concat(" label")
      .trim()}
  >
    {children}
  </label>
);

export default Label;
