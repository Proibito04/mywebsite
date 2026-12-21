/*
 * Brings sections in as the reader reaches them. The effects live in global.css
 * under "Motion"; which element gets which effect is decided here.
 *
 * Nothing is hidden until this runs, and only what is still below the screen, so
 * the page reads normally without JavaScript or with reduced motion.
 */
const effects = {
  // Fades up into place.
  rise: `.work-title, .work-text, .projects > h2, .under-load-copy, .library > div,
    .about-copy > h2, .about-text, .about-links, .flow > h3, .footer-contact`,
  // Drawn from left to right, starting with its ruled line.
  rule: `.skills li, .project, .library li, .path li, .cv-section, .content-card`,
  // Opens through an arch.
  door: `.about-portrait`,
  // Traces its own strokes. See ArchDrawing.astro.
  draw: `.arch-drawing`,
} as const;

function setupReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const seen = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      seen.forEach(({ target }, order) => {
        observer.unobserve(target);
        (target as HTMLElement).style.setProperty("--order", String(Math.min(order, 5)));
        target.classList.add("is-seen");
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  for (const [effect, selector] of Object.entries(effects)) {
    for (const element of document.querySelectorAll<HTMLElement>(selector)) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("reveal", `reveal-${effect}`);
      observer.observe(element);
      if (effect === "draw") continue;
      element.addEventListener("animationend", (event) => {
        if (event.target === element) element.classList.remove("reveal", `reveal-${effect}`, "is-seen");
      });
    }
  }
}

setupReveal();
