/*exercice 1.1*/
const subtitle = document.getElementById("subtitle");
subtitle.textContent = "Sélectionne ton humeur pour découvrir ta playlist ! 🎧";
subtitle.style.color = "#7C3AED";
const header = document.querySelector("header");
header.classList.add("animated");

// Exercice 1.2 : Bascule de thème

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️ Mode jour";
  } else {
    themeBtn.textContent = "🌙 Mode nuit";
  }
});
