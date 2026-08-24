export function createEl(el, { cls, text, attrs } = {}) {
  const element = document.createElement(el);
  if (cls) {
    const classList = cls.split(" ").filter(Boolean);
    element.classList.add(...classList);
  }
  if (text !== undefined) element.textContent = text;
  if (attrs)
    Object.entries(attrs).forEach(([k, v]) => {
      if (typeof v === "boolean") {
        element.toggleAttribute(k, v);
      } else {
        element.setAttribute(k, v);
      }
    });
  return element;
}

export function disableButtons() {
  const buttons = document.querySelectorAll("button");
  buttons.forEach((btn) => {
    if (!btn.closest("form")) {
      btn.disabled = true;
    } else btn.disabled = false;
  });
}

export function enableButtons() {
  const buttons = document.querySelectorAll("button");
  buttons.forEach((btn) => (btn.disabled = false));
}
