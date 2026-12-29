// The pages work without this. It adds arrows to the gallery and closes the menu after a tap.

const menu = document.getElementById("menu");
menu?.addEventListener("click", (event) => {
  if (event.target.closest("a") && menu.matches(":popover-open")) menu.hidePopover();
});

const gallery = document.querySelector(".gallery");
const arrows = document.querySelector(".arrows");
if (gallery && arrows) {
  const [back, on] = arrows.querySelectorAll("button");
  const update = () => {
    const end = gallery.scrollWidth - gallery.clientWidth;
    back.disabled = gallery.scrollLeft < 8;
    on.disabled = gallery.scrollLeft > end - 8;
    arrows.hidden = end < 8;
  };
  arrows.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    gallery.scrollBy({ left: button.dataset.step * gallery.clientWidth * 0.7, behavior: still ? "auto" : "smooth" });
  });
  gallery.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}
