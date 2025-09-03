document.querySelectorAll(".faq-group-header").forEach((header) => {
  header.addEventListener("click", () => {
    const body = header.nextElementSibling;
    const icon = header.querySelector("i");

    body.classList.toggle("open");

    if (body.classList.contains("open")) {
      icon.classList.remove("fa-plus");
      icon.classList.add("fa-minus");
    } else {
      icon.classList.remove("fa-minus");
      icon.classList.add("fa-plus");
    }
  });
});

// Mobile Menu
// Mobile menu toggle
const hamburgerBtn = document.getElementById("hamburger-button");
const mobileMenu = document.querySelector(".mobile-menu");

// Toggle menu when hamburger is clicked
hamburgerBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

// Optional: close menu when clicking a link
document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

