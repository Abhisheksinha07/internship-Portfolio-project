const menu = document.getElementById("menu");

const navLinks = document.getElementById("navLinks");

// Mobile Menu

menu.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});



document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});



const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(
    ".section-title, .about-content, .skill-card, .project-card, .education-card"
).forEach(element => {

    observer.observe(element);

});