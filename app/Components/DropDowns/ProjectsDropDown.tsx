import { useContextApp } from "@/app/contextApp";
import { Project } from "@/app/Data/AllProjects";
import { getIconComponent } from "@/app/functions/IconActions";
import { DensitySmallOutlined } from "@mui/icons-material";
import { useEffect, useRef } from "react";

export default function ProjectsDropDown() {
  const {
    allProjectsObject: { allProjects },
    openProjectsDropDownObject: {
      openProjectsDropDown,
      setOpenProjectsDropDown,
    },
    dropDownPositionsObject: { dropDownPositions },
  } = useContextApp();

  const dropDownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(event.target as Node)
      ) {
        setOpenProjectsDropDown(false);
      }
    }

    function handleResize() {
      setOpenProjectsDropDown(false);
    }

    if (openProjectsDropDown) {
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
  }, [openProjectsDropDown, setOpenProjectsDropDown]);

  return (
    <div
      ref={dropDownRef}
      style={{ top: dropDownPositions.top, left: dropDownPositions.left }}
      className={`${openProjectsDropDown ? "block" : "hidden"} absolute bg-white p-3 top-12 left-44 z-90 border w-[210px] select-none shadow-xl rounded-lg flex flex-col gap-2`}
    >
      <AllProjectsItem />
      <hr className="w-[80%] text-slate-400 mx-auto my-1 opacity-55"></hr>
      <>
        {allProjects.map((singleProject, index) => (
          <SingleProject key={index} singleProject={singleProject} />
        ))}
      </>
    </div>
  );
}

function AllProjectsItem() {
  const {
    openProjectsDropDownObject: { setOpenProjectsDropDown },
    chosenProjectObject: { chosenProject, setChosenProject },
  } = useContextApp();

  return (
    <div
      onClick={() => {
        setChosenProject(null);
        setOpenProjectsDropDown(false);
      }}
      className={`flex flex-row items-center justify-between gap-7 rounded-lg text-slate-600 cursor-pointer`}
    >
      <div className="flex gap-2 items-center">
        {/* Icon */}
        <div>
          <DensitySmallOutlined className="text-orange-600 text-[22px]" />
        </div>
        <span className="text-[13px] mt-1 hover:text-orange-600 cursor-pointer">
          All Projects
        </span>
      </div>
    </div>
  );
}

function SingleProject({ singleProject }: { singleProject: Project }) {
  const {
    allProjectsObject: { allProjects },
    openProjectsDropDownObject: { setOpenProjectsDropDown },
    chosenProjectObject: { chosenProject, setChosenProject },
  } = useContextApp();

  function handleTheProjectClick(projectId: string) {
    const findProject = allProjects.find((project) => project.id === projectId);

    if (findProject) {
      setChosenProject(findProject);
    }

    setOpenProjectsDropDown(false);
  }

  return (
    <div
      onClick={() => handleTheProjectClick(singleProject.id)}
      className={`${chosenProject?.id === singleProject.id && "border border-orange-600 bg-orange-50"}flex flex-row items-center justify-between gap-7 p-2 rounded-lg text-slate-600 cursor-pointer`}
    >
      <div className="flex gap-2 items-center">
        <div>
          {" "}
          {getIconComponent(singleProject.icon, "text-orange-600", "22px")}{" "}
        </div>
        <span className="text-[13px] mt-1 hover:text-orange-600 cursor-pointer">
          {singleProject.title}
        </span>
      </div>
    </div>
  );
}
