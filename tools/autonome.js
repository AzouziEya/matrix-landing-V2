// Fabrique une version en un seul fichier de la page d'accueil, pour relecture hors ligne.
// Usage : node tools/autonome.js [sortie.html]
const fs = require('fs');
const path = require('path');

const racine = path.join(__dirname, '..');
const sortie = process.argv[2] || path.join(racine, 'matrix-apercu.html');
const types = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const lire = (url) => fs.readFileSync(path.join(racine, url.split('?')[0]));
const enDonnees = (url) => 'data:' + types[path.extname(url.split('?')[0])] + ';base64,' + lire(url).toString('base64');

const css = lire('/assets/css/site.css').toString().replace(/url\("(\/assets[^"]+)"\)/g, (_, u) => 'url("' + enDonnees(u) + '")');
// iClosed refuse de s'afficher dans une page ouverte depuis le disque (file://) : on le dit tout de suite.
const depart = 'function charger() {\n    arreter();';
const source = lire('/assets/js/site.js').toString();
if (!source.includes(depart)) throw new Error('charger() a changé dans site.js : adapter tools/autonome.js');
const js = source.replace(depart, () => depart + `
    if (location.protocol === 'file:') {
      etat('echec', 'Aperçu hors ligne : l’agenda s’affiche ici une fois la page en ligne. Il s’ouvre dès maintenant avec le lien ci-dessous.');
      return;
    }`);
const html = lire('/index.html').toString()
  .replace(/\s*<link rel="preload"[^>]*>/g, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<meta name="robots" content="noindex">\n  <style>\n' + css + '</style>')
  .replace(/\s*<meta name="robots" content="index, follow">/, '')
  .replace(/\s*<script src="[^"]*"[^>]*><\/script>/, '')
  .replace(/(src|href)="(\/assets\/[^"]+)"/g, (_, a, u) => a + '="' + enDonnees(u) + '"')
  .replace(/href="(\/legal\/[^"]+)"/g, 'href="https://matrix-incubateur.be$1"')
  .replace('</body>', () => '<script>\n' + js + '</script>\n</body>');

fs.writeFileSync(sortie, html);
console.log(sortie + ' : ' + Math.round(html.length / 1024) + ' Ko');
