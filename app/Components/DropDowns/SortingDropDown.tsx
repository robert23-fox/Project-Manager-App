import { useContextApp } from "@/app/contextApp";
import {
  sortingProjectsAction,
  sortingTasksAction,
} from "@/app/functions/sortingOptions";
import { useEffect, useRef } from "react";

export default function SortingDropDown() {
  const {
    sortingOptionsObject: { sortingOptions, setSortingOptions },
    openSortingDropDownObject: { openSortingDropDown, setOpenSortingDropDown },
    sortingDropDownPositionsObject: { sortingDropDownPositions },
    sideBarMenuObject: { sideBarMenu },
    allProjectsObject: { allProjects, setAllProjects },
    allTasksObject: { allTasks, setAllTasks },
  } = useContextApp();

  const sortingContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        sortingContainer.current &&
        !sortingContainer.current.contains(e.target as Node)
      ) {
        setOpenSortingDropDown(false);
      }
    }

    function handleResize() {
      // close the drop down menu when the window resize
      setOpenSortingDropDown(false);
    }

    if (openSortingDropDown) {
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
  }, [openSortingDropDown, setOpenSortingDropDown]);

  function handleSelectedProject(categoryIndex: number, optionIndex: number) {
    const updatedSortingOptions = sortingOptions.map((category, cIndex) => ({
      ...category,
      options: category.options.map((option, oIndex) => ({
        ...option,
        selected: categoryIndex === cIndex && optionIndex === oIndex,
      })),
    }));

    setSortingOptions(updatedSortingOptions);

    const selectedOption = updatedSortingOptions
      .flatMap((option) => option.options)
      .find((option) => option.selected);

    if (sideBarMenu[0].isSelected) {
      const filteredProjects = sortingProjectsAction(
        allProjects,
        selectedOption?.value,
      );

      setAllProjects(filteredProjects);
    } else if (sideBarMenu[1].isSelected) {
      const filteredTasks = sortingTasksAction(allTasks, selectedOption?.value);

      setAllTasks(filteredTasks);
    }
  }

  useEffect(() => {
    const currentSortingOption = sortingOptions
      .flatMap((category) => category.options)
      .find((option) => option.selected);

    const selectedOption = currentSortingOption;
    const sortedTasks = sortingTasksAction(allTasks, selectedOption?.value);
    if (JSON.stringify(sortedTasks) !== JSON.stringify(allTasks)) {
      setAllTasks(sortedTasks);
    }
  }, [sortingOptions, allTasks]);

  return (
    <div
      ref={sortingContainer}
      style={{
        top: sortingDropDownPositions.top,
        left: sortingDropDownPositions.left,
      }}
      className={` ${openSortingDropDown ? "block" : "hidden"} absolute  bg-white text-sm  z-60 px-5 border-slate-50 py-6 w-40 selected-none shadow-md rounded-lg flex flex-col`}
    >
      {sortingOptions.map((category, categoryIndex) => (
        <div
          key={categoryIndex}
          className="flex flex-col gap-1 text-slate-700 cursor-pointer"
        >
          <span
            className={`text-[13px] font-bold ${category.category === "Date" ? "mt-5" : ""}`}
          >
            {category.category}
          </span>
          <div>
            {category.options.map((option, optionIndex) => (
              <div key={optionIndex}>
                <span
                  onClick={() =>
                    handleSelectedProject(categoryIndex, optionIndex)
                  }
                  className={`${option.selected ? "text-orange-600" : "text-slate-500"} cursor-pointer hover:text-orange-600`}
                >
                  {option.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
