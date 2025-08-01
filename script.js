const reasons = [
  "You always know how to make me smile 😊",
  "You listen to me, even when I ramble 🎧",
  "Your hugs feel like home 🏡",
  "You believe in me when I don’t 🌟",
  "You’re the best part of my day 🌞",
  "You’re kind, caring and incredibly sweet 🍭",
  "You make my world better just by being in it 🌈",
  "You are my favorite person 💕",
  "You’re my sunshine on cloudy days ☀️",
];

let index = 0;

function showReason() {
  const reasonBox = document.getElementById("reasonBox");
  const button = document.querySelector(".show-btn");

  if (index < reasons.length) {
    reasonBox.textContent = reasons[index];
    index++;
  } else {
    reasonBox.textContent = "That's all... but I have millions more in my heart ❤️";
    
    // Disable the button
    button.disabled = true;
    button.textContent = "All reasons shown 💗";
    button.style.cursor = "not-allowed";
    button.style.opacity = "0.7";
  }

  reasonBox.classList.remove("animate");
  void reasonBox.offsetWidth;
  reasonBox.classList.add("animate");

  floatHeart();
}


function floatHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";

  const emojis = ["💖", "💘", "💗", "💓", "💞"];
  heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 30 + 50 + "px";

  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}
