import { createEl } from "../modules/utils/dom.js";
import { getCurrentProjectId } from "../modules/state.js";

export function renderProjects(projects) {
  const projectsArea = document.querySelector(".projects");
  projectsArea.innerHTML = "";
  projects.forEach((project) => {
    const projectContainer = createEl("div", { cls: "project-item" });

    projectContainer.setAttribute("data-id", project.id);

    const projectItem = createEl("span", {
      cls: `project-name ${project.id === getCurrentProjectId() ? "active" : ""}`,
      text: project.name,
    });

    const actionButtons = createEl("div", { cls: "project-action-btns" });

    const renameButton = createEl("button", {
      cls: "rename-project-btn",
      text: "Rename",
    });

    const deleteButton = createEl("button", {
      cls: "delete-project-btn",
      text: "Delete",
    });

    actionButtons.append(renameButton, deleteButton);
    projectContainer.append(projectItem, actionButtons);
    projectsArea.append(projectContainer);
  });
}
