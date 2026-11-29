"use client";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import { useContextApp } from "@/app/contextApp";
// import React from "react";
// import AddIcon from "@mui/icons-material/Add";
import MenuIcon from "@mui/icons-material/Menu";
// import { useContextApp } from "../contextApp";
import AddButton from "@/app/Components/AddButton";

export default function TaskHeader() {
  return (
    <div className="flex justify-between w-full">
      <SearchComponent />
      <AddButton>New Task</AddButton>
      {/* <NewTaskButton /> */}
    </div>
  );
}

function SearchComponent() {
  return (
    <div className="flex flex-row items-center">
      <div className="text-slate-600 cursor-pointer hover:scale-105 flex flex-col items-center">
        <SearchIcon />
        <div className="border border-orange-500 w-8 mt-1"></div>
      </div>
      <div>
        <input
          type="text"
          placeholder="Search a task..."
          className="text-slate-600 outline-none px-5"
        />
        <div className="border border-slate-200 w-full mt-1"></div>
      </div>
    </div>
  );
}

// function NewTaskButton() {
//   return (
//     <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-500 transition flex flex-row items-center gap-2 cursor-pointer active:scale-95">
//       <AddIcon />
//       <span>New Project</span>
//     </button>
//   );
// }

// function AddButton({ children }: { children: React.ReactNode }) {
//   const {
//     openSideBarObject: { openSideBar, setOpenSideBar },
//   } = useContextApp();
//   return (
//     <div className="flex gap-3 items-center justify-center">
//       <button className="bg-orange-600 text-white px-2 pr-3 py-2 text-[14px] rounded-md flex gap-1 items-center hover:opacity-85 active:opacity-70 max-sm:pr-2">
//         <AddIcon sx={{ fontSize: "22px" }} />
//         <span className="max-sm:hidden">{children}</span>
//       </button>
//       <div className="bg-slate-200 p-2 rounded-md hover:bg-orange-100 transition-colors group duratione-300 curspor-pointer hidden max-sm:block">
//         <MenuIcon
//           onClick={(e) => {e.stopPropagation()
//              setOpenSideBar(!openSideBar)}}
//           className="text-slate-400 h-9 cursor-pointer group-hover:text-orange-600 transition-colors duration-300 "
//         />
//       </div>
//     </div>
//   );
// }
