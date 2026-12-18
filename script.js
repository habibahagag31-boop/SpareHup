// const menuToggle = document.getElementById("menuToggle");
// const navLinks = document.getElementById("navLinks");

// menuToggle.addEventListener("click", () => {
//     navLinks.classList.toggle("open");
// });

// navLinks.querySelectorAll("a").forEach((link) => {
//     link.addEventListener("click", () => {
//         navLinks.classList.remove("open");
//     });
// });

// const heroSearchForm = document.getElementById("heroSearchForm");
// const heroSearchInput = document.getElementById("heroSearchInput");

// heroSearchForm.addEventListener("submit", (e) => {
//     e.preventDefault();
//     const query = heroSearchInput.value.trim();
//     if (!query) {
//         alert("Please enter a spare part name to search.");
//         heroSearchInput.focus();
//         return;
//     }
//     alert(`Searching SpareHub for: "${query}"`);
// });

// const slides = [
//     "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
//     "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=80",
//     "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=900&q=80"
// ];

// let currentSlide = 0;
// const sliderImage = document.getElementById("sliderImage");

// document.getElementById("prevSlide").addEventListener("click", () => {
//     currentSlide = (currentSlide - 1 + slides.length) % slides.length;
//     sliderImage.src = slides[currentSlide];
// });

// document.getElementById("nextSlide").addEventListener("click", () => {
//     currentSlide = (currentSlide + 1) % slides.length;
//     sliderImage.src = slides[currentSlide];
// });


// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Close mobile menu when clicking any link
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Hero search action
const heroSearchForm = document.getElementById("heroSearchForm");
const heroSearchInput = document.getElementById("heroSearchInput");

heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = heroSearchInput.value.trim();

    if (!query) {
        alert("Please enter a spare part name, model, or part number.");
        heroSearchInput.focus();
        return;
    }

    alert(`Searching SpareHub catalog for: "${query}"`);
});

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