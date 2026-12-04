// ===============================
// LOADING SCREEN
// ===============================

const loader = document.getElementById("loader");
const loadingBar = document.getElementById("loadingBar");
const percentage = document.getElementById("percentage");
const loadingText = document.getElementById("loadingText");

let progress = 0;

const loadingTimer = setInterval(() => {
  progress += Math.floor(Math.random() * 9) + 3;

  if (progress >= 100) progress = 100;

  loadingBar.style.width = progress + "%";
  percentage.textContent = progress + "%";

  if (progress > 60) {
    loadingText.textContent = "IGNITING THE PASSION";
  }

  if (progress === 100) {
    clearInterval(loadingTimer);
    loadingText.textContent = "WELCOME TO LAMBORGHINI";

    setTimeout(() => {
      loader.classList.add("hide");
    }, 700);
  }
}, 100);
// MENU NAVIGATION FIX
const lambMenuButton = document.getElementById("menuButton");
const lambNavigation = document.getElementById("navigation");

if (lambMenuButton && lambNavigation) {

    lambMenuButton.addEventListener("click", function () {
        lambNavigation.classList.toggle("active");

        lambMenuButton.textContent =
            lambNavigation.classList.contains("active") ? "✕" : "☰";
    });

    lambNavigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            lambNavigation.classList.remove("active");
            lambMenuButton.textContent = "☰";
        });
    });
}
// GALLERY SCROLL ANIMATION
const galleryCards = document.querySelectorAll(".gallery-card");

const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

galleryCards.forEach((card) => {
    galleryObserver.observe(card);
});
