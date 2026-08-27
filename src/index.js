import { initApp } from "./modules/controller.js";
import { getProjects } from "./modules/state.js";
import { renderAll } from "./modules/ui/render.js";

initApp();
renderAll(getProjects());
