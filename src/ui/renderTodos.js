import { createEl } from "../modules/utils/domHelper.js";
import { getCurrentProjectId, getProjects } from "../modules/state.js";

export function renderTodos() {
  const todosArea = document.querySelector(".todo-area");
  todosArea.innerHTML = "";
  const id = getCurrentProjectId();
  const projects = getProjects();
  const activeProject = projects.find((p) => p.id === id);
  if (!activeProject) return;
  const todos = activeProject.todos;
  const fragment = document.createDocumentFragment();

  todos.forEach((todo) => {
    const buttons = createEl("div", { cls: "todo-action-buttons" });

    const editBtn = createEl("button", {
      cls: "edit-todo-btn",
      text: "Edit",
      attrs: { type: "button" },
    });
    const delBtn = createEl("button", {
      cls: "delete-todo-btn",
      text: "Delete",
      attrs: { type: "button" },
    });
    buttons.append(editBtn, delBtn);
    const todoContainer = createEl("div", {
      cls: "todo-item",
    });
    todoContainer.dataset.id = todo.id;
    const todoName = createEl("p", { text: `${todo.name}` });
    const todoDesc = createEl("p", { text: `${todo.description}` });
    const todoPriority = createEl("p", { text: `${todo.priority}` });
    const todoDate = createEl("p", { text: `${todo.date}` });
    const todoNotes = createEl("p", { text: `${todo.notes}` });
    const checkbox = createEl("div", { cls: "checkbox" });
    todoContainer.append(
      checkbox,
      todoName,
      todoDesc,
      todoPriority,
      todoDate,
      todoNotes,
      buttons,
    );
    if (!todo.active) {
      todoContainer.classList.add("crossed");
      checkbox.textContent = "✔";
      editBtn.disabled = true;
    }
    fragment.append(todoContainer);
  });
  todosArea.append(fragment);
}
