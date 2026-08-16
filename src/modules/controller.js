import { state } from "./state.js";
import "../styles/style.css";
import {
  createProject,
  makeNewProjectActive,
  projects,
  toggleProject,
} from "./projects.js";
import {
  fetchName,
  killPrompt,
  promptProjectName,
  renderProjects,
} from "../ui/renderProjects.js";

export function initApp() {
  document.querySelector("main").addEventListener("click", (e) => {
    if (e.target.matches(".project-name")) {
      const clickedItemId = e.target.dataset.id;
      projects.forEach((item) => {
        item.active = false;
      });
      const clickedData = projects.find((obj) => obj.id === clickedItemId);
      clickedData.active = true;
      state.currentProjectId = clickedItemId;
      renderProjects(projects);
    }
  });

  document.body.addEventListener("click", (e) => {
    if (e.target.matches(".create-project-btn")) {
      const projectName = fetchName();
      if (!projectName) {
        alert("Please input a name for your project");
        return;
      }
      killPrompt();
      createProject(projectName);
      makeNewProjectActive(projects);
      renderProjects(projects);
    } else if (e.target.matches(".cancel-project-btn")) {
      killPrompt();
    }
  });

  document.querySelector(".new-project").addEventListener("click", () => {
    promptProjectName();
  });
}
