import { Avatar, Button } from "../..";

import type { JSX } from "react";
import type { ButtonAvatarProps } from "./types";

/**
 * ButtonAvatar Component
 *
 * A button component that wraps an Avatar component, combining interactive button behavior
 * with avatar display functionality. Useful for user profile buttons, account menus,
 * or any clickable avatar interface elements.
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage
 * <ButtonAvatar
 *   src="/path/to/avatar.jpg"
 *   alt="John Doe"
 *   onClick={() => console.log('Avatar clicked')}
 * />
 *
 * // With custom styling and loading state
 * <ButtonAvatar
 *   src="/path/to/avatar.jpg"
 *   alt="Jane Smith"
 *   loading={true}
 *   className="rounded-full hover:shadow-lg"
 *   onClick={handleProfileClick}
 * />
 * ```
 *
 * @param {ButtonAvatarProps} props - The props for the ButtonAvatar component
 * @param {string} props.src - The source URL of the avatar image
 * @param {string} [props.alt] - The alt text for the avatar image. Defaults to "User Avatar" if not provided
 * @param {string} [props.styleText] - Custom text styling (inherited but not used in current implementation)
 * @param {boolean} [props.loading=false] - Loading state of the button (inherited but not used in current implementation)
 * @param {...ButtonProps} props - All other button props (onClick, className, disabled, etc.)
 *
 * @returns {JSX.Element} A button component containing an avatar
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @see {@link Avatar} - The underlying Avatar component
 * @see {@link Button} - The underlying Button component
 * @see {@link ButtonAvatarProps} - Props interface definition
 *
 * @todo Consider implementing loading state visualization
 * @todo Add support for styleText prop functionality
 */

const ButtonAvatar = ({
  alt,
  className,
  src,
  styleText,
  loading = false,
  ...props
}: ButtonAvatarProps): JSX.Element => (
  <Button {...props} className={`${className || ""} shadow-none avatar`}>
    <Avatar src={src} alt={alt || "User Avatar"} className={styleText} />
  </Button>
);

export default ButtonAvatar;
