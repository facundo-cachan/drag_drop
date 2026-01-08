import { ModeSwitcher, Profile, View, Notification } from "@/components";

import type { JSX } from "react";
import type { User } from "@/providers/types";

/**
 * @interface NavProps
 * @description Props for the Nav component.
 * @property {Partial<User> | undefined} userAuth - The authenticated user object, or undefined if not authenticated.
 */
export interface NavProps {
  userAuth: Partial<User> | undefined;
}

/**
 * @name Nav
 * @description The top navigation bar component. It renders the mode switcher and, if the user is authenticated,
 * displays notifications, layout selector, and the user profile.
 *
 * @param {NavProps} props - The component props.
 * @param {Partial<User> | undefined} props.userAuth - The authenticated user object.
 * @returns {JSX.Element} The rendered navigation bar.
 */
const Nav = ({ userAuth }: NavProps): JSX.Element => (
  <View type="nav" className="px-4 xxl:px-6 shadow-sm z-[100] flex items-center justify-center z-20 min-h-[60px]">
    <View className="flex grow md:gap-4 xxl:gap-6 items-center" />
    <View className="flex items-center gap-3 sm:gap-4 xxl:gap-6">
      <ModeSwitcher />
      {userAuth && (
        <>
          <Notification />
          {/* <SelectLayout /> */}
          <Profile />
        </>
      )}
    </View>
  </View>
);

export default Nav;
