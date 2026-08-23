import { state } from "./state.js";

export function saveState() {
  localStorage.setItem("state", JSON.stringify(state));
}
