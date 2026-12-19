/* Gallery: click a photo to see it full size. Arrow keys flip, Esc closes. */
(() => {
  const { $, $$ } = window.Velocity;
  const lightbox = $(".lb");
  if (!lightbox) return;

  const image = $("img", lightbox);
  const caption = $("p", lightbox);
  const items = $$(".g-item");
  let current = 0;
  let opener = null;

  const visibleItems = () => items.filter((item) => !item.hidden);

  function show(index) {
    const list = visibleItems();
    if (!list.length) return;
    current = (index + list.length) % list.length;
    const item = list[current];
    const photo = $("img", item);
    image.src = photo.src;
    image.alt = photo.alt;
    caption.textContent = `${$("span", item).textContent}  ·  ${current + 1} / ${list.length}`;
  }

  function open(item) {
    opener = item;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    show(visibleItems().indexOf(item));
    $(".lb-x", lightbox).focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }

  items.forEach((item) => item.addEventListener("click", () => open(item)));
  $(".lb-x", lightbox).addEventListener("click", close);
  $(".lb-p", lightbox).addEventListener("click", () => show(current - 1));
  $(".lb-n", lightbox).addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
