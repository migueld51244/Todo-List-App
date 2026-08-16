import { projects } from "../modules/projects.js";
import { createEl } from "../modules/utils/domHelper.js";

export function promptProjectName() {
  const prompt = createEl("div", { cls: "new-project-prompt" });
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

export function killPrompt() {
  const prompt = document.querySelector(".new-project-prompt");
  prompt.remove();
}

export function fetchName() {
  const name = document.querySelector(".project-name-input").value;
  return name;
}

export function renderProjects(projects) {
  document.querySelector(".projects").innerHTML = "";
  projects.forEach((project) => {
    if (project.active === true) {
      const projectItem = createEl("span", { cls: "project active" });
            projectItem.setAttribute("data-id", project.id);
      projectItem.textContent = project.name;
      document.querySelector(".projects").append(projectItem)
    } else {
      const projectItem = createEl("span", { cls: "project" });
      projectItem.setAttribute("data-id", project.id);
      projectItem.textContent = project.name;
      document.querySelector(".projects").append(projectItem);
    }
  });
}

export function renderToggle() {
  
}

/* Prompt Button Event Handler */
