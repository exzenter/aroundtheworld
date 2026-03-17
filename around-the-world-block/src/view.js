/**
 * Front-end script for the Around the World block.
 *
 * Uses IntersectionObserver to pause the CSS animation when the block
 * is outside the viewport — saves CPU/GPU while scrolled away.
 */

const THRESHOLD = 0.05; // 5 % sichtbar reicht zum Starten

document.querySelectorAll(".around-the-world-block").forEach((block) => {
  const heading = block.querySelector(".atw-heading");
  if (!heading) return;

  // Start paused — observer will unpause when visible.
  heading.style.animationPlayState = "paused";

  const observer = new IntersectionObserver(
    ([entry]) => {
      heading.style.animationPlayState = entry.isIntersecting
        ? "running"
        : "paused";
    },
    { threshold: THRESHOLD }
  );

  observer.observe(block);
});
