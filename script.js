// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const audioBox = document.querySelector(".love-audio");
const videoBtn = document.getElementById("video-btn");

// Click Envelope
envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  letter.style.display = "flex";

  setTimeout(() => {
    document.querySelector(".letter-window").classList.add("open");
  }, 50);
});

// Récupérer compteur depuis localStorage
let noClickCount = parseInt(localStorage.getItem("noClickCount")) || 0;

// Logic for NO btn clicks
noBtn.addEventListener("click", () => {
  noClickCount++;
  localStorage.setItem("noClickCount", noClickCount);

  if (noClickCount === 1) {
    window.location.href = "page1.html"; // première page
  } else if (noClickCount === 2) {
    window.location.href = "page2.html"; // deuxième page
  } else if (noClickCount >= 3) {
    // Activer l'effet insaisissable et montrer l'audio
    audioBox.style.display = "block";
  }
});

// Logic to move the NO btn (only after 3rd click)
noBtn.addEventListener("mouseover", () => {
  if (noClickCount >= 3) {
    const min = 200;
    const max = 200;
    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }
});

// YES is clicked
yesBtn.addEventListener("click", () => {
  title.textContent = "Hehe your mine now!";
  catImg.src = "cat_dance.gif";
  document.querySelector(".letter-window").classList.add("final");
  buttons.style.display = "none";
  finalText.style.display = "block";

  // Montrer le bouton vidéo
  videoBtn.style.display = "inline-block";
});

// Bouton vidéo
videoBtn.addEventListener("click", () => {
  window.location.href = "video.html"; // ou un lien YouTube
});