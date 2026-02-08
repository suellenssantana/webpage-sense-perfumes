import { qs } from "./data.js";

function scrollByCards(track, dir = 1) {
  const first = track.querySelector(".carousel__item");
  const step = first ? (first.getBoundingClientRect().width + 14) : 340;
  track.scrollBy({ left: step * dir, behavior: "smooth" });
}

export function initCarousel() {
  const track = qs("#socialTrack");
  if (!track) return;

  const prev = qs("#socialPrev");
  const next = qs("#socialNext");

  prev?.addEventListener("click", () => scrollByCards(track, -1));
  next?.addEventListener("click", () => scrollByCards(track, 1));
}
