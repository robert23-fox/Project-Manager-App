"use client";
import SideBar from "../Components/SideBar";
import { useContextApp } from "../contextApp";
import AllProjects from "../Pages/AllProjects/AllProjects";
import IconsWindow from "../Components/Window/IconsWindow";
import ProjectWindow from "../Components/Window/ProjectWindow";
import AllTasksContainer from "../Pages/AllTasks/AllTasks";
import MoreDropDown from "../Components/DropDowns/MoreDropDown";
import ConfirmationWindow from "../Components/Window/ConfirmationWindow";
import { Toaster } from "react-hot-toast";
import SortingDropDown from "../Components/DropDowns/SortingDropDown";
import ProjectsDropDown from "../Components/DropDowns/ProjectsDropDown";
import TasksWindow from "../Components/Window/TasksWindow";
import Logout from "../Pages/Logout/Logout";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  const {
    openSideBarObject: { openSideBar },
    sideBarMenuObject: { sideBarMenu },
    openProjectWindowObject: { openProjectWindow },
    openConfirmationWindowObject: { openConfirmationWindow },
    openTasksWindowObject: { openTasksWindow },
  } = useContextApp();

  const { user } = useUser();

  const componentMap: Record<number, React.ReactNode> = {
    1: <AllProjects />,
    2: <AllTasksContainer />,
    3: <Logout />,
  };

  const componentKey = sideBarMenu.findIndex((item) => item.isSelected);

  const selectedComponent = componentMap[componentKey + 1] || null;

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center bg-gray-200 w-full h-screen poppins text-slate-800 gap-5">
        <SideBar />
        <p className="text-sm">You have to log in</p>
        <div className="flex flex-row gap-5">
          <Link
            href="/sign-in"
            className="bg-orange-600 p-2 px-4 rounded-lg text-slate-50 hover:opacity-85 cursor-pointer border-none"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="bg-orange-600 p-2 px-4 rounded-lg text-slate-50 hover:opacity-85 cursor-pointer border-none"
          >
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex poppins h-full">
      <TasksWindow />
      <ProjectsDropDown />
      <SortingDropDown />
      <Toaster />
      <ConfirmationWindow />
      <MoreDropDown />
      <ProjectWindow />
      <IconsWindow />
      {/* Soft Layer */}
      {(openSideBar ||
        openProjectWindow ||
        openConfirmationWindow ||
        openTasksWindow) && (
        <div
          className={`h-full w-full ${openProjectWindow || openConfirmationWindow || openTasksWindow ? "z-70" : "z-50"} z-50 bg-slate-900 fixed opacity-30`}
        ></div>
      )}
      <SideBar />
      {/* Selected component */}
      {selectedComponent && selectedComponent}
    </div>
  );
}
