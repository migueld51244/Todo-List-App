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
  const project = state.projects.find(p => p.id === id);
  return project;
}

export function findTodoById(id) {
  const todo = getCurrentProject().todos.find(t => t.id === id);
  return todo;
}

export function getCurrentProjectId() {
  return state.currentProjectId;
}

export function switchCurrentProject(id) {
  if (!id) return;
  state.currentProjectId = id;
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
}

export function addTodo(todo) {
  if (!todo) return;
  const projectId = getCurrentProjectId();
  const projects = getProjects();
  const project = projects.find((p) => p.id == projectId);
  if (!project) return;
  project.todos.push(todo);
}

export function renameProject(id, newName) {
  if (!id) return;
  if (!newName) return;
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

export function makeNthProjectActive(i) {
  if (!state.projects) return;
  deactivateAllProjects();
  if (state.projects.length === 0) return;
  const index = i + 1;
  state.projects[index].active = true;
  state.currentProjectId = state.projects[index].id;
  console.log(state.currentProjectId);
}

export function deactivateAllProjects() {
  state.projects.forEach((p) => (p.active = false));
}

export function findClickedProject(id) {
  if (!id) return;
  return state.projects.find((obj) => obj.id === id);
}

// Delete todo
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

export function toggleTodo(todo) {
  if (todo.active) {
    todo.active = false;
  } else todo.active = true;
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
}

export function disableButtons() {
  const buttons = document.querySelectorAll("button");
  buttons.forEach((btn) => {
    if (!btn.closest("form")) {
      btn.disabled = true;
    } else btn.disabled = false;
  });
}

export function enableButtons() {
  const buttons = document.querySelectorAll("button");
  buttons.forEach((btn) => (btn.disabled = false));
}
