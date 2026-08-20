import { createEl } from "../modules/utils/domHelper.js";
import { format } from "date-fns";
import { getCurrentProject, getProjects } from "../modules/state.js";

const data = [
  {
    name: "task_name",
    text: "Enter todo name",
    type: "text",
    id: "todo-name-input",
    required: true,
  },
  {
    name: "description",
    text: "Todo Description",
    type: "text",
    id: "todo-desc-input",
    required: true,
  },
  {
    name: "notes",
    text: "Optional notes",
    type: "text",
    id: "todo-notes-input",
    required: false,
  },
  {
    name: "date",
    text: "Due Date",
    type: "date",
    id: "todo-date-input",
    required: true,
  },
  {
    name: "priority",
    text: "Choose todo priority",
    type: "radio",
    options: ["low", "medium", "urgent"],
    id: "todo-priority-input",
    required: true,
  },
];

export function promptTodoDetails() {
  const frag = document.createDocumentFragment();
  data.forEach((item) => {
    const div = createEl("div", { cls: `${item.name}-area` });
    if (item.type === "radio") {
      const p = createEl("p", { text: `${item.text}` });
      div.append(p);
      item.options.forEach((priority) => {
        const optionContainer = createEl("div", {
          cls: `${priority}-priority`,
        });
        const optionLabel = createEl("label", {
          text: `${priority}`,
          attrs: { for: `${priority}-priority` },
        });
        const option = createEl("input", {
          attrs: {
            type: `${item.type}`,
            name: `${item.name}`,
            value: `${priority}`,
            id: `${priority}-priority`,
          },
        });
        if (item.required) {
          option.setAttribute("required", "");
        }
        div.append(optionContainer);
        optionContainer.append(optionLabel, option);
      });
    } else {
      const input = createEl("input", {
        attrs: {
          id: `${item.id}`,
          type: `${item.type}`,
          name: `${item.name}`,
        },
      });
      if (item.required) {
        input.setAttribute("required", "");
      }
      if (item.type === "date") {
        const today = new Date();
        const minDate = format(today, "yyyy-MM-dd");
        input.setAttribute("min", minDate);
      }
      const label = createEl("label", {
        text: `${item.text}`,
        attrs: { for: `${item.id}` },
      });
      div.append(label, input);
    }
    frag.append(div);
  });
  const prompt = createEl("form", { cls: "new-todo-prompt" });
  const promptTitle = createEl("p", { text: "New Todo" });
  const buttonsContainer = createEl("div", { cls: "buttons-container" });
  const cancelTodoBtn = createEl("button", {
    cls: "cancel-btn",
    text: "Cancel",
    attrs: { type: "button" },
  });
  const createTodoBtn = createEl("button", {
    cls: "create-todo-btn",
    text: "Create",
    attrs: { type: "submit" },
  });
  buttonsContainer.append(cancelTodoBtn, createTodoBtn);
  prompt.append(promptTitle, frag, buttonsContainer);
  document.body.append(prompt);
}

export function renderTodos() {
  const todosArea = document.querySelector(".todo-area");
  todosArea.innerHTML = "";
  const id = getCurrentProject();
  const projects = getProjects();
  const activeProject = projects.find((p) => p.id === id);
  const todos = activeProject.todos;
  const fragment = document.createDocumentFragment();
  todos.forEach((todo) => {
    // Add them a unique id later
    const todoContainer = createEl("div", { cls: "todo-item" });
    const todoName = createEl("p", { text: `${todo.name}` });
    const todoDesc = createEl("p", { text: `${todo.description}` });
    const todoPriority = createEl("p", { text: `${todo.priority}` });
    const todoDate = createEl("p", { text: `${todo.date}` });
    const todoNotes = createEl("p", { text: `${todo.name}` });
    // this makes the project un active
    if (todo.active) {
      const checkBox = createEl("div", { cls: "checkbox" });
    }
    todoContainer.append(todoName, todoDesc, todoPriority, todoDate, todoNotes);
    fragment.append(todoContainer);
  });
  todosArea.append(fragment);
}
