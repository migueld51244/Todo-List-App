import "../styles/style.css";
import * as promptManager from "./ui/prompts.js";
import { createProject } from "./projects.js";
import * as stateManager from "./state.js";
import { renderAll } from "./ui/render.js";
import { saveState } from "./localStorage.js";
import { format } from "date-fns";
import { getProjects } from "./state.js";
import { createTodo } from "./todos.js";
import { enableButtons, disableButtons } from "./utils/dom.js";

export const SELECTORS = {
  MAIN: "main",
  NEW_PROJECT_FORM: ".new-project-prompt",
  RENAME_PROJECT_PROMPT: ".rename-project-prompt",
  NEW_TODO_FORM: ".new-todo-prompt",
  EDIT_TODO_FORM: ".edit-todo-prompt",
  PROJECT_NAME: ".project-name",
  NEW_PROJECT_BTN: ".new-project",
  NEW_TODO_BTN: ".new-todo",
  CREATE_PROJECT_BTN: ".create-btn",
  CREATE_TODO_BTN: ".create-todo-btn",
  EDIT_TODO_BTN: ".edit-todo-btn",
  RENAME_PROJECT_BUTTON: ".rename-project-btn",
  RENAME_BUTTON: ".rename-btn",
  CANCEL_BUTTON: ".cancel-btn",
  DELETE_PROJECT_BUTTON: ".delete-project-btn",
  DELETE_TODO_BUTTON: ".delete-todo-btn",
  CHECKBOX: ".checkbox",
};

const clickHandlers = {
  [SELECTORS.NEW_TODO_BTN]() {
    promptManager.promptProjectName({ renaming: false });
    disableButtons();
  },
  [SELECTORS.PROJECT_NAME](event) {
    const id = event.target.closest("div").dataset.id;
    stateManager.selectProject(id);
    saveState(stateManager.state);
    renderAll(stateManager.getProjects());
  },
  [SELECTORS.RENAME_PROJECT_BUTTON](event) {
    const container = event.target.closest("div").parentElement;
    stateManager.getUiState().editingProjectId = container.dataset.id;
    promptManager.promptProjectName({ renaming: true });
    disableButtons();
  },
  [SELECTORS.DELETE_PROJECT_BUTTON](event) {
    const container = event.target.closest("div").parentElement;
    stateManager.deleteProject(container.dataset.id);
    saveState(stateManager.state);
    renderAll(stateManager.getProjects());
  },
  [SELECTORS.NEW_TODO_BTN]() {
    if (stateManager.getProjects().length === 0) {
      alert("Create a project first");
      return;
    } else {
      promptManager.promptTodoForm({ editing: false });
      disableButtons();
    }
  },
  [SELECTORS.CHECKBOX](e) {
    const id = e.target.closest("div.todo-item").dataset.id;
    const todo = stateManager.findTodoById(id);
    stateManager.toggleTodo(todo);
    renderAll(getProjects());
    saveState(stateManager.state);
  },
  [SELECTORS.DELETE_TODO_BUTTON](e) {
    const container = e.target.closest("div.todo-item");
    stateManager.deleteTodo(container.dataset.id);
    renderAll(getProjects());
    saveState(stateManager.state);
  },
  [EDIT_TODO_BTN](e) {
    stateManager.getUiState().editingTodoId =
      e.target.closest("div.todo-item").dataset.id;
    promptManager.promptTodoForm({ editing: true });
    disableButtons();
  },
};

const submitHandlers = {
  [SELECTORS.NEW_PROJECT_FORM](event) {
    event.preventDefault();
    const formData = new FormData(e.target);
    const projectName = Object.fromEntries(formData);
    killPrompt(event);
    stateManager.addProject(createProject(projectName.project_name));
    stateManager.makeLastProjectActive();
    saveState(stateManager.state);
    renderAll(stateManager.getProjects());
  },
  [SELECTORS.RENAME_PROJECT_PROMPT](e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const projectName = Object.fromEntries(formData);
    killPrompt(e);
    stateManager.renameProject(
      stateManager.getUiState().editingProjectId,
      projectName.project_name,
    );
    saveState(stateManager.state);
    renderAll(stateManager.getProjects());
  },
  [SELECTORS.NEW_TODO_FORM](e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const todoData = Object.fromEntries(formData);
    todoData.date = format(todoData.date, "dd-MM-yyyy");
    killPrompt(e);
    stateManager.addTodo(
      createTodo(
        todoData.task_name,
        todoData.description,
        todoData.priority,
        todoData.date,
        todoData.notes,
      ),
    );
    renderAll(getProjects());
    saveState(stateManager.state);
  },
  [SELECTORS.EDIT_TODO_FORM](e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    killPrompt(e);
    const data = Object.fromEntries(formData);
    data.date = format(data.date, "dd-MM-yyyy");
    const todo = stateManager.findTodoById(
      stateManager.getUiState().editingTodoId,
    );
    stateManager.editTodo(todo, data);
    stateManager.getUiState().editingTodoId = null;
    renderAll(getProjects());
    saveState(stateManager.state);
  },
};

function registerHandlers(eventName, handlers) {
  document.addEventListener(eventName, (event) => {
    const handler = Object.entries(handlers).find(([selector]) =>
      event.target.matches(selector),
    )?.[1];
    handler?.(event);
  });
}

export function killPrompt(e) {
  const button = e.target;
  const prompt = button.closest("form");
  if (prompt) {
    prompt.remove();
    enableButtons();
  }
}

function handleCancelButtons() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.CANCEL_BUTTON)) {
      killPrompt(e);
    }
  });
}

export function initApp() {
  registerHandlers("click", clickHandlers);
  registerHandlers("submit", submitHandlers);
}
