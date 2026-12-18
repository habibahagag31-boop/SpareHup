document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});

const savedPartName = localStorage.getItem("sparehub_partName");
const savedPartNumber = localStorage.getItem("sparehub_partNumber");
const savedQuantity = localStorage.getItem("sparehub_quantity");
const savedLocation = localStorage.getItem("sparehub_location");

if (savedPartName) {
    document.getElementById("summaryTitle").textContent = savedPartName;
}

const metaItems = [savedPartNumber, savedQuantity, savedLocation].filter(Boolean);
if (metaItems.length > 0) {
    document.getElementById("summaryMeta").textContent = metaItems.join(" · ");
}