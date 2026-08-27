import { format } from "date-fns";
import { SELECTORS, killPrompt } from "../controller.js";
import * as stateManager from "../state.js";
import * as promptManager from "../ui/prompts.js";
import { renderAll } from "../ui/render.js";
import { getProjects } from "../state.js";
import { createTodo } from "../todos.js";
import { saveState } from "../localStorage.js";
import { disableButtons } from "../utils/dom.js";

function handleNewTodoButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.NEW_TODO_BTN)) {
      if (stateManager.getProjects().length === 0) {
        alert("Create a project first");
        return;
      } else {
        promptManager.promptTodoForm({ editing: false });
        disableButtons();
      }
    }
  });
}

function handleCreateAndEditTodoButton() {
  document.addEventListener("submit", (e) => {
    if (e.target.matches(SELECTORS.NEW_TODO_FORM)) {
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
    }
    if (e.target.matches(SELECTORS.EDIT_TODO_FORM)) {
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
    }
  });
}

function handleDeleteTodoButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.DELETE_TODO_BUTTON)) {
      const container = e.target.closest("div.todo-item");
      stateManager.deleteTodo(container.dataset.id);
      renderAll(getProjects());
      saveState(stateManager.state);
    }
  });
}

function handleEditTodo() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(".edit-todo-btn")) {
      stateManager.getUiState().editingTodoId =
        e.target.closest("div.todo-item").dataset.id;
      promptManager.promptTodoForm({ editing: true });
      disableButtons();
    }
  });
}

function handleCheckbox() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(".checkbox")) {
      const id = e.target.closest("div.todo-item").dataset.id;
      const todo = stateManager.findTodoById(id);
      stateManager.toggleTodo(todo);
      renderAll(getProjects());
      saveState(stateManager.state);
    }
  });
}

export function initTodos() {
  handleCheckbox();
  handleEditTodo();
  handleDeleteTodoButton();
  handleNewTodoButton();
  handleCreateAndEditTodoButton();
}
