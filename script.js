// main.js

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // Hamburger Menu Toggle
    // =========================
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }

    // =========================
    // Contact Form Validation
    // =========================
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return;
            }

            alert("Message sent successfully!");
            form.reset();
        });
    }

    // =========================
    // Project Modal (Image Overlay)
    // =========================
    const modal = document.getElementById("projectModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close");

    if (modal && modalImg && closeBtn) {

        // Make openModal global so buttons can call it
        window.openModal = function(imageSrc) {
            modal.style.display = "block";
            modalImg.src = imageSrc;
        };

        // Close button
        closeBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });

        // Close when clicking outside image
        window.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }

});