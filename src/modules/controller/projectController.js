import * as promptManager from "../ui/prompts.js";
import { SELECTORS } from "../controller.js";
import { createProject } from "../projects.js";
import * as stateManager from "../state.js";
import { renderProjects } from "../ui/renderProjects.js";
import { renderTodos } from "../ui/renderTodos.js";
import { disableButtons } from "../utils/dom.js";
import { killPrompt } from "../controller.js";
import { saveState } from "../localStorage.js";

function handleNewProjectButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.NEW_PROJECT_BTN)) {
      promptManager.promptProjectName({ renaming: false });
      disableButtons();
    }
  });
}

function handleCreateProjectButton() {
  document.addEventListener("submit", (e) => {
    if (e.target.matches(SELECTORS.NEW_PROJECT_FORM)) {
      e.preventDefault();
      const formData = new FormData(e.target);
      const projectName = Object.fromEntries(formData);
      killPrompt(e);
      stateManager.addProject(createProject(projectName.project_name));
      stateManager.makeLastProjectActive();
      saveState(stateManager.state);
      renderProjects(stateManager.getProjects());
      renderTodos();
    }
  });
}

function handleSwitchProject() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.PROJECT_NAME)) {
      const id = e.target.closest("div").dataset.id;
      stateManager.selectProject(id);
      saveState(stateManager.state);
      renderProjects(stateManager.getProjects());
      renderTodos();
    }
  });
}

function handleRenameProjectButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.RENAME_PROJECT_BUTTON)) {
      const container = e.target.closest("div").parentElement;
      stateManager.getUiState().editingProjectId = container.dataset.id;
      promptManager.promptProjectName({ renaming: true });
      disableButtons();
    }
  });
}

function handleRenameProject() {
  document.addEventListener("submit", (e) => {
    if (e.target.matches(SELECTORS.RENAME_PROJECT_PROMPT)) {
      e.preventDefault();
      const formData = new FormData(e.target);
      const projectName = Object.fromEntries(formData);
      killPrompt(e);
      stateManager.renameProject(
        stateManager.getUiState().editingProjectId,
        projectName.project_name,
      );
        saveState(stateManager.state);
      renderProjects(stateManager.getProjects());
    }
  });
}

function handleDeleteButton() {
  document.addEventListener("click", (e) => {
    if (e.target.matches(SELECTORS.DELETE_PROJECT_BUTTON)) {
      const container = e.target.closest("div").parentElement;
      stateManager.deleteProject(container.dataset.id);
      saveState(stateManager.state);
      renderProjects(stateManager.getProjects());
      renderTodos();
    }
  });
}

export function initProjects() {
  handleNewProjectButton();
  handleCreateProjectButton();
  handleSwitchProject();
  handleRenameProjectButton();
  handleRenameProject();
  handleDeleteButton();
}
