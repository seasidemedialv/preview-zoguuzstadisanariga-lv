/* Home scene: choosing a fence also sets the form's service and adds one line to the description. The switch itself is CSS. */
(() => {
  "use strict";
  const set = document.querySelector(".kinds");
  if (!set) return;
  const written = new WeakMap();
  set.addEventListener("change", (e) => {
    const radio = e.target.closest("input[type=radio]");
    if (!radio) return;
    const line = set.dataset.line.replace("{name}", radio.dataset.name);
    document.querySelectorAll("[data-lead-form]").forEach((form) => {
      form.elements.service.value = set.dataset.service;
      const note = form.elements.description, old = written.get(note);
      const rest = (old ? note.value.replace(old, "") : note.value).replace(/^\n+/, "");
      note.value = rest.trim() ? `${line}\n${rest}` : line;
      written.set(note, line);
    });
  });
})();
