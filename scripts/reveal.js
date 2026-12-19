/* Scroll reveal: elements fade and slide in the first time they come into view.
   Each group is [selector, css class, delay function]. The classes live in animation.css. */
(() => {
  const { $$, reduceMotion, hasObserver } = window.Velocity;

  const position = (el) => Array.from(el.parentNode.children).indexOf(el);
  const siblingDelay = (el) => Math.min(position(el), 5) * 0.1;
  const columnDelay = (el) => (position(el) % 3) * 0.1;
  const noDelay = () => 0;

  const GROUPS = [
    // home page
    [".about-top > *", "rv", siblingDelay],
    [".split > div", "rv", siblingDelay],
    [".dna h2", "rv", noDelay],
    [".cols > .col", "rv", siblingDelay],
    [".stats .stat", "rv", siblingDelay],
    [".legacy h2", "rv", noDelay],
    [".leg > div:first-child", "rv", noDelay],
    [".tl li", "rv", siblingDelay],
    [".talk-grid > div", "rv", siblingDelay],
    [".split img, .leg img, .bleed", "rw", noDelay],
    // inner pages
    [".pgh", "rv", noDelay],
    [".chap", "rv", noDelay],
    [".chap .specs li", "rv", siblingDelay],
    [".tbl-wrap", "rv", noDelay],
    [".tbl tbody tr", "rv", siblingDelay],
    [".lead2", "rv", noDelay],
    [".card", "rv", siblingDelay],
    [".duo .specs li", "rv", siblingDelay],
    [".g-item", "rv", columnDelay],
    // shared
    [".cta-band__inner > *", "rv", siblingDelay],
    ["footer .f1", "rv", noDelay],
    ["footer .f2", "rv", noDelay],
  ];

  const targets = [];
  GROUPS.forEach(([selector, cls, delay]) => {
    $$(selector).forEach((el) => {
      el.classList.add(cls);
      el.style.setProperty("--d", `${delay(el)}s`);
      targets.push(el);
    });
  });

  if (!hasObserver || reduceMotion) {
    targets.forEach((el) => el.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
  );
  targets.forEach((el) => observer.observe(el));
})();
