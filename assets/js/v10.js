/* Matrix™ — Refonte V9 « Chrome & Preuve »
   Interactions : reveal, en-tête, menu mobile, FAQ, galerie, dossiers clients,
   réservation iClosed, CTA flottant, cookies. Sans dépendance. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      });
    }
  }

  /* ---------- Reveal au scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var noMotion = reduceMotion || !("IntersectionObserver" in window);
  if (noMotion) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var delay = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var d = delay;
        delay = Math.min(delay + 70, 210);
        window.setTimeout(function () { el.classList.add("in"); }, d);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    revealEls.forEach(function (el) { if (!el.classList.contains("in")) io.observe(el); });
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

  /* ---------- CTA flottant ---------- */
  var sticky = document.getElementById("sticky-cta");
  var hero = document.querySelector(".hero");
  var reserveSection = document.getElementById("reserver");
  if (sticky && hero && reserveSection && "IntersectionObserver" in window) {
    var pastHero = false, onReserve = false;
    var refreshSticky = function () { sticky.classList.toggle("visible", pastHero && !onReserve); };
    new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting; refreshSticky(); }, { threshold: 0.02 }).observe(hero);
    new IntersectionObserver(function (e) { onReserve = e[0].isIntersecting; refreshSticky(); }, { threshold: 0.05 }).observe(reserveSection);
  }

  /* Carrousel Matrix, adapté du principe de Carousel de React Bits.
     Défilement natif, navigation explicite et une seule fiche active. */
  var track = document.getElementById("gallery-track");
  if (track) {
    var cards = Array.from(track.querySelectorAll(".case-card"));
    var dots = Array.from(document.querySelectorAll(".gallery-dots .g-dot"));
    var idxEl = document.getElementById("gallery-idx");
    var prevBtn = document.querySelector('[data-gallery="prev"]');
    var nextBtn = document.querySelector('[data-gallery="next"]');
    var current = 0, requested = null, settleTimer = 0, queued = false;
    function update(i) {
      current = i;
      if (idxEl) idxEl.textContent = String(i + 1).padStart(2, "0");
      dots.forEach(function (dot, n) {
        dot.classList.toggle("is-active", n === i);
        if (n === i) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      if (prevBtn) prevBtn.disabled = i === 0;
      if (nextBtn) nextBtn.disabled = i === cards.length - 1;
      cards.forEach(function (card, n) {
        if (n !== i && card.contains(document.activeElement)) track.focus({ preventScroll: true });
        if ("inert" in card) card.inert = n !== i;
      });
    }
    function position(i) {
      return cards[i].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    }
    function nearest() {
      var best = 0, distance = Infinity;
      cards.forEach(function (_, i) {
        var d = Math.abs(position(i) - track.scrollLeft);
        if (d < distance) { best = i; distance = d; }
      });
      return best;
    }
    function goTo(i) {
      if (!cards.length) return;
      i = Math.max(0, Math.min(cards.length - 1, i));
      requested = i;
      update(i);
      track.scrollTo({ left: position(i), behavior: reduceMotion ? "auto" : "smooth" });
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 180);
    }
    function settle() {
      requested = null;
      if (cards.length) update(nearest());
    }
    track.addEventListener("scroll", function () {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 140);
      if (requested !== null || queued) return;
      queued = true;
      window.requestAnimationFrame(function () {
        queued = false;
        if (requested === null && cards.length) update(nearest());
      });
    }, { passive: true });
    track.addEventListener("pointerdown", function () { requested = null; }, { passive: true });
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });
    dots.forEach(function (dot, i) { dot.addEventListener("click", function () { goTo(i); }); });
    track.addEventListener("keydown", function (event) {
      if (event.target !== track) return;
      if (event.key === "ArrowRight") { event.preventDefault(); goTo(current + 1); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); goTo(current - 1); }
      else if (event.key === "Home") { event.preventDefault(); goTo(0); }
      else if (event.key === "End") { event.preventDefault(); goTo(cards.length - 1); }
    });
    window.addEventListener("resize", function () {
      if (cards.length) track.scrollTo({ left: position(current), behavior: "auto" });
    });
    if (cards.length) update(nearest());
  }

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
      document.body.classList.remove("no-scroll");
      if (caseOpener && caseOpener.focus) caseOpener.focus({ preventScroll: true });
    });
    caseDialog.addEventListener("cancel", function () {
      document.body.classList.remove("no-scroll");
    });
  }

  /* ---------- Modale de réservation iClosed ---------- */
  var modal = document.getElementById("book-modal");
  var frame = modal ? modal.querySelector("iframe") : null;
  var modalClose = document.getElementById("book-modal-close");
  var modalOpener = null;

  function modalFocusables() {
    if (!modal) return [];
    return Array.prototype.slice.call(
      modal.querySelectorAll('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return el === frame || el.offsetParent !== null; });
  }
  function openModal(trigger) {
    if (!modal) return;
    if (caseDialog && caseDialog.open) {
      var restore = caseOpener;
      closeCase(false);
      modalOpener = restore;
    } else {
      modalOpener = trigger || document.activeElement;
    }
    if (frame && !frame.getAttribute("src")) frame.src = frame.dataset.src;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    if (modalClose) modalClose.focus();
    else {
      var items = modalFocusables();
      if (items.length) items[0].focus();
    }
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (!(caseDialog && caseDialog.open)) document.body.classList.remove("no-scroll");
    if (modalOpener && modalOpener.focus) modalOpener.focus({ preventScroll: true });
  }
  if (modal) {
    modal.querySelectorAll("[data-book-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
    if (modalClose) modalClose.addEventListener("click", closeModal);
  }

  /* ---------- Délégation globale : réservation, dossiers ---------- */
  document.addEventListener("click", function (e) {
    var bookTrigger = e.target.closest ? e.target.closest(".js-book") : null;
    if (bookTrigger) {
      e.preventDefault();
      openModal(bookTrigger);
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

  document.addEventListener("keydown", function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key !== "Tab") return;
    var items = modalFocusables();
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    var active = document.activeElement;
    if (e.shiftKey && (active === first || !modal.contains(active))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (active === last || !modal.contains(active))) {
      e.preventDefault(); first.focus();
    }
  });
})();

