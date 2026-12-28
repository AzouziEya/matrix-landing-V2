(() => {
  const flows = document.querySelectorAll('[data-matrix-flow]');
  if (!flows.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { threshold: 0.1 });
  flows.forEach((flow) => observer.observe(flow));
})();
