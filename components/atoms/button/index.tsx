/**
 * @name Button
 * @description Represent The Button element.
 * @constructor
 * @param {ButtonProps} props
 * @return {ReactNode} Button element
 */

import { Text } from "../..";

import type { ReactNode } from "react";
import type {
  ButtonGProps,
  ButtonProps,
  OptionProps,
} from "@/components/types";

const Button = ({
  label,
  children,
  className = "",
  action,
  loading = false,
  styleText = "",
  ...props
}: ButtonGProps): ReactNode => {
  const btnProps = {
    onClick: action,
    role: props.type === "option" ? "option" : (props.role ?? "button"),
    "aria-busy": loading,
    "aria-label": label,
    title: label,
    className: (Array.isArray(className)
      ? className.join(" ")
      : className
    ).trim(),
    ...props,
  };
  const childrenContent = loading ? (
    <Text>Loading...</Text>
  ) : typeof children === "string" || label ? (
    <Text className={"text ".concat(styleText ?? "")}>{children || label}</Text>
  ) : (
    children
  );

  switch (props.type) {
    case "option":
      return <option {...(btnProps as OptionProps)}>{childrenContent}</option>;
    default:
      return <button {...(btnProps as ButtonProps)}>{childrenContent}</button>;
  }
  /*
    return (
    <button
      type={props.type ?? "button"}
      role={props.role ?? "button"}
      aria-busy={loading}
      onClick={action}
      aria-label={label}
      title={label}
      className={(Array.isArray(className) ? className.join(" ") : className).trim()}
      {...props}
    >
      {loading ? (
        <Text>Loading...</Text>
      ) : (typeof children === "string" || label) ? (
        <Text className={"text ".concat(styleText ?? "")}>{children || label}</Text>
      ) : (
        children
      )}
    </button>
    );
   */
};

/**
 * @see https://developer.mozilla.org/es/docs/Web/HTML/Element/button
 */

export default Button;
