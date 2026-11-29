import React from "react";
import SingleProjectCard from "./SingleProjectCard";
import { useContextApp } from "@/app/contextApp";
import ProjectEmptyScreen from "@/app/Components/EmptyScreens/ProjectEmptyScreen";
import { sortingProjectsAction } from "@/app/functions/sortingOptions";

export default function AllProjectsSection() {
  const {
    allProjectsObject: { allProjects },
    openDropDownObject: { openDropDown },
    sortingOptionsObject: { sortingOptions },
  } = useContextApp();

  const selectedSortingOption = sortingOptions
    .flatMap((category) => category.options)
    .find((option) => option.selected);

  const sortedProjects = sortingProjectsAction(
    allProjects,
    selectedSortingOption?.value,
  );

  return (
    <div
      className={`mt-6 overflow-x-auto ${openDropDown ? "overflow-hidden" : "overflow-auto"}`}
    >
      {allProjects.length === 0 ? (
        <ProjectEmptyScreen />
      ) : (
        <ul className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {sortedProjects.map((project) => (
            <SingleProjectCard key={project.id} project={project} />
          ))}
        </ul>
      )}
    </div>
  );
}
