const intro = document.getElementById("intro");
const openButton = document.getElementById("openLetter");
const letterStage = document.getElementById("letterStage");
const backButton = document.getElementById("backButton");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

let opened = false;

openButton.addEventListener("click", async () => {
  if (opened) return;
  opened = true;

  // Tarayıcıların müzik izni için ses, kullanıcının bu tıklamasıyla başlatılır.
  try {
    await music.play();
    musicToggle.hidden = false;
    musicLabel.textContent = "Müzik açık";
  } catch (error) {
    // music.mp3 eklenmemişse veya tarayıcı oynatamazsa mektup yine açılır.
    musicToggle.hidden = false;
    musicLabel.textContent = "Müziği başlat";
  }

  intro.classList.add("opening");
  window.setTimeout(() => {
    intro.classList.add("fade-out");
    window.setTimeout(() => {
      intro.hidden = true;
      letterStage.classList.add("visible");
      letterStage.setAttribute("aria-hidden", "false");
    }, 450);
  }, 950);
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Müzik açık";
    } catch (error) {
      musicLabel.textContent = "Müzik dosyasını kontrol et";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Müzik kapalı";
  }
});

backButton.addEventListener("click", () => {
  letterStage.classList.remove("visible");
  letterStage.setAttribute("aria-hidden", "true");
  intro.hidden = false;
  intro.classList.remove("opening", "fade-out");
  opened = false;
});
