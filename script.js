const audio = document.getElementById("audio");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicBtn.textContent = "Pause Angel.mp3";
      musicBtn.classList.add("playing");
    } catch (error) {
      console.error("Audio could not start:", error);
    }
  } else {
    audio.pause();
    musicBtn.textContent = "Play Angel.mp3";
    musicBtn.classList.remove("playing");
  }
});
