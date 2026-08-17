import { state } from "./state.js";

function Project(name) {
  this.name = name;
  this.id = crypto.randomUUID();
  this.todos = [];
  this.active = true;
}

export { Project };
