const dialog = document.querySelector("dialog");
const video = dialog.querySelector("video");
const error = dialog.querySelector("[role=alert]");
let trigger;

for (const button of document.querySelectorAll(".watch")) {
  button.hidden = false;
  button.addEventListener("click", () => {
    trigger = button;
    const { title, file, poster } = trigger.dataset;
    dialog.querySelector("h2").textContent = title;
    video.setAttribute("aria-label", title);
    video.poster = "/fiverr/" + poster + "-poster.webp";
    video.src = "/fiverr/" + file + ".mp4";
    error.querySelector("a").href = video.src;
    dialog.showModal();
    updatePreviews();
    video.play().catch(() => {
      // When playback is blocked the visitor can still use native controls.
    });
  });
}

video.addEventListener("error", () => {
  if (dialog.open && video.error) error.hidden = false;
});
dialog.querySelector("button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.removeAttribute("poster");
  video.load();
  error.hidden = true;
  trigger.focus({ preventScroll: true });
});

const links = [...document.querySelectorAll("nav a")];
const observer = new IntersectionObserver(([entry]) => {
  const current = entry.isIntersecting ? 1 : 0;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "0px 0px -50% 0px" });
observer.observe(document.querySelector("#modifications"));

// Keep decorative previews independent of the click-to-load full videos.
const motion = document.querySelector(".motion");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let paused = false;
const loops = [...document.querySelectorAll(".ambient")];
const visible = new Set();
function updatePreviews() {
  const disabled = reduce.matches || navigator.connection?.saveData ||
    !loops[0].canPlayType('video/webm; codecs="vp9"');
  motion.hidden = disabled;
  for (const clip of loops) {
    if (disabled || paused || document.hidden || dialog.open || !visible.has(clip)) {
      clip.pause();
      continue;
    }
    if (!clip.hasAttribute("src")) clip.src = "/fiverr/" + clip.dataset.loop + ".webm";
    clip.muted = true;
    clip.play().catch(() => {
      // A static cover remains available when the device blocks autoplay.
    });
  }
}
const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
  }
  updatePreviews();
});
loops.forEach(clip => visibility.observe(clip));
motion.addEventListener("click", () => {
  paused = !paused;
  motion.setAttribute("aria-label", paused ? "Play background videos" : "Pause background videos");
  motion.classList.toggle("paused", paused);
  updatePreviews();
});
reduce.addEventListener("change", updatePreviews);
document.addEventListener("visibilitychange", updatePreviews);
dialog.addEventListener("close", updatePreviews);
