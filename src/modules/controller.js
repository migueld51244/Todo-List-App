import "../styles/style.css";
import { format } from "date-fns";
import * as stateManager from "./state.js";
import { createProject } from "./projects.js";
import { promptTodoDetails, renderTodos } from "../ui/renderTodos.js";
import {
  fetchName,
  killPrompt,
  promptRenameProject,
  promptProjectName,
  renderProjects,
} from "../ui/renderProjects.js";
import { createTodo } from "./todos.js";

const SELECTORS = {
  MAIN: "main",
  NEW_TODO_FORM: ".new-todo-prompt",
  PROJECT_NAME: ".project-name",
  NEW_PROJECT_BTN: ".new-project",
  NEW_TODO_BTN: ".new-todo",
  CREATE_TODO_BTN: ".create-todo-btn",
  CREATE_PROJECT_BTN: ".create-btn",
  CREATE_TODO_BTN: ".create-todo-btn",
  RENAME_PROJECT_BUTTON: ".rename-project-btn",
  RENAME_BUTTON: ".rename-btn",
  CANCEL_BUTTON: ".cancel-btn",
  DELETE_PROJECT_BUTTON: ".delete-project-btn",
};

const uiState = {
  editingProjectId: null,
};

function handleNewTodoButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.NEW_TODO_BTN)) {
      if (stateManager.checkIfProjects(stateManager.getProjects())) {
        return;
      } else {
        promptTodoDetails();
      }
    }
  });
}

function handleCreateTodoButton() {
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
      renderTodos();
    }
  });
}

function handleNewProjectButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.NEW_PROJECT_BTN)) {
      promptProjectName();
    }
  });
}

function handleCreateProjectButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.CREATE_PROJECT_BTN)) {
      const projectName = fetchName();
      if (!projectName) {
        alert("Please input a name for your project");
        return;
      }
      killPrompt(e);
      stateManager.addProject(createProject(projectName));
      stateManager.makeLastProjectActive();
      renderProjects(stateManager.getProjects());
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
      promptRenameProject();
    }
  });
}

function handleRenameProject() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.RENAME_BUTTON)) {
      const name = fetchName();
      killPrompt(e);
      stateManager.renameProject(uiState.editingProjectId, name);
      renderProjects(stateManager.getProjects());
      uiState.editingProjectId = undefined;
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
      if (stateManager.getCurrentProject() === uiState.editingProjectId) {
        stateManager.makeLastProjectActive();
      }
      renderProjects(stateManager.getProjects());
      renderTodos();
    }
  });
}

export function initApp() {
  handleCreateTodoButton();
  handleNewTodoButton();
  handleNewProjectButton();
  handleCreateProjectButton();
  handleSwitchProject();
  handleDeleteButton();
  handleRenameProjectButton();
  handleRenameProject();
  handleCancelButtons();
}
