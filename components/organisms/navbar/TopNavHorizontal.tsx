"use client";

import Link from "next/link";
import Image from "next/image";

// import { HorizontalLayout, Profile } from "@/components";

import type { TopNavProps } from "@/components/types";

const TopNavHorizontal = ({ setSidebarIsOpen }: TopNavProps) => (
  <nav className="bg-[#F7F7FE] dark:bg-bg3 shadow-md w-full mx-auto fixed z-40">
    <div
      className={`px-3 py-3 duration-300 navbar-top z-30 max-w-[1700px] w-full mx-auto md:py-4 xl:py-6 gap-3 flex justify-between items-center`}
    >
      <div className="flex justify-between items-center">
        <Link href="/">
          <Image
            width={174}
            height={38}
            src="/icons/icon-96x96.png"
            alt="logo"
            className="hidden lg:block"
          />
        </Link>
        <button onClick={() => setSidebarIsOpen(false)} className="xxl:hidden">
          <i className="fa-solid fa-xmark" />
        </button>
      </div>
      <div className="flex items-center gap-3 sm:gap-4 xxl:gap-6">
        {/* <ModeSwitcher /> */}
        {/* <Notification /> */}
        {/* <SwitchLanguage /> */}
        {/* <Profile className="hidden md:block" /> */}
        {/* <Search /> */}
        {/* <Profile /> */}
      </div>
    </div>
    {/* <HorizontalLayout /> */}
  </nav>
);

export default TopNavHorizontal;
