"use client";

import { ButtonIcon, Image, Link, Text, View } from "@/components";

import { useDropdown } from "@/hooks";
import notifications from "@/mocks/notifications";

const Notification = () => {
  const { open, ref, toggleOpen } = useDropdown();

  return (
    <View className="relative" ref={ref}>
      <ButtonIcon action={toggleOpen} iconLeft={{ name: "bell:bx", size: "sm" }} />
      <View
        className={`bg-n0 border dark:border-n500 dark:bg-n800 rounded-md max-sm:origin-top ltr:sm:origin-top-right rtl:sm:origin-top-left rtl:max-sm:-left-[142px] ltr:max-sm:-right-[142px] ltr:sm:right-0 rtl:sm:left-0 shadow-lg absolute top-full duration-300 ${open
          ? "opacity-100 scale-100 visible mt-2"
          : "opacity-0 scale-0 invisible"
          }`}
      >
        <View className="flex justify-between items-center lg:px-4 p-3 border-b dark:border-n500">
          <Text type="h5">Notifications</Text>
          <Link
            href="/notifications"
            onClick={toggleOpen}
            className="text-primary text-sm"
          >
            View All
          </Link>
        </View>
        <View type="ul" className="flex flex-col w-[310px] p-4">
          {notifications?.map(({ id, activity, img, name, time }) => (
            <View
              key={id}
              className="flex gap-2 cursor-pointer p-2 rounded-md hover:bg-primary/10 duration-300"
            >
              <Image
                src={img}
                alt={name}
                width={40}
                height={40}
                className="rounded-full aspect-square object-cover h-12 w-12"
              />
              <View className="text-sm">
                <View className="flex gap-1">
                  <Text className="font-medium">{name}</Text>
                  <Text>{activity}</Text>
                </View>
                <Text className="text-n100 dark:text-n50 text-xs">{time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default Notification;
