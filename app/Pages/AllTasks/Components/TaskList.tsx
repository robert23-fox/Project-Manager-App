import React, { useLayoutEffect, useMemo, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import ListIcon from "@mui/icons-material/List";
import CachedIcon from "@mui/icons-material/Cached";
import CircleIcon from "@mui/icons-material/Circle";
import EditNoteIcon from "@mui/icons-material/EditNote";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useContextApp } from "@/app/contextApp";
import { Project, Task } from "@/app/Data/AllProjects";
import DoneIcon from "@mui/icons-material/Done";
import AssignmentLateIcon from "@mui/icons-material/AssignmentLate";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { LibraryAdd } from "@mui/icons-material";
import { updateStatus } from "@/app/functions/taskFunction";

export default function TaskList() {
  const {
    chosenProjectObject: { chosenProject },
    tabsOptionsObject: { tabsOptions },
    allTasksObject: { allTasks },
  } = useContextApp();

  // const allTasks = allProjects.flatMap((project) => project.tasks);

  const filteredTasks = useMemo(() => {
    // 1. Filter by project
    let tasks = chosenProject
      ? allTasks.filter((task) => task.projectName === chosenProject.title)
      : allTasks;

    // 2. If there are no tasks at all;
    if (tasks.length === 0) {
      return {
        tasks: [],
        emptyState: "no-tasks",
      };
    }

    // 3. Filtere by selected tab
    const isCompletedTab = tabsOptions[1].isSelected;

    tasks = tasks.filter((task) =>
      isCompletedTab
        ? task.status === "Completed"
        : task.status === "In Progress",
    );

    // 4. There are tasks, but none for this tab
    if (tasks.length === 0) {
      return {
        tasks: [],
        emptyState: isCompletedTab ? "no-completed" : "no-in-progress",
      };
    }

    // 5. We have tasks to display
    return {
      tasks,
      emptyState: null,
    };
  }, [allTasks, chosenProject, tabsOptions]);

  return (
    <div className="ml-12 max-sm:ml-0 mt-11 flex flex-col gap-4">
      <Tabs />

      <div className="flex flex-col gap-4">
        {filteredTasks.emptyState === "no-tasks" && (
          <div>
            {" "}
            <div className="flex flex-col gap-2 justify-center items-center text-slate-400 opacity-80 hover:text-orange-400  mt-50 text-xl">
              <LibraryAdd fontSize="large" />
              <span>No task created yet...</span>
            </div>
          </div>
        )}

        {filteredTasks.emptyState === "no-completed" && (
          <div>
            <div className="flex flex-col justify-center items-center mt-50 text-2xl text-slate-400">
              <h1>No tasks completed yet</h1>
              <AssignmentLateIcon
                fontSize="large"
                className="text-slate-400 mt-6"
              />
            </div>
          </div>
        )}

        {filteredTasks.emptyState === "no-in-progress" && (
          <div className="flex flex-col justify-center items-center mt-50 text-2xl text-orange-600">
            <h1>All the tasks are completed</h1>
            <TaskAltIcon fontSize="large" className="text-green-600 mt-6" />
          </div>
        )}

        <ul className="flex flex-col gap-2 max-h-110 overflow-y-auto">
          {filteredTasks.tasks.map((task, index) => (
            <SingleTask key={index} task={task} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function Tabs() {
  const {
    chosenProjectObject: { chosenProject },
    allProjectsObject: { allProjects },
    tabsOptionsObject: { tabsOptions, setTabsOptions },
  } = useContextApp();

  function countOnGoingTasks() {
    if (chosenProject) {
      return chosenProject.tasks.reduce((accTask, task) => {
        return accTask + (task.status === "In Progress" ? 1 : 0);
      }, 0);
    }

    return allProjects.reduce((accProject, project) => {
      return (
        accProject +
        project.tasks.reduce((accTask, task) => {
          return accTask + (task.status === "In Progress" ? 1 : 0);
        }, 0)
      );
    }, 0);
  }

  function countCompletedTasks() {
    if (chosenProject) {
      return chosenProject.tasks.length - countOnGoingTasks();
    }

    return (
      allProjects.reduce((accProject, project) => {
        return accProject + project.tasks.length;
      }, 0) - countOnGoingTasks()
    );
  }

  function handleSwitchTabs(tabId: number) {
    setTabsOptions((prevState) =>
      prevState.map((item) => ({
        ...item,
        isSelected: tabId === item.id,
      })),
    );
  }
  return (
    <ul className="flex flex-row gap-5 p-10">
      {tabsOptions.map((tab) => (
        <li
          key={tab.id}
          onClick={() => handleSwitchTabs(tab.id)}
          className="cursor-pointer"
        >
          <h2
            className={`${tab.isSelected ? "text-orange-600" : "text-slate-400"} font-semibold`}
          >
            {tab.name}{" "}
            <span
              className={`${tab.isSelected ? "bg-orange-600" : "bg-slate-400"} p-2 px-3 text-white rounded-lg`}
            >
              {tab.id === 1 ? countOnGoingTasks() : countCompletedTasks()}
            </span>
          </h2>
        </li>
      ))}
    </ul>
  );
}

function SingleTask({ task }: { task: Task }) {
  const {
    selectedTaskObject: { selectedTask, setSelectedTask },
    openTasksWindowObject: { openTasksWindow, setOpenTasksWindow },
    openConfirmationWindowObject: { setOpenConfirmationWindow },
    allProjectsObject: { allProjects, setAllProjects },
    allTasksObject: { allTasks, setAllTasks },
    chosenProjectObject: { chosenProject, setChosenProject },
  } = useContextApp();

  const priorityColors = {
    Low: "text-green-500",
    Medium: "text-yellow-500",
    High: "text-red-500",
  };

  return (
    <div className="flex flex-row items-center">
      <Checkbox
        sx={{ color: "orangered", "&.Mui-checked": { color: "orange" } }}
        checked={task.status === "Completed"}
        onClick={() =>
          updateStatus({
            task,
            allProjects,
            allTasks,
            chosenProject,
            setAllProjects,
            setAllTasks,
            setChosenProject,
          })
        }
      />
      <div className="flex items-center justify-between w-full py-5 px-3 rounded-lg bg-white hover:shadow-md transition-shadow  duration-300">
        {/* Titel and description */}
        <div className="flex items-center gap-3">
          <div className="bg-orange-200 text-orange-600 p-2 rounded-lg">
            <ListIcon />
          </div>
          <div>
            <h2
              onClick={() => {
                setSelectedTask(task);
                setOpenTasksWindow(!openTasksWindow);
              }}
              className="font-semibold text-md cursor-pointer hover:text-orange-600"
            >
              {task.title}
            </h2>
            <p className="text-sm text-slate-400">{task.projectName}</p>
          </div>
        </div>
        {/* Started Date */}
        <div>
          <p className="text-sm text-slate-400 max-sm:hidden max-md:hidden">
            {`Created at: ${String(new Date(task.createdAt).getUTCDate()).padStart(2, "0")}.${String(
              new Date(task.createdAt).getUTCMonth() + 1,
            ).padStart(2, "0")}.${new Date(task.createdAt).getUTCFullYear()}`}
          </p>
        </div>
        {/* Due Date */}
        <div>
          <p className="text-sm text-slate-400 max-sm:hidden max-md:hidden">
            {`Updated at: ${String(new Date(task.updatedAt).getUTCDate()).padStart(2, "0")}.${String(
              new Date(task.updatedAt).getUTCMonth() + 1,
            ).padStart(2, "0")}.${new Date(task.updatedAt).getUTCFullYear()}`}
          </p>
        </div>
        {/* Progress */}
        <div className="flex gap-36 font-bold items-center max-[740px]:hidden">
          <div className="flex gap-2 items-center max-sm:hidden">
            {task.status === "Completed" ? (
              <DoneIcon className="text-[24px] text-green-400" />
            ) : (
              <CachedIcon className="text-[24px] text-slate-400" />
            )}
            <span
              className={`${task.status === "Completed" ? "text-green-400" : "text-slate-400"} text-[14px]`}
            >
              {task.status}
            </span>
          </div>
        </div>
        {/* Priority */}
        <div className="flex gap-2 items-center max-sm:hidden">
          <CircleIcon
            className={`${priorityColors[task.priority]} text-[10px]`}
          />
          <span className="text-slate-400 text-[14px]">{task.priority}</span>
        </div>
        {/* Edit and Delete */}
        <div className="flex gap-1">
          <div className="p-1 bg-orange-200 rounded-lg hover:bg-orange-500 hover:text-white group">
            <EditNoteIcon
              onClick={() => {
                setSelectedTask(task);
                setOpenTasksWindow(!openTasksWindow);
              }}
              className="text-orange-600 group-hover:text-white cursor-pointer "
            />
          </div>
          <div
            onClick={() => {
              setSelectedTask(task);
              setOpenConfirmationWindow(true);
            }}
            className="p-1 bg-slate-200 rounded-lg hover:bg-red-500 group"
          >
            <DeleteOutlineIcon className="text-orange-600 group-hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}
