import { initApp } from "./modules/controller.js";
import { getProjects } from "./modules/state.js";
import { renderProjects } from "./ui/renderProjects.js";
import { renderTodos } from "./ui/renderTodos.js";

initApp();
renderProjects(getProjects());
renderTodos();
