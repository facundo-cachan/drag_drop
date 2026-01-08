
import cn from "@/utils/cn";
import { useDropdown } from "@/hooks";
import { Button, Icon, Image, Link, Text, View } from "@/components";
import { useLayout, useNavigator } from "@/providers";

import type { JSX } from "react";

// TODO: Improve profile links management
const profileLinks = [
  {
    icon: "fa-solid fa-user",
    url: "/admin/profile",
    title: "My Profile",
  },
  /* 
    {
      icon: "fa-solid fa-message",
      url: "/messaging",
      title: "Meassages",
    },
    {
      icon: "fa-solid fa-life-ring",
      url: "#",
      title: "Help",
    },
    {
      icon: "fa-solid fa-gear",
      url: "/settings",
      title: "Settings",
    },
     */
  {
    icon: "fa-solid fa-right-from-bracket",
    url: "/signOut",
    title: "Logout",
  },
];
export interface ProfileProps {
  className?: string;
}

const Profile = ({ className }: ProfileProps): JSX.Element => {
  const { userAuth } = useLayout();
  const { navigate } = useNavigator();
  const { open, ref, toggleOpen } = useDropdown();

  const onClickIcon = () => {
    if (userAuth) {
      toggleOpen();
    } else {
      navigate("/signIn");
    }
  };

  const UserPicture = userAuth?.photoURL ? (
    <Image
      width={48}
      height={48}
      className="w-8 h-8 md:w-12 md:h-12 object-contain rounded-full"
      alt={userAuth?.displayName || "User Profile"}
      src={userAuth?.photoURL || "/icons/icon-48x48.png"}
    />
  ) : (
    <View className="btn-rounded">
      <Icon name="user" size="2xl" />
    </View>
  );

  return (
    <View className={cn("relative shrink-0 flex items-center", className)} ref={ref}>
      <Button className="cursor-pointer w-12 h-12 md:w-16 md:h-16" action={onClickIcon}>
        {UserPicture}
      </Button>
      <View className={`bg-n0 border z-20 dark:border-n500 dark:bg-n800 rounded-md ltr:origin-top-right rtl:origin-top-left ltr:right-0 rtl:left-0 shadow-lg absolute top-full duration-300 ${open ? "opacity-100 scale-100 visible" : "opacity-0 scale-0 invisible"}`}>
        <View className="flex flex-col text-center items-center lg:p-4 p-3 border-b dark:border-n500">
          {UserPicture}
          <Text type="h6" className="mt-2">{userAuth?.displayName || "User Profile"}</Text>
          <Text className="text-sm">{userAuth?.email || "user@mail.com"}</Text>
        </View>
        <View type="ul" className="flex flex-col w-[250px] p-4">
          {profileLinks?.map(({ icon, title, url }) => (
            <View type="li" key={title}>
              <Link href={url} onClick={() => toggleOpen()} className="flex items-center gap-2 p-2 rounded-md duration-300 hover:bg-primary hover:text-n0">
                <Icon name={icon || "text-2xl"} />
                {title}
              </Link>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default Profile;
