import { Project, Task } from "../Data/AllProjects";

export function sortingProjectsAction(
  allProjects: Project[],
  sortingValue: string | undefined,
) {
  const sortingProjects = [...allProjects];

  switch (sortingValue) {
    case "asc":
      sortingProjects.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "desc":
      sortingProjects.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "newest":
      sortingProjects.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    case "oldest":
      sortingProjects.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
      break;
    default:
      return allProjects;
  }

  return sortingProjects;
}

export function sortingTasksAction(
  allTasks: Task[],
  sortingValue: string | undefined,
) {
  const sortedTasks = [...allTasks];

  switch (sortingValue) {
    case "asc":
      sortedTasks.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "desc":
      sortedTasks.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "newest":
      sortedTasks.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    case "oldest":
      sortedTasks.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
      break;
    default:
      return allTasks;
  }

  return sortedTasks;
}
