document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});

const savedPart = localStorage.getItem("sparehub_partName");
const savedCode = localStorage.getItem("sparehub_partNumber");
const savedQty = localStorage.getItem("sparehub_quantity");
const savedLoc = localStorage.getItem("sparehub_location");

if (savedPart) {
    const grid = document.getElementById("requestsGrid");
    const card = document.createElement("article");
    card.className = "request-card";
    card.innerHTML = `
    <span class="badge-open">Open · New</span>
    <h2>${savedPart}</h2>
    <p class="meta">${[savedCode, savedQty, savedLoc].filter(Boolean).join(" · ")}</p>
    <p class="specs">Submitted from factory reverse request form.</p>
    <a href="./submitquote.html" class="btn btn-primary">Review &amp; Quote &rarr;</a>
    `;
    grid.prepend(card);
}