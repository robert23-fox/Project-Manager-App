import { getIconComponent } from "@/app/functions/IconActions";
import {
  ProjectWithSelection,
  useTaskFormContext,
} from "../../Window/TasksWindow";
import { useEffect, useRef } from "react";

export default function ProjectListComponents() {
  const {
    updateAllProjectsObject: { updateAllProjects },
    openTaskDropDownObject: { setOpenTaskDropDown, openTaskDropDown },
  } = useTaskFormContext();

  const projectsSelectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        projectsSelectionRef.current &&
        !projectsSelectionRef.current.contains(event.target as Node)
      ) {
        setOpenTaskDropDown(false);
      }
    }

    function handleResize() {
      setOpenTaskDropDown(false);
    }

    if (openTaskDropDown) {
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
  }, [openTaskDropDown, setOpenTaskDropDown]);

  return (
    <div
      ref={projectsSelectionRef}
      className="text-slate-600 shadow-lg rounded-xl flex flex-col gap-2 p-1  z-90 bg-white "
    >
      {updateAllProjects.map((singleProject, index) => (
        <SingleProject
          key={index}
          index={index}
          singleProject={singleProject}
        />
      ))}
    </div>
  );
}

function SingleProject({
  index,
  singleProject,
}: {
  index: number;
  singleProject: ProjectWithSelection;
}) {
  const {
    updateAllProjectsObject: { setUpdateAllProjects },
    projectObject: { setProject },
    openTaskDropDownObject: { setOpenTaskDropDown },
  } = useTaskFormContext();

  function updateTheProjectIndex(index: number) {
    setProject(singleProject);

    setUpdateAllProjects((prevState) =>
      prevState.map((sProject, i) => ({
        ...sProject,
        isSelected: index === i,
      })),
    );

    setOpenTaskDropDown(false);
  }

  return (
    <div
      onClick={() => updateTheProjectIndex(index)}
      className={`${singleProject.isSelected && "bg-orange-100 border border-orange-200"} p-2 rounded-md flex gap-4 items-center hover:bg-orange-50`}
    >
      <span>{getIconComponent(singleProject.icon)}</span>
      <span>{singleProject.title}</span>
    </div>
  );
}
