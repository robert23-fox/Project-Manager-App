import React, { useMemo } from "react";
import SplitscreenIcon from "@mui/icons-material/Splitscreen";
import { useContextApp } from "@/app/contextApp";
import { Project } from "@/app/Data/AllProjects";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import { getIconComponent } from "@/app/functions/IconActions";

export default function StatsRightSideBar() {
  const {
    allProjectsObject: { allProjects },
  } = useContextApp();

  const { completedProjects, completedTasks, percentageCompleted } =
    useMemo(() => {
      const completedProjects: Project[] = [];
      let completedTasks: number = 0;

      allProjects.forEach((project) => {
        project.tasks.forEach((task) => {
          if (task.status === "Completed") completedTasks++;
        });

        if (
          project.tasks.length > 0 &&
          project.tasks.every((task) => task.status === "Completed")
        ) {
          completedProjects.push(project);
        }
      });

      const percentage =
        completedProjects.length > 0
          ? Math.round((completedProjects.length / allProjects.length) * 100)
          : 0;

      return {
        completedProjects,
        completedTasks,
        percentageCompleted: percentage,
      };
    }, [allProjects]);

  return (
    <div className="w-[22%] flex flex-col justify-center itams-centers max-lg:hidden">
      <div className="h-[90%] w-[90%] bg-white rounded-2xl shadow-md mx-auto my-auto flex flex-col hover:shadow-lg transition-shadow duration-300 p-5 max-xl:p-2">
        <Header />
        <CircularChart
          percentageCompleted={percentageCompleted}
          completedTasks={completedTasks}
          completedProject={completedProjects}
        />
        <ProjectsCompletedList completedProjects={completedProjects} />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="p-6 max-xl:p-2 max-md:p-4 border-b border-slate-200 flex flex-col items-center justify-center">
      <h2 className="text-lg font-bold">Project Completed</h2>
    </div>
  );
}

function CircularChart({
  percentageCompleted,
  completedTasks,
  completedProject,
}: {
  percentageCompleted: number;
  completedTasks: number;
  completedProject: Project[];
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-40 h-40 mt-8">
        <CircularProgressbar
          value={percentageCompleted}
          text={`${percentageCompleted}%`}
          styles={{
            ...buildStyles({
              textSize: "16px",
              textColor: "#f97316",
              pathColor: "rgba(234, 88, 12, 1)",
              trailColor: "#f1f5f9",
            }),
            text: {
              dominantBaseline: "central",
              textAnchor: "middle",
            },
          }}
        />
      </div>
      <div className="flex flex-col items-center">
        <p className="text-slate-800 font-bold text-md mt-2 max-xs:mt-1 gap-1 flex items-center">
          <span>{completedProject.length}</span>
          {completedProject.length > 1
            ? "Projects"
            : completedProject.length < 1
              ? "Projects"
              : "Project"}{" "}
          Completed
        </p>
        <p className="text-slate-400 text-xs gap-1 flex items-center">
          <span>{completedTasks}</span>
          Tasks done
        </p>
      </div>
    </div>
  );
}

function ProjectsCompletedList({
  completedProjects,
}: {
  completedProjects: Project[];
}) {
  return (
    <ul className="p-4 overflow-auto">
      {completedProjects.map((project, projectIndex) => (
        <li
          key={projectIndex}
          className="flex gap-3 items-center border-b border-slate-100 p-4 hover:shadow-md transition-shadow duration-300 rounded-lg cursor-pointer"
        >
          <div className="bg-orange-600 p-2 rounded-lg text-white">
            {getIconComponent(project.icon, "text-white")}
            {/* <SplitscreenIcon className="text-white" /> */}
          </div>
          <div>
            <h1 className="font-bold text-md">{project.title}</h1>
            <p className="flex gap-1 text-slate-400 text-sm">
              <span>{project.tasks.length}</span>Tasks
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
