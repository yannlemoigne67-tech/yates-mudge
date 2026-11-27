const section = document.querySelector(".scroll-video-section");
const video = document.getElementById("watch-video");

let targetTime = 0;
let currentTime = 0;

// Met à jour la position cible selon le scroll
window.addEventListener("scroll", () => {
  if (!video.duration) return;

  const rect = section.getBoundingClientRect();
  const scrollableDistance = section.offsetHeight - window.innerHeight;
  const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
  const progress = scrolled / scrollableDistance;

  targetTime = progress * video.duration;
});

// Boucle d'animation fluide (interpolation)
function smoothVideoScroll() {
  if (video.duration && Math.abs(targetTime - currentTime) > 0.01) {
    currentTime += (targetTime - currentTime) * 0.12;
    video.currentTime = currentTime;
  }
  requestAnimationFrame(smoothVideoScroll);
}

video.addEventListener("loadedmetadata", () => {
  smoothVideoScroll();
});
