"use client";
import React, { useContext, useEffect, useRef } from "react";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import BorderAllIcon from "@mui/icons-material/BorderAll";
import SplitscreenIcon from "@mui/icons-material/Splitscreen";
import LogoutIcon from "@mui/icons-material/Logout";
import { useContextApp } from "../contextApp";
import { dividerClasses, SvgIconProps } from "@mui/material";
import { SideBarMenuItem } from "../types/AppTypes";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

export default function SideBar() {
  const {
    openSideBarObject: { openSideBar, setOpenSideBar },
    sideBarMenuObject: { sideBarMenu, setSideBarMenu },
    sortingOptionsObject: { setSortingOptions },
    initialSortingOptionsObject: { initialSortingOptions },
  } = useContextApp();

  const { user } = useUser();

  const sideBarMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutsite(event: MouseEvent) {
      if (
        sideBarMenuRef.current &&
        !sideBarMenuRef.current.contains(event.target as Node)
      ) {
        setOpenSideBar(false);
      }
    }

    if (openSideBar) {
      document.addEventListener("mousedown", handleClickOutsite);
    } else {
      document.removeEventListener("mousedown", handleClickOutsite);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutsite);
    };
  }, [openSideBar, setOpenSideBar]);

  useEffect(() => {
    sideBarMenu.map((item) => {
      if (item.isSelected) {
        setSortingOptions(initialSortingOptions);
      }
    });
  }, [initialSortingOptions, sideBarMenu, setSortingOptions]);

  return (
    <div
      ref={sideBarMenuRef}
      className={`${openSideBar ? "w-[280px] fixed shadow-xl" : "w-[97px]max-sm:hidden max-[940px]:hidden"} fixed top-0 left-0 bg-gray-50 text-slate-800 h-screen flex flex-col items-center justify-between py-4 px-4 z-60`}
    >
      <Logo openSideBar={openSideBar} />
      {user && (
        <Menu
          openSideBar={openSideBar}
          sideBarMenu={sideBarMenu}
          setSideBarMenu={setSideBarMenu}
        />
      )}
      <Profile openSideBar={openSideBar} />
    </div>
  );
}

type LogoProps = {
  openSideBar: boolean;
};
function Logo({ openSideBar }: LogoProps) {
  return (
    <Link href="/" className="mt-6 flex items-center gap-1">
      <TaskAltIcon
        sx={{ fontSize: "40px" }}
        className="text-orange-600 hover:scale-105 transition-scale duration-300"
      />
      {openSideBar && (
        <div className="flex items-center gap-1 text-xl font-semibold">
          <span className="text-slate-900">Project</span>
          <span className="text-slate-500">Master</span>
        </div>
      )}
    </Link>
  );
}

type MenuProps = {
  openSideBar: boolean;
  sideBarMenu: SideBarMenuItem[];
  setSideBarMenu: React.Dispatch<React.SetStateAction<SideBarMenuItem[]>>;
};
function Menu({ openSideBar, sideBarMenu, setSideBarMenu }: MenuProps) {
  const iconMap: Record<string, React.ComponentType<SvgIconProps>> = {
    "1": BorderAllIcon,
    "2": SplitscreenIcon,
    "3": LogoutIcon,
  };

  function handleClickedItem(id: number) {
    const updateMenuSideBar = sideBarMenu.map((item) => {
      if (item.id === id) {
        return { ...item, isSelected: true };
      }

      return { ...item, isSelected: false };
    });

    setSideBarMenu(updateMenuSideBar);
  }
  return (
    <div className="flex flex-col gap-6 items-baseline">
      {sideBarMenu.map((menuItem) => {
        const IconCompenent = iconMap[menuItem.id.toString()];

        return (
          <div
            onClick={() => {
              if (menuItem.id === 1 || menuItem.id === 2 || menuItem.id === 3) {
                handleClickedItem(menuItem.id);
              }
            }}
            key={menuItem.id}
            className="relative group flex items-center gap-2 cursor-pointer"
          >
            <IconCompenent
              sx={{ fontSize: "25px" }}
              className={`${
                menuItem.isSelected ? "text-orange-600" : "text-slate-300"
              }`}
            />

            {openSideBar ? (
              <span
                className={`${
                  menuItem.isSelected ? "text-orange-600" : "text-slate-300"
                }`}
              >
                {menuItem.name}
              </span>
            ) : (
              <span
                className="
        absolute left-full ml-3
        bg-slate-600 text-white
        text-xs font-medium
        px-2 py-1 rounded-md
        whitespace-nowrap
        opacity-0 invisible
        group-hover:opacity-100
        group-hover:visible
        transition-all duration-200
        z-50
      "
              >
                {menuItem.name}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

type ProfileProps = {
  openSideBar: boolean;
};

function Profile({ openSideBar }: ProfileProps) {
  const { user } = useUser();

  if (!user) {
    return (
      <div className="w-[29px] h-[29px] bg-orange-600 rounded-md cursor-pointer mb-6"></div>
    );
  }
  return (
    <div className="mb-6">
      <Image
        alt=""
        className="rounded-md"
        src={user.imageUrl}
        width={33}
        height={33}
      />
      {openSideBar && (
        <ul>
          <li className="font-bold text-[14px]">
            {user.lastName} {user.firstName}
          </li>
          <li>{user.primaryEmailAddress?.emailAddress}</li>
        </ul>
      )}
    </div>
  );
}
