import React from "react";
import TaskHeader from "./Components/TaskHeader";
import TasksSubHeader from "./Components/TasksSubHeader";
import TaskList from "./Components/TaskList";

export default function AllTAsksContainer() {
  return (
    <div className=" w-full p-10 py-14 max-sm:p-8 max-sm:py-9 text-slate-800 flex flex-col gap-1 max-sm:gap-8 max-md:ml-0 bg-gray-100 ml-12 max-[940px]:ml-0 min-h-screen">
      <TaskHeader />
      <TasksSubHeader />
      <TaskList />
    </div>
  );
}
