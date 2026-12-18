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

let selectedRole = "factory";
const roleButtons = document.querySelectorAll(".role-btn");
const submitBtn = document.getElementById("submitBtn");

roleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        roleButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedRole = btn.dataset.role;
        submitBtn.textContent = selectedRole === "supplier" ? "Continue as Supplier" : "Continue as Factory";
    });
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("sparehub_role", selectedRole);
    window.location.href = selectedRole === "./suppliers.html" ? "./suppliershup.html" : "./request.html";
});