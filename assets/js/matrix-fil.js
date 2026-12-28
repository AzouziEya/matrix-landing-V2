/* Matrix — « Le fil des résultats ».
   Un seul dossier ouvert à la fois, déplié dans le fil lui-même. La métamorphose
   combine le dépliage de la hauteur, la cascade des blocs, le nœud qui s'illumine
   et le trait qui se dessine depuis le fil. Les liens « Voir le dossier » de la
   page ouvrent le fil correspondant au lieu d'une fenêtre séparée. */
(() => {
  'use strict';

  const root = document.querySelector('[data-fil-root]');
  if (!root) return;
  const items = Array.from(root.querySelectorAll('[data-fil-item]'));
  if (!items.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const MORPH_MS = 900;
  let current = items.find((item) => item.classList.contains('is-open')) || null;
  let morphTimer = 0;

  const toggleOf = (item) => item.querySelector('.fil-toggle');
  const panelOf = (item) => item.querySelector('.fil-panel');

  function syncAria(item, open) {
    const toggle = toggleOf(item);
    const panel = panelOf(item);
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (panel) {
      if (open) panel.removeAttribute('inert');
      else panel.setAttribute('inert', '');
    }
  }

  function pulse(item) {
    item.classList.remove('is-morphing');
    void item.offsetWidth;
    item.classList.add('is-morphing');
    window.clearTimeout(morphTimer);
    morphTimer = window.setTimeout(() => item.classList.remove('is-morphing'), MORPH_MS);
  }

  /* Maintient la ligne cliquée sous le curseur pendant que le fil se
     replie au-dessus d'elle, pour que la métamorphose ne fasse pas sauter
     la page. */
  function pinDuringMorph(item) {
    if (reduce.matches) return;
    const startTop = item.getBoundingClientRect().top;
    const started = performance.now();
    function tick(now) {
      const delta = item.getBoundingClientRect().top - startTop;
      if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
      if (now - started < MORPH_MS) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  function close(item) {
    if (!item || !item.classList.contains('is-open')) return;
    item.classList.remove('is-open');
    syncAria(item, false);
  }

  function open(item, options) {
    const opts = options || {};
    if (!item) return;
    const wasOpen = item.classList.contains('is-open');
    const willShift = !!(current && current !== item);
    if (current && current !== item) close(current);
    item.classList.add('is-open');
    syncAria(item, true);
    current = item;
    if (!wasOpen && !reduce.matches) {
      pulse(item);
      if (willShift && opts.pin !== false) pinDuringMorph(item);
    }
    if (opts.focus) {
      const toggle = toggleOf(item);
      if (toggle) toggle.focus({ preventScroll: true });
    }
  }

  function toggle(item) {
    if (item.classList.contains('is-open')) {
      close(item);
      if (current === item) current = null;
    } else {
      open(item);
    }
  }

  items.forEach((item) => {
    syncAria(item, item.classList.contains('is-open'));
    const toggleBtn = toggleOf(item);
    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', (event) => {
      event.preventDefault();
      toggle(item);
    });
  });

  /* Haut / Bas passent d'un fil à l'autre au clavier. */
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const index = items.findIndex((item) => item.contains(document.activeElement));
    if (index < 0) return;
    event.preventDefault();
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = items[(index + step + items.length) % items.length];
    const nextToggle = toggleOf(next);
    if (nextToggle) nextToggle.focus();
  });

  /* Les liens « Voir le dossier » ouvrent le fil et amènent à lui. */
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest ? event.target.closest('[data-open-fil]') : null;
    if (!trigger) return;
    const key = trigger.getAttribute('data-open-fil');
    const item = key ? root.querySelector('[data-fil-item="' + key + '"]') : null;
    if (!item) return;
    event.preventDefault();
    open(item, { pin: false });
    const offset = window.innerWidth > 760 ? 96 : 76;
    const top = item.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: reduce.matches ? 'auto' : 'smooth' });
    const toggleBtn = toggleOf(item);
    if (toggleBtn) toggleBtn.focus({ preventScroll: true });
  });
})();
