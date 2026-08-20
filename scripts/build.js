/**
 * build.js — copie tous les fichiers nécessaires au déploiement
 * dans le dossier dist/ (prêt à uploader sur Netlify, Vercel, GitHub Pages, etc.)
 *
 * Usage: node scripts/build.js
 * (pas de dépendances : utilise fs natif uniquement)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const FILES = [
  'index.html',
  'styles.css',
  'content.js',
  'illustrations.js',
  'weekly-plan.js',
  'i18n.js',
  'auth.js',
  'app.js',
  'sw.js',
  'manifest.json',
  'icons/icon-192.svg',
  'icons/icon-512.svg',
  'icons/nipponmboa-mark.svg',
  'icons/culture-pattern.svg'
];

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}

FILES.forEach(file => {
  const src = path.join(ROOT, file);
  const dest = path.join(DIST, file);
  const dir = path.dirname(dest);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`  ✓ ${file}`);
});

fs.writeFileSync(path.join(DIST, '_redirects'), '/* /index.html 200\n');

fs.writeFileSync(path.join(DIST, 'netlify.toml'), `[build]
  publish = "."

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "microphone=(), camera=()"
`);

console.log(`\n✅ Build terminé → ${DIST} (${FILES.length} fichiers)`);
console.log('   Déployez ce dossier sur Netlify, Vercel, GitHub Pages, ou tout hébergeur statique.');
