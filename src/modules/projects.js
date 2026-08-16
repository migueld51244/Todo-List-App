import { state } from "./state.js";
import { renderProjects } from "../ui/renderProjects.js";

export const projects = [];

class Project {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.todos = [];
    this.active = true;
  }
}

function createProject(name) {
  const newProject = new Project(name);
  projects.push(newProject);
  state.currentProjectId = newProject.id;
  return newProject;
}

export function makeNewProjectActive(projects) {
  projects.forEach((project) => {
    project.active = false;
  });
  const lastItem = projects.length - 1;
  projects[lastItem].active = true;
}


// Toggle handler
document.querySelector("main").addEventListener("click", (e) => {
  if (e.target.matches(".project")) {
    const clickedItem = e.target;
    const id = clickedItem.dataset.id;
    projects.forEach((item) => {
      item.active = false;
    });
    const clickedData = projects.find((obj) => obj.id === id);
    clickedData.active = true;
    state.currentProjectId = id;
    renderProjects(projects);
  }
});

export { createProject, Project };
