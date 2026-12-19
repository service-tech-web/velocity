/* Gallery: the colour buttons show or hide photos. */
(() => {
  const { $$, reduceMotion } = window.Velocity;
  const chips = $$(".chip");
  const items = $$(".g-item");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      const filter = chip.dataset.f;
      let shown = 0;

      items.forEach((item) => {
        const show = filter === "all" || item.dataset.tag === filter;
        item.hidden = !show;
        if (!show) return;

        item.classList.add("in");
        if (!reduceMotion && item.animate) {
          item.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 550,
              delay: shown * 70,
              easing: "cubic-bezier(.2,.7,.2,1)",
              fill: "backwards",
            },
          );
        }
        shown += 1;
      });
    });
  });
})();
