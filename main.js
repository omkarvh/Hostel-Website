// Function to toggle the navbar background on scroll
window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".menu");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled"); // Add dark background when scrolling
    } else {
        navbar.classList.remove("scrolled"); // Make it transparent at the top
    }
});

// Function to toggle mobile menu
function toggleMenu() {
    let navMain = document.querySelector(".nav-main");
    navMain.classList.toggle("active");
}

// Burger menu: click or keyboard (replaces the inline onclick, which the CSP blocks)
var burger = document.querySelector(".burger-menu");
if (burger) {
    burger.addEventListener("click", toggleMenu);
    burger.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleMenu(); }
    });
}
