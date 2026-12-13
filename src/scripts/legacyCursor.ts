let destroyCursorOrbit: (() => void) | undefined;
const cursorMediaQuery =
  '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

const setupCursorOrbit = () => {
  const cursor = document.querySelector('[data-cursor-orbit]');
  if (!(cursor instanceof HTMLElement) || cursor.dataset.cursorInitialized === 'true') {
    return;
  }

  cursor.dataset.cursorInitialized = 'true';
  const media = window.matchMedia(cursorMediaQuery);
  let deactivate = () => {};

  const syncCursor = () => {
    deactivate();
    deactivate = () => {};

    if (!media.matches) {
      return;
    }

    let animationFrame = 0;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let lastFrameTime = 0;
    let hasPosition = false;
    let variantSyncPending = false;

    const syncVariant = (elementAtPointer: Element | null) => {
      if (elementAtPointer?.closest('[data-cursor-work-zone]')) {
        cursor.dataset.variant = 'work';
      } else if (elementAtPointer?.closest('[data-cursor-x-zone]')) {
        cursor.dataset.variant = 'reject';
      } else {
        cursor.removeAttribute('data-variant');
      }
    };

    const render = (time: number) => {
      animationFrame = 0;
      if (variantSyncPending) {
        variantSyncPending = false;
        syncVariant(document.elementFromPoint(targetX, targetY));
      }
      const delta = lastFrameTime ? Math.min(time - lastFrameTime, 32) : 16.7;
      const smoothing = 1 - Math.exp(-delta / 48);
      lastFrameTime = time;
      currentX += (targetX - currentX) * smoothing;
      currentY += (targetY - currentY) * smoothing;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        animationFrame = window.requestAnimationFrame(render);
      }
    };

    const scheduleRender = () => {
      if (!animationFrame) {
        lastFrameTime = 0;
        animationFrame = window.requestAnimationFrame(render);
      }
    };

    const show = () => {
      cursor.dataset.visible = 'true';
    };

    const hide = () => {
      cursor.removeAttribute('data-visible');
      cursor.removeAttribute('data-variant');
      hasPosition = false;
      variantSyncPending = false;
      lastFrameTime = 0;
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      syncVariant(event.target instanceof Element ? event.target : null);

      if (!hasPosition) {
        currentX = targetX;
        currentY = targetY;
        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        hasPosition = true;
        show();
        return;
      }

      scheduleRender();
    };

    const scroll = () => {
      if (hasPosition) {
        variantSyncPending = true;
        scheduleRender();
      }
    };

    const leaveWindow = (event: PointerEvent) => {
      if (event.relatedTarget === null) {
        hide();
      }
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leaveWindow, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('blur', hide);

    deactivate = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leaveWindow);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('blur', hide);
      hide();
      cursor.style.removeProperty('transform');
    };
  };

  media.addEventListener('change', syncCursor);
  syncCursor();

  destroyCursorOrbit = () => {
    deactivate();
    media.removeEventListener('change', syncCursor);
    cursor.dataset.cursorInitialized = 'false';
    destroyCursorOrbit = undefined;
  };
};

const cleanupCursorOrbit = () => {
  destroyCursorOrbit?.();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupCursorOrbit, { once: true });
} else {
  setupCursorOrbit();
}

document.addEventListener('astro:page-load', setupCursorOrbit);
document.addEventListener('astro:before-swap', cleanupCursorOrbit);

export {};
