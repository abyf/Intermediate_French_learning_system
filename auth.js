// ============================================================
// Comptes locaux — inscription / connexion.
// Aucun serveur : les comptes sont stockés dans le localStorage
// du navigateur, sur cette machine uniquement. Les mots de passe
// ne sont jamais stockés en clair (hachés avec SHA-256 côté client
// via l'API Web Crypto), mais ceci reste un contrôle d'accès local
// pour une appli d'apprentissage hors ligne, pas une authentification
// de niveau serveur — à ne pas réutiliser pour des données sensibles.
// ============================================================

const USERS_KEY = 'lfa-users';
const SESSION_KEY = 'lfa-session';

function loadUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function normalizeAlias(alias) {
  return alias.trim().toLowerCase();
}

async function hashPassword(password) {
  const enc = new TextEncoder().encode('lfa-local-salt-v1:' + password);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// --------------------------------------------------------
// Journal des testeurs (même Google Sheet que french-learning-system,
// via le même Apps Script Web App, mais enregistré dans Sheet2 pour
// distinguer les testeurs de ce système). Envoi en arrière-plan, non
// bloquant : si le testeur est hors ligne ou que l'envoi échoue,
// l'inscription se poursuit normalement. Le script côté serveur
// ignore déjà les emails en double (par feuille).
// --------------------------------------------------------
const TESTER_LOG_URL = 'https://script.google.com/macros/s/AKfycbx4nzsAkIqEaFcXhTkwEROF8IUM-5pgMv1dlxEKNK8W6U_W_eMuYu61QFRQxhR7l489Hw/exec';

function logTesterInfo(user) {
  try {
    const body = new URLSearchParams({
      prenom: user.firstname,
      email: user.email,
      alias: user.alias,
      sheet: 'sheet2'
    });
    fetch(TESTER_LOG_URL, { method: 'POST', mode: 'no-cors', body }).catch(() => {});
  } catch (e) {
    // Échec silencieux — ne doit jamais bloquer l'inscription.
  }
}

async function registerUser({ firstname, email, alias, password }) {
  const users = loadUsers();
  const normAlias = normalizeAlias(alias);

  if (!firstname || !firstname.trim()) throw new Error('MISSING_FIRSTNAME');
  if (!email || !isValidEmail(email)) throw new Error('INVALID_EMAIL');
  if (!normAlias || normAlias.length < 3) throw new Error('ALIAS_TOO_SHORT');
  if (!password || password.length < 6) throw new Error('PASSWORD_TOO_SHORT');
  if (users.some(u => u.alias === normAlias)) throw new Error('ALIAS_TAKEN');
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) throw new Error('EMAIL_TAKEN');

  const passwordHash = await hashPassword(password);
  const user = { firstname: firstname.trim(), email: email.trim(), alias: normAlias, passwordHash };
  users.push(user);
  saveUsers(users);
  logTesterInfo(user);

  return { firstname: user.firstname, email: user.email, alias: user.alias };
}

async function loginUser(alias, password) {
  const users = loadUsers();
  const normAlias = normalizeAlias(alias);
  const user = users.find(u => u.alias === normAlias);
  if (!user) throw new Error('NOT_FOUND');

  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) throw new Error('BAD_PASSWORD');

  return { firstname: user.firstname, email: user.email, alias: user.alias };
}

function getUserByAlias(alias) {
  const users = loadUsers();
  return users.find(u => u.alias === normalizeAlias(alias));
}

function saveSession(alias) {
  localStorage.setItem(SESSION_KEY, alias);
}

function getSessionAlias() {
  return localStorage.getItem(SESSION_KEY);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
