const roles = [
    "Software Engineer",
    "Java Developer",
    "MCA Student",
    "Problem Solver"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex++);
    } else {
        typingText.textContent = currentRole.substring(0, charIndex--);
    }

    let speed = 100;

    if (!isDeleting && charIndex === currentRole.length + 1) {
        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
    roleIndex = (roleIndex + 1) % roles.length;
    isDeleting = false;
}

    setTimeout(typeEffect, isDeleting ? 50 : speed);
}

typeEffect();



const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});



// Mobile Navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


// Scroll To Top
const scrollTop = document.getElementById("scroll-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        scrollTop.classList.add("show");
    } else {
        scrollTop.classList.remove("show");
    }

});

scrollTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



// =========================
// EmailJS Contact Form
// =========================

emailjs.init({
    publicKey: "BDB6graakPGo6Q4C8"
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formStatus.textContent = "Sending...";

    emailjs.sendForm(
        "service_pim2wrm",
        "template_0miazct",
        this
    )
    .then(function() {

        formStatus.textContent = "Message sent successfully!";

        contactForm.reset();

    })
    .catch(function(error) {

        formStatus.textContent = "Failed to send message. Please try again.";

        console.error("EmailJS Error:", error);

    });

});