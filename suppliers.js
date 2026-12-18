const suppliersData = [
    {
        name: "Delta Industrial Suppliers",
        zone: "10th of Ramadan Industrial Zone",
        rating: "4.9",
        partsCount: "142 parts",
        desc: "Heating elements, cutting blades, sensors & surplus OEM parts",
        response: "Avg. Quote Response: < 25 mins"
    },
    {
        name: "Nile Drive Systems",
        zone: "Sadat City Industrial Zone",
        rating: "4.8",
        partsCount: "96 parts",
        desc: "Bearings, belts and power transmission components",
        response: "Stock and replacement enquiries"
    },
    {
        name: "Canal Process Equipment",
        zone: "Suez Industrial Zone",
        rating: "4.7",
        partsCount: "78 parts",
        desc: "Industrial pumps, seals and fluid handling components",
        response: "Process equipment enquiries"
    }
];

const suppliersList = document.getElementById("suppliersList");

suppliersList.innerHTML = suppliersData
    .map(
        (s) => `
    <article class="supplier-card">
      <div class="supplier-left">
        <div class="supplier-icon-box">
          <i class="fa-solid fa-industry"></i>
        </div>
        <div class="supplier-info">
            <span class="verified-badge">&#10003; Verified Supplier</span>
            <h2>${s.name}</h2>
            <p class="supplier-meta">${s.zone} &middot; ${s.rating} &middot; ${s.partsCount}</p>
            <p class="supplier-desc">${s.desc}</p>
          <p class="supplier-response">${s.response}</p>
        </div>
      </div>

      <div class="supplier-actions">
        <a href="browse.html" class="btn btn-light-pill">View Catalog</a>
        <a href="post-request.html" class="btn btn-primary">Send Direct Request</a>
      </div>
    </article>
  `
    )
    .join("");

// Mobile menu toggle
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});