// Progressive enhancement for .carousel figures.
// Without JS the track is still a swipeable, scroll-snapping strip.
document.querySelectorAll(".carousel").forEach((carousel) => {
  const track = carousel.querySelector(".carousel__track");
  const slides = Array.from(track.children);
  if (slides.length < 2) return;

  // Wrap the track so the arrow buttons can sit on top of it.
  const viewport = document.createElement("div");
  viewport.className = "carousel__viewport";
  track.before(viewport);
  viewport.append(track);

  const makeButton = (cls, label, text) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `carousel__btn ${cls}`;
    b.setAttribute("aria-label", label);
    b.textContent = text;
    return b;
  };
  const prev = makeButton("carousel__btn--prev", "Previous photo", "‹");
  const next = makeButton("carousel__btn--next", "Next photo", "›");
  viewport.append(prev, next);

  const dots = document.createElement("div");
  dots.className = "carousel__dots";
  const dotButtons = slides.map((_, i) => {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "carousel__dot";
    d.setAttribute("aria-label", `Show photo ${i + 1} of ${slides.length}`);
    d.addEventListener("click", () => goTo(i));
    dots.append(d);
    return d;
  });
  viewport.after(dots);

  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const goTo = (i) => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth });
  };
  const update = () => {
    const i = current();
    dotButtons.forEach((d, j) => d.setAttribute("aria-current", String(i === j)));
  };

  prev.addEventListener("click", () => goTo(current() - 1));
  next.addEventListener("click", () => goTo(current() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current() + 1); }
  });
  update();
});
