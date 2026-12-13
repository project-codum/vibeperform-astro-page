const setupPageReveals = () => {
  const revealItems = Array.from(document.querySelectorAll('[data-page-reveal]')).filter(
    (item) => item instanceof HTMLElement && item.dataset.pageRevealReady !== 'true',
  );

  if (!revealItems.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => {
      if (!(item instanceof HTMLElement)) return;
      item.dataset.pageRevealReady = 'true';
      item.dataset.pageRevealVisible = 'true';
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return;
        entry.target.dataset.pageRevealVisible = 'true';
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );

  revealItems.forEach((item) => {
    if (!(item instanceof HTMLElement)) return;
    item.dataset.pageRevealReady = 'true';
    observer.observe(item);
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupPageReveals, { once: true });
} else {
  setupPageReveals();
}

document.addEventListener('astro:page-load', setupPageReveals);

export {};
