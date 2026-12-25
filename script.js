// AB MEDICS 2.0
// Main Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("AB MEDICS website loaded successfully.");

    // Smooth navigation
    const navigationLinks = document.querySelectorAll('a[href^="#"]');

    navigationLinks.forEach(function(link) {
        link.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Welcome message
    console.log("Welcome to AB MEDICS Healthcare Company.");

});