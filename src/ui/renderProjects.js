import { createEl } from "../modules/utils/domHelper.js";

export function renderProjects(projects) {
  document.querySelector(".projects").innerHTML = "";
  projects.forEach((project) => {
    const projectContainer = createEl("div", { cls: "project-item" });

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

    if (project.active === true) {
      const projectItem = createEl("span", { cls: "project-name active" });
      projectItem.setAttribute("data-id", project.id);
      projectItem.textContent = project.name;
      projectContainer.append(projectItem, actionButtons);
      document.querySelector(".projects").append(projectContainer);
    } else {
      const projectItem = createEl("span", { cls: "project-name" });
      projectItem.setAttribute("data-id", project.id);
      projectItem.textContent = project.name;
      projectContainer.append(projectItem, actionButtons);
      document.querySelector(".projects").append(projectContainer);
    }
  });
}
