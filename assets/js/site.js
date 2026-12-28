/* Matrix™ : comportement de la page d'accueil. Sans ce script, chaque bouton reste un lien vers iClosed. */
(function () {
  'use strict';

  var ORIGINE = 'https://app.iclosed.io';
  var AGENDA = ORIGINE + '/e/matrix/matrix-session-strat-gique';
  var CLE = 'cookie-choice';
  var racine = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var nav = $('nav');
  var menu = $('menu');
  var resa = $('resa');
  var cookies = $('cookies');
  var barre = $('barre-cta');
  var dialogues = typeof resa.showModal === 'function';

  /* Choix des cookies ------------------------------------------------ */
  function lireChoix() {
    try { return localStorage.getItem(CLE); } catch (e) { return null; }
  }
  function ecrireChoix(valeur) {
    try { localStorage.setItem(CLE, valeur); } catch (e) { /* stockage indisponible */ }
  }
  cookies.addEventListener('click', function (e) {
    var bouton = e.target.closest('[data-cookie]');
    if (!bouton) return;
    ecrireChoix(bouton.dataset.cookie);
    cookies.hidden = true;
    majBarre();
  });
  $('gerer-cookies').addEventListener('click', function () {
    cookies.hidden = false;
    majBarre();
    cookies.querySelector('button').focus();
  });
  cookies.hidden = Boolean(lireChoix()) && location.hash !== '#cookies';

  /* Fenêtres --------------------------------------------------------- */
  function ouvrir(fenetre) {
    fenetre.showModal();
    racine.classList.add('verrou');
    majBarre();
  }
  function auFermer() {
    if (!document.querySelector('dialog[open]')) racine.classList.remove('verrou');
    majBarre();
  }
  document.querySelectorAll('dialog').forEach(function (fenetre) {
    fenetre.addEventListener('click', function (e) {
      if (e.target === fenetre && fenetre !== menu || e.target.closest('[data-ferme]')) fenetre.close();
    });
    fenetre.addEventListener('close', auFermer);
  });

  $('menu-btn').addEventListener('click', function () {
    if (dialogues) ouvrir(menu);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('nav a')) {
      racine.classList.remove('verrou');
      menu.close();
    }
  });

  /* Détail des cas clients : le navigateur rend le focus au bouton d'origine */
  var boutonCas = null;
  document.querySelectorAll('[data-cas]').forEach(function (bouton) {
    bouton.hidden = !dialogues;
    bouton.addEventListener('click', function () {
      boutonCas = bouton;
      var fenetre = $(bouton.dataset.cas);
      ouvrir(fenetre);
      fenetre.querySelector('h2').focus();
      fenetre.querySelector('.cas-corps').scrollTop = 0;
    });
  });

  /* Réservation : l'agenda n'est demandé à iClosed qu'à l'ouverture --- */
  var zone = $('resa-cadre');
  var message = $('resa-etat');
  var action = $('resa-afficher');
  var titre = $('titre-resa');
  var cadre = null;
  var origineClic = null;
  var minuteurs = [];

  function etat(nom, texte, bouton) {
    resa.dataset.etat = nom;
    message.textContent = texte || '';
    action.hidden = !bouton;
    if (bouton) action.textContent = bouton;
  }
  function arreter() {
    minuteurs.forEach(clearTimeout);
    minuteurs = [];
  }
  function plusTard(fonction, delai) { minuteurs.push(setTimeout(fonction, delai)); }
  function echec() {
    if (resa.dataset.etat === 'pret') return;
    arreter();
    etat('echec', 'L’agenda ne s’affiche pas ici. Vous pouvez réserver dans un nouvel onglet, avec le lien ci-dessous.', 'Réessayer');
  }
  function charger() {
    arreter();
    if (cadre) cadre.remove();
    etat('charge', 'Chargement de l’agenda…');
    cadre = document.createElement('iframe');
    cadre.title = 'Agenda de réservation Matrix (iClosed)';
    /* « load » se déclenche aussi quand l'affichage est bloqué : seul le message d'iClosed prouve la réussite. */
    cadre.addEventListener('load', function () { plusTard(echec, 3000); }, { once: true });
    plusTard(function () {
      if (resa.dataset.etat === 'charge') etat('lent', 'L’agenda met plus de temps que prévu à s’afficher.');
    }, 6000);
    plusTard(echec, 15000);
    cadre.src = AGENDA;
    zone.appendChild(cadre);
  }
  window.addEventListener('message', function (e) {
    if (!cadre || e.origin !== ORIGINE || e.source !== cadre.contentWindow) return;
    var m = e.data || {};
    if (m.type === 'iclosed.widget_height') {
      var h = parseFloat(m.height);
      if (h > 0 && h < 4000) cadre.style.height = Math.ceil(h) + 'px';
      arreter();
      etat('pret');
    }
    if (m.type === 'scrollIntoView' || m.type === 'iclosed.step_changed') zone.scrollTop = 0;
    if (m.type === 'iclosed.call_scheduled') titre.textContent = 'Votre échange est réservé';
  });
  action.addEventListener('click', function () {
    if (resa.dataset.etat === 'accord') {
      ecrireChoix('accepted');
      cookies.hidden = true;
    }
    charger();
    titre.focus();
  });

  document.addEventListener('click', function (e) {
    var lien = e.target.closest('.js-book');
    if (!lien || !dialogues || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    var cas = lien.closest('.cas-fenetre');
    origineClic = menu.contains(lien) ? $('menu-btn') : cas ? boutonCas : lien;
    if (cas) cas.close();
    if (menu.open) menu.close();
    ouvrir(resa);
    titre.focus();
    if (cadre && resa.dataset.etat === 'pret') return;
    if (lireChoix() === 'refused') {
      etat('accord', 'Vous avez refusé les cookies. L’agenda iClosed peut en déposer pour fonctionner.', 'Afficher l’agenda');
    } else {
      charger();
    }
  });
  resa.addEventListener('close', function () {
    arreter();
    if (cadre && resa.dataset.etat !== 'pret') { cadre.remove(); cadre = null; }
    if (!origineClic) return;
    /* Le bouton fixe peut avoir disparu entre-temps : majBarre() l'a déjà réaffiché si besoin. */
    origineClic.focus({ preventScroll: true });
  });

  /* Un seul bouton plein à l'écran ------------------------------------ */
  var visibles = new Set();
  var heroPasse = false;
  function majBarre() {
    var gene = visibles.size > 0 || !heroPasse || document.querySelector('dialog[open]') || !cookies.hidden;
    barre.hidden = Boolean(gene);
    nav.classList.toggle('discret', visibles.size > 0 || !barre.hidden && getComputedStyle(barre).display !== 'none');
  }
  if ('IntersectionObserver' in window) {
    var heroCta = document.querySelector('.hero [data-cta-main]');
    var suivi = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (x) {
        visibles[x.isIntersecting ? 'add' : 'delete'](x.target);
        if (x.target === heroCta) heroPasse = !x.isIntersecting && x.boundingClientRect.top < 100;
      });
      majBarre();
    }, { rootMargin: '-64px 0px 0px' });
    document.querySelectorAll('[data-cta-main], #reserver, .pied').forEach(function (x) { suivi.observe(x); });

    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      racine.classList.add('anim');
      var dessins = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (x) {
          if (!x.isIntersecting) return;
          x.target.classList.add('vu');
          dessins.unobserve(x.target);
        });
      }, { threshold: .25 });
      document.querySelectorAll('.dessin').forEach(function (x) { dessins.observe(x); });
    }
  }
  var colle = function () { nav.classList.toggle('colle', window.scrollY > 8); };
  window.addEventListener('scroll', colle, { passive: true });
  colle();
})();
