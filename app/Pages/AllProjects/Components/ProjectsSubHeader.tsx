import React, { useRef } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useContextApp } from "@/app/contextApp";
import { KeyboardArrowUpOutlined } from "@mui/icons-material";

export default function ProjectsSubHeader() {
  const {
    sortingDropDownPositionsObject: { setSortingDropDownPositions },
    openSortingDropDownObject: { openSortingDropDown, setOpenSortingDropDown },
    sortingOptionsObject: { sortingOptions },
  } = useContextApp();

  const sortingRef = useRef<HTMLDivElement>(null);

  function handleOpenSortingDropDown(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();

    if (sortingRef.current) {
      const rect = sortingRef.current.getBoundingClientRect();
      const { top, left } = rect;

      setSortingDropDownPositions({
        top: top + window.scrollY + 30,
        left: left + window.scrollX,
      });
    }

    setOpenSortingDropDown(!openSortingDropDown);
  }

  let sortingLabel = "";
  const flatten = sortingOptions
    .flatMap((option) => option.options)
    .find((option) => option.selected);

  if (flatten) {
    if (flatten.label === "A-Z" || flatten.label === "Z-A") {
      sortingLabel = `Order ${flatten.label}`;
    } else {
      sortingLabel = `${flatten.label} Projects`;
    }
  }
  return (
    <div className="flex justify-between mt-20">
      <h2 className="text-slate-800 text-2xl font-bold poppins max-lg:text-lg">
        My Projects
      </h2>
      <div className="flex gap-2 max-lg:gap-1 items-center font-semibold">
        <span className="text-slate-300 text-md max-lg:text-sm">Sort By</span>
        <div
          ref={sortingRef}
          className="text-slate-800  cursor-pointer flex items-center"
          onClick={handleOpenSortingDropDown}
        >
          <span
            className={`max-lg:text-sm ${openSortingDropDown ? "text-orange-600" : "text-slate-800"}`}
          >
            {sortingLabel}
          </span>
          {openSortingDropDown ? (
            <KeyboardArrowUpOutlined className="text-orange-600" />
          ) : (
            <KeyboardArrowDownIcon />
          )}
        </div>
      </div>
    </div>
  );
}
