const setup = (root: HTMLElement) => {
  if (root.dataset.ready) return;
  root.dataset.ready = 'true';
  const cards = [...root.querySelectorAll<HTMLElement>('[data-card]')];
  const links = cards.map((card) => card.querySelector<HTMLAnchorElement>('[data-select]')!);
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const dialog = root.querySelector<HTMLDialogElement>('[data-dialog]')!;
  const dialogTitle = root.querySelector<HTMLElement>('[data-dialog-title]')!;
  const frame = root.querySelector<HTMLIFrameElement>('[data-study-frame]')!;
  const narrow = matchMedia('(max-width: 650px)');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const german = document.documentElement.lang === 'de';
  const length = cards.length;

  function duplicateCards() {
    return cards.map((card) => {
      const clone = card.cloneNode(true) as HTMLElement;
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelector<HTMLAnchorElement>('[data-select]')!.tabIndex = -1;
      return clone;
    });
  }
  const before = duplicateCards();
  const after = duplicateCards();
  stage.prepend(...before);
  stage.append(...after);
  const slides = [...before, ...cards, ...after];

  const studyIndex = (index: number) => ((index % length) + length) % length;
  const centralIndex = (index: number) => length + studyIndex(index);
  let active = centralIndex(Number(root.dataset.start));
  let destination: number | undefined;
  let galleryVisible = false;
  let scrollFrame = 0;
  let scrollTimer: number | undefined;
  let previewTimer: number | undefined;

  function loadVisibleImages() {
    if (!galleryVisible) return;
    const radius = narrow.matches ? 1 : 2;
    for (const card of slides.slice(Math.max(0, active - radius), active + radius + 1)) {
      const template = card.querySelector('template');
      if (template) template.replaceWith(template.content.cloneNode(true));
    }
  }

  function show(index: number, announce: boolean) {
    active = index;
    const currentStudy = studyIndex(active);
    slides.forEach((card, n) => {
      card.dataset.offset = String(n - active);
      card.dataset.active = String(n === active);
    });
    links.forEach((link, n) => {
      const current = n === currentStudy;
      link.tabIndex = current ? 0 : -1;
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      if (current) dots[n].setAttribute('aria-current', 'true');
      else dots[n].removeAttribute('aria-current');
    });
    loadVisibleImages();
    if (announce)
      status.textContent = `${links[currentStudy].dataset.title}, ${currentStudy + 1} ${german ? 'von' : 'of'} ${length}`;
  }

  function cardPosition(index: number) {
    const card = slides[index];
    return card.offsetLeft + (card.offsetWidth - stage.clientWidth) / 2;
  }

  function select(index: number, animate = true, announce = true) {
    const next = index >= 0 && index < slides.length ? index : centralIndex(index);
    const animated = animate && motion.matches && !dialog.open && Math.abs(next - active) < 5;
    destination = next;
    show(next, announce);
    stage.scrollTo({ left: cardPosition(next), behavior: animated ? 'smooth' : 'instant' });
  }

  function updateFromScroll() {
    scrollFrame = 0;
    if (destination !== undefined) {
      if (Math.abs(stage.scrollLeft - cardPosition(destination)) < 2) destination = undefined;
      else return;
    }
    const step = cardPosition(1) - cardPosition(0);
    if (step <= 0) return;
    const next = Math.min(
      slides.length - 1,
      Math.max(0, Math.round((stage.scrollLeft - cardPosition(0)) / step)),
    );
    if (next !== active) show(next, false);
  }

  function settleScroll() {
    destination = undefined;
    updateFromScroll();
    const center = centralIndex(active);
    // Identical rows on either side allow a native gesture to cross the seam.
    // Return to the middle copy at rest without moving the visible content.
    if (center !== active) select(center, false, false);
  }

  const hasScrollEnd = 'onscrollend' in stage;
  stage.addEventListener(
    'scroll',
    () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateFromScroll);
      if (!hasScrollEnd) {
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(settleScroll, 150);
      }
    },
    { passive: true },
  );
  stage.addEventListener('scrollend', settleScroll);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      galleryVisible = entry.isIntersecting;
      loadVisibleImages();
    });
    observer.observe(stage);
  } else galleryVisible = true;
  narrow.addEventListener('change', loadVisibleImages);
  new ResizeObserver(() => select(active, false, false)).observe(stage);

  if (length > 4 && motion.matches && 'IntersectionObserver' in window) {
    active = centralIndex(Math.floor(Math.random() * length));
    let remaining = 3;
    const listeners = new AbortController();
    const stop = () => {
      window.clearTimeout(previewTimer);
      observer.disconnect();
      listeners.abort();
    };
    const advance = () => {
      if (listeners.signal.aborted || document.hidden || !root.isConnected) return stop();
      select(active + 1, true, false);
      if (--remaining) previewTimer = window.setTimeout(advance, 430);
      else stop();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5 && previewTimer === undefined && !document.hidden) {
          previewTimer = window.setTimeout(advance, 160);
        } else if (!entry.isIntersecting && previewTimer !== undefined) stop();
      },
      { threshold: [0, 0.5] },
    );
    const options = { signal: listeners.signal };
    for (const event of ['pointerdown', 'focusin', 'click', 'keydown', 'wheel']) {
      root.addEventListener(event, stop, { ...options, capture: true, passive: true });
    }
    motion.addEventListener('change', stop, options);
    window.addEventListener('pagehide', stop, options);
    observer.observe(stage);
  }
  select(active, false, false);

  for (const event of ['wheel', 'pointerdown']) {
    stage.addEventListener(
      event,
      () => {
        destination = undefined;
      },
      { passive: true },
    );
  }
  root.querySelector('[data-prev]')?.addEventListener('click', () => select(active - 1));
  root.querySelector('[data-next]')?.addEventListener('click', () => select(active + 1));
  dots.forEach((dot, n) =>
    dot.addEventListener('click', () => {
      const distance = n - studyIndex(active);
      const difference = distance - Math.round(distance / length) * length;
      select(active + difference);
    }),
  );

  function openStudy(index: number) {
    select(centralIndex(index), false, false);
    const link = links[studyIndex(active)];
    dialogTitle.textContent = link.dataset.title ?? '';
    frame.title = dialogTitle.textContent;
    frame.src = link.href;
    if (!dialog.open) dialog.showModal();
  }

  slides.forEach((slide, n) =>
    slide.querySelector<HTMLAnchorElement>('[data-select]')?.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal)
        return;
      event.preventDefault();
      openStudy(n);
    }),
  );
  dialog
    .querySelector('[data-dialog-prev]')
    ?.addEventListener('click', () => openStudy(active - 1));
  dialog
    .querySelector('[data-dialog-next]')
    ?.addEventListener('click', () => openStudy(active + 1));

  function fullscreenKeys(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const target = event.target;
      if (
        target &&
        'closest' in target &&
        (target as Element).closest('input, textarea, select, [contenteditable]')
      )
        return;
      event.preventDefault();
      openStudy(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  }

  dialog.addEventListener('keydown', fullscreenKeys);
  root.addEventListener('keydown', (event) => {
    if (
      dialog.open ||
      event.defaultPrevented ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    )
      return;
    if (
      !(event.target instanceof HTMLElement) ||
      !event.target.closest('[data-stage], [data-dot]') ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey
    )
      return;
    event.preventDefault();
    select(
      event.key === 'Home'
        ? length
        : event.key === 'End'
          ? 2 * length - 1
          : active + (event.key === 'ArrowLeft' ? -1 : 1),
    );
    if (event.target.closest('[data-card]'))
      links[studyIndex(active)].focus({ preventScroll: true });
  });
  frame.addEventListener('load', () => {
    if (!dialog.open) return;
    const doc = frame.contentDocument;
    const navigation = doc?.querySelector<HTMLElement>('[data-study-navigation]');
    if (navigation) navigation.hidden = true;
    doc?.addEventListener('keydown', fullscreenKeys);
  });
  dialog.addEventListener('close', () => {
    frame.removeAttribute('src');
    links[studyIndex(active)].focus({ preventScroll: true });
  });
};
document.querySelectorAll<HTMLElement>('[data-design-studies]').forEach(setup);

export {};
