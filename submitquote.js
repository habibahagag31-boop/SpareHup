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

const partName = localStorage.getItem("sparehub_partName");
const partCode = localStorage.getItem("sparehub_partNumber");
const qty = localStorage.getItem("sparehub_quantity");
const loc = localStorage.getItem("sparehub_location");

if (partName) {
    const parts = [partName, partCode, qty, loc].filter(Boolean);
    document.getElementById("requestSummary").textContent = parts.join(" · ");
}

document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const price = document.getElementById("unitPrice").value;
    const days = document.getElementById("deliveryDays").value;
    const statusEl = document.getElementById("quoteStatus");

    statusEl.textContent = `Quote sent: ${price} EGP per unit, delivery in ${days} day(s).`;
    statusEl.hidden = false;
});