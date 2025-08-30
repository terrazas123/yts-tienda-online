// Navbar menú responsive
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.querySelector(".navbar ul").classList.toggle("open");
});

// Animación de aparición de cards
const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });
cards.forEach(c => observer.observe(c));
// ======================
// DARK MODE
// ======================
const darkModeBtn = document.getElementById("dark-mode-toggle");
const body = document.body;

// Cargar preferencia previa
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  darkModeBtn.textContent = "☀️";
}

// Toggle
darkModeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    darkModeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});
// Animación para títulos
const titles = document.querySelectorAll(".title-anim");

const titleObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.3 });

titles.forEach(t => titleObserver.observe(t));
