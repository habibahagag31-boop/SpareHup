const partsData = [
    {
        category: "TEXTILES",
        name: "Ball Bearings",
        code: "#1A2D61",
        price: "2,150 EGP",
        action: "View part ↗",
        link: "part-details.html",
        image: "./ballbearing.webp"
    },
    {
        category: "PLASTICS",
        name: "Industrial Gears",
        code: "#188C91",
        price: "1,500 EGP",
        action: "Find supplier ↗",
        link: "suppliers.html",
        image: "./Industrial Gears.webp"
    },
    {
        category: "GLASS",
        name: "Electric Motor",
        code: "#18D91",
        price: "3,000 EGP",
        action: "Find supplier ↗",
        link: "suppliers.html",
        image: "./ElectricMotor.webp"
    },
    {
        category: "TEXTILES",
        name: "Machine Belts",
        code: "#1A2D46",
        price: "38 EGP",
        action: "Find supplier ↗",
        link: "suppliers.html",
        image: "./Machine Belts.jpg"
    },
    {
        category: "OILS",
        name: "Industrial Pumps",
        code: "#18D91",
        price: "2,800 EGP",
        action: "Find supplier ↗",
        link: "suppliers.html",
        image: "./Industrial Pumps.webp"
    },
    {
        category: "PAINTS",
        name: "Couplings",
        code: "#1A3F11",
        price: "162 EGP",
        action: "Find supplier ↗",
        link: "suppliers.html",
        image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80"
    }
];

const partsGrid = document.getElementById("partsGrid");
const listingsCount = document.getElementById("listingsCount");
const searchForm = document.getElementById("catalogSearchForm");
const searchInput = document.getElementById("catalogSearchInput");

function renderParts(list) {
    listingsCount.textContent = `${list.length} listings`;

    if (list.length === 0) {
        partsGrid.innerHTML = `<p style="color:#5d6f84; grid-column:1/-1;">No matching parts found. Try posting a reverse request!</p>`;
        return;
    }

    partsGrid.innerHTML = list
        .map(
            (item) => `
    <article class="part-card">
        <div class="part-img">
        <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="part-body">
        <span class="part-category">${item.category}</span>
        <h3>${item.name}</h3>
        <p class="part-code">${item.code}</p>
        <p class="part-price">${item.price}</p>
        <a href="${item.link}" class="btn btn-card">${item.action}</a>
        </div>
    </article>
    `
        )
        .join("");
}

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim().toLowerCase();
    const filtered = partsData.filter(
        (p) =>
            p.name.toLowerCase().includes(q) ||
            p.code.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
    );
    renderParts(filtered);
});

searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = partsData.filter(
        (p) =>
            p.name.toLowerCase().includes(q) ||
            p.code.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
    );
    renderParts(filtered);
});


document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});

renderParts(partsData);