import React, { useRef } from "react";
import SplitscreenIcon from "@mui/icons-material/Splitscreen";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useContextApp } from "@/app/contextApp";
import { Task } from "@/app/Data/AllProjects";
import { getIconComponent } from "@/app/functions/IconActions";

export default function TasksSubHeader() {
  const {
    chosenProjectObject: { chosenProject, setChosenProject },
    allProjectsObject: { allProjects },
    dropDownPositionsObject: { dropDownPositions, setDropDownPositions },
    openProjectsDropDownObject: {
      openProjectsDropDown,
      setOpenProjectsDropDown,
    },
    sortingDropDownPositionsObject: { setSortingDropDownPositions },
    openSortingDropDownObject: { openSortingDropDown, setOpenSortingDropDown },
    sortingOptionsObject: { sortingOptions },
  } = useContextApp();

  function allTasksInAllProjects() {
    return allProjects.reduce((acc, project) => acc + project.tasks.length, 0);
  }

  function calculateCompletedTasks(tasks: Task[]) {
    return tasks.filter((task) => task.status === "Completed").length;
  }

  //If no project is chosen, return the total number of tasks of all projects
  //otherwise return the number of tasks of the chosen project
  const totalTasks = chosenProject
    ? chosenProject.tasks.length
    : allTasksInAllProjects();

  // If no project is chosen, return the completed tasks of all projects
  //otherwise return all completed tasks of chosen projects by using the function calculateCompletedTasks
  //

  const completedTasks = chosenProject
    ? calculateCompletedTasks(chosenProject.tasks)
    : allProjects.reduce(
        (acc, project) => acc + calculateCompletedTasks(project.tasks),
        0,
      );

  // Calculate the completed percentage
  const completionPercentage =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // console.log(allTasksInAllProjects());
  const projectsDropDownRef = useRef<HTMLDivElement>(null);

  function handleOpenProjectsDropDown() {
    if (projectsDropDownRef.current) {
      const rect = projectsDropDownRef.current.getBoundingClientRect();
      const { top, left } = rect;

      setDropDownPositions({
        top: top + window.scrollX + 30,
        left: left + window.scrollY + 10,
      });
    }

    setOpenProjectsDropDown(!openProjectsDropDown);
  }

  const sortingContainer = useRef<HTMLDivElement>(null);

  function handleOpenSortingDropDown() {
    if (sortingContainer.current) {
      const rect = sortingContainer.current.getBoundingClientRect();

      setSortingDropDownPositions({
        top: rect.top + 25,
        left: rect.left + 25,
      });
    }

    setOpenSortingDropDown(!openSortingDropDown);
  }

  let sortingLabel = "";

  const flatten = sortingOptions
    .flatMap((category) => category.options)
    .find((option) => option.selected);

  if (flatten) {
    if (flatten.label === "A-Z" || flatten.label === "Z-A") {
      sortingLabel = `Order ${flatten.label}`;
    } else {
      sortingLabel = `${flatten.label} Tasks`;
    }
  }

  return (
    <div className="flex justify-between items-center mt-20">
      {/* Tasks header */}
      <div className="flex flex-col gap-3 max-sm:gap-2">
        <div className="flex flex-row gap-2 items-center">
          <div className=" bg-orange-600 p-2 rounded-md text-white">
            {chosenProject ? (
              getIconComponent(chosenProject.icon, "text-white")
            ) : (
              <SplitscreenIcon />
            )}
          </div>
          <div className="flex flex-col item-start gap-2">
            {/* Project chosen || All Projects */}
            <div
              ref={projectsDropDownRef}
              onClick={handleOpenProjectsDropDown}
              className="flex flex-row gap-2 items-center cursor-pointer"
            >
              <h2 className="text-slate-800 font-bold hover:opacity-85">
                {chosenProject ? chosenProject.title : "All Projects"}
              </h2>
              <div className="bg-slate-400 text-white p-0.5 px-2 rounded-md max-sm:hidden hover:underline">
                {totalTasks}
              </div>
              <KeyboardArrowDownIcon />
            </div>
            {/* Completion Bar percentage */}
            <div className="flex gap-1 items-center ">
              <li className="flex flex-row items-center justify-center gap-4 max-sm:w-[170px] max-[420px]:w-[130px]">
                <div className="text-[12px] w-[280px] h-1 bg-slate-200 rounded-md overflow-auto">
                  <div
                    style={{ width: `${completionPercentage}%` }}
                    className="h-full bg-orange-600 rounded-r-xl"
                  ></div>
                </div>
                <p className="text-[12px] text-slate-400 ml-3">{`${completionPercentage.toFixed(0)}% Completed`}</p>
              </li>
            </div>
          </div>
        </div>
      </div>
      {/* Sort By */}
      <div
        ref={sortingContainer}
        className="flex max-sm:flex-col max-sm:gap-0.5 max-sm:items-start gap-2 items-center justify-center"
      >
        <p className="text-sm text-slate-400 font-semibold">Sort By</p>
        <div
          onClick={handleOpenSortingDropDown}
          className="flex text-sm text-slate-800 font-bold gap-1 items-center cursor-pointer hover:underline"
        >
          <p>{sortingLabel}</p>
          <KeyboardArrowDownIcon />
        </div>
      </div>
    </div>
  );
}
