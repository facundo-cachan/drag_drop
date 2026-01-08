/**
 * ButtonIcon component - A button with optional leading and trailing icons.
 *
 * @description This component extends the base `Button` to include support for icons
 * on the left and right of the button's content. It also features a loading state
 * that replaces the icons with a spinner.
 *
 * @param {ButtonIconProps} props - The props for the ButtonIcon component.
 * @param {React.ReactNode | string} [props.children] - The content of the button. Can be a string or any React node.
 * @param {IconProps} [props.iconLeft] - The icon to display on the left side of the button content.
 * @param {IconProps} [props.iconRight] - The icon to display on the right side of the button content.
 * @param {boolean} [props.loading=false] - If true, displays a spinner icon in place of the regular icons.
 * @param {ClassName} [props.className] - Custom styles for the button container.
 * @param {string} [props.styleText] - Custom styles for the text when `children` is a string.
 * @param {...ButtonProps} props.props - Additional props inherited from the base `Button` component.
 *
 * @returns {JSX.Element} The rendered button with icons.
 *
 * @example
 * // Button with a left icon
 * <ButtonIcon iconLeft={{ name: 'heart' }}>
 *   Like
 * </ButtonIcon>
 *
 * @example
 * // Button with a right icon and loading state
 * <ButtonIcon iconRight={{ name: 'arrow-forward' }} loading={true}>
 *   Submitting
 * </ButtonIcon>
 *
 * @example
 * // Button with both icons and custom styles
 * <ButtonIcon
 *   iconLeft={{ name: 'person', className: { color: 'white' } }}
 *   iconRight={{ name: 'chevron-down', className: { color: 'white' } }}
 *   className={{ backgroundColor: 'blue', padding: 15 }}
 *   styleText="text-white"
 * >
 *   Profile
 * </ButtonIcon>
 *
 * @since 1.0.0
 * @author Globy Solutions
 */

import { Button, Icon, Text } from "../..";
import { faIconSpinner } from "./types";

import type { JSX } from "react";
import type { ButtonIconProps, IconBtnProps } from "./types";

const IconBtn = ({ loading, name, ...props }: IconBtnProps) => (
  <Icon name={loading ? faIconSpinner : name} {...props} />
);
const ButtonIcon = ({
  children,
  className,
  iconLeft,
  iconRight,
  styleText,
  loading = false,
  ...props
}: ButtonIconProps): JSX.Element => (
  <Button
    className={className || "button-icon"}
    {...props}
    action={props.action || iconLeft?.action || iconRight?.action}
  >
    {iconLeft && <IconBtn {...iconLeft} loading={loading} />}
    {typeof children === "string" ? (
      <Text className={styleText}>{children}</Text>
    ) : (
      children
    )}
    {iconRight && <IconBtn {...iconRight} loading={loading} />}
  </Button>
);

export default ButtonIcon;
