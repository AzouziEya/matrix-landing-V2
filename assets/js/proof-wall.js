(() => {
  const wall = document.querySelector('.proof-wall-wrap');
  const button = wall?.querySelector('.proof-wall-toggle');
  if (!wall || !button) return;
  button.addEventListener('click', () => {
    const paused = wall.classList.toggle('is-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Reprendre' : 'Pause';
    button.setAttribute('aria-label', paused ? 'Reprendre l’animation des photos' : 'Mettre l’animation des photos en pause');
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      wall.classList.toggle('is-offscreen', !entry.isIntersecting);
    });
    observer.observe(wall);
  }
})();
