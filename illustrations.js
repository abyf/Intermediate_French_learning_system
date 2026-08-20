// ============================================================
// Illustrations thématiques — SVG en ligne (aucune requête réseau,
// fonctionne hors-ligne, net à toutes les tailles). Chaque semaine
// est associée à une catégorie d'illustration selon son thème ; la
// bannière s'affiche en haut des activités (vocabulaire, grammaire,
// lecture) et sur la carte "aujourd'hui" pour donner un repère
// visuel et rendre l'écran plus lisible et accueillant.
//
// Palette : bleu #0b1f4d / #2f4a8c, or #b8860b, rouge #9b1c3f,
// fond doux #e3e8f5, blanc #ffffff.
// ============================================================

const ILLUSTRATIONS = {
  // Vie professionnelle — immeubles de bureaux + mallette
  work: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><rect x="22" y="34" width="30" height="40" rx="2" fill="#2f4a8c"/><rect x="58" y="20" width="34" height="54" rx="2" fill="#0b1f4d"/><rect x="98" y="40" width="30" height="34" rx="2" fill="#2f4a8c"/><g fill="#b8860b"><rect x="28" y="40" width="6" height="6"/><rect x="40" y="40" width="6" height="6"/><rect x="28" y="52" width="6" height="6"/><rect x="40" y="52" width="6" height="6"/><rect x="64" y="26" width="7" height="7"/><rect x="79" y="26" width="7" height="7"/><rect x="64" y="40" width="7" height="7"/><rect x="79" y="40" width="7" height="7"/><rect x="64" y="54" width="7" height="7"/><rect x="79" y="54" width="7" height="7"/><rect x="104" y="46" width="6" height="6"/><rect x="116" y="46" width="6" height="6"/></g><rect x="60" y="74" width="40" height="2" fill="#465063"/></svg>`,

  // Opinions et débats — deux bulles de dialogue face à face
  debate: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M24 24h56a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H44l-14 12v-12h-6a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8z" fill="#0b1f4d"/><path d="M136 40h-44a8 8 0 0 0-8 8v14a8 8 0 0 0 8 8h30l12 10V70h2a8 8 0 0 0 8-8V48a8 8 0 0 0-8-8z" fill="#b8860b"/><g fill="#fff"><circle cx="38" cy="42" r="3"/><circle cx="52" cy="42" r="3"/><circle cx="66" cy="42" r="3"/></g></svg>`,

  // Voyages et culture — globe + avion
  travel: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><circle cx="66" cy="46" r="30" fill="#2f4a8c"/><path d="M66 16a30 30 0 0 0 0 60M36 46h60M42 30h48M42 62h48" stroke="#e3e8f5" stroke-width="2" fill="none"/><path d="M104 30l30 8-12 6 4 14-8-6-10 8 2-14-10-8z" fill="#b8860b"/></svg>`,

  // Bilan / récapitulatif — trophée avec étoile
  recap: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M62 20h36v14a18 18 0 0 1-36 0z" fill="#b8860b"/><path d="M62 22H50a10 10 0 0 0 12 12M98 22h12a10 10 0 0 1-12 12" stroke="#2f4a8c" stroke-width="4" fill="none"/><rect x="74" y="52" width="12" height="12" fill="#2f4a8c"/><rect x="64" y="64" width="32" height="8" rx="2" fill="#0b1f4d"/><path d="M80 26l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff"/></svg>`,

  // Nouvelles technologies — écran + circuit
  tech: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><rect x="44" y="22" width="72" height="44" rx="4" fill="#0b1f4d"/><rect x="50" y="28" width="60" height="32" rx="2" fill="#2f4a8c"/><rect x="70" y="66" width="20" height="6" fill="#465063"/><rect x="60" y="72" width="40" height="4" rx="2" fill="#465063"/><g stroke="#b8860b" stroke-width="2" fill="none"><path d="M58 44h12v-8h12"/><path d="M100 40h-10v10h-8"/></g><g fill="#b8860b"><circle cx="58" cy="44" r="3"/><circle cx="82" cy="36" r="3"/><circle cx="100" cy="40" r="3"/><circle cx="82" cy="50" r="3"/></g></svg>`,

  // Santé et bien-être — cœur + croix médicale
  health: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M80 68S48 50 48 34a15 15 0 0 1 32-6 15 15 0 0 1 32 6c0 16-32 34-32 34z" fill="#9b1c3f"/><rect x="74" y="34" width="12" height="24" rx="2" fill="#fff"/><rect x="68" y="40" width="24" height="12" rx="2" fill="#fff"/></svg>`,

  // Art et littérature — palette + pinceau
  art: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M60 20a34 30 0 1 0 6 60c6 0 4-6 8-10s12-2 14-10c3-12-8-42-28-40z" fill="#0b1f4d"/><circle cx="52" cy="36" r="5" fill="#9b1c3f"/><circle cx="70" cy="32" r="5" fill="#b8860b"/><circle cx="46" cy="54" r="5" fill="#2f4a8c"/><circle cx="60" cy="62" r="5" fill="#fff"/><rect x="92" y="24" width="6" height="40" rx="3" transform="rotate(28 95 44)" fill="#465063"/><path d="M108 60l8 14 6-4z" fill="#b8860b"/></svg>`,

  // Actualité / médias — journal
  news: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><rect x="38" y="22" width="76" height="52" rx="3" fill="#fff" stroke="#0b1f4d" stroke-width="2"/><rect x="44" y="28" width="64" height="10" fill="#0b1f4d"/><rect x="44" y="44" width="28" height="24" rx="2" fill="#2f4a8c"/><g fill="#465063"><rect x="78" y="44" width="30" height="3"/><rect x="78" y="51" width="30" height="3"/><rect x="78" y="58" width="30" height="3"/><rect x="78" y="65" width="22" height="3"/></g></svg>`,

  // Registres de langue — bulle avec "Aa"
  chat: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M40 22h80a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H70l-18 14V66H40a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10z" fill="#0b1f4d"/><text x="80" y="54" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#b8860b" text-anchor="middle">Aa</text></svg>`,

  // Sciences et société — fiole + molécule
  science: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M64 22h14v20l14 26a6 6 0 0 1-5 9H55a6 6 0 0 1-5-9l14-26z" fill="#2f4a8c"/><path d="M57 58h28l6 10a6 6 0 0 1-5 9H56a6 6 0 0 1-5-9z" fill="#0b1f4d"/><rect x="60" y="18" width="22" height="5" rx="2" fill="#465063"/><g fill="#b8860b"><circle cx="112" cy="30" r="6"/><circle cx="130" cy="44" r="6"/><circle cx="110" cy="56" r="6"/></g><g stroke="#b8860b" stroke-width="2"><line x1="112" y1="30" x2="130" y2="44"/><line x1="130" y1="44" x2="110" y2="56"/></g></svg>`,

  // Économie et finances — pièces + courbe montante
  finance: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><rect x="30" y="52" width="14" height="22" rx="2" fill="#2f4a8c"/><rect x="50" y="42" width="14" height="32" rx="2" fill="#2f4a8c"/><rect x="70" y="30" width="14" height="44" rx="2" fill="#0b1f4d"/><path d="M32 46l20-8 18-10 24-14" stroke="#9b1c3f" stroke-width="3" fill="none"/><path d="M86 12h10v10z" fill="#9b1c3f"/><g fill="#b8860b"><circle cx="116" cy="58" r="12"/><circle cx="126" cy="50" r="12"/></g><text x="116" y="63" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">€</text></svg>`,

  // Environnement et écologie — feuille + colline + soleil
  nature: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><circle cx="118" cy="30" r="14" fill="#b8860b"/><path d="M20 74q30-28 60 0z" fill="#2f4a8c"/><path d="M70 74q30-34 70-4z" fill="#0b1f4d"/><path d="M74 66c0-16 14-28 30-30-2 16-14 28-30 30z" fill="#147a41"/><path d="M78 62c8-8 16-14 24-18" stroke="#e3e8f5" stroke-width="2" fill="none"/></svg>`,

  // Politique et institutions — bâtiment à colonnes
  institution: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M80 20l40 16H40z" fill="#0b1f4d"/><rect x="44" y="36" width="72" height="6" fill="#2f4a8c"/><g fill="#2f4a8c"><rect x="50" y="42" width="8" height="26"/><rect x="66" y="42" width="8" height="26"/><rect x="82" y="42" width="8" height="26"/><rect x="98" y="42" width="8" height="26"/></g><rect x="40" y="68" width="80" height="7" rx="2" fill="#0b1f4d"/><path d="M74 30l6 4 6-4-6-4z" fill="#b8860b"/></svg>`,

  // Philosophie et pensée — tête + ampoule
  thinking: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M56 74V58a26 26 0 1 1 30 0v16z" fill="#0b1f4d"/><path d="M62 74h18v6H62z" fill="#2f4a8c"/><circle cx="71" cy="40" r="12" fill="#b8860b"/><path d="M71 30v20M64 40h14" stroke="#e3e8f5" stroke-width="2"/><g fill="#b8860b"><circle cx="110" cy="30" r="3"/><circle cx="122" cy="24" r="4"/><circle cx="118" cy="42" r="5"/></g></svg>`,

  // Histoire et mémoire — colonne antique + sablier
  history: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><rect x="40" y="26" width="30" height="6" fill="#0b1f4d"/><rect x="44" y="32" width="22" height="36" fill="#2f4a8c"/><path d="M45 40h20M45 48h20M45 56h20" stroke="#e3e8f5" stroke-width="2"/><rect x="38" y="68" width="34" height="6" fill="#0b1f4d"/><g fill="#b8860b"><path d="M96 26h28l-14 18zM96 66h28l-14-18z"/></g><rect x="94" y="22" width="32" height="5" rx="2" fill="#465063"/><rect x="94" y="66" width="32" height="5" rx="2" fill="#465063"/></svg>`,

  // Littérature et style — livre ouvert
  book: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="160" height="90" rx="12" fill="#e3e8f5"/><path d="M80 30c-12-8-28-8-40-4v40c12-4 28-4 40 4z" fill="#2f4a8c"/><path d="M80 30c12-8 28-8 40-4v40c-12-4-28-4-40 4z" fill="#0b1f4d"/><g stroke="#e3e8f5" stroke-width="2"><path d="M50 38h20M50 46h20M50 54h16"/><path d="M90 38h20M90 46h20M90 54h16"/></g><rect x="78" y="28" width="4" height="46" fill="#b8860b"/></svg>`
};

// ============================================================
// Mascotte — une chouette accueillante « Pico », en SVG, avec
// quelques poses (salut, encouragement, fête). Purement décorative,
// elle donne de la personnalité et encourage l'apprenant.
// ============================================================
const MASCOT = {
  // Salut — une aile levée (accueil, par défaut)
  wave: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><ellipse cx="50" cy="58" rx="30" ry="32" fill="#0b1f4d"/><path d="M28 30l6 12-11-3zM72 30l-6 12 11-3z" fill="#2f4a8c"/><ellipse cx="50" cy="64" rx="18" ry="20" fill="#eef1f8"/><circle cx="40" cy="46" r="12" fill="#fff"/><circle cx="60" cy="46" r="12" fill="#fff"/><circle cx="40" cy="47" r="5" fill="#0b1f4d"/><circle cx="60" cy="47" r="5" fill="#0b1f4d"/><circle cx="42" cy="45" r="1.6" fill="#fff"/><circle cx="62" cy="45" r="1.6" fill="#fff"/><path d="M46 56l4 5 4-5z" fill="#b8860b"/><path d="M24 54c-6-2-10 2-11 8 5 1 9-1 12-4z" fill="#2f4a8c"/><path d="M78 62c5 3 6 8 4 13-4-2-6-6-7-10z" fill="#2f4a8c"/><path d="M40 88l-4 8M60 88l4 8" stroke="#b8860b" stroke-width="3" stroke-linecap="round"/></svg>`,

  // Encouragement — tête légèrement penchée
  think: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><ellipse cx="50" cy="58" rx="30" ry="32" fill="#0b1f4d"/><path d="M28 30l6 12-11-3zM72 30l-6 12 11-3z" fill="#2f4a8c"/><ellipse cx="50" cy="64" rx="18" ry="20" fill="#eef1f8"/><circle cx="40" cy="46" r="12" fill="#fff"/><circle cx="60" cy="46" r="12" fill="#fff"/><circle cx="42" cy="48" r="5" fill="#0b1f4d"/><circle cx="62" cy="48" r="5" fill="#0b1f4d"/><circle cx="44" cy="46" r="1.6" fill="#fff"/><circle cx="64" cy="46" r="1.6" fill="#fff"/><path d="M46 56l4 5 4-5z" fill="#b8860b"/><path d="M22 60c-6 0-9 4-9 10 5 0 9-3 11-7z" fill="#2f4a8c"/><path d="M78 60c6 0 9 4 9 10-5 0-9-3-11-7z" fill="#2f4a8c"/><path d="M40 88l-4 8M60 88l4 8" stroke="#b8860b" stroke-width="3" stroke-linecap="round"/></svg>`,

  // Fête — les deux ailes levées (célébrations)
  cheer: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><ellipse cx="50" cy="60" rx="30" ry="32" fill="#0b1f4d"/><path d="M28 32l6 12-11-3zM72 32l-6 12 11-3z" fill="#2f4a8c"/><ellipse cx="50" cy="66" rx="18" ry="20" fill="#eef1f8"/><circle cx="40" cy="48" r="12" fill="#fff"/><circle cx="60" cy="48" r="12" fill="#fff"/><circle cx="40" cy="48" r="5" fill="#0b1f4d"/><circle cx="60" cy="48" r="5" fill="#0b1f4d"/><circle cx="42" cy="46" r="1.6" fill="#fff"/><circle cx="62" cy="46" r="1.6" fill="#fff"/><path d="M46 58l4 5 4-5z" fill="#b8860b"/><path d="M24 52c-5-5-5-11-2-16 4 3 6 8 6 13z" fill="#2f4a8c"/><path d="M76 52c5-5 5-11 2-16-4 3-6 8-6 13z" fill="#2f4a8c"/><g fill="#b8860b"><path d="M18 22l2 5 2-5-2-5zM82 22l2 5 2-5-2-5z"/></g><path d="M40 90l-4 8M60 90l4 8" stroke="#b8860b" stroke-width="3" stroke-linecap="round"/></svg>`
};

// Association semaine → catégorie d'illustration (selon le thème).
const ILLUSTRATION_BY_WEEK = {
  w1: 'work', w2: 'debate', w3: 'travel', w4: 'recap',
  w5: 'tech', w6: 'health', w7: 'art', w8: 'recap',
  w9: 'news', w10: 'debate', w11: 'debate', w12: 'recap',
  w13: 'chat', w14: 'science', w15: 'finance', w16: 'recap',
  w17: 'nature', w18: 'institution', w19: 'art', w20: 'recap',
  w21: 'thinking', w22: 'history', w23: 'health', w24: 'recap',
  w25: 'travel', w26: 'news', w27: 'book', w28: 'recap'
};

// Renvoie la catégorie d'illustration pour un identifiant de semaine
// (ex. "w17") ou de contenu (ex. "w17v2", "w17r1", "w17g3", "w17rr").
function illustrationCategory(idOrWeek) {
  if (!idOrWeek) return null;
  const m = String(idOrWeek).match(/^(w\d+)/);
  const weekId = m ? m[1] : idOrWeek;
  return ILLUSTRATION_BY_WEEK[weekId] || null;
}
