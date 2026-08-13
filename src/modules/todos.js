import { projects } from "./projects.js";
import { state } from "./state.js";

class Todo {
  constructor(title, desc, checked, notes, priority, due) {
    this.title = title;
    this.description = desc;
    this.checked = checked;
    this.notes = notes;
    this.priority = priority;
    this.due = due;
  }
}

function createTodo(name, desc, check, note, priority, due) {
  const newTodo = new Todo(name, desc, check, note, priority, due);
  for (const project of projects) {
    if (project.id === state.currentProjectId) {
      project.todos.push(newTodo);
      return newTodo;
    }
  }
}

export { createTodo, Todo };
