const modal = document.getElementById("gymModal");
const btn = document.getElementById("openModal");
const span = document.getElementsByClassName("close")[0];
const form = document.getElementById("joinForm");

// Open Modal
btn.onclick = function() {
    modal.style.display = "block";
}

// Close Modal when clicking (X)
span.onclick = function() {
    modal.style.display = "none";
}

// Close Modal when clicking outside the box
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Handle Form Submission
form.onsubmit = function(e) {
    e.preventDefault();
    alert("Welcome to the team! We will contact you shortly.");
    modal.style.display = "none";
}