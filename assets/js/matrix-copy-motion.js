/* Animation progressive des passages clés, sans masquer le contenu. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const paragraphs = document.querySelectorAll('p:has(.matrix-highlight)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-highlighted');
      observer.unobserve(entry.target);
    });
  }, { threshold: .2 });
  paragraphs.forEach(p => { p.classList.add('matrix-copy-ready'); observer.observe(p); });
})();
