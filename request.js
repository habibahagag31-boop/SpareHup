// Mobile menu toggle
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});

const photoInput = document.getElementById("partPhoto");
const photoPreviewBox = document.getElementById("photoPreviewBox");
const photoPreviewImg = document.getElementById("photoPreviewImg");
const photoFileName = document.getElementById("photoFileName");
const photoPreviewCaption = document.getElementById("photoPreviewCaption");
let uploadedPhotoName = "";

photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if (!file) {
        uploadedPhotoName = "";
        photoPreviewBox.classList.add("hidden");
        return;
    }

    uploadedPhotoName = file.name;
    photoFileName.textContent = file.name;
    if (photoPreviewCaption) {
        photoPreviewCaption.textContent = file.name;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        photoPreviewImg.src = event.target.result;
        photoPreviewBox.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
});

// Submit reverse request form
document.getElementById("reverseRequestForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const partName = document.getElementById("partName").value.trim();
    const partNumber = document.getElementById("partNumber").value.trim();
    const quantity = document.getElementById("quantity").value.trim();
    const location = document.getElementById("location").value.trim();

    if (!partName || !quantity) {
        alert("Please fill in the required fields.");
        return;
    }

    localStorage.setItem("sparehub_partName", partName);
    localStorage.setItem("sparehub_partNumber", partNumber);
    localStorage.setItem("sparehub_quantity", quantity);
    localStorage.setItem("sparehub_location", location);
    localStorage.setItem("sparehub_photoName", uploadedPhotoName);

    window.location.href = "./request-puplished.html";
});