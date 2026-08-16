import "./styles/style.css";
import { state } from "./modules/state.js";
import {
  createProject,
  makeNewProjectActive,
  projects,
  toggleProject,
} from "./modules/projects.js";
import {
  fetchName,
  killPrompt,
  promptProjectName,
  renderProjects,
} from "./ui/renderProjects.js";

let projectName = undefined;

window.projects = projects;
window.state = state;

document.querySelector(".new-project").addEventListener("click", () => {
  promptProjectName();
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
