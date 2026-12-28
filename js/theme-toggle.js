/* Load in the head. Keep light/dark for embedded readers. */
(() => {
  "use strict";
  const themes = [
    ["system", "System", null],
    ["light", "Light", "light"],
    ["dark", "Dark", "dark"],
    ["sepia", "Sepia", "light"],
    ["solarized-light", "Solarized Light", "light"],
    ["solarized-dark", "Solarized Dark", "dark"],
    ["nord", "Nord", "dark"],
    ["contrast", "High Contrast", "dark"]
  ];
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const find = id => themes.find(t => t[0] === id) || themes[0];
  let choice = themes[0];
  try { choice = find(localStorage.getItem("theme")); } catch {}
  function apply(notify) {
    const mode = choice[2] || (system.matches ? "dark" : "light");
    root.dataset.theme = mode;
    root.dataset.palette = choice[0] === "system" ? mode : choice[0];
    root.style.colorScheme = mode;
    if (notify) {
      refresh();
      document.dispatchEvent(new CustomEvent("themechange", {detail: {mode, palette: choice[0]}}));
    }
  }
  apply(false);
  system.addEventListener("change", () => {
    if (choice[0] === "system") apply(true);
    else refresh();
  });
  window.addEventListener("storage", event => {
    if (event.key === "theme" || event.key === null) {
      choice = find(event.newValue);
      apply(true);
    }
  });
  function refresh() {
    for (const item of document.querySelectorAll(".mf-theme-option")) {
      item.setAttribute("aria-pressed", String(item.value === choice[0]));
      if (item.value === "system") item.dataset.palette = system.matches ? "dark" : "light";
    }
    for (const button of document.querySelectorAll(".theme-toggle-btn")) {
      button.title = "Reading theme · " + choice[1];
    }
    const color = getComputedStyle(root).getPropertyValue("--mf-paper").trim();
    if (color) {
      for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = color;
    }
  }
  function setup() {
    const narrow = window.matchMedia("(max-width: 950px)");
    for (const nav of document.querySelectorAll(".mf-legacy .post-sidebar .table-of-contents")) {
      const heading = nav.querySelector(".toc-title");
      const list = nav.querySelector(".toc-content");
      if (!heading || !list || !list.querySelector("a")) continue;
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      details.open = !narrow.matches;
      nav.prepend(details);
      summary.append(heading);
      details.append(summary, list);
      narrow.addEventListener("change", event => { details.open = !event.matches; });
    }
    const buttons = document.querySelectorAll(".theme-toggle-btn");
    if (!buttons.length) return;
    const picker = document.createElement("dialog");
    picker.className = "mf-theme-picker";
    picker.setAttribute("aria-labelledby", "mf-theme-title");
    const head = document.createElement("div");
    head.className = "mf-theme-heading";
    const title = document.createElement("h2");
    title.id = "mf-theme-title";
    title.textContent = "Reading theme";
    const close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", "Close theme picker");
    close.textContent = "×";
    close.addEventListener("click", () => picker.close());
    head.append(title, close);
    const grid = document.createElement("div");
    grid.className = "mf-theme-options";
    for (const [id, label] of themes) {
      const item = document.createElement("button");
      item.className = "mf-theme-option";
      item.type = "button";
      item.value = id;
      item.setAttribute("aria-label", label);
      item.dataset.palette = id;
      const sample = document.createElement("span");
      sample.setAttribute("aria-hidden", "true");
      sample.textContent = "Aa";
      item.append(sample, label);
      item.addEventListener("click", () => {
        choice = find(id);
        try {
          if (id === "system") localStorage.removeItem("theme");
          else localStorage.setItem("theme", id);
        } catch { /* This page still works if storage is unavailable. */ }
        apply(true);
        picker.close();
      });
      grid.append(item);
    }
    picker.append(head, grid);
    picker.addEventListener("click", event => {
      if (event.target !== picker) return;
      const b = picker.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top ||
          event.clientY > b.bottom) picker.close();
    });
    document.body.append(picker);
    for (const button of buttons) {
      button.setAttribute("aria-haspopup", "dialog");
      button.addEventListener("click", () => {
        picker.showModal();
        picker.querySelector('[aria-pressed="true"]').focus();
      });
    }
    refresh();
    const menu = document.querySelector(".mf-mobile-nav");
    if (menu) {
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menu.open && !picker.open) {
          menu.open = false;
          menu.querySelector("summary").focus();
        }
      });
      document.addEventListener("click", event => {
        if (!menu.contains(event.target)) menu.open = false;
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
