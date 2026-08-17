// ============================================================
// Programme guidé — construit un parcours de N jours (7 jours par
// semaine) à partir de WEEKS (voir content.js).
//
// Rythme par semaine (pensé pour ~45 minutes/jour, 2 nouveautés
// par semaine seulement) :
//   Jour 1 : NOUVEAU — premier exercice (vocabulaire, grammaire,
//            lecture, dictée)
//   Jour 2 : RÉVISION du jour 1
//   Jour 3 : NOUVEAU — deuxième exercice
//   Jour 4 : RÉVISION du jour 3
//   Jour 5 : APPROFONDISSEMENT — troisième exercice, présenté comme
//            une révision approfondie avec des cas plus complexes
//            sur le même thème grammatical de la semaine
//   Jour 6 : RÉVISION APPROFONDIE du jour 5
//   Jour 7 : BILAN — quiz combiné de vocabulaire, relecture groupée
//            de la grammaire et de la dictée, et un texte de
//            synthèse inédit reprenant toutes les notions de la
//            semaine (recapReadingId).
//
// Les semaines de bilan mensuel (voir WEEKS[i].isMonthTest) combinent
// le jour 7 sur les 4 semaines du mois entier (WEEKS[i].monthWeeks),
// avec un texte de synthèse mensuel plus long.
//
// Chaque section (vocabulaire/grammaire/lecture/dictée) d'un jour
// donné ne se débloque, en mode guidé, qu'une fois la section
// précédente de la même journée terminée (voir isSectionUnlocked
// dans app.js) ; et un jour ne se débloque qu'une fois le jour
// précédent entièrement terminé.
// ============================================================

function buildWeeklyPlan() {
  const days = [];
  let globalDay = 0;

  WEEKS.forEach(week => {
    const base = {
      weekId: week.id,
      week: week.week,
      month: week.month,
      weekTitleFr: week.titleFr,
      weekTitleJa: week.titleJa,
      grammarFocusFr: week.grammarFocusFr,
      grammarFocusJa: week.grammarFocusJa,
      missionFr: week.missionFr,
      missionJa: week.missionJa
    };

    // Jours 1 à 4 : deux paires nouveau/révision (slots 0 et 1)
    [0, 1].forEach((slot, i) => {
      days.push(Object.assign({}, base, {
        day: globalDay++,
        dayInWeek: i * 2 + 1,
        dayType: 'learn',
        vocab: { mode: 'learn', id: week.vocabIds[slot] },
        grammar: { mode: 'learn', id: week.grammarIds[slot] },
        reading: { mode: 'learn', id: week.readingIds[slot] },
        dictation: { mode: 'learn', id: week.dictationIds[slot] }
      }));

      days.push(Object.assign({}, base, {
        day: globalDay++,
        dayInWeek: i * 2 + 2,
        dayType: 'review',
        vocab: { mode: 'review', id: week.vocabIds[slot] },
        grammar: { mode: 'review', id: week.grammarIds[slot] },
        reading: { mode: 'review', id: week.readingIds[slot] },
        dictation: { mode: 'review', id: week.dictationIds[slot] }
      }));
    });

    // Jours 5 et 6 : approfondissement sur le troisième exercice
    // (slot 2), présenté comme une révision approfondie plutôt que
    // comme une nouveauté — cela garde seulement 2 nouveautés/semaine
    // tout en exploitant des cas plus complexes du même thème.
    days.push(Object.assign({}, base, {
      day: globalDay++,
      dayInWeek: 5,
      dayType: 'extended',
      vocab: { mode: 'extended', id: week.vocabIds[2] },
      grammar: { mode: 'extended', id: week.grammarIds[2] },
      reading: { mode: 'extended', id: week.readingIds[2] },
      dictation: { mode: 'extended', id: week.dictationIds[2] }
    }));

    days.push(Object.assign({}, base, {
      day: globalDay++,
      dayInWeek: 6,
      dayType: 'extendedReview',
      vocab: { mode: 'extendedReview', id: week.vocabIds[2] },
      grammar: { mode: 'extendedReview', id: week.grammarIds[2] },
      reading: { mode: 'extendedReview', id: week.readingIds[2] },
      dictation: { mode: 'extendedReview', id: week.dictationIds[2] }
    }));

    // Jour 7 : bilan (hebdomadaire, ou mensuel pour les semaines de fin de mois)
    const groupWeeks = week.isMonthTest
      ? week.monthWeeks.map(id => WEEKS.find(w => w.id === id))
      : [week];

    const vocabIds = groupWeeks.reduce((acc, w) => acc.concat(w.vocabIds), []);
    const grammarIds = groupWeeks.reduce((acc, w) => acc.concat(w.grammarIds), []);
    const dictationIds = groupWeeks.reduce((acc, w) => acc.concat(w.dictationIds), []);
    const testKey = week.isMonthTest ? `month${week.month}` : week.id;

    days.push(Object.assign({}, base, {
      day: globalDay++,
      dayInWeek: 7,
      dayType: week.isMonthTest ? 'monthTest' : 'weekTest',
      testKey: testKey,
      vocab: { mode: 'test', ids: vocabIds, testKey: testKey },
      grammar: { mode: 'test', ids: grammarIds },
      reading: { mode: 'test', id: week.recapReadingId },
      dictation: { mode: 'test', ids: dictationIds }
    }));
  });

  return days;
}

const WEEKLY_PLAN = buildWeeklyPlan();
const TOTAL_PROGRAM_DAYS = WEEKLY_PLAN.length;
