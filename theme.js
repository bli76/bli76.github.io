const themeStorageKey = "site-theme";
const storedTheme = localStorage.getItem(themeStorageKey);
let theme = storedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function applyTheme() {
  document.documentElement.dataset.theme = theme;
}

applyTheme();

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.createElement("button");
  toggle.id = "theme-toggle";
  toggle.type = "button";
  toggle.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem(themeStorageKey, theme);
    applyTheme();
    updateToggle();
  });

  function updateToggle() {
    const targetTheme = theme === "dark" ? "light" : "dark";
    toggle.textContent = `Switch to ${targetTheme} mode`;
    toggle.setAttribute("aria-label", `Switch to ${targetTheme} mode`);
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
  }

  updateToggle();
  document.body.append(toggle);
});
