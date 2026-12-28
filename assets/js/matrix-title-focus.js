/* Titres Matrix : animation courte, une seule fois à l’entrée dans le champ. */
(() => {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const headings = document.querySelectorAll("#solutions-title, #results-title, #methode-title, #eya-title, #reserver-title");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("mx-focus-run");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  headings.forEach((heading) => {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement.closest(".vd") || !node.textContent.trim()
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let index = 0;
    nodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part.trim()) { fragment.append(document.createTextNode(part)); return; }
        const word = document.createElement("span");
        word.className = "mx-focus-word";
        word.style.setProperty("--word-delay", Math.min(index++ * 28, 196) + "ms");
        word.textContent = part;
        fragment.append(word);
      });
      node.replaceWith(fragment);
    });
    observer.observe(heading);
  });
})();
