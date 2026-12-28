// Contrôles automatiques de la page. Demande Playwright (absent du dépôt : le site n'a aucune dépendance).
// iClosed est simulé : aucun appel réel, aucune vue comptée dans les statistiques.
// Usage : node tools/verifier.js
const { chromium, devices } = require('playwright');
const servir = require('./serveur');

const PORT = 8790;
const BASE = 'http://localhost:' + PORT;
const AGENDA = 'https://app.iclosed.io/e/matrix/matrix-session-strat-gique';
const TAILLES = [[320, 640], [390, 844], [768, 1024], [1440, 900], [1920, 1080]];
const LEGALES = ['mentions-legales', 'conditions-generales', 'politique-de-confidentialite', 'politique-cookies', 'avertissement-resultats'];
const SIMULE = '<!doctype html><body style="margin:0;height:990px"><button>Continuer</button><script>onload=()=>setTimeout(()=>parent.postMessage({type:"iclosed.widget_height",height:"996px"},"*"),200)</script>';

let echecs = 0;
function verifier(nom, ok, detail) {
  if (!ok) echecs++;
  console.log((ok ? 'OK     ' : 'ÉCHEC  ') + nom + (detail !== undefined ? ' : ' + detail : ''));
}

(async () => {
  const serveur = await servir(PORT);
  const nav = await chromium.launch();

  async function page(options, { choix = 'accepted', agenda = 'ok' } = {}) {
    const ctx = await nav.newContext(options);
    if (choix) await ctx.addInitScript((c) => { try { localStorage.getItem('cookie-choice') || localStorage.setItem('cookie-choice', c); } catch (e) {} }, choix);
    const p = await ctx.newPage();
    p.erreurs = []; p.appels = [];
    p.on('console', (m) => m.type() === 'error' && p.erreurs.push(m.text()));
    p.on('pageerror', (e) => p.erreurs.push(e.message));
    p.on('response', (r) => r.status() > 399 && p.erreurs.push(r.status() + ' ' + r.url()));
    await p.route(/^https:\/\//, (r) => {
      p.appels.push(r.request().url());
      if (agenda === 'ok') return r.fulfill({ contentType: 'text/html', body: SIMULE });
      if (agenda === 'muet') return r.fulfill({ contentType: 'text/html', body: '<p>vide</p>' });
    });
    return p;
  }
  const etat = (p) => p.evaluate(() => document.getElementById('resa').dataset.etat);

  await Promise.all(TAILLES.map(async ([width, height]) => {
    const p = await page({ viewport: { width, height } });
    await p.goto(BASE);
    const cta = await p.locator('.hero .btn').boundingBox();
    const h1 = await p.locator('h1').boundingBox();
    verifier(width + ' titre et bouton visibles sans défiler', h1.y > 0 && cta.y + cta.height <= height, 'bas du bouton ' + Math.round(cta.y + cta.height) + ' / ' + height);
    const r = await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((f) => setTimeout(f, 60)); }
      await new Promise((f) => setTimeout(f, 400));
      return {
        largeur: document.documentElement.scrollWidth,
        hauteur: document.documentElement.scrollHeight,
        cassees: [...document.images].filter((i) => i.getClientRects().length && (!i.complete || !i.naturalWidth)).map((i) => i.src),
        petites: [...document.querySelectorAll('a,button,summary')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height < 24 && !e.closest('p,dd'); }).map((e) => e.textContent.trim()),
      };
    });
    verifier(width + ' aucun débordement', r.largeur <= width, r.largeur + ' px, page de ' + r.hauteur + ' px');
    verifier(width + ' images chargées', !r.cassees.length, r.cassees.join());
    verifier(width + ' cibles tactiles', !r.petites.length, r.petites.join(' | '));
    verifier(width + ' aucun appel externe avant le clic', !p.appels.length, p.appels.join());
    verifier(width + ' console propre', !p.erreurs.length, p.erreurs.join(' | '));
  }));

  { // Structure
    const p = await page({ viewport: { width: 1440, height: 900 } });
    await p.goto(BASE);
    const r = await p.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
      return {
        doubles: ids.filter((x, i) => ids.indexOf(x) !== i),
        ancres: [...document.querySelectorAll('a[href^="#"]')].filter((a) => !document.getElementById(a.getAttribute('href').slice(1))).map((a) => a.outerHTML),
        h1: document.querySelectorAll('h1').length,
        alt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
        dims: [...document.images].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length,
        agendas: [...new Set([...document.querySelectorAll('a[href*="iclosed"]')].map((a) => a.href))],
        cta: document.querySelectorAll('.js-book').length,
        internes: [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.pathname))],
      };
    });
    verifier('identifiants uniques', !r.doubles.length, r.doubles.join());
    verifier('ancres valides', !r.ancres.length, r.ancres.join());
    verifier('un seul h1, images décrites et dimensionnées', r.h1 === 1 && !r.alt && !r.dims);
    verifier('un seul lien iClosed', r.agendas.length === 1 && r.agendas[0] === AGENDA, r.cta + ' boutons');
    const ordre = await p.evaluate(() => [...document.querySelectorAll('main > section')].map((s) => s.id).join(' '));
    verifier('ordre des sections', ordre === 'accueil confiance eya solutions suivi resultats reserver', ordre);
    verifier('anciennes ancres conservées', await p.evaluate(() => ['methode', 'faq', 'dossier-riseup', 'dossier-france-ia', 'dossier-wattlift', 'cookies'].every((i) => document.getElementById(i))));
    const texte = await p.evaluate(() => document.body.textContent);
    verifier('aucune mention interdite', !/45 jours|garantie de résultat|signés|67 %|412|propulsez|révolutionnaire/i.test(texte));
    for (const u of r.internes) verifier('lien ' + u, (await p.request.get(BASE + u)).status() === 200);
  }

  for (const [nom, options] of [['ordinateur', { viewport: { width: 1440, height: 900 } }], ['mobile', devices['iPhone 13']]]) {
    const { defaultBrowserType, ...o } = options;
    const p = await page(o);
    await p.goto(BASE);
    const n = await p.locator('main .js-book').count();
    let bons = 0;
    for (let i = 0; i < n; i++) {
      const b = p.locator('main .js-book').nth(i);
      await b.scrollIntoViewIfNeeded();
      await b.click();
      await p.waitForFunction(() => document.getElementById('resa').dataset.etat === 'pret', null, { timeout: 5000 });
      const verrou = await p.evaluate(() => document.documentElement.classList.contains('verrou'));
      const focus = await p.evaluate(() => document.activeElement.id);
      if (i % 2) await p.keyboard.press('Escape'); else await p.locator('#resa .fermer').click();
      await p.waitForTimeout(80);
      const rendu = await b.evaluate((e) => document.activeElement === e && !document.getElementById('resa').open && !document.documentElement.classList.contains('verrou'));
      if (verrou && focus === 'titre-resa' && rendu) bons++;
    }
    verifier(nom + ' : chaque bouton ouvre, ferme et rend le focus', bons === n, bons + '/' + n);
    verifier(nom + ' : réouverture sans rechargement', p.appels.length === 1, p.appels.length + ' appel');
    await p.locator('main .js-book').first().click();
    await p.waitForTimeout(400); // fin de l'animation d'ouverture
    const m = await p.evaluate(() => { const b = document.getElementById('resa').getBoundingClientRect(); const f = document.querySelector('#resa .fermer').getBoundingClientRect(); const s = document.querySelector('.resa-secours a').getBoundingClientRect(); return { l: b.width, h: b.height, croix: f.right <= innerWidth && f.top >= 0 && f.height >= 44, secours: s.bottom <= innerHeight && s.height >= 24, zone: document.getElementById('resa-cadre').clientHeight }; });
    verifier(nom + ' : fermeture et lien de secours visibles', m.croix && m.secours, m.l + ' × ' + m.h + ', zone de ' + m.zone + ' px');
    if (nom === 'ordinateur') {
      let fuite = false;
      for (let i = 0; i < 8; i++) { await p.keyboard.press('Tab'); fuite = fuite || await p.evaluate(() => !document.getElementById('resa').contains(document.activeElement) && document.activeElement !== document.body); }
      verifier('Tab reste dans la fenêtre', !fuite);
      await p.evaluate(() => postMessage({ type: 'iclosed.call_scheduled' }, '*'));
      await p.waitForTimeout(100);
      verifier('message d’une autre origine ignoré', (await p.locator('#titre-resa').textContent()).endsWith('avec Eya'));
      await p.mouse.click(5, 5);
      verifier('clic sur le fond : ferme', !(await p.evaluate(() => document.getElementById('resa').open)));
    } else {
      await p.keyboard.press('Escape');
      await p.evaluate(() => document.querySelector('.eya-texte').scrollIntoView({ behavior: 'instant' }));
      await p.waitForTimeout(200);
      verifier('mobile : bouton fixe visible après le hero', await p.locator('#barre-cta').isVisible());
      await p.locator('#barre-cta a').click();
      await p.keyboard.press('Escape');
      await p.waitForTimeout(200);
      verifier('mobile : focus rendu au bouton fixe', await p.evaluate(() => document.activeElement.closest('#barre-cta') !== null));
      await p.evaluate(() => document.getElementById('reserver').scrollIntoView({ behavior: 'instant' }));
      await p.waitForTimeout(200);
      verifier('mobile : bouton fixe masqué devant la réservation', !(await p.locator('#barre-cta').isVisible()));
      await p.locator('#menu-btn').click();
      await p.locator('#menu nav a').nth(2).click();
      await p.waitForTimeout(2000);
      const haut = await p.evaluate(() => [document.getElementById('menu').open, Math.round(document.getElementById('resultats').getBoundingClientRect().top)]);
      verifier('mobile : le menu mène à la section', !haut[0] && Math.abs(haut[1]) < 120, haut.join());
      await p.locator('#menu-btn').click();
      await p.locator('#menu .js-book').click();
      verifier('mobile : réservation depuis le menu', await p.evaluate(() => document.getElementById('resa').open && !document.getElementById('menu').open));
    }
    verifier(nom + ' : console propre', !p.erreurs.length, p.erreurs.join(' | '));
  }

  await Promise.all([
    (async () => {
      const p = await page({ viewport: { width: 1440, height: 900 } }, { agenda: 'muet' });
      await p.goto(BASE); await p.locator('.hero .btn').click(); await p.waitForTimeout(3600);
      verifier('agenda bloqué : message et bouton Réessayer', await etat(p) === 'echec' && await p.locator('#resa-afficher').isVisible());
      await p.locator('#resa-afficher').click();
      verifier('Réessayer relance le chargement', await etat(p) === 'charge');
    })(),
    (async () => {
      const p = await page({ viewport: { width: 1440, height: 900 } }, { agenda: 'suspendu' });
      await p.goto(BASE); await p.locator('.hero .btn').click();
      await p.waitForTimeout(6300); const a = await etat(p);
      await p.waitForTimeout(9200); const b = await etat(p);
      verifier('agenda lent à 6 s, échec à 15 s', a === 'lent' && b === 'echec', a + ', ' + b);
    })(),
    (async () => {
      const p = await page({ viewport: { width: 1440, height: 900 } }, { choix: null });
      await p.goto(BASE + '/#cookies');
      await p.locator('[data-cookie="refused"]').click();
      await p.locator('.hero .btn').click(); await p.waitForTimeout(300);
      verifier('cookies refusés : accord demandé avant iClosed', await etat(p) === 'accord' && !p.appels.length);
      await p.locator('#resa-afficher').click(); await p.waitForTimeout(700);
      verifier('accord donné : agenda affiché', await etat(p) === 'pret');
    })(),
    (async () => {
      const p = await page({ viewport: { width: 390, height: 844 } }, { choix: null });
      await p.goto(BASE);
      const c = await p.locator('#cookies').boundingBox(); const b = await p.locator('.hero .btn').boundingBox();
      verifier('mobile : le bandeau cookies ne couvre pas le bouton', b.y + b.height < c.y, 'bandeau de ' + Math.round(c.height) + ' px');
    })(),
    (async () => {
      const p = await page({ viewport: { width: 1440, height: 900 } });
      await p.goto(BASE); await p.locator('.preuve').click(); await p.waitForTimeout(1500);
      verifier('preuve du hero : mène au cas Riseup', await p.evaluate(() => Math.abs(document.getElementById('dossier-riseup').getBoundingClientRect().top) < 200));
      for (const id of ['detail-riseup', 'detail-france-ia', 'detail-wattlift']) {
        const bouton = p.locator('[data-cas="' + id + '"]');
        await bouton.click();
        const ouvert = await p.evaluate((i) => document.getElementById(i).open && document.activeElement.id === 'titre-' + i, id);
        await p.keyboard.press('Escape');
        verifier(id + ' : ouvre, ferme et rend le focus', ouvert && await bouton.evaluate((e) => document.activeElement === e && !document.querySelector('dialog[open]')));
      }
      await p.locator('[data-cas="detail-riseup"]').click();
      await p.locator('#detail-riseup .js-book').click();
      verifier('détail d’un cas : ouvre la réservation', await p.evaluate(() => document.getElementById('resa').open && !document.getElementById('detail-riseup').open));
      await p.keyboard.press('Escape');
      verifier('détail d’un cas : focus rendu après réservation', await p.evaluate(() => document.activeElement.dataset.cas === 'detail-riseup'));
    })(),
    (async () => {
      const p = await page({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
      await p.goto(BASE);
      verifier('sans JavaScript : lien direct', await p.locator('.hero .btn').getAttribute('href') === AGENDA && await p.locator('h1').isVisible());
    })(),
    (async () => {
      const p = await page({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
      await p.goto(BASE);
      verifier('mouvement réduit : rendu complet et fixe', await p.evaluate(() => !document.documentElement.classList.contains('anim') && !document.getAnimations().length));
    })(),
    ...LEGALES.concat('page-inconnue').map(async (n) => {
      const p = await page({ viewport: { width: 390, height: 844 } });
      const r = await p.goto(BASE + (n === 'page-inconnue' ? '/' : '/legal/') + n);
      const attendu = n === 'page-inconnue' ? 404 : 200;
      const l = await p.evaluate(() => document.documentElement.scrollWidth);
      verifier('page ' + n, r.status() === attendu && l <= 390 && p.erreurs.filter((e) => !/404/.test(e)).length === 0, r.status() + ', ' + l + ' px ' + p.erreurs.join(' | '));
    }),
  ]);

  await nav.close();
  serveur.close();
  console.log(echecs ? '\n' + echecs + ' échec(s)' : '\nTous les contrôles passent.');
  process.exit(echecs ? 1 : 0);
})();
