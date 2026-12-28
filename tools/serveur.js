// Sert le site en local avec les en-têtes et les URL propres de vercel.json.
// Usage : node tools/serveur.js [port]
const http = require('http');
const fs = require('fs');
const path = require('path');

const racine = path.join(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(racine, 'vercel.json'), 'utf8'));
// Les fichiers exclus du déploiement renvoient aussi une 404 en local.
const exclus = fs.readFileSync(path.join(racine, '.vercelignore'), 'utf8').split('\n').filter((l) => l && l[0] !== '#')
  .map((l) => new RegExp('^/' + l.replace(/\./g, '\\.').replace(/\*/g, '[^/]*') + '(/|$)'));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

module.exports = (port) => new Promise((ok) => {
  const serveur = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    for (const { source, headers } of config.headers) {
      if (!new RegExp('^' + source + '$').test(url)) continue;
      // upgrade-insecure-requests n'a pas de sens sur http://localhost
      for (const { key, value } of headers) res.setHeader(key, value.replace('; upgrade-insecure-requests', ''));
    }
    const redirection = config.redirects.find((r) => r.source === url);
    if (redirection) { res.writeHead(308, { Location: redirection.destination }); return res.end(); }
    if (url.endsWith('.html')) { res.writeHead(308, { Location: url.replace(/(index)?\.html$/, '') }); return res.end(); }
    let fichier = path.join(racine, url === '/' ? 'index.html' : url);
    if (!fichier.startsWith(racine)) { res.writeHead(403); return res.end(); }
    if (!path.extname(fichier)) fichier += '.html';
    let code = 200;
    if (!fs.existsSync(fichier) || exclus.some((e) => e.test(url))) { code = 404; fichier = path.join(racine, '404.html'); }
    res.writeHead(code, { 'Content-Type': types[path.extname(fichier)] || 'application/octet-stream' });
    fs.createReadStream(fichier).pipe(res);
  });
  serveur.listen(port, () => ok(serveur));
});

if (require.main === module) {
  const port = Number(process.argv[2]) || 8080;
  module.exports(port).then(() => console.log('http://localhost:' + port));
}
