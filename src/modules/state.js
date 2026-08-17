import { Project } from "./projects.js";

const state = {
  currentProjectId: null,
  projects: [],
};

export function getCurrentProject() {
  return state.currentProjectId;
}

export function switchCurrentProject(id) {
  state.currentProjectId = id;
}

export function getProjects() {
  return state.projects;
}

export function createProject(name) {
  return new Project(name);
}

export function addProject(project) {
  state.projects.push(project);
  state.currentProjectId = project.id;
}

export function renameProject(id, newName) {
  if (!id) return;
  const project = state.projects.find((obj) => obj.id === id);
  if (!project) return;
  project.name = newName;
}

export function deleteProject(id) {
  if (!id) return;
  const index = state.projects.findIndex((obj) => obj.id === id);
  if (index !== -1) {
    state.projects.splice(index, 1);
  }
}

export function makeNewProjectActive() {
  if (!state.projects) return;
  state.projects.forEach((project) => {
    project.active = false;
  });
  const lastItem = state.projects.length - 1;
  state.projects[lastItem].active = true;
}
