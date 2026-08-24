import "../styles/style.css";
import { format } from "date-fns";
import * as stateManager from "./state.js";
import * as promptManager from "../ui/prompts.js";
import { createProject } from "./projects.js";
import { renderTodos } from "../ui/renderTodos.js";
import { renderProjects } from "../ui/renderProjects.js";
import { createTodo } from "./todos.js";
import { saveState } from "./localStorage.js";

const SELECTORS = {
  MAIN: "main",
  NEW_PROJECT_FORM: ".new-project-prompt",
  RENAME_PROJECT_PROMPT: ".rename-project-prompt",
  NEW_TODO_FORM: ".new-todo-prompt",
  PROJECT_NAME: ".project-name",
  NEW_PROJECT_BTN: ".new-project",
  NEW_TODO_BTN: ".new-todo",
  CREATE_PROJECT_BTN: ".create-btn",
  CREATE_TODO_BTN: ".create-todo-btn",
  RENAME_PROJECT_BUTTON: ".rename-project-btn",
  RENAME_BUTTON: ".rename-btn",
  CANCEL_BUTTON: ".cancel-btn",
  DELETE_PROJECT_BUTTON: ".delete-project-btn",
  DELETE_TODO_BUTTON: ".delete-todo-btn",
};

export const uiState = {
  editingProjectId: null,
  editingTodoId: null,
};

function killPrompt(e) {
  const button = e.target;
  const prompt = button.closest("form");
  if (prompt) {
    prompt.remove();
    stateManager.enableButtons();
  }
}

function handleNewTodoButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.NEW_TODO_BTN)) {
      if (stateManager.getProjects().length === 0) {
        alert("Create a project first");
        return;
      } else {
        promptManager.promptTodoForm({ editing: false });
        stateManager.disableButtons();
      }
    }
  });
}

function handleCreateAndTodoButton() {
  document.addEventListener("submit", (e) => {
    if (e.target.matches(SELECTORS.NEW_TODO_FORM)) {
      e.preventDefault();
      const formData = new FormData(document.querySelector("form"));
      const todoData = Object.fromEntries(formData);
      todoData.date = format(todoData.date, "dd-MM-yyyy");
      killPrompt(e);
      console.log(todoData);
      stateManager.addTodo(
        createTodo(
          todoData.task_name,
          todoData.description,
          todoData.priority,
          todoData.date,
          todoData.notes,
        ),
      );
      saveState();
      renderTodos();
    }
    if (e.target.matches(".edit-todo-prompt")) {
      e.preventDefault();
      const formData = new FormData(document.querySelector("form"));
      killPrompt(e);
      const data = Object.fromEntries(formData);
      data.date = format(data.date, "dd-MM-yyyy");
      const projects = stateManager.getProjects();
      const projectId = stateManager.getCurrentProjectId();
      const project = projects.find((project) => project.id === projectId);
      const todo = project.todos.find(
        (todo) => todo.id === uiState.editingTodoId,
      );
      console.log(todo);
      stateManager.editTodo(todo, data);
      uiState.editingTodoId = null;
      renderTodos();
      saveState();
    }
  });
}

function handleNewProjectButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.NEW_PROJECT_BTN)) {
      promptManager.promptProjectName({ renaming: false });
      stateManager.disableButtons();
    }
  });
}

function handleCreateProjectButton() {
  document.addEventListener("submit", (e) => {
    if (e.target.matches(SELECTORS.NEW_PROJECT_FORM)) {
      e.preventDefault();
      const formData = new FormData(document.querySelector("form"));
      const projectName = Object.fromEntries(formData);
      killPrompt(e);
      stateManager.addProject(createProject(projectName.project_name));
      stateManager.makeLastProjectActive();
      renderProjects(stateManager.getProjects());
      saveState();
      renderTodos();
    }
  });
}

function handleCancelButtons() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.CANCEL_BUTTON)) {
      killPrompt(e);
    }
  });
}

function handleSwitchProject() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.PROJECT_NAME)) {
      uiState.editingProjectId = e.target.dataset.id;
      stateManager.deactivateAllProjects();
      stateManager.findClickedProject(uiState.editingProjectId).active = true;
      stateManager.switchCurrentProject(uiState.editingProjectId);
      renderProjects(stateManager.getProjects());
      saveState();
      renderTodos();
    }
  });
}

function handleRenameProjectButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.RENAME_PROJECT_BUTTON)) {
      const container = e.target.closest("div").parentElement;
      const project = container.querySelector("span");
      uiState.editingProjectId = project.dataset.id;
      promptManager.promptProjectName({ renaming: true });
      stateManager.disableButtons();
    }
  });
}

function handleRenameProject() {
  document.addEventListener("submit", (e) => {
    if (e.target.matches(SELECTORS.RENAME_PROJECT_PROMPT)) {
      e.preventDefault();
      const data = new FormData(document.querySelector("form"));
      const projectName = Object.fromEntries(data);
      killPrompt(e);
      stateManager.renameProject(
        uiState.editingProjectId,
        projectName.project_name,
      );
      renderProjects(stateManager.getProjects());
      uiState.editingProjectId = undefined;
      saveState();
    }
  });
}

function handleDeleteButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.DELETE_PROJECT_BUTTON)) {
      const container = e.target.closest("div").parentElement;
      const project = container.querySelector("span");
      uiState.editingProjectId = project.dataset.id;
      stateManager.deleteProject(uiState.editingProjectId);
      if (
        stateManager.getCurrentProjectId() === uiState.editingProjectId &&
        stateManager.getProjects().indexOf(stateManager.getCurrentProject()) !==
          stateManager.getProjects().length - 1
      ) {
        stateManager.makeNthProjectActive(
          stateManager.getProjects().indexOf(stateManager.getCurrentProject()),
        );
      } else if (
        stateManager.getCurrentProjectId() === uiState.editingProjectId
      ) {
        stateManager.makeLastProjectActive();
      }
      renderProjects(stateManager.getProjects());
      renderTodos();
      saveState();
    }
  });
}

function handleDeleteTodoButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.DELETE_TODO_BUTTON)) {
      const container = e.target.closest("div.todo-item");
      stateManager.deleteTodo(container.dataset.id);
      renderTodos();
      saveState();
    }
  });
}

function handleEditTodo() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(".edit-todo-btn")) {
      uiState.editingTodoId = e.target.closest("div.todo-item").dataset.id;
      promptManager.promptTodoForm({ editing: true });
      stateManager.disableButtons();
    }
  });
}

function handleCheckbox() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(".checkbox")) {
      const id = e.target.closest("div.todo-item").dataset.id;
      const projectId = stateManager.getCurrentProjectId();
      const projects = stateManager.getProjects();
      const project = projects.find((obj) => obj.id === projectId);
      const todo = project.todos.find((todo) => todo.id === id);
      stateManager.toggleTodo(todo);
      renderTodos();
      saveState();
    }
  });
}

export function initApp() {
  handleCreateAndTodoButton();
  handleNewTodoButton();
  handleNewProjectButton();
  handleCreateProjectButton();
  handleSwitchProject();
  handleDeleteButton();
  handleRenameProjectButton();
  handleRenameProject();
  handleCancelButtons();
  handleDeleteTodoButton();
  handleCheckbox();
  handleEditTodo();
}
