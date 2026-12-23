
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Restore previously selected theme
const savedTheme = localStorage.getItem("anam-portfolio-theme");

root.dataset.theme = savedTheme || "dark";

function updateButton() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.textContent = isDark ? "☼ Light Mode" : "☾ Dark Mode";
}

updateButton();

themeToggle.addEventListener("click", () => {
  const nextTheme =
    root.dataset.theme === "dark" ? "light" : "dark";

  root.dataset.theme = nextTheme;

  localStorage.setItem("anam-portfolio-theme", nextTheme);

  updateButton();
});
