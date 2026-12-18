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
const companyLabel = document.getElementById("companyLabel");
const companyInput = document.getElementById("companyName");
const submitBtn = document.getElementById("submitBtn");

roleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        roleButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedRole = btn.dataset.role;

        if (selectedRole === "supplier") {
            companyLabel.textContent = "Supplier / Company Name";
            companyInput.placeholder = "e.g. Nile Industrial Supply";
            submitBtn.textContent = "Create Supplier Account";
        } else {
            companyLabel.textContent = "Factory Name";
            companyInput.placeholder = "e.g. Delta Industrial Co.";
            submitBtn.textContent = "Create Factory Account";
        }
    });
});

document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const company = companyInput.value.trim();
    const email = document.getElementById("email").value.trim();

    localStorage.setItem("sparehub_role", selectedRole);
    localStorage.setItem("sparehub_companyName", company);
    localStorage.setItem("sparehub_userEmail", email);

    window.location.href = selectedRole === "./suppliers.html" ? "./suppliershup.html" : "./request.html";
});