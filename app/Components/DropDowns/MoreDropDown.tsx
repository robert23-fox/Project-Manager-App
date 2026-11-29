"use client";

import { useContextApp } from "@/app/contextApp";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import { useEffect, useRef, useState } from "react";

export default function MoreDropDown() {
  const {
    openDropDownObject: { openDropDown, setOpenDropDown },
    dropDownPositionsObject: { dropDownPositions },
    selectedProjectObject: { selectedProject },
    openConfirmationWindowObject: { setOpenConfirmationWindow },
    openProjectWindowObject: { setOpenProjectWindow },
  } = useContextApp();

  const [dropDownOptions, setDropDownOptions] = useState([
    { id: 1, name: "Edit", icon: <EditOutlined /> },
    { id: 2, name: "Delete", icon: <DeleteOutlined /> },
  ]);

  const dropDownContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropDownContainer.current &&
        !dropDownContainer.current.contains(event.target as Node)
      ) {
        setOpenDropDown(false);
      }
    }

    function handleResize() {
      setOpenConfirmationWindow(false);
    }

    if (openDropDown) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("resize", handleResize);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, [openDropDown, setOpenDropDown, setOpenConfirmationWindow]);

  function clickItemHandler(id: number) {
    if (id === 1) {
      setOpenProjectWindow(true);
    }

    if (id === 2) {
      setOpenConfirmationWindow(true);
    }

    setOpenDropDown(false);
  }

  return (
    <div
      ref={dropDownContainer}
      style={{ top: dropDownPositions.top, left: dropDownPositions.left - 80 }}
      className={`flex flex-col items-center justify-center bg-white h-[100px] w-[100px] rounded-sm shadow-xl text-slate-600 gap-5 absolute z-90 ${openDropDown ? "block" : "hidden"}`}
    >
      {dropDownOptions.map((dropDownOption) => (
        <div
          key={dropDownOption.id}
          className={`flex flex-row items-center justify-center cursor-pointer hover:scale-105 hover:text-orange-400 ${dropDownOption.name === "Delete" && "hover:text-red-400"}`}
          onClick={() => clickItemHandler(dropDownOption.id)}
        >
          {dropDownOption.icon}
          <span className="text-sm">{dropDownOption.name}</span>
        </div>
      ))}
    </div>
  );
}
