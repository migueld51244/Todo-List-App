import { state } from "./state.js";
import { renderProjects } from "../ui/renderProjects.js";

export const projects = [];

function Project(name) {
  this.name = name;
  this.id = crypto.randomUUID();
  this.todos = [];
  this.active = true;
}

function createProject(name) {
  const newProject = new Project(name);
  projects.push(newProject);
  state.currentProjectId = newProject.id;
  return newProject;
}

export function renameProject(id, newName) {
  const project = projects.find((obj) => obj.id === id);
  project.name = newName;
}

export function deleteProject(id) {
  const index = projects.findIndex((obj) => obj.id === id);
  if (index !== -1) {
    projects.splice(index, 1);
  }
}

export function makeNewProjectActive(projects) {
  projects.forEach((project) => {
    project.active = false;
  });
  const lastItem = projects.length - 1;
  projects[lastItem].active = true;
}

export { createProject, Project };
