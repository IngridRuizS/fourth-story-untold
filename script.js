let step = 0;
const cover = document.getElementById("cover"),
  intro = document.getElementById("intro"),
  nextButton = document.getElementById("nextButton");
const messages = [
  "You pass hundreds of strangers every day.",
  "Sometimes, a single moment is all you need to form an opinion.",
  "But how much of their story did you actually see?",
  "Today, you will meet three of them.",
  "CHAPTER I — The Empty Seat",
];
function show() {
  document.getElementById("introText").textContent = messages[step];
  nextButton.textContent =
    step === messages.length - 1 ? "BEGIN CHAPTER I →" : "CONTINUE →";
}
document.getElementById("startButton").onclick = () => {
  comicAudio.start();
  cover.hidden = true;
  intro.hidden = false;
  step = 0;
  show();
  nextButton.focus();
};
nextButton.onclick = () => {
  if (step === messages.length - 1) {
    location.href = "chapter1.html" + window.chapterSound();
    return;
  }
  comicAudio.play("page");
  step++;
  show();
};

// The first click opens the cover and starts the soundtrack in the same gesture.
const premiere = document.getElementById("premiere");
function openCover() {
  document.body.classList.remove("unopened");
  premiere.hidden = true;
}
if ((window.startSound || location.hash).includes("sound=")) openCover();
premiere.onclick = () => {
  openCover();
  comicAudio.begin();
  document.getElementById("startButton").focus({ preventScroll: true });
};
document.addEventListener("keydown", (e) => {
  if (!premiere.hidden && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    if (!e.repeat) premiere.click();
  }
});
