import { createEl } from "../modules/utils/domHelper.js";

export function promptProjectName() {
  const prompt = createEl("form", { cls: "new-project-prompt" });
  const promptTitle = createEl("p", { text: "Enter project name" });
  const promptInput = createEl("input", { cls: "project-name-input" });

  const buttonsContainer = createEl("div", { cls: "buttons-container" });
  const cancelProjectBtn = createEl("button", {
    cls: "cancel-project-btn",
    text: "Cancel",
    attrs: { type: "button" },
  });
  const createProjectBtn = createEl("button", {
    cls: "create-project-btn",
    text: "Create",
    attrs: { type: "button" },
  });
  buttonsContainer.append(cancelProjectBtn, createProjectBtn);
  prompt.append(promptTitle, promptInput, buttonsContainer);
  document.body.append(prompt);
}

export function killPrompt(e) {
  const button = event.target;
  const prompt = button.closest("form");
  prompt.remove();
}

export function fetchName() {
  const name = document.querySelector(".project-name-input").value;
  return name;
}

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

export function promptRenameProject() {
  const prompt = createEl("form", { cls: "rename-project-prompt" });
  const promptTitle = createEl("p", { text: "New name" });
  const promptInput = createEl("input", { cls: "project-name-input" });

  const buttonsContainer = createEl("div", { cls: "buttons-container" });
  const cancelProjectBtn = createEl("button", {
    cls: "cancel-rename-btn",
    text: "Cancel",
    attrs: { type: "button" },
  });
  const renameProjectBtn = createEl("button", {
    cls: "rename-btn",
    text: "Rename",
    attrs: { type: "button" },
  });
  buttonsContainer.append(cancelProjectBtn, renameProjectBtn);
  prompt.append(promptTitle, promptInput, buttonsContainer);
  document.body.append(prompt);
}

/* Prompt Button Event Handler */
