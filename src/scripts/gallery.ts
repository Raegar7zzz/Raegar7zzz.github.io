// Photography page behaviour: tab switching (with #slug deep links) and the lightbox.
// Runs on every `astro:page-load`; listeners are torn down before the next page swap.

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad2 = (n: number) => String(n).padStart(2, '0');

export function initGallery() {
  const root = document.querySelector<HTMLElement>('[data-gallery]');
  const lightbox = document.querySelector<HTMLElement>('[data-lightbox]');
  if (!root || !lightbox) return;

  const ac = new AbortController();
  const { signal } = ac;
  document.addEventListener('astro:before-swap', () => {
    document.body.style.overflow = '';
    ac.abort();
  }, { once: true });

  const tabs = [...root.querySelectorAll<HTMLButtonElement>('.collection-tab')];
  const overview = root.querySelector<HTMLElement>('[data-panel="overview"]')!;
  const photosPanel = root.querySelector<HTMLElement>('[data-panel="photos"]')!;
  const titleEl = root.querySelector<HTMLElement>('[data-view-title]')!;
  const descEl = root.querySelector<HTMLElement>('[data-view-desc]')!;
  const cards = [...root.querySelectorAll<HTMLElement>('.photo-card')];
  const views = new Set(tabs.map((t) => t.dataset.tab!));

  let visible: HTMLButtonElement[] = [];

  function setView(id: string, updateHash: boolean) {
    if (!views.has(id)) id = 'overview';
    tabs.forEach((t) => {
      const active = t.dataset.tab === id;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (id === 'overview') {
      overview.hidden = false;
      photosPanel.hidden = true;
      visible = [];
    } else {
      const tab = tabs.find((t) => t.dataset.tab === id)!;
      titleEl.textContent = tab.dataset.title ?? '';
      descEl.textContent = tab.dataset.desc ?? '';
      cards.forEach((c) => (c.hidden = id !== 'all' && c.dataset.collection !== id));
      visible = cards
        .filter((c) => !c.hidden)
        .map((c) => c.querySelector<HTMLButtonElement>('.photo-card__trigger')!);
      overview.hidden = true;
      photosPanel.hidden = false;
      // Restart the soft entrance animation.
      for (const el of [photosPanel.querySelector('.collection-header'), photosPanel.querySelector('.photo-grid')]) {
        if (!(el instanceof HTMLElement)) continue;
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      }
    }

    if (updateHash) {
      const url = location.pathname + location.search + (id === 'overview' ? '' : `#${id}`);
      history.replaceState(history.state, '', url);
      const tabsTop = root!.getBoundingClientRect().top + window.scrollY - 76;
      if (window.scrollY > tabsTop + 40) {
        window.scrollTo({ top: Math.max(0, tabsTop), behavior: reduceMotion() ? 'auto' : 'smooth' });
      }
    }
  }

  root.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const open = target.closest<HTMLElement>('[data-open-collection]');
    if (open) return setView(open.dataset.openCollection!, true);
    const tab = target.closest<HTMLElement>('[data-tab]');
    if (tab) return setView(tab.dataset.tab!, true);
    const trigger = target.closest<HTMLButtonElement>('.photo-card__trigger');
    if (trigger) openLightbox(visible.indexOf(trigger));
  }, { signal });

  window.addEventListener('hashchange', () => setView(location.hash.slice(1).toLowerCase(), false), { signal });

  /* ---------------- Lightbox ---------------- */
  const counterEl = lightbox.querySelector<HTMLElement>('[data-lb-counter]')!;
  const canvas = lightbox.querySelector<HTMLElement>('[data-lb-canvas]')!;
  const img = lightbox.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const captionEl = lightbox.querySelector<HTMLElement>('[data-lb-caption]')!;
  const metaEl = lightbox.querySelector<HTMLElement>('[data-lb-meta]')!;
  const originalEl = lightbox.querySelector<HTMLAnchorElement>('[data-lb-original]')!;
  const closeBtn = lightbox.querySelector<HTMLButtonElement>('[data-lb-close]')!;
  const stage = lightbox.querySelector<HTMLElement>('[data-lb-stage]')!;

  let current = 0;
  let isOpen = false;
  let lastTrigger: HTMLElement | null = null;
  let switchTimer = 0;

  function preload(i: number) {
    const t = visible[(i + visible.length) % visible.length];
    if (t?.dataset.full) new Image().src = t.dataset.full;
  }

  function show(index: number, animate: boolean) {
    if (!visible.length) return;
    current = (index + visible.length) % visible.length;
    const t = visible[current];
    const update = () => {
      img.src = t.dataset.full!;
      img.width = Number(t.dataset.fullW);
      img.height = Number(t.dataset.fullH);
      img.alt = t.dataset.alt ?? '';
      counterEl.textContent = `${pad2(current + 1)} / ${pad2(visible.length)}`;
      captionEl.textContent = t.dataset.caption
        ? `${t.dataset.collectionTitle} — ${t.dataset.caption}`
        : t.dataset.collectionTitle ?? '';
      metaEl.textContent = t.dataset.meta ?? '';
      if (t.dataset.original) {
        originalEl.href = t.dataset.original;
        originalEl.hidden = false;
      } else {
        originalEl.hidden = true;
        originalEl.removeAttribute('href');
      }
      preload(current + 1);
      preload(current - 1);
    };
    window.clearTimeout(switchTimer);
    if (animate && !reduceMotion()) {
      canvas.classList.add('is-switching');
      switchTimer = window.setTimeout(() => {
        update();
        canvas.classList.remove('is-switching');
      }, 120);
    } else {
      update();
    }
  }

  function openLightbox(index: number) {
    if (index < 0) return;
    lastTrigger = visible[index];
    show(index, false);
    isOpen = true;
    lightbox!.inert = false;
    lightbox!.classList.add('is-open');
    lightbox!.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtn.focus(), 50);
  }

  function closeLightbox() {
    if (!isOpen) return;
    isOpen = false;
    lightbox!.classList.remove('is-open');
    lightbox!.setAttribute('aria-hidden', 'true');
    lightbox!.inert = true;
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus({ preventScroll: true });
      lastTrigger.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
  }

  closeBtn.addEventListener('click', closeLightbox, { signal });
  lightbox.querySelectorAll('[data-lb-prev]').forEach((b) =>
    b.addEventListener('click', () => show(current - 1, true), { signal }),
  );
  lightbox.querySelectorAll('[data-lb-next]').forEach((b) =>
    b.addEventListener('click', () => show(current + 1, true), { signal }),
  );
  stage.addEventListener('click', (e) => {
    if (e.target === stage || e.target === canvas) closeLightbox();
  }, { signal });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      show(current - 1, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      show(current + 1, true);
    } else if (e.key === 'Tab') {
      // Keep focus inside the dialog.
      const focusable = [...lightbox!.querySelectorAll<HTMLElement>('button, a[href]')].filter(
        (el) => el.offsetParent !== null,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, { signal });

  let startX = 0;
  let startY = 0;
  let tracking = false;
  stage.addEventListener('touchstart', (e) => {
    if (!isOpen || e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true, signal });
  stage.addEventListener('touchend', (e) => {
    if (!tracking || e.changedTouches.length !== 1) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) show(current + (dx < 0 ? 1 : -1), true);
  }, { passive: true, signal });

  setView(location.hash.slice(1).toLowerCase(), false);
}
