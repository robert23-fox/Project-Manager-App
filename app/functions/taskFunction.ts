import { Priority, FormDataTask } from "../Components/Window/TasksWindow";
import { Project, Task } from "../Data/AllProjects";
import { DeleteTaskProps, IconData } from "../types/AppTypes";
import { v4 as uuidv4 } from "uuid";

interface AddNewProjectInterface {
  task: FormDataTask;
  selectedIcon: IconData | null;
  priority: Priority | null;
  project: Project | null;
  allProjects: Project[];
  chosenProject: Project | null;
  allTasks: Task[];
  setChosenProject: React.Dispatch<React.SetStateAction<Project | null>>;
  setAllTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setAllProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}

export async function addNewTask({
  task,
  selectedIcon,
  priority,
  project,
  allProjects,
  chosenProject,
  allTasks,
  setChosenProject,
  setAllTasks,
  setAllProjects,
}: {
  task: FormDataTask;
  selectedIcon: IconData | null;
  priority: Priority | null;
  project: Project | null;
  allProjects: Project[];
  chosenProject: Project | null;
  allTasks: Task[];
  setChosenProject: React.Dispatch<React.SetStateAction<Project | null>>;
  setAllTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setAllProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}) {
  const newTask: Task = {
    id: uuidv4(),
    title: task.taskName,
    icon: selectedIcon ? selectedIcon?.name : "MenuBook",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    priority: priority ? priority?.name : "Low",
    projectName: project?.title || "",
    status: "In Progress",
  };

  // console.log(newTask);

  // update all projects array
  const updateAllProjects = allProjects.map((proj) => ({
    ...proj,
    tasks: proj.id === project?.id ? [...proj.tasks, newTask] : [...proj.tasks],
  }));

  // Update the chosen project state as well, so when the project is selected in all tasks page, I add the task, the number are going to be updated as well
  if (chosenProject && chosenProject.id === project?.id) {
    const copyChosenProject: Project = {
      ...chosenProject,
      tasks: [...chosenProject.tasks, newTask],
    };

    setChosenProject(copyChosenProject);
  }

  setAllTasks([...allTasks, newTask]);

  setAllProjects(updateAllProjects);

  // Add new task in the database
  const addNewTaskInDB = async () => {
    if (!project) {
      throw new Error("There is no project");
    }
    try {
      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: project.id,
          projectName: project.title,
          icon: project.icon,
          tasks: [...project.tasks, newTask],
        }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Failed to add the new task");
      }

      const updatedProject = await response.json();
      console.log("Project updated successfully", updatedProject);
    } catch (error) {
      console.error(
        "Error updating the project when adding a new task: ",
        error,
      );
    }
  };

  addNewTaskInDB();
}

//
export async function updateTaskAndProject({
  updateTask,
  allProjects,
  chosenProject,
  setChosenProject,
  setAllTasks,
  setAllProjects,
}: {
  updateTask: Task;
  allProjects: Project[];
  chosenProject: Project | null;
  setChosenProject: React.Dispatch<React.SetStateAction<Project | null>>;
  setAllTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setAllProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}) {
  // 2
  const updatedProjects = allProjects.map((proj) => {
    if (proj.title === updateTask.projectName) {
      // check if the task exists
      const taskExist = proj.tasks.some((task) => task.id === updateTask.id);
      // if exists, than update it
      if (taskExist) {
        return {
          ...proj,
          tasks: proj.tasks.map((task) =>
            task.id === updateTask.id ? updateTask : task,
          ),
        };
        // else, add it
      } else {
        return {
          ...proj,
          tasks: [...proj.tasks, updateTask],
        };
      }
    } else {
      // For other projects, remove the task if it exists
      return {
        ...proj,
        tasks: proj.tasks.filter((task) => task.id !== updateTask.id),
      };
    }
  });

  // 3. Update all the task array
  if (chosenProject) {
    const updatedChosenProject = updatedProjects.find(
      (proj) => proj.id === chosenProject.id,
    );
    if (updatedChosenProject) {
      setChosenProject(updatedChosenProject);
    }
  }

  const updatedAllTaskArray = updatedProjects.flatMap((proj) => proj.tasks);
  setAllTasks(updatedAllTaskArray);
  setAllProjects(updatedProjects);

  // Update the project and the task in the database
  try {
    const projectToUpdate = updatedProjects.find(
      (p) => p.title === updateTask.projectName,
    );

    if (projectToUpdate) {
      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: projectToUpdate.id,
          projectName: projectToUpdate.title,
          icon: projectToUpdate.icon,
          tasks: projectToUpdate.tasks,
        }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Failed to update the project");
      }

      const updatedProject = await response.json();
      console.log("Project updated successfully", updatedProject);
    }
  } catch (error) {
    console.error(
      "Failed to update the project when updating the task.",
      error,
    );
  }
}

export async function deleteTask({
  taskToDelete,
  allProjects,
  chosenProject,
  setAllTasks,
  setChosenProject,
  setAllProjects,
}: DeleteTaskProps): Promise<void> {
  // 1.
  const updateAllProjects = allProjects.map((project) => ({
    ...project,
    tasks: project.tasks.filter((task) => task.id !== taskToDelete.id),
  }));

  const updateAllTasks = updateAllProjects.flatMap((project) => project.tasks);
  setAllTasks(updateAllTasks);

  // 2.
  if (
    chosenProject &&
    chosenProject.tasks.some((task) => task.id === taskToDelete.id)
  ) {
    const updateChosenProject = {
      ...chosenProject,
      tasks: chosenProject.tasks.filter((task) => task.id !== taskToDelete.id),
    };

    setChosenProject(updateChosenProject);
  }

  setAllProjects(updateAllProjects);

  // Delete the task in the data base and update the project
  try {
    const projectToUpdate = updateAllProjects.find(
      (p) => (p.title = taskToDelete.projectName),
    );

    if (projectToUpdate) {
      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: projectToUpdate.id,
          projectName: projectToUpdate.title,
          icon: projectToUpdate.icon,
          tasks: projectToUpdate.tasks,
        }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(
          result.message ||
            "Failed to update the project when deleting the task. (!response.ok)",
        );
      }

      const updatedProject = await response.json();
      console.log("Project updated succesfully. Task deleted.", updatedProject);
    }
  } catch (error) {
    console.error(
      "Failed to update the project when deleteing the task:",
      error,
    );
  }
}

interface UpdateStatusProps {
  task: Task;
  allProjects: Project[];
  allTasks: Task[];
  chosenProject: Project | null;
  setAllProjects: (projects: Project[]) => void;
  setAllTasks: (tasks: Task[]) => void;
  setChosenProject?: (project: Project) => void;
}

export async function updateStatus({
  task,
  allProjects,
  allTasks,
  chosenProject,
  setAllProjects,
  setAllTasks,
  setChosenProject,
}: UpdateStatusProps): Promise<void> {
  // 1. Determine the new status from this task's current status
  const newStatus = task.status === "Completed" ? "In Progress" : "Completed";

  // 2. Update all projects
  const updatedProjects: Project[] = allProjects.map((project) => ({
    ...project,
    tasks: project.tasks.map((t) =>
      t.id === task.id
        ? { ...t, status: newStatus, updatedAt: new Date().toISOString() }
        : t,
    ),
  }));

  // 3. Update all tasks
  const updatedTasks: Task[] = allTasks.map((t) =>
    t.id === task.id
      ? { ...t, status: newStatus, updatedAt: new Date().toISOString() }
      : t,
  );

  // 4. Update the chosen project
  if (chosenProject && chosenProject.tasks.some((t) => t.id === task.id)) {
    const updatedChosenProject = updatedProjects.find(
      (project) => project.id === chosenProject.id,
    );

    if (updatedChosenProject) {
      setChosenProject?.(updatedChosenProject);
    }
  }

  // 5. Update React state
  setAllProjects(updatedProjects);
  setAllTasks(updatedTasks);

  // 6. Update MongoDB
  try {
    const projectToUpdate = updatedProjects.find((project) =>
      project.tasks.some((t) => t.id === task.id),
    );

    if (!projectToUpdate) {
      throw new Error("Project containing this task was not found.");
    }

    const response = await fetch("/api/projects", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectId: projectToUpdate.id,
        projectName: projectToUpdate.title,
        icon: projectToUpdate.icon,
        tasks: projectToUpdate.tasks,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to update project");
    }

    const result = await response.json();
    ``;
    console.log("Task status updated successfully:", result);
  } catch (error) {
    console.error("Failed updating project status:", error);
  }
}
