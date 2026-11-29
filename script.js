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

// Exercice 1.3 : Compteur d'humeur

let moodCount = 0;

const moodCountSpan = document.getElementById("mood-count");

function incrementMoodCount() {
  moodCount++;

  moodCountSpan.textContent = moodCount;

  if (moodCount > 5) {
    console.log("Tu changes d'humeur beaucoup aujourd'hui ! 🎭");
  }
}
btn.addEventListener("click", incrementMoodCount);
