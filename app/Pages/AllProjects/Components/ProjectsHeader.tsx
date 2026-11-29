import React, { useRef } from "react";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import MenuIcon from "@mui/icons-material/Menu";
import AddButton from "@/app/Components/AddButton";
import { useContextApp } from "@/app/contextApp";

export default function ProjectsHeader() {
  return (
    <div className="flex flex-row justify-between mt-4">
      <SearchComponent />
      {/* <NewProjectButton /> */}
      <AddButton>New Project</AddButton>
    </div>
  );
}

function SearchComponent() {
  const {
    openProjectsDropDownObject: {
      openProjectsDropDown,
      setOpenProjectsDropDown,
    },
    dropDownPositionsObject: { dropDownPositions, setDropDownPositions },
  } = useContextApp();

  const searchRef = useRef<HTMLDivElement>(null);

  function handleOpenProjectsDropDown(event: React.MouseEvent) {
    // event.preventDefault();
    // event.stopPropagation();

    if (searchRef.current) {
      const rect = searchRef.current.getBoundingClientRect();
      const { top, left } = rect;

      setDropDownPositions({
        top: top + window.scrollX + 40,
        left: left + window.scrollY + 10,
      });
    }

    setOpenProjectsDropDown(!openProjectsDropDown);
  }
  return (
    <div className="flex flex-row items-center">
      <div
        ref={searchRef}
        onClick={handleOpenProjectsDropDown}
        className="text-slate-600 cursor-pointer hover:scale-105 flex flex-col items-center"
      >
        <SearchIcon />
        <div className="border border-orange-500 w-8 mt-1"></div>
      </div>
      <div>
        <input
          type="text"
          placeholder="Search a project..."
          className="text-slate-600 outline-none px-5"
        />
        <div className="border border-slate-200 w-full mt-1"></div>
      </div>
    </div>
  );
}
