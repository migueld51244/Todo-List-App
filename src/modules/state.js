import { saveState } from "./localStorage.js";

export const state = JSON.parse(localStorage.getItem("state")) || {
  currentProjectId: null,
  projects: [],
};

const uiState = {
  editingProjectId: null,
  editingTodoId: null,
};

export function getUiState() {
  return uiState;
}

export function findProjectById(id) {
  const project = state.projects.find((p) => p.id === id);
  return project;
}

export function findTodoById(id) {
  const todo = getCurrentProject().todos.find((t) => t.id === id);
  return todo;
}

export function getCurrentProjectId() {
  return state.currentProjectId;
}

export function switchCurrentProject(id) {
  if (!id) return;
  state.currentProjectId = id;
  saveState();
}

export function getProjects() {
  return state.projects;
}

export function getCurrentProject() {
  const project = state.projects.find(
    (obj) => obj.id === state.currentProjectId,
  );
  return project;
}

export function getTodo(id) {
  const project = getCurrentProject();
  const todo = project.todos.find((todo) => todo.id === id);
  return todo;
}

export function addProject(project) {
  if (!project) return;
  state.projects.push(project);
  state.currentProjectId = project.id;
  saveState();
}

export function addTodo(todo) {
  if (!todo) return;
  const projectId = getCurrentProjectId();
  const projects = getProjects();
  const project = projects.find((p) => p.id == projectId);
  if (!project) return;
  project.todos.push(todo);
  saveState();
}

export function renameProject(id, newName) {
  if (!id) return;
  if (!newName) return;
  const project = state.projects.find((obj) => obj.id === id);
  if (!project) return;
  project.name = newName;
  uiState.editingProjectId = undefined;
  saveState();
}

export function selectProject(id) {
  uiState.editingProjectId = id;
  state.currentProjectId = id;
  saveState();
}

export function deleteProject(id) {
  if (!id) return;
  uiState.editingProjectId = id;
  const index = state.projects.findIndex((obj) => obj.id === id);
  if (index !== -1) {
    state.projects.splice(index, 1);
  }
  if (state.currentProjectId === uiState.editingProjectId) {
    makeLastProjectActive();
  }
  uiState.editingProjectId = undefined;
  saveState();
}

export function makeLastProjectActive() {
  if (!state.projects) return;
  if (state.projects.length === 0) return;
  const lastItem = state.projects.length - 1;
  state.currentProjectId = state.projects[lastItem].id;
  saveState();
}

export function findClickedProject(id) {
  if (!id) return;
  return state.projects.find((obj) => obj.id === id);
}

export function deleteTodo(id) {
  if (!id) return;
  const projects = getProjects();
  const activeProject = projects.find(
    (obj) => obj.id === getCurrentProjectId(),
  );
  const todos = activeProject.todos;
  if (todos.length === 0) return;
  const todoIndex = todos.findIndex((obj) => obj.id === id);
  if (todoIndex !== -1) {
    todos.splice(todoIndex, 1);
  } else return;
  saveState();
}

export function toggleTodo(todo) {
  if (todo.active) {
    todo.active = false;
  } else todo.active = true;
  saveState();
}

export function editTodo(todo, obj) {
  if (obj.task_name !== undefined) {
    todo.name = obj.task_name;
  }
  if (obj.description !== undefined) {
    todo.description = obj.description;
  }
  if (obj.notes !== undefined) {
    todo.notes = obj.notes;
  }
  if (obj.date !== undefined) {
    todo.date = obj.date;
  }
  if (obj.priority !== undefined) {
    todo.priority = obj.priority;
  }
  saveState();
}
