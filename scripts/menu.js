/* Mobile menu: the "Menu" button opens and closes the nav links. */
(() => {
  const { $, $$ } = window.Velocity;

  function closeMenus() {
    $$(".links.open").forEach((links) => {
      links.classList.remove("open");
      const button = $(".menu-btn", links.parentNode);
      if (button) {
        button.setAttribute("aria-expanded", "false");
        button.textContent = "Menu";
      }
    });
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest(".links a")) closeMenus();

    const button = event.target.closest(".menu-btn");
    if (!button) return;
    const links = $(".links", button.parentNode);
    const isOpen = links.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.textContent = isOpen ? "Close" : "Menu";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenus();
  });
})();
