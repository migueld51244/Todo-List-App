import { projects } from "../modules/projects.js";

export function promptProjectName() {
  const prompt = document.createElement("div");
  prompt.classList.add("new-project-prompt");
  const promptTitle = document.createElement("p");
  promptTitle.textContent = "Enter project name";
  const promptInput = document.createElement("input");
  promptInput.classList.add("project-name-input");
  const buttonsContainer = document.createElement("div");
  buttonsContainer.classList.add("buttons-container");
  const cancelProjectBtn = document.createElement("button");
  cancelProjectBtn.classList.add("cancel-project-btn");
  cancelProjectBtn.textContent = "Cancel";
  cancelProjectBtn.setAttribute("type", "button");
  const createProjectBtn = document.createElement("button");
  createProjectBtn.setAttribute("type", "button");
  createProjectBtn.classList.add("create-project-btn");
  createProjectBtn.textContent = "Create";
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
  projects.forEach((project) => {
    document.querySelector(".projects").innerHTML = "";
    const projectItem = document.createElement("span");
    projectItem.textContent = project.name;
    document.querySelector(".projects").append(projectItem);
  });
}

/* Prompt Button Event Handler */
