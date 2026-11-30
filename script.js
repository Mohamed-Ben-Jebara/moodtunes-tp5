// Exercice 1.1 : Premiers pas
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

// Exercice 2.1 : Les boutons d'humeur + Exercice 4.2 (Accessibilité)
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

const moodButton = document.getElementById("mood-buttons");

moods.forEach(function (mood) {
  const btn = document.createElement("button");
  btn.textContent = mood.emoji + " " + mood.label;
  btn.style.backgroundColor = mood.color;
  btn.setAttribute("data-playlist", mood.playlist);
  btn.setAttribute(
    "aria-label",
    `Humeur ${mood.label} : afficher la playlist ${mood.playlist}`
  );
  btn.addEventListener("click", incrementMoodCount);
  moodButton.appendChild(btn);
});

// Références partagées du DOM
const feedbackMsg = document.getElementById("feedback-msg");
const playlistSection = document.getElementById("playlist-section");
const playlistTitle = document.getElementById("playlist-title");
const playlistList = document.getElementById("playlist");
const searchInput = document.getElementById("search-input");

let feedbackTimeout;

function showMessage(message, color) {
  clearTimeout(feedbackTimeout);
  feedbackMsg.textContent = message;
  feedbackMsg.style.color = color;

  feedbackTimeout = setTimeout(function () {
    feedbackMsg.textContent = "";
  }, 3000);
}

// Exercice 2.3 : Supprimer une chanson
function ajouterBoutonSuppression(li, songName) {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.setAttribute("aria-label", `Supprimer ${songName}`);

  deleteBtn.addEventListener("click", function () {
    showMessage(
      `Oups, "${songName}" a été supprimée de la playlist ! 🗑️`,
      "#DC2626"
    );
    li.remove();
  });

  li.appendChild(deleteBtn);
}

function creerItemChanson(songName) {
  const li = document.createElement("li");
  const titleSpan = document.createElement("span");
  titleSpan.classList.add("song-title");
  titleSpan.textContent = songName;

  li.appendChild(titleSpan);
  ajouterBoutonSuppression(li, songName);
  return li;
}

// Exercice 2.2 : Afficher la playlist + Exercice 4.1 (CSS dynamique)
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

const moodButtons = document.querySelectorAll("#mood-buttons button");

moodButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // Un seul bouton actif à la fois avec la classe .selected
    moodButtons.forEach((otherBtn) => {
      otherBtn.classList.remove("selected");
    });
    btn.classList.add("selected");

    const playlistName = btn.getAttribute("data-playlist");
    playlistTitle.textContent = `🎵 Ta playlist : ${playlistName}`;
    playlistList.innerHTML = "";
    searchInput.value = "";

    const songs = playlists[playlistName] || [];
    songs.forEach((song) => {
      playlistList.appendChild(creerItemChanson(song));
    });

    // Afficher #playlist-section avec une transition douce
    playlistSection.classList.remove("hidden");
    playlistSection.style.opacity = "0";
    playlistSection.style.transform = "translateY(10px)";
    requestAnimationFrame(() => {
      playlistSection.style.opacity = "1";
      playlistSection.style.transform = "translateY(0)";
    });
  });
});

// Exercice 3.1 : Ajouter une chanson
const songInput = document.getElementById("song-input");
const addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", function () {
  const song = songInput.value.trim();

  if (song !== "") {
    playlistList.appendChild(creerItemChanson(song));
    playlistSection.classList.remove("hidden");
    songInput.value = "";
    showMessage("Chanson ajoutée avec succès ! 🎵", "green");
  } else {
    showMessage("Veuillez saisir une chanson !", "red");
  }
});

// Exercice 3.2 : Filtre de recherche
searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.trim().toLowerCase();
  const items = playlistList.querySelectorAll("li");
  let found = 0;

  items.forEach(function (item) {
    const titleEl = item.querySelector(".song-title");
    const songName = (
      titleEl ? titleEl.textContent : item.textContent
    ).toLowerCase();

    if (songName.includes(searchValue)) {
      item.style.display = "";
      found++;
    } else {
      item.style.display = "none";
    }
  });

  if (found === 0 && searchValue !== "") {
    feedbackMsg.textContent = "Aucune chanson trouvée 😢";
    feedbackMsg.style.color = "";
  } else if (feedbackMsg.textContent === "Aucune chanson trouvée 😢") {
    feedbackMsg.textContent = "";
  }
});

// Exercice 3.3 : Bonus Surprise
const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * moods.length);
  moodButtons[randomIndex].click();
});