import * as stateManager from "./state.js";
import "../styles/style.css";
import { Project, createProject } from "./projects.js";
import {
  fetchName,
  killPrompt,
  promptRenameProject,
  promptProjectName,
  renderProjects,
} from "../ui/renderProjects.js";

export function initApp() {
  let projectId;
  document.querySelector("main").addEventListener("click", (e) => {
    if (e.target.matches(".project-name")) {
      const clickedItemId = e.target.dataset.id;
      const projects = stateManager.getProjects();
      projects.forEach((item) => {
        item.active = false;
      });
      const clickedData = projects.find((obj) => obj.id === clickedItemId);
      clickedData.active = true;
      stateManager.switchCurrentProject(clickedItemId);
      renderProjects(stateManager.getProjects());
    }
  });

  document.body.addEventListener("click", (e) => {
    if (e.target.matches(".create-project-btn")) {
      const projectName = fetchName();
      if (!projectName) {
        alert("Please input a name for your project");
        return;
      }
      killPrompt(e);
      stateManager.addProject(createProject(projectName));
      stateManager.makeNewProjectActive();
      renderProjects(stateManager.getProjects());
    } else if (
      e.target.matches(".cancel-project-btn") ||
      e.target.matches(".cancel-rename-btn")
    ) {
      killPrompt(e);
    } else if (e.target.matches(".rename-project-btn")) {
      const container = e.target.closest("div").parentElement;
      const project = container.querySelector("span");
      projectId = project.dataset.id;
      promptRenameProject();
    } else if (e.target.matches(".rename-btn")) {
      const name = fetchName();
      killPrompt(e);
      stateManager.renameProject(projectId, name);
      renderProjects(stateManager.getProjects());
      projectId = undefined;
    } else if (e.target.matches(".delete-project-btn")) {
      const container = e.target.closest("div").parentElement;
      const project = container.querySelector("span");
      projectId = project.dataset.id;
      stateManager.deleteProject(projectId);
      renderProjects(stateManager.getProjects());
    }
  });

  document.querySelector(".new-project").addEventListener("click", () => {
    promptProjectName();
  });
}
