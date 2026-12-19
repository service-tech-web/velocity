/* Count-up numbers: any element with data-count counts up from zero when seen.
   Works with text like "2.7 L", "R3.5M" or "210". */
(() => {
  const { $$, reduceMotion, hasObserver } = window.Velocity;
  if (reduceMotion || !hasObserver) return;

  $$("[data-count]").forEach((el) => {
    const match = el.textContent.match(/^([^\d]*)([\d.]+)(.*)$/);
    if (!match) return;

    const [, prefix, numberText, suffix] = match;
    const target = parseFloat(numberText);
    const decimals = (numberText.split(".")[1] || "").length;
    const render = (value) => {
      el.textContent = prefix + value.toFixed(decimals) + suffix;
    };

    render(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / 1400, 1);
          render(target * (1 - Math.pow(1 - progress, 3)));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
  });
})();
