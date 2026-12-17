(() => {
  "use strict";

  const storageKey = "wanderly-theme";
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let theme = "light";

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
  } catch (error) {
    console.error("Could not read the Wanderly theme preference from LocalStorage.", error);
  }

  const applyTheme = () => {
    root.dataset.theme = theme;
    if (themeColor) themeColor.content = theme === "dark" ? "#17120f" : "#fffaf6";
  };
  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".site-header .navbar");
    if (!navbar) return;

    const button = document.createElement("button");
    button.className = "theme-toggle";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    const icon = document.createElement("span");
    icon.className = "theme-toggle-icon";
    icon.setAttribute("aria-hidden", "true");
    const labelText = document.createElement("span");
    labelText.textContent = "Theme";
    button.append(icon, labelText);
    const updateButton = () => {
      const dark = theme === "dark";
      const label = `Switch to ${dark ? "light" : "dark"} theme`;
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", String(dark));
      icon.textContent = dark ? "☾" : "☀";
    };

    button.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme();
      updateButton();
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch (error) {
        console.error("Could not save the Wanderly theme preference to LocalStorage.", error);
      }
    });

    updateButton();
    navbar.append(button);
  });
})();
