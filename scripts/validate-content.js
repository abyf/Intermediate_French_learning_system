// Temporary validation script — checks referential integrity of content.js.
// Not part of the shipped app; run with: node scripts/validate-content.js
const fs = require('fs');
const path = require('path');
const code = fs.readFileSync(path.join(__dirname, '..', 'content.js'), 'utf8');
const fn = new Function(code + '\nreturn { WEEKS, VOCAB_SETS, GRAMMAR_POINTS, READING_PASSAGES, DICTATION_ITEMS, MINIMAL_PAIRS };');
const { WEEKS, VOCAB_SETS, GRAMMAR_POINTS, READING_PASSAGES, DICTATION_ITEMS, MINIMAL_PAIRS } = fn();

let errors = [];

WEEKS.forEach(w => {
  [...w.vocabIds].forEach(id => { if (!VOCAB_SETS[id]) errors.push(`Missing VOCAB_SETS[${id}] (week ${w.id})`); });
  [...w.grammarIds].forEach(id => { if (!GRAMMAR_POINTS[id]) errors.push(`Missing GRAMMAR_POINTS[${id}] (week ${w.id})`); });
  [...w.readingIds].forEach(id => { if (!READING_PASSAGES[id]) errors.push(`Missing READING_PASSAGES[${id}] (week ${w.id})`); });
  [...w.dictationIds].forEach(id => { if (!DICTATION_ITEMS[id]) errors.push(`Missing DICTATION_ITEMS[${id}] (week ${w.id})`); });
  if (!READING_PASSAGES[w.recapReadingId]) errors.push(`Missing recap READING_PASSAGES[${w.recapReadingId}] (week ${w.id})`);
  if (w.isMonthTest) {
    (w.monthWeeks || []).forEach(mw => {
      if (!WEEKS.find(x => x.id === mw)) errors.push(`monthWeeks references unknown week ${mw} (in ${w.id})`);
    });
  }
});

// Word/example completeness checks
Object.entries(VOCAB_SETS).forEach(([id, set]) => {
  if (!set.words || set.words.length < 6) errors.push(`VOCAB_SETS[${id}] has fewer than 6 words (${set.words ? set.words.length : 0})`);
  (set.words || []).forEach((word, i) => {
    if (!word.fr || !word.ja || !word.exampleFr || !word.exampleJa) errors.push(`VOCAB_SETS[${id}].words[${i}] missing a required field`);
  });
});

Object.entries(GRAMMAR_POINTS).forEach(([id, g]) => {
  if (!g.titleFr || !g.titleJa || !g.explanationFr || !g.explanationJa || !g.patternFr || !g.patternJa || !g.examples || g.examples.length === 0) {
    errors.push(`GRAMMAR_POINTS[${id}] missing a required field`);
  }
});

Object.entries(READING_PASSAGES).forEach(([id, r]) => {
  if (!r.titleFr || !r.titleJa || !r.textFr || !r.textJa || !r.questions || r.questions.length === 0) {
    errors.push(`READING_PASSAGES[${id}] missing a required field`);
  }
  (r.questions || []).forEach((q, i) => {
    if (!q.questionFr || !q.questionJa || !q.options || !q.correctAnswer) errors.push(`READING_PASSAGES[${id}].questions[${i}] missing a required field`);
    if (q.options && !q.options.includes(q.correctAnswer)) errors.push(`READING_PASSAGES[${id}].questions[${i}] correctAnswer not in options`);
  });
});

Object.entries(DICTATION_ITEMS).forEach(([id, d]) => {
  if (!d.textFr || !d.hintFr || !d.hintJa) errors.push(`DICTATION_ITEMS[${id}] missing a required field`);
});

MINIMAL_PAIRS.forEach((p, i) => {
  if (!p.wordA || !p.wordB || !p.contrastFr || !p.contrastJa) errors.push(`MINIMAL_PAIRS[${i}] missing a required field`);
});

console.log('--- Content counts ---');
console.log('Weeks:', WEEKS.length);
console.log('Vocab sets:', Object.keys(VOCAB_SETS).length);
console.log('Grammar points:', Object.keys(GRAMMAR_POINTS).length);
console.log('Reading passages:', Object.keys(READING_PASSAGES).length);
console.log('Dictation items:', Object.keys(DICTATION_ITEMS).length);
console.log('Minimal pairs:', MINIMAL_PAIRS.length);

let totalVocabWords = 0;
Object.values(VOCAB_SETS).forEach(s => totalVocabWords += (s.words || []).length);
console.log('Total vocab words:', totalVocabWords);

console.log('\n--- Validation ---');
if (errors.length === 0) {
  console.log('OK — no referential integrity errors found.');
} else {
  console.log(`FOUND ${errors.length} ERROR(S):`);
  errors.forEach(e => console.log(' - ' + e));
  process.exitCode = 1;
}


// --------------------------------------------------------
// Validation des ressources complémentaires
// --------------------------------------------------------
const fn2 = new Function(code + '\nreturn { WEEKS, VERB_CONJUGATIONS, LISTENING_ITEMS, WRITING_PROMPTS, DELF_TASKS, EXTERNAL_LINKS, PLACEMENT_QUIZ, buildFullConjugation };');
const extra = fn2();

console.log('\n--- Ressources complémentaires ---');
console.log('Verbes conjugués:', Object.keys(extra.VERB_CONJUGATIONS).length);
console.log('Écoute:', Object.keys(extra.LISTENING_ITEMS).length);
console.log('Production écrite:', Object.keys(extra.WRITING_PROMPTS).length);
console.log('Épreuves DELF/DALF:', Object.keys(extra.DELF_TASKS).length);
console.log('Semaines avec liens externes:', Object.keys(extra.EXTERNAL_LINKS).length);
console.log('Questions du test de niveau:', extra.PLACEMENT_QUIZ.length);

let errors2 = [];

let warnings2 = [];
extra.WEEKS.forEach(w => {
  // Ces ressources bonus (écoute, production écrite, liens) ne sont pas
  // encore rédigées pour toutes les semaines. L'app.js gère cette absence
  // avec des gardes (garde-fous) qui masquent simplement les boutons
  // correspondants : ce n'est donc qu'un avertissement, pas une erreur.
  if (!extra.LISTENING_ITEMS[w.id]) warnings2.push(`No LISTENING_ITEMS[${w.id}] (bonus content not yet written; gracefully hidden by app.js)`);
  if (!extra.WRITING_PROMPTS[w.id]) warnings2.push(`No WRITING_PROMPTS[${w.id}] (bonus content not yet written; gracefully hidden by app.js)`);
  if (!extra.EXTERNAL_LINKS[w.id] || extra.EXTERNAL_LINKS[w.id].length < 1) warnings2.push(`No EXTERNAL_LINKS[${w.id}] (bonus content not yet written; gracefully hidden by app.js)`);
  if (!w.delfFr || !w.delfJa) errors2.push(`Missing delfFr/delfJa on week ${w.id}`);
  if (w.isMonthTest) {
    const monthKey = `month${w.month}`;
    if (!extra.DELF_TASKS[monthKey]) errors2.push(`Missing DELF_TASKS[${monthKey}] for month-test week ${w.id}`);
  }
});

Object.keys(extra.VERB_CONJUGATIONS).forEach(id => {
  try {
    const full = extra.buildFullConjugation(id);
    ['present', 'imparfait', 'futur', 'conditionnelPresent', 'subjonctifPresent', 'passeCompose', 'plusQueParfait', 'futurAnterieur', 'subjonctifPasse'].forEach(tense => {
      if (!full[tense] || full[tense].length !== 6) errors2.push(`VERB_CONJUGATIONS[${id}].${tense} does not have 6 forms`);
    });
  } catch (e) {
    errors2.push(`buildFullConjugation(${id}) threw: ${e.message}`);
  }
});

extra.PLACEMENT_QUIZ.forEach((q, i) => {
  if (!extra.WEEKS.find(w => w.id === q.targetWeek)) errors2.push(`PLACEMENT_QUIZ[${i}] targetWeek unknown: ${q.targetWeek}`);
  if (!q.options.includes(q.correctAnswer)) errors2.push(`PLACEMENT_QUIZ[${i}] correctAnswer not in options`);
});

console.log('\n--- Validation ressources complémentaires ---');
if (errors2.length === 0) {
  console.log('OK — no referential integrity errors found.');
} else {
  console.log(`FOUND ${errors2.length} ERROR(S):`);
  errors2.forEach(e => console.log(' - ' + e));
  process.exitCode = 1;
}
if (warnings2.length > 0) {
  console.log(`\n${warnings2.length} warning(s) (non-blocking, bonus content only):`);
  const byWeek = {};
  warnings2.forEach(w => {
    const m = w.match(/\[(\w+)\]/);
    const key = m ? m[1] : '?';
    byWeek[key] = (byWeek[key] || 0) + 1;
  });
  console.log('  Weeks missing some/all bonus resources:', Object.keys(byWeek).join(', '));
}
