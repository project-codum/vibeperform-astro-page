class HomeNavigation extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    if (this.cleanup) return;
    const toggle = this.querySelector<HTMLButtonElement>('.home-menu-toggle')!;
    const toggleLabel = toggle.querySelector<HTMLElement>('[data-menu-label]')!;
    const menu = this.querySelector<HTMLElement>('nav')!;
    const dropdowns = Array.from(
      menu.querySelectorAll<HTMLDetailsElement>('details'),
      (details) => ({
        details,
        summary: details.querySelector<HTMLElement>('summary')!,
        panel: details.querySelector<HTMLElement>('.home-mega-panel')!,
        back: details.querySelector<HTMLButtonElement>('.home-mega-back')!,
      }),
    );
    const mobile = matchMedia('(max-width: 900px)');
    const events = new AbortController();
    const options = { signal: events.signal };
    let activeDropdown: (typeof dropdowns)[number] | undefined;
    let leaveTimer: number | undefined;
    let openedOnHover = false;

    const setDropdown = (next?: typeof activeDropdown, byHover = false) => {
      window.clearTimeout(leaveTimer);
      if (activeDropdown && activeDropdown !== next) activeDropdown.details.open = false;
      activeDropdown = next;
      openedOnHover = byHover;
      if (next) next.details.open = true;
      if (mobile.matches) menu.scrollTop = 0;
    };
    const setMenu = (open: boolean) => {
      if (!open) setDropdown();
      toggle.setAttribute('aria-expanded', String(open));
      toggleLabel.textContent = open ? toggle.dataset.closeLabel! : toggle.dataset.openLabel!;
      menu.hidden = mobile.matches && !open;
    };
    const sync = () => {
      const focusInMenu = menu.contains(document.activeElement);
      const desktopFocus = activeDropdown?.panel.contains(document.activeElement)
        ? activeDropdown.summary
        : document.activeElement === toggle
          ? dropdowns[0]?.summary
          : undefined;
      toggle.hidden = !mobile.matches;
      dropdowns.forEach(({ back }) => {
        back.hidden = !mobile.matches;
      });
      setMenu(false);
      if (mobile.matches && focusInMenu) toggle.focus();
      else if (!mobile.matches) desktopFocus?.focus();
    };

    // A disclosure opened before enhancement may already have focus inside it.
    activeDropdown = dropdowns.find(({ details }) => details.open);
    this.dataset.enhanced = 'true';
    sync();
    mobile.addEventListener('change', sync, options);
    toggle.addEventListener('click', () => setMenu(menu.hidden), options);

    dropdowns.forEach((dropdown) => {
      const { details, summary, panel, back } = dropdown;
      summary.addEventListener(
        'click',
        (event) => {
          event.preventDefault();
          const open = activeDropdown !== dropdown || (openedOnHover && event.detail > 0);
          setDropdown(open ? dropdown : undefined);
          if (open && mobile.matches) back.focus({ preventScroll: true });
        },
        options,
      );
      back.addEventListener(
        'click',
        () => {
          setDropdown();
          summary.focus({ preventScroll: true });
        },
        options,
      );

      summary.addEventListener(
        'pointerenter',
        (event) => {
          if (mobile.matches || event.pointerType !== 'mouse') return;
          window.clearTimeout(leaveTimer);
          if (
            activeDropdown !== dropdown &&
            !activeDropdown?.panel.contains(document.activeElement)
          ) {
            setDropdown(dropdown, true);
          }
        },
        options,
      );
      panel.addEventListener('pointerenter', () => window.clearTimeout(leaveTimer), options);
      details.addEventListener(
        'pointerleave',
        (event) => {
          if (mobile.matches || event.pointerType !== 'mouse' || activeDropdown !== dropdown)
            return;
          window.clearTimeout(leaveTimer);
          leaveTimer = window.setTimeout(() => {
            if (
              openedOnHover &&
              !details.matches(':hover') &&
              !panel.contains(document.activeElement)
            )
              setDropdown();
          }, 140);
        },
        options,
      );
      details.addEventListener(
        'focusout',
        (event) => {
          if (
            !mobile.matches &&
            activeDropdown === dropdown &&
            event.relatedTarget &&
            !details.contains(event.relatedTarget as Node)
          )
            setDropdown();
        },
        options,
      );
    });

    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape') return;
        if (activeDropdown) {
          const { summary } = activeDropdown;
          const restoreFocus = this.contains(document.activeElement);
          setDropdown();
          if (restoreFocus) summary.focus({ preventScroll: true });
        } else if (mobile.matches && !menu.hidden) {
          setMenu(false);
          toggle.focus({ preventScroll: true });
        } else return;
        event.preventDefault();
        event.stopPropagation();
      },
      options,
    );
    this.addEventListener(
      'click',
      (event) => {
        const link = (event.target as Element).closest<HTMLAnchorElement>('a');
        if (!link) return;
        if (link.dataset.targetLocale) {
          try {
            localStorage.setItem('vibeperform:locale', link.dataset.targetLocale);
          } catch {
            /* Language links still navigate without storage. */
          }
        }
        if (mobile.matches && !menu.hidden) toggle.focus({ preventScroll: true });
        else if (activeDropdown?.panel.contains(link))
          activeDropdown.summary.focus({ preventScroll: true });
        setMenu(false);
      },
      options,
    );
    document.addEventListener(
      'click',
      (event) => {
        if (this.contains(event.target as Node)) return;
        if (mobile.matches && menu.contains(document.activeElement))
          toggle.focus({ preventScroll: true });
        else if (!mobile.matches && activeDropdown?.panel.contains(document.activeElement))
          activeDropdown.summary.focus({ preventScroll: true });
        setMenu(false);
      },
      options,
    );
    this.addEventListener(
      'focusout',
      (event) => {
        if (event.relatedTarget && !this.contains(event.relatedTarget as Node)) setMenu(false);
      },
      options,
    );

    this.cleanup = () => {
      window.clearTimeout(leaveTimer);
      events.abort();
      this.cleanup = undefined;
    };
  }
  disconnectedCallback() {
    this.cleanup?.();
  }
}
if (!customElements.get('vf-home-navigation'))
  customElements.define('vf-home-navigation', HomeNavigation);

export {};
