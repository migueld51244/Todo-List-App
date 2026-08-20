import { createEl } from "../modules/utils/domHelper.js";
import { getCurrentProject, getProjects } from "../modules/state.js";

export function renderTodos() {
  const todosArea = document.querySelector(".todo-area");
  todosArea.innerHTML = "";
  const id = getCurrentProject();
  const projects = getProjects();
  const activeProject = projects.find((p) => p.id === id);
  if (!activeProject) return;
  const todos = activeProject.todos;
  const fragment = document.createDocumentFragment();
  let checkbox;
  todos.forEach((todo) => {
    const todoContainer = createEl("div", {
      cls: "todo-item",
    });
    todoContainer.dataset.id = todo.id;
    const todoName = createEl("p", { text: `${todo.name}` });
    const todoDesc = createEl("p", { text: `${todo.description}` });
    const todoPriority = createEl("p", { text: `${todo.priority}` });
    const todoDate = createEl("p", { text: `${todo.date}` });
    const todoNotes = createEl("p", { text: `${todo.name}` });
    if (todo.active) {
      checkbox = createEl("div", { cls: "checkbox" });
    }
    todoContainer.append(
      todoName,
      todoDesc,
      todoPriority,
      todoDate,
      todoNotes,
      checkbox,
    );
    fragment.append(todoContainer);
  });
  todosArea.append(fragment);
}
