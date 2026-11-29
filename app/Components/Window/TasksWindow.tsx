import { useContextApp } from "@/app/contextApp";
import { Project, Task, PriorityLevel } from "@/app/Data/AllProjects";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import * as z from "zod";
import TasksDropDown from "../DropDowns/TasksDropDown";
import {
  FieldErrors,
  SubmitHandler,
  useForm,
  UseFormRegister,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Circle,
  CloseOutlined,
  KeyboardArrowDown,
  LibraryAdd,
  LibraryBooks,
  PlaylistAdd,
} from "@mui/icons-material";
import { getIconComponent } from "@/app/functions/IconActions";
import CircleIcon from "@mui/icons-material/Circle";
import { v4 as uuidv4 } from "uuid";
import { allIconsArray } from "@/app/Data/AllIcons";
import toast from "react-hot-toast";
import { addNewTask, updateTaskAndProject } from "@/app/functions/taskFunction";

const schema = z.object({
  taskName: z
    .string()
    .min(1, { message: "Task name is required" })
    .max(30, { message: "Task name must have 30 characteres or less" }),
});

export type FormDataTask = z.infer<typeof schema>;

export type SortingDropDownPosition = {
  left: number;
  top: number;
  width: number;
};

export type Priority = {
  id: number;
  name: PriorityLevel;
  icon: React.ReactNode;
  isSelected: boolean;
};

export type ProjectWithSelection = Project & {
  isSelected: boolean;
};

export type SelectionOption = "priority" | "project";

export type ErrorSelectionType = {
  id: number;
  label: string;
  message: string;
  show: boolean;
};

type TaskFormType = {
  clickedSelectionObject: {
    clickedSelection: SelectionOption | null;
    setClickedSelection: React.Dispatch<
      React.SetStateAction<SelectionOption | null>
    >;
  };
  taskDropDownPositionsObject: {
    taskDropDownPositions: { top: number; left: number; width: number };
    setTaskDropDownPositions: React.Dispatch<
      React.SetStateAction<{ top: number; left: number; width: number }>
    >;
  };
  openTaskDropDownObject: {
    openTaskDropDown: boolean;
    setOpenTaskDropDown: React.Dispatch<React.SetStateAction<boolean>>;
  };
  priorityObject: {
    priority: Priority | null;
    setPriority: React.Dispatch<React.SetStateAction<Priority | null>>;
  };

  projectObject: {
    project: Project | null;
    setProject: React.Dispatch<React.SetStateAction<Project | null>>;
  };

  priorityListObject: {
    priorityList: Priority[];
    setPriorityList: React.Dispatch<React.SetStateAction<Priority[]>>;
  };

  updateAllProjectsObject: {
    updateAllProjects: ProjectWithSelection[];
    setUpdateAllProjects: React.Dispatch<
      React.SetStateAction<ProjectWithSelection[]>
    >;
  };
  selectionErrorsObject: {
    selectionErrors: ErrorSelectionType[];
    setSelectionErrors: React.Dispatch<
      React.SetStateAction<ErrorSelectionType[]>
    >;
  };
  isLoadingObject: {
    isLoading: boolean;
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  };
};

const TaskFormState: TaskFormType = {
  clickedSelectionObject: {
    clickedSelection: null,
    setClickedSelection: () => {},
  },
  taskDropDownPositionsObject: {
    taskDropDownPositions: { top: 0, left: 0, width: 0 },
    setTaskDropDownPositions: () => {},
  },
  openTaskDropDownObject: {
    openTaskDropDown: false,
    setOpenTaskDropDown: () => {},
  },

  priorityObject: {
    priority: null,
    setPriority: () => {},
  },

  projectObject: {
    project: null,
    setProject: () => {},
  },

  priorityListObject: {
    priorityList: [],
    setPriorityList: () => {},
  },
  updateAllProjectsObject: {
    updateAllProjects: [],
    setUpdateAllProjects: () => {},
  },
  selectionErrorsObject: {
    selectionErrors: [],
    setSelectionErrors: () => {},
  },
  isLoadingObject: {
    isLoading: false,
    setIsLoading: () => {},
  },
};

const TaskFormContext = createContext<TaskFormType>(TaskFormState);

export function useTaskFormContext() {
  return useContext(TaskFormContext);
}

export default function TasksWindow() {
  const {
    allProjectsObject: { allProjects, setAllProjects },
    openTasksWindowObject: { openTasksWindow, setOpenTasksWindow },
    selectedIconObject: { selectedIcon },
    allTasksObject: { allTasks, setAllTasks },
    chosenProjectObject: { chosenProject, setChosenProject },
    openIconsWindowObject: { openIconsWindow },
    selectedTaskObject: { selectedTask, setSelectedTask },
    clickedProjectObject: { clickedProject },
  } = useContextApp();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    setFocus,
    formState: { errors },
    reset,
  } = useForm<FormDataTask>({ resolver: zodResolver(schema) });

  const [clickedSelection, setClickedSelection] =
    useState<SelectionOption | null>(null);

  const [taskDropDownPositions, setTaskDropDownPositions] = useState<{
    top: number;
    left: number;
    width: number;
  }>({
    top: 0,
    left: 0,
    width: 0,
  });

  const [openTaskDropDown, setOpenTaskDropDown] = useState<boolean>(false);

  const [priority, setPriority] = useState<Priority | null>(null);

  const [project, setProject] = useState<Project | null>(null);

  const [priorityList, setPriorityList] = useState<Priority[]>([
    {
      id: 1,
      name: "Low",
      icon: <CircleIcon className="text-[14px] text-green-500" />,
      isSelected: false,
    },
    {
      id: 2,
      name: "Medium",
      icon: <CircleIcon className="text-[14px] text-yellow-500" />,
      isSelected: false,
    },
    {
      id: 3,
      name: "High",
      icon: <CircleIcon className="text-[14px] text-red-500" />,
      isSelected: false,
    },
  ]);

  const [updateAllProjects, setUpdateAllProjects] = useState<
    ProjectWithSelection[]
  >([]);

  const [selectionErrors, setSelectionErrors] = useState<ErrorSelectionType[]>([
    {
      id: 1,
      label: "priority",
      message: "Please select the priority",
      show: false,
    },
    {
      id: 2,
      label: "project",
      message: "Please select a project",
      show: false,
    },
  ]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const tasksWindowContainer = useRef<HTMLDivElement>(null);
  const tasksDropDownContainer = useRef<HTMLDivElement>(null);

  // handle resize window and clicking outside the container
  useEffect(() => {
    function handleClickOutside(event: globalThis.MouseEvent) {
      const target = event.target as Node;

      if (openIconsWindow) return;

      const clickedInsideTaskWindow =
        tasksWindowContainer.current?.contains(target);

      const clickedInsideDropDown =
        tasksDropDownContainer.current?.contains(target);

      if (!clickedInsideTaskWindow && !clickedInsideDropDown) {
        setOpenTasksWindow(false);
        setSelectedTask(null);
      }
    }

    function handleResize() {
      setOpenTasksWindow(false);
      setSelectedTask(null);
    }

    if (openTasksWindow) {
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
  }, [openTasksWindow, setOpenTasksWindow, openIconsWindow]);

  // change the layout between editing or adding a new task
  useLayoutEffect(() => {
    // setProject(clickedProject);
    if (!selectedTask) {
      if (clickedProject) {
        setProject(clickedProject);
        setUpdateAllProjects((prevState) =>
          prevState.map((proj) => ({
            ...proj,
            isSelected: proj.id === clickedProject.id ? true : false,
          })),
        );
      } else {
        setProject(null);
      }

      reset();
      setPriority(null);
      setProject(null);
    } else {
      setValue("taskName", selectedTask.title);

      const getPriority = priorityList.find(
        (priority) => priority.name === selectedTask.priority,
      );

      if (getPriority) {
        setPriority(getPriority);
      }

      const getProject = allProjects.find(
        (project) =>
          project.title.toLowerCase() ===
          selectedTask.projectName.toLowerCase(),
      );

      if (getProject) {
        setProject(getProject);
      }

      setFocus("taskName");
    }

    setSelectionErrors((prevState) =>
      prevState.map((error) => ({
        ...error,
        show: false,
      })),
    );
  }, [selectedTask]);

  useEffect(() => {
    setUpdateAllProjects((prevProjects) => {
      return allProjects.map((project) => {
        const existingProject = prevProjects.find(
          (prevProject) => prevProject.id === project.id,
        );

        return {
          ...project,
          isSelected: existingProject?.isSelected ?? false,
        };
      });
    });
  }, [allProjects]);

  const onSubmit: SubmitHandler<FormDataTask> = (data) => {
    // Check if the task already exists into the project selected
    if (project) {
      // 1. Find the project in the updatedProjects array
      const findProject = updateAllProjects.find(
        (proj) => proj.id === project.id,
      );

      // 2 - Look for the task if is in all tasks array in the project
      const findTask = findProject?.tasks.find(
        (task) =>
          task.title.toLocaleLowerCase() === data.taskName.toLowerCase(),
      );

      if (findTask) {
        setError("taskName", {
          type: "manual",
          message: "Task already exists",
        });
        //Set the focuse to the project name input
        setFocus("taskName");
        return;
      }
    }

    const newErrors = selectionErrors.map((error) => {
      if (error.label === "priority" && !priority) {
        return { ...error, show: true };
      }

      if (error.label === "project" && !project) {
        return { ...error, show: true };
      }

      return { ...error, show: false };
    });

    // if the show properties are false when user clickes the submit
    // Then update or add a task
    if (newErrors.every((error) => error.show === false)) {
      console.log("success");
      tasksFunction(data);
    }

    setSelectionErrors(newErrors);

    // Add your form submission login here
  };

  async function tasksFunction(data: FormDataTask) {
    try {
      setIsLoading(true);

      // Simulate a delay
      // await new Promise((resolve) => setTimeout(resolve, 1000));
      // add new task
      if (!selectedTask) {
        addNewTask({
          task: data,
          selectedIcon,
          priority,
          project,
          allProjects,
          chosenProject,
          allTasks,
          setChosenProject,
          setAllTasks,
          setAllProjects,
        });
        // addNewTask(data);
      } else {
        // To update everything, we are going to follow 4 steps:
        //1- Create the task object we need to update;
        //2- Restructure the all Projects array to move the task that its project changed
        //3- Update the all tasks array that we are using to show all the tasks
        //4- Update the chosen project that we are using to select the project in the drop down

        //1
        const updateTask: Task = {
          ...selectedTask,
          title: data.taskName,
          icon: selectedIcon?.name || "LibraryBooks",
          projectName: project?.title ?? selectedTask.projectName,
          status: selectedTask.status,
          priority: priority?.name ?? selectedTask.priority,
          updatedAt: new Date().toISOString(),
        };

        updateTaskAndProject({
          updateTask,
          allProjects,
          chosenProject,
          setChosenProject,
          setAllTasks,
          setAllProjects,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
      setOpenTasksWindow(false);
      setSelectedTask(null);
      toast.success(`Task ${selectedTask ? "edited" : "added"}  successfully`);
    }
  }

  return (
    <TaskFormContext.Provider
      value={{
        clickedSelectionObject: {
          clickedSelection,
          setClickedSelection,
        },
        taskDropDownPositionsObject: {
          taskDropDownPositions,
          setTaskDropDownPositions,
        },
        openTaskDropDownObject: {
          openTaskDropDown,
          setOpenTaskDropDown,
        },
        priorityObject: {
          priority,
          setPriority,
        },

        projectObject: {
          project,
          setProject,
        },

        priorityListObject: {
          priorityList,
          setPriorityList,
        },
        updateAllProjectsObject: {
          updateAllProjects,
          setUpdateAllProjects,
        },
        selectionErrorsObject: {
          selectionErrors,
          setSelectionErrors,
        },
        isLoadingObject: {
          isLoading,
          setIsLoading,
        },
      }}
    >
      <div
        ref={tasksWindowContainer}
        className={`${openTasksWindow ? "block" : "hidden"} w-[48%] max-sm:w-[93%] z-80 p-2 left-1/2 top-[47%] -translate-y-1/2 -translate-x-1/2 absolute flex flex-col gap-3 border border-slate-50 bg-white rounded-lg shadow-md`}
      >
        <TasksDropDown dropdownRef={tasksDropDownContainer} />
        <Header />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-2 pt-8 px-7 mt-3"
        >
          <TaskInput register={register} errors={errors} />
          {/* Both selections components*/}
          <div className="flex flex-row items-center justify-between gap-5">
            <PrioritySelection />
            <ProjectSelection />
          </div>
          <Footer />
        </form>
      </div>
    </TaskFormContext.Provider>
  );
}

function Header() {
  const {
    openTasksWindowObject: { setOpenTasksWindow },
    selectedWindowObject: { setSelectedWindow },
    selectedIconObject: { setSelectedIcon },
    selectedTaskObject: { selectedTask },
    clickedProjectObject: { setClickedProject },
  } = useContextApp();

  function handleCloseWindow() {
    setOpenTasksWindow(false);
    setSelectedWindow(null);
    setSelectedIcon(null);
    setClickedProject(null);
  }

  return (
    <div className="flex flex-row items-center justify-between px-6 mt-6">
      <div
        onClick={handleCloseWindow}
        className="flex flex-row gap-2 items-center justify-center cursor-pointer hover:opacity-75"
      >
        {/*Project Icon*/}
        <div className="p-2 bg-orange-200 rounded-lg flex items-center justify-center text-orange-600">
          <PlaylistAdd />
        </div>
        {/*Project Header*/}
        <span className="text-slate-800 font-semibold text-lg">
          {selectedTask ? "Edit Task" : "Add New Task"}
        </span>
      </div>

      <CloseOutlined
        sx={{ fontSize: "18px" }}
        onClick={() => {
          setOpenTasksWindow(false);
          setSelectedWindow(null);
          setSelectedIcon(null);
        }}
        className="text-slate-300 cursor-pointer hover:text-red-300"
      />
    </div>
  );
}

function TaskInput({
  register,
  errors,
}: {
  register: UseFormRegister<FormDataTask>;
  errors: FieldErrors<FormDataTask>;
}) {
  const {
    selectedIconObject: { selectedIcon },
    openIconsWindowObject: { setOpenIconsWindow },
  } = useContextApp();
  return (
    <div>
      <span className="text-slate-600 text-sm font-medium">Task Name</span>
      <div className="flex flex-row gap-3 justify-between">
        <div className="w-full">
          <input
            {...register("taskName")}
            type="text"
            placeholder="Enter Task Name..."
            className="p-2.5 text-xs text-slate-800 rounded-md border outline-none w-full"
          />
          {errors.taskName && (
            <p className="text-xs text-red-500 ">{errors.taskName.message}</p>
          )}
        </div>
        {/* Icon*/}
        <div
          onClick={() => setOpenIconsWindow(true)}
          className="w-12 h-10 text-white bg-orange-600 flex items-center justify-center rounded-md cursor-pointer"
        >
          {selectedIcon ? (
            getIconComponent(selectedIcon?.name, "text-white")
          ) : (
            <LibraryBooks />
          )}
        </div>
      </div>
    </div>
  );
}

function PrioritySelection() {
  const {
    taskDropDownPositionsObject: { setTaskDropDownPositions },
    openTaskDropDownObject: { setOpenTaskDropDown, openTaskDropDown },
    clickedSelectionObject: { setClickedSelection },
    priorityObject: { priority },
    selectionErrorsObject: { setSelectionErrors, selectionErrors },
  } = useTaskFormContext();

  const prioritySelectionRef = useRef<HTMLDivElement>(null);

  function updatePosition() {
    if (!prioritySelectionRef.current) return;

    const rect = prioritySelectionRef.current.getBoundingClientRect();

    setTaskDropDownPositions({
      top: rect.top,
      left: rect.left,
      width: rect.width,
    });
  }

  useEffect(() => {
    if (!openTaskDropDown) return;

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
    };
  }, [openTaskDropDown]);

  function handleClickedSelection() {
    // open the drop down
    setOpenTaskDropDown(!openTaskDropDown);
    // Update the clicked selection state
    setClickedSelection("priority");

    setSelectionErrors((prevState) =>
      prevState.map((error) => ({
        ...error,
        show: error.label === "priority" && false,
      })),
    );
  }

  return (
    <div
      ref={prioritySelectionRef}
      onClick={handleClickedSelection}
      className="text-slate-600 text-sm gap-2 w-full relative cursor-pointer"
    >
      <span className="text-sm font-medium text-slate-600">Task Priority</span>
      <div className="flex items-center justify-between border h-[42px] px-2 rounded-md">
        <span className="w-full text-sm text-slate-400">
          {priority ? (
            <div className="flex gap-1 items-center">
              <div>{priority.icon}</div>
              <span className="mt-[3px]">{priority.name}</span>
            </div>
          ) : (
            <span>Select Priority</span>
          )}
        </span>
        {/*arrow icon*/}
        {/* <KeyboardArrowDown className="absolute top- right-3 text-slate-400" /> */}
        <KeyboardArrowDown className="text-slate-400 mt-1" />
      </div>
      {selectionErrors[0].show === true && (
        <span className="text-red-500 text-xs">
          {selectionErrors[0].message}
        </span>
      )}
    </div>
  );
}

function ProjectSelection() {
  const {
    openTaskDropDownObject: { setOpenTaskDropDown, openTaskDropDown },
    clickedSelectionObject: { setClickedSelection },
    taskDropDownPositionsObject: { setTaskDropDownPositions },
    projectObject: { project, setProject },
    selectionErrorsObject: { selectionErrors, setSelectionErrors },
  } = useTaskFormContext();

  const {
    clickedProjectObject: { clickedProject },
  } = useContextApp();

  const projectsSelectionRef = useRef<HTMLDivElement>(null);

  function updatePosition() {
    if (!projectsSelectionRef.current) return;

    const rect = projectsSelectionRef.current.getBoundingClientRect();

    setTaskDropDownPositions({
      top: rect.top,
      left: rect.left,
      width: rect.width,
    });
  }

  useEffect(() => {
    if (!openTaskDropDown) return;

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
    };
  }, [openTaskDropDown]);

  function handleClickedSelectionProjects() {
    setClickedSelection("project");
    setOpenTaskDropDown(!openTaskDropDown);

    setSelectionErrors((prevState) =>
      prevState.map((error) => ({
        ...error,
        show: error.label === "project" && false,
      })),
    );
  }

  useEffect(() => {
    if (clickedProject) {
      setProject(clickedProject);
    }
  }, [clickedProject]);

  return (
    <div
      ref={projectsSelectionRef}
      onClick={handleClickedSelectionProjects}
      className="text-slate-600 text-sm gap-2 w-full relative cursor-pointer"
    >
      <span className="text-sm text-slate-600 font-medium">Project</span>
      <div className="border px-2 h-[42px] flex items-center justify-between rounded-md">
        <span className="text-slate-400">
          {project ? (
            <div className="flex gap-1 items-center">
              <span>{getIconComponent(project.icon)}</span>
              <span>{project.title}</span>
            </div>
          ) : (
            <span>Select Project</span>
          )}
        </span>

        {/*Arrow icon*/}
        <KeyboardArrowDown className="text-slate-400 mt-1" />
      </div>
      {selectionErrors[1].show === true && (
        <span className="text-xs text-red-500">
          {selectionErrors[1].message}
        </span>
      )}
    </div>
  );
}

function Footer() {
  const {
    openTasksWindowObject: { setOpenTasksWindow },
    selectedIconObject: { setSelectedIcon },
    selectedTaskObject: { selectedTask, setSelectedTask },
    selectedWindowObject: { setSelectedWindow },
    clickedProjectObject: { setClickedProject },
  } = useContextApp();

  function handleCloseWindow() {
    setOpenTasksWindow(false);
    setSelectedWindow(null);
    setSelectedIcon(null);
    setClickedProject(null);
  }
  return (
    <div className="flex flex-row items-center justify-end gap-3 w-[102%] p-3 mt-8 mb-4">
      <button
        onClick={handleCloseWindow}
        className="border border-slate-200 text-slate-400 rounded-md text-sm p-2 px-6 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer hover:text-red-300"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="bg-orange-600 hover:bg-orange-700 text-white text-sm p-2 px-6 rounded-md transition-all cursor-pointer"
      >
        {selectedTask ? "Edit Task" : "Add Task"}
      </button>
    </div>
  );
}
