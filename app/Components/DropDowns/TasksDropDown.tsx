"use client";

import { useEffect, useRef, useState, RefObject } from "react";
import { useTaskFormContext } from "../Window/TasksWindow";
import PriorityListComponents from "./TasksDropDown/PriorityListComponents";
import ProjectListComponents from "./TasksDropDown/ProjectListComponents";
import { createPortal } from "react-dom";

type TaskDropDownProps = {
  dropdownRef: RefObject<HTMLDivElement | null>;
};

export default function TasksDropDown({ dropdownRef }: TaskDropDownProps) {
  const {
    openTaskDropDownObject: { openTaskDropDown },
    clickedSelectionObject: { clickedSelection },
    taskDropDownPositionsObject: { taskDropDownPositions },
  } = useTaskFormContext();

  // const taskDropDownContainer = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition =
    clickedSelection === "priority"
      ? { top: 70, left: -430 }
      : { top: 70, left: 0 };

  if (!mounted) return null;

  return createPortal(
    <div
      ref={dropdownRef}
      style={{
        position: "fixed",
        top: taskDropDownPositions.top + updatePosition.top,
        left: taskDropDownPositions.left + updatePosition.left,
        width: taskDropDownPositions.width,
      }}
      className={`${openTaskDropDown ? "block" : "hidden"} z-90`}
    >
      {clickedSelection === "project" ? (
        <ProjectListComponents />
      ) : (
        <PriorityListComponents />
      )}
    </div>,
    document.body,
  );
}
