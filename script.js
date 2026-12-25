// ===== Personalise here =====
const NAME = "Pranesh";
const LETTER = [
  "Dear Pranesh,",
  "Some people make ordinary days feel special just by being in them. You are one of those people, and I hope you know how much that means.",
  "I am grateful for every laugh, every long conversation, every little moment and even those random talks that somehow become the best memories. It's funny how some people slowly become such an important part of our lives without even realizing it. You are one of those people.",
  "I hope you never lose the kindness, happiness and beautiful energy that make you who you are. May you always find reasons to smile, courage to follow your dreams and strength to overcome every difficult day. You deserve all the happiness, success and beautiful experiences that life has to offer.",
  "I hope this new chapter brings you closer to everything you have ever wished for. May you meet wonderful people, discover new opportunities and create memories that you will look back on with a smile.",
  "And no matter how much life changes, I hope you always remember that you are appreciated more than words can express. Thank you for being yourself and for making so many moments memorable.",
  "I hope this year is as gentle and bright with you as you are with others. Keep smiling, keep growing and never stop being the person you are.",
  "Happy Birthday, Pranesh! ❤️"
];
const CAPTIONS = ["Where it all began", "Blessings and smiles", "Golden hour", "By the waves", "That look back", "Style check", "City nights"];

const $ = (id) => document.getElementById(id);
const COLOURS = ["#f28fc0", "#b48cf0", "#ffd36e", "#ff9fb2", "#9fc5ff"];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Fill in the name and letter
document.querySelectorAll(".name").forEach((el) => (el.textContent = NAME));
LETTER.forEach((line) => {
  const p = document.createElement("p");
  p.textContent = line;
  $("letterText").appendChild(p);
});

// Gallery: images/photo1.jpg to images/photo7.jpg
CAPTIONS.forEach((caption, i) => {
  const figure = document.createElement("figure");
  figure.innerHTML = `<div class="frame"><img src="images/photo${i + 1}.jpg" alt="${caption}"></div><figcaption>${caption}</figcaption>`;
  figure.querySelector("img").onerror = (e) => (e.target.parentElement.textContent = `Add photo${i + 1}.jpg`);
  $("photos").appendChild(figure);
});

// Fairy lights and floating decorations
for (let i = 0; i < 18; i++) $("lights").appendChild(document.createElement("i"));
for (let i = 0; i < 24; i++) {
  const item = document.createElement("span");
  item.className = "floater";
  if (i % 4 === 0) {
    item.classList.add("balloon");
    item.style.background = pick(COLOURS);
  } else {
    item.textContent = i % 2 ? "♥" : "★";
    item.style.color = pick(COLOURS);
    item.style.fontSize = 14 + Math.random() * 22 + "px";
  }
  item.style.left = Math.random() * 95 + "%";
  item.style.animationDuration = 9 + Math.random() * 10 + "s";
  item.style.animationDelay = -Math.random() * 15 + "s";
  $("sky").appendChild(item);
}

function confetti() {
  for (let i = 0; i < 90; i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.left = Math.random() * 100 + "vw";
    bit.style.background = pick(COLOURS);
    bit.style.animationDelay = Math.random() + "s";
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 4200);
  }
}

// ===== Navigation =====
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
  if (id === "finale") confetti();
}
document.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => show(b.dataset.go)));

// ===== Music =====
const music = $("music");
let playing = false;
let chimeTimer = null;
let audioContext = null;

// A soft chime plays if music/song.mp3 is missing
function startChime() {
  if (chimeTimer) return;
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  audioContext.resume();
  const notes = [523, 659, 784, 659, 880, 784, 659, 587];
  let n = 0;
  chimeTimer = setInterval(() => {
    const osc = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const now = audioContext.currentTime;
    osc.frequency.value = notes[n++ % notes.length];
    volume.gain.setValueAtTime(0.08, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc.connect(volume).connect(audioContext.destination);
    osc.start(now);
    osc.stop(now + 1);
  }, 500);
}

function setMusic(on) {
  playing = on;
  $("musicBtn").textContent = on ? "❚❚ Pause music" : "♫ Play music";
  clearInterval(chimeTimer);
  chimeTimer = null;
  if (!on) return music.pause();
  music.play().catch(() => { if (playing) startChime(); });
}
$("musicBtn").onclick = () => setMusic(!playing);

// ===== Buttons =====
$("openBtn").onclick = () => {
  $("openBtn").disabled = true;
  $("gift").classList.add("open");
  setMusic(true);
  setTimeout(() => { show("party"); confetti(); }, 900);
};
$("celebrateBtn").onclick = confetti;
$("envelope").onclick = () => {
  $("envelope").classList.add("hidden");
  $("letterText").classList.remove("hidden");
};
$("wishBtn").onclick = () => {
  $("wishMsg").classList.remove("hidden");
  confetti();
};
$("replayBtn").onclick = () => {
  $("openBtn").disabled = false;
  $("gift").classList.remove("open");
  $("envelope").classList.remove("hidden");
  $("letterText").classList.add("hidden");
  $("wishMsg").classList.add("hidden");
  show("welcome");
};
