// Exercice 1.1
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

// Exercice 2.1 : Les boutons d'humeur

// 1. Tableau des humeurs
const moods = [
  {
    emoji: "😄",
    label: "Joyeux",
    color: "#FEF08A",
    playlist: "Bangers & Summer Hits",
  },
  {
    emoji: "😢",
    label: "Mélancolique",
    color: "#BFDBFE",
    playlist: "Slow & Chill Vibes",
  },
  {
    emoji: "💪",
    label: "Motivé",
    color: "#BBF7D0",
    playlist: "Workout Power Mix",
  },
  {
    emoji: "😤",
    label: "Stressé",
    color: "#FED7AA",
    playlist: "Zen & Lofi Beats",
  },
  {
    emoji: "🥰",
    label: "Amoureux",
    color: "#FBCFE8",
    playlist: "Love Songs Forever",
  },
];

// 2. Récupérer le div qui contient les boutons
const moodButton = document.getElementById("mood-buttons");

// 3. Parcourir le tableau
moods.forEach(function (mood) {
  // Créer un bouton
  const btn = document.createElement("button");

  // Ajouter emoji + label
  btn.textContent = mood.emoji + " " + mood.label;

  // Appliquer la couleur
  btn.style.backgroundColor = mood.color;

  // Ajouter data-playlist
  btn.setAttribute("data-playlist", mood.playlist);

  // Ajouter le compteur (Exercice 1.3)
  btn.addEventListener("click", incrementMoodCount);

  // Insérer le bouton dans le div
  moodButton.appendChild(btn);
});

//Exercice 2.2 – Afficher la playlist

const playlists = {
  "Bangers & Summer Hits": [
    "Dua Lipa - Levitating",
    "Pharrell Williams - Happy",
    "Katy Perry - Roar",
  ],
  "Slow & Chill Vibes": [
    "Adele - Someone Like You",
    "Billie Eilish - lovely",
    "Coldplay - Fix You",
  ],
  "Workout Power Mix": [
    "Eminem - Lose Yourself",
    "Survivor - Eye of the Tiger",
    "Kanye West - Stronger",
  ],
  "Zen & Lofi Beats": [
    "Nujabes - Feather",
    "Jinsang - Affection",
    "Lofi Girl - Midnight Study",
  ],
  "Love Songs Forever": [
    "Ed Sheeran - Perfect",
    "John Legend - All of Me",
    "Bruno Mars - Just the Way You Are",
  ],
};

const playlistSection = document.getElementById("playlist-section");
const playlistTitle = document.getElementById("playlist-title");
const playlistList = document.getElementById("playlist");
const moodButtons = document.querySelectorAll("#mood-buttons button");

moodButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // 17. Récupérer le nom de la playlist depuis data-playlist
    const playlistName = btn.getAttribute("data-playlist");

    // 18. Mettre à jour le h2 #playlist-title
    playlistTitle.textContent = `🎵 Ta playlist : ${playlistName}`;

    // 19. Vider la liste ul#playlist avant d'ajouter les nouvelles chansons
    playlistList.innerHTML = "";

    // 20. Créer un <li> pour chaque chanson et l'ajouter à #playlist
    const songs = playlists[playlistName] || [];
    songs.forEach((song) => {
      const li = document.createElement("li");
      li.textContent = song;
      playlistList.appendChild(li);
    });

    // 21. Retirer la classe hidden de #playlist-section
    playlistSection.classList.remove("hidden");
  });
});

//Exercice 2.3 — Supprimer une chanson

const feedbackMsg = document.getElementById("feedback-msg");

// Fonction utilitaire pour ajouter le bouton "X" à un <li> existant
function ajouterBoutonSuppression(li, songName) {
  // 22. Créer un bouton "X" à droite de la chanson
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");

  // 23 & 24. Supprimer le <li> au clic + afficher un message rigolo dans le DOM
  deleteBtn.addEventListener("click", function () {
    feedbackMsg.textContent = `Oups, "${songName}" a été supprimée de la playlist ! 🗑️`;
    feedbackMsg.style.color = "#DC2626";

    // Supprime l'élément <li> parent du bouton cliqué
    li.remove();
  });

  li.appendChild(deleteBtn);
}

// Exemple d'application sur tous les <li> déjà présents dans #playlist
const existingItems = document.querySelectorAll("#playlist li");
existingItems.forEach((li) => {
  const songName = li.textContent.trim();
  ajouterBoutonSuppression(li, songName);
});
