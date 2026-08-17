import { initApp } from "./controller.js";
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

export function makeLastProjectActive() {
  if (!state.projects) return;
  state.projects.forEach((project) => {
    project.active = false;
  });
  const lastItem = state.projects.length - 1;
  state.projects[lastItem].active = true;
  state.currentProjectId = state.projects[lastItem].id;
  console.log(state.currentProjectId);
}

export function deactivateAllProjects() {
  state.projects.forEach((p) => (p.active = false));
}

export function findClickedProject(id) {
  return state.projects.find((obj) => obj.id === id);
}
