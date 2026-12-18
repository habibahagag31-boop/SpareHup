const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("sparehub_theme");

function applyTheme(mode) {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
        themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
}

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle?.addEventListener("click", () => {
    const nextMode = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem("sparehub_theme", nextMode);
    applyTheme(nextMode);
});