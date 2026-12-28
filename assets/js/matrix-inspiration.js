/* Matrix — interactions progressives, sans dépendance. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-matrix-journey]").forEach(function (journey) {
    var tabs = Array.from(journey.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });
    if (panels.some(function (panel) { return !panel; })) return;
    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        tab.setAttribute("aria-selected", String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (event) {
        var next = i;
        if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (i + tabs.length - 1) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        select(next, true);
      });
    });
    select(0, false);
  });
  if (reduced || !("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      var el = entry.target;
      if (el.matches("h2")) {
        el.classList.add("mx-heading-in");
        return;
      }
      var original = el.textContent.trim();
      var match = original.match(/^(\+?)(\d{1,3}(?:[ \u00a0\u202f]\d{3})*|\d+)(.*)$/);
      if (!match) return;
      var target = Number(match[2].replace(/\s/g, ""));
      if (!Number.isFinite(target)) return;
      var accessible = document.createElement("span");
      accessible.className = "mx-sr-only";
      accessible.textContent = original;
      var visual = document.createElement("span");
      visual.className = "mx-count-visual";
      visual.setAttribute("aria-hidden", "true");
      el.textContent = "";
      el.append(accessible, visual);
      var start;
      function tick(time) {
        if (start === undefined) start = time;
        var progress = Math.min((time - start) / 650, 1);
        var value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        visual.textContent = progress === 1 ? original : match[1] + value.toLocaleString("fr-FR") + match[3];
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".sec-head h2, .founder-kpis strong, .kpi-xl b").forEach(function (el) {
    observer.observe(el);
  });
})();
