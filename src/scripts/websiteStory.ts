class WebsiteStory extends HTMLElement {
  cleanup?: () => void;
  connectedCallback() {
    const chapters = [...this.querySelectorAll<HTMLElement>('.ws-chapter')];
    const stage = this.querySelector<HTMLElement>('.ws-stage-panels')!;
    const counter = this.querySelector<HTMLElement>('.ws-current')!;
    const media = window.matchMedia(
      '(min-width: 701px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)',
    );
    let frame = 0;
    let enabled = false;
    let active = -1;
    const controls = [...this.querySelectorAll<HTMLButtonElement>('.ws-device-controls button')];
    const originalDevice = chapters[7].querySelector<HTMLElement>('.ws-visual')!;
    const panels = chapters.map((chapter) => {
      const panel = chapter
        .querySelector<HTMLElement>('.ws-visual')!
        .cloneNode(true) as HTMLElement;
      panel.classList.add('ws-panel');
      panel.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
      stage.append(panel);
      return panel;
    });
    const applyDevice = (compact: boolean, width: number) => {
      [panels[7], originalDevice].forEach((panel) => {
        panel.style.setProperty('--device-width', `${width}%`);
        panel.classList.toggle('is-compact', compact);
      });
      controls.forEach((button) =>
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.device === (compact ? 'mobile' : 'desktop')),
        ),
      );
    };
    const selectDevice = (event: Event) => {
      const button = event.currentTarget as HTMLButtonElement;
      this.dataset.device = button.dataset.device;
      applyDevice(
        button.dataset.device === 'mobile',
        button.dataset.device === 'mobile' ? 52 : 100,
      );
    };
    controls.forEach((button) => button.addEventListener('click', selectDevice));
    this.classList.add('is-ready');
    const update = () => {
      frame = 0;
      if (!enabled) return;
      const line = window.innerHeight * 0.5;
      let next = 0;
      chapters.forEach((chapter, i) => {
        if (chapter.getBoundingClientRect().top <= line) next = i;
      });
      if (next !== active) {
        active = next;
        panels.forEach((panel, i) => panel.classList.toggle('is-active', i === next));
        chapters.forEach((chapter, i) => chapter.classList.toggle('is-active', i === next));
        counter.textContent = `${String(next + 1).padStart(2, '0')} / 09`;
        this.style.setProperty('--story-progress', `${((next + 1) / chapters.length) * 100}%`);
      }
      const bounds = chapters[7].getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (line - bounds.top) / (bounds.height * 0.75)));
      if (!this.dataset.device) applyDevice(progress > 0.48, 100 - progress * 48);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const sync = () => {
      enabled = media.matches;
      this.classList.toggle('is-enhanced', enabled);
      if (enabled) schedule();
      else if (!this.dataset.device)
        applyDevice(window.innerWidth <= 700, window.innerWidth <= 700 ? 52 : 100);
    };
    media.addEventListener('change', sync);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    sync();
    this.cleanup = () => {
      cancelAnimationFrame(frame);
      media.removeEventListener('change', sync);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      controls.forEach((button) => button.removeEventListener('click', selectDevice));
      this.classList.remove('is-ready', 'is-enhanced');
      stage.replaceChildren();
    };
  }
  disconnectedCallback() {
    this.cleanup?.();
  }
}
if (!customElements.get('website-story')) customElements.define('website-story', WebsiteStory);

export {};
