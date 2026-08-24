import "../styles/style.css";

import { enableButtons } from "./utils/dom.js";
import { initProjects } from "./controller/projectController.js";
import { initTodos } from "./controller/todoController.js";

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
  RENAME_PROJECT_BUTTON: ".rename-project-btn",
  RENAME_BUTTON: ".rename-btn",
  CANCEL_BUTTON: ".cancel-btn",
  DELETE_PROJECT_BUTTON: ".delete-project-btn",
  DELETE_TODO_BUTTON: ".delete-todo-btn",
};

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
  initProjects();
  initTodos();
  handleCancelButtons()
}
