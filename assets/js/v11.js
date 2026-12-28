/* Matrix™ — Refonte V9 « Chrome & Preuve »
   Interactions : reveal, en-tête, menu mobile, FAQ, galerie, dossiers clients,
   réservation iClosed, CTA flottant, cookies. Sans dépendance. */
(function () {
  "use strict";


  /* ---------- Année du pied de page ---------- */
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Bandeau cookies ---------- */
  var banner = document.getElementById("cookie-banner");
  if (banner) {
    try {
      if (!localStorage.getItem("cookie-choice")) banner.classList.add("visible");
    } catch (e) { /* stockage indisponible : on n'affiche pas */ }
    banner.querySelectorAll("[data-cookie]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        try { localStorage.setItem("cookie-choice", btn.dataset.cookie); } catch (e) {}
        banner.classList.remove("visible");
      });
    });
    var manage = document.getElementById("manage-cookies");
    if (manage) {
      manage.addEventListener("click", function () {
        try { localStorage.removeItem("cookie-choice"); } catch (e) {}
        banner.classList.add("visible");
        banner.scrollIntoView({ block: "start" });
        var firstChoice = banner.querySelector("button");
        if (firstChoice) firstChoice.focus({ preventScroll: true });
      });
    }
  }

  /* ---------- En-tête : fond au scroll, progression, scrollspy ---------- */
  var header = document.getElementById("site-header");
  var progress = document.getElementById("scroll-progress");
  var ticking = false;
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    if (progress) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var ratio = max > 0 ? Math.min(h.scrollTop / max, 1) : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".header-nav a[href^='#']"));
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var clear = function () { navLinks.forEach(function (a) { a.classList.remove("active"); }); };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        clear();
        var link = byId[entry.target.id];
        if (link) link.classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
    var reserveSec = document.getElementById("reserver");
    if (reserveSec) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) clear();
      }, { rootMargin: "-45% 0px -50% 0px" }).observe(reserveSec);
    }
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (navToggle && mobileNav) {
    var closeNav = function (restoreFocus) {
      mobileNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Ouvrir le menu");
      if (restoreFocus) navToggle.focus();
    };
    navToggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeNav(false); });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1060) closeNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) closeNav(true);
    });
    document.addEventListener("click", function (e) {
      if (!mobileNav.classList.contains("open")) return;
      if (!mobileNav.contains(e.target) && !navToggle.contains(e.target)) closeNav(false);
    });
  }

  /* ---------- FAQ : un seul volet ouvert ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq details"));
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  /* ---------- Dossiers clients (dialogue) ---------- */
  var caseDialog = document.getElementById("case-dialog");
  var caseBody = document.getElementById("case-dialog-body");
  var caseClose = document.getElementById("case-dialog-close");
  var caseOpener = null;

  function openCase(key, opener) {
    if (!caseDialog || !caseBody) return;
    var tpl = document.getElementById("tpl-case-" + key);
    if (!tpl) return;
    caseBody.innerHTML = "";
    caseBody.appendChild(tpl.content.cloneNode(true));
    caseOpener = opener || document.activeElement;
    document.body.classList.add("no-scroll");
    if (typeof caseDialog.showModal === "function") {
      if (!caseDialog.open) caseDialog.showModal();
    } else {
      caseDialog.setAttribute("open", "");
    }
    if (caseClose) caseClose.focus();
  }
  function closeCase(restore) {
    if (!caseDialog || !caseDialog.open) return;
    if (typeof caseDialog.close === "function") caseDialog.close();
    else { caseDialog.removeAttribute("open"); caseDialog.dispatchEvent(new Event("close")); }
    if (restore !== false && caseOpener && caseOpener.focus) caseOpener.focus({ preventScroll: true });
  }
  if (caseDialog) {
    if (caseClose) caseClose.addEventListener("click", function () { closeCase(true); });
    caseDialog.addEventListener("click", function (e) {
      if (e.target === caseDialog) closeCase(true);
    });
    caseDialog.addEventListener("close", function () {
      if (modal && modal.open) return;
      document.body.classList.remove("no-scroll");
      if (caseOpener && caseOpener.focus) caseOpener.focus({ preventScroll: true });
    });
    caseDialog.addEventListener("cancel", function () {
      document.body.classList.remove("no-scroll");
    });
  }

  /* Réservation dans un dialogue natif, avec accès direct au calendrier. */
  var modal = document.getElementById("book-modal");
  var frame = modal && modal.querySelector("iframe");
  var modalClose = document.getElementById("book-modal-close");
  var modalOpener = null;
  function openModal(trigger) {
    if (!modal || typeof modal.showModal !== "function") return false;
    if (caseDialog && caseDialog.open) {
      modalOpener = caseOpener;
      closeCase(false);
    } else modalOpener = trigger || document.activeElement;
    if (frame && !frame.getAttribute("src")) frame.src = frame.dataset.src;
    if (!modal.open) modal.showModal();
    document.body.classList.add("no-scroll");
    if (modalClose) modalClose.focus();
    return true;
  }
  if (modal) {
    if (modalClose) modalClose.addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (event) {
      if (event.target !== modal) return;
      var r = modal.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
    });
    modal.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
      if (modalOpener && modalOpener.focus) modalOpener.focus({ preventScroll: true });
    });
    if (frame) frame.addEventListener("load", function () {
      var loading = modal.querySelector(".matrix-book-loading");
      if (loading) loading.hidden = true;
    });
  }

  /* ---------- Délégation globale : réservation, dossiers ---------- */
  document.addEventListener("click", function (e) {
    var bookTrigger = e.target.closest ? e.target.closest(".js-book") : null;
    if (bookTrigger && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      if (openModal(bookTrigger)) e.preventDefault();
      return;
    }
    var detailTrigger = e.target.closest ? e.target.closest("[data-case-open]") : null;
    if (detailTrigger) {
      e.preventDefault();
      openCase(detailTrigger.dataset.caseOpen, detailTrigger);
      return;
    }
    var proofTrigger = e.target.closest ? e.target.closest("[data-open-case]") : null;
    if (proofTrigger) {
      e.preventDefault();
      openCase(proofTrigger.dataset.openCase, proofTrigger);
    }
  });

})();

/* Défilement à la souris de la galerie photo, sans défilement imposé. */
(function () {
  "use strict";
  var wall = document.querySelector(".proof-wall");
  if (!wall) return;
  var drag = null;
  wall.addEventListener("pointerdown", function (event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, left: wall.scrollLeft, active: false };
  });
  wall.addEventListener("pointermove", function (event) {
    if (!drag || event.pointerId !== drag.id) return;
    var delta = event.clientX - drag.x;
    if (!drag.active && Math.abs(delta) < 6) return;
    if (!drag.active) {
      drag.active = true;
      wall.setPointerCapture(event.pointerId);
      wall.classList.add("is-dragging");
    }
    event.preventDefault();
    wall.scrollLeft = drag.left - delta;
  });
  function stop(event) {
    if (!drag || event.pointerId !== drag.id) return;
    drag = null;
    wall.classList.remove("is-dragging");
  }
  wall.addEventListener("pointerup", stop);
  wall.addEventListener("pointercancel", stop);
  wall.addEventListener("lostpointercapture", stop);
  wall.addEventListener("pointerleave", function () { if (drag && !drag.active) drag = null; });
})();

/* Entrée légère des cartes de résultats, une seule fois. */
(function () {
  "use strict";
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var list = document.querySelector(".matrix-result-list");
  if (!list) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-entered");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  observer.observe(list);
})();
