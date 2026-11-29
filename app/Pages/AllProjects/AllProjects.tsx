import React from "react";
import StatsRightSideBar from "./Components/StatsRightSideBar";
import ProjectsHeader from "./Components/ProjectsHeader";
import ProjectsSubHeader from "./Components/ProjectsSubHeader";
import AllProjectsSection from "./Components/AllProjectsSection";

export default function AllProjects() {
  return (
    <div className="bg-gray-100 w-full text-slate-600 flex ml-12 max-[940px]:ml-0">
      <ProjectsSectionArea />
      <StatsRightSideBar />
    </div>
  );
}

function ProjectsSectionArea() {
  return (
    <div className="w-[78%] max-lg:w-full h-screen flex flex-col p-10">
      <ProjectsHeader />
      <ProjectsSubHeader />
      <AllProjectsSection />
    </div>
  );
}
