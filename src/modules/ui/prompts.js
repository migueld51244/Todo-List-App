import { getUiState, getCurrentProject, getProjects } from "../state.js";
import { createEl } from "../utils/dom.js";
import { format, parse } from "date-fns";

export function promptProjectName({ renaming }) {
  let prompt;
  let promptTitle;
  const promptInput = createEl("input", {
    attrs: { name: "project_name", id: "name-input", required: "" },
  });
  const buttonsContainer = createEl("div", { cls: "buttons-container" });
  const cancelProjectBtn = createEl("button", {
    cls: "cancel-btn",
    text: "Cancel",
    attrs: { type: "button" },
  });
  const createProjectBtn = createEl("button", {
    cls: "create-btn",
    text: "Create",
    attrs: { type: "submit" },
  });
  if (renaming) {
    prompt = createEl("form", { cls: "rename-project-prompt" });
    promptTitle = createEl("label", {
      text: "Enter new name",
      attrs: { for: "name-input" },
    });
    promptInput.value = getProjects().find(
      (p) => p.id === getUiState().editingProjectId,
    ).name;
    createProjectBtn.textContent = "Rename";
  } else {
    prompt = createEl("form", { cls: "new-project-prompt" });
    promptTitle = createEl("label", {
      text: "Enter project name",
      attrs: { for: "name-input" },
    });
  }

  buttonsContainer.append(cancelProjectBtn, createProjectBtn);
  prompt.append(promptTitle, promptInput, buttonsContainer);
  document.body.append(prompt);
}

const todoFormData = [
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
    text: "Choose todo priority:",
    type: "radio",
    options: ["low", "medium", "urgent"],
    id: "todo-priority-input",
    required: true,
  },
];

export function promptTodoForm({ editing }) {
  const frag = document.createDocumentFragment();
  const todoData = getCurrentProject().todos.find(
    (t) => t.id === getUiState().editingTodoId,
  );
  todoFormData.forEach((item) => {
    const div = createEl("div", { cls: `${item.name}-area` });
    if (item.type === "radio") {
      const p = createEl("p", { text: `${item.text}` });
      div.append(p);
      item.options.forEach((priority) => {
        const optionContainer = createEl("div", {
          cls: `${priority}-priority`,
        });
        const optionLabel = createEl("label", {
          text: `${priority.charAt(0).toUpperCase() + priority.slice(1)}`,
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
  if (editing) {
    createTodoBtn.textContent = "Edit";
    createTodoBtn.classList.replace("create-todo-btn", "edit-todo-button");
    promptTitle.textContent = "Editing todo";
    prompt.classList.replace("new-todo-prompt", "edit-todo-prompt");
  }
  buttonsContainer.append(cancelTodoBtn, createTodoBtn);
  prompt.append(promptTitle, frag, buttonsContainer);
  document.body.append(prompt);
  if (editing && todoData) {
    const form = document.querySelector("form.edit-todo-prompt");
    form.elements.task_name.value = todoData.name;
    form.elements.description.value = todoData.description;
    form.elements.notes.value = todoData.notes ?? "";
    const parsedDate = parse(todoData.date, "dd-MM-yyyy", new Date());
    form.elements.date.value = format(parsedDate, "yyyy-MM-dd");
    form.elements.priority.value = todoData.priority;
  }
}
