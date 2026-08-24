import { initApp } from "./modules/controller.js";
import { getProjects } from "./modules/state.js";
import { renderProjects } from "./modules/ui/renderProjects.js";
import { renderTodos } from "./modules/ui/renderTodos.js";

initApp();
renderProjects(getProjects());
renderTodos();
