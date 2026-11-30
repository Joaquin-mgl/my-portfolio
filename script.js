
// Get the current year
let currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;


// Open popup window
function openModal(modalId) {
    document.getElementById(modalId).style.display = "flex";
}


// Close popup window
function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}


// Close popup when clicking outside the box
window.onclick = function(event) {

    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }

};


// Close popup using the Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        let modals = document.querySelectorAll(".modal");

        modals.forEach(function(modal) {
            modal.style.display = "none";
        });

    }

});
