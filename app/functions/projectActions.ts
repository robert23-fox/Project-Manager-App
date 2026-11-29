import { v4 as uuidv4 } from "uuid";
import { FormData } from "../Components/Window/ProjectWindow";
import { Project, Task } from "../Data/AllProjects";
import { Dispatch, SetStateAction } from "react";
import { IconData } from "../types/AppTypes";
import { useUser } from "@clerk/nextjs";

export async function addNewProject(
  data: FormData,
  allProjects: Project[],
  setAllProjects: Dispatch<SetStateAction<Project[]>>,
  setOpenProjectWindow: Dispatch<SetStateAction<boolean>>,
  selectedIcon: IconData | null,
  reset: () => void,
  userId: string,
) {
  //  addNewProject(data, allProjects, setAllProjects,  openProjectWindow, selectedIcon, reset)
  try {
    const newProject = {
      id: uuidv4(),
      clerkUserId: userId, // Put the clerk user ID
      title: data.projectName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      icon: selectedIcon?.name || "LibraryBooks",
      tasks: [],
    };
    setAllProjects([...allProjects, newProject]);
    setOpenProjectWindow(false);
    reset();

    // Perform the POST request to save the new project to the database
    const postProject = async () => {
      try {
        const response = await fetch("/api/projects", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newProject),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch the project");
        }

        console.log("Project added successfully:", result.project);
      } catch (error) {
        console.error("Error adding the new Project", error);
      }
    };

    postProject();
  } catch (error) {
    console.log(error);
  }
}

export async function deleteProject(
  selectedProject: Project | null,
  setSelectedProject: Dispatch<SetStateAction<Project | null>>,
  setOpenConfirmationWindow: Dispatch<SetStateAction<boolean>>,
  allProjects: Project[],
  setAllProjects: Dispatch<SetStateAction<Project[]>>,
  setAllTasks: Dispatch<SetStateAction<Task[]>>,
) {
  if (!selectedProject) return;

  // Delete project on the database and from the UI

  try {
    const response = await fetch(
      `/api/projects?projectId=${selectedProject.id}`,
      {
        method: "DELETE",
      },
    );

    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.message || "Failed to delete the project");
    }

    const filteredProjectArray = allProjects.filter(
      (project) => project.id !== selectedProject.id,
    );

    const updateAllTasks = filteredProjectArray.flatMap(
      (project) => project.tasks,
    );

    setAllTasks(updateAllTasks);
    setAllProjects([...filteredProjectArray]);
    setSelectedProject(null);
    setOpenConfirmationWindow(false);

    console.log("Project deleted successfully");
  } catch (error) {
    console.error("Failed deleting the project", error);
  }
}

export function editProject(
  selectedProject: Project | null,
  setSelectedProject: Dispatch<SetStateAction<Project | null>>,
  data: FormData,
  selectedIcon: IconData | null,
  allProjects: Project[],
  setAllProjects: Dispatch<SetStateAction<Project[]>>,
  setOpenProjectWindow: React.Dispatch<React.SetStateAction<boolean>>,
  allTasks: Task[],
  setAllTasks: React.Dispatch<React.SetStateAction<Task[]>>,
) {
  if (selectedProject) {
    const updateProject = {
      ...selectedProject,
      title: data.projectName,
      icon: selectedIcon?.name || "LibraryBooks",
      tasks: selectedProject.tasks.map((task) => ({
        ...task,
        projectName: data.projectName,
      })),
    };

    const updateAllProjects = allProjects.map((project) => {
      if (project.id === selectedProject.id) {
        return updateProject;
      }

      return project;
    });

    // Update all Tasks
    const updateAllTasks = allTasks.map((task) =>
      task.projectName === selectedProject.title
        ? { ...task, projectName: data.projectName }
        : task,
    );

    setAllTasks(updateAllTasks);
    setAllProjects(updateAllProjects);
    setSelectedProject(null);
    setOpenProjectWindow(false);

    const putProject = async () => {
      try {
        const response = await fetch(`/api/projects`, {
          method: "PUT",
          headers: {
            "Context-Type": "application/json",
          },
          body: JSON.stringify({
            projectId: selectedProject.id,
            projectName: data.projectName,
            icon: selectedIcon?.name,
            tasks: updateProject.tasks,
          }),
        });

        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.message || "Failed to edit the project");
        }

        const updatedProject = await response.json();
        console.log("Project updated successfully", updatedProject);
      } catch (error) {
        console.error("Error updating the project", error);
      }
    };

    putProject();
  }
}
