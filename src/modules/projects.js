import { state } from "./state.js";

export const projects = [];

class Project {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.todos = [];
  }
}

function createProject(name) {
  const newProject = new Project(name);
  projects.push(newProject);
  state.currentProjectId = newProject.id;
  return newProject;
}

export { createProject, Project };
