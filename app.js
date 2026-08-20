// ============================================================
// Français Approfondi — logique de l'application (SPA vanilla JS)
// ============================================================

const app = document.getElementById('app');

let currentUser = null; // { firstname, email, alias }
let authMode = 'login';

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --------------------------------------------------------
// Traduction en ligne — le contenu s'affiche toujours dans la langue
// de l'interface (le français par défaut). Ce bloc ajoute la
// traduction juste en dessous, uniquement si l'apprenant a activé
// "Afficher la traduction" (réglage global, cohérent sur toutes les
// pages, indépendant de la langue de l'interface).
// --------------------------------------------------------
function bilingualBlock(frText, jaText, options) {
  options = options || {};
  const tag = options.tag || 'p';
  const cssClass = options.cssClass || '';
  const prefix = options.prefix || '';
  const primary = loc(frText, jaText);
  const secondary = currentUiLang === 'ja' ? frText : jaText;
  let html = `<${tag} class="${cssClass}">${prefix}${primary}</${tag}>`;
  if (isTranslationVisible()) {
    html += `<${tag} class="${cssClass} inline-translation">${secondary}</${tag}>`;
  }
  return html;
}

// Étiquette japonaise courte (titres, en-têtes) : n'apparaît que si
// "Afficher la traduction" est activé — même règle que bilingualBlock,
// pour un texte court affiché à côté du français plutôt qu'en dessous.
function jaSpan(jaText, cssClass) {
  return isTranslationVisible() ? ` <span class="${cssClass}">${jaText}</span>` : '';
}

// --------------------------------------------------------
// Bannière d'illustration thématique — repère visuel affiché en haut
// des activités et de la carte "aujourd'hui". Purement décoratif :
// renvoie une chaîne vide si aucune illustration n'est associée.
// `idOrWeek` accepte un identifiant de semaine ("w17") ou de contenu
// ("w17v2", "w17r1", "w17g3", "w17rr").
// --------------------------------------------------------
function illustrationBanner(idOrWeek) {
  if (typeof ILLUSTRATIONS === 'undefined' || typeof illustrationCategory !== 'function') return '';
  const category = illustrationCategory(idOrWeek);
  if (!category || !ILLUSTRATIONS[category]) return '';
  return `<div class="illus-banner">${ILLUSTRATIONS[category]}</div>`;
}

// --------------------------------------------------------
// Bouton "Afficher/Masquer la traduction" — placé directement sur
// l'interface de chaque activité/exercice (pas dans la barre de
// navigation ni dans l'en-tête), pour que l'apprenant puisse
// révéler la traduction japonaise exactement là où il en a besoin.
// --------------------------------------------------------
function translationToggleButtonHtml() {
  const visible = isTranslationVisible();
  return `<button type="button" class="translation-toggle-btn ${visible ? 'active' : ''}" data-toggle-translation>${t(visible ? 'hideTranslationToggle' : 'showTranslationToggle')}</button>`;
}

function bindTranslationToggleButtons() {
  document.querySelectorAll('[data-toggle-translation]').forEach(btn => {
    btn.addEventListener('click', () => {
      setTranslationVisible(!isTranslationVisible());
      render();
    });
  });
}

// --------------------------------------------------------
// Sélecteur de vitesse audio (Lent/Normal) — placé directement sur
// les interfaces qui proposent une lecture audio (pas dans la barre
// de navigation ni dans l'en-tête), là où l'apprenant écoute vraiment.
// --------------------------------------------------------
function speedSwitcherHtml() {
  const speed = getAudioSpeed();
  return `
    <div class="speed-switcher">
      <span class="speed-switcher-label">${t('audioSpeedLabel')} :</span>
      <button type="button" class="speed-btn ${speed === 'slow' ? 'active' : ''}" data-speed="slow">${t('speedSlow')}</button>
      <button type="button" class="speed-btn ${speed !== 'slow' ? 'active' : ''}" data-speed="normal">${t('speedNormal')}</button>
    </div>`;
}

function bindSpeedSwitcherButtons() {
  document.querySelectorAll('.speed-btn[data-speed]').forEach(btn => {
    btn.addEventListener('click', () => {
      setAudioSpeed(btn.dataset.speed);
      document.querySelectorAll('.speed-btn[data-speed]').forEach(b => b.classList.toggle('active', b.dataset.speed === btn.dataset.speed));
    });
  });
}

function progressStorageKey() {
  return `lfa-progress-${currentUser.alias}`;
}

// --------------------------------------------------------
// Progression (localStorage, isolée par utilisateur). Utilise des
// accès "paresseux" (lazy) qui créent l'entrée par défaut au premier
// accès, ce qui évite d'avoir à énumérer les ~116 identifiants de
// contenu à chaque chargement.
// --------------------------------------------------------
function loadProgress() {
  const raw = localStorage.getItem(progressStorageKey());
  const data = raw ? JSON.parse(raw) : {};
  if (!data.vocab) data.vocab = {};
  if (!data.vocabTests) data.vocabTests = {};
  if (!data.grammar) data.grammar = {};
  if (!data.reading) data.reading = {};
  if (!data.dictation) data.dictation = {};
  if (data.mode === undefined) data.mode = null; // 'guided' | 'explore' | null
  if (!data.srs) data.srs = {}; // { [setId]: { [wordIndex]: { box, dueDate } } }
  if (!data.weakSpots) data.weakSpots = { vocab: {}, reading: {}, dictation: {} };
  if (!data.writing) data.writing = {}; // { [weekId|'bonus_email']: true }
  if (!data.delf) data.delf = {}; // { month1: true, month2: true }
  if (!data.listening) data.listening = {}; // { [weekId]: { score: {correct,total} } }
  if (!data.activityDates) data.activityDates = {}; // { 'YYYY-MM-DD': true }
  if (data.skipToDay === undefined) data.skipToDay = 0;
  if (typeof data.xp !== 'number') data.xp = 0; // points d'expérience cumulés
  if (!data.xpLog) data.xpLog = {}; // { [clé d'activité]: true } — évite de recompter l'XP déjà attribué
  if (!data.celebrated) data.celebrated = {}; // { [clé de jalon]: true } — évite de rejouer une célébration
  if (data.gamificationInit === undefined) data.gamificationInit = false; // baseline posée au 1er calcul
  if (typeof data.maxStreak !== 'number') data.maxStreak = 0; // plus longue série atteinte (conservée)
  if (!data.dailyXp) data.dailyXp = {}; // { 'YYYY-MM-DD': XP gagné ce jour-là } — pour l'objectif quotidien
  return data;
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function recordActivityToday() {
  if (!progress) return;
  progress.activityDates[todayIso()] = true;
}

function saveProgress() {
  recordActivityToday();
  syncGamification();
  localStorage.setItem(progressStorageKey(), JSON.stringify(progress));
  processCelebrationQueue();
}

let progress = null;

// ============================================================
// Effets sonores — générés à la volée avec l'API Web Audio (aucun
// fichier audio à télécharger, fonctionne hors-ligne). Discrets et
// coupables via le réglage isSoundEnabled().
// ============================================================
let audioCtx = null;

function getAudioContext() {
  if (audioCtx) return audioCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  audioCtx = new AC();
  return audioCtx;
}

// Joue une courte séquence de notes. `notes` = [{ freq, start, dur }].
function playTones(notes, type) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const now = ctx.currentTime;
  notes.forEach(n => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type === 'incorrect' ? 'sawtooth' : 'sine';
    osc.frequency.value = n.freq;
    const t0 = now + n.start;
    const t1 = t0 + n.dur;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.06, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t1 + 0.02);
  });
}

function playSound(kind) {
  switch (kind) {
    case 'correct': return playTones([{ freq: 660, start: 0, dur: 0.12 }, { freq: 880, start: 0.1, dur: 0.16 }], 'correct');
    case 'incorrect': return playTones([{ freq: 220, start: 0, dur: 0.18 }, { freq: 160, start: 0.12, dur: 0.2 }], 'incorrect');
    case 'complete': return playTones([{ freq: 660, start: 0, dur: 0.12 }, { freq: 990, start: 0.12, dur: 0.2 }], 'correct');
    case 'levelup': return playTones([{ freq: 523, start: 0, dur: 0.12 }, { freq: 659, start: 0.11, dur: 0.12 }, { freq: 784, start: 0.22, dur: 0.12 }, { freq: 1047, start: 0.33, dur: 0.26 }], 'correct');
  }
}

function soundToggleHtml() {
  const on = isSoundEnabled();
  return `<button type="button" class="sound-toggle-btn ${on ? 'active' : ''}" data-toggle-sound aria-pressed="${on}">${on ? '🔊' : '🔇'} ${t(on ? 'soundOn' : 'soundOff')}</button>`;
}

function bindSoundToggle() {
  document.querySelectorAll('[data-toggle-sound]').forEach(btn => {
    btn.addEventListener('click', () => {
      setSoundEnabled(!isSoundEnabled());
      if (isSoundEnabled()) playSound('correct'); // aperçu au réactivage
      render();
    });
  });
}

// --------------------------------------------------------
// Thème clair / sombre — appliqué sur <html> via data-theme, pour
// que toutes les surfaces (y compris l'écran de connexion) suivent.
// --------------------------------------------------------
function applyTheme() {
  document.documentElement.setAttribute('data-theme', getTheme());
}

function themeToggleHtml() {
  const dark = getTheme() === 'dark';
  return `<button type="button" class="theme-toggle-btn" data-toggle-theme aria-pressed="${dark}">${dark ? '☀' : '☾'} ${t(dark ? 'themeLight' : 'themeDark')}</button>`;
}

function bindThemeToggle() {
  document.querySelectorAll('[data-toggle-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      applyTheme();
      render();
    });
  });
}

// ============================================================
// Gamification — XP, niveaux et célébrations.
// Tout passe par l'objet `progress` (donc par la même couche de
// stockage que le reste), afin qu'une future synchronisation serveur
// (comptes payants) ne demande qu'un seul point de branchement.
// ============================================================

// Points attribués par type d'activité terminée (attribués une seule
// fois chacun, grâce à progress.xpLog).
const XP_VALUES = {
  vocabKnown: 10, vocabQuiz: 15, vocabTest: 25,
  grammar: 10, reading: 15, dictation: 8,
  listening: 12, writing: 20, delf: 30
};

// Bonus de jalons (jour/semaine/mois terminés en mode guidé).
const XP_MILESTONE = { day: 20, week: 60, month: 120 };

// Coût pour passer du niveau L au niveau L+1 : croît régulièrement.
function xpToReachLevel(level) {
  let total = 0;
  for (let i = 1; i < level; i++) total += 80 + (i - 1) * 40;
  return total;
}

function levelInfo(xp) {
  let level = 1;
  while (xp >= xpToReachLevel(level + 1)) level++;
  const base = xpToReachLevel(level);
  const next = xpToReachLevel(level + 1);
  const into = xp - base;
  const span = next - base;
  return { level, into, span, pct: Math.max(0, Math.min(100, Math.round((into / span) * 100))), title: levelTitle(level) };
}

function levelTitle(level) {
  if (level >= 9) return { fr: 'Expert', ja: 'エキスパート' };
  if (level >= 7) return { fr: 'Avancé', ja: '上級' };
  if (level >= 5) return { fr: 'Intermédiaire avancé', ja: '中上級' };
  if (level >= 3) return { fr: 'Intermédiaire confirmé', ja: '中級' };
  return { fr: 'En route', ja: 'スタート' };
}

// File d'attente des célébrations à afficher (une à la fois).
let pendingCelebrations = [];
let celebrationShowing = false;

// Attribue de l'XP pour chaque activité terminée non encore comptée,
// détecte les montées de niveau et les jalons, et met en file les
// célébrations correspondantes. Idempotent : rien n'est compté deux fois.
function syncGamification() {
  if (!progress) return;
  const firstRun = !progress.gamificationInit;
  const levelBefore = levelInfo(progress.xp).level;

  const today = todayIso();
  const addDailyXp = (amount) => {
    if (firstRun) return; // ne pas attribuer le rattrapage historique à aujourd'hui
    progress.dailyXp[today] = (progress.dailyXp[today] || 0) + amount;
  };
  const grant = (key, amount) => {
    if (progress.xpLog[key]) return;
    progress.xpLog[key] = true;
    progress.xp += amount;
    addDailyXp(amount);
  };

  // --- XP des activités du cœur de programme ---
  Object.keys(VOCAB_SETS).forEach(id => {
    if (isVocabSetAllKnown(id)) grant('vk:' + id, XP_VALUES.vocabKnown);
    if (isVocabQuizDone(id)) grant('vq:' + id, XP_VALUES.vocabQuiz);
  });
  Object.keys(progress.vocabTests).forEach(k => { if (progress.vocabTests[k]) grant('vt:' + k, XP_VALUES.vocabTest); });
  Object.keys(GRAMMAR_POINTS).forEach(id => { if (isGrammarViewed(id)) grant('g:' + id, XP_VALUES.grammar); });
  Object.keys(READING_PASSAGES).forEach(id => { if (readingScoreOf(id)) grant('r:' + id, XP_VALUES.reading); });
  Object.keys(DICTATION_ITEMS).forEach(id => { if (isDictationDone(id)) grant('d:' + id, XP_VALUES.dictation); });

  // --- XP des ressources complémentaires ---
  if (typeof LISTENING_ITEMS !== 'undefined') Object.keys(LISTENING_ITEMS).forEach(w => { if (progress.listening[w] && progress.listening[w].score) grant('l:' + w, XP_VALUES.listening); });
  Object.keys(progress.writing).forEach(k => { if (progress.writing[k]) grant('w:' + k, XP_VALUES.writing); });
  Object.keys(progress.delf).forEach(k => { if (progress.delf[k]) grant('df:' + k, XP_VALUES.delf); });

  // --- Jalons jour / semaine / mois (mode guidé) ---
  const dayMilestones = [];
  if (typeof WEEKLY_PLAN !== 'undefined') {
    WEEKLY_PLAN.forEach(entry => {
      if (isDayComplete(entry)) {
        const key = 'day:' + entry.day;
        if (!progress.celebrated[key]) {
          progress.celebrated[key] = true;
          progress.xp += XP_MILESTONE.day;
          addDailyXp(XP_MILESTONE.day);
          dayMilestones.push(entry);
        }
      }
    });
  }
  const weekMilestones = [];
  const monthMilestones = [];
  if (typeof WEEKS !== 'undefined') {
    WEEKS.forEach(w => {
      const days = WEEKLY_PLAN.filter(d => d.weekId === w.id);
      const weekDone = days.length > 0 && days.every(isDayComplete);
      if (weekDone) {
        const wk = 'week:' + w.id;
        if (!progress.celebrated[wk]) { progress.celebrated[wk] = true; progress.xp += XP_MILESTONE.week; addDailyXp(XP_MILESTONE.week); weekMilestones.push(w); }
      }
    });
    // Mois terminé = les 4 semaines du mois terminées (repéré via la semaine de bilan mensuel)
    WEEKS.filter(w => w.isMonthTest && w.monthWeeks).forEach(w => {
      const monthDone = w.monthWeeks.every(id => {
        const days = WEEKLY_PLAN.filter(d => d.weekId === id);
        return days.length > 0 && days.every(isDayComplete);
      });
      if (monthDone) {
        const mk = 'month:' + w.month;
        if (!progress.celebrated[mk]) { progress.celebrated[mk] = true; progress.xp += XP_MILESTONE.month; addDailyXp(XP_MILESTONE.month); monthMilestones.push(w); }
      }
    });
  }

  // Met à jour la plus longue série atteinte (conservée même si la
  // série en cours se casse), utile pour les succès de régularité.
  const currentStreak = computeStreak();
  if (currentStreak > progress.maxStreak) progress.maxStreak = currentStreak;

  // Succès nouvellement débloqués
  const newAchievements = [];
  achievementBadges().forEach(b => {
    const key = 'ach:' + b.id;
    if (!progress.celebrated[key]) {
      progress.celebrated[key] = true;
      if (!firstRun) newAchievements.push(b);
    }
  });

  const levelAfter = levelInfo(progress.xp).level;

  // Au tout premier calcul (testeurs existants), on pose la baseline
  // sans rejouer de célébrations pour tout le passé déjà accompli.
  if (firstRun) {
    progress.gamificationInit = true;
    return;
  }

  // File des célébrations pour les nouveaux événements uniquement.
  monthMilestones.forEach(w => pendingCelebrations.push({ type: 'month', month: w.month }));
  weekMilestones.forEach(w => pendingCelebrations.push({ type: 'week', weekFr: w.titleFr, weekJa: w.titleJa, week: w.week }));
  dayMilestones.forEach(e => pendingCelebrations.push({ type: 'day', day: e.day + 1 }));
  newAchievements.forEach(b => pendingCelebrations.push({ type: 'badge', labelFr: b.labelFr, labelJa: b.labelJa }));
  if (levelAfter > levelBefore) pendingCelebrations.push({ type: 'level', level: levelAfter });
}

// --------------------------------------------------------
// Superposition de célébration (confettis + message), affichée en
// dehors de #app pour survivre aux re-rendus. Une à la fois.
// --------------------------------------------------------
function processCelebrationQueue() {
  if (celebrationShowing || pendingCelebrations.length === 0) return;
  const cel = pendingCelebrations.shift();
  showCelebration(cel);
}

function celebrationContent(cel) {
  if (cel.type === 'level') {
    const info = levelInfo(progress.xp);
    return {
      badge: '★',
      title: `${t('levelUpTitle')} ${cel.level}`,
      subtitle: loc(info.title.fr, info.title.ja)
    };
  }
  if (cel.type === 'month') {
    return { badge: '🏆', title: t('monthCompleteTitle'), subtitle: `${t('monthLabel')} ${cel.month}` };
  }
  if (cel.type === 'week') {
    return { badge: '🎉', title: t('weekCompleteTitle'), subtitle: `${t('weekLabel')} ${cel.week} — ${loc(cel.weekFr, cel.weekJa)}` };
  }
  if (cel.type === 'badge') {
    return { badge: '★', title: t('badgeUnlockedTitle'), subtitle: loc(cel.labelFr, cel.labelJa) };
  }
  return { badge: '✓', title: t('dayCompleteTitle'), subtitle: `${t('dayLabel')} ${cel.day}` };
}

function showCelebration(cel) {
  celebrationShowing = true;
  playSound(cel.type === 'level' ? 'levelup' : 'complete');
  const { badge, title, subtitle } = celebrationContent(cel);

  const overlay = document.createElement('div');
  overlay.className = 'celebration-overlay';

  const confetti = Array.from({ length: 28 }, () => {
    const left = Math.floor(Math.random() * 100);
    const delay = (Math.random() * 0.6).toFixed(2);
    const dur = (1.4 + Math.random() * 1.2).toFixed(2);
    const colors = ['#0b1f4d', '#2f4a8c', '#b8860b', '#9b1c3f', '#147a41'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    return `<span class="confetti-piece" style="left:${left}%;background:${color};animation-delay:${delay}s;animation-duration:${dur}s;"></span>`;
  }).join('');

  const mascotSvg = (typeof MASCOT !== 'undefined') ? `<div class="celebration-mascot">${MASCOT.cheer}</div>` : '';

  overlay.innerHTML = `
    <div class="celebration-confetti">${confetti}</div>
    <div class="celebration-card">
      ${mascotSvg}
      <div class="celebration-badge">${badge}</div>
      <h2 class="celebration-title">${title}</h2>
      <p class="celebration-subtitle">${subtitle}</p>
      <p class="celebration-xp">${t('xpLabel')}: ${progress.xp}</p>
      <button class="primary-btn celebration-continue">${t('celebrationContinue')}</button>
    </div>`;

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('visible'));

  const close = () => {
    overlay.classList.remove('visible');
    setTimeout(() => {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      celebrationShowing = false;
      processCelebrationQueue(); // enchaîne la célébration suivante s'il y en a
    }, 250);
  };
  overlay.querySelector('.celebration-continue').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
}

// Barre d'XP + niveau, affichée dans l'en-tête du tableau de bord.
function renderXpBar() {
  if (!progress) return '';
  const info = levelInfo(progress.xp);
  return `
    <div class="xp-bar-wrap">
      <div class="xp-bar-top">
        <span class="xp-level-badge">${t('levelLabel')} ${info.level}</span>
        <span class="xp-level-title">${loc(info.title.fr, info.title.ja)}</span>
        <span class="xp-total">${progress.xp} ${t('xpShort')}</span>
      </div>
      <div class="xp-bar-track"><div class="xp-bar-fill" style="width:${info.pct}%"></div></div>
    </div>`;
}

// --------------------------------------------------------
// Mascotte « Pico » — bulle d'encouragement contextuelle sur le
// tableau de bord. Le message s'adapte à la situation (objectif du
// jour atteint, série en cours, ou accueil par défaut).
// --------------------------------------------------------
function mascotMessage() {
  const streak = computeStreak();
  const todayXp = progress ? (progress.dailyXp[todayIso()] || 0) : 0;
  if (todayXp >= DAILY_GOAL_XP) return { pose: 'cheer', key: 'mascotGoalDone' };
  if (streak >= 3) return { pose: 'wave', key: 'mascotStreak' };
  if (todayXp > 0) return { pose: 'think', key: 'mascotKeepGoing' };
  return { pose: 'wave', key: 'mascotWelcome' };
}

function renderMascot() {
  if (typeof MASCOT === 'undefined') return '';
  const m = mascotMessage();
  const streak = computeStreak();
  const msg = t(m.key).replace('{n}', streak);
  return `
    <div class="mascot-row">
      <div class="mascot-figure">${MASCOT[m.pose] || MASCOT.wave}</div>
      <div class="mascot-bubble">${msg}</div>
    </div>`;
}

// Objectif quotidien : ~60 XP par jour (quelques activités, ≈ 15 min).
const DAILY_GOAL_XP = 60;

function renderDailyGoal() {
  if (!progress) return '';
  const todayXp = progress.dailyXp[todayIso()] || 0;
  const pct = Math.max(0, Math.min(100, Math.round((todayXp / DAILY_GOAL_XP) * 100)));
  const reached = todayXp >= DAILY_GOAL_XP;
  return `
    <div class="daily-goal ${reached ? 'daily-goal-reached' : ''}">
      <div class="daily-goal-top">
        <span class="daily-goal-label">${reached ? '✓ ' : ''}${t('dailyGoalTitle')}</span>
        <span class="daily-goal-count">${Math.min(todayXp, DAILY_GOAL_XP)} / ${DAILY_GOAL_XP} ${t('xpShort')}</span>
      </div>
      <div class="daily-goal-track"><div class="daily-goal-fill" style="width:${pct}%"></div></div>
      ${reached ? `<p class="daily-goal-msg">${t('dailyGoalReached')}</p>` : ''}
    </div>`;
}

// Calendrier de régularité — 5 dernières semaines (35 jours), avec
// une intensité selon l'XP gagné chaque jour.
function renderStreakCalendar() {
  if (!progress) return '';
  const DAYS = 35;
  const cells = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() - (DAYS - 1));
  for (let i = 0; i < DAYS; i++) {
    const iso = cursor.toISOString().slice(0, 10);
    const xp = progress.dailyXp[iso] || 0;
    const active = !!progress.activityDates[iso];
    let level = 0;
    if (active || xp > 0) level = xp >= DAILY_GOAL_XP ? 3 : (xp > 0 ? 2 : 1);
    const isToday = iso === todayIso();
    cells.push(`<span class="cal-cell cal-l${level} ${isToday ? 'cal-today' : ''}" title="${iso}${xp ? ' · ' + xp + ' XP' : ''}"></span>`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return `
    <div class="streak-calendar">
      <div class="streak-calendar-head">
        <span class="streak-calendar-title">${t('streakCalendarTitle')}</span>
        <span class="streak-calendar-legend">${t('calendarLess')} <span class="cal-cell cal-l1"></span><span class="cal-cell cal-l2"></span><span class="cal-cell cal-l3"></span> ${t('calendarMore')}</span>
      </div>
      <div class="streak-calendar-grid">${cells.join('')}</div>
    </div>`;
}

// Établit la baseline de gamification à la connexion (calcule l'XP à
// partir de l'état existant) sans afficher de célébration ni marquer
// une activité du jour pour une simple connexion.
function initGamificationBaseline() {
  if (!progress) return;
  syncGamification();
  localStorage.setItem(progressStorageKey(), JSON.stringify(progress));
  pendingCelebrations = [];
}

function vocabProgress(setId) {
  if (!progress.vocab[setId]) progress.vocab[setId] = { known: [], quizDone: false };
  return progress.vocab[setId];
}

function grammarProgress(id) {
  if (!progress.grammar[id]) progress.grammar[id] = { viewed: false };
  return progress.grammar[id];
}

function readingProgress(id) {
  if (!progress.reading[id]) progress.reading[id] = { score: null };
  return progress.reading[id];
}

function dictationProgress(id) {
  if (!progress.dictation[id]) progress.dictation[id] = { done: false };
  return progress.dictation[id];
}

function listeningProgress(weekId) {
  if (!progress.listening[weekId]) progress.listening[weekId] = { score: null };
  return progress.listening[weekId];
}

// --------------------------------------------------------
// Répétition espacée (SRS) — boîte de Leitner à 5 niveaux pour le
// vocabulaire. Alimentée quand un mot est marqué "Je connais" dans
// les cartes-mémoire ; ensuite, la fréquence de révision s'adapte
// selon que le mot est retrouvé facilement ou non.
// --------------------------------------------------------
const LEITNER_INTERVALS_DAYS = [0, 1, 3, 7, 16];

function addDaysIso(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function srsEntry(setId, wordIndex) {
  if (!progress.srs[setId]) progress.srs[setId] = {};
  if (!progress.srs[setId][wordIndex]) {
    progress.srs[setId][wordIndex] = { box: 0, dueDate: todayIso() };
  }
  return progress.srs[setId][wordIndex];
}

function seedSrsIfNeeded(setId, wordIndex) {
  // Appelé quand un mot est marqué "connu" via les cartes-mémoire :
  // l'intègre au cycle de révision espacée s'il n'y est pas déjà.
  if (!progress.srs[setId] || !progress.srs[setId][wordIndex]) {
    srsEntry(setId, wordIndex);
  }
}

function gradeSrs(setId, wordIndex, knew) {
  const entry = srsEntry(setId, wordIndex);
  if (knew) {
    entry.box = Math.min(entry.box + 1, LEITNER_INTERVALS_DAYS.length - 1);
  } else {
    entry.box = 0;
  }
  entry.dueDate = addDaysIso(LEITNER_INTERVALS_DAYS[entry.box]);
  saveProgress();
}

function getAllDueSrsWords() {
  const due = [];
  const today = todayIso();
  Object.keys(progress.srs).forEach(setId => {
    const set = VOCAB_SETS[setId];
    if (!set) return;
    Object.keys(progress.srs[setId]).forEach(idxStr => {
      const entry = progress.srs[setId][idxStr];
      if (entry.dueDate <= today) {
        const idx = Number(idxStr);
        if (set.words[idx]) due.push({ setId, wordIndex: idx, word: set.words[idx] });
      }
    });
  });
  return due;
}

function srsSeededWordCount() {
  return Object.keys(progress.srs).reduce((sum, setId) => sum + Object.keys(progress.srs[setId]).length, 0);
}

// --------------------------------------------------------
// Points à retravailler — journal léger des erreurs récentes.
// --------------------------------------------------------
function recordWeakVocab(setId, wordIndex) {
  progress.weakSpots.vocab[`${setId}:${wordIndex}`] = true;
  saveProgress();
}

function recordWeakReading(id, qIndex) {
  progress.weakSpots.reading[`${id}:${qIndex}`] = true;
  saveProgress();
}

function recordWeakDictation(id) {
  progress.weakSpots.dictation[id] = true;
  saveProgress();
}

function clearWeakSpot(kind, key) {
  delete progress.weakSpots[kind][key];
  saveProgress();
}

function weakSpotCount() {
  return Object.keys(progress.weakSpots.vocab).length +
    Object.keys(progress.weakSpots.reading).length +
    Object.keys(progress.weakSpots.dictation).length;
}

// --------------------------------------------------------
// Série de jours actifs (streak) et badges
// --------------------------------------------------------
function computeStreak() {
  let streak = 0;
  let cursor = new Date();
  // Si aujourd'hui n'a pas encore d'activité, on part d'hier pour ne
  // pas casser une série en cours avant même la fin de la journée.
  if (!progress.activityDates[todayIso()]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const iso = cursor.toISOString().slice(0, 10);
    if (progress.activityDates[iso]) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

// Compte les lectures (et écoutes) réussies sans aucune faute.
function perfectScoreCount() {
  let n = 0;
  Object.keys(progress.reading).forEach(id => {
    const s = progress.reading[id].score;
    if (s && s.total > 0 && s.correct === s.total) n++;
  });
  Object.keys(progress.listening).forEach(w => {
    const s = progress.listening[w].score;
    if (s && s.total > 0 && s.correct === s.total) n++;
  });
  return n;
}

// Vrai si toutes les entrées « cœur de programme » d'une section sont terminées.
function isSectionMastered(kind) {
  if (kind === 'vocab') return Object.keys(VOCAB_SETS).filter(id => !id.startsWith('bv')).every(id => isVocabSetAllKnown(id));
  if (kind === 'grammar') return Object.keys(GRAMMAR_POINTS).filter(id => !id.startsWith('bg')).every(id => isGrammarViewed(id));
  if (kind === 'reading') return Object.keys(READING_PASSAGES).every(id => !!readingScoreOf(id));
  return Object.keys(DICTATION_ITEMS).filter(id => !id.startsWith('bd')).every(id => isDictationDone(id));
}

// Succès (achievements) actuellement débloqués — dérivés de l'état,
// donc toujours cohérents. Chaque succès a un identifiant stable.
function achievementBadges() {
  const list = [];
  const done = (progress.xp > 0) || Object.keys(progress.xpLog).length > 0;
  if (done) list.push({ id: 'firstSteps', labelFr: t('badgeFirstSteps'), labelJa: t('badgeFirstSteps') });

  const ms = progress.maxStreak || 0;
  if (ms >= 7) list.push({ id: 'streak7', labelFr: t('badgeStreak7'), labelJa: t('badgeStreak7') });
  if (ms >= 30) list.push({ id: 'streak30', labelFr: t('badgeStreak30'), labelJa: t('badgeStreak30') });
  if (ms >= 100) list.push({ id: 'streak100', labelFr: t('badgeStreak100'), labelJa: t('badgeStreak100') });

  const perfect = perfectScoreCount();
  if (perfect >= 1) list.push({ id: 'perfect1', labelFr: t('badgePerfectReading'), labelJa: t('badgePerfectReading') });
  if (perfect >= 10) list.push({ id: 'perfect10', labelFr: t('badgePerfect10'), labelJa: t('badgePerfect10') });

  if (isSectionMastered('vocab')) list.push({ id: 'masteryVocab', labelFr: t('badgeMasteryVocab'), labelJa: t('badgeMasteryVocab') });
  if (isSectionMastered('grammar')) list.push({ id: 'masteryGrammar', labelFr: t('badgeMasteryGrammar'), labelJa: t('badgeMasteryGrammar') });
  if (isSectionMastered('reading')) list.push({ id: 'masteryReading', labelFr: t('badgeMasteryReading'), labelJa: t('badgeMasteryReading') });
  if (isSectionMastered('dictation')) list.push({ id: 'masteryDictation', labelFr: t('badgeMasteryDictation'), labelJa: t('badgeMasteryDictation') });

  return list;
}

function getEarnedBadges() {
  const badges = achievementBadges().map(b => ({ labelFr: '★ ' + b.labelFr, labelJa: '★ ' + b.labelJa }));
  WEEKS.forEach(w => {
    const day7 = WEEKLY_PLAN.find(d => d.weekId === w.id && d.dayInWeek === 7);
    if (day7 && isDayComplete(day7)) {
      badges.push({
        labelFr: `${w.isMonthTest ? t('badgeMonthDone') : t('badgeWeekDone')} — ${t('weekLabel')} ${w.week}`,
        labelJa: `${w.isMonthTest ? t('badgeMonthDone') : t('badgeWeekDone')} — ${t('weekLabel')}${w.week}`
      });
    }
  });
  return badges;
}

function isVocabSetAllKnown(setId) {
  const set = VOCAB_SETS[setId];
  const known = vocabProgress(setId).known;
  return set.words.every((_, i) => known.includes(i));
}

// --------------------------------------------------------
// Cloze (texte à trous) — masque le mot cible dans son exemple
// français, pour un quiz de vocabulaire 100 % en français. Gère les
// articles/particules en tête et les formes conjuguées (par radical).
// Renvoie { text, found } ; si le mot est introuvable, l'exemple est
// renvoyé tel quel (repli, l'exercice reste en français).
// --------------------------------------------------------
function blankExampleFr(word) {
  const ex = word.exampleFr || '';
  if (!ex) return { text: '', found: false };
  // Retire les accents en préservant la longueur (index alignés avec ex).
  const deacc = s => s.toLowerCase()
    .replace(/[àâä]/g, 'a').replace(/[éèêë]/g, 'e').replace(/[îï]/g, 'i')
    .replace(/[ôö]/g, 'o').replace(/[ùûü]/g, 'u').replace(/ç/g, 'c');
  const exD = deacc(ex);

  const stripLead = s => s.replace(/^(un |une |le |la |les |l'|des |du |de la |de l'|d'|à |au |aux |se |s'|ne |n')/i, '').trim();
  const clean = s => s.replace(/\([^)]*\)/g, ' ').replace(/[.?!:…]+/g, ' ').replace(/\s+/g, ' ').trim();

  const cands = (word.fr || '').split('/')
    .map(p => stripLead(clean(p)))
    .filter(c => c.length >= 2);
  cands.sort((a, b) => b.length - a.length);

  // 1) Correspondance exacte (insensible aux accents ; longueurs alignées)
  for (const c of cands) {
    const idx = exD.indexOf(deacc(c));
    if (idx >= 0) return { text: ex.slice(0, idx) + '_____' + ex.slice(idx + c.length), found: true };
  }
  // 2) Correspondance par radical, sur le mot de contenu le plus long
  // (gère les conjugaisons et les locutions : faire preuve → preuve).
  for (const c of cands) {
    const toks = c.split(/[\s']/).filter(tok => tok.length >= 5).sort((a, b) => b.length - a.length);
    for (const tok of toks) {
      const stem = deacc(tok).slice(0, Math.max(4, tok.length - 2));
      const re = new RegExp('\\b' + stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-z]*', 'i');
      const m = exD.match(re);
      if (m) { const idx = m.index; return { text: ex.slice(0, idx) + '_____' + ex.slice(idx + m[0].length), found: true }; }
    }
  }
  return { text: ex, found: false };
}

function isVocabQuizDone(setId) {
  return !!vocabProgress(setId).quizDone;
}

function isVocabTestDone(testKey) {
  return !!progress.vocabTests[testKey];
}

function isGrammarViewed(id) {
  return !!grammarProgress(id).viewed;
}

function readingScoreOf(id) {
  return readingProgress(id).score;
}

function isDictationDone(id) {
  return !!dictationProgress(id).done;
}

// --------------------------------------------------------
// Complétion d'une section pour une entrée du programme guidé
// (voir weekly-plan.js pour la forme de `entry`)
// --------------------------------------------------------
function sectionDone(kind, entry) {
  const section = entry[kind];
  if (section.mode === 'test') {
    if (kind === 'vocab') return isVocabTestDone(section.testKey);
    if (kind === 'grammar') return section.ids.every(isGrammarViewed);
    if (kind === 'reading') return !!readingScoreOf(section.id);
    if (kind === 'dictation') return section.ids.every(isDictationDone);
  }
  // learn/extended (nouveau ou approfondissement) vs review/extendedReview
  // (révision) : basé sur l'identifiant unique de la section
  const isReviewLike = section.mode === 'review' || section.mode === 'extendedReview';
  // Vocabulaire terminé si l'apprenant a marqué toutes les cartes comme
  // connues OU s'il a réussi le quiz (la vraie preuve de connaissance) —
  // évite tout blocage si le quiz est fait sans cocher chaque carte.
  if (kind === 'vocab') return isReviewLike ? isVocabQuizDone(section.id) : (isVocabSetAllKnown(section.id) || isVocabQuizDone(section.id));
  if (kind === 'grammar') return isGrammarViewed(section.id);
  if (kind === 'reading') return !!readingScoreOf(section.id);
  if (kind === 'dictation') return isDictationDone(section.id);
}

// --------------------------------------------------------
// Verrouillage du programme guidé : une section ne se débloque que
// lorsque la section précédente de la même journée est terminée,
// et un jour ne se débloque qu'une fois le jour précédent achevé.
// En mode exploration, ou en dehors d'un contexte de jour précis
// (accès direct via l'exploration libre), rien n'est verrouillé.
// --------------------------------------------------------
function isSectionUnlocked(kind, entry) {
  if (!entry) return true;
  if (progress.mode !== 'guided') return true;
  const currentDay = getCurrentDayIndex();
  if (entry.day < currentDay) return true;
  if (entry.day > currentDay) return false;
  const order = ['vocab', 'grammar', 'reading', 'dictation'];
  const idx = order.indexOf(kind);
  for (let i = 0; i < idx; i++) {
    if (!sectionDone(order[i], entry)) return false;
  }
  return true;
}

// Renvoie false (et redirige vers le tableau de bord) si l'apprenant
// tente d'accéder à une section verrouillée du programme guidé.
function enforceDayLock(kind, entry) {
  if (entry && !isSectionUnlocked(kind, entry)) {
    navigate('/dashboard');
    return false;
  }
  return true;
}

function isDayComplete(entry) {
  return ACTIVITY_KINDS.every(a => sectionDone(a.kind, entry));
}

function getCurrentDayIndex() {
  let firstIncomplete = WEEKLY_PLAN.length - 1;
  for (let i = 0; i < WEEKLY_PLAN.length; i++) {
    if (!isDayComplete(WEEKLY_PLAN[i])) { firstIncomplete = i; break; }
  }
  // Le test de niveau peut avoir avancé le point de départ ; on ne
  // revient jamais en arrière par rapport à la progression réelle.
  return Math.min(Math.max(firstIncomplete, progress.skipToDay || 0), WEEKLY_PLAN.length - 1);
}

function overallProgress() {
  const doneCount = WEEKLY_PLAN.filter(isDayComplete).length;
  return Math.round((doneCount / WEEKLY_PLAN.length) * 100);
}

function weekProgress(weekId) {
  const days = WEEKLY_PLAN.filter(d => d.weekId === weekId);
  const doneCount = days.filter(isDayComplete).length;
  return Math.round((doneCount / days.length) * 100);
}

const ACTIVITY_KINDS = [
  { kind: 'vocab', titleKey: 'navVocabulary' },
  { kind: 'grammar', titleKey: 'navGrammar' },
  { kind: 'reading', titleKey: 'navReading' },
  { kind: 'dictation', titleKey: 'navDictation' }
];

function sectionStatusLabel(mode, done) {
  if (done) return t('statusDone');
  if (mode === 'test') return t('statusTest');
  if (mode === 'extended') return t('statusExtended');
  if (mode === 'extendedReview') return t('statusExtendedReview');
  return mode === 'review' ? t('statusReview') : t('statusNew');
}

// --------------------------------------------------------
// Écran de connexion / inscription
// --------------------------------------------------------
const AUTH_ERROR_KEYS = {
  MISSING_FIRSTNAME: 'errorRequired',
  INVALID_EMAIL: 'errorEmailInvalid',
  ALIAS_TOO_SHORT: 'errorAliasTooShort',
  PASSWORD_TOO_SHORT: 'errorPasswordTooShort',
  ALIAS_TAKEN: 'errorAliasTaken',
  EMAIL_TAKEN: 'errorEmailTaken',
  PASSWORD_MISMATCH: 'errorPasswordMismatch',
  NOT_FOUND: 'errorLoginFailed',
  BAD_PASSWORD: 'errorLoginFailed'
};

function authErrorMessage(code) {
  return t(AUTH_ERROR_KEYS[code] || 'errorGeneric');
}

function renderUserBar() {
  const bar = document.getElementById('user-bar');
  if (!bar) return;
  if (!currentUser) {
    bar.innerHTML = '';
    return;
  }
  bar.innerHTML = `
    <span class="welcome-msg">${t('welcomeMsg')} ${escapeHtml(currentUser.firstname)} !</span>
    <span class="user-alias-badge">@${escapeHtml(currentUser.alias)}</span>
    <button class="logout-btn" id="logout-btn">${t('logoutButton')}</button>`;
  document.getElementById('logout-btn').addEventListener('click', logout);
}

function completeLogin(user) {
  currentUser = { firstname: user.firstname, email: user.email, alias: user.alias };
  saveSession(user.alias);
  progress = loadProgress();
  initGamificationBaseline();
  renderUserBar();
  window.location.hash = progress.mode ? '/dashboard' : '/mode-select';
  render();
}

function logout() {
  clearSession();
  currentUser = null;
  progress = null;
  authMode = 'login';
  window.location.hash = '';
  renderUserBar();
  render();
}

function renderAuthScreen(mode) {
  authMode = mode;
  const isLogin = mode === 'login';

  app.innerHTML = `
    <div class="auth-wrap">
      <div class="auth-card">
        <div class="auth-header">
          <h1>${t('appTitle')}</h1>
          <p>${t('appSubtitle')}</p>
        </div>
        <div class="auth-tabs">
          <button class="auth-tab ${isLogin ? 'active' : ''}" data-mode="login">${t('loginTab')}</button>
          <button class="auth-tab ${!isLogin ? 'active' : ''}" data-mode="register">${t('registerTab')}</button>
        </div>
        ${isLogin ? renderLoginFormHtml() : renderRegisterFormHtml()}
      </div>
    </div>`;

  document.querySelectorAll('.auth-tab[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => renderAuthScreen(btn.dataset.mode));
  });

  if (isLogin) bindLoginForm(); else bindRegisterForm();
}

function renderLoginFormHtml() {
  return `
    <form id="login-form" class="auth-form" novalidate>
      <label>${t('aliasLabel')}
        <input type="text" id="login-alias" autocomplete="username" required minlength="3" />
      </label>
      <label>${t('passwordLabel')}
        <input type="password" id="login-password" autocomplete="current-password" required minlength="6" />
      </label>
      <p class="auth-error" id="auth-error" role="alert"></p>
      <button type="submit" class="primary-btn auth-submit">${t('loginButton')}</button>
    </form>`;
}

function renderRegisterFormHtml() {
  return `
    <form id="register-form" class="auth-form" novalidate>
      <label>${t('firstnameLabel')}
        <input type="text" id="reg-firstname" required />
      </label>
      <label>${t('emailLabel')}
        <input type="email" id="reg-email" autocomplete="email" required />
      </label>
      <label>${t('aliasLabel')}
        <input type="text" id="reg-alias" autocomplete="username" required minlength="3" />
      </label>
      <label>${t('passwordLabel')}
        <input type="password" id="reg-password" autocomplete="new-password" required minlength="6" />
      </label>
      <label>${t('confirmPasswordLabel')}
        <input type="password" id="reg-confirm" autocomplete="new-password" required minlength="6" />
      </label>
      <p class="auth-error" id="auth-error" role="alert"></p>
      <button type="submit" class="primary-btn auth-submit">${t('registerButton')}</button>
    </form>`;
}

function bindLoginForm() {
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const alias = document.getElementById('login-alias').value;
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('auth-error');
    errorEl.textContent = '';
    try {
      const user = await loginUser(alias, password);
      completeLogin(user);
    } catch (err) {
      errorEl.textContent = authErrorMessage(err.message);
    }
  });
}

function bindRegisterForm() {
  document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const firstname = document.getElementById('reg-firstname').value;
    const email = document.getElementById('reg-email').value;
    const alias = document.getElementById('reg-alias').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const errorEl = document.getElementById('auth-error');
    errorEl.textContent = '';

    if (password !== confirm) {
      errorEl.textContent = authErrorMessage('PASSWORD_MISMATCH');
      return;
    }
    try {
      const user = await registerUser({ firstname, email, alias, password });
      completeLogin(user);
    } catch (err) {
      errorEl.textContent = authErrorMessage(err.message);
    }
  });
}

// --------------------------------------------------------
// Routage (hash-based)
// --------------------------------------------------------
function parseRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  if (parts.length === 0) return { view: 'dashboard' };
  return { view: parts[0], p1: parts[1], p2: parts[2] };
}

function navigate(path) {
  window.location.hash = path;
}

window.addEventListener('hashchange', render);

function render() {
  updateSessionFooter();
  if (!currentUser) return renderAuthScreen(authMode);
  const route = parseRoute();

  const modeOptionalRoutes = ['mode-select', 'placement'];
  if (!modeOptionalRoutes.includes(route.view) && !progress.mode) {
    return renderModeSelect();
  }

  switch (route.view) {
    case 'mode-select': return renderModeSelect();
    case 'programme': return renderProgramme();
    case 'vocab': return renderVocab(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'vocabquiz': return renderVocabQuiz(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined, 0, 0);
    case 'vocabtest': return renderVocabTest(Number(route.p1), 0, 0);
    case 'grammar': return renderGrammar(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'grammarrecap': return renderGrammarRecap(Number(route.p1));
    case 'reading': return renderReading(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'dictation': return renderDictation([route.p1], route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'dictationrecap': return renderDictationRecap(Number(route.p1));
    case 'discrimination': return renderDiscrimination();
    case 'browse': return renderExploreBrowse(route.p1);
    case 'srs': return renderSrsReview(0, 0);
    case 'weakspots': return renderWeakSpots();
    case 'conjugator': return renderConjugator(route.p1);
    case 'listening': return renderListening(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'writing': return renderWriting(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'delftask': return renderDelfTask(route.p1, route.p2 !== undefined ? Number(route.p2) : undefined);
    case 'links': return renderExternalLinks(route.p1);
    case 'placement': return renderPlacementQuiz(0, {});
    case 'secondary': return renderSecondaryBrowse(route.p1);
    default: return renderDashboard();
  }
}

function setMode(mode) {
  progress.mode = mode;
  saveProgress();
}

// --------------------------------------------------------
// Sélection du mode d'apprentissage (page affichée une fois après
// connexion, et accessible à nouveau via "changer de mode")
// --------------------------------------------------------
function renderModeSelect() {
  const points = ['1', '2', '3', '4', '5'].map(n => `
    <div class="overview-point">
      <h3>${t('overviewPoint' + n + 'Title')}</h3>
      <p>${t('overviewPoint' + n + 'Desc')}</p>
    </div>`).join('');

  app.innerHTML = `
    <section class="overview-card">
      <h1>${t('overviewTitle')}</h1>
      <p class="section-subtitle">${t('overviewIntro')}</p>
      <div class="overview-points">${points}</div>
    </section>

    <section class="section-header">
      <h2>${t('chooseModeTitle')}</h2>
      <p class="section-subtitle">${t('chooseModeIntro')}</p>
    </section>
    <div class="mode-select-grid">
      <button class="mode-card" id="mode-guided">
        <span class="mode-card-title">${t('guidedModeTitle')}</span>
        <span class="mode-card-desc">${t('guidedModeDesc')}</span>
      </button>
      <button class="mode-card" id="mode-explore">
        <span class="mode-card-title">${t('exploreModeTitle')}</span>
        <span class="mode-card-desc">${t('exploreModeDesc')}</span>
      </button>
    </div>`;

  document.getElementById('mode-guided').addEventListener('click', () => { setMode('guided'); navigate('/dashboard'); });
  document.getElementById('mode-explore').addEventListener('click', () => { setMode('explore'); navigate('/dashboard'); });
}

// --------------------------------------------------------
// Barre de navigation commune
// --------------------------------------------------------
function taskGoRoute(kind, entry) {
  const section = entry[kind];
  if (kind === 'vocab') {
    if (section.mode === 'test') return `/vocabtest/${entry.day}`;
    const isReviewLike = section.mode === 'review' || section.mode === 'extendedReview';
    return isReviewLike ? `/vocabquiz/${section.id}/${entry.day}` : `/vocab/${section.id}/${entry.day}`;
  }
  if (kind === 'grammar') {
    if (section.mode === 'test') return `/grammarrecap/${entry.day}`;
    return `/grammar/${section.id}/${entry.day}`;
  }
  if (kind === 'reading') {
    return `/reading/${section.id}/${entry.day}`;
  }
  // dictation
  if (section.mode === 'test') return `/dictationrecap/${entry.day}`;
  return `/dictation/${section.id}/${entry.day}`;
}

// Le programme guidé ne montre volontairement pas de raccourcis pour
// sauter directement entre les sections (Vocabulaire/Grammaire/Lecture/
// Dictée) : la progression se fait uniquement dans l'ordre, via la
// séance guidée. En mode exploration, ces sections restent accessibles
// librement depuis le tableau de bord.
function topNav(dayIndex, activeView) {
  const cls = (view) => `nav-btn${activeView === view ? ' nav-btn-active' : ''}`;
  return `
    <nav class="top-nav">
      <button class="${cls('dashboard')}" data-nav="dashboard">${t('navDashboard')}</button>
      ${progress.mode === 'guided' ? `<button class="${cls('programme')}" data-nav="programme">${t('navProgramme')}</button>` : ''}
      ${progress.mode !== 'guided' ? `<button class="${cls('explore')}" data-nav="explore-hub">${t('navExplore')}</button>` : ''}
    </nav>`;
}

function bindTopNav() {
  document.querySelectorAll('.nav-btn[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      exitSession();
      const view = btn.dataset.nav;
      if (view === 'explore-hub') navigate('/browse/vocab');
      else navigate(`/${view}`);
    });
  });
}

// --------------------------------------------------------
// Icônes de section (petites illustrations SVG) — un repère visuel
// coloré pour chaque type d'activité, plus parlant qu'un simple texte.
// --------------------------------------------------------
function sectionIconSvg(kind) {
  const icons = {
    // Livre (vocabulaire)
    vocab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h9a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h5z"/></svg>',
    // Stylo (grammaire)
    grammar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    // Document (lecture)
    reading: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h2"/></svg>',
    // Onde sonore / écoute (dictée)
    dictation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>'
  };
  return `<span class="breadcrumb-kind-icon">${icons[kind] || ''}</span>`;
}

// --------------------------------------------------------
// En-tête d'activité — section (icône + nom) + contexte semaine/jour
// --------------------------------------------------------
function activityBreadcrumb(kind, entry, done, doneLabel) {
  const meta = ACTIVITY_KINDS.find(a => a.kind === kind);
  const weekLine = entry
    ? `<p class="breadcrumb-stage-line">${t('weekLabel')} ${entry.week} · ${t('dayLabel')} ${entry.day + 1} · ${entry.weekTitleFr}</p>${isTranslationVisible() ? `<p class="stage-title-ja">${entry.weekTitleJa}</p>` : ''}`
    : '';
  return `
    <div class="activity-breadcrumb">
      <div class="breadcrumb-kind-badge kind-${kind}">
        ${sectionIconSvg(kind)}
        <span class="breadcrumb-kind-label">${t(meta.titleKey)}</span>
      </div>
      <div class="breadcrumb-stage-info">${weekLine}</div>
      ${done
        ? `<span class="breadcrumb-status status-badge status-done">✓ ${t('statusDone')}${doneLabel ? ' · ' + doneLabel : ''}</span>`
        : (doneLabel ? `<span class="breadcrumb-status status-badge status-review">${doneLabel}</span>` : '')}
    </div>`;
}

// --------------------------------------------------------
// Séance guidée du jour — fait avancer Vocabulaire → Grammaire →
// Lecture → Dictée dans l'ordre, avec une étape "continuer" claire.
// --------------------------------------------------------
let sessionState = null; // { day, taskIndex, tasks: ['vocab', 'grammar', 'reading', 'dictation'] }

function exitSession() {
  sessionState = null;
}

function goToSessionTask() {
  const entry = WEEKLY_PLAN[sessionState.day];
  const kind = sessionState.tasks[sessionState.taskIndex];
  navigate(taskGoRoute(kind, entry));
}

function startSessionAt(entry, kind) {
  const tasks = ACTIVITY_KINDS.map(a => a.kind);
  const idx = Math.max(0, tasks.indexOf(kind));
  sessionState = { day: entry.day, taskIndex: idx, tasks };
  goToSessionTask();
}

function renderSessionBar() {
  if (!sessionState) return '';
  const entry = WEEKLY_PLAN[sessionState.day];
  const currentKind = sessionState.tasks[sessionState.taskIndex];
  const currentDone = sectionDone(currentKind, entry);
  const isLast = sessionState.taskIndex === sessionState.tasks.length - 1;

  const steps = sessionState.tasks.map((kind, i) => {
    const meta = ACTIVITY_KINDS.find(a => a.kind === kind);
    const done = sectionDone(kind, entry);
    const current = i === sessionState.taskIndex;
    const stateClass = done ? 'session-step-done' : current ? 'session-step-current' : 'session-step-upcoming';
    return `<div class="session-step ${stateClass}">
        ${done ? '<span class="session-step-icon">✓</span>' : ''}
        <span class="session-step-label">${t(meta.titleKey)}</span>
      </div>`;
  }).join('<span class="session-step-arrow">→</span>');

  return `
    <div class="session-bar">
      <div class="session-bar-top">
        <span class="session-bar-title">${t('sessionTitle')} · ${t('dayLabel')} ${entry.day + 1} · ${t('taskLabel')} ${sessionState.taskIndex + 1}/${sessionState.tasks.length}</span>
        <button class="session-exit-btn" id="session-exit-btn">✕ ${t('exitSession')}</button>
      </div>
      <div class="session-steps">${steps}</div>
      ${currentDone ? `
        <div class="session-complete-banner">
          <span>${t('taskCompleteMsg')}</span>
          <button class="primary-btn" id="session-continue-btn">${isLast ? t('finishSession') : t('continueToNext')}</button>
        </div>` : ''}
    </div>`;
}

function bindSessionBar() {
  updateSessionFooter();
  if (!sessionState) return;
  const exitBtn = document.getElementById('session-exit-btn');
  if (exitBtn) exitBtn.addEventListener('click', () => { exitSession(); navigate('/dashboard'); });

  const continueBtn = document.getElementById('session-continue-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      const isLast = sessionState.taskIndex === sessionState.tasks.length - 1;
      if (isLast) {
        exitSession();
        navigate('/dashboard');
      } else {
        sessionState.taskIndex++;
        goToSessionTask();
      }
    });
  }
}

function refreshSessionBar() {
  if (!sessionState) return;
  const container = document.querySelector('.session-bar');
  if (!container) return;
  container.outerHTML = renderSessionBar();
  bindSessionBar();
  updateSessionFooter();
}

// --------------------------------------------------------
// Barre "→ Suivant" collée en bas de l'écran — apparaît dès que
// l'activité en cours d'une séance guidée est terminée, pour que
// l'apprenant sache toujours quoi faire ensuite (un simple clic sur
// la flèche l'emmène à l'étape suivante).
// --------------------------------------------------------
function updateSessionFooter() {
  const footer = document.getElementById('session-footer');
  if (!footer) return;

  const clear = () => { footer.className = 'session-footer'; footer.innerHTML = ''; };

  if (!sessionState) return clear();
  const entry = WEEKLY_PLAN[sessionState.day];
  if (!entry) return clear();

  const currentKind = sessionState.tasks[sessionState.taskIndex];
  if (!sectionDone(currentKind, entry)) return clear();

  const isLast = sessionState.taskIndex === sessionState.tasks.length - 1;
  const nextKind = isLast ? null : sessionState.tasks[sessionState.taskIndex + 1];
  const nextMeta = nextKind ? ACTIVITY_KINDS.find(a => a.kind === nextKind) : null;
  const btnLabel = isLast
    ? t('finishSession')
    : `${t('continueToNext')} · ${t(nextMeta.titleKey)}`;

  footer.className = 'session-footer session-footer-visible';
  footer.innerHTML = `
    <div class="session-footer-inner">
      <span class="session-footer-msg">✓ ${t('taskCompleteMsg')}</span>
      <button class="session-next-btn" id="session-footer-next">
        <span class="session-next-label">${btnLabel}</span>
        <span class="session-next-arrow">→</span>
      </button>
    </div>`;

  document.getElementById('session-footer-next').addEventListener('click', () => {
    if (isLast) {
      exitSession();
      navigate('/dashboard');
    } else {
      sessionState.taskIndex++;
      goToSessionTask();
    }
  });
}

// Le jour suivant n'est accessible, en mode guidé, qu'une fois le jour
// courant entièrement terminé (sinon il resterait verrouillé). En mode
// exploration, la navigation entre jours reste libre.
function isNextDayUnlocked(dayIndex) {
  const next = dayIndex < WEEKLY_PLAN.length - 1 ? WEEKLY_PLAN[dayIndex + 1] : null;
  if (!next) return false;
  if (progress.mode !== 'guided') return true;
  return isDayComplete(WEEKLY_PLAN[dayIndex]);
}

function dayPager(dayIndex) {
  const prev = dayIndex > 0 ? WEEKLY_PLAN[dayIndex - 1] : null;
  const next = dayIndex < WEEKLY_PLAN.length - 1 ? WEEKLY_PLAN[dayIndex + 1] : null;
  const nextUnlocked = isNextDayUnlocked(dayIndex);
  return `
    <div class="stage-pager">
      <button class="pager-btn" id="prev-day" ${prev ? '' : 'disabled'}>&larr; ${t('dayLabel')} ${prev ? prev.day + 1 : ''}</button>
      <button class="pager-btn back-btn" id="back-dashboard">${t('backToDashboard')}</button>
      <button class="pager-btn ${next && !nextUnlocked ? 'pager-hidden' : ''}" id="next-day" ${nextUnlocked ? '' : 'disabled'}>${t('dayLabel')} ${next ? next.day + 1 : ''} &rarr;</button>
    </div>`;
}

function bindDayPager(dayIndex, currentKind) {
  const prev = dayIndex > 0 ? WEEKLY_PLAN[dayIndex - 1] : null;
  const next = dayIndex < WEEKLY_PLAN.length - 1 ? WEEKLY_PLAN[dayIndex + 1] : null;
  const prevBtn = document.getElementById('prev-day');
  const nextBtn = document.getElementById('next-day');
  const backBtn = document.getElementById('back-dashboard');
  if (prevBtn && prev) prevBtn.addEventListener('click', () => { exitSession(); navigate(taskGoRoute(currentKind, prev)); });
  if (nextBtn && next && isNextDayUnlocked(dayIndex)) nextBtn.addEventListener('click', () => { exitSession(); navigate(taskGoRoute(currentKind, next)); });
  if (backBtn) backBtn.addEventListener('click', () => { exitSession(); navigate('/dashboard'); });
}

// --------------------------------------------------------
// Tableau de bord — mode guidé : carte "aujourd'hui"
// --------------------------------------------------------
function taskContentPreview(kind, entry) {
  const section = entry[kind];
  if (kind === 'vocab') {
    if (section.mode === 'test') {
      const totalWords = section.ids.reduce((sum, id) => sum + VOCAB_SETS[id].words.length, 0);
      return `${entry.dayType === 'monthTest' ? t('monthTestQuizTitle') : t('testQuizTitle')} (${totalWords} ${t('wordsLabel')})`;
    }
    return VOCAB_SETS[section.id].titleFr;
  }
  if (kind === 'grammar') {
    if (section.mode === 'test') return section.ids.map(id => GRAMMAR_POINTS[id].titleFr).join(' · ');
    return GRAMMAR_POINTS[section.id].titleFr;
  }
  if (kind === 'reading') {
    return READING_PASSAGES[section.id].titleFr;
  }
  // dictation
  if (section.mode === 'test') return section.ids.map(id => loc(DICTATION_ITEMS[id].hintFr, DICTATION_ITEMS[id].hintJa)).join(' / ');
  return loc(DICTATION_ITEMS[section.id].hintFr, DICTATION_ITEMS[section.id].hintJa);
}

function dayTypeLabel(entry) {
  if (entry.dayType === 'monthTest') return t('monthTestTitle');
  if (entry.dayType === 'weekTest') return t('weekTestTitle');
  if (entry.dayType === 'extended') return t('statusExtended');
  if (entry.dayType === 'extendedReview') return t('statusExtendedReview');
  return entry.dayType === 'review' ? t('statusReview') : t('statusNew');
}

function renderTodayCard(entry) {
  let doneCount = 0;

  const rows = ACTIVITY_KINDS.map(a => {
    const key = a.kind;
    const done = sectionDone(key, entry);
    if (done) doneCount++;
    const mode = entry[key].mode;
    const unlocked = isSectionUnlocked(key, entry);
    const preview = taskContentPreview(key, entry);

    return `
      <div class="today-task ${done ? 'task-done' : ''} ${!unlocked ? 'task-locked' : ''}">
        <div class="today-task-body">
          <div class="today-task-top">
            <span class="today-task-label">${t(a.titleKey)}</span>
            <span class="status-badge status-${done ? 'done' : (unlocked ? mode : 'locked')}">${done ? t('statusDone') : (unlocked ? sectionStatusLabel(mode, false) : t('statusLocked'))}</span>
          </div>
          ${unlocked
            ? `<p class="today-task-extra" title="${escapeHtml(preview)}">${escapeHtml(preview)}</p>`
            : `<p class="today-task-extra locked-note">${t('lockedTaskNote')}</p>`}
        </div>
        ${unlocked ? `<button class="mini-btn today-go-btn" data-go="${key}">${done ? t('reviewButton') : t('goButton')}</button>` : ''}
      </div>`;
  }).join('');

  const pct = Math.round((doneCount / ACTIVITY_KINDS.length) * 100);
  const isTestDay = entry.dayType === 'weekTest' || entry.dayType === 'monthTest';

  return `
    <div class="today-card">
      <div class="today-card-header">
        <h2>${t('todaySession')}</h2>
        <span class="day-pill">${t('dayLabel')} ${entry.day + 1} ${t('dayOf')} ${WEEKLY_PLAN.length}</span>
      </div>
      ${illustrationBanner(entry.weekId)}
      <p class="week-context-line">${t('weekLabel')} ${entry.week} · ${dayTypeLabel(entry)}</p>
      <p class="today-stage-title">${entry.weekTitleFr}${jaSpan(entry.weekTitleJa, 'stage-title-ja')}</p>
      ${isTestDay ? `<p class="mission-banner">${entry.dayType === 'monthTest' ? t('monthTestIntro') : t('weekTestIntro')}</p>` : bilingualBlock(entry.missionFr, entry.missionJa, { cssClass: 'mission-banner' })}
      <div class="today-progress-row">
        <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        <span class="today-progress-count">${doneCount} / ${ACTIVITY_KINDS.length}</span>
      </div>
      <div class="today-tasks">${rows}</div>
      ${isTestDay ? renderBonusActivitiesBlock(entry) : ''}
      <button class="secondary-btn" id="view-full-programme">${t('viewFullProgramme')}</button>
    </div>`;
}

// Activités bonus proposées le jour du bilan (jour 7) : écoute et
// production écrite pour toutes les semaines, épreuve DELF/DALF et
// liens externes en plus pour les bilans mensuels (semaines 4 et 8).
// Non bloquantes : elles n'empêchent pas de valider le jour.
function renderBonusActivitiesBlock(entry) {
  const isMonth = entry.dayType === 'monthTest';
  const writingId = entry.weekId;
  const monthKey = isMonth ? `month${entry.month}` : null;

  const items = [];
  if (LISTENING_ITEMS[entry.weekId]) {
    items.push({ route: `/listening/${entry.weekId}/${entry.day}`, label: t('exploreCardListeningTitle'), done: !!listeningProgress(entry.weekId).score });
  }
  if (WRITING_PROMPTS[writingId]) {
    items.push({ route: `/writing/${writingId}/${entry.day}`, label: t('exploreCardWritingTitle'), done: !!progress.writing[writingId] });
  }
  if (isMonth && DELF_TASKS[monthKey]) {
    items.push({ route: `/delftask/${monthKey}/${entry.day}`, label: t('exploreCardDelfTitle'), done: !!progress.delf[monthKey] });
  }
  if ((EXTERNAL_LINKS[entry.weekId] || []).length) {
    items.push({ route: `/links/${entry.weekId}`, label: t('exploreCardLinksTitle'), done: false });
  }
  if (items.length === 0) return '';

  return `
    <div class="bonus-activities-block">
      <p class="bonus-activities-title">${t('bonusActivitiesLabel')} <span class="optional-tag">${t('optionalLabel')}</span></p>
      <div class="bonus-activities-row">
        ${items.map(i => `<button class="mini-btn bonus-activity-btn ${i.done ? 'bonus-activity-done' : ''}" data-bonus-route="${i.route}">${i.label}${i.done ? ' ✓' : ''}</button>`).join('')}
      </div>
    </div>`;
}

function bindTodayCard(entry) {
  document.querySelectorAll('.today-go-btn[data-go]').forEach(btn => {
    btn.addEventListener('click', () => startSessionAt(entry, btn.dataset.go));
  });
  document.querySelectorAll('.bonus-activity-btn[data-bonus-route]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.bonusRoute));
  });
  const viewPlanBtn = document.getElementById('view-full-programme');
  if (viewPlanBtn) viewPlanBtn.addEventListener('click', () => navigate('/programme'));
}

// --------------------------------------------------------
// Explorer — cartes de section + parcours par semaine (avec bonus)
// --------------------------------------------------------
function activityItemIds(kind) {
  if (kind === 'vocab') return { core: Object.keys(VOCAB_SETS).filter(id => !id.startsWith('bv')), bonus: Object.keys(VOCAB_SETS).filter(id => id.startsWith('bv')) };
  if (kind === 'grammar') return { core: Object.keys(GRAMMAR_POINTS).filter(id => !id.startsWith('bg')), bonus: Object.keys(GRAMMAR_POINTS).filter(id => id.startsWith('bg')) };
  if (kind === 'reading') return { core: Object.keys(READING_PASSAGES), bonus: [] };
  return { core: Object.keys(DICTATION_ITEMS).filter(id => !id.startsWith('bd')), bonus: Object.keys(DICTATION_ITEMS).filter(id => id.startsWith('bd')) };
}

function itemTitle(kind, id) {
  if (kind === 'vocab') return VOCAB_SETS[id].titleFr;
  if (kind === 'grammar') return GRAMMAR_POINTS[id].titleFr;
  if (kind === 'reading') return READING_PASSAGES[id].titleFr;
  return loc(DICTATION_ITEMS[id].hintFr, DICTATION_ITEMS[id].hintJa);
}

function itemTitleJa(kind, id) {
  if (kind === 'vocab') return VOCAB_SETS[id].titleJa;
  if (kind === 'grammar') return GRAMMAR_POINTS[id].titleJa;
  if (kind === 'reading') return READING_PASSAGES[id].titleJa;
  return '';
}

function itemDoneStatus(kind, id) {
  if (kind === 'vocab') { const known = isVocabSetAllKnown(id); const quiz = isVocabQuizDone(id); return { done: known && quiz, label: known && quiz ? '✓' : (known ? '½' : '—') }; }
  if (kind === 'grammar') return { done: isGrammarViewed(id), label: isGrammarViewed(id) ? '✓' : '—' };
  if (kind === 'reading') { const s = readingScoreOf(id); return { done: !!s, label: s ? `${s.correct}/${s.total}` : '—' }; }
  return { done: isDictationDone(id), label: isDictationDone(id) ? '✓' : '—' };
}

function exploreRouteFor(kind, id) {
  if (kind === 'vocab') return `/vocab/${id}`;
  if (kind === 'grammar') return `/grammar/${id}`;
  if (kind === 'reading') return `/reading/${id}`;
  return `/dictation/${id}`;
}

function renderExploreCards() {
  const cards = ACTIVITY_KINDS.map(a => {
    const { core, bonus } = activityItemIds(a.kind);
    const all = core.concat(bonus);
    const doneCount = all.filter(id => itemDoneStatus(a.kind, id).done).length;
    return `
      <button class="explore-card" data-explore="${a.kind}">
        <span class="explore-label">${t(a.titleKey)}</span>
        <span class="explore-count">${doneCount} / ${all.length} ${t('doneLabel')}</span>
      </button>`;
  }).join('');

  const dueCount = getAllDueSrsWords().length;
  const wsCount = weakSpotCount();

  const secondaryCards = [
    { route: '/srs', titleKey: 'exploreCardSrsTitle', descKey: 'exploreCardSrsDesc', count: dueCount },
    { route: '/weakspots', titleKey: 'exploreCardWeakSpotsTitle', descKey: 'exploreCardWeakSpotsDesc', count: wsCount },
    { route: '/conjugator', titleKey: 'exploreCardConjugatorTitle', descKey: 'exploreCardConjugatorDesc', count: null },
    { route: '/secondary/listening', titleKey: 'exploreCardListeningTitle', descKey: 'exploreCardListeningDesc', count: null },
    { route: '/secondary/writing', titleKey: 'exploreCardWritingTitle', descKey: 'exploreCardWritingDesc', count: null },
    { route: '/secondary/delf', titleKey: 'exploreCardDelfTitle', descKey: 'exploreCardDelfDesc', count: null },
    { route: '/links', titleKey: 'exploreCardLinksTitle', descKey: 'exploreCardLinksDesc', count: null },
    { route: '/placement', titleKey: 'exploreCardPlacementTitle', descKey: 'exploreCardPlacementDesc', count: null }
  ].map(c => `
    <button class="explore-card secondary-explore-card" data-route="${c.route}">
      <span class="explore-label">${t(c.titleKey)}</span>
      <span class="explore-count">${t(c.descKey)}${c.count !== null ? ` (${c.count})` : ''}</span>
    </button>`).join('');

  return `
    <section class="section-header">
      <h2>${t('exploreTitle')}</h2>
      <p class="section-subtitle">${t('exploreIntro')}</p>
    </section>
    <div class="explore-grid">${cards}</div>
    <section class="section-header secondary-resources-header">
      <h2>${t('secondaryResourcesTitle')}</h2>
      <p class="section-subtitle">${t('secondaryResourcesIntro')}</p>
    </section>
    <div class="explore-grid secondary-explore-grid">${secondaryCards}</div>`;
}

function bindExploreCards() {
  document.querySelectorAll('.explore-card[data-explore]').forEach(btn => {
    btn.addEventListener('click', () => navigate(`/browse/${btn.dataset.explore}`));
  });
  document.querySelectorAll('.explore-card[data-route]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.route));
  });
}

// --------------------------------------------------------
// Parcours des ressources secondaires par semaine (écoute,
// production écrite, épreuves DELF/DALF)
// --------------------------------------------------------
function renderSecondaryBrowse(kind) {
  let titleKey, rows;

  if (kind === 'writing') {
    titleKey = 'exploreCardWritingTitle';
    rows = WEEKS.filter(w => WRITING_PROMPTS[w.id]).map(w => ({ id: w.id, titleFr: WRITING_PROMPTS[w.id].titleFr, titleJa: WRITING_PROMPTS[w.id].titleJa, weekLabel: `${t('weekTag')}${w.week}`, done: !!progress.writing[w.id], route: `/writing/${w.id}` }))
      .concat([{ id: 'bonus_email', titleFr: WRITING_PROMPTS.bonus_email.titleFr, titleJa: WRITING_PROMPTS.bonus_email.titleJa, weekLabel: t('bonusLabel'), done: !!progress.writing.bonus_email, route: '/writing/bonus_email' }]);
  } else if (kind === 'delf') {
    titleKey = 'exploreCardDelfTitle';
    rows = Object.keys(DELF_TASKS).map(key => ({ id: key, titleFr: DELF_TASKS[key].titleFr, titleJa: DELF_TASKS[key].titleJa, weekLabel: '', done: !!progress.delf[key], route: `/delftask/${key}` }));
  } else {
    // listening
    titleKey = 'exploreCardListeningTitle';
    rows = WEEKS.filter(w => LISTENING_ITEMS[w.id]).map(w => ({ id: w.id, titleFr: LISTENING_ITEMS[w.id].titleFr, titleJa: LISTENING_ITEMS[w.id].titleJa, weekLabel: `${t('weekTag')}${w.week}`, done: !!listeningProgress(w.id).score, route: `/listening/${w.id}` }));
  }

  const rowsHtml = rows.map(r => `
    <button class="activity-row ${r.done ? 'activity-row-done' : ''}" data-route="${r.route}">
      <span class="activity-row-icon">${r.done ? '✓' : '•'}</span>
      <span class="activity-row-text">
        <span class="activity-row-fr">${r.weekLabel ? r.weekLabel + ' — ' : ''}${r.titleFr}</span>
        ${isTranslationVisible() ? `<span class="activity-row-ja">${r.titleJa}</span>` : ''}
      </span>
    </button>`).join('');

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t(titleKey)}</h2>
    </section>
    <button class="secondary-btn plan-back-today" id="back-dashboard-secondary">${t('backToDashboard')}</button>
    ${translationToggleButtonHtml()}
    <div class="activity-row-list activity-row-list-full">${rowsHtml}</div>`;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-secondary').addEventListener('click', () => navigate('/dashboard'));
  document.querySelectorAll('.activity-row[data-route]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.route));
  });
}

function renderExploreBrowse(kind) {
  const meta = ACTIVITY_KINDS.find(a => a.kind === kind) || ACTIVITY_KINDS[0];
  const { core, bonus } = activityItemIds(meta.kind);

  const rowHtml = (id, weekLabel) => {
    const status = itemDoneStatus(meta.kind, id);
    return `
      <button class="activity-row ${status.done ? 'activity-row-done' : ''}" data-route="${exploreRouteFor(meta.kind, id)}">
        <span class="activity-row-icon">${status.done ? '✓' : '•'}</span>
        <span class="activity-row-text">
          <span class="activity-row-fr">${weekLabel ? weekLabel + ' — ' : ''}${itemTitle(meta.kind, id)}</span>
          ${isTranslationVisible() ? `<span class="activity-row-ja">${itemTitleJa(meta.kind, id)}</span>` : ''}
        </span>
        <span class="activity-row-badge ${status.done ? 'badge-done' : ''}">${status.label}</span>
      </button>`;
  };

  let coreHtml;
  if (meta.kind === 'reading') {
    // Regrouper par semaine, avec les textes de synthèse à part
    coreHtml = WEEKS.map(w => {
      const items = [w.readingIds[0], w.readingIds[1], w.readingIds[2]].map(id => rowHtml(id, `${t('weekTag')}${w.week}`)).join('');
      const recap = rowHtml(w.recapReadingId, `${t('weekTag')}${w.week}`);
      return items + recap;
    }).join('');
  } else {
    coreHtml = WEEKS.map(w => {
      const ids = w[meta.kind + 'Ids'];
      return ids.map(id => rowHtml(id, `${t('weekTag')}${w.week}`)).join('');
    }).join('');
  }

  const bonusHtml = bonus.length ? `
    <h3 class="bonus-heading">${t('bonusLabel')}</h3>
    <div class="activity-row-list activity-row-list-full">${bonus.map(id => rowHtml(id)).join('')}</div>` : '';

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t(meta.titleKey)}</h2>
      <p class="section-subtitle">${t('browseIntro')}</p>
    </section>
    <button class="secondary-btn plan-back-today" id="back-dashboard-browse">${t('backToDashboard')}</button>
    ${translationToggleButtonHtml()}
    <div class="activity-row-list activity-row-list-full">${coreHtml}</div>
    ${bonusHtml}
    ${meta.kind === 'dictation' ? `<button class="secondary-btn discrimination-link-btn" id="go-discrimination">${t('discriminationModeTab')}</button>` : ''}
  `;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-browse').addEventListener('click', () => navigate('/dashboard'));
  document.querySelectorAll('.activity-row[data-route]').forEach(btn => {
    btn.addEventListener('click', () => { exitSession(); navigate(btn.dataset.route); });
  });
  const discBtn = document.getElementById('go-discrimination');
  if (discBtn) discBtn.addEventListener('click', () => { exitSession(); navigate('/discrimination'); });
}

// --------------------------------------------------------
// Tableau de bord
// --------------------------------------------------------
function renderStreakAndBadges() {
  const streak = computeStreak();
  const badges = getEarnedBadges();
  return `
    <div class="streak-badges-row">
      <span class="streak-pill">${t('streakLabel')}: ${streak} ${t('streakDays')}</span>
      <div class="badges-row">
        ${badges.length
          ? badges.map(b => `<span class="badge-chip">${escapeHtml(loc(b.labelFr, b.labelJa))}</span>`).join('')
          : `<span class="no-badges-note">${t('noBadgesYet')}</span>`}
      </div>
    </div>`;
}

function renderDashboard() {
  const pct = overallProgress();

  const modeSwitchHtml = `<button class="link-btn mode-switch-link" id="switch-mode-btn">${t('switchMode')}</button>`;
  const streakBadgesHtml = renderStreakAndBadges();

  let bodyHtml;
  if (progress.mode === 'guided') {
    const currentDayIndex = getCurrentDayIndex();
    const todayEntry = WEEKLY_PLAN[currentDayIndex];
    const allDone = currentDayIndex === WEEKLY_PLAN.length - 1 && isDayComplete(todayEntry);
    bodyHtml = `
      <header class="dashboard-header">
        <h1>${t('dashboardWelcome')} <span class="mode-pill">${t('guidedBadge')}</span></h1>
        <p>${t('dashboardIntro')}</p>
        ${renderMascot()}
        ${renderXpBar()}
        ${renderDailyGoal()}
        <div class="overall-progress">
          <span>${t('overallProgress')}: ${pct}%</span>
          <div class="progress-bar-track large"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>
        ${streakBadgesHtml}
        ${renderStreakCalendar()}
        <div class="dashboard-settings">${soundToggleHtml()}${themeToggleHtml()}${modeSwitchHtml}</div>
      </header>
      ${allDone ? `<p class="feedback-correct all-caught-up-banner">${t('allCaughtUp')}</p>` : ''}
      ${translationToggleButtonHtml()}
      ${renderTodayCard(todayEntry)}
    `;
  } else {
    bodyHtml = `
      <header class="dashboard-header">
        <h1>${t('dashboardWelcome')} <span class="mode-pill mode-pill-explore">${t('exploreBadge')}</span></h1>
        <p>${t('dashboardIntro')}</p>
        ${renderMascot()}
        ${renderXpBar()}
        ${renderDailyGoal()}
        ${streakBadgesHtml}
        ${renderStreakCalendar()}
        <div class="dashboard-settings">${soundToggleHtml()}${themeToggleHtml()}${modeSwitchHtml}</div>
      </header>
      ${renderExploreCards()}
    `;
  }

  app.innerHTML = `${topNav(undefined, 'dashboard')}${bodyHtml}`;

  bindTopNav();
  bindTranslationToggleButtons();
  bindSoundToggle();
  bindThemeToggle();
  if (progress.mode === 'guided') bindTodayCard(WEEKLY_PLAN[getCurrentDayIndex()]);
  bindExploreCards();
  const switchBtn = document.getElementById('switch-mode-btn');
  if (switchBtn) switchBtn.addEventListener('click', () => navigate('/mode-select'));
}

// --------------------------------------------------------
// Programme complet (jour 1 → dernier jour, construit dynamiquement à
// partir de WEEKS/WEEKLY_PLAN — le nombre de semaines n'est pas figé ici)
// --------------------------------------------------------
function renderProgramme() {
  const currentDayIndex = getCurrentDayIndex();

  const weeksHtml = WEEKS.map(w => {
    const days = WEEKLY_PLAN.filter(d => d.weekId === w.id);
    const pct = weekProgress(w.id);
    const rows = days.map(entry => {
      const isToday = entry.day === currentDayIndex;
      const isPast = entry.day < currentDayIndex;
      const badges = ACTIVITY_KINDS.map(a => {
        const done = sectionDone(a.kind, entry);
        const mode = entry[a.kind].mode;
        const unlocked = isSectionUnlocked(a.kind, entry);
        const preview = taskContentPreview(a.kind, entry);
        if (!unlocked) {
          return `<span class="plan-badge plan-badge-locked">
            <span class="plan-badge-label">${t(a.titleKey)}</span>
            <span class="plan-badge-status">${t('statusLocked')}</span>
          </span>`;
        }
        return `<button class="plan-badge status-${done ? 'done' : mode}" data-route="${taskGoRoute(a.kind, entry)}" title="${escapeHtml(preview)}">
          <span class="plan-badge-label">${t(a.titleKey)}</span>
          <span class="plan-badge-status">${sectionStatusLabel(mode, done)}</span>
          <span class="plan-badge-preview">${escapeHtml(preview)}</span>
        </button>`;
      }).join('');

      return `
        <div class="plan-day-row ${isToday ? 'plan-day-today' : ''} ${isPast ? 'plan-day-past' : ''}">
          <div class="plan-day-meta">
            <span class="day-pill">${t('dayLabel')} ${entry.day + 1}</span>
            <span class="day-type-tag">${dayTypeLabel(entry)}</span>
          </div>
          <div class="plan-day-badges">${badges}</div>
        </div>`;
    }).join('');

    return `
      <div class="week-block">
        <div class="week-block-header">
          <h3>${t('weekLabel')} ${w.week} — ${w.titleFr}${jaSpan(w.titleJa, 'stage-title-ja')}</h3>
          ${bilingualBlock(w.missionFr, w.missionJa, { cssClass: 'mission-line' })}
          <div class="week-progress-row">
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
            <span class="today-progress-count">${pct}%</span>
          </div>
        </div>
        <div class="plan-day-list">${rows}</div>
      </div>`;
  }).join('');

  app.innerHTML = `
    ${topNav(undefined, 'programme')}
    <section class="section-header">
      <h2>${t('programmeTitle')}</h2>
      <p class="section-subtitle">${t('programmeIntro')}</p>
    </section>
    <button class="secondary-btn plan-back-today" id="back-to-today">${t('backToToday')}</button>
    ${translationToggleButtonHtml()}
    ${weeksHtml}
  `;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-to-today').addEventListener('click', () => navigate('/dashboard'));
  document.querySelectorAll('.plan-badge[data-route]').forEach(btn => {
    btn.addEventListener('click', () => { navigate(btn.dataset.route); });
  });

  const todayRow = document.querySelector('.plan-day-today');
  if (todayRow) todayRow.scrollIntoView({ block: 'center' });
}

// --------------------------------------------------------
// Vocabulaire — cartes retournables + quiz
// --------------------------------------------------------
let flashcardIndex = 0;
let flashcardSessionKey = '';

function renderVocab(setId, day) {
  const set = VOCAB_SETS[setId];
  const entry = day !== undefined && !Number.isNaN(day) ? WEEKLY_PLAN[day] : null;
  if (!enforceDayLock('vocab', entry)) return;

  const sessionKey = setId;
  if (sessionKey !== flashcardSessionKey) {
    flashcardSessionKey = sessionKey;
    flashcardIndex = 0;
  }
  flashcardIndex = Math.min(flashcardIndex, set.words.length - 1);
  const word = set.words[flashcardIndex];
  const vp = vocabProgress(setId);
  const known = vp.known.includes(flashcardIndex);
  const allKnown = isVocabSetAllKnown(setId);
  const showJa = isTranslationVisible();

  app.innerHTML = `
    ${topNav(day, 'vocab')}
    ${renderSessionBar()}
    ${activityBreadcrumb('vocab', entry, allKnown, `${vp.known.length} / ${set.words.length} ${t('wordsLabel')}`)}
    ${illustrationBanner(setId)}
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    <h3 class="content-title">${set.titleFr}${jaSpan(set.titleJa, 'content-title-ja')}</h3>
    <div class="flashcard-wrap">
      <p class="flashcard-counter">${t('cardLabel')} ${flashcardIndex + 1} / ${set.words.length}</p>
      <div class="flashcard ${known ? 'known' : ''}" id="flashcard">
        <p class="flashcard-fr">${word.fr}</p>
        <hr class="flashcard-divider">
        <div class="flashcard-meaning" id="flashcard-meaning">
          <p class="flashcard-example-fr">${word.exampleFr}</p>
          ${showJa ? `
            <p class="flashcard-ja inline-translation">${word.ja}</p>
            <p class="flashcard-example-ja inline-translation">${word.exampleJa}</p>
            ${word.noteFr ? `<p class="flashcard-note inline-translation">${loc(word.noteFr, word.noteJa)}</p>` : ''}
          ` : ''}
        </div>
      </div>
      <div class="flashcard-controls">
        <button class="secondary-btn" id="listen-btn">🔊 ${t('listenButton')}</button>
      </div>
      <div class="flashcard-nav">
        <button class="mini-btn" id="prev-word" ${flashcardIndex === 0 ? 'disabled' : ''}>&larr;</button>
        <button class="know-btn ${known ? 'active' : ''}" id="know-btn">✓ ${t('iKnowIt')}</button>
        <button class="mini-btn" id="next-word" ${flashcardIndex === set.words.length - 1 ? 'disabled' : ''}>&rarr;</button>
      </div>
      <button class="primary-btn quiz-launch" id="quiz-btn">${t('quizButton')}</button>
    </div>
    ${dayPager(day)}
  `;

  bindTopNav();
  bindSessionBar();
  bindDayPager(day, 'vocab');
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();

  const rerender = () => renderVocab(setId, day);

  document.getElementById('listen-btn').addEventListener('click', () => speakFrench(word.fr));
  document.getElementById('prev-word').addEventListener('click', () => { flashcardIndex = Math.max(0, flashcardIndex - 1); rerender(); });
  document.getElementById('next-word').addEventListener('click', () => { flashcardIndex = Math.min(set.words.length - 1, flashcardIndex + 1); rerender(); });
  document.getElementById('know-btn').addEventListener('click', () => {
    const list = vp.known;
    const pos = list.indexOf(flashcardIndex);
    if (pos === -1) { list.push(flashcardIndex); seedSrsIfNeeded(setId, flashcardIndex); } else list.splice(pos, 1);
    saveProgress();
    rerender();
  });
  document.getElementById('quiz-btn').addEventListener('click', () => navigate(`/vocabquiz/${setId}${day !== undefined ? '/' + day : ''}`));
}

function renderVocabQuiz(setId, day, qIndex, scoreCount) {
  const set = VOCAB_SETS[setId];
  const entry = day !== undefined && !Number.isNaN(day) ? WEEKLY_PLAN[day] : null;
  if (!enforceDayLock('vocab', entry)) return;
  const words = set.words;

  if (qIndex >= words.length) {
    vocabProgress(setId).quizDone = true;
    saveProgress();
    app.innerHTML = `
      ${topNav(day, 'vocab')}
      ${renderSessionBar()}
      ${activityBreadcrumb('vocab', entry, true)}
      <div class="quiz-result">
        <h2>${t('score')}: ${scoreCount} / ${words.length}</h2>
        <button class="primary-btn" id="restart-quiz">${t('restartQuiz')}</button>
        <button class="secondary-btn" id="back-to-vocab">${t('navVocabulary')}</button>
      </div>
      ${dayPager(day)}`;
    bindTopNav();
    bindSessionBar();
    bindDayPager(day, 'vocab');
    document.getElementById('restart-quiz').addEventListener('click', () => renderVocabQuiz(setId, day, 0, 0));
    document.getElementById('back-to-vocab').addEventListener('click', () => navigate(`/vocab/${setId}${day !== undefined ? '/' + day : ''}`));
    return;
  }

  const correctWord = words[qIndex];
  const cloze = blankExampleFr(correctWord);
  const distractors = words.filter((_, i) => i !== qIndex).sort(() => Math.random() - 0.5).slice(0, 3).map(w => w.fr);
  const options = [correctWord.fr, ...distractors].sort(() => Math.random() - 0.5);

  app.innerHTML = `
    ${topNav(day, 'vocab')}
    ${renderSessionBar()}
    ${activityBreadcrumb('vocab', entry, false, `${t('quizTitle')} · ${qIndex + 1} / ${words.length}`)}
    ${speedSwitcherHtml()}
    <div class="quiz-question">
      <p class="quiz-prompt">${t('vocabClozePrompt')}</p>
      <p class="quiz-cloze">${cloze.text}</p>
      ${isTranslationVisible() ? `<p class="inline-translation">${correctWord.ja}</p>` : ''}
      <button class="secondary-btn" id="quiz-listen">🔊 ${t('listenButton')}</button>
      <div class="quiz-options">
        ${options.map(opt => `<button class="quiz-option" data-value="${encodeURIComponent(opt)}">${opt}</button>`).join('')}
      </div>
      <p id="quiz-feedback" class="quiz-feedback"></p>
      <button class="primary-btn" id="quiz-next" style="display:none;">${t('nextQuestion')}</button>
    </div>`;

  bindTopNav();
  bindSessionBar();
  bindSpeedSwitcherButtons();
  document.getElementById('quiz-listen').addEventListener('click', () => speakFrench(correctWord.exampleFr));

  let answered = false;
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const chosen = decodeURIComponent(btn.dataset.value);
      const isCorrect = chosen === correctWord.fr;
      document.querySelectorAll('.quiz-option').forEach(b => {
        const val = decodeURIComponent(b.dataset.value);
        if (val === correctWord.fr) b.classList.add('option-correct');
        else if (b === btn) b.classList.add('option-incorrect');
      });
      const feedback = document.getElementById('quiz-feedback');
      feedback.textContent = isCorrect ? t('correct') : `${t('incorrect')} — ${t('correctAnswerWas')} ${correctWord.fr}`;
      feedback.className = 'quiz-feedback ' + (isCorrect ? 'feedback-correct' : 'feedback-incorrect');
      playSound(isCorrect ? 'correct' : 'incorrect');
      if (!isCorrect) recordWeakVocab(setId, qIndex);
      document.getElementById('quiz-next').style.display = 'inline-block';
      document.getElementById('quiz-next').addEventListener('click', () => renderVocabQuiz(setId, day, qIndex + 1, scoreCount + (isCorrect ? 1 : 0)));
    });
  });
}

// --------------------------------------------------------
// Vocabulaire — quiz combiné de bilan (jour 7, hebdo ou mensuel)
// --------------------------------------------------------
function renderVocabTest(day, qIndex, scoreCount) {
  const entry = WEEKLY_PLAN[day];
  if (!enforceDayLock('vocab', entry)) return;
  const setIds = entry.vocab.ids;
  const allWords = setIds.reduce((acc, id) => acc.concat(VOCAB_SETS[id].words.map((w, idx) => Object.assign({ setId: id, wordIndex: idx }, w))), []);
  const isMonth = entry.dayType === 'monthTest';

  if (qIndex >= allWords.length) {
    progress.vocabTests[entry.vocab.testKey] = true;
    saveProgress();
    app.innerHTML = `
      ${topNav(day, 'vocab')}
      ${renderSessionBar()}
      ${activityBreadcrumb('vocab', entry, true)}
      <div class="quiz-result">
        <h2>${t('score')}: ${scoreCount} / ${allWords.length}</h2>
        <button class="primary-btn" id="restart-quiz">${t('restartQuiz')}</button>
      </div>
      ${dayPager(day)}`;
    bindTopNav();
    bindSessionBar();
    bindDayPager(day, 'vocab');
    document.getElementById('restart-quiz').addEventListener('click', () => renderVocabTest(day, 0, 0));
    return;
  }

  const correctWord = allWords[qIndex];
  const cloze = blankExampleFr(correctWord);
  const distractors = allWords.filter((_, i) => i !== qIndex).sort(() => Math.random() - 0.5).slice(0, 3).map(w => w.fr);
  const options = [correctWord.fr, ...distractors].sort(() => Math.random() - 0.5);

  app.innerHTML = `
    ${topNav(day, 'vocab')}
    ${renderSessionBar()}
    ${activityBreadcrumb('vocab', entry, false, `${isMonth ? t('monthTestQuizTitle') : t('testQuizTitle')} · ${qIndex + 1} / ${allWords.length}`)}
    ${speedSwitcherHtml()}
    <div class="quiz-question">
      <p class="quiz-prompt">${t('vocabClozePrompt')}</p>
      <p class="quiz-cloze">${cloze.text}</p>
      ${isTranslationVisible() ? `<p class="inline-translation">${correctWord.ja}</p>` : ''}
      <button class="secondary-btn" id="quiz-listen">🔊 ${t('listenButton')}</button>
      <div class="quiz-options">
        ${options.map(opt => `<button class="quiz-option" data-value="${encodeURIComponent(opt)}">${opt}</button>`).join('')}
      </div>
      <p id="quiz-feedback" class="quiz-feedback"></p>
      <button class="primary-btn" id="quiz-next" style="display:none;">${t('nextQuestion')}</button>
    </div>`;

  bindTopNav();
  bindSessionBar();
  bindSpeedSwitcherButtons();
  document.getElementById('quiz-listen').addEventListener('click', () => speakFrench(correctWord.exampleFr));

  let answered = false;
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const chosen = decodeURIComponent(btn.dataset.value);
      const isCorrect = chosen === correctWord.fr;
      document.querySelectorAll('.quiz-option').forEach(b => {
        const val = decodeURIComponent(b.dataset.value);
        if (val === correctWord.fr) b.classList.add('option-correct');
        else if (b === btn) b.classList.add('option-incorrect');
      });
      const feedback = document.getElementById('quiz-feedback');
      feedback.textContent = isCorrect ? t('correct') : `${t('incorrect')} — ${t('correctAnswerWas')} ${correctWord.fr}`;
      feedback.className = 'quiz-feedback ' + (isCorrect ? 'feedback-correct' : 'feedback-incorrect');
      playSound(isCorrect ? 'correct' : 'incorrect');
      if (!isCorrect) recordWeakVocab(correctWord.setId, correctWord.wordIndex);
      document.getElementById('quiz-next').style.display = 'inline-block';
      document.getElementById('quiz-next').addEventListener('click', () => renderVocabTest(day, qIndex + 1, scoreCount + (isCorrect ? 1 : 0)));
    });
  });
}

// --------------------------------------------------------
// Grammaire
// --------------------------------------------------------
function renderGrammar(id, day) {
  const g = GRAMMAR_POINTS[id];
  const entry = day !== undefined && !Number.isNaN(day) ? WEEKLY_PLAN[day] : null;
  if (!enforceDayLock('grammar', entry)) return;
  const viewed = isGrammarViewed(id);

  const conjugationHtml = g.conjugation ? `
    <div class="grammar-block">
      <h4>${t('conjugationLabel')}</h4>
      <table class="conjugation-table">
        ${g.conjugation.map(c => `<tr><td>${c.pronoun}</td><td>${c.form}</td></tr>`).join('')}
      </table>
    </div>` : '';

  const itemsHtml = g.items ? `
    <div class="grammar-block">
      <table class="conjugation-table">
        ${g.items.map(i => `<tr><td>${i.label}</td><td>${bilingualBlock(i.noteFr, i.noteJa, { tag: 'span' })}</td></tr>`).join('')}
      </table>
    </div>` : '';

  app.innerHTML = `
    ${topNav(day, 'grammar')}
    ${renderSessionBar()}
    ${activityBreadcrumb('grammar', entry, viewed)}
    ${illustrationBanner(id)}
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    <div class="grammar-card">
      <h3 class="content-title">${g.titleFr}${jaSpan(g.titleJa, 'content-title-ja')}</h3>
      ${bilingualBlock(g.explanationFr, g.explanationJa, { cssClass: 'grammar-explanation' })}
      <div class="grammar-block">
        <h4>${t('patternLabel')}</h4>
        ${bilingualBlock(g.patternFr, g.patternJa, { cssClass: 'grammar-pattern' })}
      </div>
      ${conjugationHtml}
      ${itemsHtml}
      <div class="grammar-block">
        <h4>${t('examplesLabel')}</h4>
        <ul class="example-list">
          ${g.examples.map(ex => `
            <li>
              <div class="example-fr">
                <span>${ex.fr}</span>
                <button class="icon-btn" data-speak="${encodeURIComponent(ex.fr)}">🔊</button>
              </div>
              ${isTranslationVisible() ? `<div class="example-ja">${ex.ja}</div>` : ''}
            </li>`).join('')}
        </ul>
      </div>
      <button class="primary-btn ${viewed ? 'active' : ''}" id="mark-viewed-btn">✓ ${t('markAsViewed')}</button>
      <button class="link-btn conjugator-link-btn" id="go-conjugator-btn">${t('exploreCardConjugatorTitle')}</button>
    </div>
    ${dayPager(day)}
  `;

  bindTopNav();
  bindSessionBar();
  bindDayPager(day, 'grammar');
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();
  document.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => speakFrench(decodeURIComponent(btn.dataset.speak)));
  });
  document.getElementById('mark-viewed-btn').addEventListener('click', () => {
    grammarProgress(id).viewed = true;
    saveProgress();
    renderGrammar(id, day);
  });
  document.getElementById('go-conjugator-btn').addEventListener('click', () => navigate('/conjugator'));
}

// --------------------------------------------------------
// Grammaire — bilan (jour 7) : relecture groupée des points de la
// semaine (ou du mois), avec confirmation explicite.
// --------------------------------------------------------
function renderGrammarRecap(day) {
  const entry = WEEKLY_PLAN[day];
  if (!enforceDayLock('grammar', entry)) return;
  const ids = entry.grammar.ids;
  const isMonth = entry.dayType === 'monthTest';
  const allDone = ids.every(isGrammarViewed);

  const cards = ids.map(id => {
    const g = GRAMMAR_POINTS[id];
    const viewed = isGrammarViewed(id);
    return `
      <div class="grammar-card recap-grammar-card">
        <h3 class="content-title">${viewed ? '✓ ' : ''}${g.titleFr}${jaSpan(g.titleJa, 'content-title-ja')}</h3>
        ${bilingualBlock(g.explanationFr, g.explanationJa, { cssClass: 'grammar-explanation' })}
        <div class="grammar-block">
          <h4>${t('patternLabel')}</h4>
          ${bilingualBlock(g.patternFr, g.patternJa, { cssClass: 'grammar-pattern' })}
        </div>
        <div class="grammar-block">
          <h4>${t('examplesLabel')}</h4>
          <ul class="example-list">
            ${g.examples.slice(0, 2).map(ex => `
              <li>
                <div class="example-fr"><span>${ex.fr}</span><button class="icon-btn" data-speak="${encodeURIComponent(ex.fr)}">🔊</button></div>
                ${isTranslationVisible() ? `<div class="example-ja">${ex.ja}</div>` : ''}
              </li>`).join('')}
          </ul>
        </div>
      </div>`;
  }).join('');

  app.innerHTML = `
    ${topNav(day, 'grammar')}
    ${renderSessionBar()}
    ${activityBreadcrumb('grammar', entry, allDone)}
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    <p class="section-subtitle">${isMonth ? t('grammarMonthTestIntro') : t('grammarTestIntro')}</p>
    <div class="recap-grammar-list">${cards}</div>
    <button class="primary-btn ${allDone ? 'active' : ''}" id="mark-all-viewed-btn">✓ ${t('markAllViewed')}</button>
    ${dayPager(day)}
  `;

  bindTopNav();
  bindSessionBar();
  bindDayPager(day, 'grammar');
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();
  document.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => speakFrench(decodeURIComponent(btn.dataset.speak)));
  });
  document.getElementById('mark-all-viewed-btn').addEventListener('click', () => {
    ids.forEach(id => { grammarProgress(id).viewed = true; });
    saveProgress();
    renderGrammarRecap(day);
    refreshSessionBar();
  });
}

// --------------------------------------------------------
// Lecture
// --------------------------------------------------------
let readingAnswers = {};
function renderReading(id, day) {
  const passage = READING_PASSAGES[id];
  const entry = day !== undefined && !Number.isNaN(day) ? WEEKLY_PLAN[day] : null;
  if (!enforceDayLock('reading', entry)) return;
  readingAnswers = {};
  const priorScore = readingScoreOf(id);

  app.innerHTML = `
    ${topNav(day, 'reading')}
    ${renderSessionBar()}
    ${activityBreadcrumb('reading', entry, !!priorScore, priorScore ? `${t('score')}: ${priorScore.correct} / ${priorScore.total}` : null)}
    ${illustrationBanner(id)}
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    <div class="reading-card">
      <h3 class="content-title">${passage.titleFr}${jaSpan(passage.titleJa, 'content-title-ja')}</h3>
      <div class="reading-text-controls">
        <button class="secondary-btn" id="listen-passage">🔊 ${t('listenButton')}</button>
      </div>
      <p class="reading-text-fr">${passage.textFr}</p>
      ${isTranslationVisible() ? `<p class="reading-text-ja">${passage.textJa}</p>` : ''}

      <h3>${t('comprehensionQuestions')}</h3>
      <div id="reading-questions">
        ${passage.questions.map((q, i) => `
          <div class="reading-question">
            ${bilingualBlock(q.questionFr, q.questionJa, { cssClass: 'question-text', prefix: `${i + 1}. ` })}
            <div class="quiz-options">
              ${q.options.map(opt => `<button class="quiz-option" data-qindex="${i}" data-value="${encodeURIComponent(opt)}">${opt}</button>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <button class="primary-btn" id="submit-reading">${t('submitAnswers')}</button>
      <p id="reading-result" class="quiz-feedback"></p>
    </div>
    ${dayPager(day)}
  `;

  bindTopNav();
  bindSessionBar();
  bindDayPager(day, 'reading');
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();
  document.getElementById('listen-passage').addEventListener('click', () => speakFrench(passage.textFr));

  document.querySelectorAll('.reading-question .quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = btn.dataset.qindex;
      readingAnswers[qi] = decodeURIComponent(btn.dataset.value);
      const group = btn.closest('.reading-question').querySelectorAll('.quiz-option');
      group.forEach(b => b.classList.remove('option-selected'));
      btn.classList.add('option-selected');
    });
  });

  document.getElementById('submit-reading').addEventListener('click', () => {
    let correctCount = 0;
    passage.questions.forEach((q, i) => {
      const group = document.querySelectorAll(`.reading-question:nth-child(${i + 1}) .quiz-option`);
      const isCorrect = readingAnswers[i] === q.correctAnswer;
      if (isCorrect) correctCount++; else recordWeakReading(id, i);
      group.forEach(b => {
        const val = decodeURIComponent(b.dataset.value);
        if (val === q.correctAnswer) b.classList.add('option-correct');
        else if (val === readingAnswers[i]) b.classList.add('option-incorrect');
      });
    });
    readingProgress(id).score = { correct: correctCount, total: passage.questions.length };
    playSound(correctCount === passage.questions.length ? 'correct' : 'complete');
    saveProgress();
    const result = document.getElementById('reading-result');
    result.textContent = `${t('score')}: ${correctCount} / ${passage.questions.length}`;
    result.className = 'quiz-feedback ' + (correctCount === passage.questions.length ? 'feedback-correct' : 'feedback-incorrect');
    refreshSessionBar();
  });
}

// --------------------------------------------------------
// Dictée
// --------------------------------------------------------
function normalizeForCompare(str) {
  return str.toLowerCase().replace(/[.,!?;:"']/g, '').replace(/\s+/g, ' ').trim();
}

function wordDiff(expected, typed) {
  const expWords = expected.split(' ');
  const typedWords = normalizeForCompare(typed).split(' ');
  const expNorm = normalizeForCompare(expected).split(' ');
  return expWords.map((word, i) => {
    const ok = typedWords[i] === expNorm[i];
    return `<span class="${ok ? 'diff-correct' : 'diff-incorrect'}">${word}</span>`;
  }).join(' ');
}

// --------------------------------------------------------
// Reconnaissance vocale (expérimental) — "Répéter à voix haute".
// Utilise l'API Web Speech (reconnaissance) si le navigateur la
// prend en charge ; masqué proprement sinon (support inégal selon
// les navigateurs, notamment hors Chrome/Edge).
// --------------------------------------------------------
function speechRecognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function startSpeechRecognition(expectedText, onResult, onListening) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    alert(t('micNotSupported'));
    return;
  }
  const recognition = new Recognition();
  recognition.lang = 'fr-FR';
  recognition.maxAlternatives = 1;
  recognition.interimResults = false;

  if (onListening) onListening();

  recognition.addEventListener('result', (event) => {
    const heard = event.results[0][0].transcript;
    const isCorrect = normalizeForCompare(heard) === normalizeForCompare(expectedText);
    onResult(heard, isCorrect);
  });
  recognition.addEventListener('error', () => {
    onResult('', false);
  });
  try {
    recognition.start();
  } catch (e) {
    alert(t('micNotSupported'));
  }
}

function modeTabsHtml(activeMode) {
  return `
    <div class="mode-tabs">
      <button class="mode-tab ${activeMode === 'dictee' ? 'active' : ''}" data-mode="dictee">${t('dicteeModeTab')}</button>
      <button class="mode-tab ${activeMode === 'discrimination' ? 'active' : ''}" data-mode="discrimination">${t('discriminationModeTab')}</button>
    </div>`;
}

function bindModeTabs(fallbackRoute) {
  document.querySelectorAll('.mode-tab[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.mode === 'dictee') {
        navigate(fallbackRoute);
      } else {
        navigate('/discrimination');
      }
    });
  });
}

let lastDictationRoute = '/browse/dictation';

// `ids` : tableau d'identifiants DICTATION_ITEMS. Un seul élément pour
// une activité normale (jour "nouveau"/"révision"), plusieurs pour un
// bilan (jour 7) regroupant toute la semaine ou tout le mois.
function renderDictation(ids, day) {
  const entry = day !== undefined && !Number.isNaN(day) ? WEEKLY_PLAN[day] : null;
  if (!enforceDayLock('dictation', entry)) return;
  lastDictationRoute = ids.length === 1 ? `/dictation/${ids[0]}${day !== undefined ? '/' + day : ''}` : `/dictationrecap/${day}`;

  const items = ids.map(id => ({ id, ...DICTATION_ITEMS[id], done: isDictationDone(id) }));
  const doneCount = items.filter(i => i.done).length;
  const allDone = doneCount === items.length;
  const isRecap = ids.length > 1;
  const isMonth = entry && entry.dayType === 'monthTest';

  app.innerHTML = `
    ${topNav(day, 'dictation')}
    ${renderSessionBar()}
    ${activityBreadcrumb('dictation', entry, allDone, allDone ? null : `${doneCount} / ${items.length}`)}
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    ${modeTabsHtml('dictee')}
    <p class="section-subtitle">${isRecap ? (isMonth ? t('dictationMonthTestIntro') : t('dictationTestIntro')) : t('dictationInstructions')}</p>
    <div class="dictation-list">
      ${items.map(item => `
        <div class="dictation-card ${item.done ? 'dictation-done' : ''}" data-id="${item.id}">
          <div class="hint-label">${item.done ? `<span class="done-check">✓ ${t('statusDone')}</span> — ` : ''}${bilingualBlock(item.hintFr, item.hintJa, { tag: 'span', prefix: `${t('hintLabel')}: ` })}</div>
          <button class="secondary-btn" data-listen="${item.id}">🔊 ${t('listenButton')}</button>
          ${speechRecognitionSupported() ? `<button class="secondary-btn mic-btn" data-mic="${item.id}">${t('repeatMicButton')}</button>` : ''}
          <input type="text" class="dictation-input" data-input="${item.id}" autocomplete="off" spellcheck="false" placeholder="${t('yourAnswer')}" />
          <button class="primary-btn" data-check="${item.id}">${t('checkDictation')}</button>
          <p class="dictation-feedback" id="feedback-${item.id}">${item.done ? `<span class="feedback-correct">${t('perfect')}</span>` : ''}</p>
          <p class="mic-feedback" id="mic-feedback-${item.id}"></p>
        </div>`).join('')}
    </div>
    ${dayPager(day)}
  `;

  bindTopNav();
  bindSessionBar();
  bindModeTabs(lastDictationRoute);
  bindDayPager(day, 'dictation');
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();

  items.forEach(item => {
    document.querySelector(`[data-listen="${item.id}"]`).addEventListener('click', () => speakFrench(item.textFr));
    const micBtn = document.querySelector(`[data-mic="${item.id}"]`);
    if (micBtn) {
      micBtn.addEventListener('click', () => {
        const micFeedback = document.getElementById(`mic-feedback-${item.id}`);
        startSpeechRecognition(item.textFr, (heard, isCorrect) => {
          micFeedback.innerHTML = `<span class="${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}">${isCorrect ? t('micResultGood') : t('micResultRetry')}</span>` +
            (heard ? `<br><span class="mic-heard">${t('micHeardLabel')} « ${escapeHtml(heard)} »</span>` : '');
        }, () => { micFeedback.textContent = t('micListening'); });
      });
    }
    document.querySelector(`[data-check="${item.id}"]`).addEventListener('click', () => {
      const input = document.querySelector(`[data-input="${item.id}"]`);
      const typed = input.value;
      const isCorrect = normalizeForCompare(typed) === normalizeForCompare(item.textFr);
      const feedback = document.getElementById(`feedback-${item.id}`);
      const card = document.querySelector(`[data-id="${item.id}"]`);
      if (isCorrect) {
        feedback.innerHTML = `<span class="feedback-correct">${t('perfect')}</span>`;
        dictationProgress(item.id).done = true;
        saveProgress();
        playSound('correct');
        card.classList.add('dictation-done');
        card.classList.add('answer-correct-pulse');
        card.addEventListener('animationend', () => card.classList.remove('answer-correct-pulse'), { once: true });
        const hint = card.querySelector('.hint-label');
        if (!hint.querySelector('.done-check')) {
          hint.innerHTML = `<span class="done-check">✓ ${t('statusDone')}</span> — ${bilingualBlock(item.hintFr, item.hintJa, { tag: 'span', prefix: `${t('hintLabel')}: ` })}`;
        }
        refreshSessionBar();
      } else {
        feedback.innerHTML = `<span class="feedback-incorrect">${t('almostCorrect')}</span><br>${wordDiff(item.textFr, typed)}`
          + `<div class="dictation-reveal"><p class="dictation-answer">${t('dictationCorrectLabel')} <strong>${item.textFr}</strong></p>`
          + `<button class="secondary-btn" data-accept="${item.id}">${t('dictationValidateButton')}</button></div>`;
        playSound('incorrect');
        recordWeakDictation(item.id);
        // Anti-blocage : après avoir vu la bonne réponse, l'apprenant
        // peut valider pour ne jamais rester coincé sur une dictée.
        const acceptBtn = feedback.querySelector(`[data-accept="${item.id}"]`);
        if (acceptBtn) acceptBtn.addEventListener('click', () => {
          dictationProgress(item.id).done = true;
          saveProgress();
          card.classList.add('dictation-done');
          feedback.innerHTML = `<span class="feedback-correct">${t('dictationValidatedMsg')}</span>`;
          const hint = card.querySelector('.hint-label');
          if (!hint.querySelector('.done-check')) {
            hint.innerHTML = `<span class="done-check">✓ ${t('statusDone')}</span> — ${bilingualBlock(item.hintFr, item.hintJa, { tag: 'span', prefix: `${t('hintLabel')}: ` })}`;
          }
          refreshSessionBar();
        });
      }
    });
  });
}

function renderDictationRecap(day) {
  const entry = WEEKLY_PLAN[day];
  renderDictation(entry.dictation.ids, day);
}

// --------------------------------------------------------
// Dictée — mode Discrimination (paires minimales / homophones)
// --------------------------------------------------------
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderDiscrimination(qIndex, scoreCount, roundOrder) {
  qIndex = qIndex || 0;
  scoreCount = scoreCount || 0;
  if (!roundOrder) roundOrder = shuffleArray(MINIMAL_PAIRS.map((_, i) => i));

  if (qIndex >= roundOrder.length) {
    app.innerHTML = `
      ${topNav(undefined, 'dictation')}
      ${modeTabsHtml('discrimination')}
      <div class="quiz-result">
        <h2>${t('score')}: ${scoreCount} / ${roundOrder.length}</h2>
        <button class="primary-btn" id="restart-discrimination">${t('restartQuiz')}</button>
      </div>`;
    bindTopNav();
    bindModeTabs(lastDictationRoute);
    document.getElementById('restart-discrimination').addEventListener('click', () => renderDiscrimination(0, 0, shuffleArray(MINIMAL_PAIRS.map((_, i) => i))));
    return;
  }

  const pair = MINIMAL_PAIRS[roundOrder[qIndex]];
  const playWordIsA = Math.random() < 0.5;
  const spokenWord = playWordIsA ? pair.wordA : pair.wordB;

  app.innerHTML = `
    ${topNav(undefined, 'dictation')}
    ${modeTabsHtml('discrimination')}
    <section class="section-header">
      <h2>${t('discriminationModeTab')}</h2>
      <p class="section-subtitle">${t('discriminationInstructions')}</p>
    </section>
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    <div class="quiz-question">
      ${bilingualBlock(pair.contrastFr, pair.contrastJa, { cssClass: 'quiz-prompt', prefix: `${qIndex + 1} / ${roundOrder.length} — ` })}
      <button class="primary-btn" id="play-pair-btn">🔊 ${t('listenButton')}</button>
      <div class="quiz-options discrimination-options">
        <button class="quiz-option discrimination-option" data-choice="A">
          <span class="discrimination-word">${pair.wordA.fr}</span>
          ${isTranslationVisible() ? `<span class="discrimination-meaning">${pair.wordA.ja}</span>` : ''}
        </button>
        <button class="quiz-option discrimination-option" data-choice="B">
          <span class="discrimination-word">${pair.wordB.fr}</span>
          ${isTranslationVisible() ? `<span class="discrimination-meaning">${pair.wordB.ja}</span>` : ''}
        </button>
      </div>
      <p id="discrimination-feedback" class="quiz-feedback"></p>
      <button class="primary-btn" id="discrimination-next" style="display:none;">${t('nextQuestion')}</button>
    </div>`;

  bindTopNav();
  bindModeTabs(lastDictationRoute);
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();

  document.getElementById('play-pair-btn').addEventListener('click', () => speakFrench(spokenWord.fr));

  let answered = false;
  document.querySelectorAll('.discrimination-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const chosenIsA = btn.dataset.choice === 'A';
      const isCorrect = chosenIsA === playWordIsA;
      document.querySelectorAll('.discrimination-option').forEach(b => {
        const bIsA = b.dataset.choice === 'A';
        if (bIsA === playWordIsA) b.classList.add('option-correct');
        else if (b === btn) b.classList.add('option-incorrect');
      });
      const feedback = document.getElementById('discrimination-feedback');
      feedback.textContent = isCorrect ? t('correct') : `${t('incorrect')} — ${t('correctAnswerWas')} ${spokenWord.fr}`;
      feedback.className = 'quiz-feedback ' + (isCorrect ? 'feedback-correct' : 'feedback-incorrect');
      playSound(isCorrect ? 'correct' : 'incorrect');
      document.getElementById('discrimination-next').style.display = 'inline-block';
      document.getElementById('discrimination-next').addEventListener('click', () => renderDiscrimination(qIndex + 1, scoreCount + (isCorrect ? 1 : 0), roundOrder));
    });
  });
}

// --------------------------------------------------------
// Révision intelligente (SRS) — parcourt les mots dus aujourd'hui
// --------------------------------------------------------
function renderSrsReview(idx, correctCount) {
  const due = getAllDueSrsWords();

  if (due.length === 0) {
    app.innerHTML = `
      ${topNav(undefined, 'explore')}
      <section class="section-header">
        <h2>${t('srsTitle')}</h2>
        <p class="section-subtitle">${t('srsIntro')}</p>
      </section>
      <p class="feedback-correct all-caught-up-banner">${t('srsEmptyMessage')}</p>
      <button class="secondary-btn" id="back-dashboard-srs">${t('backToDashboard')}</button>`;
    bindTopNav();
    document.getElementById('back-dashboard-srs').addEventListener('click', () => navigate('/dashboard'));
    return;
  }

  if (idx >= due.length) {
    app.innerHTML = `
      ${topNav(undefined, 'explore')}
      <div class="quiz-result">
        <h2>${t('srsFinished')}</h2>
        <h3>${t('score')}: ${correctCount} / ${due.length}</h3>
        <button class="secondary-btn" id="back-dashboard-srs">${t('backToDashboard')}</button>
      </div>`;
    bindTopNav();
    document.getElementById('back-dashboard-srs').addEventListener('click', () => navigate('/dashboard'));
    return;
  }

  const current = due[idx];
  const pct = Math.round((idx / due.length) * 100);

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('srsTitle')}</h2>
      <p class="section-subtitle">${t('srsProgressLabel')}: ${idx + 1} / ${due.length}</p>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
    </section>
    ${speedSwitcherHtml()}
    <div class="flashcard-wrap">
      <div class="flashcard" id="srs-flashcard">
        <p class="flashcard-fr">${current.word.fr}</p>
        <hr class="flashcard-divider">
        <div class="flashcard-meaning meaning-hidden" id="srs-meaning">
          <p class="flashcard-example-fr">${current.word.exampleFr}</p>
          ${isTranslationVisible() ? `<p class="flashcard-ja inline-translation">${current.word.ja}</p><p class="flashcard-example-ja inline-translation">${current.word.exampleJa}</p>` : ''}
        </div>
      </div>
      <div class="flashcard-controls">
        <button class="secondary-btn" id="srs-listen">🔊 ${t('listenButton')}</button>
        <button class="secondary-btn" id="srs-reveal">${t('showMeaning')}</button>
      </div>
      <div class="flashcard-nav srs-grade-row" id="srs-grade-row" style="display:none;">
        <button class="know-btn" id="srs-did-not-know">${t('srsGradeDidNotKnow')}</button>
        <button class="know-btn active" id="srs-knew">${t('srsGradeKnew')}</button>
      </div>
    </div>`;

  bindTopNav();
  bindSpeedSwitcherButtons();
  document.getElementById('srs-listen').addEventListener('click', () => speakFrench(current.word.fr));
  document.getElementById('srs-reveal').addEventListener('click', () => {
    document.getElementById('srs-meaning').classList.remove('meaning-hidden');
    document.getElementById('srs-grade-row').style.display = 'flex';
  });
  document.getElementById('srs-knew').addEventListener('click', () => {
    gradeSrs(current.setId, current.wordIndex, true);
    renderSrsReview(idx + 1, correctCount + 1);
  });
  document.getElementById('srs-did-not-know').addEventListener('click', () => {
    gradeSrs(current.setId, current.wordIndex, false);
    recordWeakVocab(current.setId, current.wordIndex);
    renderSrsReview(idx + 1, correctCount);
  });
}

// --------------------------------------------------------
// Points à retravailler
// --------------------------------------------------------
function renderWeakSpots() {
  const vocabEntries = Object.keys(progress.weakSpots.vocab).map(key => {
    const [setId, idxStr] = key.split(':');
    const idx = Number(idxStr);
    const set = VOCAB_SETS[setId];
    if (!set || !set.words[idx]) return null;
    return { key, setId, idx, word: set.words[idx] };
  }).filter(Boolean);

  const readingEntries = Object.keys(progress.weakSpots.reading).map(key => {
    const [id, idxStr] = key.split(':');
    const idx = Number(idxStr);
    const passage = READING_PASSAGES[id];
    if (!passage || !passage.questions[idx]) return null;
    return { key, id, idx, question: passage.questions[idx], passageTitle: passage.titleFr };
  }).filter(Boolean);

  const dictationEntries = Object.keys(progress.weakSpots.dictation).map(id => {
    const item = DICTATION_ITEMS[id];
    if (!item) return null;
    return { key: id, id, item };
  }).filter(Boolean);

  const isEmpty = vocabEntries.length === 0 && readingEntries.length === 0 && dictationEntries.length === 0;

  const vocabHtml = vocabEntries.length ? `
    <h3 class="bonus-heading">${t('weakSpotsVocabLabel')}</h3>
    <div class="activity-row-list activity-row-list-full">
      ${vocabEntries.map(e => `
        <div class="activity-row weak-spot-row">
          <span class="activity-row-text">
            <span class="activity-row-fr">${e.word.fr}</span>
            ${isTranslationVisible() ? `<span class="activity-row-ja">${e.word.ja}</span>` : ''}
          </span>
          <button class="mini-btn" data-retry="/vocab/${e.setId}">${t('retryButton')}</button>
          <button class="icon-btn" data-dismiss-kind="vocab" data-dismiss-key="${e.key}">✓</button>
        </div>`).join('')}
    </div>` : '';

  const readingHtml = readingEntries.length ? `
    <h3 class="bonus-heading">${t('weakSpotsReadingLabel')}</h3>
    <div class="activity-row-list activity-row-list-full">
      ${readingEntries.map(e => `
        <div class="activity-row weak-spot-row">
          <span class="activity-row-text">
            <span class="activity-row-fr">${e.passageTitle}</span>
            ${isTranslationVisible() ? `<span class="activity-row-ja">${loc(e.question.questionFr, e.question.questionJa)}</span>` : ''}
          </span>
          <button class="mini-btn" data-retry="/reading/${e.id}">${t('retryButton')}</button>
          <button class="icon-btn" data-dismiss-kind="reading" data-dismiss-key="${e.key}">✓</button>
        </div>`).join('')}
    </div>` : '';

  const dictationHtml = dictationEntries.length ? `
    <h3 class="bonus-heading">${t('weakSpotsDictationLabel')}</h3>
    <div class="activity-row-list activity-row-list-full">
      ${dictationEntries.map(e => `
        <div class="activity-row weak-spot-row">
          <span class="activity-row-text">
            <span class="activity-row-fr">${loc(e.item.hintFr, e.item.hintJa)}</span>
          </span>
          <button class="mini-btn" data-retry="/dictation/${e.id}">${t('retryButton')}</button>
          <button class="icon-btn" data-dismiss-kind="dictation" data-dismiss-key="${e.key}">✓</button>
        </div>`).join('')}
    </div>` : '';

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('weakSpotsTitle')}</h2>
      <p class="section-subtitle">${t('weakSpotsIntro')}</p>
    </section>
    <button class="secondary-btn plan-back-today" id="back-dashboard-ws">${t('backToDashboard')}</button>
    ${isEmpty ? '' : translationToggleButtonHtml()}
    ${isEmpty ? `<p class="feedback-correct all-caught-up-banner">${t('weakSpotsEmptyMessage')}</p>` : vocabHtml + readingHtml + dictationHtml}
  `;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-ws').addEventListener('click', () => navigate('/dashboard'));
  document.querySelectorAll('[data-retry]').forEach(btn => {
    btn.addEventListener('click', () => { exitSession(); navigate(btn.dataset.retry); });
  });
  document.querySelectorAll('[data-dismiss-kind]').forEach(btn => {
    btn.addEventListener('click', () => {
      clearWeakSpot(btn.dataset.dismissKind, btn.dataset.dismissKey);
      renderWeakSpots();
    });
  });
}

// --------------------------------------------------------
// Conjugueur
// --------------------------------------------------------
function elideJe(form) {
  return /^[aeiouhéèêàâîïôû]/i.test(form) ? `j'${form}` : `je ${form}`;
}

function renderConjugator(verbId) {
  const id = verbId && VERB_CONJUGATIONS[verbId] ? verbId : 'etre';
  const full = buildFullConjugation(id);

  const tenseBlock = (labelKey, forms) => `
    <div class="grammar-block conjugator-block">
      <h4>${t(labelKey)}</h4>
      <table class="conjugation-table">
        ${forms.map((f, i) => `<tr><td>${i === 0 ? elideJe(f) : `${PRONOUNS[i]} ${f}`}</td></tr>`).join('')}
      </table>
    </div>`;

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('conjugatorTitle')}</h2>
      <p class="section-subtitle">${t('conjugatorIntro')}</p>
    </section>
    <button class="secondary-btn plan-back-today" id="back-dashboard-conj">${t('backToDashboard')}</button>
    ${translationToggleButtonHtml()}
    <label class="conjugator-select-label">${t('conjugatorSelectLabel')}
      <select id="verb-select" class="conjugator-select">
        ${Object.keys(VERB_CONJUGATIONS).map(vId => `<option value="${vId}" ${vId === id ? 'selected' : ''}>${VERB_CONJUGATIONS[vId].infinitive}${isTranslationVisible() ? ` — ${VERB_CONJUGATIONS[vId].infinitiveJa}` : ''}</option>`).join('')}
      </select>
    </label>
    <div class="grammar-card">
      <h3 class="content-title">${full.infinitive}${isTranslationVisible() ? ` <span class="content-title-ja">${full.infinitiveJa}</span>` : ''}</h3>
      <p class="section-subtitle">${t('conjugatorAuxiliaryLabel')}: <strong>${full.auxiliary}</strong> &nbsp;·&nbsp; ${t('conjugatorParticipleLabel')}: <strong>${full.participlePast}</strong></p>
      <div class="conjugator-grid">
        ${tenseBlock('tensePresent', full.present)}
        ${tenseBlock('tenseImparfait', full.imparfait)}
        ${tenseBlock('tenseFutur', full.futur)}
        ${tenseBlock('tenseConditionnelPresent', full.conditionnelPresent)}
        ${tenseBlock('tenseSubjonctifPresent', full.subjonctifPresent)}
      </div>
      <p class="section-subtitle">${t('conjugatorComposedNote')}</p>
      <div class="conjugator-grid">
        ${tenseBlock('tensePasseCompose', full.passeCompose)}
        ${tenseBlock('tensePlusQueParfait', full.plusQueParfait)}
        ${tenseBlock('tenseFuturAnterieur', full.futurAnterieur)}
        ${tenseBlock('tenseSubjonctifPasse', full.subjonctifPasse)}
      </div>
    </div>`;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-conj').addEventListener('click', () => navigate('/dashboard'));
  document.getElementById('verb-select').addEventListener('change', (e) => navigate(`/conjugator/${e.target.value}`));
}

// --------------------------------------------------------
// Écoute — compréhension orale (texte caché jusqu'à réponse/révélation)
// --------------------------------------------------------
let listeningRevealed = {};
let listeningAnswers = {};

function renderListening(weekId, day) {
  const item = LISTENING_ITEMS[weekId];
  if (!item) { navigate('/dashboard'); return; }
  const entry = day !== undefined && !Number.isNaN(day) ? WEEKLY_PLAN[day] : null;
  const revealed = !!listeningRevealed[weekId];
  listeningAnswers = {};
  const priorScore = listeningProgress(weekId).score;

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    ${entry ? activityBreadcrumb('reading', entry, !!priorScore) : ''}
    <section class="section-header">
      <h2>${t('listeningTitle')}</h2>
      <p class="section-subtitle">${t('listeningIntro')}</p>
    </section>
    ${translationToggleButtonHtml()}
    ${speedSwitcherHtml()}
    <div class="reading-card">
      <h3 class="content-title">${item.titleFr}${jaSpan(item.titleJa, 'content-title-ja')}</h3>
      <p class="listen-before-note">${t('listenBeforeAnswerNote')}</p>
      <div class="reading-text-controls">
        <button class="secondary-btn" id="listen-item">🔊 ${t('listenButton')}</button>
        <button class="secondary-btn" id="toggle-reveal">${revealed ? t('hideTextButton') : t('revealTextButton')}</button>
      </div>
      ${revealed ? `<p class="reading-text-fr">${item.textFr}</p>${isTranslationVisible() ? `<p class="reading-text-ja">${item.textJa}</p>` : ''}` : ''}

      <h3>${t('comprehensionQuestions')}</h3>
      <div id="listening-questions">
        ${item.questions.map((q, i) => `
          <div class="reading-question">
            ${bilingualBlock(q.questionFr, q.questionJa, { cssClass: 'question-text', prefix: `${i + 1}. ` })}
            <div class="quiz-options">
              ${q.options.map(opt => `<button class="quiz-option" data-qindex="${i}" data-value="${encodeURIComponent(opt)}">${opt}</button>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <button class="primary-btn" id="submit-listening">${t('submitAnswers')}</button>
      <p id="listening-result" class="quiz-feedback"></p>
    </div>
    <button class="secondary-btn plan-back-today" id="back-dashboard-listen">${t('backToDashboard')}</button>`;

  bindTopNav();
  bindTranslationToggleButtons();
  bindSpeedSwitcherButtons();
  document.getElementById('back-dashboard-listen').addEventListener('click', () => navigate('/dashboard'));
  document.getElementById('listen-item').addEventListener('click', () => speakFrench(item.textFr));
  document.getElementById('toggle-reveal').addEventListener('click', () => { listeningRevealed[weekId] = !revealed; renderListening(weekId, day); });

  document.querySelectorAll('#listening-questions .quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = btn.dataset.qindex;
      listeningAnswers[qi] = decodeURIComponent(btn.dataset.value);
      const group = btn.closest('.reading-question').querySelectorAll('.quiz-option');
      group.forEach(b => b.classList.remove('option-selected'));
      btn.classList.add('option-selected');
    });
  });

  document.getElementById('submit-listening').addEventListener('click', () => {
    let correctCount = 0;
    item.questions.forEach((q, i) => {
      const group = document.querySelectorAll(`#listening-questions .reading-question:nth-child(${i + 1}) .quiz-option`);
      const isCorrect = listeningAnswers[i] === q.correctAnswer;
      if (isCorrect) correctCount++;
      group.forEach(b => {
        const val = decodeURIComponent(b.dataset.value);
        if (val === q.correctAnswer) b.classList.add('option-correct');
        else if (val === listeningAnswers[i]) b.classList.add('option-incorrect');
      });
    });
    listeningProgress(weekId).score = { correct: correctCount, total: item.questions.length };
    playSound(correctCount === item.questions.length ? 'correct' : 'complete');
    saveProgress();
    const result = document.getElementById('listening-result');
    result.textContent = `${t('score')}: ${correctCount} / ${item.questions.length}`;
    result.className = 'quiz-feedback ' + (correctCount === item.questions.length ? 'feedback-correct' : 'feedback-incorrect');
  });
}

// --------------------------------------------------------
// Production écrite
// --------------------------------------------------------
let writingModelVisible = {};

function renderWriting(id, day) {
  const item = WRITING_PROMPTS[id];
  if (!item) { navigate('/dashboard'); return; }
  const done = !!progress.writing[id];
  const modelVisible = !!writingModelVisible[id];

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('writingTitle')}</h2>
      <p class="section-subtitle">${t('writingIntro')}</p>
    </section>
    ${translationToggleButtonHtml()}
    <div class="grammar-card">
      <h3 class="content-title">${item.titleFr}${jaSpan(item.titleJa, 'content-title-ja')}</h3>
      ${bilingualBlock(item.promptFr, item.promptJa, { cssClass: 'grammar-explanation' })}
      <div class="grammar-block">
        <h4>${t('guidanceLabel')}</h4>
        ${bilingualBlock(item.guidanceFr, item.guidanceJa)}
      </div>
      <button class="secondary-btn" id="toggle-model">${modelVisible ? t('hideModelAnswerButton') : t('showModelAnswerButton')}</button>
      ${modelVisible ? `<div class="grammar-block model-answer-block"><p class="reading-text-fr">${escapeHtml(item.modelAnswerFr).replace(/\n/g, '<br>')}</p>${isTranslationVisible() ? `<p class="reading-text-ja">${escapeHtml(item.modelAnswerJa).replace(/\n/g, '<br>')}</p>` : ''}</div>` : ''}
      <button class="primary-btn ${done ? 'active' : ''}" id="mark-writing-done">✓ ${done ? t('writingDoneLabel') : t('markWritingDoneButton')}</button>
    </div>
    <button class="secondary-btn plan-back-today" id="back-dashboard-writing">${t('backToDashboard')}</button>`;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-writing').addEventListener('click', () => navigate('/dashboard'));
  document.getElementById('toggle-model').addEventListener('click', () => { writingModelVisible[id] = !modelVisible; renderWriting(id, day); });
  document.getElementById('mark-writing-done').addEventListener('click', () => {
    progress.writing[id] = true;
    saveProgress();
    renderWriting(id, day);
  });
}

// --------------------------------------------------------
// Épreuves DELF/DALF (bilans mensuels)
// --------------------------------------------------------
let delfModelVisible = {};

function renderDelfTask(key, day) {
  const task = DELF_TASKS[key];
  const done = !!progress.delf[key];
  const modelVisible = !!delfModelVisible[key];

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('delfTaskTitle')}</h2>
    </section>
    ${translationToggleButtonHtml()}
    <div class="grammar-card delf-task-card">
      <h3 class="content-title">${task.titleFr}${jaSpan(task.titleJa, 'content-title-ja')}</h3>
      ${bilingualBlock(task.levelFr, task.levelJa, { cssClass: 'week-context-line', prefix: `${t('delfLevelLabel')}: ` })}
      <div class="grammar-block">
        <h4>${t('delfInstructionsLabel')}</h4>
        ${bilingualBlock(task.instructionsFr, task.instructionsJa)}
      </div>
      <div class="grammar-block">
        <h4>${t('delfGuidanceLabel')}</h4>
        ${bilingualBlock(task.guidanceFr, task.guidanceJa)}
      </div>
      <button class="secondary-btn" id="toggle-delf-model">${modelVisible ? t('hideModelAnswerButton') : t('delfModelAnswerButton')}</button>
      ${modelVisible ? `<div class="grammar-block model-answer-block"><p class="reading-text-fr">${escapeHtml(task.modelAnswerFr).replace(/\n/g, '<br>')}</p>${isTranslationVisible() ? `<p class="reading-text-ja">${escapeHtml(task.modelAnswerJa).replace(/\n/g, '<br>')}</p>` : ''}</div>` : ''}
      <button class="primary-btn ${done ? 'active' : ''}" id="mark-delf-done">✓ ${done ? t('writingDoneLabel') : t('markWritingDoneButton')}</button>
    </div>
    <button class="secondary-btn plan-back-today" id="back-dashboard-delf">${t('backToDashboard')}</button>`;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-delf').addEventListener('click', () => navigate('/dashboard'));
  document.getElementById('toggle-delf-model').addEventListener('click', () => { delfModelVisible[key] = !modelVisible; renderDelfTask(key, day); });
  document.getElementById('mark-delf-done').addEventListener('click', () => {
    progress.delf[key] = true;
    saveProgress();
    renderDelfTask(key, day);
  });
}

// --------------------------------------------------------
// Liens externes « pour aller plus loin »
// --------------------------------------------------------
function renderExternalLinks(weekId) {
  const weekIds = weekId ? [weekId] : WEEKS.map(w => w.id);

  const blocksHtml = weekIds.map(wId => {
    const week = WEEKS.find(w => w.id === wId);
    const links = EXTERNAL_LINKS[wId] || [];
    return `
      <div class="week-block links-block">
        <h3>${t('weekLabel')} ${week.week} — ${week.titleFr}${jaSpan(week.titleJa, 'stage-title-ja')}</h3>
        <div class="activity-row-list activity-row-list-full">
          ${links.map(l => `
            <a class="activity-row external-link-row" href="${l.url}" target="_blank" rel="noopener noreferrer">
              <span class="activity-row-text">
                <span class="activity-row-fr">${loc(l.labelFr, l.labelJa)}</span>
                ${isTranslationVisible() ? `<span class="activity-row-ja">${loc(l.noteFr, l.noteJa)}</span>` : ''}
              </span>
              <span class="activity-row-badge">${t('openLinkLabel')}</span>
            </a>`).join('')}
        </div>
      </div>`;
  }).join('');

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('externalLinksTitle')}</h2>
      <p class="section-subtitle">${t('externalLinksIntro')}</p>
    </section>
    <button class="secondary-btn plan-back-today" id="back-dashboard-links">${t('backToDashboard')}</button>
    ${translationToggleButtonHtml()}
    ${blocksHtml}`;

  bindTopNav();
  bindTranslationToggleButtons();
  document.getElementById('back-dashboard-links').addEventListener('click', () => navigate('/dashboard'));
}

// --------------------------------------------------------
// Test de niveau (placement)
// --------------------------------------------------------
function renderPlacementQuiz(qIndex, answersByWeek) {
  if (qIndex >= PLACEMENT_QUIZ.length) {
    // Détermine la première semaine où l'apprenant a fait une erreur
    const orderedWeekIds = WEEKS.map(w => w.id);
    let recommendedWeek = null;
    for (const wId of orderedWeekIds) {
      if (answersByWeek[wId] && answersByWeek[wId].some(correct => !correct)) {
        recommendedWeek = wId;
        break;
      }
    }
    const allCorrect = !recommendedWeek;
    const week = recommendedWeek ? WEEKS.find(w => w.id === recommendedWeek) : WEEKS[WEEKS.length - 1];

    app.innerHTML = `
      ${topNav(undefined, 'explore')}
      <div class="quiz-result">
        <h2>${t('placementResultTitle')}</h2>
        ${allCorrect
          ? `<p>${t('placementAllCorrect')}</p>`
          : `<p>${t('placementRecommendationPrefix')} ${t('weekLabel')} ${week.week} — ${week.titleFr}${jaSpan(week.titleJa, 'stage-title-ja')}</p>`}
        <button class="primary-btn" id="jump-to-week">${t('jumpToWeekButton')}</button>
        <button class="secondary-btn" id="restart-placement">${t('placementRestartButton')}</button>
      </div>`;
    bindTopNav();
    document.getElementById('restart-placement').addEventListener('click', () => renderPlacementQuiz(0, {}));
    document.getElementById('jump-to-week').addEventListener('click', () => {
      const targetDay = WEEKLY_PLAN.find(d => d.weekId === week.id && d.dayInWeek === 1).day;
      progress.skipToDay = Math.max(progress.skipToDay || 0, targetDay);
      if (!progress.mode) progress.mode = 'guided';
      saveProgress();
      navigate('/dashboard');
    });
    return;
  }

  const q = PLACEMENT_QUIZ[qIndex];

  app.innerHTML = `
    ${topNav(undefined, 'explore')}
    <section class="section-header">
      <h2>${t('placementQuizTitle')}</h2>
      <p class="section-subtitle">${t('placementQuizIntro')}</p>
    </section>
    ${translationToggleButtonHtml()}
    <div class="quiz-question">
      <p class="quiz-prompt">${qIndex + 1} / ${PLACEMENT_QUIZ.length}</p>
      ${bilingualBlock(q.questionFr, q.questionJa, { cssClass: 'question-text' })}
      <div class="quiz-options">
        ${q.options.map(opt => `<button class="quiz-option" data-value="${encodeURIComponent(opt)}">${opt}</button>`).join('')}
      </div>
    </div>`;

  bindTopNav();
  bindTranslationToggleButtons();
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const chosen = decodeURIComponent(btn.dataset.value);
      const isCorrect = chosen === q.correctAnswer;
      const updated = Object.assign({}, answersByWeek);
      if (!updated[q.targetWeek]) updated[q.targetWeek] = [];
      updated[q.targetWeek] = updated[q.targetWeek].concat([isCorrect]);
      renderPlacementQuiz(qIndex + 1, updated);
    });
  });
}

// --------------------------------------------------------
// Démarrage
// --------------------------------------------------------
const FEEDBACK_BANNER_KEY = 'lfa-feedback-banner-dismissed';

function initFeedbackBanner() {
  const banner = document.getElementById('feedback-banner');
  if (!banner) return;
  if (localStorage.getItem(FEEDBACK_BANNER_KEY) === 'true') {
    banner.style.display = 'none';
    return;
  }
  const closeBtn = document.getElementById('feedback-banner-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      banner.style.display = 'none';
      localStorage.setItem(FEEDBACK_BANNER_KEY, 'true');
    });
  }
}

function init() {
  applyTheme();
  initUiLanguage();
  initFeedbackBanner();
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setUiLanguage(btn.dataset.lang);
      render();
    });
  });

  const sessionAlias = getSessionAlias();
  if (sessionAlias) {
    const user = getUserByAlias(sessionAlias);
    if (user) {
      currentUser = { firstname: user.firstname, email: user.email, alias: user.alias };
      progress = loadProgress();
      initGamificationBaseline();
    } else {
      clearSession();
    }
  }

  renderUserBar();
  if (currentUser && !window.location.hash) navigate(progress.mode ? '/dashboard' : '/mode-select');
  render();
}

init();
