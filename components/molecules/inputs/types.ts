import type {
  ButtonIconProps,
  IconProps,
  InputProps,
} from "@/components/types";

export type InputIconProps = InputProps &
  ButtonIconProps & {
    onPressLeftIcon?: ButtonIconProps["action"];
    onPressRightIcon?: ButtonIconProps["action"];
  };

// TODO: Check if we can extend SelectProps directly
export interface InputSelectIconProps {
  id?: string;
  name?: string;
  className?: string;
  iconLeft?: IconProps;
  onPressLeftIcon?: () => void;
  iconRight?: IconProps;
  onPressRightIcon?: () => void;
  value?: string;
  onChangeText?: (value: string) => void;
  styleText?: string;
}
