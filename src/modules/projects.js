import { state } from "./state.js";

const projects = [];

class Project {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.todos = [];
    this.active = true;
  }

  static createProject(name) {
    const newProject = new Project(name);
    projects.push(newProject);
    state.currentProjectId = newProject.id;
    makeNewProjectActive();
  }

  static renameProject(id, newName) {
    if (!id) return;
    const project = projects.find((obj) => obj.id === id);
    if (!project) return;
    project.name = newName;
  }
  static deleteProject(id) {
    if (!id) return;
    const index = projects.findIndex((obj) => obj.id === id);
    if (index !== -1) {
      projects.splice(index, 1);
    }
  }

  static getProjects() {
    return projects;
  }
}

function makeNewProjectActive() {
  if (!projects) return;
  projects.forEach((project) => {
    project.active = false;
  });
  const lastItem = projects.length - 1;
  projects[lastItem].active = true;
}

export { Project };
