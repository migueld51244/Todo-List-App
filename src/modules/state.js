const state = {
  currentProjectId: null,
  projects: [],
};

export function getCurrentProjectId() {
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

export function addTodo(todo) {
  const projectId = getCurrentProjectId();
  const projects = getProjects();
  const project = projects.find((p) => p.id == projectId);
  project.todos.push(todo);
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
  deactivateAllProjects();
  if (state.projects.length === 0) return;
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

// Delete and edit todo
export function deleteTodo(id) {
  if (!id) return;
  const projects = getProjects();
  const activeProject = projects.find(
    (obj) => obj.id === getCurrentProjectId(),
  );
  const todos = activeProject.todos;
  if (todos.length === 0) return;
  const todoIndex = todos.findIndex((obj) => obj.id === id);
  if (activeProject !== -1) {
    todos.splice(todoIndex, 1);
  } else return;
}
