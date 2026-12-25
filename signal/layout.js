(() => {
  const sidebar = document.getElementById('lesson-sidebar');
  const toggle = document.getElementById('sidebar-toggle');
  const closeBtn = document.getElementById('sidebar-close');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!sidebar || !toggle) return;

  const storageKey = 'signal-classroom-menu-collapsed';
  const mobileQuery = window.matchMedia('(max-width: 900px)');
  let desktopCollapsed = false;
  let mobileOpen = false;
  try { desktopCollapsed = localStorage.getItem(storageKey) === 'true'; } catch {}

  function syncBackdrop() {
    if (!backdrop) return;
    const lyricsOpen = document.getElementById('lyrics-rail')?.classList.contains('mobile-open');
    backdrop.hidden = !(mobileOpen || lyricsOpen);
  }

  function render({ focus = false } = {}) {
    const isMobile = mobileQuery.matches;
    const hidden = isMobile ? !mobileOpen : desktopCollapsed;

    document.body.classList.toggle('sidebar-collapsed', !isMobile && desktopCollapsed);
    document.body.classList.toggle('mobile-nav-open', isMobile && mobileOpen);

    sidebar.inert = hidden;
    sidebar.setAttribute('aria-hidden', String(hidden));
    toggle.setAttribute('aria-expanded', String(!hidden));
    toggle.setAttribute('aria-label', hidden ? '수업 메뉴 열기' : '수업 메뉴 닫기');
    toggle.title = hidden ? '수업 메뉴 열기' : '수업 메뉴 접기';

    syncBackdrop();
    if (!isMobile) {
      try { localStorage.setItem(storageKey, String(desktopCollapsed)); } catch {}
    }
    if (focus) toggle.focus({ preventScroll: true });
  }

  function closeMobile({ focus = false } = {}) {
    if (!mobileOpen) return;
    mobileOpen = false;
    render({ focus });
  }

  toggle.addEventListener('click', () => {
    if (mobileQuery.matches) {
      mobileOpen = !mobileOpen;
      if (mobileOpen) window.dispatchEvent(new CustomEvent('drawer:open', { detail: { source: 'sidebar' } }));
      render();
      if (mobileOpen) sidebar.querySelector('.lesson-nav button.active, .lesson-nav button')?.focus({ preventScroll: true });
    } else {
      desktopCollapsed = !desktopCollapsed;
      render();
    }
  });

  closeBtn?.addEventListener('click', () => closeMobile({ focus: true }));

  sidebar.addEventListener('click', (event) => {
    if (mobileQuery.matches && event.target instanceof Element && event.target.closest('button[data-go], a.brand')) {
      closeMobile();
    }
  });

  backdrop?.addEventListener('click', () => closeMobile({ focus: true }));

  window.addEventListener('drawer:open', (event) => {
    if (event.detail?.source !== 'sidebar') closeMobile();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileOpen) {
      event.preventDefault();
      closeMobile({ focus: true });
    }
  });

  mobileQuery.addEventListener('change', () => {
    mobileOpen = false;
    render();
  });

  render();
})();
