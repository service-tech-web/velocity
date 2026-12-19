/* Shared helpers. Loaded first on every page; other scripts read window.Velocity. */
window.Velocity = (() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  return {
    $,
    $$,
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    hasObserver: "IntersectionObserver" in window,
  };
})();
