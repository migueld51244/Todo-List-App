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
import { initApp } from "./modules/controller.js";


window.projects = projects;
window.state = state;





initApp();