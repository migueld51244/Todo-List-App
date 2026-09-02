import { createEl } from "../utils/dom.js";
import { getCurrentProjectId } from "../state.js";

function renderProjects(projects) {
  const projectsArea = document.querySelector(".projects");
  projectsArea.innerHTML = "";
  projects.forEach((project) => {
    const projectContainer = createEl("div", { cls: "project-item" });

    projectContainer.setAttribute("data-id", project.id);

    const projectItem = createEl("span", {
      cls: `project-name ${project.id === getCurrentProjectId() ? "active" : ""}`,
      text: project.name,
    });

    const actionButtons = createEl("div", { cls: "project-action-btns" });

    const renameButton = createEl("button", {
      cls: "rename-project-btn",
      text: "Rename",
    });

    const deleteButton = createEl("button", {
      cls: "delete-project-btn",
      text: "Delete",
    });

    actionButtons.append(renameButton, deleteButton);
    projectContainer.append(projectItem, actionButtons);
    projectsArea.append(projectContainer);
  });
}

function renderTodos(projects) {
  const todosArea = document.querySelector(".todo-area");
  todosArea.innerHTML = "";
  const id = getCurrentProjectId();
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
    const todoName = createEl("p", { text: `Name: ${todo.name}` });
    const todoDesc = createEl("p", {
      text: `Description: ${todo.description}`,
    });
    const todoPriority = createEl("p", {
      text: `Priority: ${todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}`,
    });
    const todoDate = createEl("p", { text: `Due date: ${todo.date}` });
    const todoNotes = createEl("p", { text: `Notes: ${todo.notes}` });
    const checkbox = createEl("button", {
      cls: "checkbox",
      attrs: { type: "button" },
    });
    const todoDetails = createEl("div", { cls: "todo-details" });
    todoDetails.append(todoName, todoDesc, todoNotes, todoDate, todoPriority);
    todoContainer.append(checkbox, todoDetails, buttons);
    if (!todo.active) {
      todoDetails.classList.toggle("crossed");
      checkbox.textContent = "✔";
      editBtn.disabled = true;
    }
    switch (todo.priority) {
      case "low":
        todoPriority.classList.add("low-p");
        break;
      case "medium":
        todoPriority.classList.add("medium-p");
        break;
      case "urgent":
        todoPriority.classList.add("urgent-p");
        break;
    }
    fragment.append(todoContainer);
  });
  todosArea.append(fragment);
}

export function renderAll(projects) {
  renderProjects(projects);
  renderTodos(projects);
}
