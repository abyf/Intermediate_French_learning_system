// ============================================================
// Contenu pédagogique — Français Approfondi (フランス語上級)
// Public cible : locuteurs japonais, niveau intermédiaire visant l'avancé.
// Toutes les explications/traductions peuvent être affichées en japonais,
// mais le contenu appris (mots, phrases, textes) est toujours en français.
//
// Structure : 8 semaines (2 mois), chacune avec un thème, un objectif
// grammatical central et une "mission" à accomplir. Chaque semaine
// propose 3 nouveaux exercices par section (jours 1, 3, 5), une révision
// de chaque nouveauté (jours 2, 4, 6), et un bilan hebdomadaire le jour 7
// (texte de synthèse regroupant toutes les notions de la semaine).
// Les semaines 4 et 8 ont un bilan MENSUEL (texte + révision couvrant
// les 4 semaines du mois).
// ============================================================

// --------------------------------------------------------
// Programme — 8 semaines
// --------------------------------------------------------
const WEEKS = [
  {
    id: 'w1',
    week: 1,
    month: 1,
    titleFr: "La vie professionnelle",
    titleJa: "仕事の世界",
    grammarFocusFr: "Le conditionnel présent",
    grammarFocusJa: "条件法現在",
    missionFr: "Décrire son travail, ses compétences et faire des suggestions ou des demandes polies grâce au conditionnel.",
    missionJa: "自分の仕事や能力について話し、条件法を使って丁寧に提案や依頼ができるようになる。",
    objectives: [
      { fr: "Former et utiliser le conditionnel présent", ja: "条件法現在を作り、使うことができる" },
      { fr: "Faire une demande polie ou une suggestion", ja: "丁寧な依頼や提案ができる" },
      { fr: "Enrichir son vocabulaire du monde du travail", ja: "仕事関連の語彙を増やす" }
    ],
    vocabIds: ['w1v1', 'w1v2', 'w1v3'],
    grammarIds: ['w1g1', 'w1g2', 'w1g3'],
    readingIds: ['w1r1', 'w1r2', 'w1r3'],
    dictationIds: ['w1d1', 'w1d2', 'w1d3'],
    recapReadingId: 'w1rr',
    isMonthTest: false,
    delfFr: "DELF B2 — Argumenter et faire une demande formelle",
    delfJa: "DELF B2 — 論拠を述べる、正式な依頼をする"
  },
  {
    id: 'w2',
    week: 2,
    month: 1,
    titleFr: "Opinions et débats",
    titleJa: "意見とディベート",
    grammarFocusFr: "Le subjonctif présent",
    grammarFocusJa: "接続法現在",
    missionFr: "Exprimer une opinion, un doute ou une nécessité, et débattre poliment sur des sujets de société.",
    missionJa: "意見・疑い・必要性を表現し、社会的な話題について礼儀正しく議論できるようになる。",
    objectives: [
      { fr: "Former le subjonctif présent (verbes réguliers et irréguliers courants)", ja: "接続法現在(規則・不規則動詞)を作れる" },
      { fr: "Choisir entre indicatif et subjonctif selon le verbe introducteur", ja: "導入動詞に応じて直説法と接続法を選べる" },
      { fr: "Utiliser des connecteurs logiques pour structurer une argumentation", ja: "論理的な接続語を使って議論を組み立てられる" }
    ],
    vocabIds: ['w2v1', 'w2v2', 'w2v3'],
    grammarIds: ['w2g1', 'w2g2', 'w2g3'],
    readingIds: ['w2r1', 'w2r2', 'w2r3'],
    dictationIds: ['w2d1', 'w2d2', 'w2d3'],
    recapReadingId: 'w2rr',
    isMonthTest: false,
    delfFr: "DELF B2 — Exprimer une opinion nuancée",
    delfJa: "DELF B2 — ニュアンスのある意見を表現する"
  },
  {
    id: 'w3',
    week: 3,
    month: 1,
    titleFr: "Voyages et culture",
    titleJa: "旅行と文化",
    grammarFocusFr: "Le plus-que-parfait et le passé simple",
    grammarFocusJa: "大過去と単純過去",
    missionFr: "Raconter un voyage passé avec précision et reconnaître le passé simple dans un récit littéraire.",
    missionJa: "過去の旅行を正確に語り、文学的な文章で単純過去を読み取れるようになる。",
    objectives: [
      { fr: "Former et utiliser le plus-que-parfait (antériorité dans le passé)", ja: "大過去(過去の中でのさらに前の出来事)を作り使える" },
      { fr: "Reconnaître le passé simple des verbes fréquents à l'écrit", ja: "文章の中で頻出動詞の単純過去を認識できる" },
      { fr: "Combiner imparfait, passé composé et plus-que-parfait dans un récit", ja: "半過去・複合過去・大過去を組み合わせて物語を語れる" }
    ],
    vocabIds: ['w3v1', 'w3v2', 'w3v3'],
    grammarIds: ['w3g1', 'w3g2', 'w3g3'],
    readingIds: ['w3r1', 'w3r2', 'w3r3'],
    dictationIds: ['w3d1', 'w3d2', 'w3d3'],
    recapReadingId: 'w3rr',
    isMonthTest: false,
    delfFr: "DELF B2 — Raconter et comprendre un récit littéraire",
    delfJa: "DELF B2 — 物語を語り、文学的な文章を理解する"
  },
  {
    id: 'w4',
    week: 4,
    month: 1,
    titleFr: "Environnement et société",
    titleJa: "環境と社会",
    grammarFocusFr: "La voix passive",
    grammarFocusJa: "受動態",
    missionFr: "Comprendre et utiliser la voix passive, puis faire le bilan complet du premier mois (semaines 1 à 4).",
    missionJa: "受動態を理解して使えるようになり、最初の1ヶ月(第1〜4週)の総復習を行う。",
    objectives: [
      { fr: "Transformer une phrase active en phrase passive et inversement", ja: "能動文と受動文を相互に変換できる" },
      { fr: "Utiliser la voix passive avec ou sans agent", ja: "動作主の有無にかかわらず受動態を使える" },
      { fr: "Réviser l'ensemble des notions du mois 1 : conditionnel, subjonctif, plus-que-parfait, passif", ja: "1ヶ月目の全項目(条件法・接続法・大過去・受動態)を復習する" }
    ],
    vocabIds: ['w4v1', 'w4v2', 'w4v3'],
    grammarIds: ['w4g1', 'w4g2', 'w4g3'],
    readingIds: ['w4r1', 'w4r2', 'w4r3'],
    dictationIds: ['w4d1', 'w4d2', 'w4d3'],
    recapReadingId: 'w4rr',
    isMonthTest: true,
    monthWeeks: ['w1', 'w2', 'w3', 'w4'],
    delfFr: "DELF B2 — Bilan : essai argumenté",
    delfJa: "DELF B2 — 総まとめ:論説文"
  },
  {
    id: 'w5',
    week: 5,
    month: 2,
    titleFr: "Nouvelles technologies",
    titleJa: "新しいテクノロジー",
    grammarFocusFr: "Les pronoms relatifs composés",
    grammarFocusJa: "複合関係代名詞",
    missionFr: "Décrire des technologies et des situations complexes avec précision grâce aux pronoms relatifs composés.",
    missionJa: "複合関係代名詞を使って、テクノロジーや複雑な状況を的確に説明できるようになる。",
    objectives: [
      { fr: "Utiliser ce qui, ce que, ce dont pour reprendre une idée", ja: "ce qui, ce que, ce dont を使って前の内容を受けられる" },
      { fr: "Utiliser lequel, auquel, duquel après une préposition", ja: "前置詞の後で lequel, auquel, duquel を使える" },
      { fr: "Enrichir son vocabulaire des technologies et d'internet", ja: "テクノロジーとインターネットの語彙を増やす" }
    ],
    vocabIds: ['w5v1', 'w5v2', 'w5v3'],
    grammarIds: ['w5g1', 'w5g2', 'w5g3'],
    readingIds: ['w5r1', 'w5r2', 'w5r3'],
    dictationIds: ['w5d1', 'w5d2', 'w5d3'],
    recapReadingId: 'w5rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Décrire avec précision et nuance",
    delfJa: "DALF C1 — 精密にニュアンスを込めて説明する"
  },
  {
    id: 'w6',
    week: 6,
    month: 2,
    titleFr: "Santé et bien-être",
    titleJa: "健康とウェルビーイング",
    grammarFocusFr: "Le discours indirect",
    grammarFocusJa: "間接話法",
    missionFr: "Rapporter les paroles de quelqu'un au présent et au passé, avec la concordance des temps correcte.",
    missionJa: "現在と過去において、時制の一致を守りながら他人の発言を伝えられるようになる。",
    objectives: [
      { fr: "Transformer le discours direct en discours indirect", ja: "直接話法を間接話法に変換できる" },
      { fr: "Appliquer la concordance des temps (présent→imparfait, futur→conditionnel...)", ja: "時制の一致(現在→半過去、未来→条件法など)を適用できる" },
      { fr: "Utiliser le vocabulaire de la santé et du bien-être", ja: "健康とウェルビーイングの語彙を使える" }
    ],
    vocabIds: ['w6v1', 'w6v2', 'w6v3'],
    grammarIds: ['w6g1', 'w6g2', 'w6g3'],
    readingIds: ['w6r1', 'w6r2', 'w6r3'],
    dictationIds: ['w6d1', 'w6d2', 'w6d3'],
    recapReadingId: 'w6rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Rapporter un discours avec justesse",
    delfJa: "DALF C1 — 発言を正確に伝える"
  },
  {
    id: 'w7',
    week: 7,
    month: 2,
    titleFr: "Art et littérature",
    titleJa: "芸術と文学",
    grammarFocusFr: "Le gérondif et le participe présent",
    grammarFocusJa: "ジェロンディフと現在分詞",
    missionFr: "Enrichir son style à l'écrit et à l'oral en exprimant la simultanéité et la manière avec le gérondif.",
    missionJa: "ジェロンディフを使って同時性や方法を表現し、文章表現を豊かにする。",
    objectives: [
      { fr: "Former et utiliser le gérondif (en + participe présent)", ja: "ジェロンディフ(en + 現在分詞)を作り使える" },
      { fr: "Distinguer le participe présent adjectival du gérondif", ja: "形容詞的用法の現在分詞とジェロンディフを区別できる" },
      { fr: "Utiliser le vocabulaire de l'art et de la littérature", ja: "芸術と文学の語彙を使える" }
    ],
    vocabIds: ['w7v1', 'w7v2', 'w7v3'],
    grammarIds: ['w7g1', 'w7g2', 'w7g3'],
    readingIds: ['w7r1', 'w7r2', 'w7r3'],
    dictationIds: ['w7d1', 'w7d2', 'w7d3'],
    recapReadingId: 'w7rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Enrichir son style à l'écrit",
    delfJa: "DALF C1 — 文章表現を豊かにする"
  },
  {
    id: 'w8',
    week: 8,
    month: 2,
    titleFr: "Actualité et médias",
    titleJa: "ニュースとメディア",
    grammarFocusFr: "Le futur antérieur et le subjonctif passé",
    grammarFocusJa: "前未来と接続法過去",
    missionFr: "Suivre l'actualité en français, nuancer son discours avec des temps avancés, et faire le bilan final du programme.",
    missionJa: "フランス語でニュースを理解し、高度な時制で表現を洗練させ、プログラム全体の最終総復習を行う。",
    objectives: [
      { fr: "Former et utiliser le futur antérieur (action terminée avant une autre, dans le futur)", ja: "前未来(未来のある時点までに完了する行為)を作り使える" },
      { fr: "Former et utiliser le subjonctif passé", ja: "接続法過去を作り使える" },
      { fr: "Réviser l'ensemble des notions du mois 2 et faire un bilan général du programme", ja: "2ヶ月目の全項目を復習し、プログラム全体の総復習を行う" }
    ],
    vocabIds: ['w8v1', 'w8v2', 'w8v3'],
    grammarIds: ['w8g1', 'w8g2', 'w8g3'],
    readingIds: ['w8r1', 'w8r2', 'w8r3'],
    dictationIds: ['w8d1', 'w8d2', 'w8d3'],
    recapReadingId: 'w8rr',
    isMonthTest: true,
    monthWeeks: ['w5', 'w6', 'w7', 'w8'],
    delfFr: "DALF C1 — Bilan final : synthèse et compte rendu",
    delfJa: "DALF C1 — 最終総まとめ:要約とレポート"
  },

  // ============================================================
  // Mois 3 (semaines 9 à 12)
  // ============================================================
  {
    id: 'w9',
    week: 9,
    month: 3,
    titleFr: "Le style journalistique",
    titleJa: "報道の文体",
    grammarFocusFr: "La nominalisation dans les titres de presse",
    grammarFocusJa: "報道見出しにおける名詞化",
    missionFr: "Comprendre et produire des titres de presse condensés grâce à la nominalisation.",
    missionJa: "名詞化を使って、簡潔な報道の見出しを理解し作れるようになる。",
    objectives: [
      { fr: "Transformer une phrase verbale en titre nominalisé", ja: "動詞文を名詞化された見出しに変換できる" },
      { fr: "Reconnaître le style condensé propre à la presse", ja: "報道特有の簡潔な文体を認識できる" },
      { fr: "Enrichir son vocabulaire journalistique", ja: "報道関連の語彙を増やす" }
    ],
    vocabIds: ['w9v1', 'w9v2', 'w9v3'],
    grammarIds: ['w9g1', 'w9g2', 'w9g3'],
    readingIds: ['w9r1', 'w9r2', 'w9r3'],
    dictationIds: ['w9d1', 'w9d2', 'w9d3'],
    recapReadingId: 'w9rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Style journalistique et condensation",
    delfJa: "DALF C1 — 報道の文体と簡潔化"
  },
  {
    id: 'w10',
    week: 10,
    month: 3,
    titleFr: "Débats et contre-arguments",
    titleJa: "議論と反論",
    grammarFocusFr: "La concession et la restriction",
    grammarFocusJa: "譲歩と制限",
    missionFr: "Nuancer un argument en concédant un point tout en maintenant sa position.",
    missionJa: "一点を譲りながらも自分の立場を保ち、論拠にニュアンスを加える。",
    objectives: [
      { fr: "Utiliser bien que, quoique avec le subjonctif", ja: "接続法を伴う bien que, quoique を使える" },
      { fr: "Utiliser sauf que, à moins que pour restreindre une idée", ja: "sauf que, à moins que で考えを制限できる" },
      { fr: "Construire un contre-argument nuancé", ja: "ニュアンスのある反論を組み立てられる" }
    ],
    vocabIds: ['w10v1', 'w10v2', 'w10v3'],
    grammarIds: ['w10g1', 'w10g2', 'w10g3'],
    readingIds: ['w10r1', 'w10r2', 'w10r3'],
    dictationIds: ['w10d1', 'w10d2', 'w10d3'],
    recapReadingId: 'w10rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Concession et restriction dans l'argumentation",
    delfJa: "DALF C1 — 議論における譲歩と制限"
  },
  {
    id: 'w11',
    week: 11,
    month: 3,
    titleFr: "Rhétorique et persuasion",
    titleJa: "レトリックと説得",
    grammarFocusFr: "La mise en relief et l'inversion stylistique",
    grammarFocusJa: "強調構文と文体的倒置",
    missionFr: "Renforcer un discours persuasif grâce à la mise en relief et à l'inversion soutenue.",
    missionJa: "強調構文と格式のある倒置を使って説得力のある話し方を強化する。",
    objectives: [
      { fr: "Utiliser des tournures emphatiques complexes", ja: "複雑な強調構文を使える" },
      { fr: "Pratiquer l'inversion après certains adverbes en style soutenu", ja: "格式のある文体で一部の副詞の後の倒置を練習する" },
      { fr: "Construire un discours persuasif structuré", ja: "構成のとれた説得力のある話し方を組み立てられる" }
    ],
    vocabIds: ['w11v1', 'w11v2', 'w11v3'],
    grammarIds: ['w11g1', 'w11g2', 'w11g3'],
    readingIds: ['w11r1', 'w11r2', 'w11r3'],
    dictationIds: ['w11d1', 'w11d2', 'w11d3'],
    recapReadingId: 'w11rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Rhétorique et mise en relief",
    delfJa: "DALF C1 — レトリックと強調構文"
  },
  {
    id: 'w12',
    week: 12,
    month: 3,
    titleFr: "Bilan trimestriel : style et argumentation",
    titleJa: "3ヶ月総まとめ:文体と論証",
    grammarFocusFr: "Récapitulatif : nominalisation, concession, mise en relief",
    grammarFocusJa: "総まとめ:名詞化、譲歩、強調構文",
    missionFr: "Faire le bilan complet du troisième mois (semaines 9 à 12) et consolider un style argumentatif avancé.",
    missionJa: "3ヶ月目(第9〜12週)の総復習を行い、高度な論証的文体を定着させる。",
    objectives: [
      { fr: "Réviser la nominalisation, la concession et la mise en relief", ja: "名詞化、譲歩、強調構文を復習する" },
      { fr: "Produire un texte argumentatif combinant ces trois notions", ja: "この3つの項目を組み合わせた論証文を作成できる" },
      { fr: "Consolider le vocabulaire du mois", ja: "今月の語彙を定着させる" }
    ],
    vocabIds: ['w12v1', 'w12v2', 'w12v3'],
    grammarIds: ['w12g1', 'w12g2', 'w12g3'],
    readingIds: ['w12r1', 'w12r2', 'w12r3'],
    dictationIds: ['w12d1', 'w12d2', 'w12d3'],
    recapReadingId: 'w12rr',
    isMonthTest: true,
    monthWeeks: ['w9', 'w10', 'w11', 'w12'],
    delfFr: "DALF C1 — Bilan du mois 3 : style et argumentation",
    delfJa: "DALF C1 — 3ヶ月目の総まとめ:文体と論証"
  },

  // ============================================================
  // Mois 4 (semaines 13 à 16)
  // ============================================================
  {
    id: 'w13',
    week: 13,
    month: 4,
    titleFr: "Registres de langue",
    titleJa: "言葉のレベル(レジスター)",
    grammarFocusFr: "Les registres de langue en contexte",
    grammarFocusJa: "文脈における言葉のレベル",
    missionFr: "Adapter son niveau de langue selon le contexte : professionnel, amical, administratif.",
    missionJa: "職業的、親しい、行政的といった文脈に応じて言葉のレベルを調整できるようになる。",
    objectives: [
      { fr: "Distinguer registre familier, courant et soutenu", ja: "くだけた表現、標準的表現、格式ある表現を区別できる" },
      { fr: "Reformuler une phrase familière en registre soutenu", ja: "くだけた文を格式ある表現に言い換えられる" },
      { fr: "Choisir le registre approprié selon la situation", ja: "状況に応じた適切なレジスターを選べる" }
    ],
    vocabIds: ['w13v1', 'w13v2', 'w13v3'],
    grammarIds: ['w13g1', 'w13g2', 'w13g3'],
    readingIds: ['w13r1', 'w13r2', 'w13r3'],
    dictationIds: ['w13d1', 'w13d2', 'w13d3'],
    recapReadingId: 'w13rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Adapter son registre de langue",
    delfJa: "DALF C1 — 言葉のレベルを調整する"
  },
  {
    id: 'w14',
    week: 14,
    month: 4,
    titleFr: "Sciences et société",
    titleJa: "科学と社会",
    grammarFocusFr: "L'expression avancée de la cause et de la conséquence",
    grammarFocusJa: "原因と結果の高度な表現",
    missionFr: "Analyser des enjeux scientifiques en exprimant des liens de cause à effet nuancés.",
    missionJa: "ニュアンスのある因果関係を表現しながら、科学的な課題を分析する。",
    objectives: [
      { fr: "Utiliser de sorte que, si bien que pour la conséquence", ja: "結果を表す de sorte que, si bien que を使える" },
      { fr: "Utiliser sous prétexte que, étant donné que pour la cause", ja: "原因を表す sous prétexte que, étant donné que を使える" },
      { fr: "Discuter d'enjeux scientifiques en français", ja: "フランス語で科学的な課題について議論できる" }
    ],
    vocabIds: ['w14v1', 'w14v2', 'w14v3'],
    grammarIds: ['w14g1', 'w14g2', 'w14g3'],
    readingIds: ['w14r1', 'w14r2', 'w14r3'],
    dictationIds: ['w14d1', 'w14d2', 'w14d3'],
    recapReadingId: 'w14rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Cause et conséquence avancées",
    delfJa: "DALF C1 — 高度な原因と結果の表現"
  },
  {
    id: 'w15',
    week: 15,
    month: 4,
    titleFr: "Économie et enjeux financiers",
    titleJa: "経済と金融の課題",
    grammarFocusFr: "Le conditionnel passé et l'hypothèse complexe",
    grammarFocusJa: "条件法過去と複雑な仮定表現",
    missionFr: "Formuler des hypothèses complexes sur des situations économiques passées non réalisées.",
    missionJa: "実現しなかった過去の経済的状況について複雑な仮定を表現できるようになる。",
    objectives: [
      { fr: "Former le conditionnel passé", ja: "条件法過去を作れる" },
      { fr: "Utiliser si + plus-que-parfait, conditionnel passé", ja: "si + 大過去、条件法過去を使える" },
      { fr: "Discuter de scénarios économiques hypothétiques", ja: "仮定的な経済シナリオについて議論できる" }
    ],
    vocabIds: ['w15v1', 'w15v2', 'w15v3'],
    grammarIds: ['w15g1', 'w15g2', 'w15g3'],
    readingIds: ['w15r1', 'w15r2', 'w15r3'],
    dictationIds: ['w15d1', 'w15d2', 'w15d3'],
    recapReadingId: 'w15rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Conditionnel passé et hypothèse complexe",
    delfJa: "DALF C1 — 条件法過去と複雑な仮定表現"
  },
  {
    id: 'w16',
    week: 16,
    month: 4,
    titleFr: "Bilan trimestriel : nuances et hypothèses",
    titleJa: "4ヶ月総まとめ:ニュアンスと仮定表現",
    grammarFocusFr: "Récapitulatif : registres, cause/conséquence, conditionnel passé",
    grammarFocusJa: "総まとめ:レジスター、原因・結果、条件法過去",
    missionFr: "Faire le bilan complet du quatrième mois (semaines 13 à 16) et consolider les nuances avancées.",
    missionJa: "4ヶ月目(第13〜16週)の総復習を行い、高度なニュアンス表現を定着させる。",
    objectives: [
      { fr: "Réviser les registres de langue, la cause/conséquence et le conditionnel passé", ja: "言葉のレベル、原因・結果、条件法過去を復習する" },
      { fr: "Produire un texte combinant ces notions avancées", ja: "これらの高度な項目を組み合わせた文章を作成できる" },
      { fr: "Consolider le vocabulaire du mois", ja: "今月の語彙を定着させる" }
    ],
    vocabIds: ['w16v1', 'w16v2', 'w16v3'],
    grammarIds: ['w16g1', 'w16g2', 'w16g3'],
    readingIds: ['w16r1', 'w16r2', 'w16r3'],
    dictationIds: ['w16d1', 'w16d2', 'w16d3'],
    recapReadingId: 'w16rr',
    isMonthTest: true,
    monthWeeks: ['w13', 'w14', 'w15', 'w16'],
    delfFr: "DALF C1 — Bilan du mois 4 : nuances et hypothèses",
    delfJa: "DALF C1 — 4ヶ月目の総まとめ:ニュアンスと仮定表現"
  },

  // ============================================================
  // MOIS 5 — Semaines 17 à 20
  // ============================================================
  {
    id: 'w17',
    week: 17,
    month: 5,
    titleFr: "Environnement et écologie",
    titleJa: "環境と生態学",
    grammarFocusFr: "La concession et l'opposition avancées",
    grammarFocusJa: "高度な譲歩と対立表現",
    missionFr: "Débattre des enjeux environnementaux en exprimant la concession et l'opposition avec nuance.",
    missionJa: "譲歩と対立をニュアンスをもって表現しながら、環境問題について議論できるようになる。",
    objectives: [
      { fr: "Utiliser quoique, bien que + subjonctif", ja: "quoique, bien que + 接続法を使える" },
      { fr: "Utiliser le gérondif de concession (tout en + participe présent)", ja: "譲歩の現在分詞(tout en + 現在分詞)を使える" },
      { fr: "Discuter de solutions écologiques en français", ja: "フランス語で環境的な解決策について議論できる" }
    ],
    vocabIds: ['w17v1', 'w17v2', 'w17v3'],
    grammarIds: ['w17g1', 'w17g2', 'w17g3'],
    readingIds: ['w17r1', 'w17r2', 'w17r3'],
    dictationIds: ['w17d1', 'w17d2', 'w17d3'],
    recapReadingId: 'w17rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Débattre d'un enjeu environnemental",
    delfJa: "DALF C1 — 環境問題について議論する"
  },
  {
    id: 'w18',
    week: 18,
    month: 5,
    titleFr: "Politique et institutions",
    titleJa: "政治と制度",
    grammarFocusFr: "Le discours rapporté et la concordance des temps",
    grammarFocusJa: "間接話法と時制の一致",
    missionFr: "Rapporter des propos politiques ou institutionnels en appliquant correctement la concordance des temps.",
    missionJa: "時制の一致を正しく適用しながら、政治的・制度的な発言を報告できるようになる。",
    objectives: [
      { fr: "Transformer le discours direct en discours indirect", ja: "直接話法を間接話法に変換できる" },
      { fr: "Appliquer la concordance des temps au passé", ja: "過去における時制の一致を適用できる" },
      { fr: "Décrire le fonctionnement des institutions françaises", ja: "フランスの制度の仕組みを説明できる" }
    ],
    vocabIds: ['w18v1', 'w18v2', 'w18v3'],
    grammarIds: ['w18g1', 'w18g2', 'w18g3'],
    readingIds: ['w18r1', 'w18r2', 'w18r3'],
    dictationIds: ['w18d1', 'w18d2', 'w18d3'],
    recapReadingId: 'w18rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Rapporter une déclaration politique",
    delfJa: "DALF C1 — 政治的な発言を報告する"
  },
  {
    id: 'w19',
    week: 19,
    month: 5,
    titleFr: "Arts et culture",
    titleJa: "芸術と文化",
    grammarFocusFr: "Les pronoms relatifs composés",
    grammarFocusJa: "複合関係代名詞",
    missionFr: "Analyser des œuvres artistiques en utilisant des pronoms relatifs composés précis.",
    missionJa: "正確な複合関係代名詞を使いながら、芸術作品を分析できるようになる。",
    objectives: [
      { fr: "Utiliser ce à quoi, ce dont, ce sur quoi", ja: "ce à quoi, ce dont, ce sur quoi を使える" },
      { fr: "Utiliser lequel/laquelle après une préposition", ja: "前置詞の後の lequel/laquelle を使える" },
      { fr: "Commenter une œuvre d'art avec précision", ja: "芸術作品について正確に論評できる" }
    ],
    vocabIds: ['w19v1', 'w19v2', 'w19v3'],
    grammarIds: ['w19g1', 'w19g2', 'w19g3'],
    readingIds: ['w19r1', 'w19r2', 'w19r3'],
    dictationIds: ['w19d1', 'w19d2', 'w19d3'],
    recapReadingId: 'w19rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Commenter une œuvre culturelle",
    delfJa: "DALF C1 — 文化作品について論評する"
  },
  {
    id: 'w20',
    week: 20,
    month: 5,
    titleFr: "Bilan trimestriel : concession, discours rapporté, relatifs composés",
    titleJa: "5ヶ月総まとめ:譲歩、間接話法、複合関係代名詞",
    grammarFocusFr: "Récapitulatif : concession/opposition, discours rapporté, pronoms relatifs composés",
    grammarFocusJa: "総まとめ:譲歩・対立、間接話法、複合関係代名詞",
    missionFr: "Faire le bilan complet du cinquième mois (semaines 17 à 20) et consolider ces structures avancées.",
    missionJa: "5ヶ月目(第17〜20週)の総復習を行い、これらの高度な構造を定着させる。",
    objectives: [
      { fr: "Réviser la concession, le discours rapporté et les relatifs composés", ja: "譲歩、間接話法、複合関係代名詞を復習する" },
      { fr: "Produire un texte combinant ces structures avancées", ja: "これらの高度な構造を組み合わせた文章を作成できる" },
      { fr: "Consolider le vocabulaire du mois", ja: "今月の語彙を定着させる" }
    ],
    vocabIds: ['w20v1', 'w20v2', 'w20v3'],
    grammarIds: ['w20g1', 'w20g2', 'w20g3'],
    readingIds: ['w20r1', 'w20r2', 'w20r3'],
    dictationIds: ['w20d1', 'w20d2', 'w20d3'],
    recapReadingId: 'w20rr',
    isMonthTest: true,
    monthWeeks: ['w17', 'w18', 'w19', 'w20'],
    delfFr: "DALF C1 — Bilan du mois 5 : concession, discours rapporté, relatifs composés",
    delfJa: "DALF C1 — 5ヶ月目の総まとめ:譲歩、間接話法、複合関係代名詞"
  },

  // ============================================================
  // MOIS 6 — Semaines 21 à 24
  // ============================================================
  {
    id: 'w21',
    week: 21,
    month: 6,
    titleFr: "Philosophie et pensée critique",
    titleJa: "哲学と批判的思考",
    grammarFocusFr: "Le subjonctif après le doute et l'opinion (avancé) et le subjonctif passé",
    grammarFocusJa: "疑いと意見の後の接続法(上級)と接続法過去",
    missionFr: "Argumenter sur des questions philosophiques en maîtrisant le subjonctif passé et les nuances de doute.",
    missionJa: "接続法過去と疑いのニュアンスを使いこなしながら、哲学的な問いについて論じられるようになる。",
    objectives: [
      { fr: "Former et utiliser le subjonctif passé", ja: "接続法過去を作り、使うことができる" },
      { fr: "Nuancer le doute et l'opinion (je doute que, il n'est pas certain que)", ja: "疑いと意見のニュアンスをつけられる(je doute que, il n'est pas certain que)" },
      { fr: "Discuter de questions philosophiques en français", ja: "フランス語で哲学的な問いについて議論できる" }
    ],
    vocabIds: ['w21v1', 'w21v2', 'w21v3'],
    grammarIds: ['w21g1', 'w21g2', 'w21g3'],
    readingIds: ['w21r1', 'w21r2', 'w21r3'],
    dictationIds: ['w21d1', 'w21d2', 'w21d3'],
    recapReadingId: 'w21rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Argumenter sur une question philosophique",
    delfJa: "DALF C1 — 哲学的な問いについて論じる"
  },
  {
    id: 'w22',
    week: 22,
    month: 6,
    titleFr: "Histoire et mémoire",
    titleJa: "歴史と記憶",
    grammarFocusFr: "Le récit historique : reconnaître le passé simple et le plus-que-parfait avancé",
    grammarFocusJa: "歴史的な語り:単純過去の識別と高度な大過去",
    missionFr: "Comprendre des récits historiques en reconnaissant le passé simple et en utilisant le plus-que-parfait avec précision.",
    missionJa: "単純過去を識別し、大過去を正確に使いながら、歴史的な物語を理解できるようになる。",
    objectives: [
      { fr: "Reconnaître les formes du passé simple à l'écrit", ja: "書き言葉における単純過去の形を識別できる" },
      { fr: "Utiliser le plus-que-parfait pour l'antériorité dans un récit", ja: "物語の中で先行性を表す大過去を使える" },
      { fr: "Discuter d'événements historiques et de mémoire collective", ja: "歴史的な出来事と集団的記憶について議論できる" }
    ],
    vocabIds: ['w22v1', 'w22v2', 'w22v3'],
    grammarIds: ['w22g1', 'w22g2', 'w22g3'],
    readingIds: ['w22r1', 'w22r2', 'w22r3'],
    dictationIds: ['w22d1', 'w22d2', 'w22d3'],
    recapReadingId: 'w22rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Analyser un événement historique",
    delfJa: "DALF C1 — 歴史的な出来事を分析する"
  },
  {
    id: 'w23',
    week: 23,
    month: 6,
    titleFr: "Santé et bioéthique",
    titleJa: "健康と生命倫理",
    grammarFocusFr: "L'expression de la restriction et de l'exception",
    grammarFocusJa: "制限と例外の表現",
    missionFr: "Débattre de questions bioéthiques en exprimant précisément la restriction et l'exception.",
    missionJa: "制限と例外を正確に表現しながら、生命倫理の問題について議論できるようになる。",
    objectives: [
      { fr: "Utiliser ne... que, sauf que pour la restriction", ja: "制限を表す ne...que, sauf que を使える" },
      { fr: "Utiliser à moins que + subjonctif pour l'exception", ja: "例外を表す à moins que + 接続法を使える" },
      { fr: "Discuter de questions de santé et d'éthique médicale", ja: "健康と医療倫理の問題について議論できる" }
    ],
    vocabIds: ['w23v1', 'w23v2', 'w23v3'],
    grammarIds: ['w23g1', 'w23g2', 'w23g3'],
    readingIds: ['w23r1', 'w23r2', 'w23r3'],
    dictationIds: ['w23d1', 'w23d2', 'w23d3'],
    recapReadingId: 'w23rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Débattre d'une question bioéthique",
    delfJa: "DALF C1 — 生命倫理の問題について議論する"
  },
  {
    id: 'w24',
    week: 24,
    month: 6,
    titleFr: "Bilan trimestriel : subjonctif passé, récit historique, restriction",
    titleJa: "6ヶ月総まとめ:接続法過去、歴史的な語り、制限表現",
    grammarFocusFr: "Récapitulatif : subjonctif passé, passé simple/plus-que-parfait, restriction/exception",
    grammarFocusJa: "総まとめ:接続法過去、単純過去・大過去、制限・例外",
    missionFr: "Faire le bilan complet du sixième mois (semaines 21 à 24) et consolider ces notions avancées.",
    missionJa: "6ヶ月目(第21〜24週)の総復習を行い、これらの高度な項目を定着させる。",
    objectives: [
      { fr: "Réviser le subjonctif passé, le récit historique et la restriction", ja: "接続法過去、歴史的な語り、制限表現を復習する" },
      { fr: "Produire un texte combinant ces notions avancées", ja: "これらの高度な項目を組み合わせた文章を作成できる" },
      { fr: "Consolider le vocabulaire du mois", ja: "今月の語彙を定着させる" }
    ],
    vocabIds: ['w24v1', 'w24v2', 'w24v3'],
    grammarIds: ['w24g1', 'w24g2', 'w24g3'],
    readingIds: ['w24r1', 'w24r2', 'w24r3'],
    dictationIds: ['w24d1', 'w24d2', 'w24d3'],
    recapReadingId: 'w24rr',
    isMonthTest: true,
    monthWeeks: ['w21', 'w22', 'w23', 'w24'],
    delfFr: "DALF C1 — Bilan du mois 6 : subjonctif passé, récit historique, restriction",
    delfJa: "DALF C1 — 6ヶ月目の総まとめ:接続法過去、歴史的な語り、制限表現"
  },

  // ============================================================
  // MOIS 7 — Semaines 25 à 28
  // ============================================================
  {
    id: 'w25',
    week: 25,
    month: 7,
    titleFr: "Voyage et interculturalité",
    titleJa: "旅行と異文化理解",
    grammarFocusFr: "Prépositions et locutions prépositives avancées",
    grammarFocusJa: "高度な前置詞と前置詞的表現",
    missionFr: "Décrire des expériences interculturelles en utilisant des locutions prépositives précises.",
    missionJa: "正確な前置詞的表現を使いながら、異文化での経験を説明できるようになる。",
    objectives: [
      { fr: "Utiliser au sein de, à l'égard de, en dépit de", ja: "au sein de, à l'égard de, en dépit de を使える" },
      { fr: "Nuancer un point de vue interculturel", ja: "異文化的な視点にニュアンスをつけられる" },
      { fr: "Raconter une expérience de voyage avec précision", ja: "旅行経験を正確に語ることができる" }
    ],
    vocabIds: ['w25v1', 'w25v2', 'w25v3'],
    grammarIds: ['w25g1', 'w25g2', 'w25g3'],
    readingIds: ['w25r1', 'w25r2', 'w25r3'],
    dictationIds: ['w25d1', 'w25d2', 'w25d3'],
    recapReadingId: 'w25rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Décrire une expérience interculturelle",
    delfJa: "DALF C1 — 異文化での経験を説明する"
  },
  {
    id: 'w26',
    week: 26,
    month: 7,
    titleFr: "Médias et désinformation",
    titleJa: "メディアと偽情報",
    grammarFocusFr: "La nominalisation et le style journalistique",
    grammarFocusJa: "名詞化と報道の文体",
    missionFr: "Analyser des articles de presse en reconnaissant et en produisant des nominalisations.",
    missionJa: "名詞化を識別し、自ら作りながら、報道記事を分析できるようになる。",
    objectives: [
      { fr: "Transformer une phrase verbale en groupe nominal", ja: "動詞的な文を名詞的なグループに変換できる" },
      { fr: "Reconnaître le style journalistique condensé", ja: "簡潔な報道の文体を識別できる" },
      { fr: "Discuter de la désinformation et de l'esprit critique", ja: "偽情報と批判的思考について議論できる" }
    ],
    vocabIds: ['w26v1', 'w26v2', 'w26v3'],
    grammarIds: ['w26g1', 'w26g2', 'w26g3'],
    readingIds: ['w26r1', 'w26r2', 'w26r3'],
    dictationIds: ['w26d1', 'w26d2', 'w26d3'],
    recapReadingId: 'w26rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Analyser une source d'information",
    delfJa: "DALF C1 — 情報源を分析する"
  },
  {
    id: 'w27',
    week: 27,
    month: 7,
    titleFr: "Littérature et style",
    titleJa: "文学と文体",
    grammarFocusFr: "Les figures de style et l'ironie à l'écrit",
    grammarFocusJa: "文体技法と書き言葉における皮肉",
    missionFr: "Analyser des extraits littéraires en identifiant les figures de style et les effets d'ironie.",
    missionJa: "文体技法と皮肉の効果を識別しながら、文学作品の一節を分析できるようになる。",
    objectives: [
      { fr: "Identifier métaphore, antithèse, litote, euphémisme", ja: "隠喩、対比法、緩叙法、婉曲表現を識別できる" },
      { fr: "Reconnaître l'ironie et le second degré à l'écrit", ja: "書き言葉における皮肉と裏の意味を識別できる" },
      { fr: "Commenter un style littéraire avec un vocabulaire précis", ja: "正確な語彙を使って文学的な文体について論評できる" }
    ],
    vocabIds: ['w27v1', 'w27v2', 'w27v3'],
    grammarIds: ['w27g1', 'w27g2', 'w27g3'],
    readingIds: ['w27r1', 'w27r2', 'w27r3'],
    dictationIds: ['w27d1', 'w27d2', 'w27d3'],
    recapReadingId: 'w27rr',
    isMonthTest: false,
    delfFr: "DALF C1 — Commenter un texte littéraire",
    delfJa: "DALF C1 — 文学的な文章について論評する"
  },
  {
    id: 'w28',
    week: 28,
    month: 7,
    titleFr: "Bilan final : synthèse du programme",
    titleJa: "最終総まとめ:プログラムの総括",
    grammarFocusFr: "Récapitulatif final : locutions prépositives, nominalisation, figures de style",
    grammarFocusJa: "最終総まとめ:前置詞的表現、名詞化、文体技法",
    missionFr: "Faire le bilan complet du septième mois (semaines 25 à 28) et clôturer le programme de 28 semaines.",
    missionJa: "7ヶ月目(第25〜28週)の総復習を行い、28週間のプログラムを締めくくる。",
    objectives: [
      { fr: "Réviser les locutions prépositives, la nominalisation et les figures de style", ja: "前置詞的表現、名詞化、文体技法を復習する" },
      { fr: "Produire un texte de synthèse final combinant les notions avancées du programme", ja: "プログラムの高度な項目を組み合わせた最終総合文章を作成できる" },
      { fr: "Consolider l'ensemble du vocabulaire du mois", ja: "今月の語彙全体を定着させる" }
    ],
    vocabIds: ['w28v1', 'w28v2', 'w28v3'],
    grammarIds: ['w28g1', 'w28g2', 'w28g3'],
    readingIds: ['w28r1', 'w28r2', 'w28r3'],
    dictationIds: ['w28d1', 'w28d2', 'w28d3'],
    recapReadingId: 'w28rr',
    isMonthTest: true,
    monthWeeks: ['w25', 'w26', 'w27', 'w28'],
    delfFr: "DALF C1 — Bilan final du programme",
    delfJa: "DALF C1 — プログラム最終総まとめ"
  }
];

// --------------------------------------------------------
// Vocabulaire — 3 ensembles thématiques par semaine (8 mots chacun)
// + 4 ensembles bonus (accessibles uniquement en exploration libre)
// --------------------------------------------------------
const VOCAB_SETS = {
  // ---- Semaine 1 : La vie professionnelle ----
  w1v1: {
    titleFr: "Le bureau et l'entreprise", titleJa: "オフィスと会社",
    words: [
      { fr: "un entretien d'embauche", ja: "採用面接", exampleFr: "J'ai un entretien d'embauche demain matin.", exampleJa: "明日の朝、採用面接があります。" },
      { fr: "un(e) collègue", ja: "同僚", exampleFr: "Ma collègue m'a aidé sur ce dossier.", exampleJa: "同僚がこの案件を手伝ってくれました。" },
      { fr: "une réunion", ja: "会議", exampleFr: "La réunion a duré deux heures.", exampleJa: "会議は2時間続きました。" },
      { fr: "un délai", ja: "期限、締め切り", exampleFr: "Le délai est très serré cette semaine.", exampleJa: "今週の締め切りはとても厳しいです。" },
      { fr: "gérer (un projet)", ja: "(プロジェクトを)管理する", exampleFr: "Elle gère une équipe de dix personnes.", exampleJa: "彼女は10人のチームを管理しています。" },
      { fr: "le salaire", ja: "給料", exampleFr: "Le salaire proposé est raisonnable.", exampleJa: "提示された給料は妥当です。" },
      { fr: "un contrat", ja: "契約(書)", exampleFr: "J'ai signé mon contrat hier.", exampleJa: "昨日契約書に署名しました。" },
      { fr: "le télétravail", ja: "テレワーク、リモートワーク", exampleFr: "Le télétravail est devenu courant depuis la pandémie.", exampleJa: "パンデミック以降、テレワークは一般的になりました。" }
    ]
  },
  w1v2: {
    titleFr: "Compétences et qualités professionnelles", titleJa: "職業的なスキルと資質",
    words: [
      { fr: "rigoureux / rigoureuse", ja: "厳密な、几帳面な", exampleFr: "Il est très rigoureux dans son travail.", exampleJa: "彼は仕事において非常に几帳面です。" },
      { fr: "autonome", ja: "自主的な、自律した", exampleFr: "On recherche une personne autonome et motivée.", exampleJa: "自律的で意欲的な人材を探しています。" },
      { fr: "négocier", ja: "交渉する", exampleFr: "Nous devons négocier les termes du contrat.", exampleJa: "契約の条件を交渉しなければなりません。" },
      { fr: "un point fort / un point faible", ja: "強み・弱み", exampleFr: "Mon point fort est l'organisation ; mon point faible, la patience.", exampleJa: "私の強みは整理力、弱みは忍耐力です。" },
      { fr: "polyvalent(e)", ja: "多才な、多岐にわたる能力を持つ", exampleFr: "C'est un employé polyvalent, capable de tout faire.", exampleJa: "彼は多才な社員で、何でもできます。" },
      { fr: "faire preuve de (qualité)", ja: "(資質を)示す", exampleFr: "Elle a fait preuve de beaucoup de créativité.", exampleJa: "彼女は多くの創造性を示しました。" },
      { fr: "atteindre un objectif", ja: "目標を達成する", exampleFr: "L'équipe a atteint tous ses objectifs ce trimestre.", exampleJa: "チームは今四半期の目標をすべて達成しました。" },
      { fr: "un défi", ja: "挑戦、課題", exampleFr: "Ce projet représente un vrai défi pour nous.", exampleJa: "このプロジェクトは私たちにとって本当の挑戦です。" }
    ]
  },
  w1v3: {
    titleFr: "Expressions de politesse et suggestions", titleJa: "丁寧な表現と提案",
    words: [
      { fr: "je voudrais", ja: "〜したいのですが(丁寧)", exampleFr: "Je voudrais vous poser une question.", exampleJa: "一つ質問させていただきたいのですが。" },
      { fr: "pourriez-vous...?", ja: "〜していただけますか?", exampleFr: "Pourriez-vous m'envoyer le document par e-mail ?", exampleJa: "その資料をメールで送っていただけますか?" },
      { fr: "il serait possible de...", ja: "〜することは可能でしょうか", exampleFr: "Il serait possible de reporter la réunion ?", exampleJa: "会議を延期することは可能でしょうか?" },
      { fr: "auriez-vous l'amabilité de...?", ja: "恐れ入りますが〜していただけますか(非常に丁寧)", exampleFr: "Auriez-vous l'amabilité de patienter un instant ?", exampleJa: "少々お待ちいただけますでしょうか。", noteFr: "Registre très soutenu, utilisé surtout à l'écrit ou dans un contexte très formel.", noteJa: "非常に格式の高い言い方。主に書面や非常にフォーマルな場面で使われる。" },
      { fr: "à votre convenance", ja: "ご都合のよろしいときに", exampleFr: "Répondez-moi à votre convenance.", exampleJa: "ご都合のよろしいときにお返事ください。" },
      { fr: "je me permets de...", ja: "失礼ながら〜させていただきます", exampleFr: "Je me permets de vous relancer au sujet du dossier.", exampleJa: "失礼ながら、その件についてもう一度ご連絡いたします。" },
      { fr: "dans la mesure du possible", ja: "可能な限り", exampleFr: "Merci de répondre dans la mesure du possible avant vendredi.", exampleJa: "可能な限り金曜日までにご返答ください。" },
      { fr: "cela m'arrangerait de...", ja: "〜していただけると助かります", exampleFr: "Cela m'arrangerait de commencer un peu plus tard.", exampleJa: "少し遅めに始めていただけると助かります。" }
    ]
  },

  // ---- Semaine 2 : Opinions et débats ----
  w2v1: {
    titleFr: "Exprimer une opinion", titleJa: "意見を述べる",
    words: [
      { fr: "à mon avis", ja: "私の意見では", exampleFr: "À mon avis, cette solution est la meilleure.", exampleJa: "私の意見では、この解決策が一番良いです。" },
      { fr: "je suis convaincu(e) que", ja: "〜だと確信している", exampleFr: "Je suis convaincue que ce projet va réussir.", exampleJa: "このプロジェクトは成功すると確信しています。" },
      { fr: "je doute que", ja: "〜だとは思えない、疑わしい", exampleFr: "Je doute que cette mesure soit efficace.", exampleJa: "この対策が効果的だとは思えません。" },
      { fr: "il me semble que", ja: "〜のように思われる", exampleFr: "Il me semble que la situation s'améliore.", exampleJa: "状況は改善しているように思われます。" },
      { fr: "partager un point de vue", ja: "意見を共有する", exampleFr: "Je partage entièrement votre point de vue.", exampleJa: "あなたの意見に完全に同意します。" },
      { fr: "s'opposer à", ja: "〜に反対する", exampleFr: "Beaucoup de citoyens s'opposent à cette réforme.", exampleJa: "多くの市民がこの改革に反対しています。" },
      { fr: "remettre en question", ja: "疑問視する、見直す", exampleFr: "Il faut remettre en question nos habitudes.", exampleJa: "私たちの習慣を見直す必要があります。" },
      { fr: "un point de vue nuancé", ja: "ニュアンスのある(バランスの取れた)見方", exampleFr: "Elle a présenté un point de vue nuancé sur la question.", exampleJa: "彼女はその問題についてバランスの取れた見方を示しました。" }
    ]
  },
  w2v2: {
    titleFr: "Connecteurs logiques et nuance", titleJa: "論理的な接続語とニュアンス",
    words: [
      { fr: "cependant", ja: "しかしながら", exampleFr: "La solution est simple ; cependant, elle coûte cher.", exampleJa: "その解決策は簡単ですが、しかしながら費用がかかります。" },
      { fr: "néanmoins", ja: "それにもかかわらず", exampleFr: "Le projet est ambitieux, néanmoins réalisable.", exampleJa: "このプロジェクトは野心的ですが、それにもかかわらず実現可能です。" },
      { fr: "par conséquent", ja: "その結果として", exampleFr: "Il a plu toute la nuit ; par conséquent, la route est fermée.", exampleJa: "一晩中雨が降ったため、その結果道路が閉鎖されています。" },
      { fr: "en revanche", ja: "それに対して、一方で", exampleFr: "Le premier modèle est cher ; en revanche, il dure plus longtemps.", exampleJa: "最初のモデルは高価ですが、一方でより長持ちします。" },
      { fr: "dans la mesure où", ja: "〜である限りにおいて", exampleFr: "Dans la mesure où le budget le permet, nous accepterons.", exampleJa: "予算が許す限りにおいて、私たちは受け入れます。" },
      { fr: "quoique + subjonctif", ja: "〜ではあるが(接続法を伴う)", exampleFr: "Quoique le projet soit risqué, nous allons le tenter.", exampleJa: "このプロジェクトはリスクがあるとはいえ、挑戦してみます。" },
      { fr: "de surcroît", ja: "その上、さらに", exampleFr: "Le trajet est long et, de surcroît, fatigant.", exampleJa: "その道は長く、その上疲れるものです。" },
      { fr: "il n'en demeure pas moins que", ja: "そうであるとしても、依然として〜である", exampleFr: "Il n'en demeure pas moins que le problème existe.", exampleJa: "そうであるとしても、問題は依然として存在します。" }
    ]
  },
  w2v3: {
    titleFr: "Sujets de société", titleJa: "社会的なテーマ",
    words: [
      { fr: "l'éducation", ja: "教育", exampleFr: "L'éducation est un enjeu majeur pour l'avenir.", exampleJa: "教育は将来にとって重要な課題です。" },
      { fr: "une inégalité", ja: "不平等", exampleFr: "Les inégalités sociales restent un problème important.", exampleJa: "社会的不平等は依然として重要な問題です。" },
      { fr: "un enjeu", ja: "課題、賭けられているもの", exampleFr: "C'est un enjeu de santé publique.", exampleJa: "それは公衆衛生上の課題です。" },
      { fr: "sensibiliser (le public)", ja: "(人々の)意識を高める", exampleFr: "Cette campagne vise à sensibiliser les jeunes.", exampleJa: "このキャンペーンは若者の意識を高めることを目的としています。" },
      { fr: "un débat de société", ja: "社会的な議論", exampleFr: "L'interdiction des écrans fait l'objet d'un débat de société.", exampleJa: "画面の使用禁止は社会的な議論の対象です。" },
      { fr: "la justice sociale", ja: "社会的正義", exampleFr: "Ils militent pour davantage de justice sociale.", exampleJa: "彼らはより多くの社会的正義を求めて活動しています。" },
      { fr: "une réforme", ja: "改革", exampleFr: "La réforme des retraites a provoqué de nombreuses grèves.", exampleJa: "年金改革は多くのストライキを引き起こしました。" },
      { fr: "un consensus", ja: "合意", exampleFr: "Il est difficile de trouver un consensus sur ce sujet.", exampleJa: "この問題について合意を見出すのは難しいです。" }
    ]
  },

  // ---- Semaine 3 : Voyages et culture ----
  w3v1: {
    titleFr: "Voyage et tourisme", titleJa: "旅行と観光",
    words: [
      { fr: "un itinéraire", ja: "旅程、経路", exampleFr: "Nous avons préparé notre itinéraire à l'avance.", exampleJa: "私たちは事前に旅程を準備しました。" },
      { fr: "l'hébergement", ja: "宿泊(施設)", exampleFr: "L'hébergement était inclus dans le prix du voyage.", exampleJa: "宿泊は旅行代金に含まれていました。" },
      { fr: "le dépaysement", ja: "異国情緒、非日常感", exampleFr: "Ce voyage m'a offert un vrai dépaysement.", exampleJa: "この旅行は本当の異国情緒を与えてくれました。" },
      { fr: "un site touristique", ja: "観光地", exampleFr: "Ce site touristique attire des milliers de visiteurs.", exampleJa: "この観光地には数千人の観光客が訪れます。" },
      { fr: "flâner", ja: "ぶらぶら歩く、散策する", exampleFr: "J'aime flâner dans les rues de Paris.", exampleJa: "パリの街をぶらぶら歩くのが好きです。" },
      { fr: "un imprévu", ja: "予期せぬこと、アクシデント", exampleFr: "Malgré un imprévu, nous avons attrapé notre train.", exampleJa: "予期せぬことがありましたが、電車に乗ることができました。" },
      { fr: "le patrimoine", ja: "遺産、文化財", exampleFr: "Ce château fait partie du patrimoine national.", exampleJa: "この城は国の遺産の一部です。" },
      { fr: "une escale", ja: "経由地、寄港地", exampleFr: "Nous avons fait une escale de trois heures à Dubaï.", exampleJa: "ドバイで3時間の経由をしました。" }
    ]
  },
  w3v2: {
    titleFr: "Sensations et impressions de voyage", titleJa: "旅の感覚と印象",
    words: [
      { fr: "être dépaysé(e)", ja: "異国情緒を感じる、環境の変化に驚く", exampleFr: "J'étais complètement dépaysé en arrivant au Japon.", exampleJa: "日本に着いたとき、完全に異国情緒を感じました。" },
      { fr: "un souvenir marquant", ja: "印象深い思い出", exampleFr: "Ce coucher de soleil reste un souvenir marquant.", exampleJa: "その夕日は印象深い思い出として残っています。" },
      { fr: "s'émerveiller", ja: "感嘆する、驚き喜ぶ", exampleFr: "Les enfants se sont émerveillés devant la cascade.", exampleJa: "子供たちは滝を見て感嘆しました。" },
      { fr: "une découverte inattendue", ja: "予期しない発見", exampleFr: "Ce petit village fut une découverte inattendue.", exampleJa: "この小さな村は予期しない発見でした。" },
      { fr: "avoir le mal du pays", ja: "ホームシックになる", exampleFr: "Après trois mois, elle avait le mal du pays.", exampleJa: "3ヶ月後、彼女はホームシックになりました。" },
      { fr: "un choc culturel", ja: "文化的衝撃", exampleFr: "Le choc culturel a été fort les premiers jours.", exampleJa: "最初の数日間、文化的衝撃は強かったです。" },
      { fr: "élargir son horizon", ja: "視野を広げる", exampleFr: "Voyager permet vraiment d'élargir son horizon.", exampleJa: "旅行は本当に視野を広げてくれます。" },
      { fr: "au fil du voyage", ja: "旅を通じて、旅の間に", exampleFr: "Au fil du voyage, nous avons appris à nous adapter.", exampleJa: "旅を通じて、私たちは適応することを学びました。" }
    ]
  },
  w3v3: {
    titleFr: "Culture et traditions françaises", titleJa: "フランスの文化と伝統",
    words: [
      { fr: "une fête traditionnelle", ja: "伝統的な祭り", exampleFr: "Le 14 juillet est une fête traditionnelle importante en France.", exampleJa: "7月14日はフランスの重要な伝統的な祭りです。" },
      { fr: "un terroir", ja: "地方の風土(食文化と結びついた土地)", exampleFr: "Ce fromage est un produit typique du terroir normand.", exampleJa: "このチーズはノルマンディー地方の典型的な産物です。" },
      { fr: "une coutume", ja: "習慣、しきたり", exampleFr: "C'est une coutume locale de partager la galette en janvier.", exampleJa: "1月にガレットを分け合うのは地元の習慣です。" },
      { fr: "un dicton", ja: "ことわざ、格言", exampleFr: "Il existe un dicton pour presque chaque situation.", exampleJa: "ほとんどの状況に対応することわざがあります。" },
      { fr: "le patrimoine gastronomique", ja: "食文化遺産", exampleFr: "La baguette fait partie du patrimoine gastronomique français.", exampleJa: "バゲットはフランスの食文化遺産の一部です。" },
      { fr: "une région viticole", ja: "ワイン産地", exampleFr: "La Bourgogne est une célèbre région viticole.", exampleJa: "ブルゴーニュは有名なワイン産地です。" },
      { fr: "un savoir-faire artisanal", ja: "職人の技術", exampleFr: "Ce vase illustre un savoir-faire artisanal transmis depuis des générations.", exampleJa: "この花瓶は世代を超えて伝わる職人の技術を表しています。" },
      { fr: "s'imprégner d'une culture", ja: "文化に浸る、染まる", exampleFr: "Rien de mieux qu'un long séjour pour s'imprégner d'une culture.", exampleJa: "文化に浸るには長期滞在が一番です。" }
    ]
  },

  // ---- Semaine 4 : Environnement et société ----
  w4v1: {
    titleFr: "Environnement et climat", titleJa: "環境と気候",
    words: [
      { fr: "le réchauffement climatique", ja: "気候の温暖化", exampleFr: "Le réchauffement climatique menace de nombreux écosystèmes.", exampleJa: "気候の温暖化は多くの生態系を脅かしています。" },
      { fr: "une énergie renouvelable", ja: "再生可能エネルギー", exampleFr: "Le pays investit massivement dans les énergies renouvelables.", exampleJa: "その国は再生可能エネルギーに大々的に投資しています。" },
      { fr: "la pollution", ja: "汚染、公害", exampleFr: "La pollution de l'air augmente dans les grandes villes.", exampleJa: "大都市では大気汚染が増加しています。" },
      { fr: "la biodiversité", ja: "生物多様性", exampleFr: "Cette forêt abrite une biodiversité exceptionnelle.", exampleJa: "この森は非常に豊かな生物多様性を有しています。" },
      { fr: "une empreinte carbone", ja: "カーボンフットプリント(二酸化炭素排出量)", exampleFr: "Prendre le train réduit son empreinte carbone.", exampleJa: "電車を利用することでカーボンフットプリントを減らせます。" },
      { fr: "épuiser (des ressources)", ja: "(資源を)使い果たす", exampleFr: "Nous épuisons les ressources naturelles trop rapidement.", exampleJa: "私たちは自然資源を早すぎるスピードで使い果たしています。" },
      { fr: "une catastrophe naturelle", ja: "自然災害", exampleFr: "Les catastrophes naturelles se multiplient ces dernières années.", exampleJa: "近年、自然災害が増加しています。" },
      { fr: "préserver", ja: "保護する、保全する", exampleFr: "Il est urgent de préserver les océans.", exampleJa: "海洋を保護することが急務です。" }
    ]
  },
  w4v2: {
    titleFr: "Écologie au quotidien", titleJa: "日常生活の中のエコロジー",
    words: [
      { fr: "le recyclage", ja: "リサイクル", exampleFr: "Le recyclage du verre est très efficace en France.", exampleJa: "フランスではガラスのリサイクルが非常に効果的です。" },
      { fr: "un déchet", ja: "ゴミ、廃棄物", exampleFr: "Nous produisons trop de déchets plastiques.", exampleJa: "私たちはプラスチックゴミを作りすぎています。" },
      { fr: "le gaspillage alimentaire", ja: "食品ロス", exampleFr: "Ce supermarché lutte contre le gaspillage alimentaire.", exampleJa: "このスーパーは食品ロスと戦っています。" },
      { fr: "réduire sa consommation", ja: "消費を減らす", exampleFr: "Beaucoup de familles cherchent à réduire leur consommation d'énergie.", exampleJa: "多くの家庭がエネルギー消費を減らそうとしています。" },
      { fr: "le vrac", ja: "量り売り、無包装販売", exampleFr: "De plus en plus de magasins proposent des produits en vrac.", exampleJa: "量り売りの商品を提供する店がますます増えています。" },
      { fr: "un mode de vie durable", ja: "持続可能な生活様式", exampleFr: "Adopter un mode de vie durable demande des efforts au quotidien.", exampleJa: "持続可能な生活様式を取り入れるには日々の努力が必要です。" },
      { fr: "compostable", ja: "堆肥化可能な", exampleFr: "Cet emballage est entièrement compostable.", exampleJa: "この包装は完全に堆肥化可能です。" },
      { fr: "l'empreinte écologique", ja: "エコロジカル・フットプリント", exampleFr: "Chacun peut réduire son empreinte écologique.", exampleJa: "誰もがエコロジカル・フットプリントを減らすことができます。" }
    ]
  },
  w4v3: {
    titleFr: "Engagement citoyen et bénévolat", titleJa: "市民の関与とボランティア活動",
    words: [
      { fr: "une association", ja: "協会、団体", exampleFr: "Elle est bénévole dans une association humanitaire.", exampleJa: "彼女は人道支援団体でボランティアをしています。" },
      { fr: "le bénévolat", ja: "ボランティア活動", exampleFr: "Le bénévolat occupe une place importante dans sa vie.", exampleJa: "ボランティア活動は彼女の生活の中で重要な位置を占めています。" },
      { fr: "s'engager (pour une cause)", ja: "(ある目的のために)関与する、取り組む", exampleFr: "De nombreux jeunes s'engagent pour le climat.", exampleJa: "多くの若者が気候問題に取り組んでいます。" },
      { fr: "une pétition", ja: "請願、署名活動", exampleFr: "Ils ont lancé une pétition pour protéger la forêt.", exampleJa: "彼らは森を守るための署名活動を始めました。" },
      { fr: "une manifestation", ja: "デモ、抗議活動", exampleFr: "Une grande manifestation a eu lieu samedi dernier.", exampleJa: "先週の土曜日に大きなデモがありました。" },
      { fr: "faire un don", ja: "寄付をする", exampleFr: "Nous avons fait un don à une association locale.", exampleJa: "私たちは地元の団体に寄付をしました。" },
      { fr: "sensibiliser la communauté", ja: "地域社会の意識を高める", exampleFr: "L'école organise des ateliers pour sensibiliser la communauté.", exampleJa: "学校は地域社会の意識を高めるためのワークショップを開催しています。" },
      { fr: "un citoyen engagé", ja: "社会参加意識の高い市民", exampleFr: "C'est un citoyen engagé, très actif dans son quartier.", exampleJa: "彼は地域で非常に活発な、社会参加意識の高い市民です。" }
    ]
  },

  // ---- Semaine 5 : Nouvelles technologies ----
  w5v1: {
    titleFr: "Intelligence artificielle et innovation", titleJa: "人工知能とイノベーション",
    words: [
      { fr: "l'intelligence artificielle", ja: "人工知能", exampleFr: "L'intelligence artificielle transforme de nombreux secteurs.", exampleJa: "人工知能は多くの分野を変革しています。" },
      { fr: "un algorithme", ja: "アルゴリズム", exampleFr: "Cet algorithme recommande des vidéos selon vos goûts.", exampleJa: "このアルゴリズムはあなたの好みに応じて動画を推薦します。" },
      { fr: "automatiser", ja: "自動化する", exampleFr: "L'usine a automatisé une grande partie de sa production.", exampleJa: "その工場は生産の大部分を自動化しました。" },
      { fr: "une innovation de rupture", ja: "破壊的イノベーション", exampleFr: "Le smartphone a été une innovation de rupture majeure.", exampleJa: "スマートフォンは主要な破壊的イノベーションでした。" },
      { fr: "la réalité virtuelle", ja: "仮想現実(VR)", exampleFr: "La réalité virtuelle est de plus en plus utilisée en formation.", exampleJa: "仮想現実は研修分野でますます使われています。" },
      { fr: "un objet connecté", ja: "IoT機器、コネクテッドデバイス", exampleFr: "Ma montre est un objet connecté qui suit mon activité.", exampleJa: "私の時計は活動を記録するコネクテッドデバイスです。" },
      { fr: "obsolète", ja: "廃れた、旧式の", exampleFr: "Cet appareil est devenu obsolète en quelques années.", exampleJa: "この機器は数年で旧式になりました。" },
      { fr: "à la pointe de la technologie", ja: "最先端技術の", exampleFr: "Cette entreprise est à la pointe de la technologie.", exampleJa: "この会社は最先端技術を持っています。" }
    ]
  },
  w5v2: {
    titleFr: "Internet et réseaux sociaux", titleJa: "インターネットとソーシャルネットワーク",
    words: [
      { fr: "un réseau social", ja: "ソーシャルネットワーク", exampleFr: "Il passe trop de temps sur les réseaux sociaux.", exampleJa: "彼はソーシャルネットワークに時間をかけすぎています。" },
      { fr: "publier (un contenu)", ja: "(コンテンツを)投稿する", exampleFr: "Elle publie des photos de voyage chaque semaine.", exampleJa: "彼女は毎週旅行の写真を投稿しています。" },
      { fr: "une communauté en ligne", ja: "オンラインコミュニティ", exampleFr: "Il a rejoint une communauté en ligne de passionnés de cuisine.", exampleJa: "彼は料理愛好家のオンラインコミュニティに参加しました。" },
      { fr: "un influenceur / une influenceuse", ja: "インフルエンサー", exampleFr: "Cette influenceuse a des millions d'abonnés.", exampleJa: "このインフルエンサーには数百万人のフォロワーがいます。" },
      { fr: "devenir viral", ja: "拡散する、バイラルになる", exampleFr: "Sa vidéo est devenue virale en quelques heures.", exampleJa: "彼の動画は数時間で拡散しました。" },
      { fr: "le harcèlement en ligne", ja: "オンライン上のハラスメント", exampleFr: "Le harcèlement en ligne touche de nombreux adolescents.", exampleJa: "オンライン上のハラスメントは多くの若者に影響を与えています。" },
      { fr: "la portée (d'une publication)", ja: "(投稿の)リーチ、到達範囲", exampleFr: "La portée de cette publication a dépassé toutes les attentes.", exampleJa: "この投稿のリーチはすべての予想を上回りました。" },
      { fr: "se déconnecter", ja: "オフラインになる、繋がりを切る", exampleFr: "Il essaie de se déconnecter le week-end.", exampleJa: "彼は週末はオフラインになろうとしています。" }
    ]
  },
  w5v3: {
    titleFr: "Cybersécurité et données personnelles", titleJa: "サイバーセキュリティと個人データ",
    words: [
      { fr: "les données personnelles", ja: "個人データ", exampleFr: "Cette loi protège les données personnelles des utilisateurs.", exampleJa: "この法律は利用者の個人データを保護します。" },
      { fr: "un piratage informatique", ja: "サイバー攻撃、ハッキング", exampleFr: "L'entreprise a subi un piratage informatique important.", exampleJa: "その会社は大規模なサイバー攻撃を受けました。" },
      { fr: "un mot de passe", ja: "パスワード", exampleFr: "Il est conseillé de changer son mot de passe régulièrement.", exampleJa: "定期的にパスワードを変更することが推奨されます。" },
      { fr: "une fuite de données", ja: "データ漏洩", exampleFr: "Une fuite de données a exposé des millions de comptes.", exampleJa: "データ漏洩により数百万のアカウントが流出しました。" },
      { fr: "chiffrer (des informations)", ja: "(情報を)暗号化する", exampleFr: "Les messages sont chiffrés pour garantir la confidentialité.", exampleJa: "メッセージは機密性を保証するために暗号化されています。" },
      { fr: "un logiciel malveillant", ja: "マルウェア、悪意のあるソフトウェア", exampleFr: "Ne cliquez jamais sur un lien qui pourrait installer un logiciel malveillant.", exampleJa: "マルウェアをインストールする可能性のあるリンクは絶対にクリックしないでください。" },
      { fr: "le consentement", ja: "同意", exampleFr: "Le site doit obtenir votre consentement avant de collecter vos données.", exampleJa: "サイトはデータ収集の前にあなたの同意を得る必要があります。" },
      { fr: "vulnérable", ja: "脆弱な", exampleFr: "Ce système est vulnérable aux cyberattaques.", exampleJa: "このシステムはサイバー攻撃に対して脆弱です。" }
    ]
  },

  // ---- Semaine 6 : Santé et bien-être ----
  w6v1: {
    titleFr: "Le corps et les symptômes", titleJa: "身体と症状",
    words: [
      { fr: "un symptôme", ja: "症状", exampleFr: "La fièvre est le premier symptôme apparu.", exampleJa: "発熱が最初に現れた症状です。" },
      { fr: "avoir mal à la gorge", ja: "喉が痛い", exampleFr: "J'ai mal à la gorge depuis ce matin.", exampleJa: "今朝から喉が痛いです。" },
      { fr: "une ordonnance", ja: "処方箋", exampleFr: "Le médecin m'a donné une ordonnance pour des antibiotiques.", exampleJa: "医者が抗生物質の処方箋を出してくれました。" },
      { fr: "guérir", ja: "治る、治す", exampleFr: "Il a mis deux semaines à guérir complètement.", exampleJa: "彼は完全に治るまで2週間かかりました。" },
      { fr: "une allergie", ja: "アレルギー", exampleFr: "Elle a une allergie aux fruits de mer.", exampleJa: "彼女は魚介類にアレルギーがあります。" },
      { fr: "un traitement", ja: "治療", exampleFr: "Ce traitement doit être suivi pendant un mois.", exampleJa: "この治療は1ヶ月間続ける必要があります。" },
      { fr: "faire une sieste", ja: "昼寝をする", exampleFr: "Faire une courte sieste améliore la concentration.", exampleJa: "短い昼寝は集中力を高めます。" },
      { fr: "se sentir épuisé(e)", ja: "疲れ切っている、疲労している", exampleFr: "Après cette semaine, je me sens épuisé.", exampleJa: "今週が終わって、私は疲れ切っています。" }
    ]
  },
  w6v2: {
    titleFr: "Le système de santé", titleJa: "医療制度",
    words: [
      { fr: "prendre rendez-vous", ja: "予約を取る", exampleFr: "J'ai pris rendez-vous chez le dentiste pour lundi.", exampleJa: "月曜日に歯医者の予約を取りました。" },
      { fr: "la sécurité sociale", ja: "社会保障(フランスの公的医療保険)", exampleFr: "La sécurité sociale rembourse une partie des frais médicaux.", exampleJa: "社会保障は医療費の一部を返済します。" },
      { fr: "une mutuelle", ja: "共済組合、補足医療保険", exampleFr: "Ma mutuelle couvre les soins dentaires.", exampleJa: "私の補足医療保険は歯科治療をカバーしています。" },
      { fr: "un remboursement", ja: "返還、返済", exampleFr: "Le remboursement a été effectué en quinze jours.", exampleJa: "返還は15日以内に行われました。" },
      { fr: "un spécialiste", ja: "専門医", exampleFr: "Le médecin m'a orienté vers un spécialiste.", exampleJa: "医者は私を専門医に紹介してくれました。" },
      { fr: "une salle d'attente", ja: "待合室", exampleFr: "Nous avons attendu une heure dans la salle d'attente.", exampleJa: "待合室で1時間待ちました。" },
      { fr: "être pris(e) en charge", ja: "対応してもらう、ケアを受ける", exampleFr: "Elle a été prise en charge rapidement aux urgences.", exampleJa: "彼女は救急外来で迅速に対応してもらいました。" },
      { fr: "une consultation", ja: "診察", exampleFr: "La consultation dure environ vingt minutes.", exampleJa: "診察は約20分続きます。" }
    ]
  },
  w6v3: {
    titleFr: "Bien-être et équilibre de vie", titleJa: "ウェルビーイングと生活のバランス",
    words: [
      { fr: "gérer son stress", ja: "ストレスを管理する", exampleFr: "La méditation aide à gérer son stress.", exampleJa: "瞑想はストレス管理に役立ちます。" },
      { fr: "l'équilibre travail-vie personnelle", ja: "ワークライフバランス", exampleFr: "Trouver un bon équilibre travail-vie personnelle n'est pas facile.", exampleJa: "良いワークライフバランスを見つけるのは簡単ではありません。" },
      { fr: "se ressourcer", ja: "リフレッシュする、元気を取り戻す", exampleFr: "Elle part à la campagne pour se ressourcer.", exampleJa: "彼女はリフレッシュするために田舎に行きます。" },
      { fr: "la pleine conscience", ja: "マインドフルネス", exampleFr: "Il pratique la pleine conscience tous les matins.", exampleJa: "彼は毎朝マインドフルネスを実践しています。" },
      { fr: "un burn-out", ja: "燃え尽き症候群", exampleFr: "Il a fait un burn-out après deux ans de surmenage.", exampleJa: "彼は2年間の過労の後、燃え尽き症候群になりました。" },
      { fr: "prendre du recul", ja: "距離を置いて考える、一歩引く", exampleFr: "Il est important de prendre du recul face à une situation difficile.", exampleJa: "難しい状況に対して距離を置いて考えることは重要です。" },
      { fr: "un rythme de vie sain", ja: "健康的な生活リズム", exampleFr: "Adopter un rythme de vie sain améliore le sommeil.", exampleJa: "健康的な生活リズムを取り入れることで睡眠が改善します。" },
      { fr: "lâcher prise", ja: "こだわりを捨てる、力を抜く", exampleFr: "Apprendre à lâcher prise demande du temps.", exampleJa: "こだわりを捨てることを学ぶには時間がかかります。" }
    ]
  },

  // ---- Semaine 7 : Art et littérature ----
  w7v1: {
    titleFr: "Les arts visuels et le musée", titleJa: "視覚芸術と美術館",
    words: [
      { fr: "un chef-d'œuvre", ja: "傑作", exampleFr: "Ce tableau est considéré comme un chef-d'œuvre.", exampleJa: "この絵画は傑作と見なされています。" },
      { fr: "une exposition", ja: "展覧会", exampleFr: "L'exposition présente des œuvres du vingtième siècle.", exampleJa: "展覧会では20世紀の作品が紹介されています。" },
      { fr: "un courant artistique", ja: "芸術運動、様式", exampleFr: "L'impressionnisme est un courant artistique né en France.", exampleJa: "印象派はフランスで生まれた芸術運動です。" },
      { fr: "une toile", ja: "絵画、キャンバス", exampleFr: "Cette toile a été peinte en 1889.", exampleJa: "この絵画は1889年に描かれました。" },
      { fr: "un(e) commissaire d'exposition", ja: "展覧会キュレーター", exampleFr: "Le commissaire d'exposition a choisi soixante œuvres.", exampleJa: "キュレーターは60点の作品を選びました。" },
      { fr: "restaurer (une œuvre)", ja: "(作品を)修復する", exampleFr: "L'œuvre a été restaurée avant d'être exposée.", exampleJa: "その作品は展示前に修復されました。" },
      { fr: "susciter l'émotion", ja: "感動を呼び起こす", exampleFr: "Cette sculpture suscite une émotion intense chez les visiteurs.", exampleJa: "この彫刻は訪問者に強い感動を呼び起こします。" },
      { fr: "abstrait / figuratif", ja: "抽象的/具象的", exampleFr: "Il préfère l'art abstrait à l'art figuratif.", exampleJa: "彼は具象芸術より抽象芸術を好みます。" }
    ]
  },
  w7v2: {
    titleFr: "La littérature et le récit", titleJa: "文学と物語",
    words: [
      { fr: "une intrigue", ja: "筋、プロット", exampleFr: "L'intrigue de ce roman est particulièrement bien construite.", exampleJa: "この小説の筋立ては特によくできています。" },
      { fr: "un personnage principal", ja: "主人公、主要登場人物", exampleFr: "Le personnage principal évolue beaucoup au fil du récit.", exampleJa: "主人公は物語を通して大きく変化します。" },
      { fr: "un narrateur / une narratrice", ja: "語り手", exampleFr: "Le narrateur raconte l'histoire à la première personne.", exampleJa: "語り手は一人称で物語を語ります。" },
      { fr: "un dénouement", ja: "結末", exampleFr: "Le dénouement de l'histoire m'a beaucoup surpris.", exampleJa: "その物語の結末には大変驚きました。" },
      { fr: "un extrait", ja: "抜粋", exampleFr: "Nous avons étudié un extrait de ce roman en cours.", exampleJa: "授業でこの小説の抜粋を学びました。" },
      { fr: "une œuvre autobiographique", ja: "自伝的な作品", exampleFr: "Cette œuvre autobiographique retrace son enfance.", exampleJa: "この自伝的な作品は彼の子供時代を描いています。" },
      { fr: "un style d'écriture", ja: "文体", exampleFr: "Son style d'écriture est très poétique.", exampleJa: "彼の文体は非常に詩的です。" },
      { fr: "captiver le lecteur", ja: "読者を惹きつける", exampleFr: "Ce roman captive le lecteur du début à la fin.", exampleJa: "この小説は最初から最後まで読者を惹きつけます。" }
    ]
  },
  w7v3: {
    titleFr: "Apprécier une œuvre : la critique", titleJa: "作品を評価する:批評",
    words: [
      { fr: "une critique élogieuse", ja: "称賛する批評", exampleFr: "Le film a reçu une critique élogieuse dans la presse.", exampleJa: "その映画はメディアで称賛する批評を受けました。" },
      { fr: "un avis mitigé", ja: "賛否両論の意見", exampleFr: "Les spectateurs ont un avis mitigé sur ce spectacle.", exampleJa: "観客はこの舞台について賛否両論の意見を持っています。" },
      { fr: "saisissant(e)", ja: "印象的な、心を打つ", exampleFr: "La performance de l'actrice est saisissante.", exampleJa: "その女優の演技は非常に印象的です。" },
      { fr: "un chef d'orchestre", ja: "指揮者", exampleFr: "Le chef d'orchestre a dirigé la symphonie avec brio.", exampleJa: "指揮者はその交響曲を見事に指揮しました。" },
      { fr: "une critique acerbe", ja: "辛辣な批評", exampleFr: "Le critique a écrit une critique acerbe sur le dernier album.", exampleJa: "評論家は最新アルバムについて辛辣な批評を書きました。" },
      { fr: "toucher le public", ja: "観客の心を動かす", exampleFr: "Ce film a réussi à toucher un large public.", exampleJa: "この映画は多くの観客の心を動かすことに成功しました。" },
      { fr: "une œuvre incontournable", ja: "必見の作品、避けられない存在", exampleFr: "Ce roman est devenu une œuvre incontournable du vingtième siècle.", exampleJa: "この小説は20世紀の必見の作品となりました。" },
      { fr: "laisser indifférent", ja: "無関心にさせる、印象を残さない", exampleFr: "Ce spectacle ne laisse personne indifférent.", exampleJa: "この舞台は誰にも無関心ではいさせません。" }
    ]
  },

  // ---- Semaine 8 : Actualité et médias ----
  w8v1: {
    titleFr: "La presse et les médias", titleJa: "報道とメディア",
    words: [
      { fr: "un reportage", ja: "ルポルタージュ、報道", exampleFr: "J'ai regardé un reportage sur la crise de l'eau.", exampleJa: "水不足の危機に関する報道を見ました。" },
      { fr: "un éditorial", ja: "社説", exampleFr: "L'éditorial critiquait sévèrement la nouvelle loi.", exampleJa: "その社説は新しい法律を厳しく批判していました。" },
      { fr: "une source fiable", ja: "信頼できる情報源", exampleFr: "Il est essentiel de vérifier ses sources fiables.", exampleJa: "信頼できる情報源を確認することが不可欠です。" },
      { fr: "un journaliste d'investigation", ja: "調査報道記者", exampleFr: "Cette journaliste d'investigation a révélé un grand scandale.", exampleJa: "この調査報道記者は大きなスキャンダルを暴露しました。" },
      { fr: "la ligne éditoriale", ja: "編集方針", exampleFr: "Chaque journal a sa propre ligne éditoriale.", exampleJa: "各新聞にはそれぞれの編集方針があります。" },
      { fr: "un scoop", ja: "特ダネ", exampleFr: "Le journal a publié un scoop qui a fait beaucoup de bruit.", exampleJa: "その新聞は大きな話題となった特ダネを掲載しました。" },
      { fr: "censurer", ja: "検閲する", exampleFr: "Certains gouvernements censurent la presse locale.", exampleJa: "一部の政府は地元の報道機関を検閲しています。" },
      { fr: "la liberté de la presse", ja: "報道の自由", exampleFr: "La liberté de la presse est un pilier de la démocratie.", exampleJa: "報道の自由は民主主義の柱です。" }
    ]
  },
  w8v2: {
    titleFr: "Types d'actualité", titleJa: "ニュースの種類",
    words: [
      { fr: "l'actualité politique", ja: "政治ニュース", exampleFr: "L'actualité politique domine les journaux cette semaine.", exampleJa: "今週は政治ニュースが新聞を占めています。" },
      { fr: "la conjoncture économique", ja: "経済情勢", exampleFr: "La conjoncture économique reste incertaine.", exampleJa: "経済情勢は依然として不透明です。" },
      { fr: "un fait divers", ja: "三面記事、雑報", exampleFr: "Ce fait divers a choqué toute la région.", exampleJa: "この三面記事は地域全体に衝撃を与えました。" },
      { fr: "une crise diplomatique", ja: "外交危機", exampleFr: "Une crise diplomatique a éclaté entre les deux pays.", exampleJa: "両国間で外交危機が発生しました。" },
      { fr: "un sondage d'opinion", ja: "意識調査、アンケート", exampleFr: "Selon un sondage d'opinion récent, la confiance recule.", exampleJa: "最近の意識調査によると、信頼度は低下しています。" },
      { fr: "une élection", ja: "選挙", exampleFr: "L'élection présidentielle aura lieu au printemps.", exampleJa: "大統領選挙は春に行われます。" },
      { fr: "une manchette", ja: "見出し", exampleFr: "Cette manchette a fait la une de tous les journaux.", exampleJa: "この見出しはすべての新聞の一面を飾りました。" },
      { fr: "un communiqué de presse", ja: "プレスリリース", exampleFr: "L'entreprise a publié un communiqué de presse ce matin.", exampleJa: "その会社は今朝プレスリリースを発表しました。" }
    ]
  },
  w8v3: {
    titleFr: "Analyser l'information", titleJa: "情報を分析する",
    words: [
      { fr: "une fake news / une infox", ja: "フェイクニュース", exampleFr: "Cette infox s'est répandue très rapidement sur les réseaux sociaux.", exampleJa: "このフェイクニュースはソーシャルネットワークで非常に速く広まりました。" },
      { fr: "vérifier les faits", ja: "事実を確認する(ファクトチェック)", exampleFr: "Il est important de vérifier les faits avant de partager une information.", exampleJa: "情報を共有する前に事実を確認することが重要です。" },
      { fr: "un biais médiatique", ja: "メディアの偏向", exampleFr: "Certains dénoncent un biais médiatique dans le traitement de l'actualité.", exampleJa: "一部の人々はニュースの扱いにおけるメディアの偏向を非難しています。" },
      { fr: "la désinformation", ja: "デマ、誤情報の拡散", exampleFr: "La désinformation représente un vrai danger pour la démocratie.", exampleJa: "デマの拡散は民主主義にとって本当の危険です。" },
      { fr: "prendre du recul (face à une information)", ja: "(情報に対して)冷静に距離を置いて考える", exampleFr: "Il faut prendre du recul face à une information choquante.", exampleJa: "衝撃的な情報に対しては距離を置いて考える必要があります。" },
      { fr: "une rumeur", ja: "うわさ", exampleFr: "Cette rumeur n'a jamais été confirmée officiellement.", exampleJa: "このうわさは公式には一度も確認されていません。" },
      { fr: "un esprit critique", ja: "批判的思考力", exampleFr: "L'école devrait davantage développer l'esprit critique des élèves.", exampleJa: "学校は生徒の批判的思考力をより育てるべきです。" },
      { fr: "recouper les informations", ja: "情報を照合する、複数のソースで確認する", exampleFr: "Un bon journaliste recoupe toujours ses informations.", exampleJa: "良い記者は常に情報を複数のソースで照合します。" }
    ]
  },

  // ---- Vocabulaire bonus (exploration libre uniquement) ----
  bv1: {
    titleFr: "Les faux-amis courants", titleJa: "よくある「フォゾミ」(偽の友人=紛らわしい単語)",
    words: [
      { fr: "assister à (un événement)", ja: "(出来事に)参加する、出席する", exampleFr: "J'ai assisté à la conférence hier.", exampleJa: "昨日、その講演会に出席しました。", noteFr: "Ne signifie pas « aider » ! Pour aider quelqu'un, on dit « aider ».", noteJa: "「手伝う」という意味ではない!「手伝う」は « aider » と言う。" },
      { fr: "actuellement", ja: "現在は、今のところ", exampleFr: "Actuellement, je travaille sur un nouveau projet.", exampleJa: "現在、私は新しいプロジェクトに取り組んでいます。", noteFr: "Ne signifie pas « actually » (en fait) ! « En fait » se traduit par « en réalité / en fait ».", noteJa: "英語の actually(実は)ではない!「実は」は « en fait » と言う。" },
      { fr: "une librairie", ja: "本屋", exampleFr: "J'ai acheté ce livre dans une petite librairie.", exampleJa: "この本を小さな本屋で買いました。", noteFr: "Ne signifie pas « bibliothèque » (library) ! Une bibliothèque prête des livres, une librairie les vend.", noteJa: "図書館(library)ではない!図書館は本を貸す場所、librairieは本を売る店。" },
      { fr: "sympathique", ja: "親しみやすい、いい人", exampleFr: "Ses collègues sont très sympathiques.", exampleJa: "彼の同僚はとても親しみやすいです。" },
      { fr: "une pièce", ja: "部屋、(演劇の)一幕作品、硬貨", exampleFr: "Cet appartement a quatre pièces.", exampleJa: "このアパートには4つの部屋があります。" },
      { fr: "sensible", ja: "敏感な、感受性が強い", exampleFr: "Elle est très sensible à la critique.", exampleJa: "彼女は批判に対して非常に敏感です。", noteFr: "Ne signifie pas « raisonnable » (sensible en anglais) ! Pour cela, on dit « raisonnable ».", noteJa: "英語の sensible(理性的)ではない!それは « raisonnable » と言う。" },
      { fr: "achever", ja: "完了させる、終わらせる", exampleFr: "Il a achevé son roman après dix ans de travail.", exampleJa: "彼は10年間の作業を経て小説を完成させました。" },
      { fr: "un cabinet", ja: "(医師・弁護士等の)事務所、診療所", exampleFr: "Elle a ouvert son propre cabinet d'avocat.", exampleJa: "彼女は自分の弁護士事務所を開きました。" }
    ]
  },
  bv2: {
    titleFr: "Expressions idiomatiques avancées", titleJa: "上級レベルの慣用表現",
    words: [
      { fr: "avoir le dernier mot", ja: "最後に言い勝つ、結局勝つ", exampleFr: "Dans cette discussion, c'est toujours elle qui a le dernier mot.", exampleJa: "この議論では、いつも彼女が最後に言い勝ちます。" },
      { fr: "mettre les points sur les i", ja: "はっきりさせる、明確にする", exampleFr: "Il est temps de mettre les points sur les i.", exampleJa: "そろそろはっきりさせる時です。" },
      { fr: "tourner autour du pot", ja: "遠回しに言う、要点を避ける", exampleFr: "Arrête de tourner autour du pot et dis-moi la vérité.", exampleJa: "遠回しに言うのはやめて、本当のことを言ってください。" },
      { fr: "avoir un poids sur les épaules", ja: "重い責任を背負っている", exampleFr: "Depuis sa promotion, il a un poids sur les épaules.", exampleJa: "昇進してから、彼は重い責任を背負っています。" },
      { fr: "en avoir gros sur le cœur", ja: "心に重くのしかかっている、深く傷ついている", exampleFr: "Elle en a gros sur le cœur depuis cette dispute.", exampleJa: "その喧嘩以来、彼女は深く傷ついています。" },
      { fr: "jeter l'éponge", ja: "諦める、断念する", exampleFr: "Après trois échecs, il a fini par jeter l'éponge.", exampleJa: "3回の失敗の後、彼は結局諦めました。" },
      { fr: "prendre le taureau par les cornes", ja: "問題に正面から立ち向かう", exampleFr: "Il faut prendre le taureau par les cornes et résoudre ce conflit.", exampleJa: "問題に正面から立ち向かい、この対立を解決しなければなりません。" },
      { fr: "avoir carte blanche", ja: "全権を与えられている、自由にできる", exampleFr: "On lui a donné carte blanche pour organiser l'événement.", exampleJa: "彼にはそのイベントを企画する全権が与えられました。" }
    ]
  },
  bv3: {
    titleFr: "Registre familier vs soutenu", titleJa: "くだけた表現と格式ある表現",
    words: [
      { fr: "bosser (familier) / travailler (courant)", ja: "働く(くだけた/標準)", exampleFr: "Je bosse dans une boîte de communication.", exampleJa: "私は広告会社で働いています(くだけた言い方)。", noteFr: "« Une boîte » (familier) = une entreprise (courant).", noteJa: "« boîte »(くだけた)= 会社(標準)" },
      { fr: "un mec / une nana (familier) / un homme, une femme (courant)", ja: "男/女(くだけた/標準)", exampleFr: "C'est un mec sympa.", exampleJa: "彼はいい奴だよ(くだけた言い方)。" },
      { fr: "il se pourrait que (soutenu) / peut-être que (courant)", ja: "〜かもしれない(格式ある/標準)", exampleFr: "Il se pourrait que la réunion soit annulée.", exampleJa: "会議は中止になるかもしれません(格式ある言い方)。" },
      { fr: "nonobstant (soutenu) / malgré ça (courant)", ja: "それにもかかわらず(格式ある/標準)", exampleFr: "Nonobstant les difficultés, le projet a été mené à terme.", exampleJa: "困難にもかかわらず、そのプロジェクトは完了しました(格式ある言い方)。" },
      { fr: "un truc (familier) / une chose (courant)", ja: "もの、こと(くだけた/標準)", exampleFr: "J'ai un truc à te dire.", exampleJa: "君に言いたいことがある(くだけた言い方)。" },
      { fr: "grave (familier, intensif) / vraiment (courant)", ja: "すごく、本当に(くだけた/標準)", exampleFr: "C'est grave bien, ce film !", exampleJa: "この映画すごく良い!(くだけた言い方)" },
      { fr: "il convient de (soutenu) / il faut (courant)", ja: "〜すべきである(格式ある/標準)", exampleFr: "Il convient de rappeler les règles avant de commencer.", exampleJa: "始める前に規則を確認すべきです(格式ある言い方)。" },
      { fr: "un(e) pote (familier) / un(e) ami(e) (courant)", ja: "友達(くだけた/標準)", exampleFr: "Je sors avec des potes ce soir.", exampleJa: "今晩、友達と出かけます(くだけた言い方)。" }
    ]
  },
  bv4: {
    titleFr: "Vie associative et démarches administratives", titleJa: "団体活動と行政手続き",
    words: [
      { fr: "une démarche administrative", ja: "行政手続き", exampleFr: "Renouveler son passeport est une démarche administrative simple.", exampleJa: "パスポートの更新は簡単な行政手続きです。" },
      { fr: "un formulaire", ja: "申請書、フォーム", exampleFr: "Il faut remplir ce formulaire en trois exemplaires.", exampleJa: "この申請書を3部作成する必要があります。" },
      { fr: "une pièce justificative", ja: "証明書類", exampleFr: "N'oubliez pas de joindre une pièce justificative de domicile.", exampleJa: "住所証明書類を添付し忘れないでください。" },
      { fr: "un guichet", ja: "窓口", exampleFr: "Adressez-vous au guichet numéro trois.", exampleJa: "3番窓口へお越しください。" },
      { fr: "une attestation", ja: "証明書", exampleFr: "L'employeur m'a fourni une attestation de travail.", exampleJa: "雇用主が労働証明書を提供してくれました。" },
      { fr: "une association loi 1901", ja: "(フランスの)1901年法に基づく非営利団体", exampleFr: "Ce club de sport est une association loi 1901.", exampleJa: "このスポーツクラブは1901年法に基づく非営利団体です。" },
      { fr: "un statut (d'association)", ja: "(団体の)定款", exampleFr: "Les statuts définissent l'objectif de l'association.", exampleJa: "定款は団体の目的を定めます。" },
      { fr: "être bénévole", ja: "ボランティアである", exampleFr: "Il est bénévole depuis cinq ans dans cette structure.", exampleJa: "彼はこの団体で5年間ボランティアをしています。" }
    ]
  },

  // ---- Semaine 9 : Le style journalistique ----
  w9v1: {
    titleFr: "Les titres de presse", titleJa: "報道の見出し",
    words: [
      { fr: "une manchette", ja: "見出し", exampleFr: "La manchette annonçait une victoire historique.", exampleJa: "見出しは歴史的な勝利を告げていた。" },
      { fr: "un gros titre", ja: "大見出し", exampleFr: "Le gros titre occupait toute la première page.", exampleJa: "大見出しは一面全体を占めていた。" },
      { fr: "condenser (une information)", ja: "(情報を)要約・凝縮する", exampleFr: "Le journaliste a dû condenser son article en quelques lignes.", exampleJa: "記者は記事を数行に凝縮しなければならなかった。" },
      { fr: "un chapô", ja: "リード文(記事冒頭の要約)", exampleFr: "Le chapô résume l'essentiel de l'article.", exampleJa: "リード文は記事の要点をまとめている。" },
      { fr: "une dépêche", ja: "通信社の配信記事", exampleFr: "Cette dépêche a été reprise par tous les journaux.", exampleJa: "この配信記事はすべての新聞に転載された。" },
      { fr: "accrocher le lecteur", ja: "読者の興味を引く", exampleFr: "Ce titre est conçu pour accrocher le lecteur.", exampleJa: "この見出しは読者の興味を引くように作られている。" }
    ]
  },
  w9v2: {
    titleFr: "Le monde de la rédaction", titleJa: "編集の世界",
    words: [
      { fr: "un rédacteur en chef", ja: "編集長", exampleFr: "Le rédacteur en chef a validé la publication.", exampleJa: "編集長がその掲載を承認した。" },
      { fr: "la mise en page", ja: "レイアウト、紙面構成", exampleFr: "La mise en page de ce journal a été refaite.", exampleJa: "この新聞のレイアウトは改訂された。" },
      { fr: "un correcteur", ja: "校正者", exampleFr: "Le correcteur relit chaque article avant publication.", exampleJa: "校正者は掲載前にすべての記事を読み返す。" },
      { fr: "boucler un numéro", ja: "号を締め切る(発行準備を完了する)", exampleFr: "L'équipe a bouclé le numéro à minuit.", exampleJa: "チームは深夜にその号を締め切った。" },
      { fr: "un angle (d'un article)", ja: "(記事の)切り口、視点", exampleFr: "L'angle choisi rend l'article original.", exampleJa: "選ばれた切り口が記事を独自のものにしている。" },
      { fr: "une brève", ja: "短信、短い記事", exampleFr: "Cette brève a été publiée en page trois.", exampleJa: "この短信は3ページに掲載された。" }
    ]
  },
  w9v3: {
    titleFr: "Style et concision", titleJa: "文体と簡潔さ",
    words: [
      { fr: "concis / concise", ja: "簡潔な", exampleFr: "Un bon titre doit être concis et clair.", exampleJa: "良い見出しは簡潔で明確でなければならない。" },
      { fr: "synthétiser", ja: "要約する、まとめる", exampleFr: "Il faut synthétiser l'idée principale en une phrase.", exampleJa: "主なアイデアを一文にまとめる必要がある。" },
      { fr: "un style dépouillé", ja: "簡素な文体", exampleFr: "Ce journaliste privilégie un style dépouillé et efficace.", exampleJa: "この記者は簡素で効果的な文体を好む。" },
      { fr: "l'essentiel", ja: "要点、本質的なこと", exampleFr: "Le chapô doit livrer l'essentiel en deux phrases.", exampleJa: "リード文は2文で要点を伝えなければならない。" },
      { fr: "supprimer le superflu", ja: "余分なものを削る", exampleFr: "L'édition consiste à supprimer le superflu.", exampleJa: "編集とは余分なものを削ることである。" },
      { fr: "percutant / percutante", ja: "印象的な、力強い", exampleFr: "Sa formule percutante a marqué les esprits.", exampleJa: "彼の印象的な表現は人々の心に残った。" }
    ]
  },

  // ---- Semaine 10 : Débats et contre-arguments ----
  w10v1: {
    titleFr: "Concéder un point", titleJa: "一点を譲歩する",
    words: [
      { fr: "concéder", ja: "譲歩する、認める", exampleFr: "Je concède que cette solution a des limites.", exampleJa: "この解決策には限界があることを認めます。" },
      { fr: "reconnaître (un argument)", ja: "(論拠を)認める", exampleFr: "Il faut reconnaître que l'idée est intéressante.", exampleJa: "その考えは興味深いと認めなければならない。" },
      { fr: "un point valable", ja: "妥当な指摘", exampleFr: "C'est un point valable que vous soulevez.", exampleJa: "あなたが指摘するのは妥当な点です。" },
      { fr: "toutefois", ja: "しかしながら", exampleFr: "Toutefois, cette approche reste risquée.", exampleJa: "しかしながら、このアプローチは依然としてリスクがある。" },
      { fr: "malgré tout", ja: "それでもなお", exampleFr: "Malgré tout, je maintiens ma position.", exampleJa: "それでもなお、私は自分の立場を維持します。" },
      { fr: "sans nier que", ja: "〜を否定するわけではないが", exampleFr: "Sans nier que le projet coûte cher, il reste utile.", exampleJa: "そのプロジェクトが高額であることを否定するわけではないが、それでも有用である。" }
    ]
  },
  w10v2: {
    titleFr: "Réfuter et contredire", titleJa: "反論し、異論を述べる",
    words: [
      { fr: "réfuter", ja: "反論する、論破する", exampleFr: "Elle a réfuté chaque argument avec précision.", exampleJa: "彼女は各論拠に正確に反論した。" },
      { fr: "contredire", ja: "異論を述べる、矛盾する", exampleFr: "Ces chiffres contredisent l'étude précédente.", exampleJa: "これらの数字は以前の研究と矛盾している。" },
      { fr: "une objection", ja: "異議", exampleFr: "Il a soulevé une objection sérieuse.", exampleJa: "彼は重大な異議を提起した。" },
      { fr: "remettre en cause", ja: "疑問視する、見直す", exampleFr: "Ce résultat remet en cause toute la théorie.", exampleJa: "この結果は理論全体を疑問視させる。" },
      { fr: "un point de désaccord", ja: "意見の相違点", exampleFr: "Voici notre principal point de désaccord.", exampleJa: "これが私たちの主な意見の相違点です。" },
      { fr: "invalider (un argument)", ja: "(論拠を)無効にする", exampleFr: "Cette nouvelle preuve invalide son raisonnement.", exampleJa: "この新しい証拠は彼の論理を無効にする。" }
    ]
  },
  w10v3: {
    titleFr: "Structurer un débat", titleJa: "議論を構成する",
    words: [
      { fr: "un modérateur", ja: "討論の司会者", exampleFr: "Le modérateur a donné la parole à chaque intervenant.", exampleJa: "司会者は各発言者に発言を許した。" },
      { fr: "prendre la parole", ja: "発言する", exampleFr: "Elle a pris la parole en dernier.", exampleJa: "彼女は最後に発言した。" },
      { fr: "un camp (dans un débat)", ja: "(議論における)陣営", exampleFr: "Les deux camps défendaient des positions opposées.", exampleJa: "両陣営は対立する立場を主張していた。" },
      { fr: "trancher (un débat)", ja: "(議論に)決着をつける", exampleFr: "Le public devra trancher ce débat.", exampleJa: "この議論には視聴者が決着をつけることになる。" },
      { fr: "un échange courtois", ja: "礼儀正しい意見交換", exampleFr: "Malgré le désaccord, l'échange est resté courtois.", exampleJa: "意見の相違があったにもかかわらず、交流は礼儀正しいままだった。" },
      { fr: "clore le débat", ja: "議論を終える", exampleFr: "Le modérateur a clos le débat après une heure.", exampleJa: "司会者は1時間後に議論を終えた。" }
    ]
  },

  // ---- Semaine 11 : Rhétorique et persuasion ----
  w11v1: {
    titleFr: "Les techniques de persuasion", titleJa: "説得の技術",
    words: [
      { fr: "convaincre", ja: "納得させる", exampleFr: "Son discours a convaincu la majorité.", exampleJa: "彼の演説は大多数を納得させた。" },
      { fr: "un argument massue", ja: "決定的な論拠", exampleFr: "Elle a gardé son argument massue pour la fin.", exampleJa: "彼女は決定的な論拠を最後まで取っておいた。" },
      { fr: "séduire (un public)", ja: "(観客を)魅了する", exampleFr: "L'orateur a su séduire son public dès les premiers mots.", exampleJa: "その演説者は最初の言葉から観客を魅了することができた。" },
      { fr: "une formule choc", ja: "衝撃的な表現", exampleFr: "Sa formule choc a fait le tour des réseaux sociaux.", exampleJa: "彼の衝撃的な表現はソーシャルネットワークで話題になった。" },
      { fr: "capter l'attention", ja: "注意を引く", exampleFr: "Les premières secondes servent à capter l'attention.", exampleJa: "最初の数秒は注意を引くために使われる。" },
      { fr: "un ton assuré", ja: "自信のある口調", exampleFr: "Il s'exprime toujours avec un ton assuré.", exampleJa: "彼はいつも自信のある口調で話す。" }
    ]
  },
  w11v2: {
    titleFr: "Les figures de rhétorique", titleJa: "レトリックの技法",
    words: [
      { fr: "une métaphore", ja: "隠喩、メタファー", exampleFr: "Il a utilisé une métaphore frappante pour illustrer son propos.", exampleJa: "彼は自分の主張を説明するために印象的な隠喩を使った。" },
      { fr: "une anaphore", ja: "アナフォラ(語句の反復)", exampleFr: "Le discours reposait sur une anaphore puissante.", exampleJa: "その演説は力強いアナフォラに基づいていた。" },
      { fr: "une antithèse", ja: "アンチテーゼ、対比", exampleFr: "L'antithèse renforce l'effet dramatique de la phrase.", exampleJa: "対比はその文の劇的な効果を強める。" },
      { fr: "une gradation", ja: "漸層法(段階的強調)", exampleFr: "Il a construit son discours sur une gradation efficace.", exampleJa: "彼は効果的な漸層法でその演説を組み立てた。" },
      { fr: "une hyperbole", ja: "誇張法", exampleFr: "Cette hyperbole a marqué tous les esprits.", exampleJa: "この誇張表現は皆の心に残った。" },
      { fr: "une question rhétorique", ja: "修辞疑問(答えを求めない疑問文)", exampleFr: "Il a terminé son discours par une question rhétorique.", exampleJa: "彼は修辞疑問で演説を終えた。" }
    ]
  },
  w11v3: {
    titleFr: "Discours et éloquence", titleJa: "演説と雄弁さ",
    words: [
      { fr: "un discours éloquent", ja: "雄弁な演説", exampleFr: "Son discours éloquent a marqué la cérémonie.", exampleJa: "彼の雄弁な演説は式典に印象を残した。" },
      { fr: "s'adresser à (un auditoire)", ja: "(聴衆に)語りかける", exampleFr: "Elle s'est adressée directement à l'auditoire.", exampleJa: "彼女は聴衆に直接語りかけた。" },
      { fr: "une tribune", ja: "論壇、演壇", exampleFr: "Il a publié une tribune dans un grand journal.", exampleJa: "彼は大手新聞に論壇記事を発表した。" },
      { fr: "haranguer (la foule)", ja: "(群衆を)熱烈に説く", exampleFr: "Le militant haranguait la foule sur la place.", exampleJa: "活動家は広場で群衆に熱烈に語りかけていた。" },
      { fr: "un ton solennel", ja: "厳粛な口調", exampleFr: "Le président a pris un ton solennel pour l'occasion.", exampleJa: "大統領はその機会に厳粛な口調をとった。" },
      { fr: "marteler (une idée)", ja: "(考えを)繰り返し強調する", exampleFr: "Elle a martelé la même idée tout au long du discours.", exampleJa: "彼女は演説全体を通して同じ考えを繰り返し強調した。" }
    ]
  },

  // ---- Semaine 12 : Bilan trimestriel (mois 3) ----
  w12v1: {
    titleFr: "Récapitulatif : presse et opinion", titleJa: "総まとめ:報道と意見",
    words: [
      { fr: "un éditorialiste", ja: "論説記者", exampleFr: "L'éditorialiste a livré une analyse tranchée.", exampleJa: "論説記者は鋭い分析を発表した。" },
      { fr: "un point de vue tranché", ja: "はっきりした見解", exampleFr: "Il défend toujours un point de vue tranché.", exampleJa: "彼は常にはっきりした見解を主張する。" },
      { fr: "nuancer (son propos)", ja: "(自分の発言に)ニュアンスを加える", exampleFr: "Elle a pris soin de nuancer son propos.", exampleJa: "彼女は自分の発言にニュアンスを加えるよう気をつけた。" },
      { fr: "une chronique", ja: "コラム", exampleFr: "Sa chronique hebdomadaire est très lue.", exampleJa: "彼の週間コラムは非常によく読まれている。" },
      { fr: "un billet d'humeur", ja: "感想コラム(個人的な意見文)", exampleFr: "Il publie chaque semaine un billet d'humeur.", exampleJa: "彼は毎週感想コラムを発表している。" },
      { fr: "prendre position", ja: "立場を明らかにする", exampleFr: "Le journal a préféré ne pas prendre position.", exampleJa: "その新聞は立場を明らかにしないことを選んだ。" }
    ]
  },
  w12v2: {
    titleFr: "Récapitulatif : débattre avec nuance", titleJa: "総まとめ:ニュアンスをもって議論する",
    words: [
      { fr: "un compromis", ja: "妥協", exampleFr: "Les deux parties ont trouvé un compromis raisonnable.", exampleJa: "両者は合理的な妥協点を見つけた。" },
      { fr: "un terrain d'entente", ja: "合意点", exampleFr: "Ils ont cherché un terrain d'entente pendant des heures.", exampleJa: "彼らは何時間も合意点を探した。" },
      { fr: "une position intermédiaire", ja: "中間的な立場", exampleFr: "Elle défend une position intermédiaire sur ce sujet.", exampleJa: "彼女はこの問題について中間的な立場を主張している。" },
      { fr: "un dialogue constructif", ja: "建設的な対話", exampleFr: "Le débat a permis un dialogue constructif.", exampleJa: "その議論は建設的な対話を可能にした。" },
      { fr: "faire des concessions", ja: "譲歩する", exampleFr: "Chacun a dû faire des concessions.", exampleJa: "それぞれが譲歩をしなければならなかった。" },
      { fr: "un désaccord respectueux", ja: "敬意ある意見の相違", exampleFr: "Leur désaccord est resté respectueux jusqu'à la fin.", exampleJa: "彼らの意見の相違は最後まで敬意あるものだった。" }
    ]
  },
  w12v3: {
    titleFr: "Récapitulatif : convaincre à l'écrit", titleJa: "総まとめ:文章で説得する",
    words: [
      { fr: "un plan argumentatif", ja: "論証の構成", exampleFr: "Un bon plan argumentatif facilite la lecture.", exampleJa: "良い論証の構成は読みやすさを助ける。" },
      { fr: "illustrer (une idée)", ja: "(考えを)例証する", exampleFr: "Chaque idée doit être illustrée par un exemple.", exampleJa: "各考えは例によって例証されるべきである。" },
      { fr: "une transition logique", ja: "論理的な移行", exampleFr: "La transition logique entre les paragraphes est essentielle.", exampleJa: "段落間の論理的な移行は不可欠である。" },
      { fr: "conclure avec force", ja: "力強く結論づける", exampleFr: "Il a su conclure avec force son essai.", exampleJa: "彼は自分の小論文を力強く結論づけることができた。" },
      { fr: "peser le pour et le contre", ja: "賛否を比較検討する", exampleFr: "Il est utile de peser le pour et le contre avant de trancher.", exampleJa: "決定する前に賛否を比較検討することは有用である。" },
      { fr: "un raisonnement rigoureux", ja: "厳密な論理展開", exampleFr: "Son raisonnement rigoureux a convaincu le jury.", exampleJa: "彼の厳密な論理展開は審査員を納得させた。" }
    ]
  },

  // ---- Semaine 13 : Registres de langue ----
  w13v1: {
    titleFr: "Registre soutenu", titleJa: "格式のある表現",
    words: [
      { fr: "nonobstant", ja: "〜にもかかわらず(格式)", exampleFr: "Nonobstant les critiques, le projet a été maintenu.", exampleJa: "批判にもかかわらず、そのプロジェクトは維持された。" },
      { fr: "il sied de", ja: "〜するのがふさわしい(格式)", exampleFr: "Il sied de remercier chaleureusement les organisateurs.", exampleJa: "主催者に心から感謝するのがふさわしい。" },
      { fr: "d'aucuns", ja: "一部の人々(格式)", exampleFr: "D'aucuns pensent que la réforme est prématurée.", exampleJa: "一部の人々はその改革が時期尚早だと考えている。" },
      { fr: "in extenso", ja: "全文にわたって(格式、ラテン語由来)", exampleFr: "Le discours a été publié in extenso dans la presse.", exampleJa: "その演説は報道で全文が掲載された。" },
      { fr: "eu égard à", ja: "〜を考慮して(格式)", exampleFr: "Eu égard à la situation, la décision a été reportée.", exampleJa: "状況を考慮して、決定は延期された。" },
      { fr: "de surcroît", ja: "その上(格式)", exampleFr: "Le projet est ambitieux et, de surcroît, coûteux.", exampleJa: "そのプロジェクトは野心的であり、その上費用がかかる。" }
    ]
  },
  w13v2: {
    titleFr: "Registre familier", titleJa: "くだけた表現",
    words: [
      { fr: "un truc", ja: "もの、こと(くだけた)", exampleFr: "J'ai un truc important à te dire.", exampleJa: "君に伝えたい大事なことがある。" },
      { fr: "bosser", ja: "働く(くだけた)", exampleFr: "Elle bosse dans une start-up depuis un an.", exampleJa: "彼女は1年前からスタートアップで働いている。" },
      { fr: "un mec / une nana", ja: "男/女(くだけた)", exampleFr: "C'est un mec plutôt sympa.", exampleJa: "彼はかなりいい奴だ。" },
      { fr: "galérer", ja: "苦労する(くだけた)", exampleFr: "On a bien galéré pour trouver un logement.", exampleJa: "住まいを見つけるのにかなり苦労した。" },
      { fr: "franchement", ja: "正直言って(くだけた強調)", exampleFr: "Franchement, ce film n'était pas terrible.", exampleJa: "正直言って、この映画はあまり大したことなかった。" },
      { fr: "un(e) pote", ja: "友達(くだけた)", exampleFr: "Je sors avec des potes ce week-end.", exampleJa: "今週末は友達と出かける。" }
    ]
  },
  w13v3: {
    titleFr: "Adapter son discours", titleJa: "話し方を調整する",
    words: [
      { fr: "s'adresser à quelqu'un", ja: "誰かに話しかける", exampleFr: "On ne s'adresse pas à son patron comme à un ami.", exampleJa: "上司には友達に話すようには話しかけない。" },
      { fr: "le contexte professionnel", ja: "職業的な場", exampleFr: "Dans un contexte professionnel, on évite le tutoiement.", exampleJa: "職業的な場では tu の使用を避ける。" },
      { fr: "une formule de politesse", ja: "丁寧な決まり文句", exampleFr: "Chaque e-mail se termine par une formule de politesse.", exampleJa: "すべてのメールは丁寧な決まり文句で終わる。" },
      { fr: "vouvoyer / tutoyer", ja: "vous/tu で話す", exampleFr: "Il vaut mieux vouvoyer un client que l'on ne connaît pas.", exampleJa: "知らない客には vous で話す方が良い。" },
      { fr: "un ton neutre", ja: "中立的な口調", exampleFr: "L'employé a gardé un ton neutre malgré la tension.", exampleJa: "従業員は緊張状態にもかかわらず中立的な口調を保った。" },
      { fr: "s'exprimer avec tact", ja: "気配りをもって話す", exampleFr: "Elle sait s'exprimer avec tact en toute situation.", exampleJa: "彼女はどんな状況でも気配りをもって話すことができる。" }
    ]
  },

  // ---- Semaine 14 : Sciences et société ----
  w14v1: {
    titleFr: "La recherche scientifique", titleJa: "科学研究",
    words: [
      { fr: "une expérience", ja: "実験", exampleFr: "Les chercheurs ont mené une expérience pendant trois ans.", exampleJa: "研究者たちは3年間実験を行った。" },
      { fr: "une hypothèse", ja: "仮説", exampleFr: "Cette hypothèse reste à confirmer par d'autres études.", exampleJa: "この仮説は他の研究による確認が必要である。" },
      { fr: "un échantillon", ja: "サンプル、標本", exampleFr: "L'étude portait sur un échantillon de mille personnes.", exampleJa: "その研究は千人のサンプルを対象としていた。" },
      { fr: "valider (des résultats)", ja: "(結果を)検証する", exampleFr: "D'autres laboratoires ont validé ces résultats.", exampleJa: "他の研究所がこれらの結果を検証した。" },
      { fr: "une avancée scientifique", ja: "科学的進歩", exampleFr: "Cette avancée scientifique pourrait sauver des vies.", exampleJa: "この科学的進歩は命を救う可能性がある。" },
      { fr: "un comité d'éthique", ja: "倫理委員会", exampleFr: "Le projet a été approuvé par un comité d'éthique.", exampleJa: "そのプロジェクトは倫理委員会によって承認された。" }
    ]
  },
  w14v2: {
    titleFr: "Enjeux et controverses", titleJa: "課題と論争",
    words: [
      { fr: "une controverse", ja: "論争", exampleFr: "Cette découverte a suscité une vive controverse.", exampleJa: "この発見は激しい論争を引き起こした。" },
      { fr: "un risque sanitaire", ja: "健康上のリスク", exampleFr: "Les autorités évaluent le risque sanitaire de ce produit.", exampleJa: "当局はこの製品の健康上のリスクを評価している。" },
      { fr: "un principe de précaution", ja: "予防原則", exampleFr: "Le principe de précaution justifie cette interdiction.", exampleJa: "予防原則がこの禁止を正当化している。" },
      { fr: "un lobby", ja: "圧力団体、ロビー", exampleFr: "Un lobby puissant s'oppose à cette régulation.", exampleJa: "強力な圧力団体がこの規制に反対している。" },
      { fr: "la désinformation scientifique", ja: "科学的なデマ", exampleFr: "La désinformation scientifique se propage rapidement en ligne.", exampleJa: "科学的なデマはオンラインで急速に広まる。" },
      { fr: "un consensus scientifique", ja: "科学的合意", exampleFr: "Il existe un large consensus scientifique sur ce point.", exampleJa: "この点については広範な科学的合意が存在する。" }
    ]
  },
  w14v3: {
    titleFr: "Technologie et environnement", titleJa: "テクノロジーと環境",
    words: [
      { fr: "une innovation durable", ja: "持続可能なイノベーション", exampleFr: "Cette innovation durable réduit la consommation d'eau.", exampleJa: "この持続可能なイノベーションは水の消費を減らす。" },
      { fr: "un impact environnemental", ja: "環境への影響", exampleFr: "L'impact environnemental de ce procédé reste limité.", exampleJa: "この工程の環境への影響は限られている。" },
      { fr: "la transition énergétique", ja: "エネルギー転換", exampleFr: "La transition énergétique demande des investissements massifs.", exampleJa: "エネルギー転換は大規模な投資を必要とする。" },
      { fr: "une ressource limitée", ja: "限られた資源", exampleFr: "L'eau potable est une ressource limitée.", exampleJa: "飲料水は限られた資源である。" },
      { fr: "un cycle de vie (d'un produit)", ja: "(製品の)ライフサイクル", exampleFr: "Le cycle de vie du produit a été entièrement repensé.", exampleJa: "その製品のライフサイクルは完全に見直された。" },
      { fr: "une empreinte écologique", ja: "エコロジカル・フットプリント", exampleFr: "Réduire son empreinte écologique demande des efforts constants.", exampleJa: "エコロジカル・フットプリントを減らすには継続的な努力が必要である。" }
    ]
  },

  // ---- Semaine 15 : Économie et enjeux financiers ----
  w15v1: {
    titleFr: "Le monde économique", titleJa: "経済の世界",
    words: [
      { fr: "la croissance économique", ja: "経済成長", exampleFr: "La croissance économique a ralenti ce trimestre.", exampleJa: "今四半期、経済成長は鈍化した。" },
      { fr: "l'inflation", ja: "インフレ", exampleFr: "L'inflation affecte le pouvoir d'achat des ménages.", exampleJa: "インフレは家庭の購買力に影響を与えている。" },
      { fr: "un investissement", ja: "投資", exampleFr: "Cet investissement devrait porter ses fruits d'ici deux ans.", exampleJa: "この投資は2年以内に成果を上げるはずである。" },
      { fr: "un marché boursier", ja: "株式市場", exampleFr: "Le marché boursier a chuté après cette annonce.", exampleJa: "この発表の後、株式市場は下落した。" },
      { fr: "une faillite", ja: "破産", exampleFr: "L'entreprise a évité la faillite de justesse.", exampleJa: "その会社はかろうじて破産を免れた。" },
      { fr: "un déficit budgétaire", ja: "財政赤字", exampleFr: "Le gouvernement cherche à réduire le déficit budgétaire.", exampleJa: "政府は財政赤字を減らそうとしている。" }
    ]
  },
  w15v2: {
    titleFr: "Gérer ses finances", titleJa: "自分の財務を管理する",
    words: [
      { fr: "épargner", ja: "貯金する", exampleFr: "Elle épargne une partie de son salaire chaque mois.", exampleJa: "彼女は毎月給料の一部を貯金している。" },
      { fr: "un emprunt", ja: "借入、ローン", exampleFr: "Ils ont contracté un emprunt pour acheter leur maison.", exampleJa: "彼らは家を買うためにローンを組んだ。" },
      { fr: "un taux d'intérêt", ja: "利率", exampleFr: "Le taux d'intérêt a augmenté ce mois-ci.", exampleJa: "今月、利率が上昇した。" },
      { fr: "rembourser une dette", ja: "借金を返済する", exampleFr: "Il leur faudra dix ans pour rembourser cette dette.", exampleJa: "この借金を返済するには10年かかるだろう。" },
      { fr: "un budget prévisionnel", ja: "予算計画", exampleFr: "Le budget prévisionnel a été présenté au conseil.", exampleJa: "予算計画は理事会に提出された。" },
      { fr: "diversifier ses placements", ja: "投資を多様化する", exampleFr: "Les experts recommandent de diversifier ses placements.", exampleJa: "専門家は投資を多様化することを勧めている。" }
    ]
  },
  w15v3: {
    titleFr: "Scénarios et prévisions", titleJa: "シナリオと予測",
    words: [
      { fr: "une projection financière", ja: "財務予測", exampleFr: "Cette projection financière reste optimiste.", exampleJa: "この財務予測は楽観的なままである。" },
      { fr: "un scénario catastrophe", ja: "最悪のシナリオ", exampleFr: "Les analystes évoquent un scénario catastrophe.", exampleJa: "アナリストたちは最悪のシナリオに言及している。" },
      { fr: "anticiper (une crise)", ja: "(危機を)予測する", exampleFr: "Personne n'avait anticipé une crise de cette ampleur.", exampleJa: "誰もこの規模の危機を予測していなかった。" },
      { fr: "un rebond économique", ja: "経済の回復", exampleFr: "Un rebond économique est attendu l'année prochaine.", exampleJa: "来年、経済の回復が期待されている。" },
      { fr: "une marge de manœuvre", ja: "行動の余地", exampleFr: "Le gouvernement dispose d'une faible marge de manœuvre.", exampleJa: "政府には行動の余地がほとんどない。" },
      { fr: "à posteriori", ja: "後から見て、事後的に", exampleFr: "À posteriori, cette décision semble avoir été la bonne.", exampleJa: "後から見ると、この決定は正しかったようだ。" }
    ]
  },

  // ---- Semaine 16 : Bilan trimestriel (mois 4) ----
  w16v1: {
    titleFr: "Récapitulatif : registres et contextes", titleJa: "総まとめ:レジスターと文脈",
    words: [
      { fr: "adapter son discours", ja: "話し方を調整する", exampleFr: "Un bon orateur sait adapter son discours à son public.", exampleJa: "良い演説者は聴衆に合わせて話し方を調整できる。" },
      { fr: "un niveau de langue", ja: "言葉のレベル", exampleFr: "Le niveau de langue change selon la situation.", exampleJa: "言葉のレベルは状況によって変わる。" },
      { fr: "une expression figée", ja: "定型表現", exampleFr: "Cette expression figée est typique du langage administratif.", exampleJa: "この定型表現は行政的な言葉遣いの典型である。" },
      { fr: "un contexte formel", ja: "フォーマルな場", exampleFr: "Dans un contexte formel, mieux vaut rester sobre.", exampleJa: "フォーマルな場では控えめでいる方が良い。" },
      { fr: "un ton familier", ja: "くだけた口調", exampleFr: "Il a adopté un ton familier avec ses collègues.", exampleJa: "彼は同僚とくだけた口調を使った。" },
      { fr: "la justesse du ton", ja: "口調の適切さ", exampleFr: "La justesse du ton fait toute la différence.", exampleJa: "口調の適切さが大きな違いを生む。" }
    ]
  },
  w16v2: {
    titleFr: "Récapitulatif : cause et conséquence", titleJa: "総まとめ:原因と結果",
    words: [
      { fr: "un facteur déterminant", ja: "決定的な要因", exampleFr: "Le climat est un facteur déterminant dans cette étude.", exampleJa: "気候はこの研究において決定的な要因である。" },
      { fr: "engendrer (une conséquence)", ja: "(結果を)生じさせる", exampleFr: "Cette décision a engendré de nombreuses conséquences.", exampleJa: "この決定は多くの結果を生じさせた。" },
      { fr: "un effet domino", ja: "ドミノ効果", exampleFr: "La crise a provoqué un effet domino dans toute la région.", exampleJa: "その危機は地域全体にドミノ効果を引き起こした。" },
      { fr: "à l'origine de", ja: "〜の原因である", exampleFr: "Ce facteur est à l'origine de la plupart des retards.", exampleJa: "この要因がほとんどの遅延の原因である。" },
      { fr: "découler de", ja: "〜から生じる", exampleFr: "Ces problèmes découlent d'un manque de communication.", exampleJa: "これらの問題はコミュニケーション不足から生じている。" },
      { fr: "un enchaînement de causes", ja: "原因の連鎖", exampleFr: "Un enchaînement de causes explique cette situation complexe.", exampleJa: "原因の連鎖がこの複雑な状況を説明している。" }
    ]
  },
  w16v3: {
    titleFr: "Récapitulatif : hypothèses et scénarios", titleJa: "総まとめ:仮定とシナリオ",
    words: [
      { fr: "un scénario alternatif", ja: "別のシナリオ", exampleFr: "Les experts envisagent un scénario alternatif.", exampleJa: "専門家たちは別のシナリオを検討している。" },
      { fr: "dans l'hypothèse où", ja: "〜という仮定において", exampleFr: "Dans l'hypothèse où le projet échouerait, un plan B existe.", exampleJa: "プロジェクトが失敗するという仮定において、B案が存在する。" },
      { fr: "une décision irréversible", ja: "取り消せない決定", exampleFr: "Cette décision irréversible a marqué un tournant.", exampleJa: "この取り消せない決定は転換点となった。" },
      { fr: "revenir en arrière", ja: "元に戻る、後戻りする", exampleFr: "Il est trop tard pour revenir en arrière.", exampleJa: "後戻りするには遅すぎる。" },
      { fr: "ce qui aurait pu se passer", ja: "起こり得たこと", exampleFr: "On peut seulement imaginer ce qui aurait pu se passer.", exampleJa: "起こり得たことを想像することしかできない。" },
      { fr: "avec le recul", ja: "後から振り返ると", exampleFr: "Avec le recul, cette décision semble justifiée.", exampleJa: "後から振り返ると、この決定は正当だったようだ。" }
    ]
  },

  // ---- Semaine 17 : Environnement et écologie ----
  w17v1: {
    titleFr: "Le changement climatique", titleJa: "気候変動",
    words: [
      { fr: "le réchauffement climatique", ja: "気候温暖化", exampleFr: "Le réchauffement climatique menace de nombreux écosystèmes.", exampleJa: "気候温暖化は多くの生態系を脅かしている。" },
      { fr: "les gaz à effet de serre", ja: "温室効果ガス", exampleFr: "Les gaz à effet de serre s'accumulent dans l'atmosphère.", exampleJa: "温室効果ガスは大気中に蓄積されている。" },
      { fr: "une empreinte carbone", ja: "カーボンフットプリント", exampleFr: "Réduire son empreinte carbone est devenu un enjeu collectif.", exampleJa: "カーボンフットプリントを減らすことは集団的な課題となった。" },
      { fr: "la biodiversité", ja: "生物多様性", exampleFr: "La biodiversité décline plus vite que prévu.", exampleJa: "生物多様性は予想より速く減少している。" },
      { fr: "un écosystème fragile", ja: "脆弱な生態系", exampleFr: "Cette forêt abrite un écosystème fragile.", exampleJa: "この森は脆弱な生態系を抱えている。" },
      { fr: "la transition écologique", ja: "環境への移行", exampleFr: "La transition écologique demande des investissements massifs.", exampleJa: "環境への移行は大規模な投資を必要とする。" }
    ]
  },
  w17v2: {
    titleFr: "Les énergies renouvelables", titleJa: "再生可能エネルギー",
    words: [
      { fr: "une énergie renouvelable", ja: "再生可能エネルギー", exampleFr: "L'éolien est une énergie renouvelable en plein essor.", exampleJa: "風力は急成長中の再生可能エネルギーである。" },
      { fr: "un panneau solaire", ja: "太陽光パネル", exampleFr: "Ils ont installé des panneaux solaires sur le toit.", exampleJa: "彼らは屋根に太陽光パネルを設置した。" },
      { fr: "une éolienne", ja: "風力タービン", exampleFr: "Le parc d'éoliennes alimente toute la région.", exampleJa: "その風力タービン群は地域全体に電力を供給している。" },
      { fr: "sobriété énergétique", ja: "エネルギー節約", exampleFr: "La sobriété énergétique complète les énergies renouvelables.", exampleJa: "エネルギー節約は再生可能エネルギーを補完する。" },
      { fr: "un combustible fossile", ja: "化石燃料", exampleFr: "Il faut réduire notre dépendance aux combustibles fossiles.", exampleJa: "化石燃料への依存を減らす必要がある。" },
      { fr: "la neutralité carbone", ja: "カーボンニュートラル", exampleFr: "Le pays vise la neutralité carbone d'ici 2050.", exampleJa: "この国は2050年までにカーボンニュートラルを目指している。" }
    ]
  },
  w17v3: {
    titleFr: "Agir et débattre", titleJa: "行動し、議論する",
    words: [
      { fr: "un compromis", ja: "妥協", exampleFr: "Trouver un compromis entre économie et écologie n'est pas simple.", exampleJa: "経済と環境の間で妥協を見つけるのは簡単ではない。" },
      { fr: "malgré tout", ja: "それでも、それにもかかわらず", exampleFr: "Malgré tout, des progrès réels ont été réalisés.", exampleJa: "それでも、実際の進展が達成された。" },
      { fr: "concéder que", ja: "〜だと認める", exampleFr: "Il faut concéder que les efforts restent insuffisants.", exampleJa: "努力がまだ不十分であることを認めなければならない。" },
      { fr: "un geste écoresponsable", ja: "環境に配慮した行動", exampleFr: "Trier ses déchets est un geste écoresponsable simple.", exampleJa: "ゴミを分別することは簡単な環境配慮行動である。" },
      { fr: "sensibiliser (le public)", ja: "(大衆の)意識を高める", exampleFr: "Cette campagne vise à sensibiliser le public au gaspillage.", exampleJa: "このキャンペーンは無駄について大衆の意識を高めることを目指す。" },
      { fr: "un point de vue nuancé", ja: "ニュアンスのある視点", exampleFr: "Elle défend un point de vue nuancé sur la question.", exampleJa: "彼女はこの問題についてニュアンスのある視点を主張している。" }
    ]
  },

  // ---- Semaine 18 : Politique et institutions ----
  w18v1: {
    titleFr: "Les institutions françaises", titleJa: "フランスの制度",
    words: [
      { fr: "l'Assemblée nationale", ja: "国民議会", exampleFr: "Le projet de loi a été examiné par l'Assemblée nationale.", exampleJa: "その法案は国民議会で審議された。" },
      { fr: "le Sénat", ja: "元老院(上院)", exampleFr: "Le texte doit maintenant passer devant le Sénat.", exampleJa: "その法文は今度は元老院で審議される。" },
      { fr: "un ministère", ja: "省", exampleFr: "Le ministère a publié un nouveau rapport.", exampleJa: "その省は新しい報告書を発表した。" },
      { fr: "un scrutin", ja: "投票", exampleFr: "Le scrutin s'est déroulé sans incident.", exampleJa: "投票は問題なく行われた。" },
      { fr: "un mandat électif", ja: "選挙で選ばれた任期", exampleFr: "Son mandat électif se termine dans deux ans.", exampleJa: "彼の選挙で選ばれた任期は2年後に終わる。" },
      { fr: "la séparation des pouvoirs", ja: "権力分立", exampleFr: "La séparation des pouvoirs est un principe démocratique fondamental.", exampleJa: "権力分立は基本的な民主主義の原則である。" }
    ]
  },
  w18v2: {
    titleFr: "Le débat politique", titleJa: "政治的な議論",
    words: [
      { fr: "un projet de loi", ja: "法案", exampleFr: "Le projet de loi a suscité de vifs débats.", exampleJa: "その法案は激しい議論を引き起こした。" },
      { fr: "une déclaration officielle", ja: "公式声明", exampleFr: "Le ministre a fait une déclaration officielle ce matin.", exampleJa: "大臣は今朝公式声明を行った。" },
      { fr: "une polémique", ja: "論争", exampleFr: "Cette réforme a déclenché une polémique nationale.", exampleJa: "この改革は全国的な論争を引き起こした。" },
      { fr: "un porte-parole", ja: "広報担当者", exampleFr: "Le porte-parole du gouvernement a précisé la mesure.", exampleJa: "政府の広報担当者はその措置について説明した。" },
      { fr: "l'opposition (politique)", ja: "(政治的な)反対派", exampleFr: "L'opposition conteste vivement cette décision.", exampleJa: "反対派はこの決定に強く異議を唱えている。" },
      { fr: "un consensus", ja: "合意", exampleFr: "Aucun consensus n'a été trouvé sur ce sujet.", exampleJa: "この問題については合意が見出されなかった。" }
    ]
  },
  w18v3: {
    titleFr: "Rapporter des propos", titleJa: "発言を報告する",
    words: [
      { fr: "déclarer que", ja: "〜と宣言する", exampleFr: "Le président a déclaré que la réforme serait maintenue.", exampleJa: "大統領は改革が維持されると宣言した。" },
      { fr: "affirmer que", ja: "〜と断言する", exampleFr: "Elle a affirmé qu'elle démissionnerait si besoin.", exampleJa: "彼女は必要であれば辞任すると断言した。" },
      { fr: "selon les propos de", ja: "〜の発言によれば", exampleFr: "Selon les propos du ministre, la situation s'améliore.", exampleJa: "大臣の発言によれば、状況は改善している。" },
      { fr: "revenir sur ses déclarations", ja: "自分の発言を撤回する", exampleFr: "Le maire est revenu sur ses déclarations la semaine suivante.", exampleJa: "市長は翌週自分の発言を撤回した。" },
      { fr: "démentir", ja: "否定する", exampleFr: "Le cabinet a démenti toute négociation secrète.", exampleJa: "内閣は秘密の交渉を一切否定した。" },
      { fr: "confirmer une information", ja: "情報を確認する", exampleFr: "Aucune source n'a confirmé cette information.", exampleJa: "どの情報源もこの情報を確認していない。" }
    ]
  },

  // ---- Semaine 19 : Arts et culture ----
  w19v1: {
    titleFr: "Les arts visuels", titleJa: "視覚芸術",
    words: [
      { fr: "une exposition", ja: "展覧会", exampleFr: "L'exposition attire des milliers de visiteurs.", exampleJa: "その展覧会は何千人もの訪問者を集めている。" },
      { fr: "un tableau abstrait", ja: "抽象画", exampleFr: "Ce tableau abstrait divise la critique.", exampleJa: "この抽象画は批評家の間で意見が分かれている。" },
      { fr: "une toile", ja: "キャンバス、絵画", exampleFr: "Cette toile date du dix-neuvième siècle.", exampleJa: "この絵画は19世紀のものである。" },
      { fr: "un courant artistique", ja: "芸術運動、様式", exampleFr: "L'impressionnisme est un courant artistique majeur.", exampleJa: "印象派は主要な芸術運動である。" },
      { fr: "une œuvre contemporaine", ja: "現代作品", exampleFr: "Cette œuvre contemporaine interroge notre rapport au numérique.", exampleJa: "この現代作品はデジタルとの関係を問いかけている。" },
      { fr: "restaurer une œuvre", ja: "作品を修復する", exampleFr: "Les restaurateurs ont mis deux ans à restaurer l'œuvre.", exampleJa: "修復家たちはその作品を修復するのに2年かけた。" }
    ]
  },
  w19v2: {
    titleFr: "Littérature et cinéma", titleJa: "文学と映画",
    words: [
      { fr: "une adaptation cinématographique", ja: "映画化", exampleFr: "L'adaptation cinématographique du roman a déçu certains lecteurs.", exampleJa: "その小説の映画化は一部の読者を失望させた。" },
      { fr: "un scénario", ja: "脚本", exampleFr: "Le scénario a été salué pour son originalité.", exampleJa: "その脚本は独創性で評価された。" },
      { fr: "un personnage complexe", ja: "複雑な登場人物", exampleFr: "Le protagoniste est un personnage complexe et ambigu.", exampleJa: "主人公は複雑で曖昧な登場人物である。" },
      { fr: "une intrigue", ja: "筋、プロット", exampleFr: "L'intrigue se noue lentement au fil des chapitres.", exampleJa: "筋は章を通じてゆっくりと展開していく。" },
      { fr: "un critique littéraire", ja: "文芸評論家", exampleFr: "Les critiques littéraires sont partagés sur ce roman.", exampleJa: "文芸評論家たちはこの小説について意見が分かれている。" },
      { fr: "une mise en scène", ja: "演出", exampleFr: "La mise en scène du film a marqué toute une génération.", exampleJa: "その映画の演出は一つの世代全体に影響を与えた。" }
    ]
  },
  w19v3: {
    titleFr: "Commenter une œuvre", titleJa: "作品について論評する",
    words: [
      { fr: "ce à quoi on s'attend", ja: "期待されること", exampleFr: "Cette œuvre dépasse ce à quoi on s'attend habituellement.", exampleJa: "この作品は通常期待されることを超えている。" },
      { fr: "ce dont il est question", ja: "話題になっていること", exampleFr: "Ce dont il est question ici, c'est la place de l'art dans la société.", exampleJa: "ここで話題になっていることは、社会における芸術の位置である。" },
      { fr: "susciter l'émotion", ja: "感情を引き起こす", exampleFr: "Cette sculpture suscite une émotion intense chez les visiteurs.", exampleJa: "この彫刻は訪問者に強い感情を引き起こす。" },
      { fr: "un symbole récurrent", ja: "繰り返される象徴", exampleFr: "L'eau est un symbole récurrent dans son œuvre.", exampleJa: "水は彼の作品における繰り返される象徴である。" },
      { fr: "une portée universelle", ja: "普遍的な意義", exampleFr: "Ce texte a une portée universelle malgré son contexte précis.", exampleJa: "この文章は特定の文脈にもかかわらず普遍的な意義を持つ。" },
      { fr: "interpréter une œuvre", ja: "作品を解釈する", exampleFr: "Chaque spectateur interprète l'œuvre différemment.", exampleJa: "それぞれの観客が作品を異なって解釈する。" }
    ]
  },

  // ---- Semaine 20 : Bilan trimestriel (mois 5) ----
  w20v1: {
    titleFr: "Récapitulatif : environnement et politique", titleJa: "総まとめ:環境と政治",
    words: [
      { fr: "un enjeu majeur", ja: "重要な課題", exampleFr: "Le climat est devenu un enjeu majeur de la politique nationale.", exampleJa: "気候は国政の重要な課題となった。" },
      { fr: "une mesure gouvernementale", ja: "政府の措置", exampleFr: "La nouvelle mesure gouvernementale entre en vigueur ce mois-ci.", exampleJa: "新しい政府の措置は今月施行される。" },
      { fr: "concilier deux impératifs", ja: "2つの要請を両立させる", exampleFr: "Il faut concilier croissance économique et protection de l'environnement.", exampleJa: "経済成長と環境保護を両立させる必要がある。" },
      { fr: "un discours officiel", ja: "公式の演説", exampleFr: "Le discours officiel a été suivi de nombreuses réactions.", exampleJa: "その公式の演説の後、多くの反応があった。" },
      { fr: "une politique publique", ja: "公共政策", exampleFr: "Cette politique publique vise à réduire les inégalités.", exampleJa: "この公共政策は不平等を減らすことを目指している。" },
      { fr: "peser le pour et le contre", ja: "利点と欠点を比較検討する", exampleFr: "Il est essentiel de peser le pour et le contre avant de décider.", exampleJa: "決定する前に利点と欠点を比較検討することが重要である。" }
    ]
  },
  w20v2: {
    titleFr: "Récapitulatif : arts et discours rapporté", titleJa: "総まとめ:芸術と間接話法",
    words: [
      { fr: "selon l'artiste", ja: "その芸術家によれば", exampleFr: "Selon l'artiste, cette œuvre représente la fragilité humaine.", exampleJa: "その芸術家によれば、この作品は人間の脆弱さを表している。" },
      { fr: "il a expliqué que", ja: "彼は〜と説明した", exampleFr: "Il a expliqué que le projet avait pris trois ans.", exampleJa: "彼はそのプロジェクトが3年かかったと説明した。" },
      { fr: "un compte rendu fidèle", ja: "忠実な報告", exampleFr: "Le journaliste a rédigé un compte rendu fidèle de l'entretien.", exampleJa: "その記者はインタビューの忠実な報告を書いた。" },
      { fr: "une citation exacte", ja: "正確な引用", exampleFr: "La citation exacte a été vérifiée avant publication.", exampleJa: "正確な引用は掲載前に確認された。" },
      { fr: "reformuler les propos de quelqu'un", ja: "誰かの発言を言い換える", exampleFr: "Le présentateur a reformulé les propos de l'invité.", exampleJa: "司会者はゲストの発言を言い換えた。" },
      { fr: "un point de vue esthétique", ja: "美的な視点", exampleFr: "Le débat s'est concentré sur un point de vue esthétique.", exampleJa: "議論は美的な視点に集中した。" }
    ]
  },
  w20v3: {
    titleFr: "Récapitulatif : structures avancées", titleJa: "総まとめ:高度な構造",
    words: [
      { fr: "tout en reconnaissant que", ja: "〜だと認めつつも", exampleFr: "Tout en reconnaissant que la tâche est difficile, il reste optimiste.", exampleJa: "課題が難しいと認めつつも、彼は楽観的である。" },
      { fr: "quoi qu'il en soit", ja: "いずれにせよ", exampleFr: "Quoi qu'il en soit, une décision devra être prise rapidement.", exampleJa: "いずれにせよ、決定は速やかに下されなければならない。" },
      { fr: "ce sur quoi tout le monde s'accorde", ja: "みんなが同意していること", exampleFr: "Ce sur quoi tout le monde s'accorde, c'est l'urgence d'agir.", exampleJa: "みんなが同意していることは、行動の緊急性である。" },
      { fr: "un raisonnement nuancé", ja: "ニュアンスのある論理", exampleFr: "Son raisonnement nuancé a convaincu même ses adversaires.", exampleJa: "彼のニュアンスのある論理は敵対者すら納得させた。" },
      { fr: "une synthèse équilibrée", ja: "バランスの取れた総括", exampleFr: "L'article propose une synthèse équilibrée des différents avis.", exampleJa: "その記事は様々な意見のバランスの取れた総括を提示している。" },
      { fr: "en dernière analyse", ja: "最終的な分析では", exampleFr: "En dernière analyse, les deux positions se rejoignent.", exampleJa: "最終的な分析では、2つの立場は一致する。" }
    ]
  },

  // ---- Semaine 21 : Philosophie et pensée critique ----
  w21v1: {
    titleFr: "Le raisonnement philosophique", titleJa: "哲学的な論理",
    words: [
      { fr: "une thèse", ja: "主張、論題", exampleFr: "Le philosophe défend une thèse audacieuse sur la liberté.", exampleJa: "その哲学者は自由についての大胆な主張を主張している。" },
      { fr: "réfuter un argument", ja: "論拠を論破する", exampleFr: "Elle a réfuté l'argument avec une grande clarté.", exampleJa: "彼女はその論拠を明確に論破した。" },
      { fr: "un paradoxe", ja: "パラドックス", exampleFr: "Ce paradoxe fascine les philosophes depuis des siècles.", exampleJa: "このパラドックスは何世紀も哲学者たちを魅了している。" },
      { fr: "une prémisse", ja: "前提", exampleFr: "Le raisonnement repose sur une prémisse contestable.", exampleJa: "その論理は議論の余地がある前提に基づいている。" },
      { fr: "un dilemme moral", ja: "道徳的なジレンマ", exampleFr: "Ce dilemme moral n'a pas de réponse simple.", exampleJa: "この道徳的なジレンマに簡単な答えはない。" },
      { fr: "la libre pensée", ja: "自由な思考", exampleFr: "La libre pensée est au cœur de la démarche philosophique.", exampleJa: "自由な思考は哲学的なアプローチの中心にある。" }
    ]
  },
  w21v2: {
    titleFr: "Le doute et la certitude", titleJa: "疑いと確信",
    words: [
      { fr: "douter de", ja: "〜を疑う", exampleFr: "Il doute sincèrement de la validité de cette théorie.", exampleJa: "彼はこの理論の妥当性を心から疑っている。" },
      { fr: "une conviction profonde", ja: "深い確信", exampleFr: "Elle défend cette idée avec une conviction profonde.", exampleJa: "彼女はこの考えを深い確信をもって主張している。" },
      { fr: "remettre en question", ja: "疑問視する", exampleFr: "Ce livre remet en question nos certitudes les plus anciennes.", exampleJa: "この本は私たちの最も古い確信を疑問視している。" },
      { fr: "une vérité relative", ja: "相対的な真実", exampleFr: "Pour certains philosophes, toute vérité est relative.", exampleJa: "一部の哲学者にとって、すべての真実は相対的である。" },
      { fr: "un scepticisme mesuré", ja: "抑えられた懐疑主義", exampleFr: "Il aborde chaque théorie avec un scepticisme mesuré.", exampleJa: "彼はどの理論にも抑えられた懐疑主義をもって取り組む。" },
      { fr: "il n'est pas certain que", ja: "〜かどうかは確かではない", exampleFr: "Il n'est pas certain que cette théorie résiste à l'examen.", exampleJa: "この理論が検証に耐えるかどうかは確かではない。" }
    ]
  },
  w21v3: {
    titleFr: "Débattre en philosophie", titleJa: "哲学における議論",
    words: [
      { fr: "un contre-argument", ja: "反論", exampleFr: "Son contre-argument a relancé tout le débat.", exampleJa: "彼の反論は議論全体を再燃させた。" },
      { fr: "nuancer sa position", ja: "自分の立場にニュアンスをつける", exampleFr: "Face aux critiques, il a nuancé sa position.", exampleJa: "批判を受けて、彼は自分の立場にニュアンスをつけた。" },
      { fr: "une objection valable", ja: "妥当な異議", exampleFr: "C'est une objection valable qui mérite d'être discutée.", exampleJa: "それは議論に値する妥当な異議である。" },
      { fr: "concevoir une idée", ja: "考えを構想する", exampleFr: "Il a fallu des années pour concevoir cette idée pleinement.", exampleJa: "この考えを完全に構想するには何年もかかった。" },
      { fr: "à la lumière de", ja: "〜に照らして", exampleFr: "À la lumière de ces éléments, sa position semble fragile.", exampleJa: "これらの要素に照らすと、彼の立場は脆弱に見える。" },
      { fr: "pousser la réflexion plus loin", ja: "考察をさらに深める", exampleFr: "Cet essai pousse la réflexion plus loin que les précédents.", exampleJa: "この評論は以前のものより考察をさらに深めている。" }
    ]
  },

  // ---- Semaine 22 : Histoire et mémoire ----
  w22v1: {
    titleFr: "Le récit historique", titleJa: "歴史的な語り",
    words: [
      { fr: "un témoignage", ja: "証言", exampleFr: "Ce témoignage a permis de reconstituer les faits.", exampleJa: "この証言は事実を再構成することを可能にした。" },
      { fr: "une archive", ja: "資料、記録", exampleFr: "Les historiens ont consulté des archives inédites.", exampleJa: "歴史家たちは未公開の資料を調査した。" },
      { fr: "un tournant historique", ja: "歴史的な転換点", exampleFr: "Cette bataille marque un tournant historique majeur.", exampleJa: "この戦いは重要な歴史的転換点を示している。" },
      { fr: "une commémoration", ja: "追悼式、記念行事", exampleFr: "La commémoration a réuni plusieurs générations.", exampleJa: "その追悼式は複数の世代を集めた。" },
      { fr: "un devoir de mémoire", ja: "記憶の義務", exampleFr: "Les enseignants insistent sur le devoir de mémoire.", exampleJa: "教師たちは記憶の義務を強調している。" },
      { fr: "réhabiliter une figure historique", ja: "歴史的人物の名誉を回復する", exampleFr: "Des chercheurs tentent de réhabiliter cette figure historique.", exampleJa: "研究者たちはこの歴史的人物の名誉を回復しようとしている。" }
    ]
  },
  w22v2: {
    titleFr: "Événements et conséquences", titleJa: "出来事とその結果",
    words: [
      { fr: "un bouleversement social", ja: "社会的な激変", exampleFr: "La révolution industrielle a provoqué un bouleversement social profond.", exampleJa: "産業革命は深い社会的激変を引き起こした。" },
      { fr: "un héritage culturel", ja: "文化的遺産", exampleFr: "Cet héritage culturel se transmet de génération en génération.", exampleJa: "この文化的遺産は世代を超えて伝えられている。" },
      { fr: "des répercussions durables", ja: "持続的な影響", exampleFr: "Ce conflit a eu des répercussions durables sur la région.", exampleJa: "この対立は地域に持続的な影響を及ぼした。" },
      { fr: "un régime politique", ja: "政治体制", exampleFr: "Le régime politique a changé plusieurs fois au siècle dernier.", exampleJa: "その政治体制は前世紀に何度も変わった。" },
      { fr: "une réforme structurelle", ja: "構造的な改革", exampleFr: "Cette réforme structurelle a transformé le pays.", exampleJa: "この構造的な改革は国を変えた。" },
      { fr: "un processus irréversible", ja: "元に戻せない過程", exampleFr: "La décolonisation fut un processus irréversible.", exampleJa: "脱植民地化は元に戻せない過程だった。" }
    ]
  },
  w22v3: {
    titleFr: "Analyser le passé", titleJa: "過去を分析する",
    words: [
      { fr: "avec le bénéfice du recul", ja: "後から振り返るという利点をもって", exampleFr: "Avec le bénéfice du recul, cette décision paraît hâtive.", exampleJa: "後から振り返ってみると、この決定は早急だったように見える。" },
      { fr: "une source fiable", ja: "信頼できる資料", exampleFr: "L'historien s'appuie uniquement sur des sources fiables.", exampleJa: "その歴史家は信頼できる資料のみに基づいている。" },
      { fr: "contextualiser un événement", ja: "出来事を文脈化する", exampleFr: "Il est essentiel de contextualiser cet événement pour le comprendre.", exampleJa: "この出来事を理解するには文脈化することが不可欠である。" },
      { fr: "une interprétation contestée", ja: "議論のある解釈", exampleFr: "Cette interprétation contestée divise encore les spécialistes.", exampleJa: "この議論のある解釈は今も専門家の間で意見が分かれている。" },
      { fr: "tirer les leçons du passé", ja: "過去から教訓を得る", exampleFr: "Nous devons tirer les leçons du passé pour avancer.", exampleJa: "前進するために過去から教訓を得なければならない。" },
      { fr: "une mémoire collective", ja: "集団的記憶", exampleFr: "Cet événement occupe une place centrale dans la mémoire collective.", exampleJa: "この出来事は集団的記憶の中心的な位置を占めている。" }
    ]
  },

  // ---- Semaine 23 : Santé et bioéthique ----
  w23v1: {
    titleFr: "Le système de santé", titleJa: "医療制度",
    words: [
      { fr: "un traitement expérimental", ja: "実験的な治療", exampleFr: "Ce traitement expérimental fait l'objet d'un essai clinique.", exampleJa: "この実験的な治療は臨床試験の対象となっている。" },
      { fr: "un diagnostic précoce", ja: "早期診断", exampleFr: "Un diagnostic précoce améliore les chances de guérison.", exampleJa: "早期診断は治癒の可能性を高める。" },
      { fr: "un essai clinique", ja: "臨床試験", exampleFr: "L'essai clinique a duré plus de cinq ans.", exampleJa: "その臨床試験は5年以上続いた。" },
      { fr: "l'accès aux soins", ja: "医療へのアクセス", exampleFr: "L'accès aux soins reste inégal selon les régions.", exampleJa: "医療へのアクセスは地域によって依然として不平等である。" },
      { fr: "un consentement éclairé", ja: "十分な説明を受けた同意", exampleFr: "Le patient doit donner son consentement éclairé.", exampleJa: "患者は十分な説明を受けた同意を与えなければならない。" },
      { fr: "une avancée médicale", ja: "医学的進歩", exampleFr: "Cette avancée médicale ouvre de nouvelles perspectives.", exampleJa: "この医学的進歩は新たな展望を開いている。" }
    ]
  },
  w23v2: {
    titleFr: "Questions bioéthiques", titleJa: "生命倫理の問題",
    words: [
      { fr: "la manipulation génétique", ja: "遺伝子操作", exampleFr: "La manipulation génétique pose des questions éthiques majeures.", exampleJa: "遺伝子操作は重要な倫理的問いを提起している。" },
      { fr: "un comité d'éthique", ja: "倫理委員会", exampleFr: "Le comité d'éthique a émis un avis réservé.", exampleJa: "倫理委員会は慎重な意見を示した。" },
      { fr: "la fin de vie", ja: "終末期", exampleFr: "Le débat sur la fin de vie divise profondément la société.", exampleJa: "終末期についての議論は社会を深く分断している。" },
      { fr: "un principe de précaution", ja: "予防原則", exampleFr: "Le principe de précaution justifie ces restrictions.", exampleJa: "予防原則がこれらの制限を正当化している。" },
      { fr: "l'intégrité du corps humain", ja: "人体の尊厳・不可侵性", exampleFr: "La loi protège l'intégrité du corps humain.", exampleJa: "法律は人体の尊厳を保護している。" },
      { fr: "une limite éthique", ja: "倫理的な限界", exampleFr: "Certains chercheurs refusent de franchir cette limite éthique.", exampleJa: "一部の研究者はこの倫理的な限界を越えることを拒んでいる。" }
    ]
  },
  w23v3: {
    titleFr: "Nuancer un débat de santé", titleJa: "医療の議論にニュアンスをつける",
    words: [
      { fr: "sauf avis contraire", ja: "反対の意見がない限り", exampleFr: "Le traitement sera poursuivi, sauf avis contraire du spécialiste.", exampleJa: "専門医の反対の意見がない限り、治療は継続される。" },
      { fr: "à moins d'un imprévu", ja: "予期せぬことがない限り", exampleFr: "L'opération aura lieu demain, à moins d'un imprévu.", exampleJa: "予期せぬことがない限り、手術は明日行われる。" },
      { fr: "dans une certaine mesure", ja: "ある程度は", exampleFr: "Ce traitement est efficace, dans une certaine mesure.", exampleJa: "この治療はある程度は効果的である。" },
      { fr: "un cas particulier", ja: "特別な場合", exampleFr: "Ce cas particulier échappe aux règles habituelles.", exampleJa: "この特別な場合は通常の規則から外れる。" },
      { fr: "réserver son jugement", ja: "判断を保留する", exampleFr: "Les experts préfèrent réserver leur jugement pour l'instant.", exampleJa: "専門家たちは今のところ判断を保留することを好んでいる。" },
      { fr: "peser les risques et les bénéfices", ja: "リスクと利益を比較検討する", exampleFr: "Chaque décision médicale exige de peser les risques et les bénéfices.", exampleJa: "すべての医療的決定はリスクと利益の比較検討を要求する。" }
    ]
  },

  // ---- Semaine 24 : Bilan trimestriel (mois 6) ----
  w24v1: {
    titleFr: "Récapitulatif : philosophie et histoire", titleJa: "総まとめ:哲学と歴史",
    words: [
      { fr: "une réflexion approfondie", ja: "深い考察", exampleFr: "Ce sujet mérite une réflexion approfondie.", exampleJa: "この話題は深い考察に値する。" },
      { fr: "un fait établi", ja: "確立された事実", exampleFr: "C'est désormais un fait établi par plusieurs études.", exampleJa: "これは今や複数の研究によって確立された事実である。" },
      { fr: "une perspective historique", ja: "歴史的な視点", exampleFr: "Il faut replacer ce débat dans une perspective historique.", exampleJa: "この議論を歴史的な視点に置き直す必要がある。" },
      { fr: "un argument recevable", ja: "受け入れられる論拠", exampleFr: "Son argument recevable a changé le cours du débat.", exampleJa: "彼の受け入れられる論拠は議論の流れを変えた。" },
      { fr: "une remise en cause", ja: "見直し、異議", exampleFr: "Cette découverte entraîne une remise en cause des théories anciennes.", exampleJa: "この発見は古い理論の見直しをもたらす。" },
      { fr: "un enseignement du passé", ja: "過去からの教え", exampleFr: "C'est un enseignement du passé qu'il ne faut pas oublier.", exampleJa: "それは忘れてはならない過去からの教えである。" }
    ]
  },
  w24v2: {
    titleFr: "Récapitulatif : bioéthique et restriction", titleJa: "総まとめ:生命倫理と制限",
    words: [
      { fr: "un cadre légal", ja: "法的枠組み", exampleFr: "Ce cadre légal encadre strictement la recherche médicale.", exampleJa: "この法的枠組みは医学研究を厳しく規制している。" },
      { fr: "une exception encadrée", ja: "規制された例外", exampleFr: "La loi prévoit une exception encadrée pour ces cas précis.", exampleJa: "法律はこれらの特定の場合について規制された例外を規定している。" },
      { fr: "un choix irréversible", ja: "取り消せない選択", exampleFr: "Il s'agit d'un choix irréversible qui exige réflexion.", exampleJa: "それは考察を要する取り消せない選択である。" },
      { fr: "à condition que", ja: "〜という条件で", exampleFr: "L'essai peut continuer, à condition que le comité l'autorise.", exampleJa: "委員会が許可するという条件で、試験は続けられる。" },
      { fr: "une garantie juridique", ja: "法的な保障", exampleFr: "Cette garantie juridique protège les patients.", exampleJa: "この法的な保障は患者を保護している。" },
      { fr: "un précédent notable", ja: "注目すべき先例", exampleFr: "Ce jugement crée un précédent notable en bioéthique.", exampleJa: "この判決は生命倫理における注目すべき先例を作る。" }
    ]
  },
  w24v3: {
    titleFr: "Récapitulatif : structures du mois", titleJa: "総まとめ:今月の構造",
    words: [
      { fr: "il se serait produit", ja: "それが起こったであろう(条件法過去)", exampleFr: "Sans cette intervention, la crise se serait aggravée.", exampleJa: "この介入がなければ、危機は悪化していたであろう。" },
      { fr: "quand bien même", ja: "たとえ〜であっても", exampleFr: "Quand bien même les résultats seraient négatifs, l'étude reste utile.", exampleJa: "たとえ結果が否定的であっても、その研究は有用である。" },
      { fr: "une nuance essentielle", ja: "重要なニュアンス", exampleFr: "Cette nuance essentielle change l'interprétation du texte.", exampleJa: "この重要なニュアンスは文章の解釈を変える。" },
      { fr: "un bilan mitigé", ja: "はっきりしない総括", exampleFr: "Les chercheurs dressent un bilan mitigé de l'expérience.", exampleJa: "研究者たちはその実験について、はっきりしない総括を示している。" },
      { fr: "une synthèse rigoureuse", ja: "厳密な総括", exampleFr: "Le rapport propose une synthèse rigoureuse des débats.", exampleJa: "その報告書は議論の厳密な総括を提示している。" },
      { fr: "envisager plusieurs scénarios", ja: "複数のシナリオを検討する", exampleFr: "Les experts envisagent plusieurs scénarios pour l'avenir.", exampleJa: "専門家たちは将来のために複数のシナリオを検討している。" }
    ]
  },

  // ---- Semaine 25 : Voyage et interculturalité ----
  w25v1: {
    titleFr: "Voyager et découvrir", titleJa: "旅をし、発見する",
    words: [
      { fr: "un dépaysement total", ja: "完全な異国情緒(環境の変化)", exampleFr: "Ce voyage a été un dépaysement total pour toute la famille.", exampleJa: "この旅行は家族全員にとって完全な異国情緒だった。" },
      { fr: "s'immerger dans une culture", ja: "文化に浸る", exampleFr: "Elle a choisi de s'immerger dans la culture locale.", exampleJa: "彼女は現地の文化に浸ることを選んだ。" },
      { fr: "un choc culturel", ja: "文化的な衝撃", exampleFr: "Le choc culturel a été difficile à surmonter au début.", exampleJa: "文化的な衝撃は最初は乗り越えるのが難しかった。" },
      { fr: "une coutume locale", ja: "現地の習慣", exampleFr: "Il est important de respecter les coutumes locales.", exampleJa: "現地の習慣を尊重することは重要である。" },
      { fr: "un séjour prolongé", ja: "長期滞在", exampleFr: "Un séjour prolongé permet une meilleure compréhension du pays.", exampleJa: "長期滞在はその国のより良い理解を可能にする。" },
      { fr: "élargir ses horizons", ja: "視野を広げる", exampleFr: "Voyager permet d'élargir ses horizons.", exampleJa: "旅をすることは視野を広げることを可能にする。" }
    ]
  },
  w25v2: {
    titleFr: "Comprendre l'autre", titleJa: "他者を理解する",
    words: [
      { fr: "au sein d'une communauté", ja: "共同体の中で", exampleFr: "Il a été accueilli au sein d'une communauté chaleureuse.", exampleJa: "彼は温かい共同体の中に迎え入れられた。" },
      { fr: "à l'égard des étrangers", ja: "外国人に対して", exampleFr: "L'attitude à l'égard des étrangers varie selon les régions.", exampleJa: "外国人に対する態度は地域によって異なる。" },
      { fr: "un préjugé culturel", ja: "文化的な偏見", exampleFr: "Ce voyage l'a aidée à dépasser certains préjugés culturels.", exampleJa: "この旅行は彼女がいくつかの文化的な偏見を克服する助けとなった。" },
      { fr: "faire preuve d'ouverture", ja: "オープンさを示す", exampleFr: "Il a fait preuve d'une grande ouverture envers ses hôtes.", exampleJa: "彼はホスト側に対して大きなオープンさを示した。" },
      { fr: "un malentendu culturel", ja: "文化的な誤解", exampleFr: "Ce malentendu culturel a vite été dissipé.", exampleJa: "この文化的な誤解はすぐに解消された。" },
      { fr: "s'adapter à un nouvel environnement", ja: "新しい環境に適応する", exampleFr: "Les enfants s'adaptent souvent plus vite à un nouvel environnement.", exampleJa: "子どもはしばしば新しい環境に早く適応する。" }
    ]
  },
  w25v3: {
    titleFr: "Raconter avec précision", titleJa: "正確に語る",
    words: [
      { fr: "en dépit des difficultés", ja: "困難にもかかわらず", exampleFr: "En dépit des difficultés, le voyage restera inoubliable.", exampleJa: "困難にもかかわらず、この旅は忘れられないものとなるだろう。" },
      { fr: "à travers ce voyage", ja: "この旅を通して", exampleFr: "À travers ce voyage, elle a appris énormément sur elle-même.", exampleJa: "この旅を通して、彼女は自分自身について多くを学んだ。" },
      { fr: "un souvenir marquant", ja: "印象的な思い出", exampleFr: "Cette rencontre reste un souvenir marquant de son séjour.", exampleJa: "この出会いは彼の滞在の印象的な思い出として残っている。" },
      { fr: "prendre du recul sur", ja: "〜について距離を置いて考える", exampleFr: "Ce voyage lui a permis de prendre du recul sur sa vie quotidienne.", exampleJa: "この旅行は彼が日常生活について距離を置いて考えることを可能にした。" },
      { fr: "une rencontre inattendue", ja: "予期せぬ出会い", exampleFr: "Une rencontre inattendue a changé le cours de son séjour.", exampleJa: "予期せぬ出会いが彼の滞在の流れを変えた。" },
      { fr: "garder un œil critique", ja: "批判的な視点を保つ", exampleFr: "Il est utile de garder un œil critique même en voyage.", exampleJa: "旅行中でも批判的な視点を保つことは有用である。" }
    ]
  },

  // ---- Semaine 26 : Médias et désinformation ----
  w26v1: {
    titleFr: "Les médias d'information", titleJa: "報道メディア",
    words: [
      { fr: "une source d'information", ja: "情報源", exampleFr: "Il est essentiel de vérifier sa source d'information.", exampleJa: "情報源を確認することは不可欠である。" },
      { fr: "un article de presse", ja: "報道記事", exampleFr: "Cet article de presse a été largement partagé.", exampleJa: "この報道記事は広く共有された。" },
      { fr: "une rédaction (journalistique)", ja: "編集部", exampleFr: "La rédaction a validé l'article après vérification.", exampleJa: "編集部は確認後にその記事を承認した。" },
      { fr: "un fait vérifié", ja: "確認された事実", exampleFr: "Seuls les faits vérifiés figurent dans ce reportage.", exampleJa: "確認された事実のみがこのルポに含まれている。" },
      { fr: "une ligne éditoriale", ja: "編集方針", exampleFr: "Chaque média a sa propre ligne éditoriale.", exampleJa: "それぞれのメディアには独自の編集方針がある。" },
      { fr: "un tirage (de presse)", ja: "発行部数", exampleFr: "Le tirage du journal a baissé ces dernières années.", exampleJa: "その新聞の発行部数は近年減少している。" }
    ]
  },
  w26v2: {
    titleFr: "La désinformation", titleJa: "偽情報",
    words: [
      { fr: "une fausse nouvelle", ja: "偽ニュース(フェイクニュース)", exampleFr: "Cette fausse nouvelle s'est répandue en quelques heures.", exampleJa: "この偽ニュースは数時間で広まった。" },
      { fr: "manipuler l'opinion", ja: "意見を操作する", exampleFr: "Certaines campagnes visent à manipuler l'opinion publique.", exampleJa: "一部のキャンペーンは大衆の意見を操作することを目指している。" },
      { fr: "une rumeur infondée", ja: "根拠のない噂", exampleFr: "Cette rumeur infondée a été démentie par les autorités.", exampleJa: "この根拠のない噂は当局によって否定された。" },
      { fr: "vérifier une allégation", ja: "主張を確認する", exampleFr: "Les journalistes ont vérifié chaque allégation avant publication.", exampleJa: "記者たちは掲載前にそれぞれの主張を確認した。" },
      { fr: "propager une théorie du complot", ja: "陰謀論を広める", exampleFr: "Certains sites propagent des théories du complot sans preuve.", exampleJa: "一部のサイトは証拠なしに陰謀論を広めている。" },
      { fr: "l'esprit critique", ja: "批判的思考", exampleFr: "L'esprit critique est essentiel face à la désinformation.", exampleJa: "批判的思考は偽情報に対して不可欠である。" }
    ]
  },
  w26v3: {
    titleFr: "Le style journalistique", titleJa: "報道の文体",
    words: [
      { fr: "un titre accrocheur", ja: "目を引く見出し", exampleFr: "Le titre accrocheur ne reflétait pas tout à fait le contenu.", exampleJa: "その目を引く見出しは内容を完全には反映していなかった。" },
      { fr: "une dépêche", ja: "速報記事", exampleFr: "La dépêche a été publiée quelques minutes après l'événement.", exampleJa: "その速報記事は出来事の数分後に掲載された。" },
      { fr: "condenser l'information", ja: "情報を簡潔にまとめる", exampleFr: "Le journaliste a dû condenser l'information en quelques lignes.", exampleJa: "記者は情報を数行に簡潔にまとめなければならなかった。" },
      { fr: "un angle éditorial", ja: "編集上の視点", exampleFr: "Chaque journal traite ce sujet selon un angle éditorial différent.", exampleJa: "それぞれの新聞はこの話題を異なる編集上の視点で扱う。" },
      { fr: "la nominalisation", ja: "名詞化", exampleFr: "La nominalisation permet de condenser une phrase entière.", exampleJa: "名詞化は文全体を簡潔にすることを可能にする。" },
      { fr: "un compte rendu objectif", ja: "客観的な報告", exampleFr: "Le lecteur attend un compte rendu objectif des faits.", exampleJa: "読者は事実についての客観的な報告を期待している。" }
    ]
  },

  // ---- Semaine 27 : Littérature et style ----
  w27v1: {
    titleFr: "Les figures de style", titleJa: "文体技法",
    words: [
      { fr: "une métaphore", ja: "隠喩", exampleFr: "L'auteur utilise une métaphore audacieuse pour décrire la ville.", exampleJa: "作者はその都市を描写するために大胆な隠喩を使っている。" },
      { fr: "une antithèse", ja: "対比法", exampleFr: "L'antithèse oppose deux idées pour créer un effet saisissant.", exampleJa: "対比法は2つの考えを対比させて印象的な効果を生む。" },
      { fr: "une litote", ja: "緩叙法(控えめな表現)", exampleFr: "« Ce n'est pas mauvais » est une litote pour dire « c'est excellent ».", exampleJa: "「悪くない」は「素晴らしい」を意味する緩叙法である。" },
      { fr: "un euphémisme", ja: "婉曲表現", exampleFr: "Il a employé un euphémisme pour annoncer la mauvaise nouvelle.", exampleJa: "彼は悪い知らせを伝えるために婉曲表現を用いた。" },
      { fr: "une hyperbole", ja: "誇張法", exampleFr: "Cette hyperbole accentue l'intensité du sentiment décrit.", exampleJa: "この誇張法は描かれた感情の強さを強調している。" },
      { fr: "une personnification", ja: "擬人法", exampleFr: "La personnification donne vie aux éléments naturels du poème.", exampleJa: "擬人法はその詩の自然の要素に命を与えている。" }
    ]
  },
  w27v2: {
    titleFr: "L'ironie et le second degré", titleJa: "皮肉と裏の意味",
    words: [
      { fr: "un ton ironique", ja: "皮肉な口調", exampleFr: "Le narrateur adopte un ton ironique tout au long du récit.", exampleJa: "語り手は物語全体を通して皮肉な口調をとっている。" },
      { fr: "au second degré", ja: "裏の意味で、皮肉として", exampleFr: "Cette remarque doit être lue au second degré.", exampleJa: "この発言は裏の意味で読まれるべきである。" },
      { fr: "une pointe d'humour", ja: "ユーモアの一片", exampleFr: "Malgré le sujet grave, l'auteur glisse une pointe d'humour.", exampleJa: "深刻な話題にもかかわらず、作者はユーモアの一片を差し込んでいる。" },
      { fr: "un décalage entre le sens et le ton", ja: "意味と口調のずれ", exampleFr: "L'ironie repose sur un décalage entre le sens et le ton employé.", exampleJa: "皮肉は意味と使われる口調のずれに基づいている。" },
      { fr: "une critique voilée", ja: "隠された批判", exampleFr: "Sous une apparence légère, le texte cache une critique voilée.", exampleJa: "軽い外見の下に、この文章は隠された批判を秘めている。" },
      { fr: "prendre du recul par rapport au texte", ja: "文章に対して距離を置く", exampleFr: "Il faut prendre du recul par rapport au texte pour saisir l'ironie.", exampleJa: "皮肉を捉えるには文章に対して距離を置く必要がある。" }
    ]
  },
  w27v3: {
    titleFr: "Analyser un style littéraire", titleJa: "文学的な文体を分析する",
    words: [
      { fr: "un procédé stylistique", ja: "文体的な手法", exampleFr: "Ce procédé stylistique revient souvent chez cet auteur.", exampleJa: "この文体的な手法はこの作者においてよく見られる。" },
      { fr: "une plume singulière", ja: "独特な筆致", exampleFr: "Cette plume singulière se reconnaît dès les premières lignes.", exampleJa: "この独特な筆致は最初の数行から見分けられる。" },
      { fr: "un effet de style", ja: "文体的な効果", exampleFr: "Cet effet de style renforce la tension du passage.", exampleJa: "この文体的な効果はその一節の緊張感を強めている。" },
      { fr: "un registre soutenu et poétique", ja: "格式ある詩的なレジスター", exampleFr: "L'auteur alterne entre un registre soutenu et poétique et des dialogues très simples.", exampleJa: "作者は格式ある詩的なレジスターと非常に簡単な対話を交互に用いている。" },
      { fr: "la portée symbolique d'un texte", ja: "文章の象徴的な意義", exampleFr: "La portée symbolique de ce texte dépasse son contexte historique.", exampleJa: "この文章の象徴的な意義はその歴史的文脈を超えている。" },
      { fr: "un commentaire de texte", ja: "文章解説、テクスト分析", exampleFr: "L'étudiant a rédigé un commentaire de texte détaillé.", exampleJa: "その学生は詳細な文章解説を書いた。" }
    ]
  },

  // ---- Semaine 28 : Bilan final ----
  w28v1: {
    titleFr: "Récapitulatif : voyage et médias", titleJa: "総まとめ:旅行とメディア",
    words: [
      { fr: "un regard extérieur", ja: "外部からの視点", exampleFr: "Ce voyage lui a offert un regard extérieur sur sa propre culture.", exampleJa: "この旅行は彼に自分自身の文化についての外部からの視点を与えた。" },
      { fr: "une information fiable", ja: "信頼できる情報", exampleFr: "Trouver une information fiable demande du temps et de la rigueur.", exampleJa: "信頼できる情報を見つけるには時間と厳密さが必要である。" },
      { fr: "un jugement hâtif", ja: "早急な判断", exampleFr: "Il vaut mieux éviter tout jugement hâtif sur une culture étrangère.", exampleJa: "外国の文化について早急な判断は避けた方が良い。" },
      { fr: "une vérification rigoureuse", ja: "厳密な確認", exampleFr: "Cette vérification rigoureuse a permis d'écarter la rumeur.", exampleJa: "この厳密な確認によりその噂を排除することができた。" },
      { fr: "un échange interculturel", ja: "異文化間の交流", exampleFr: "Cet échange interculturel a enrichi tous les participants.", exampleJa: "この異文化間の交流は参加者全員を豊かにした。" },
      { fr: "un esprit ouvert", ja: "開かれた心", exampleFr: "Voyager avec un esprit ouvert change souvent notre perception du monde.", exampleJa: "開かれた心をもって旅をすることは、しばしば世界の見方を変える。" }
    ]
  },
  w28v2: {
    titleFr: "Récapitulatif : littérature et style", titleJa: "総まとめ:文学と文体",
    words: [
      { fr: "un texte à double lecture", ja: "二重の読み方ができる文章", exampleFr: "Ce texte à double lecture surprend à chaque relecture.", exampleJa: "この二重の読み方ができる文章は読み返すたびに驚かせる。" },
      { fr: "une lecture attentive", ja: "注意深い読解", exampleFr: "Seule une lecture attentive révèle toute l'ironie du passage.", exampleJa: "注意深い読解だけがその一節の皮肉のすべてを明らかにする。" },
      { fr: "un style dépouillé", ja: "簡素な文体", exampleFr: "L'auteur privilégie un style dépouillé, sans fioritures.", exampleJa: "作者は装飾のない簡素な文体を好んでいる。" },
      { fr: "un choix stylistique délibéré", ja: "意図的な文体上の選択", exampleFr: "Ce choix stylistique délibéré renforce l'atmosphère du roman.", exampleJa: "この意図的な文体上の選択は小説の雰囲気を強めている。" },
      { fr: "une portée critique", ja: "批判的な意義", exampleFr: "Sous son ton léger, le texte a une réelle portée critique.", exampleJa: "その軽い口調の下に、この文章は本当の批判的な意義を持つ。" },
      { fr: "un regard rétrospectif", ja: "回顧的な視点", exampleFr: "Ce dernier chapitre offre un regard rétrospectif sur toute l'œuvre.", exampleJa: "この最後の章は作品全体についての回顧的な視点を提供している。" }
    ]
  },
  w28v3: {
    titleFr: "Clôturer le programme", titleJa: "プログラムを締めくくる",
    words: [
      { fr: "un parcours accompli", ja: "成し遂げた道のり", exampleFr: "Elle mesure avec fierté le parcours accompli depuis le début.", exampleJa: "彼女は始まりからの成し遂げた道のりを誇りをもって振り返っている。" },
      { fr: "des progrès notables", ja: "著しい進歩", exampleFr: "Ses progrès notables se voient dans chaque exercice récent.", exampleJa: "彼の著しい進歩は最近の練習問題すべてに見られる。" },
      { fr: "une maîtrise avancée", ja: "高度な習得", exampleFr: "Ce programme vise une maîtrise avancée du français.", exampleJa: "このプログラムはフランス語の高度な習得を目指している。" },
      { fr: "consolider ses acquis", ja: "習得したことを定着させる", exampleFr: "Il est important de consolider ses acquis avant de continuer.", exampleJa: "続ける前に習得したことを定着させることが重要である。" },
      { fr: "poursuivre son apprentissage", ja: "学習を続ける", exampleFr: "Elle compte poursuivre son apprentissage au-delà du programme.", exampleJa: "彼女はプログラムを超えて学習を続けるつもりである。" },
      { fr: "atteindre un niveau avancé", ja: "上級レベルに達する", exampleFr: "Grâce à ce travail régulier, il a atteint un niveau avancé.", exampleJa: "この地道な取り組みのおかげで、彼は上級レベルに達した。" }
    ]
  }
};


// --------------------------------------------------------
// Grammaire — 3 points par semaine + 4 points bonus
// --------------------------------------------------------
const GRAMMAR_POINTS = {
  // ---- Semaine 1 : Le conditionnel présent ----
  w1g1: {
    titleFr: "Le conditionnel présent : formation et politesse", titleJa: "条件法現在:作り方と丁寧表現",
    explanationFr: "Le conditionnel présent se forme avec le radical du futur simple + les terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient). Il sert notamment à formuler une demande ou une suggestion de façon polie, en adoucissant le ton par rapport au présent de l'indicatif.",
    explanationJa: "条件法現在は、単純未来の語幹に半過去の活用語尾(-ais, -ais, -ait, -ions, -iez, -aient)を付けて作ります。直説法現在よりも柔らかい口調で、依頼や提案を丁寧に表現するために使われます。",
    patternFr: "[radical du futur] + -ais / -ais / -ait / -ions / -iez / -aient",
    patternJa: "[未来形の語幹] + -ais / -ais / -ait / -ions / -iez / -aient",
    conjugation: [
      { pronoun: "je", form: "parlerais" },
      { pronoun: "tu", form: "parlerais" },
      { pronoun: "il / elle", form: "parlerait" },
      { pronoun: "nous", form: "parlerions" },
      { pronoun: "vous", form: "parleriez" },
      { pronoun: "ils / elles", form: "parleraient" }
    ],
    examples: [
      { fr: "Pourriez-vous m'aider, s'il vous plaît ?", ja: "手伝っていただけますか?" },
      { fr: "Je voudrais réserver une table pour deux personnes.", ja: "2名分の席を予約したいのですが。" },
      { fr: "Nous aimerions avoir votre avis sur ce projet.", ja: "このプロジェクトについてご意見をいただきたいのですが。" },
      { fr: "Tu devrais te reposer un peu.", ja: "少し休んだほうがいいですよ。" }
    ]
  },
  w1g2: {
    titleFr: "L'hypothèse avec si + imparfait, conditionnel", titleJa: "si + 半過去、条件法(仮定の表現)",
    explanationFr: "Pour exprimer une hypothèse peu probable ou irréelle dans le présent, on utilise « si + imparfait » dans la subordonnée, et le conditionnel présent dans la principale. C'est ce qu'on appelle le « système hypothétique de type 2 ».",
    explanationJa: "現在において実現しにくい、または現実的でない仮定を表現するには、従属節で「si + 半過去」、主節で条件法現在を使います。これは「タイプ2の仮定表現」と呼ばれます。",
    patternFr: "Si + [imparfait], [conditionnel présent]",
    patternJa: "Si + [半過去], [条件法現在]",
    examples: [
      { fr: "Si j'avais plus de temps, je voyagerais davantage.", ja: "もっと時間があれば、もっと旅行するだろう。" },
      { fr: "Si tu me le demandais, je t'aiderais avec plaisir.", ja: "あなたが私に頼めば、喜んで手伝うだろう。" },
      { fr: "Si nous gagnions au loto, nous achèterions une maison.", ja: "もしロトに当たったら、家を買うだろう。" },
      { fr: "Que ferais-tu si tu perdais ton emploi ?", ja: "仕事を失ったら、あなたは何をするだろうか?" }
    ]
  },
  w1g3: {
    titleFr: "Les verbes irréguliers au conditionnel", titleJa: "条件法における不規則動詞",
    explanationFr: "Certains verbes très fréquents ont un radical irrégulier au futur et au conditionnel, qu'il faut mémoriser : être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-, vouloir → voudr-, devoir → devr-, venir → viendr-.",
    explanationJa: "非常に頻出する動詞の中には、未来形・条件法で不規則な語幹を持つものがあり、覚える必要があります:être → ser-、avoir → aur-、aller → ir-、faire → fer-、pouvoir → pourr-、vouloir → voudr-、devoir → devr-、venir → viendr-。",
    patternFr: "[radical irrégulier] + -ais / -ais / -ait / -ions / -iez / -aient",
    patternJa: "[不規則な語幹] + -ais / -ais / -ait / -ions / -iez / -aient",
    items: [
      { label: "être → je serais", noteFr: "「〜であるだろう」", noteJa: "「〜であるだろう」" },
      { label: "avoir → j'aurais", noteFr: "「持っているだろう」", noteJa: "「持っているだろう」" },
      { label: "aller → j'irais", noteFr: "「行くだろう」", noteJa: "「行くだろう」" },
      { label: "faire → je ferais", noteFr: "「するだろう」", noteJa: "「するだろう」" },
      { label: "pouvoir → je pourrais", noteFr: "「〜できるだろう」", noteJa: "「〜できるだろう」" },
      { label: "vouloir → je voudrais", noteFr: "「〜したいのですが」(依頼表現)", noteJa: "「〜したいのですが」(依頼表現)" }
    ],
    examples: [
      { fr: "Je serais ravi de vous rencontrer.", ja: "あなたにお会いできれば嬉しいです。" },
      { fr: "Elle aurait besoin d'un peu plus de temps.", ja: "彼女はもう少し時間が必要だろう。" },
      { fr: "Nous pourrions déjeuner ensemble mardi.", ja: "火曜日に一緒に昼食を取れるかもしれません。" },
      { fr: "Il faudrait revoir ce point avant la réunion.", ja: "会議の前にこの点を見直すべきだろう。" }
    ]
  },

  // ---- Semaine 2 : Le subjonctif présent ----
  w2g1: {
    titleFr: "Le subjonctif présent : formation régulière", titleJa: "接続法現在:規則的な作り方",
    explanationFr: "Le subjonctif présent des verbes réguliers se forme à partir du radical de la 3e personne du pluriel de l'indicatif présent (ils parlent → parl-), auquel on ajoute -e, -es, -e, -ions, -iez, -ent. Il s'emploie après « que », dans des propositions exprimant la volonté, la nécessité, le doute ou l'émotion.",
    explanationJa: "規則動詞の接続法現在は、直説法現在の3人称複数の語幹(ils parlent → parl-)に -e, -es, -e, -ions, -iez, -ent を付けて作ります。意志・必要性・疑い・感情を表す従属節で « que » の後に使われます。",
    patternFr: "que je + [radical] + -e / -es / -e / -ions / -iez / -ent",
    patternJa: "que je + [語幹] + -e / -es / -e / -ions / -iez / -ent",
    conjugation: [
      { pronoun: "que je", form: "parle" },
      { pronoun: "que tu", form: "parles" },
      { pronoun: "qu'il / elle", form: "parle" },
      { pronoun: "que nous", form: "parlions" },
      { pronoun: "que vous", form: "parliez" },
      { pronoun: "qu'ils / elles", form: "parlent" }
    ],
    examples: [
      { fr: "Il faut que tu finisses ce rapport avant demain.", ja: "明日までにこのレポートを終わらせなければならない。" },
      { fr: "Je souhaite qu'elle réussisse son examen.", ja: "彼女が試験に合格することを願っています。" },
      { fr: "Nous voulons que vous participiez à la réunion.", ja: "あなた方に会議に参加してほしいです。" }
    ]
  },
  w2g2: {
    titleFr: "Le subjonctif après les expressions d'opinion", titleJa: "意見表現の後の接続法",
    explanationFr: "Le subjonctif s'emploie après les verbes et expressions exprimant un jugement, un doute, une nécessité ou une émotion : il faut que, il est important que, je doute que, je suis content(e) que... En revanche, après « je pense que » ou « je crois que » (certitude), on utilise l'indicatif.",
    explanationJa: "判断・疑い・必要性・感情を表す動詞や表現(il faut que、il est important que、je doute que、je suis content(e) que など)の後には接続法を使います。一方、« je pense que »や « je crois que »(確信)の後には直説法を使います。",
    patternFr: "[expression d'opinion/nécessité] + que + [subjonctif]   VS   je pense/crois que + [indicatif]",
    patternJa: "[意見・必要性の表現] + que + [接続法]  対  je pense/crois que + [直説法]",
    items: [
      { label: "il est important que + subjonctif", noteFr: "「〜することが重要である」", noteJa: "「〜することが重要である」" },
      { label: "je doute que + subjonctif", noteFr: "「〜だとは思えない」", noteJa: "「〜だとは思えない」" },
      { label: "je pense que + indicatif", noteFr: "「〜だと思う」(確信、直説法)", noteJa: "「〜だと思う」(確信、直説法)" }
    ],
    examples: [
      { fr: "Il est important que nous soyons tous d'accord.", ja: "私たち全員が同意することが重要です。" },
      { fr: "Je doute qu'il vienne à la réunion.", ja: "彼が会議に来るとは思えません。" },
      { fr: "Je pense qu'il a raison sur ce point.", ja: "この点については彼が正しいと思います。(直説法)" },
      { fr: "Elle est déçue que le projet soit annulé.", ja: "彼女はそのプロジェクトが中止になって残念に思っています。" }
    ]
  },
  w2g3: {
    titleFr: "Subjonctif irrégulier : être, avoir, faire, aller, pouvoir, vouloir", titleJa: "接続法の不規則動詞:être, avoir, faire, aller, pouvoir, vouloir",
    explanationFr: "Quelques verbes très courants ont un subjonctif totalement irrégulier, à mémoriser par cœur : être → que je sois, avoir → que j'aie, faire → que je fasse, aller → que j'aille, pouvoir → que je puisse, vouloir → que je veuille, savoir → que je sache.",
    explanationJa: "非常によく使う動詞の中には完全に不規則な接続法を持つものがあり、暗記が必要です:être → que je sois、avoir → que j'aie、faire → que je fasse、aller → que j'aille、pouvoir → que je puisse、vouloir → que je veuille、savoir → que je sache。",
    patternFr: "que + [sujet] + [forme irrégulière mémorisée]",
    patternJa: "que + [主語] + [暗記した不規則形]",
    items: [
      { label: "être → que je sois", noteFr: "「〜であるように」", noteJa: "「〜であるように」" },
      { label: "avoir → que j'aie", noteFr: "「持つように」", noteJa: "「持つように」" },
      { label: "faire → que je fasse", noteFr: "「するように」", noteJa: "「するように」" },
      { label: "aller → que j'aille", noteFr: "「行くように」", noteJa: "「行くように」" },
      { label: "pouvoir → que je puisse", noteFr: "「できるように」", noteJa: "「できるように」" },
      { label: "vouloir → que je veuille", noteFr: "「望むように」", noteJa: "「望むように」" }
    ],
    examples: [
      { fr: "Je veux que tu sois à l'heure demain.", ja: "明日は時間通りに来てほしいです。" },
      { fr: "Il faut que nous ayons tous les documents avant vendredi.", ja: "金曜日までにすべての書類が必要です。" },
      { fr: "Elle souhaite que ses enfants aillent à l'université.", ja: "彼女は子供たちが大学に行くことを望んでいます。" },
      { fr: "Je ne pense pas qu'il puisse venir ce soir.", ja: "彼が今夜来られるとは思いません。" }
    ]
  },

  // ---- Semaine 3 : Plus-que-parfait et passé simple ----
  w3g1: {
    titleFr: "Le plus-que-parfait : formation et usage", titleJa: "大過去:作り方と用法",
    explanationFr: "Le plus-que-parfait se forme avec l'auxiliaire (avoir ou être) à l'imparfait + le participe passé. Il exprime une action antérieure à une autre action passée : « quand je suis arrivé, il était déjà parti » (il était parti = plus-que-parfait, antérieur à « je suis arrivé »).",
    explanationJa: "大過去は、助動詞(avoir または être)の半過去形+過去分詞で作ります。過去の別の出来事よりもさらに前に起こった行為を表します:「私が着いたとき、彼はすでに出発していた」(il était parti = 大過去、je suis arrivéより前)。",
    patternFr: "[avoir/être à l'imparfait] + [participe passé]",
    patternJa: "[avoir/être の半過去] + [過去分詞]",
    conjugation: [
      { pronoun: "j'avais", form: "parlé" },
      { pronoun: "tu avais", form: "parlé" },
      { pronoun: "il/elle avait", form: "parlé" },
      { pronoun: "j'étais", form: "parti(e)" },
      { pronoun: "nous étions", form: "partis(es)" }
    ],
    examples: [
      { fr: "Quand je suis arrivé à la gare, le train était déjà parti.", ja: "駅に着いたとき、電車はすでに出発していた。" },
      { fr: "Elle m'a dit qu'elle avait déjà visité ce musée.", ja: "彼女はすでにこの美術館を訪れたことがあると言った。" },
      { fr: "Nous avions fini de dîner quand il a téléphoné.", ja: "彼が電話をかけてきたとき、私たちは夕食を終えていた。" },
      { fr: "Il n'avait jamais vu la mer avant ce voyage.", ja: "この旅行の前、彼は海を見たことがなかった。" }
    ]
  },
  w3g2: {
    titleFr: "Reconnaître le passé simple", titleJa: "単純過去を読み取る",
    explanationFr: "Le passé simple est un temps littéraire, utilisé uniquement à l'écrit (romans, contes, articles historiques), jamais à l'oral. Il faut savoir le reconnaître en lecture, même sans l'utiliser activement. Formes fréquentes : il fut (être), il eut (avoir), il fit (faire), il alla (aller), il dit (dire), il vint (venir).",
    explanationJa: "単純過去は文学的な時制で、書き言葉(小説、物語、歴史的記事)でのみ使われ、口語では使われません。実際に使う必要はありませんが、読解の中で認識できるようにしましょう。頻出形:il fut(être)、il eut(avoir)、il fit(faire)、il alla(aller)、il dit(dire)、il vint(venir)。",
    patternFr: "il/elle : -a / -it / -ut (selon le groupe du verbe) — ils/elles : -èrent / -irent / -urent",
    patternJa: "il/elle: -a / -it / -ut(動詞のグループにより異なる) — ils/elles: -èrent / -irent / -urent",
    items: [
      { label: "il fut (être)", noteFr: "「彼はであった」", noteJa: "「彼はであった」" },
      { label: "il eut (avoir)", noteFr: "「彼は持った」", noteJa: "「彼は持った」" },
      { label: "il fit (faire)", noteFr: "「彼はした」", noteJa: "「彼はした」" },
      { label: "il alla (aller)", noteFr: "「彼は行った」", noteJa: "「彼は行った」" },
      { label: "il dit (dire)", noteFr: "「彼は言った」(直説法現在と同形)", noteJa: "「彼は言った」(直説法現在と同じ形)" },
      { label: "il vint (venir)", noteFr: "「彼は来た」", noteJa: "「彼は来た」" }
    ],
    examples: [
      { fr: "Il naquit à Paris en 1802 et mourut en 1885.", ja: "彼は1802年にパリで生まれ、1885年に亡くなった。(ヴィクトル・ユゴーの例)" },
      { fr: "Elle ouvrit la porte et vit un jardin magnifique.", ja: "彼女はドアを開け、美しい庭を見た。" },
      { fr: "Ils partirent au lever du soleil.", ja: "彼らは日の出とともに出発した。" },
      { fr: "Le roi fut couronné dans la grande cathédrale.", ja: "王は大聖堂で戴冠した。" }
    ]
  },
  w3g3: {
    titleFr: "Combiner les temps du passé dans un récit", titleJa: "物語における過去時制の組み合わせ",
    explanationFr: "Dans un récit, l'imparfait décrit le décor et les habitudes (toile de fond), le passé composé raconte les événements ponctuels (l'action principale), et le plus-que-parfait exprime ce qui s'était passé avant le début du récit (l'arrière-plan antérieur).",
    explanationJa: "物語の中では、半過去は背景や習慣(舞台設定)を描写し、複合過去は個々の出来事(主な行動)を語り、大過去は物語が始まる前に起きたこと(さらに前の背景)を表します。",
    patternFr: "imparfait (décor/habitude) + passé composé (événement) + plus-que-parfait (avant le récit)",
    patternJa: "半過去(背景・習慣) + 複合過去(出来事) + 大過去(物語より前のこと)",
    examples: [
      { fr: "Il pleuvait (imparfait) quand je suis sorti (passé composé) ; j'avais oublié (plus-que-parfait) mon parapluie.", ja: "私が出かけたとき雨が降っていた。傘を忘れていた。" },
      { fr: "Nous étions fatigués (imparfait) car nous avions marché (plus-que-parfait) toute la journée.", ja: "私たちは一日中歩いていたので、疲れていた。" },
      { fr: "Elle souriait (imparfait) en racontant ce qui s'était passé (plus-que-parfait) pendant son voyage.", ja: "彼女は旅行中に起きたことを話しながら微笑んでいた。" }
    ]
  },

  // ---- Semaine 4 : La voix passive ----
  w4g1: {
    titleFr: "La voix passive : formation", titleJa: "受動態:作り方",
    explanationFr: "La voix passive se forme avec l'auxiliaire « être » (conjugué au temps voulu) + le participe passé du verbe, qui s'accorde avec le sujet. Le complément d'objet direct de la phrase active devient le sujet de la phrase passive.",
    explanationJa: "受動態は助動詞« être »(必要な時制に活用)+動詞の過去分詞(主語に一致させる)で作ります。能動文の直接目的語が受動文の主語になります。",
    patternFr: "[sujet] + être (au temps voulu) + [participe passé] + (par + agent)",
    patternJa: "[主語] + être(必要な時制) + [過去分詞] + (par + 動作主)",
    examples: [
      { fr: "Le rapport a été rédigé par l'équipe marketing.", ja: "その報告書はマーケティングチームによって作成された。" },
      { fr: "Cette loi sera votée le mois prochain.", ja: "この法律は来月採決されるだろう。" },
      { fr: "Les décisions sont prises collectivement.", ja: "決定は集団的に下される。" },
      { fr: "La maison avait été construite en 1920.", ja: "その家は1920年に建てられていた。" }
    ]
  },
  w4g2: {
    titleFr: "La voix passive avec ou sans agent", titleJa: "動作主の有無による受動態",
    explanationFr: "On utilise « par + agent » quand on veut préciser qui fait l'action. Quand l'agent n'est pas important ou est inconnu, on l'omet simplement. Certains verbes de sentiment ou d'état utilisent « de » plutôt que « par » (ex : être aimé de, être suivi de).",
    explanationJa: "誰が行為をしたかを明示したいときは « par + 動作主 » を使います。動作主が重要でない、または不明な場合は単に省略します。感情や状態を表す一部の動詞は « par » ではなく « de » を使います(例:être aimé de、être suivi de)。",
    patternFr: "avec agent : [sujet] + être + [participe passé] + par + [agent]   /   sans agent : [sujet] + être + [participe passé]",
    patternJa: "動作主あり: [主語] + être + [過去分詞] + par + [動作主]  /  動作主なし: [主語] + être + [過去分詞]",
    examples: [
      { fr: "Le voleur a été arrêté par la police.", ja: "泥棒は警察によって逮捕された。(動作主あり)" },
      { fr: "Le pont a été fermé hier soir.", ja: "その橋は昨晩閉鎖された。(動作主なし)" },
      { fr: "Elle est respectée de tous ses collègues.", ja: "彼女はすべての同僚から尊重されている。(deを使う例)" },
      { fr: "Ce quartier a été entièrement rénové.", ja: "この地区は完全に改修された。" }
    ]
  },
  w4g3: {
    titleFr: "Transformer une phrase active en phrase passive", titleJa: "能動文を受動文に変換する",
    explanationFr: "Pour transformer une phrase active en phrase passive : 1) le COD devient sujet, 2) le verbe devient « être » + participe passé au même temps, 3) le sujet actif devient l'agent introduit par « par » (ou disparaît).",
    explanationJa: "能動文を受動文に変換するには:1) 直接目的語が主語になる、2) 動詞は同じ時制の« être »+過去分詞になる、3) 能動文の主語は « par » で導かれる動作主になる(または省略される)。",
    patternFr: "Actif : [Sujet] + [verbe] + [COD]  →  Passif : [COD] + être + [participe passé] + par [Sujet]",
    patternJa: "能動: [主語] + [動詞] + [直接目的語]  →  受動: [直接目的語] + être + [過去分詞] + par [主語]",
    examples: [
      { fr: "Actif : Le chef prépare le repas. → Passif : Le repas est préparé par le chef.", ja: "能動:シェフが料理を準備する → 受動:料理はシェフによって準備される。" },
      { fr: "Actif : Les enfants ont cassé la fenêtre. → Passif : La fenêtre a été cassée par les enfants.", ja: "能動:子供たちが窓を壊した → 受動:窓は子供たちによって壊された。" },
      { fr: "Actif : On annoncera les résultats vendredi. → Passif : Les résultats seront annoncés vendredi.", ja: "能動:金曜日に結果を発表する → 受動:結果は金曜日に発表される。" }
    ]
  },

  // ---- Semaine 5 : Pronoms relatifs composés ----
  w5g1: {
    titleFr: "Ce qui, ce que, ce dont", titleJa: "ce qui, ce que, ce dont",
    explanationFr: "« Ce qui », « ce que » et « ce dont » servent à reprendre une idée générale (sans antécédent précis). « Ce qui » remplace un sujet, « ce que » remplace un COD, « ce dont » remplace un complément introduit par « de ».",
    explanationJa: "« ce qui »、« ce que »、« ce dont » は、明確な先行詞のない一般的な内容を受けるために使われます。« ce qui »は主語、« ce que »は直接目的語、« ce dont »は « de »で導かれる補語の代わりをします。",
    patternFr: "ce qui (sujet) / ce que (COD) / ce dont (complément de « de »)",
    patternJa: "ce qui(主語)/ ce que(直接目的語)/ ce dont(« de »の補語)",
    examples: [
      { fr: "Ce qui m'intéresse, c'est l'intelligence artificielle.", ja: "私が興味を持っているのは人工知能です。" },
      { fr: "Je ne comprends pas ce qu'il veut dire.", ja: "彼が言いたいことが理解できません。" },
      { fr: "C'est exactement ce dont j'avais besoin.", ja: "それはまさに私が必要としていたものです。" },
      { fr: "Dis-moi ce que tu penses de cette application.", ja: "このアプリについてどう思うか教えてください。" }
    ]
  },
  w5g2: {
    titleFr: "Lequel, auquel, duquel", titleJa: "lequel, auquel, duquel",
    explanationFr: "Après une préposition (autre que « de » seul), on utilise « lequel / laquelle / lesquels / lesquelles » pour reprendre une chose. Avec « à », on contracte en « auquel / à laquelle / auxquels / auxquelles ». Avec « de », on contracte en « duquel / de laquelle / desquels / desquelles ».",
    explanationJa: "前置詞(« de »単独以外)の後で、ものを受けるときは « lequel / laquelle / lesquels / lesquelles » を使います。« à »と組み合わせると « auquel / à laquelle / auxquels / auxquelles »に、« de »と組み合わせると « duquel / de laquelle / desquels / desquelles »になります。",
    patternFr: "[préposition] + lequel / laquelle / lesquels / lesquelles",
    patternJa: "[前置詞] + lequel / laquelle / lesquels / lesquelles",
    items: [
      { label: "à + lequel → auquel", noteFr: "「それに対して」", noteJa: "「それに対して」" },
      { label: "de + lequel → duquel", noteFr: "「そのことについて」", noteJa: "「そのことについて」" },
      { label: "avec + lequel → avec lequel", noteFr: "「それと一緒に」(縮約なし)", noteJa: "「それと一緒に」(縮約なし)" }
    ],
    examples: [
      { fr: "Le projet auquel je pense demande beaucoup de ressources.", ja: "私が考えているそのプロジェクトは多くの資源を必要とする。" },
      { fr: "C'est un sujet duquel on parle beaucoup en ce moment.", ja: "それは今よく話題になっているテーマです。" },
      { fr: "L'outil avec lequel il travaille est très performant.", ja: "彼が使っている道具は非常に高性能です。" },
      { fr: "Les questions auxquelles nous devons répondre sont complexes.", ja: "私たちが答えなければならない質問は複雑です。" }
    ]
  },
  w5g3: {
    titleFr: "Récapitulatif des pronoms relatifs", titleJa: "関係代名詞の総まとめ",
    explanationFr: "Rappel des pronoms relatifs simples (qui, que, dont, où) et composés (ce qui, ce que, ce dont, lequel...). Le choix dépend de la fonction grammaticale du mot repris : sujet → qui/ce qui ; COD → que/ce que ; complément de « de » → dont/ce dont ; lieu/temps → où.",
    explanationJa: "単純関係代名詞(qui, que, dont, où)と複合関係代名詞(ce qui, ce que, ce dont, lequelなど)のまとめ。選択は受ける語の文法的機能によります:主語→qui/ce qui、直接目的語→que/ce que、« de »の補語→dont/ce dont、場所・時→où。",
    patternFr: "qui (sujet) · que (COD) · dont (de + nom) · où (lieu/temps) · ce qui/ce que/ce dont (sans antécédent précis)",
    patternJa: "qui(主語)・que(直接目的語)・dont(de+名詞)・où(場所・時)・ce qui/ce que/ce dont(先行詞なし)",
    examples: [
      { fr: "La personne qui m'a répondu était très aimable.", ja: "私に答えてくれた人はとても親切だった。" },
      { fr: "Le livre que je lis est passionnant.", ja: "私が読んでいる本はとても面白い。" },
      { fr: "La ville où j'ai grandi a beaucoup changé.", ja: "私が育った町は大きく変わった。" },
      { fr: "Voici le sujet dont nous devons discuter.", ja: "これが私たちが議論すべきテーマです。" }
    ]
  },

  // ---- Semaine 6 : Le discours indirect ----
  w6g1: {
    titleFr: "Le discours indirect au présent", titleJa: "現在における間接話法",
    explanationFr: "Pour rapporter des paroles sans changer de temps de référence, on introduit la phrase avec un verbe comme « dire que », « demander si », « expliquer que », suivi d'une subordonnée. Les pronoms et adjectifs possessifs s'adaptent au nouveau locuteur.",
    explanationJa: "時間的な基準を変えずに発言を伝える場合、« dire que »、« demander si »、« expliquer que »などの動詞に従属節を続けます。代名詞や所有形容詞は新しい話者に合わせて変化します。",
    patternFr: "il/elle dit que + [indicatif]  ·  il/elle demande si + [indicatif]  ·  il/elle demande de + [infinitif] (pour un ordre)",
    patternJa: "il/elle dit que + [直説法]・il/elle demande si + [直説法]・il/elle demande de + [不定詞](命令の場合)",
    examples: [
      { fr: "Direct : « Je suis fatigué. » → Indirect : Il dit qu'il est fatigué.", ja: "直接:「疲れた」→間接:彼は疲れていると言う。" },
      { fr: "Direct : « Viens-tu ce soir ? » → Indirect : Elle me demande si je viens ce soir.", ja: "直接:「今晩来る?」→間接:彼女は今晩来るか私に聞く。" },
      { fr: "Direct : « Ferme la porte. » → Indirect : Il me demande de fermer la porte.", ja: "直接:「ドアを閉めて」→間接:彼はドアを閉めるように私に頼む。" }
    ]
  },
  w6g2: {
    titleFr: "La concordance des temps au discours indirect passé", titleJa: "過去の間接話法における時制の一致",
    explanationFr: "Quand le verbe introducteur est au passé, les temps de la subordonnée reculent : présent → imparfait, passé composé → plus-que-parfait, futur simple → conditionnel présent. C'est la « concordance des temps ».",
    explanationJa: "導入する動詞が過去のとき、従属節の時制は一段階過去に移動します:現在→半過去、複合過去→大過去、単純未来→条件法現在。これを「時制の一致」と呼びます。",
    patternFr: "présent → imparfait · passé composé → plus-que-parfait · futur → conditionnel présent",
    patternJa: "現在→半過去・複合過去→大過去・未来→条件法現在",
    items: [
      { label: "présent → imparfait", noteFr: "« je suis » → « il a dit qu'il était »", noteJa: "「私は〜だ」→「彼は〜だったと言った」" },
      { label: "passé composé → plus-que-parfait", noteFr: "« j'ai fini » → « il a dit qu'il avait fini »", noteJa: "「私は終えた」→「彼は終えたと言った」" },
      { label: "futur simple → conditionnel présent", noteFr: "« je viendrai » → « il a dit qu'il viendrait »", noteJa: "「私は来るだろう」→「彼は来ると言った」" }
    ],
    examples: [
      { fr: "Direct : « J'ai mal à la tête. » → Il a dit qu'il avait mal à la tête.", ja: "直接:「頭が痛い」→彼は頭が痛かったと言った。" },
      { fr: "Direct : « Je viendrai demain. » → Elle a expliqué qu'elle viendrait le lendemain.", ja: "直接:「明日来ます」→彼女は翌日来ると説明した。" },
      { fr: "Direct : « J'étais malade. » → Il m'a dit qu'il avait été malade.", ja: "直接:「病気だった」→彼は病気だったと私に言った。" }
    ]
  },
  w6g3: {
    titleFr: "Les verbes introducteurs et les changements d'expressions de temps", titleJa: "導入動詞と時間表現の変化",
    explanationFr: "Au discours indirect passé, certaines expressions de temps changent : aujourd'hui → ce jour-là, demain → le lendemain, hier → la veille, maintenant → à ce moment-là. Le choix du verbe introducteur (dire, expliquer, annoncer, répondre, demander) nuance la nature de la parole rapportée.",
    explanationJa: "過去の間接話法では、一部の時間表現が変化します:aujourd'hui→ce jour-là、demain→le lendemain、hier→la veille、maintenant→à ce moment-là。導入動詞(dire、expliquer、annoncer、répondre、demander)の選択は伝える発言の性質にニュアンスを与えます。",
    patternFr: "aujourd'hui→ce jour-là · demain→le lendemain · hier→la veille · maintenant→à ce moment-là",
    patternJa: "aujourd'hui→ce jour-là・demain→le lendemain・hier→la veille・maintenant→à ce moment-là",
    examples: [
      { fr: "Direct : « Je pars demain. » → Il a annoncé qu'il partait le lendemain.", ja: "直接:「明日出発する」→彼は翌日出発すると発表した。" },
      { fr: "Direct : « J'étais là hier. » → Elle a répondu qu'elle était là la veille.", ja: "直接:「昨日はいた」→彼女は前日そこにいたと答えた。" },
      { fr: "Direct : « Je suis occupé maintenant. » → Il a expliqué qu'il était occupé à ce moment-là.", ja: "直接:「今忙しい」→彼はその時忙しかったと説明した。" }
    ]
  },

  // ---- Semaine 7 : Gérondif et participe présent ----
  w7g1: {
    titleFr: "Le gérondif : formation et usage", titleJa: "ジェロンディフ:作り方と用法",
    explanationFr: "Le gérondif se forme avec « en » + le participe présent (radical de « nous » à l'indicatif présent + -ant). Il exprime la simultanéité (« pendant que ») ou la manière (« en faisant comment »). Le sujet du gérondif est toujours le même que celui du verbe principal.",
    explanationJa: "ジェロンディフは « en » + 現在分詞(直説法現在の« nous »の語幹+-ant)で作ります。同時性(「〜している間に」)や方法(「どのようにして」)を表します。ジェロンディフの主語は常に主動詞の主語と同じです。",
    patternFr: "en + [radical de « nous »] + -ant",
    patternJa: "en + [«nous»の語幹] + -ant",
    examples: [
      { fr: "Elle écoute de la musique en travaillant.", ja: "彼女は仕事をしながら音楽を聴く。(同時性)" },
      { fr: "Il a appris le français en regardant des films.", ja: "彼は映画を見ることでフランス語を学んだ。(方法)" },
      { fr: "En sortant, n'oublie pas d'éteindre la lumière.", ja: "出るときに、電気を消し忘れないで。" },
      { fr: "C'est en pratiquant régulièrement qu'on progresse.", ja: "定期的に練習することで人は進歩する。" }
    ]
  },
  w7g2: {
    titleFr: "Le participe présent comme adjectif", titleJa: "形容詞的用法の現在分詞",
    explanationFr: "Le participe présent (sans « en ») peut fonctionner comme un adjectif ou remplacer une proposition relative avec « qui ». Contrairement au gérondif, il s'accorde parfois comme un adjectif et n'exprime pas la simultanéité avec le sujet du verbe principal.",
    explanationJa: "現在分詞(« en »なし)は形容詞として機能したり、« qui »を使った関係節の代わりになることができます。ジェロンディフとは異なり、形容詞のように性数一致することがあり、主動詞の主語との同時性を表しません。",
    patternFr: "[nom] + [participe présent] (= qui + [verbe])",
    patternJa: "[名詞] + [現在分詞] (= qui + [動詞])",
    examples: [
      { fr: "Les personnes intéressées peuvent s'inscrire ici. (= qui sont intéressées)", ja: "興味のある方はここで登録できます。" },
      { fr: "C'est une histoire touchante. (adjectif)", ja: "それは感動的な話です。(形容詞)" },
      { fr: "Les élèves ayant terminé peuvent sortir. (= qui ont terminé)", ja: "終わった生徒は退出できます。" }
    ]
  },
  w7g3: {
    titleFr: "Gérondif vs participe présent : nuances", titleJa: "ジェロンディフと現在分詞のニュアンスの違い",
    explanationFr: "Le gérondif (avec « en ») décrit une action simultanée faite par le même sujet que le verbe principal. Le participe présent (sans « en ») décrit ou qualifie un nom, sans lien de simultanéité obligatoire avec le sujet principal. Comparer : « Il travaille en chantant » (il fait les deux) vs « les enfants chantant dans la cour » (qui chantent).",
    explanationJa: "ジェロンディフ(« en »付き)は主動詞と同じ主語による同時の行為を表します。現在分詞(« en »なし)は名詞を説明・修飾し、主動詞の主語との同時性を必ずしも表しません。比較:「Il travaille en chantant」(彼は両方をする)対「les enfants chantant dans la cour」(歌っている子供たち)。",
    patternFr: "en + participe présent = simultanéité/manière (même sujet) · participe présent seul = qualification (comme un adjectif)",
    patternJa: "en + 現在分詞 = 同時性・方法(同じ主語)・現在分詞のみ = 修飾(形容詞のような働き)",
    examples: [
      { fr: "Il conduit en téléphonant, ce qui est dangereux.", ja: "彼は電話しながら運転していて、それは危険だ。(ジェロンディフ)" },
      { fr: "Les touristes visitant la ville s'arrêtent souvent ici.", ja: "この町を訪れる観光客はよくここで立ち止まる。(現在分詞・修飾)" },
      { fr: "En économisant chaque mois, elle a pu acheter un appartement.", ja: "毎月お金を節約することで、彼女はマンションを買うことができた。" }
    ]
  },

  // ---- Semaine 8 : Futur antérieur et subjonctif passé ----
  w8g1: {
    titleFr: "Le futur antérieur : formation et usage", titleJa: "前未来:作り方と用法",
    explanationFr: "Le futur antérieur se forme avec l'auxiliaire (avoir/être) au futur simple + le participe passé. Il exprime une action qui sera terminée avant un autre moment ou une autre action dans le futur, souvent avec « quand » ou « dès que ».",
    explanationJa: "前未来は助動詞(avoir/être)の単純未来形+過去分詞で作ります。未来のある時点や別の行為より前に完了する行為を表し、よく « quand »や « dès que »と共に使われます。",
    patternFr: "[avoir/être au futur simple] + [participe passé]",
    patternJa: "[avoir/êtreの単純未来] + [過去分詞]",
    conjugation: [
      { pronoun: "j'aurai", form: "fini" },
      { pronoun: "tu auras", form: "fini" },
      { pronoun: "il/elle aura", form: "fini" },
      { pronoun: "nous serons", form: "arrivés" },
      { pronoun: "vous serez", form: "arrivés" }
    ],
    examples: [
      { fr: "Quand tu auras fini tes devoirs, tu pourras sortir.", ja: "宿題を終えたら、外出できます。" },
      { fr: "Dès qu'elle sera arrivée, nous commencerons la réunion.", ja: "彼女が到着したら、すぐに会議を始めます。" },
      { fr: "Il aura terminé le projet avant la fin du mois.", ja: "彼は月末までにプロジェクトを終えているだろう。" }
    ]
  },
  w8g2: {
    titleFr: "Le subjonctif passé", titleJa: "接続法過去",
    explanationFr: "Le subjonctif passé se forme avec l'auxiliaire (avoir/être) au subjonctif présent + le participe passé. Il exprime une action antérieure, dans un contexte qui demande le subjonctif (doute, émotion, nécessité).",
    explanationJa: "接続法過去は助動詞(avoir/être)の接続法現在形+過去分詞で作ります。接続法を要する文脈(疑い、感情、必要性)において、それ以前に完了した行為を表します。",
    patternFr: "que + [sujet] + [avoir/être au subjonctif présent] + [participe passé]",
    patternJa: "que + [主語] + [avoir/êtreの接続法現在] + [過去分詞]",
    conjugation: [
      { pronoun: "que j'aie", form: "fini" },
      { pronoun: "que tu aies", form: "fini" },
      { pronoun: "qu'il/elle ait", form: "fini" },
      { pronoun: "que je sois", form: "parti(e)" }
    ],
    examples: [
      { fr: "Je suis content que tu aies réussi ton examen.", ja: "あなたが試験に合格して嬉しいです。" },
      { fr: "Il est possible qu'elle soit déjà partie.", ja: "彼女はすでに出発している可能性がある。" },
      { fr: "Je regrette que vous n'ayez pas pu venir hier.", ja: "昨日あなたが来られなかったことを残念に思います。" }
    ]
  },
  w8g3: {
    titleFr: "Récapitulatif général des temps et modes", titleJa: "時制と法の総まとめ",
    explanationFr: "Bilan du programme : indicatif (présent, passé composé, imparfait, plus-que-parfait, futur simple, futur antérieur), conditionnel (présent), subjonctif (présent, passé), et les formes non conjuguées (gérondif, participe présent). Le choix dépend du sens et du contexte de la phrase.",
    explanationJa: "プログラムの総まとめ:直説法(現在、複合過去、半過去、大過去、単純未来、前未来)、条件法(現在)、接続法(現在、過去)、そして非活用形(ジェロンディフ、現在分詞)。選択は文の意味と文脈によります。",
    patternFr: "indicatif (fait réel) · conditionnel (hypothèse/politesse) · subjonctif (doute/nécessité/émotion) · gérondif/participe (simultanéité/qualification)",
    patternJa: "直説法(事実)・条件法(仮定・丁寧表現)・接続法(疑い・必要性・感情)・ジェロンディフ/分詞(同時性・修飾)",
    examples: [
      { fr: "Si j'avais su, je serais venu plus tôt. (conditionnel passé, hors programme mais reconnu en lecture)", ja: "知っていたら、もっと早く来ただろう。(条件法過去、プログラム外だが読解で認識)" },
      { fr: "Je suis heureux que nous ayons terminé ce programme ensemble.", ja: "このプログラムを一緒に終えられて嬉しいです。(接続法過去)" },
      { fr: "Dès que vous aurez révisé, vous serez prêts pour la suite.", ja: "復習が終わったら、次に進む準備ができるでしょう。(前未来)" }
    ]
  },

  // ---- Grammaire bonus (exploration libre uniquement) ----
  bg1: {
    titleFr: "La nominalisation", titleJa: "名詞化",
    explanationFr: "La nominalisation consiste à transformer un verbe (ou un adjectif) en nom, très fréquent dans le style journalistique et administratif : décider → la décision, augmenter → l'augmentation, construire → la construction. Elle permet des phrases plus condensées et formelles.",
    explanationJa: "名詞化とは動詞(または形容詞)を名詞に変えることで、ジャーナリズムや行政の文体で非常によく使われます:décider→la décision、augmenter→l'augmentation、construire→la construction。より簡潔でフォーマルな文を作ることができます。",
    patternFr: "verbe → nom (ex : -tion, -ment, -age, -ure)",
    patternJa: "動詞 → 名詞(例:-tion, -ment, -age, -ure)",
    examples: [
      { fr: "Verbe : Le gouvernement a décidé d'augmenter les impôts. → Nom : la décision d'augmenter les impôts", ja: "動詞:政府は税金を上げることを決定した→名詞:税金を上げるという決定" },
      { fr: "L'annonce de sa démission a surpris tout le monde.", ja: "彼の辞任の発表は皆を驚かせた。" },
      { fr: "La construction du pont a duré trois ans.", ja: "橋の建設は3年かかった。" }
    ]
  },
  bg2: {
    titleFr: "Les tournures emphatiques", titleJa: "強調構文",
    explanationFr: "Pour mettre en valeur un élément de la phrase, on utilise « c'est... qui » (pour le sujet) ou « c'est... que » (pour les autres fonctions). Ces tournures sont très fréquentes à l'oral comme à l'écrit pour insister sur une information.",
    explanationJa: "文中の要素を強調するには、« c'est... qui »(主語の場合)または « c'est... que »(その他の場合)を使います。これらの構文は情報を強調するために口語・書き言葉ともに非常によく使われます。",
    patternFr: "c'est + [élément mis en valeur] + qui/que + [reste de la phrase]",
    patternJa: "c'est + [強調する要素] + qui/que + [文の残り]",
    examples: [
      { fr: "C'est Marie qui a organisé cet événement.", ja: "この行事を企画したのはマリーです。" },
      { fr: "C'est ce livre que je te recommande.", ja: "私があなたに勧めるのはこの本です。" },
      { fr: "C'est demain que la décision sera annoncée.", ja: "決定が発表されるのは明日です。" }
    ]
  },
  bg3: {
    titleFr: "Les prépositions de cause et de concession", titleJa: "原因・譲歩を表す前置詞",
    explanationFr: "Plusieurs prépositions expriment une nuance de cause ou de concession : « grâce à » (cause positive), « à cause de » (cause négative), « faute de » (par manque de), « malgré » et « en dépit de » (concession, malgré un obstacle).",
    explanationJa: "いくつかの前置詞は原因や譲歩のニュアンスを表します:« grâce à »(良い原因)、« à cause de »(悪い原因)、« faute de »(〜が欠けているため)、« malgré »と « en dépit de »(譲歩、障害にもかかわらず)。",
    patternFr: "grâce à / à cause de / faute de / malgré / en dépit de + [nom]",
    patternJa: "grâce à / à cause de / faute de / malgré / en dépit de + [名詞]",
    examples: [
      { fr: "Grâce à ton aide, j'ai terminé à temps.", ja: "あなたの助けのおかげで、時間内に終わりました。" },
      { fr: "Le vol a été annulé à cause de la tempête.", ja: "嵐のせいでフライトは中止された。" },
      { fr: "Faute de temps, nous n'avons pas pu tout voir.", ja: "時間がなかったため、全部見ることができなかった。" },
      { fr: "Malgré la pluie, ils sont sortis se promener.", ja: "雨にもかかわらず、彼らは散歩に出かけた。" }
    ]
  },
  bg4: {
    titleFr: "L'inversion sujet-verbe à l'écrit soutenu", titleJa: "格式のある文体における主語と動詞の倒置",
    explanationFr: "Dans un style écrit soutenu, quand la phrase commence par « peut-être », « sans doute », « aussi » (= c'est pourquoi) ou « à peine », on inverse souvent le sujet et le verbe : « Peut-être viendra-t-il demain. »",
    explanationJa: "格式のある書き言葉では、« peut-être »、« sans doute »、« aussi »(=だから)、« à peine »で文が始まるとき、主語と動詞をよく倒置します:「Peut-être viendra-t-il demain.(たぶん彼は明日来るだろう)」",
    patternFr: "peut-être / sans doute / aussi / à peine + [verbe]-[sujet]",
    patternJa: "peut-être / sans doute / aussi / à peine + [動詞]-[主語]",
    examples: [
      { fr: "Peut-être aura-t-elle le temps de venir.", ja: "たぶん彼女は来る時間があるだろう。" },
      { fr: "Sans doute est-ce la meilleure solution.", ja: "おそらくそれが最良の解決策だ。" },
      { fr: "Aussi a-t-il décidé de changer de stratégie.", ja: "だから彼は戦略を変えることを決めた。" }
    ]
  },

  // ---- Semaine 9 : La nominalisation dans les titres de presse ----
  w9g1: {
    titleFr: "La nominalisation dans les titres", titleJa: "見出しにおける名詞化",
    explanationFr: "Les titres de presse condensent une phrase verbale complète en un groupe nominal, souvent sans verbe conjugué. Cela permet d'aller droit à l'essentiel : « Le gouvernement annonce une réforme » devient « Annonce d'une réforme gouvernementale ».",
    explanationJa: "報道の見出しは、完全な動詞文を、活用された動詞を使わずに名詞句に凝縮することが多いです。これにより要点に直接迫ることができます:「Le gouvernement annonce une réforme」は「Annonce d'une réforme gouvernementale」になります。",
    patternFr: "[verbe] + [complément] → [nom dérivé] + de + [complément]",
    patternJa: "[動詞] + [補語] → [派生名詞] + de + [補語]",
    examples: [
      { fr: "Le prix du pétrole augmente → Hausse du prix du pétrole", ja: "石油価格が上昇する → 石油価格の上昇" },
      { fr: "La ville va construire un pont → Construction d'un pont par la ville", ja: "市が橋を建設する → 市による橋の建設" },
      { fr: "Le président a démissionné → Démission du président", ja: "大統領が辞任した → 大統領の辞任" }
    ]
  },
  w9g2: {
    titleFr: "Le style journalistique condensé", titleJa: "凝縮された報道の文体",
    explanationFr: "Le style journalistique évite les répétitions et privilégie des phrases courtes et informatives. Les articles utilisent souvent des groupes nominaux en apposition plutôt que des relatives complètes.",
    explanationJa: "報道の文体は繰り返しを避け、短く情報量の多い文を好みます。記事では完全な関係節よりも同格の名詞句がよく使われます。",
    patternFr: "[nom], [groupe nominal en apposition], [verbe]...",
    patternJa: "[名詞], [同格の名詞句], [動詞]...",
    examples: [
      { fr: "Le ministre, en visite officielle, a inauguré le pont.", ja: "公式訪問中の大臣がその橋を開通させた。" },
      { fr: "L'entreprise, en pleine expansion, recrute massivement.", ja: "急成長中のその会社は大々的に採用している。" }
    ]
  },
  w9g3: {
    titleFr: "Les suffixes de nominalisation", titleJa: "名詞化の接尾辞",
    explanationFr: "Certains suffixes permettent de transformer systématiquement un verbe en nom : -tion (décider → décision), -ment (changer → changement), -age (arbitrer → arbitrage), -ure (fermer → fermeture).",
    explanationJa: "いくつかの接尾辞は動詞を体系的に名詞に変換します:-tion(décider→décision)、-ment(changer→changement)、-age(arbitrer→arbitrage)、-ure(fermer→fermeture)。",
    patternFr: "verbe + -tion / -ment / -age / -ure → nom",
    patternJa: "動詞 + -tion / -ment / -age / -ure → 名詞",
    items: [
      { label: "décider → la décision", noteFr: "「決定」", noteJa: "「決定」" },
      { label: "changer → le changement", noteFr: "「変化」", noteJa: "「変化」" },
      { label: "arbitrer → l'arbitrage", noteFr: "「調停」", noteJa: "「調停」" },
      { label: "fermer → la fermeture", noteFr: "「閉鎖」", noteJa: "「閉鎖」" }
    ],
    examples: [
      { fr: "La fermeture de l'usine a été annoncée hier.", ja: "工場の閉鎖が昨日発表された。" },
      { fr: "Le changement climatique inquiète les scientifiques.", ja: "気候変動は科学者たちを心配させている。" }
    ]
  },

  // ---- Semaine 10 : La concession et la restriction ----
  w10g1: {
    titleFr: "Bien que, quoique + subjonctif", titleJa: "接続法を伴う bien que, quoique",
    explanationFr: "« Bien que » et « quoique » introduisent une concession : ils admettent un fait tout en maintenant une autre affirmation. Ils sont systématiquement suivis du subjonctif.",
    explanationJa: "« bien que » と « quoique » は譲歩を導入します:ある事実を認めながらも別の主張を維持します。常に接続法を伴います。",
    patternFr: "bien que / quoique + [subjonctif], [affirmation principale]",
    patternJa: "bien que / quoique + [接続法], [主な主張]",
    examples: [
      { fr: "Bien qu'il pleuve, nous irons nous promener.", ja: "雨が降っているけれども、私たちは散歩に行くだろう。" },
      { fr: "Quoiqu'elle soit fatiguée, elle continue de travailler.", ja: "彼女は疲れているけれども、働き続けている。" },
      { fr: "Bien que le projet soit ambitieux, il reste réalisable.", ja: "そのプロジェクトは野心的だけれども、実現可能である。" }
    ]
  },
  w10g2: {
    titleFr: "Sauf que, à moins que", titleJa: "sauf que, à moins que",
    explanationFr: "« Sauf que » (indicatif) introduit une restriction factuelle à une affirmation. « À moins que » (subjonctif) introduit une condition qui, si elle se réalise, annule l'affirmation principale.",
    explanationJa: "« sauf que »(直説法)は主張に対する事実上の制限を導入します。« à moins que »(接続法)は、実現すれば主な主張を無効にする条件を導入します。",
    patternFr: "[affirmation], sauf que + [indicatif]  /  [affirmation], à moins que + [subjonctif]",
    patternJa: "[主張], sauf que + [直説法]  /  [主張], à moins que + [接続法]",
    examples: [
      { fr: "Le plan est parfait, sauf qu'il coûte très cher.", ja: "その計画は完璧だが、非常に費用がかかる。" },
      { fr: "Nous partirons demain, à moins qu'il ne pleuve.", ja: "雨が降らない限り、私たちは明日出発する。" }
    ]
  },
  w10g3: {
    titleFr: "Construire un contre-argument nuancé", titleJa: "ニュアンスのある反論を組み立てる",
    explanationFr: "Un bon contre-argument commence souvent par concéder un point (bien que, certes) avant d'introduire l'objection principale avec un connecteur d'opposition (mais, cependant, néanmoins).",
    explanationJa: "良い反論は、対立を表す接続語(mais, cependant, néanmoins)で主な異論を導入する前に、まず一点を譲歩する(bien que, certes)ことがよくあります。",
    patternFr: "certes / bien que + [concession], mais / cependant + [objection principale]",
    patternJa: "certes / bien que + [譲歩], mais / cependant + [主な異論]",
    examples: [
      { fr: "Certes, cette mesure réduit les coûts, mais elle risque de nuire à la qualité.", ja: "確かにこの対策はコストを減らすが、品質を損なうリスクがある。" },
      { fr: "Bien que l'idée soit séduisante, elle reste difficile à mettre en œuvre.", ja: "その考えは魅力的だけれども、実行するのは依然として難しい。" }
    ]
  },

  // ---- Semaine 11 : Mise en relief et inversion ----
  w11g1: {
    titleFr: "Les tournures emphatiques complexes", titleJa: "複雑な強調構文",
    explanationFr: "Au-delà de « c'est... qui/que », on peut mettre en relief avec « ce qui... c'est » ou « ce que... c'est » pour donner encore plus de poids à l'élément souligné, très utilisé dans les discours persuasifs.",
    explanationJa: "« c'est... qui/que » を超えて、« ce qui... c'est » や « ce que... c'est » でさらに強調したい要素に重みを与えることができ、説得力のある演説で多用されます。",
    patternFr: "ce qui/que + [proposition] + c'est + [élément souligné]",
    patternJa: "ce qui/que + [節] + c'est + [強調する要素]",
    examples: [
      { fr: "Ce qui compte vraiment, c'est la volonté d'agir.", ja: "本当に大切なのは、行動する意志である。" },
      { fr: "Ce que nous voulons, c'est un changement durable.", ja: "私たちが望むのは、持続的な変化である。" }
    ]
  },
  w11g2: {
    titleFr: "L'inversion après les adverbes en tête de phrase", titleJa: "文頭の副詞の後の倒置",
    explanationFr: "En style soutenu, quand un adverbe comme « ainsi », « aussi » (= c'est pourquoi), « peut-être » ou « à peine » ouvre la phrase, le sujet et le verbe s'inversent souvent.",
    explanationJa: "格式のある文体では、« ainsi »、« aussi »(=だから)、« peut-être »、« à peine » のような副詞が文を始めるとき、主語と動詞がよく倒置します。",
    patternFr: "[adverbe] + [verbe] + [sujet]",
    patternJa: "[副詞] + [動詞] + [主語]",
    examples: [
      { fr: "Ainsi s'achève ce chapitre de l'histoire.", ja: "このようにして歴史のこの一章は終わる。" },
      { fr: "Peut-être trouvera-t-il une solution à temps.", ja: "たぶん彼は時間内に解決策を見つけるだろう。" },
      { fr: "Aussi le comité a-t-il décidé de reporter le vote.", ja: "だから委員会は投票を延期することを決めた。" }
    ]
  },
  w11g3: {
    titleFr: "Structurer un discours persuasif", titleJa: "説得力のある話し方を組み立てる",
    explanationFr: "Un discours persuasif efficace suit une progression : capter l'attention, exposer les arguments par ordre croissant d'importance (gradation), puis conclure par une formule marquante et mémorable.",
    explanationJa: "効果的な説得力のある演説は次の展開に従います:注意を引く、重要度の高まる順に論拠を示す(漸層法)、そして印象的で記憶に残る言葉で結論づける。",
    patternFr: "accroche → arguments (du plus faible au plus fort) → formule de conclusion marquante",
    patternJa: "引き込み → 論拠(弱いものから強いものへ) → 印象的な結論の言葉",
    examples: [
      { fr: "Non seulement ce projet est utile, mais il est aussi nécessaire, voire urgent.", ja: "このプロジェクトは有用であるだけでなく、必要であり、さらには緊急でもある。" },
      { fr: "Il est temps d'agir, car demain, il sera trop tard.", ja: "行動する時が来た、なぜなら明日では遅すぎるからだ。" }
    ]
  },

  // ---- Semaine 12 : Bilan trimestriel (mois 3) ----
  w12g1: {
    titleFr: "Récapitulatif : nominalisation et style condensé", titleJa: "総まとめ:名詞化と凝縮された文体",
    explanationFr: "Révision : la nominalisation permet de condenser une idée (verbe → nom), très utile dans les titres de presse et le style administratif. Elle rend le discours plus formel et plus direct.",
    explanationJa: "復習:名詞化は考えを凝縮することを可能にし(動詞→名詞)、報道の見出しや行政文体で非常に役立ちます。話し方をよりフォーマルで直接的にします。",
    patternFr: "verbe + complément → nom dérivé + de + complément",
    patternJa: "動詞 + 補語 → 派生名詞 + de + 補語",
    examples: [
      { fr: "Les négociations ont repris → Reprise des négociations", ja: "交渉が再開した → 交渉の再開" },
      { fr: "Le tribunal a jugé l'affaire → Jugement de l'affaire par le tribunal", ja: "裁判所がその事件を裁いた → 裁判所によるその事件の判決" }
    ]
  },
  w12g2: {
    titleFr: "Récapitulatif : concession et restriction", titleJa: "総まとめ:譲歩と制限",
    explanationFr: "Révision : bien que/quoique (+ subjonctif) concèdent un point ; sauf que (+ indicatif) et à moins que (+ subjonctif) restreignent une affirmation. Ces outils permettent un argumentaire nuancé.",
    explanationJa: "復習:bien que/quoique(+接続法)は一点を譲歩し、sauf que(+直説法)と à moins que(+接続法)は主張を制限します。これらの手段はニュアンスのある論証を可能にします。",
    patternFr: "bien que/quoique + subjonctif  ·  sauf que + indicatif  ·  à moins que + subjonctif",
    patternJa: "bien que/quoique + 接続法・sauf que + 直説法・à moins que + 接続法",
    examples: [
      { fr: "Bien que coûteuse, cette solution reste la meilleure, sauf qu'elle prend du temps.", ja: "費用がかかるとはいえ、この解決策は最良のままだが、時間がかかる。" },
      { fr: "Nous accepterons l'offre, à moins qu'un meilleur accord ne se présente.", ja: "より良い契約が現れない限り、私たちはその提案を受け入れる。" }
    ]
  },
  w12g3: {
    titleFr: "Récapitulatif : mise en relief et discours persuasif", titleJa: "総まとめ:強調構文と説得力のある話し方",
    explanationFr: "Révision : les tournures emphatiques (ce qui/que... c'est) et l'inversion après certains adverbes (ainsi, peut-être) renforcent un discours persuasif structuré en gradation.",
    explanationJa: "復習:強調構文(ce qui/que... c'est)と一部の副詞の後の倒置(ainsi, peut-être)は、漸層法で構成された説得力のある話し方を強化します。",
    patternFr: "ce qui/que... c'est + [élément]  ·  [adverbe] + verbe + sujet",
    patternJa: "ce qui/que... c'est + [要素]・[副詞] + 動詞 + 主語",
    examples: [
      { fr: "Ce qui importe avant tout, c'est la confiance entre les partenaires.", ja: "何よりも重要なのは、パートナー間の信頼である。" },
      { fr: "Ainsi s'explique la réussite de cette stratégie.", ja: "このようにしてこの戦略の成功が説明される。" }
    ]
  },

  // ---- Semaine 13 : Les registres de langue ----
  w13g1: {
    titleFr: "Reconnaître les trois registres", titleJa: "3つのレジスターを見分ける",
    explanationFr: "Le français distingue trois grands registres : familier (entre amis), courant (usage neutre quotidien) et soutenu (écrits formels, discours officiels). Le vocabulaire, la syntaxe et même la prononciation varient selon le registre.",
    explanationJa: "フランス語には3つの大きなレジスターがあります:くだけた表現(友人同士)、標準的表現(日常的な中立の使用)、格式ある表現(フォーマルな文書、公式の演説)。語彙、構文、発音までもレジスターによって異なります。",
    patternFr: "familier ≠ courant ≠ soutenu (vocabulaire et syntaxe différents pour une même idée)",
    patternJa: "familier ≠ courant ≠ soutenu(同じ考えでも語彙と構文が異なる)",
    examples: [
      { fr: "Familier : T'as un truc à me dire ? / Courant : Tu as quelque chose à me dire ? / Soutenu : Auriez-vous quelque chose à me confier ?", ja: "くだけた:T'as un truc à me dire? / 標準:Tu as quelque chose à me dire? / 格式:Auriez-vous quelque chose à me confier?" }
    ]
  },
  w13g2: {
    titleFr: "Reformuler entre les registres", titleJa: "レジスター間で言い換える",
    explanationFr: "Reformuler consiste à garder le même sens en changeant le vocabulaire et la syntaxe pour s'adapter au registre voulu. C'est une compétence essentielle à l'écrit professionnel.",
    explanationJa: "言い換えとは、望むレジスターに適応させるために語彙と構文を変えながら同じ意味を保つことです。これは職業的な文章作成において不可欠な技能です。",
    patternFr: "[phrase familière] → [reformulation courante] → [reformulation soutenue]",
    patternJa: "[くだけた文] → [標準的な言い換え] → [格式ある言い換え]",
    examples: [
      { fr: "Familier : Ce mec, il est vraiment doué. / Soutenu : Cette personne fait preuve d'un talent remarquable.", ja: "くだけた:Ce mec, il est vraiment doué. / 格式:Cette personne fait preuve d'un talent remarquable." },
      { fr: "Familier : On a un souci avec la commande. / Soutenu : Nous rencontrons une difficulté concernant la commande.", ja: "くだけた:On a un souci avec la commande. / 格式:Nous rencontrons une difficulté concernant la commande." }
    ]
  },
  w13g3: {
    titleFr: "Choisir le bon registre selon la situation", titleJa: "状況に応じて適切なレジスターを選ぶ",
    explanationFr: "Le choix du registre dépend du destinataire, du contexte (écrit/oral) et du degré de formalité attendu. Un e-mail professionnel exige un registre courant à soutenu ; un message à un ami peut être familier.",
    explanationJa: "レジスターの選択は、受け手、文脈(書き言葉/話し言葉)、そして期待される形式性の度合いによります。ビジネスメールは標準から格式のあるレジスターを要求し、友人へのメッセージはくだけたものでよいでしょう。",
    patternFr: "destinataire + contexte + degré de formalité → registre approprié",
    patternJa: "受け手 + 文脈 + 形式性の度合い → 適切なレジスター",
    examples: [
      { fr: "À un supérieur : Je vous serais reconnaissant de bien vouloir confirmer ce rendez-vous.", ja: "上司へ:この約束を確認していただけますと幸いです。" },
      { fr: "À un ami : Tu confirmes le rendez-vous ou pas ?", ja: "友人へ:約束確認する?しない?" }
    ]
  },

  // ---- Semaine 14 : Cause et conséquence avancées ----
  w14g1: {
    titleFr: "De sorte que, si bien que + indicatif", titleJa: "直説法を伴う de sorte que, si bien que",
    explanationFr: "« De sorte que » et « si bien que » introduisent une conséquence réelle et sont suivis de l'indicatif (contrairement à « de sorte que » exprimant un but, suivi du subjonctif).",
    explanationJa: "« de sorte que » と « si bien que » は実際の結果を導入し、直説法を伴います(目的を表す « de sorte que » は接続法を伴うのとは異なります)。",
    patternFr: "[cause], de sorte que / si bien que + [indicatif] (conséquence réelle)",
    patternJa: "[原因], de sorte que / si bien que + [直説法](実際の結果)",
    examples: [
      { fr: "Il a beaucoup travaillé, si bien qu'il a obtenu une promotion.", ja: "彼はたくさん働いたので、昇進を得た。" },
      { fr: "La route était fermée, de sorte que nous avons dû faire un détour.", ja: "道が閉鎖されていたので、私たちは迂回しなければならなかった。" }
    ]
  },
  w14g2: {
    titleFr: "Sous prétexte que, étant donné que", titleJa: "sous prétexte que, étant donné que",
    explanationFr: "« Sous prétexte que » (indicatif) introduit une cause présentée avec scepticisme, comme une excuse. « Étant donné que » (indicatif) introduit une cause considérée comme un fait établi et objectif.",
    explanationJa: "« sous prétexte que »(直説法)は、口実として懐疑的に示される原因を導入します。« étant donné que »(直説法)は、確立された客観的な事実とみなされる原因を導入します。",
    patternFr: "sous prétexte que + [indicatif] (excuse)  /  étant donné que + [indicatif] (fait établi)",
    patternJa: "sous prétexte que + [直説法](口実)/ étant donné que + [直説法](確立された事実)",
    examples: [
      { fr: "Il est parti tôt, sous prétexte qu'il avait un rendez-vous.", ja: "彼は約束があるという口実で早く出発した。" },
      { fr: "Étant donné que les résultats sont concluants, le projet continuera.", ja: "結果が決定的であることを考えると、プロジェクトは続けられる。" }
    ]
  },
  w14g3: {
    titleFr: "Discuter d'enjeux scientifiques avec nuance", titleJa: "ニュアンスをもって科学的な課題を議論する",
    explanationFr: "Pour discuter de sujets scientifiques controversés, il est utile de combiner cause/conséquence avec des marqueurs de prudence : il semblerait que, selon certaines études, il n'est pas exclu que.",
    explanationJa: "論争のある科学的な話題について議論するには、原因・結果と慎重さを示す表現(il semblerait que, selon certaines études, il n'est pas exclu que)を組み合わせるのが有効です。",
    patternFr: "il semblerait que + [subjonctif] · selon certaines études, + [indicatif]",
    patternJa: "il semblerait que + [接続法]・selon certaines études, + [直説法]",
    examples: [
      { fr: "Il semblerait que ce traitement soit efficace, mais des études complémentaires sont nécessaires.", ja: "この治療は効果的であるようだが、追加の研究が必要である。" },
      { fr: "Selon certaines études, ce phénomène s'accélère depuis dix ans.", ja: "一部の研究によると、この現象は10年前から加速している。" }
    ]
  },

  // ---- Semaine 15 : Conditionnel passé et hypothèse complexe ----
  w15g1: {
    titleFr: "Le conditionnel passé : formation", titleJa: "条件法過去:作り方",
    explanationFr: "Le conditionnel passé se forme avec l'auxiliaire (avoir/être) au conditionnel présent + le participe passé. Il exprime une action qui aurait pu se produire dans le passé, mais qui ne s'est pas réalisée.",
    explanationJa: "条件法過去は助動詞(avoir/être)の条件法現在形+過去分詞で作ります。過去に起こり得たが実現しなかった行為を表します。",
    patternFr: "[avoir/être au conditionnel présent] + [participe passé]",
    patternJa: "[avoir/êtreの条件法現在] + [過去分詞]",
    conjugation: [
      { pronoun: "j'aurais", form: "voulu" },
      { pronoun: "tu aurais", form: "voulu" },
      { pronoun: "il/elle aurait", form: "voulu" },
      { pronoun: "je serais", form: "venu(e)" }
    ],
    examples: [
      { fr: "J'aurais aimé investir plus tôt dans cette entreprise.", ja: "もっと早くこの会社に投資したかった(できなかった)。" },
      { fr: "Elle serait venue si elle avait su.", ja: "知っていたら彼女は来ていただろう。" }
    ]
  },
  w15g2: {
    titleFr: "Si + plus-que-parfait, conditionnel passé", titleJa: "si + 大過去、条件法過去",
    explanationFr: "Ce système hypothétique (dit « de type 3 ») exprime une hypothèse irréelle dans le passé : une condition qui n'a pas été réalisée, et sa conséquence, elle aussi non réalisée.",
    explanationJa: "この仮定表現(「タイプ3」と呼ばれる)は、過去において実現しなかった仮定を表します:実現しなかった条件と、同様に実現しなかったその結果です。",
    patternFr: "Si + [plus-que-parfait], [conditionnel passé]",
    patternJa: "Si + [大過去], [条件法過去]",
    examples: [
      { fr: "Si nous avions investi plus tôt, nous aurions évité cette perte.", ja: "もっと早く投資していたら、この損失を避けられただろう。" },
      { fr: "Si le marché n'avait pas chuté, l'entreprise n'aurait pas fait faillite.", ja: "市場が下落していなかったら、その会社は破産しなかっただろう。" },
      { fr: "Que se serait-il passé si la crise n'avait pas eu lieu ?", ja: "その危機が起こっていなかったら、何が起こっていただろうか?" }
    ]
  },
  w15g3: {
    titleFr: "Discuter de scénarios économiques hypothétiques", titleJa: "仮定的な経済シナリオについて議論する",
    explanationFr: "Pour discuter de scénarios économiques passés non réalisés, on combine souvent le conditionnel passé avec des expressions comme « en théorie », « dans un monde idéal », « avec le recul ».",
    explanationJa: "実現しなかった過去の経済シナリオについて議論するには、条件法過去を « en théorie »、« dans un monde idéal »、« avec le recul » などの表現と組み合わせることがよくあります。",
    patternFr: "avec le recul / en théorie, [conditionnel passé]",
    patternJa: "avec le recul / en théorie, [条件法過去]",
    examples: [
      { fr: "Avec le recul, une autre politique monétaire aurait mieux fonctionné.", ja: "後から振り返ると、別の金融政策の方がうまくいっただろう。" },
      { fr: "En théorie, cette réforme aurait dû stimuler l'emploi.", ja: "理論上、この改革は雇用を促進するはずだった。" }
    ]
  },

  // ---- Semaine 16 : Bilan trimestriel (mois 4) ----
  w16g1: {
    titleFr: "Récapitulatif : les registres de langue", titleJa: "総まとめ:言葉のレベル",
    explanationFr: "Révision : familier, courant et soutenu se distinguent par le vocabulaire, la syntaxe et le contexte d'usage. Savoir reformuler entre registres est essentiel à l'oral comme à l'écrit.",
    explanationJa: "復習:くだけた表現、標準的表現、格式ある表現は語彙、構文、使用文脈によって区別されます。レジスター間で言い換える能力は口語・書き言葉ともに不可欠です。",
    patternFr: "familier / courant / soutenu (adapter selon destinataire et contexte)",
    patternJa: "familier / courant / soutenu(受け手と文脈に応じて調整する)",
    examples: [
      { fr: "Soutenu : Nous vous prions de bien vouloir excuser ce contretemps.", ja: "格式:この不都合について何卒ご容赦くださいますようお願い申し上げます。" }
    ]
  },
  w16g2: {
    titleFr: "Récapitulatif : cause et conséquence avancées", titleJa: "総まとめ:高度な原因と結果",
    explanationFr: "Révision : de sorte que/si bien que (conséquence réelle, indicatif), sous prétexte que (excuse), étant donné que (fait établi). Ces connecteurs enrichissent l'analyse causale.",
    explanationJa: "復習:de sorte que/si bien que(実際の結果、直説法)、sous prétexte que(口実)、étant donné que(確立された事実)。これらの接続語は因果分析を豊かにします。",
    patternFr: "si bien que / étant donné que / sous prétexte que + [indicatif]",
    patternJa: "si bien que / étant donné que / sous prétexte que + [直説法]",
    examples: [
      { fr: "Étant donné que la demande augmente, si bien que les prix suivent, une régulation s'impose.", ja: "需要が増加し、その結果価格も上昇しているため、規制が必要である。" }
    ]
  },
  w16g3: {
    titleFr: "Récapitulatif : le conditionnel passé et l'hypothèse", titleJa: "総まとめ:条件法過去と仮定表現",
    explanationFr: "Révision : si + plus-que-parfait, conditionnel passé exprime une hypothèse irréelle dans le passé. Ce système complète la progression conditionnel présent (semaine 1) → conditionnel passé (semaine 15).",
    explanationJa: "復習:si + 大過去、条件法過去は過去における実現しなかった仮定を表します。この体系は条件法現在(第1週)→条件法過去(第15週)という進行を完成させます。",
    patternFr: "si + plus-que-parfait, conditionnel passé",
    patternJa: "si + 大過去、条件法過去",
    examples: [
      { fr: "Si nous avions su, nous aurions agi différemment.", ja: "知っていたら、違うやり方をしていただろう。" }
    ]
  },

  // ---- Semaine 17 : Concession et opposition avancées ----
  w17g1: {
    titleFr: "Quoique, bien que + subjonctif", titleJa: "接続法を伴う quoique, bien que",
    explanationFr: "« Quoique » et « bien que » introduisent une concession et sont toujours suivis du subjonctif. Ils marquent un contraste entre un fait admis et une conséquence attendue qui ne se réalise pas.",
    explanationJa: "« quoique » と « bien que » は譲歩を導入し、常に接続法を伴います。認められた事実と、実現しない予想される結果との対比を示します。",
    patternFr: "quoique / bien que + [subjonctif] (concession)",
    patternJa: "quoique / bien que + [接続法](譲歩)",
    examples: [
      { fr: "Bien que la situation soit difficile, elle reste optimiste.", ja: "状況が難しいにもかかわらず、彼女は楽観的である。" },
      { fr: "Quoiqu'il fasse des efforts, les résultats restent limités.", ja: "彼が努力しているにもかかわらず、結果は限られている。" }
    ]
  },
  w17g2: {
    titleFr: "Le gérondif de concession : tout en + participe présent", titleJa: "譲歩の現在分詞:tout en + 現在分詞",
    explanationFr: "« Tout en » suivi du participe présent exprime deux actions simultanées en apparence contradictoires : on reconnaît un fait tout en agissant ou pensant différemment.",
    explanationJa: "現在分詞を伴う « tout en » は、見かけ上矛盾する2つの同時的な行動を表します:ある事実を認めながらも、異なる行動や考えをすることです。",
    patternFr: "tout en + [participe présent] (concession simultanée)",
    patternJa: "tout en + [現在分詞](同時的な譲歩)",
    examples: [
      { fr: "Tout en comprenant ses raisons, je ne partage pas son choix.", ja: "彼の理由を理解しながらも、私は彼の選択に賛同しない。" },
      { fr: "Elle continue à voyager, tout en sachant les risques environnementaux.", ja: "彼女は環境リスクを知りながらも、旅を続けている。" }
    ]
  },
  w17g3: {
    titleFr: "Débattre avec nuance des enjeux écologiques", titleJa: "ニュアンスをもって環境問題を議論する",
    explanationFr: "Pour nuancer un débat écologique, on combine concession (bien que, quoique) et connecteurs de contraste (malgré tout, néanmoins) afin de reconnaître les progrès sans minimiser les défis restants.",
    explanationJa: "環境についての議論にニュアンスをつけるには、譲歩(bien que, quoique)と対比の接続語(malgré tout, néanmoins)を組み合わせ、残る課題を軽視せずに進展を認めます。",
    patternFr: "bien que + [subjonctif], ... malgré tout / néanmoins, ...",
    patternJa: "bien que + [接続法]、...それでも / それにもかかわらず、...",
    examples: [
      { fr: "Bien que des progrès aient été réalisés, il reste néanmoins beaucoup à faire.", ja: "進展があったにもかかわらず、それでもやるべきことはたくさん残っている。" }
    ]
  },

  // ---- Semaine 18 : Discours rapporté et concordance des temps ----
  w18g1: {
    titleFr: "Du discours direct au discours indirect", titleJa: "直接話法から間接話法へ",
    explanationFr: "Le discours indirect rapporte les paroles de quelqu'un sans les guillemets, en utilisant une conjonction (que) et en adaptant les pronoms et les temps si nécessaire.",
    explanationJa: "間接話法は、引用符を使わずに、接続詞(que)を用い、必要に応じて代名詞と時制を調整して誰かの発言を報告します。",
    patternFr: "il/elle a dit que + [proposition adaptée]",
    patternJa: "il/elle a dit que + [調整された文]",
    examples: [
      { fr: "Direct : « Je suis d'accord. » → Indirect : Il a dit qu'il était d'accord.", ja: "直接:« Je suis d'accord. » → 間接:Il a dit qu'il était d'accord." }
    ]
  },
  w18g2: {
    titleFr: "La concordance des temps au passé", titleJa: "過去における時制の一致",
    explanationFr: "Quand le verbe introducteur est au passé, le présent devient imparfait, le passé composé devient plus-que-parfait, et le futur devient conditionnel présent dans le discours rapporté.",
    explanationJa: "導入する動詞が過去である場合、間接話法において現在は半過去に、複合過去は大過去に、未来は条件法現在に変わります。",
    patternFr: "présent→imparfait / passé composé→plus-que-parfait / futur→conditionnel présent",
    patternJa: "現在→半過去 / 複合過去→大過去 / 未来→条件法現在",
    examples: [
      { fr: "« J'arriverai demain » → Il a annoncé qu'il arriverait le lendemain.", ja: "「明日到着します」→ 彼は翌日到着すると発表した。" },
      { fr: "« J'ai fini » → Elle a expliqué qu'elle avait fini.", ja: "「終わりました」→ 彼女は終わっていたと説明した。" }
    ]
  },
  w18g3: {
    titleFr: "Décrire le fonctionnement des institutions", titleJa: "制度の仕組みを説明する",
    explanationFr: "Pour décrire des institutions, on combine le discours rapporté avec un vocabulaire précis (voter une loi, siéger, promulguer) et des structures impersonnelles (il est prévu que, il incombe à).",
    explanationJa: "制度を説明するには、間接話法と正確な語彙(法律を採決する、議席を持つ、公布する)、そして非人称構文(il est prévu que, il incombe à)を組み合わせます。",
    patternFr: "il est prévu que + [subjonctif] · il incombe à + [nom] de + [infinitif]",
    patternJa: "il est prévu que + [接続法]・il incombe à + [名詞] de + [不定詞]",
    examples: [
      { fr: "Il incombe au Parlement de voter le budget chaque année.", ja: "毎年予算を採決するのは議会の責務である。" }
    ]
  },

  // ---- Semaine 19 : Pronoms relatifs composés ----
  w19g1: {
    titleFr: "Ce à quoi, ce dont, ce sur quoi", titleJa: "ce à quoi, ce dont, ce sur quoi",
    explanationFr: "Ces pronoms relatifs composés reprennent une idée entière (et non un nom précis) après un verbe suivi d'une préposition : penser à → ce à quoi ; parler de → ce dont ; insister sur → ce sur quoi.",
    explanationJa: "これらの複合関係代名詞は、前置詞を伴う動詞の後で、(特定の名詞ではなく)全体的な考えを受けます:penser à → ce à quoi;parler de → ce dont;insister sur → ce sur quoi。",
    patternFr: "ce à quoi / ce dont / ce sur quoi + [proposition]",
    patternJa: "ce à quoi / ce dont / ce sur quoi + [文]",
    examples: [
      { fr: "Ce à quoi je pense, c'est à la place de l'art dans notre société.", ja: "私が考えていることは、私たちの社会における芸術の位置についてである。" },
      { fr: "Ce dont l'artiste parle, c'est de la solitude créatrice.", ja: "その芸術家が語っていることは、創作における孤独である。" }
    ]
  },
  w19g2: {
    titleFr: "Lequel, laquelle après une préposition", titleJa: "前置詞の後の lequel, laquelle",
    explanationFr: "Après une préposition (avec, sans, pour, sur...), on utilise lequel/laquelle/lesquels/lesquelles pour reprendre un nom déjà mentionné, notamment en registre soutenu.",
    explanationJa: "前置詞(avec, sans, pour, surなど)の後では、特に格式ある表現において、すでに言及された名詞を受けるために lequel/laquelle/lesquels/lesquellesを使います。",
    patternFr: "[nom] + préposition + lequel / laquelle / lesquels / lesquelles",
    patternJa: "[名詞] + 前置詞 + lequel / laquelle / lesquels / lesquelles",
    examples: [
      { fr: "L'exposition pour laquelle il a tant travaillé ouvrira samedi.", ja: "彼がそのために大変な努力をした展覧会は土曜日に開幕する。" },
      { fr: "Les critiques auxquels il répond restent mesurés.", ja: "彼が応じている批評は抑えられたものである。" }
    ]
  },
  w19g3: {
    titleFr: "Analyser une œuvre avec précision", titleJa: "作品を正確に分析する",
    explanationFr: "Pour un commentaire d'œuvre précis, on combine les relatifs composés avec des verbes d'analyse (traduire, incarner, symboliser) afin d'éviter les répétitions et gagner en fluidité.",
    explanationJa: "正確な作品論評のためには、複合関係代名詞を分析の動詞(表す、体現する、象徴する)と組み合わせ、繰り返しを避けて流れを良くします。",
    patternFr: "ce que l'œuvre traduit / ce à quoi elle renvoie / ce dont elle témoigne",
    patternJa: "作品が表すこと / それが指し示すこと / それが証しすること",
    examples: [
      { fr: "Ce que cette toile traduit, c'est l'angoisse de son époque.", ja: "この絵画が表していることは、その時代の不安である。" }
    ]
  },

  // ---- Semaine 20 : Bilan trimestriel (mois 5) ----
  w20g1: {
    titleFr: "Récapitulatif : concession et opposition", titleJa: "総まとめ:譲歩と対立",
    explanationFr: "Révision : bien que/quoique + subjonctif, et tout en + participe présent, permettent de nuancer un débat en reconnaissant un fait tout en le contrastant avec une autre idée.",
    explanationJa: "復習:bien que/quoique + 接続法、そして tout en + 現在分詞は、ある事実を認めながら別の考えと対比させることで議論にニュアンスをつけることを可能にします。",
    patternFr: "bien que + [subjonctif] · tout en + [participe présent]",
    patternJa: "bien que + [接続法]・tout en + [現在分詞]",
    examples: [
      { fr: "Bien que le sujet soit complexe, tout en restant clair, l'article convainc.", ja: "話題が複雑であるにもかかわらず、明確さを保ちながら、その記事は説得力がある。" }
    ]
  },
  w20g2: {
    titleFr: "Récapitulatif : discours rapporté", titleJa: "総まとめ:間接話法",
    explanationFr: "Révision : le discours indirect exige une conjonction, l'adaptation des pronoms et la concordance des temps (présent→imparfait, futur→conditionnel présent) quand le verbe introducteur est au passé.",
    explanationJa: "復習:間接話法は接続詞、代名詞の調整、そして導入する動詞が過去である場合の時制の一致(現在→半過去、未来→条件法現在)を必要とします。",
    patternFr: "il a déclaré que + [temps adapté]",
    patternJa: "il a déclaré que + [調整された時制]",
    examples: [
      { fr: "« Nous voterons demain » → Il a précisé qu'ils voteraient le lendemain.", ja: "「明日投票します」→ 彼は翌日投票すると明言した。" }
    ]
  },
  w20g3: {
    titleFr: "Récapitulatif : pronoms relatifs composés", titleJa: "総まとめ:複合関係代名詞",
    explanationFr: "Révision : ce à quoi, ce dont, ce sur quoi reprennent une idée après un verbe + préposition ; lequel/laquelle reprend un nom précis après une préposition, surtout en registre soutenu.",
    explanationJa: "復習:ce à quoi, ce dont, ce sur quoi は動詞+前置詞の後で考えを受け、lequel/laquelle は特に格式ある表現において前置詞の後で特定の名詞を受けます。",
    patternFr: "ce dont / ce à quoi + [idée] · préposition + lequel/laquelle + [nom]",
    patternJa: "ce dont / ce à quoi + [考え]・前置詞 + lequel/laquelle + [名詞]",
    examples: [
      { fr: "Ce dont on se souvient, ce sont les débats auxquels l'artiste a participé.", ja: "覚えていることは、その芸術家が参加した議論である。" }
    ]
  },

  // ---- Semaine 21 : Subjonctif passé et doute ----
  w21g1: {
    titleFr: "Former le subjonctif passé", titleJa: "接続法過去を作る",
    explanationFr: "Le subjonctif passé se forme avec l'auxiliaire (avoir/être) au subjonctif présent + participe passé. Il exprime une action antérieure à celle du verbe principal, dans un contexte qui requiert le subjonctif.",
    explanationJa: "接続法過去は助動詞(avoir/être)の接続法現在+過去分詞で作られます。接続法を要求する文脈において、主動詞より先行する行動を表します。",
    patternFr: "que + [sujet] + ait/soit (subjonctif présent) + [participe passé]",
    patternJa: "que + [主語] + ait/soit(接続法現在)+ [過去分詞]",
    examples: [
      { fr: "Je doute qu'il ait terminé sa thèse avant l'été.", ja: "彼が夏前に論文を終えたとは思えない。" },
      { fr: "Il est possible qu'elle soit partie plus tôt que prévu.", ja: "彼女は予定より早く出発した可能性がある。" }
    ]
  },
  w21g2: {
    titleFr: "Nuancer le doute et l'opinion", titleJa: "疑いと意見にニュアンスをつける",
    explanationFr: "Des expressions comme « je doute que », « il n'est pas certain que », « il se peut que » sont suivies du subjonctif et permettent de nuancer un jugement sans l'affirmer catégoriquement.",
    explanationJa: "« je doute que »、« il n'est pas certain que »、« il se peut que » のような表現は接続法を伴い、断定せずに判断にニュアンスをつけることを可能にします。",
    patternFr: "je doute que / il n'est pas certain que / il se peut que + [subjonctif]",
    patternJa: "je doute que / il n'est pas certain que / il se peut que + [接続法]",
    examples: [
      { fr: "Il n'est pas certain que cette théorie soit universellement acceptée.", ja: "この理論が普遍的に受け入れられているかどうかは確かではない。" }
    ]
  },
  w21g3: {
    titleFr: "Argumenter sur une question philosophique", titleJa: "哲学的な問いについて論じる",
    explanationFr: "Pour argumenter en philosophie, on combine subjonctif (doute), indicatif (certitude : il est certain que) et connecteurs logiques (or, dès lors, par conséquent) pour construire un raisonnement rigoureux.",
    explanationJa: "哲学において論じるには、接続法(疑い)、直説法(確信:il est certain que)、そして論理的な接続語(しかるに、それゆえ、従って)を組み合わせて厳密な論理を構築します。",
    patternFr: "il est certain que + [indicatif] ; or, ... ; par conséquent, ...",
    patternJa: "il est certain que + [直説法]。しかるに、...それゆえ、...",
    examples: [
      { fr: "Il est certain que la liberté a des limites ; or, où les placer ? Là est la vraie question.", ja: "自由に限界があることは確かである。しかるに、それをどこに置くのか?それこそが本当の問いである。" }
    ]
  },

  // ---- Semaine 22 : Récit historique ----
  w22g1: {
    titleFr: "Reconnaître le passé simple", titleJa: "単純過去を識別する",
    explanationFr: "Le passé simple, réservé à l'écrit littéraire et historique, exprime une action ponctuelle achevée dans le passé. Il faut savoir le reconnaître même si on ne l'emploie jamais à l'oral.",
    explanationJa: "文学的・歴史的な書き言葉に限られる単純過去は、過去において完結した一回限りの行動を表します。話し言葉では決して使わないとしても、識別できるようにする必要があります。",
    patternFr: "il/elle + [radical] + a/it/ut (selon le groupe)",
    patternJa: "il/elle + [語幹] + a/it/ut(グループによる)",
    examples: [
      { fr: "Il naquit en 1802 et mourut en 1885.", ja: "彼は1802年に生まれ、1885年に死んだ。" },
      { fr: "La révolution éclata sans que personne ne l'ait vraiment anticipée.", ja: "革命は誰も本当に予期していなかったのに勃発した。" }
    ]
  },
  w22g2: {
    titleFr: "Le plus-que-parfait dans le récit", titleJa: "物語における大過去",
    explanationFr: "Dans un récit au passé, le plus-que-parfait exprime une action antérieure à une autre action passée, créant un effet de « flash-back » nécessaire à la compréhension chronologique.",
    explanationJa: "過去の物語において、大過去は別の過去の行動より先行する行動を表し、年代的な理解に必要な「フラッシュバック」効果を生み出します。",
    patternFr: "[sujet] + avait/était (imparfait) + [participe passé]",
    patternJa: "[主語] + avait/était(半過去)+ [過去分詞]",
    examples: [
      { fr: "Quand la guerre éclata, le pays avait déjà connu plusieurs crises économiques.", ja: "戦争が勃発したとき、その国はすでに複数の経済危機を経験していた。" }
    ]
  },
  w22g3: {
    titleFr: "Discuter d'histoire et de mémoire collective", titleJa: "歴史と集団的記憶について議論する",
    explanationFr: "Pour analyser un événement historique, on combine passé simple/plus-que-parfait (pour le récit) et présent de vérité générale (pour la portée actuelle : ce tournant marque encore...).",
    explanationJa: "歴史的な出来事を分析するには、単純過去・大過去(物語のため)と一般的真実の現在(現在の意義のため:この転換点は今も…)を組み合わせます。",
    patternFr: "[récit au passé simple/plus-que-parfait] ... [présent de vérité générale]",
    patternJa: "[単純過去・大過去の物語]...[一般的真実の現在]",
    examples: [
      { fr: "Ce traité fut signé en secret ; il continue aujourd'hui de diviser les historiens.", ja: "この条約は秘密裏に署名された。それは今日も歴史家たちを分断し続けている。" }
    ]
  },

  // ---- Semaine 23 : Restriction et exception ----
  w23g1: {
    titleFr: "Ne... que et sauf que pour la restriction", titleJa: "制限を表す ne...que と sauf que",
    explanationFr: "« Ne... que » limite une affirmation à un seul élément (l'équivalent de « seulement »). « Sauf que » introduit une réserve ou une exception à ce qui vient d'être dit.",
    explanationJa: "« ne...que » は主張を単一の要素に限定します(「〜だけ」に相当)。« sauf que » は、直前に述べたことに対する留保や例外を導入します。",
    patternFr: "ne + [verbe] + que + [élément] · [affirmation], sauf que + [indicatif]",
    patternJa: "ne + [動詞] + que + [要素]・[主張]、sauf que + [直説法]",
    examples: [
      { fr: "Ce traitement ne fonctionne que sur certains patients.", ja: "この治療は一部の患者にしか効かない。" },
      { fr: "Le protocole est efficace, sauf qu'il reste très coûteux.", ja: "その手順は効果的だが、非常に高額であるという点を除いては。" }
    ]
  },
  w23g2: {
    titleFr: "À moins que + subjonctif pour l'exception", titleJa: "例外を表す à moins que + 接続法",
    explanationFr: "« À moins que » introduit une condition qui, si elle se réalise, change l'issue annoncée. Il est suivi du subjonctif (et souvent d'un « ne » explétif en registre soutenu).",
    explanationJa: "« à moins que » は、実現すれば発表された結果を変える条件を導入します。接続法(格式ある表現ではしばしば虚辞の« ne »も)を伴います。",
    patternFr: "[proposition principale], à moins que + [subjonctif]",
    patternJa: "[主文]、à moins que + [接続法]",
    examples: [
      { fr: "L'opération aura lieu demain, à moins qu'un imprévu ne survienne.", ja: "予期せぬことが起こらない限り、手術は明日行われる。" }
    ]
  },
  w23g3: {
    titleFr: "Débattre d'une question bioéthique", titleJa: "生命倫理の問題について議論する",
    explanationFr: "Pour débattre de bioéthique, on combine restriction/exception avec des marqueurs de prudence (dans une certaine mesure, sous certaines conditions) afin d'éviter les positions trop tranchées.",
    explanationJa: "生命倫理について議論するには、制限・例外と慎重さを示す表現(ある程度は、一定の条件下で)を組み合わせ、あまりに断定的な立場を避けます。",
    patternFr: "dans une certaine mesure, ... sous certaines conditions, ...",
    patternJa: "ある程度は、...一定の条件下で、...",
    examples: [
      { fr: "Cette avancée est prometteuse, dans une certaine mesure, sous certaines conditions éthiques strictes.", ja: "この進歩は、ある程度は、厳しい一定の倫理的条件のもとで有望である。" }
    ]
  },

  // ---- Semaine 24 : Bilan trimestriel (mois 6) ----
  w24g1: {
    titleFr: "Récapitulatif : subjonctif passé et doute", titleJa: "総まとめ:接続法過去と疑い",
    explanationFr: "Révision : le subjonctif passé (ait/soit + participe passé) exprime une antériorité dans un contexte de doute ou d'opinion (je doute que, il n'est pas certain que).",
    explanationJa: "復習:接続法過去(ait/soit + 過去分詞)は、疑いや意見の文脈(je doute que, il n'est pas certain que)における先行性を表します。",
    patternFr: "je doute que + [sujet] + ait/soit + [participe passé]",
    patternJa: "je doute que + [主語] + ait/soit + [過去分詞]",
    examples: [
      { fr: "Je doute qu'un consensus ait vraiment été trouvé sur cette question.", ja: "この問題について本当に合意が見出されたとは思えない。" }
    ]
  },
  w24g2: {
    titleFr: "Récapitulatif : récit historique", titleJa: "総まとめ:歴史的な語り",
    explanationFr: "Révision : le passé simple (écrit littéraire/historique) et le plus-que-parfait (antériorité) structurent le récit du passé ; le présent de vérité générale relie ce passé à aujourd'hui.",
    explanationJa: "復習:単純過去(文学的・歴史的な書き言葉)と大過去(先行性)は過去の物語を構成し、一般的真実の現在はこの過去を今日と結びつけます。",
    patternFr: "[passé simple] ... [plus-que-parfait] ... [présent de vérité générale]",
    patternJa: "[単純過去]...[大過去]...[一般的真実の現在]",
    examples: [
      { fr: "Le traité fut ratifié après que les négociations avaient duré plusieurs mois ; il structure encore les relations entre les deux pays.", ja: "その条約は、数ヶ月続いた交渉の後に批准された。それは今も両国間の関係を構成している。" }
    ]
  },
  w24g3: {
    titleFr: "Récapitulatif : restriction et exception", titleJa: "総まとめ:制限と例外",
    explanationFr: "Révision : ne... que et sauf que restreignent une affirmation ou introduisent une réserve ; à moins que + subjonctif introduit une exception qui changerait l'issue annoncée.",
    explanationJa: "復習:ne...que と sauf que は主張を制限したり留保を導入し、à moins que + 接続法は発表された結果を変える例外を導入します。",
    patternFr: "ne...que / sauf que + [réserve] · à moins que + [subjonctif]",
    patternJa: "ne...que / sauf que + [留保]・à moins que + [接続法]",
    examples: [
      { fr: "Ce traitement n'est autorisé que sous conditions strictes, à moins que le comité n'en décide autrement.", ja: "委員会が別の決定をしない限り、この治療は厳しい条件下でしか認められない。" }
    ]
  },

  // ---- Semaine 25 : Prépositions et locutions prépositives avancées ----
  w25g1: {
    titleFr: "Au sein de, à l'égard de", titleJa: "au sein de, à l'égard de",
    explanationFr: "« Au sein de » signifie « à l'intérieur de » (un groupe, une organisation). « À l'égard de » signifie « envers, vis-à-vis de » et introduit une attitude ou un sentiment envers quelqu'un.",
    explanationJa: "« au sein de » は「〜の内部で」(集団、組織)を意味します。« à l'égard de » は「〜に対して」を意味し、誰かに対する態度や感情を導入します。",
    patternFr: "au sein de + [groupe] · à l'égard de + [personne/chose]",
    patternJa: "au sein de + [集団]・à l'égard de + [人/もの]",
    examples: [
      { fr: "Elle a beaucoup appris au sein de cette communauté accueillante.", ja: "彼女はこの温かい共同体の中で多くを学んだ。" },
      { fr: "Son attitude à l'égard des nouveaux arrivants a beaucoup évolué.", ja: "新しく来た人々に対する彼の態度は大きく変わった。" }
    ]
  },
  w25g2: {
    titleFr: "En dépit de, à travers", titleJa: "en dépit de, à travers",
    explanationFr: "« En dépit de » (= malgré, registre soutenu) introduit une opposition. « À travers » (= au moyen de, en parcourant) introduit un moyen ou une expérience qui traverse un processus.",
    explanationJa: "« en dépit de »(= malgré、格式ある表現)は対立を導入します。« à travers »(= 〜を通して、〜を経て)は手段や過程を経る経験を導入します。",
    patternFr: "en dépit de + [nom] · à travers + [nom/expérience]",
    patternJa: "en dépit de + [名詞]・à travers + [名詞/経験]",
    examples: [
      { fr: "En dépit des difficultés, le séjour a été extrêmement enrichissant.", ja: "困難にもかかわらず、その滞在は非常に有益だった。" },
      { fr: "À travers ce voyage, elle a découvert une autre façon de vivre.", ja: "この旅を通して、彼女は別の生き方を発見した。" }
    ]
  },
  w25g3: {
    titleFr: "Raconter une expérience interculturelle", titleJa: "異文化での経験を語る",
    explanationFr: "Pour raconter une expérience interculturelle avec précision, on combine les locutions prépositives avancées avec des verbes de perception nuancés (percevoir, ressentir, constater).",
    explanationJa: "異文化での経験を正確に語るには、高度な前置詞的表現をニュアンスのある知覚の動詞(感じ取る、感じる、認める)と組み合わせます。",
    patternFr: "à travers + [expérience], j'ai perçu / ressenti / constaté que...",
    patternJa: "à travers + [経験]、私は〜を感じ取った/感じた/認めた",
    examples: [
      { fr: "À travers cette rencontre, j'ai ressenti à quel point nos façons de penser diffèrent.", ja: "この出会いを通して、私たちの考え方がどれほど異なるかを感じた。" }
    ]
  },

  // ---- Semaine 26 : Nominalisation et style journalistique ----
  w26g1: {
    titleFr: "Transformer un verbe en nom (nominalisation)", titleJa: "動詞を名詞に変換する(名詞化)",
    explanationFr: "La nominalisation transforme une proposition verbale en groupe nominal (souvent introduit par le, la, l', les), permettant de condenser l'information, technique typique du style journalistique.",
    explanationJa: "名詞化は動詞的な文を(しばしばle, la, l', lesで導入される)名詞的なグループに変換し、報道の文体に典型的な、情報を簡潔にする技法です。",
    patternFr: "[verbe + complément] → [nom dérivé] + de + [complément]",
    patternJa: "[動詞+補語] → [派生名詞] + de + [補語]",
    examples: [
      { fr: "Le gouvernement a annoncé une réforme. → L'annonce d'une réforme par le gouvernement...", ja: "政府は改革を発表した。→ 政府による改革の発表..." },
      { fr: "Les prix augmentent rapidement. → La hausse rapide des prix...", ja: "価格が急速に上昇している。→ 価格の急速な上昇..." }
    ]
  },
  w26g2: {
    titleFr: "Le style journalistique condensé", titleJa: "簡潔な報道の文体",
    explanationFr: "Le style journalistique privilégie des phrases courtes, la nominalisation et les incises (selon..., d'après...) pour transmettre le maximum d'information dans un minimum d'espace.",
    explanationJa: "報道の文体は、最小の紙面で最大の情報を伝えるために、短い文、名詞化、そして挿入句(〜によれば)を好みます。",
    patternFr: "[nominalisation], selon / d'après + [source].",
    patternJa: "[名詞化]、〜によれば。",
    examples: [
      { fr: "L'adoption du texte, selon plusieurs sources, ne fait plus aucun doute.", ja: "複数の情報源によれば、その法文の採択はもはや疑いの余地がない。" }
    ]
  },
  w26g3: {
    titleFr: "Analyser une source avec esprit critique", titleJa: "批判的思考をもって情報源を分析する",
    explanationFr: "Pour analyser une source d'information, on combine nominalisation, verbes de prudence (il semblerait, selon toute vraisemblance) et vérification des faits pour éviter la désinformation.",
    explanationJa: "情報源を分析するには、名詞化、慎重さを示す動詞(〜のようだ、おそらく)、そして偽情報を避けるための事実確認を組み合わせます。",
    patternFr: "il semblerait que + [subjonctif] · selon toute vraisemblance, + [indicatif]",
    patternJa: "il semblerait que + [接続法]・おそらく、+ [直説法]",
    examples: [
      { fr: "Il semblerait que cette information n'ait jamais été vérifiée par une source indépendante.", ja: "この情報は独立した情報源によって確認されたことがないようだ。" }
    ]
  },

  // ---- Semaine 27 : Figures de style et ironie ----
  w27g1: {
    titleFr: "Identifier les principales figures de style", titleJa: "主な文体技法を識別する",
    explanationFr: "Métaphore (comparaison sans outil de comparaison), antithèse (opposition de deux idées), litote (dire moins pour suggérer plus) et euphémisme (adoucir une réalité dure) structurent de nombreux textes littéraires.",
    explanationJa: "隠喩(比較の道具を用いない比較)、対比法(2つの考えの対立)、緩叙法(多くを示唆するために少なく言う)、そして婉曲表現(厳しい現実を和らげる)は、多くの文学的文章を構成します。",
    patternFr: "métaphore / antithèse / litote / euphémisme (identification en contexte)",
    patternJa: "隠喩 / 対比法 / 緩叙法 / 婉曲表現(文脈における識別)",
    examples: [
      { fr: "« Va, je ne te hais point » est une litote célèbre signifiant « je t'aime ».", ja: "「行け、私はお前を憎んでいない」は「愛している」を意味する有名な緩叙法である。" }
    ]
  },
  w27g2: {
    titleFr: "Repérer l'ironie et le second degré", titleJa: "皮肉と裏の意味を見分ける",
    explanationFr: "L'ironie repose sur un décalage entre ce qui est dit et ce qui est réellement pensé. Elle se repère souvent grâce au contexte, à l'exagération ou à une contradiction implicite.",
    explanationJa: "皮肉は、言われていることと実際に考えられていることとのずれに基づいています。それはしばしば文脈、誇張、あるいは暗示的な矛盾によって見分けられます。",
    patternFr: "[affirmation littérale] ≠ [sens réel suggéré par le contexte]",
    patternJa: "[文字通りの主張] ≠ [文脈によって示唆される本当の意味]",
    examples: [
      { fr: "« Quelle belle journée ! » dit-il en sortant sous une pluie battante.", ja: "「なんて素晴らしい天気だ!」と彼は激しい雨の中に出ながら言った。" }
    ]
  },
  w27g3: {
    titleFr: "Commenter un style littéraire", titleJa: "文学的な文体について論評する",
    explanationFr: "Pour commenter un style, on décrit les procédés stylistiques identifiés (métaphore, ironie) et on explique leur effet sur le lecteur (souligner, renforcer, atténuer, suggérer).",
    explanationJa: "文体について論評するには、識別された文体的手法(隠喩、皮肉)を記述し、読者への効果(強調する、強める、和らげる、示唆する)を説明します。",
    patternFr: "cette [figure de style] souligne / renforce / suggère + [effet]",
    patternJa: "この[文体技法]は[効果]を強調する/強める/示唆する",
    examples: [
      { fr: "Cette antithèse souligne le contraste entre l'espoir du personnage et la réalité qui l'attend.", ja: "この対比法は登場人物の希望と彼を待つ現実との対比を強調している。" }
    ]
  },

  // ---- Semaine 28 : Bilan final ----
  w28g1: {
    titleFr: "Récapitulatif : locutions prépositives avancées", titleJa: "総まとめ:高度な前置詞的表現",
    explanationFr: "Révision : au sein de, à l'égard de, en dépit de et à travers permettent de nuancer un propos et de structurer un récit d'expérience interculturelle avec précision.",
    explanationJa: "復習:au sein de, à l'égard de, en dépit de, à travers は発言にニュアンスをつけ、異文化での経験の語りを正確に構成することを可能にします。",
    patternFr: "au sein de / à l'égard de / en dépit de / à travers + [nom]",
    patternJa: "au sein de / à l'égard de / en dépit de / à travers + [名詞]",
    examples: [
      { fr: "En dépit de son attitude réservée à l'égard des étrangers au début, il s'est vite intégré au sein du groupe.", ja: "最初は外国人に対して控えめな態度をとっていたにもかかわらず、彼はすぐにグループの中に溶け込んだ。" }
    ]
  },
  w28g2: {
    titleFr: "Récapitulatif : nominalisation et style journalistique", titleJa: "総まとめ:名詞化と報道の文体",
    explanationFr: "Révision : la nominalisation condense l'information (verbe → nom) et structure le style journalistique, souvent complété par des incises de source (selon, d'après) pour rester objectif.",
    explanationJa: "復習:名詞化は情報を簡潔にし(動詞→名詞)、報道の文体を構成し、客観性を保つために出典の挿入句(〜によれば)によってしばしば補われます。",
    patternFr: "[nominalisation], selon + [source], + [indicatif]",
    patternJa: "[名詞化]、〜によれば、+ [直説法]",
    examples: [
      { fr: "La publication de ces résultats, selon les chercheurs, confirme les hypothèses initiales.", ja: "研究者によれば、これらの結果の発表は当初の仮説を裏付けている。" }
    ]
  },
  w28g3: {
    titleFr: "Récapitulatif final : figures de style et synthèse du programme", titleJa: "最終総まとめ:文体技法とプログラムの総括",
    explanationFr: "Révision finale : les figures de style (métaphore, ironie) enrichissent un texte, et leur analyse mobilise l'ensemble des structures avancées vues durant le programme (concession, discours rapporté, subjonctif passé, restriction).",
    explanationJa: "最終復習:文体技法(隠喩、皮肉)は文章を豊かにし、その分析はプログラムを通して学んだ高度な構造すべて(譲歩、間接話法、接続法過去、制限)を動員します。",
    patternFr: "[figure de style] + [structure avancée] → analyse complète",
    patternJa: "[文体技法] + [高度な構造] → 完全な分析",
    examples: [
      { fr: "Bien que l'auteur use d'une ironie mordante, ce dont il parle en réalité, c'est de sa propre nostalgie.", ja: "作者は鋭い皮肉を用いているにもかかわらず、彼が実際に語っていることは、自分自身の郷愁である。" }
    ]
  }
};

// --------------------------------------------------------
// Lecture — 3 textes par semaine + 1 texte de synthèse hebdomadaire
// (les synthèses des semaines 4 et 8 sont des bilans mensuels, plus longs)
// --------------------------------------------------------
const READING_PASSAGES = {
  // ---- Semaine 1 ----
  w1r1: {
    titleFr: "Un entretien d'embauche", titleJa: "採用面接",
    textFr: "— Bonjour madame, merci d'être venue. Pourriez-vous vous présenter en quelques mots ? — Bonjour, je m'appelle Sophie Martin. Je travaille depuis cinq ans dans le marketing digital. Je suis quelqu'un d'autonome et je fais toujours preuve de rigueur dans mon travail. — Quel serait, selon vous, votre principal point fort ? — Je dirais ma capacité à gérer plusieurs projets en même temps, sans jamais perdre de vue les délais. — Et un point faible ? — J'aurais tendance à trop m'investir, au point d'oublier parfois de prendre du recul. — Pourquoi voudriez-vous quitter votre poste actuel ? — J'aimerais relever de nouveaux défis, et ce poste correspondrait parfaitement à mes compétences. — Merci beaucoup. Nous vous recontacterons dans la semaine.",
    textJa: "— こんにちは、お越しいただきありがとうございます。簡単に自己紹介していただけますか?— こんにちは、ソフィー・マルタンと申します。5年間デジタルマーケティングの分野で働いています。私は自主的な人間で、仕事において常に厳密さを示しています。— あなたにとって、最大の強みは何だと思いますか?— 複数のプロジェクトを同時に管理する能力だと思います。締め切りを見失うことは決してありません。— 弱みは?— つい仕事に入りすぎてしまい、時には一歩引くことを忘れてしまう傾向があります。— なぜ現在の職を辞めたいのですか?— 新しい挑戦に取り組みたいと思っており、この職は私の能力に完璧に合っていると思います。— どうもありがとうございました。今週中にご連絡いたします。",
    questions: [
      { questionFr: "Depuis combien de temps Sophie travaille-t-elle dans le marketing digital ?", questionJa: "ソフィーはデジタルマーケティングで何年働いていますか?", options: ["trois ans", "cinq ans", "dix ans", "un an"], correctAnswer: "cinq ans" },
      { questionFr: "Quel est le point fort mentionné par Sophie ?", questionJa: "ソフィーが挙げた強みは?", options: ["la créativité", "la gestion de plusieurs projets", "la négociation", "la ponctualité"], correctAnswer: "la gestion de plusieurs projets" },
      { questionFr: "Quelle expression Sophie utilise-t-elle pour parler de son point faible ?", questionJa: "弱みについて話すときソフィーが使う表現は?", options: ["j'aurais tendance à", "je voudrais que", "il faudrait que", "je doute que"], correctAnswer: "j'aurais tendance à" }
    ]
  },
  w1r2: {
    titleFr: "Le télétravail : avantages et inconvénients", titleJa: "テレワーク:利点と欠点",
    textFr: "Depuis quelques années, le télétravail s'est largement développé en France. De nombreux employés apprécieraient de pouvoir travailler depuis chez eux, au moins quelques jours par semaine. Cela leur permettrait d'économiser du temps de transport et de mieux gérer leur équilibre entre vie professionnelle et vie personnelle. Cependant, le télétravail présente aussi des inconvénients. Certains salariés se sentiraient isolés, loin de leurs collègues et de l'ambiance du bureau. Il serait aussi plus difficile de séparer clairement les moments de travail et les moments de repos. Les entreprises devraient donc trouver un juste équilibre. Il faudrait, par exemple, proposer deux ou trois jours de télétravail par semaine, tout en gardant des journées au bureau pour maintenir le lien avec l'équipe. Pourriez-vous imaginer travailler entièrement à distance ?",
    textJa: "数年前から、フランスではテレワークが大きく発展しています。多くの従業員は、少なくとも週に数日は自宅で働けることを望んでいるでしょう。それによって通勤時間を節約し、仕事と私生活のバランスをよりよく管理できるでしょう。しかし、テレワークには欠点もあります。一部の従業員は同僚やオフィスの雰囲気から離れて孤独を感じるかもしれません。仕事の時間と休息の時間を明確に分けることも難しくなるでしょう。そのため、企業は適切なバランスを見つける必要があるでしょう。例えば、週に2〜3日のテレワークを提案しつつ、チームとの繋がりを保つためにオフィスでの勤務日も維持すべきでしょう。あなたは完全にリモートで働くことを想像できますか?",
    questions: [
      { questionFr: "Que permettrait le télétravail selon le texte ?", questionJa: "テキストによるとテレワークは何を可能にするか?", options: ["d'économiser du temps de transport", "d'augmenter le salaire", "de voyager plus souvent", "de changer d'entreprise"], correctAnswer: "d'économiser du temps de transport" },
      { questionFr: "Quel inconvénient du télétravail est mentionné ?", questionJa: "テレワークのどの欠点が挙げられているか?", options: ["le coût élevé", "l'isolement", "la fatigue physique", "le manque de matériel"], correctAnswer: "l'isolement" },
      { questionFr: "Quelle solution le texte propose-t-il ?", questionJa: "テキストが提案する解決策は?", options: ["interdire le télétravail", "télétravailler tous les jours", "combiner télétravail et jours au bureau", "changer de métier"], correctAnswer: "combiner télétravail et jours au bureau" }
    ]
  },
  w1r3: {
    titleFr: "Une réunion d'équipe", titleJa: "チーム会議",
    textFr: "— Bonjour à tous, merci d'être là. Nous devons discuter du nouveau projet avant la fin de la semaine. Léa, pourrais-tu nous présenter l'avancement du dossier ? — Bien sûr. Nous avons atteint la moitié de nos objectifs, mais il resterait encore beaucoup à faire sur la partie technique. — Il faudrait peut-être demander de l'aide à l'équipe informatique. Qu'en pensez-vous ? — Ce serait une bonne idée. Cela nous ferait gagner du temps. — Parfait. Karim, pourrais-tu contacter l'équipe informatique dès aujourd'hui ? — Oui, je m'en occupe. — Merci à tous pour votre engagement. Je pense que nous pourrions finir ce projet avant le délai si nous restons organisés.",
    textJa: "— 皆さん、こんにちは。お集まりいただきありがとうございます。今週末までに新しいプロジェクトについて話し合う必要があります。レア、案件の進捗を教えてもらえますか?— もちろんです。目標の半分は達成しましたが、技術面についてはまだやるべきことが多く残っています。— 情報システム部門に助けを求めるべきかもしれません。どう思いますか?— それは良い考えですね。時間の節約になるでしょう。— 完璧です。カリム、今日中に情報システム部門に連絡してもらえますか?— はい、担当します。— 皆さんのご協力に感謝します。整理して取り組めば、締め切り前にこのプロジェクトを終えられると思います。",
    questions: [
      { questionFr: "Quelle est la proportion des objectifs déjà atteints ?", questionJa: "既に達成された目標の割合は?", options: ["un quart", "la moitié", "tous", "aucun"], correctAnswer: "la moitié" },
      { questionFr: "Qui doit contacter l'équipe informatique ?", questionJa: "情報システム部門に連絡すべきなのは誰?", options: ["Léa", "Karim", "le chef d'équipe", "tout le monde"], correctAnswer: "Karim" },
      { questionFr: "Quelle condition est posée pour finir le projet à temps ?", questionJa: "プロジェクトを時間内に終えるための条件は?", options: ["rester organisés", "travailler le week-end", "embaucher plus de personnes", "réduire les objectifs"], correctAnswer: "rester organisés" }
    ]
  },
  w1rr: {
    titleFr: "Bilan de la semaine 1 : la vie professionnelle", titleJa: "第1週の総まとめ:仕事の世界",
    textFr: "Cette semaine, Julien a vécu plusieurs changements dans sa vie professionnelle. Il aurait aimé garder son poste actuel, mais son entreprise traversait une période difficile. Lors de son entretien dans une nouvelle société, on lui a demandé quel serait son principal point fort. Il a répondu qu'il était rigoureux et autonome, et qu'il ferait toujours preuve d'engagement envers son équipe. Le recruteur lui a alors demandé s'il accepterait de travailler en télétravail deux jours par semaine. Julien a répondu que cela lui conviendrait très bien, car il pourrait ainsi mieux gérer son équilibre entre vie professionnelle et vie personnelle. Après l'entretien, il a rejoint une réunion avec son ancienne équipe. Ses collègues lui ont dit qu'ils regretteraient son départ, mais qu'ils comprenaient sa décision. Julien leur a expliqué qu'il négocierait son contrat dans les prochains jours, et qu'il espérait garder contact avec eux malgré son changement de poste.",
    textJa: "今週、ジュリアンは仕事の面でいくつかの変化を経験した。彼は現在の職を続けたいと思っていたが、彼の会社は厳しい時期を迎えていた。新しい会社での面接では、最大の強みは何かと聞かれた。彼は厳密で自主的であり、チームへの熱意を常に示すだろうと答えた。すると採用担当者は、週に2日テレワークをすることを受け入れられるか尋ねた。ジュリアンは、それは自分にとても合っている、仕事と私生活のバランスをよりよく管理できるようになるだろうと答えた。面接の後、彼は以前のチームとの会議に参加した。同僚たちは、彼がいなくなるのは残念だが、彼の決断を理解すると言った。ジュリアンは、数日以内に契約を交渉すると説明し、職を変えても彼らと連絡を取り続けたいと望んでいると言った。",
    questions: [
      { questionFr: "Pourquoi Julien cherche-t-il un nouveau poste ?", questionJa: "ジュリアンが新しい職を探している理由は?", options: ["il n'aime pas son travail", "son entreprise traverse une période difficile", "il veut voyager", "il a été licencié"], correctAnswer: "son entreprise traverse une période difficile" },
      { questionFr: "Que répond Julien à propos de son point fort ?", questionJa: "強みについてジュリアンは何と答えたか?", options: ["il est créatif", "il est rigoureux et autonome", "il est patient", "il est bilingue"], correctAnswer: "il est rigoureux et autonome" },
      { questionFr: "Combien de jours de télétravail sont proposés ?", questionJa: "何日間のテレワークが提案されているか?", options: ["un jour", "deux jours", "trois jours", "cinq jours"], correctAnswer: "deux jours" },
      { questionFr: "Que ressentent les collègues de Julien à propos de son départ ?", questionJa: "ジュリアンの退職について同僚たちはどう感じているか?", options: ["ils sont indifférents", "ils sont contents", "ils regretteraient son départ", "ils sont en colère"], correctAnswer: "ils regretteraient son départ" }
    ]
  },

  // ---- Semaine 2 ----
  w2r1: {
    titleFr: "Faut-il interdire les téléphones à l'école ?", titleJa: "学校で携帯電話を禁止すべきか?",
    textFr: "Le débat sur l'interdiction des téléphones portables à l'école continue d'animer les discussions en France. Certains parents pensent qu'il est nécessaire que les élèves soient déconnectés pendant les cours pour mieux se concentrer. Ils doutent que les téléphones apportent un réel bénéfice pédagogique. D'autres, en revanche, estiment qu'il serait exagéré d'interdire complètement ces outils, car ils peuvent être utiles pour certaines activités éducatives. Il est important que les enseignants gardent un droit de regard sur leur usage en classe. Cependant, la plupart des écoles ont déjà mis en place une règle stricte : les téléphones doivent rester éteints et rangés durant la journée. Certains professeurs souhaitent que cette règle soit appliquée dans tous les établissements du pays, malgré les réticences de certains élèves.",
    textJa: "学校での携帯電話禁止に関する議論は、フランスで今も活発に続いている。一部の親は、生徒が授業中はネットから切り離され、より集中できることが必要だと考えている。彼らは携帯電話が本当に教育的な利益をもたらすとは思っていない。一方で、他の人々は、これらの道具は一部の教育活動に役立つことがあるため、完全に禁止するのは行き過ぎだと考えている。教師が教室での使用について監督する権利を持つことが重要である。しかし、ほとんどの学校ではすでに厳格な規則が導入されている:携帯電話は一日中電源を切ってしまっておかなければならない。一部の教師は、生徒たちの抵抗にもかかわらず、この規則が国内のすべての学校で適用されることを望んでいる。",
    questions: [
      { questionFr: "Pourquoi certains parents veulent-ils interdire les téléphones ?", questionJa: "一部の親が携帯電話の禁止を望む理由は?", options: ["pour économiser de l'argent", "pour que les élèves se concentrent mieux", "pour protéger les téléphones", "pour punir les élèves"], correctAnswer: "pour que les élèves se concentrent mieux" },
      { questionFr: "Que pensent certaines personnes des téléphones en classe ?", questionJa: "一部の人々は教室での携帯電話についてどう考えているか?", options: ["ils sont totalement inutiles", "ils peuvent être utiles pour certaines activités", "ils doivent être vendus", "ils sont interdits partout dans le monde"], correctAnswer: "ils peuvent être utiles pour certaines activités" },
      { questionFr: "Quelle règle est déjà appliquée dans la plupart des écoles ?", questionJa: "ほとんどの学校で既に適用されている規則は?", options: ["les téléphones doivent être éteints et rangés", "les téléphones sont autorisés librement", "seuls les professeurs ont un téléphone", "les téléphones sont vendus à l'école"], correctAnswer: "les téléphones doivent être éteints et rangés" }
    ]
  },
  w2r2: {
    titleFr: "Les réseaux sociaux : pour ou contre ?", titleJa: "ソーシャルネットワーク:賛成か反対か?",
    textFr: "Les réseaux sociaux suscitent des avis très partagés. Certains estiment qu'ils permettent de rester en contact avec des amis éloignés et qu'il est essentiel qu'une entreprise soit présente en ligne pour se faire connaître. D'autres redoutent que ces plateformes n'aient un impact négatif sur la santé mentale, en particulier chez les adolescents. Il semble que le temps passé sur les écrans continue d'augmenter chaque année. Beaucoup de spécialistes recommandent qu'on limite ce temps, sans pour autant rejeter totalement ces outils. Après tout, il n'en demeure pas moins que les réseaux sociaux ont permis à de nombreuses causes de gagner en visibilité, qu'il s'agisse de l'environnement, de la justice sociale ou de la culture. La solution résiderait donc dans un usage équilibré plutôt que dans une interdiction totale.",
    textJa: "ソーシャルネットワークは非常に分かれた意見を引き起こしている。一部の人々は、遠くにいる友人と連絡を取り続けられると考え、企業が知名度を上げるためにオンラインで存在することが不可欠だと考えている。他の人々は、これらのプラットフォームが特に若者の精神的健康に悪影響を与えるのではないかと恐れている。画面を見る時間は年々増加しているようだ。多くの専門家は、これらの道具を完全に拒否することなく、その時間を制限することを勧めている。結局、ソーシャルネットワークは、環境、社会正義、文化など多くの活動が可視性を得ることを可能にしたという事実は変わらない。解決策は、完全な禁止ではなく、バランスの取れた使い方にあるだろう。",
    questions: [
      { questionFr: "Que craignent certaines personnes concernant les réseaux sociaux ?", questionJa: "一部の人々がソーシャルネットワークについて恐れていることは?", options: ["un impact négatif sur la santé mentale", "une baisse des ventes", "une perte de temps au travail uniquement", "un manque d'internet"], correctAnswer: "un impact négatif sur la santé mentale" },
      { questionFr: "Que recommandent de nombreux spécialistes ?", questionJa: "多くの専門家が勧めていることは?", options: ["interdire totalement les réseaux sociaux", "limiter le temps d'écran", "utiliser les réseaux sociaux sans limite", "supprimer tous les comptes"], correctAnswer: "limiter le temps d'écran" },
      { questionFr: "Quel est l'avantage des réseaux sociaux mentionné dans le texte ?", questionJa: "テキストで触れられているソーシャルネットワークの利点は?", options: ["ils rendent riche", "ils donnent de la visibilité à des causes", "ils remplacent l'école", "ils sont gratuits"], correctAnswer: "ils donnent de la visibilité à des causes" }
    ]
  },
  w2r3: {
    titleFr: "Le télétravail et l'environnement", titleJa: "テレワークと環境",
    textFr: "Il est intéressant de noter que le télétravail pourrait avoir un impact positif sur l'environnement. En effet, moins de déplacements signifie moins d'émissions de gaz à effet de serre. Certains chercheurs pensent que cette pratique devrait être encouragée par les gouvernements, à condition qu'elle soit bien encadrée. Toutefois, il est possible que cet effet positif soit limité par une augmentation de la consommation d'énergie à domicile. Il faudrait donc que les entreprises et les employés adoptent des comportements responsables, comme l'utilisation d'appareils économes en énergie. Beaucoup doutent cependant que le télétravail puisse, à lui seul, résoudre la crise climatique. Il ne s'agit là que d'une pièce du puzzle parmi de nombreuses autres solutions nécessaires.",
    textJa: "テレワークは環境に良い影響を与える可能性があることは興味深い。実際、移動が減ることは温室効果ガスの排出量が減ることを意味する。一部の研究者は、この慣行がうまく管理されることを条件に、政府によって奨励されるべきだと考えている。しかし、この良い影響は自宅でのエネルギー消費の増加によって限定される可能性がある。したがって、企業と従業員は、省エネ機器の使用など、責任ある行動を取る必要があるだろう。しかし、多くの人は、テレワークだけで気候危機を解決できるとは思っていない。それは、必要な多くの解決策の中の一つのピースに過ぎない。",
    questions: [
      { questionFr: "Quel impact positif le télétravail pourrait-il avoir ?", questionJa: "テレワークがもたらしうる良い影響は?", options: ["plus d'emplois", "moins d'émissions de gaz à effet de serre", "plus de voyages", "plus de bureaux"], correctAnswer: "moins d'émissions de gaz à effet de serre" },
      { questionFr: "Quel risque limiterait cet effet positif ?", questionJa: "この良い影響を限定するリスクは?", options: ["une augmentation de la consommation d'énergie à domicile", "une baisse du salaire", "un manque de personnel", "une hausse des impôts"], correctAnswer: "une augmentation de la consommation d'énergie à domicile" },
      { questionFr: "Que pensent beaucoup de gens du télétravail seul ?", questionJa: "テレワーク単独について多くの人はどう考えているか?", options: ["il résoudra tout seul la crise climatique", "il ne résoudra pas seul la crise climatique", "il est inutile", "il est dangereux"], correctAnswer: "il ne résoudra pas seul la crise climatique" }
    ]
  },
  w2rr: {
    titleFr: "Bilan de la semaine 2 : opinions et débats", titleJa: "第2週の総まとめ:意見とディベート",
    textFr: "Cette semaine, la classe de français a organisé un débat sur les grands enjeux de société. Le professeur souhaitait que chaque élève exprime son opinion avec des arguments solides. Un premier groupe pensait qu'il fallait interdire les téléphones portables à l'école, car ils doutaient que ces outils apportent un vrai bénéfice pédagogique. Un deuxième groupe s'opposait à cette idée : il leur semblait exagéré d'interdire complètement un outil qui pouvait, dans certains cas, être utile. La discussion s'est ensuite tournée vers les réseaux sociaux. Certains élèves étaient convaincus que ces plateformes avaient permis à des causes importantes de gagner en visibilité ; d'autres redoutaient que leur usage excessif ne nuise à la santé mentale des jeunes. Enfin, le débat a porté sur le télétravail et l'environnement. Il n'en demeure pas moins, ont conclu les élèves, que chaque solution comporte des avantages et des limites, et qu'il est nécessaire de garder un esprit nuancé face à ces questions complexes. Le professeur a félicité la classe pour la qualité de ses arguments, tout en rappelant qu'il fallait toujours utiliser des connecteurs logiques pour structurer un raisonnement clair.",
    textJa: "今週、フランス語の授業では社会の大きな課題についてディベートが行われた。教師は各生徒が説得力のある論拠を持って自分の意見を表現することを望んでいた。第一のグループは、これらの道具が本当に教育的な利益をもたらすとは思えないため、学校での携帯電話を禁止すべきだと考えていた。第二のグループはこの考えに反対だった:場合によっては役立つ道具を完全に禁止するのは行き過ぎだと思われた。議論はその後ソーシャルネットワークに移った。一部の生徒は、これらのプラットフォームが重要な活動の可視性を高めることを可能にしたと確信していた。他の生徒は、過度な使用が若者の精神的健康を害するのではないかと恐れていた。最後に、議論はテレワークと環境に及んだ。生徒たちが結論づけたように、それぞれの解決策には利点と限界があり、こうした複雑な問題に対してはバランスの取れた視点を持つ必要があるという事実は変わらない。教師はクラスの論拠の質を称賛し、明確な論理を組み立てるためには常に論理的な接続語を使うべきだと改めて伝えた。",
    questions: [
      { questionFr: "Quel était le sujet du premier groupe ?", questionJa: "第一グループのテーマは?", options: ["les réseaux sociaux", "les téléphones portables à l'école", "le télétravail", "le climat"], correctAnswer: "les téléphones portables à l'école" },
      { questionFr: "Pourquoi le deuxième groupe s'opposait-il à l'interdiction totale ?", questionJa: "第二グループが完全禁止に反対した理由は?", options: ["les téléphones sont trop chers", "l'outil peut être utile dans certains cas", "les élèves n'ont pas de téléphone", "le professeur l'a interdit"], correctAnswer: "l'outil peut être utile dans certains cas" },
      { questionFr: "Que redoutaient certains élèves à propos des réseaux sociaux ?", questionJa: "一部の生徒がソーシャルネットワークについて恐れていたことは?", options: ["un coût trop élevé", "un impact négatif sur la santé mentale", "une interdiction gouvernementale", "une perte d'internet"], correctAnswer: "un impact négatif sur la santé mentale" },
      { questionFr: "Que devait toujours faire la classe selon le professeur ?", questionJa: "教師によるとクラスが常にすべきことは?", options: ["parler vite", "utiliser des connecteurs logiques", "écrire en anglais", "éviter les débats"], correctAnswer: "utiliser des connecteurs logiques" }
    ]
  },

  // ---- Semaine 3 ----
  w3r1: {
    titleFr: "Un voyage inoubliable", titleJa: "忘れられない旅",
    textFr: "L'année dernière, j'avais décidé de partir seule au Portugal, un pays que je n'avais jamais visité. Avant mon départ, j'avais préparé un itinéraire précis, mais dès le premier jour, tout a changé. J'avais réservé un hôtel dans le centre de Lisbonne, mais celui-ci avait fermé quelques semaines auparavant sans que je le sache. J'ai donc dû trouver un autre hébergement en urgence. Cet imprévu m'a permis de découvrir un petit quartier que je n'aurais jamais visité autrement. J'y ai rencontré des habitants charmants qui m'avaient invitée à goûter des spécialités locales. Ce voyage, malgré ses complications, reste l'un de mes souvenirs les plus marquants.",
    textJa: "去年、私は今まで訪れたことのなかったポルトガルへ一人で行くことを決めた。出発前に詳細な旅程を準備していたが、初日からすべてが変わった。リスボンの中心部にホテルを予約していたが、そのホテルは私が知らないうちに数週間前に閉店していた。そこで急いで別の宿泊先を見つけなければならなかった。この予期せぬ出来事のおかげで、そうでなければ決して訪れなかったであろう小さな地区を発見することができた。そこで魅力的な地元の人々に出会い、彼らは私を地元の名物料理を試すために招待してくれた。この旅は、いろいろな複雑な出来事があったにもかかわらず、私の最も印象深い思い出の一つとして残っている。",
    questions: [
      { questionFr: "Pourquoi la narratrice a-t-elle dû changer d'hébergement ?", questionJa: "語り手が宿泊先を変えなければならなかった理由は?", options: ["l'hôtel était trop cher", "l'hôtel avait fermé", "elle a perdu sa réservation", "l'hôtel était complet"], correctAnswer: "l'hôtel avait fermé" },
      { questionFr: "Qu'est-ce que cet imprévu lui a permis de faire ?", questionJa: "この予期せぬ出来事が可能にしたことは?", options: ["rentrer plus tôt", "découvrir un nouveau quartier", "perdre son passeport", "annuler le voyage"], correctAnswer: "découvrir un nouveau quartier" },
      { questionFr: "Quel temps verbal exprime une action antérieure dans ce texte (« j'avais réservé ») ?", questionJa: "この文中で過去の中でのさらに前の出来事を表す時制(« j'avais réservé »)は?", options: ["le passé composé", "le plus-que-parfait", "le futur simple", "le subjonctif"], correctAnswer: "le plus-que-parfait" }
    ]
  },
  w3r2: {
    titleFr: "Extrait littéraire : le voyageur", titleJa: "文学作品からの抜粋:旅人",
    textFr: "Le voyageur arriva au village alors que la nuit tombait. Il regarda autour de lui et vit une petite auberge éclairée par une faible lumière. Il s'approcha lentement et frappa à la porte. Une vieille femme lui ouvrit et l'invita à entrer sans poser de questions. Il s'assit près du feu et raconta qu'il avait marché pendant trois jours sans croiser personne. La femme l'écouta attentivement, puis lui offrit un bol de soupe chaude. Le voyageur la remercia chaleureusement et, pour la première fois depuis longtemps, se sentit enfin en sécurité.",
    textJa: "旅人は夜が訪れる頃、村に到着した。彼は周りを見回し、弱い光に照らされた小さな宿を見つけた。彼はゆっくりと近づき、ドアを叩いた。老婦人がドアを開け、何も聞かずに彼を招き入れた。彼は火のそばに座り、誰にも会わずに3日間歩いてきたことを語った。女性は熱心に聞き、それから彼に温かいスープを一杯提供した。旅人は心から感謝し、長い間で初めて、ついに安心を感じた。",
    questions: [
      { questionFr: "Quel mot du texte est au passé simple ?", questionJa: "この文中で単純過去の動詞は?", options: ["racontait", "arriva", "avait marché", "était"], correctAnswer: "arriva" },
      { questionFr: "Qu'a fait la vieille femme quand elle a ouvert la porte ?", questionJa: "老婦人がドアを開けたときにしたことは?", options: ["elle a posé beaucoup de questions", "elle a fermé la porte", "elle l'a invité à entrer", "elle a appelé la police"], correctAnswer: "elle l'a invité à entrer" },
      { questionFr: "Depuis combien de temps le voyageur marchait-il ?", questionJa: "旅人はどれくらいの間歩いていたか?", options: ["un jour", "trois jours", "une semaine", "un mois"], correctAnswer: "trois jours" }
    ]
  },
  w3r3: {
    titleFr: "Une fête traditionnelle : la Chandeleur", titleJa: "伝統的な祭り:シャンドルール(クレープの日)",
    textFr: "Chaque année, début février, les Français célèbrent la Chandeleur en préparant des crêpes en famille. Cette coutume remonterait à plusieurs siècles et serait liée à d'anciennes traditions agricoles. Selon un dicton populaire, il faudrait faire sauter la crêpe dans la poêle en tenant une pièce de monnaie dans l'autre main, pour attirer la prospérité toute l'année. Autrefois, cette fête avait une dimension religieuse importante, mais elle est aujourd'hui devenue une tradition surtout familiale et conviviale. Dans certaines régions, on organise même des concours de la meilleure crêpe. Cette fête illustre bien comment le patrimoine gastronomique français continue de vivre à travers des gestes simples transmis de génération en génération.",
    textJa: "毎年2月初め、フランス人は家族でクレープを作ってシャンドルールを祝う。この習慣は数世紀前に遡り、古い農業の伝統に関係していると言われている。よく知られたことわざによると、片手にコインを持ちながらフライパンでクレープをひっくり返すと、一年中繁栄を引き寄せるとされている。かつてこの祭りには重要な宗教的側面があったが、今では主に家族的で和やかな伝統になっている。一部の地域では、最高のクレープを決めるコンテストまで開催される。この祭りは、フランスの食文化遺産が世代を超えて伝わる簡単な動作を通じて生き続けていることをよく表している。",
    questions: [
      { questionFr: "Que préparent les Français pour la Chandeleur ?", questionJa: "シャンドルールのためにフランス人が作るものは?", options: ["des gâteaux", "des crêpes", "des tartes", "du pain"], correctAnswer: "des crêpes" },
      { questionFr: "Que faut-il tenir dans l'autre main selon le dicton ?", questionJa: "ことわざによると、もう片方の手に持つべきものは?", options: ["une pièce de monnaie", "un livre", "une fleur", "une bougie"], correctAnswer: "une pièce de monnaie" },
      { questionFr: "Quelle dimension avait autrefois cette fête ?", questionJa: "かつてこの祭りが持っていた側面は?", options: ["sportive", "religieuse", "politique", "scientifique"], correctAnswer: "religieuse" }
    ]
  },
  w3rr: {
    titleFr: "Bilan de la semaine 3 : voyages et culture", titleJa: "第3週の総まとめ:旅行と文化",
    textFr: "Après son voyage au Portugal, Aya décida de raconter son expérience à ses amis autour d'un repas. Elle leur expliqua qu'elle avait réservé un hôtel avant de partir, mais que celui-ci avait fermé sans qu'elle en soit informée. Grâce à cet imprévu, elle avait découvert un quartier authentique et rencontré des habitants chaleureux. Ses amis, fascinés par ce récit, lui demandèrent si elle avait ressenti un choc culturel. Elle répondit qu'elle s'était sentie dépaysée les premiers jours, mais que cette sensation avait rapidement disparu grâce à la gentillesse des gens qu'elle avait rencontrés. L'un de ses amis, passionné de littérature, lui parla alors d'un roman qu'il venait de lire, où le narrateur vivait une aventure similaire : un voyageur qui arriva un soir dans un village inconnu et qui fut accueilli par une inconnue. Aya trouva la comparaison amusante. Elle ajouta enfin qu'elle avait particulièrement aimé découvrir les traditions locales, comme certaines fêtes régionales qui remonteraient à plusieurs siècles. Selon elle, s'imprégner d'une culture reste la meilleure façon d'élargir son horizon.",
    textJa: "ポルトガルへの旅の後、アヤは友人たちと食事をしながらその経験を語ることにした。彼女は出発前にホテルを予約していたが、そのホテルは彼女が知らないうちに閉店していたと説明した。この予期せぬ出来事のおかげで、彼女は本物の地区を発見し、心温かい住民たちに出会った。この話に魅了された友人たちは、文化的衝撃を感じたか彼女に尋ねた。彼女は最初の数日は異国情緒を感じたが、出会った人々の親切さのおかげでその感覚はすぐに消えたと答えた。文学好きの友人の一人は、最近読んだ小説の話をした。その小説では、語り手が似たような経験をしていた:ある晩知らない村に着いた旅人が、見知らぬ女性に迎えられるという話だった。アヤはその比較を面白いと思った。最後に彼女は、数世紀前に遡るとされる地方の祭りなど、地元の伝統を発見することが特に好きだったと付け加えた。彼女によれば、文化に浸ることは視野を広げる最良の方法である。",
    questions: [
      { questionFr: "Pourquoi Aya a-t-elle dû changer d'hôtel ?", questionJa: "アヤがホテルを変えなければならなかった理由は?", options: ["l'hôtel était trop cher", "l'hôtel avait fermé", "elle a changé d'avis", "l'hôtel était loin"], correctAnswer: "l'hôtel avait fermé" },
      { questionFr: "Comment Aya s'est-elle sentie les premiers jours ?", questionJa: "最初の数日、アヤはどう感じたか?", options: ["très à l'aise", "dépaysée", "malade", "en colère"], correctAnswer: "dépaysée" },
      { questionFr: "De quoi parle le roman mentionné par l'ami d'Aya ?", questionJa: "アヤの友人が話した小説の内容は?", options: ["un voyageur accueilli dans un village", "une histoire d'amour", "un match de sport", "un procès"], correctAnswer: "un voyageur accueilli dans un village" },
      { questionFr: "Que pense Aya de s'imprégner d'une culture ?", questionJa: "文化に浸ることについてアヤはどう思っているか?", options: ["c'est inutile", "c'est la meilleure façon d'élargir son horizon", "c'est trop fatigant", "c'est impossible"], correctAnswer: "c'est la meilleure façon d'élargir son horizon" }
    ]
  },

  // ---- Semaine 4 ----
  w4r1: {
    titleFr: "Le climat : un défi mondial", titleJa: "気候:世界的な課題",
    textFr: "Le réchauffement climatique est étudié par des scientifiques du monde entier depuis plusieurs décennies. De nombreuses mesures ont été prises par les gouvernements pour réduire les émissions de gaz à effet de serre. Des accords internationaux ont été signés, comme l'Accord de Paris, ratifié par presque tous les pays du monde. Cependant, ces engagements ne sont pas toujours respectés. Dans certains pays, la biodiversité continue d'être menacée par la déforestation et la pollution. Des solutions sont proposées par des chercheurs, notamment le développement des énergies renouvelables. Il est urgent que des actions concrètes soient mises en place rapidement, car les conséquences du réchauffement sont déjà observées : sécheresses, inondations et catastrophes naturelles plus fréquentes.",
    textJa: "気候の温暖化は数十年前から世界中の科学者によって研究されている。温室効果ガスの排出を減らすために、政府によって多くの対策が取られてきた。パリ協定のような国際協定が締結され、世界のほぼすべての国によって批准された。しかし、これらの約束は常に守られているわけではない。一部の国では、生物多様性が森林破壊と汚染によって脅かされ続けている。研究者たちによって解決策が提案されており、特に再生可能エネルギーの開発が挙げられる。温暖化の影響、干ばつ、洪水、自然災害の増加は既に観察されているため、具体的な行動が迅速に実行されることが急務である。",
    questions: [
      { questionFr: "Qu'est-ce qui a été signé par presque tous les pays du monde ?", questionJa: "世界のほぼすべての国によって締結されたものは?", options: ["l'Accord de Paris", "une loi nationale", "un traité commercial", "une charte locale"], correctAnswer: "l'Accord de Paris" },
      { questionFr: "Qu'est-ce qui menace la biodiversité selon le texte ?", questionJa: "テキストによると生物多様性を脅かすものは?", options: ["la déforestation et la pollution", "le tourisme", "l'agriculture biologique", "les énergies renouvelables"], correctAnswer: "la déforestation et la pollution" },
      { questionFr: "Quelles conséquences du réchauffement sont déjà observées ?", questionJa: "既に観察されている温暖化の影響は?", options: ["plus de neige", "sécheresses et inondations", "moins de vent", "plus de forêts"], correctAnswer: "sécheresses et inondations" }
    ]
  },
  w4r2: {
    titleFr: "Le recyclage en France", titleJa: "フランスにおけるリサイクル",
    textFr: "Le tri des déchets est pratiqué par la majorité des foyers français depuis les années 1990. Chaque année, des tonnes de verre, de papier et de plastique sont collectées et traitées par des usines spécialisées. Le gaspillage alimentaire, quant à lui, est combattu par de nouvelles lois qui obligent les supermarchés à donner leurs invendus à des associations. De plus en plus de produits sont désormais vendus en vrac, ce qui réduit les emballages inutiles. Malgré ces progrès, il faudrait que les citoyens réduisent encore davantage leur consommation pour préserver les ressources naturelles. Certains experts estiment que l'empreinte écologique moyenne des Français reste trop élevée par rapport aux objectifs fixés pour les prochaines décennies.",
    textJa: "ゴミの分別は1990年代からフランスの多くの家庭で実践されている。毎年、何トンもガラス、紙、プラスチックが専門工場によって収集・処理されている。食品ロスについては、スーパーマーケットが売れ残りを団体に提供することを義務付ける新しい法律によって対処されている。今ではますます多くの商品が量り売りで販売され、無駄な包装を減らしている。これらの進歩にもかかわらず、自然資源を保護するために市民はさらに消費を減らす必要があるだろう。一部の専門家は、フランス人の平均的なエコロジカル・フットプリントは今後数十年に設定された目標に比べて依然として高すぎると考えている。",
    questions: [
      { questionFr: "Depuis quand le tri des déchets est-il pratiqué en France ?", questionJa: "フランスでゴミの分別が実践されているのはいつからか?", options: ["les années 1990", "les années 2020", "les années 1950", "les années 1970"], correctAnswer: "les années 1990" },
      { questionFr: "Que doivent faire les supermarchés selon les nouvelles lois ?", questionJa: "新しい法律によりスーパーマーケットがすべきことは?", options: ["fermer plus tôt", "donner leurs invendus à des associations", "augmenter les prix", "vendre plus de plastique"], correctAnswer: "donner leurs invendus à des associations" },
      { questionFr: "Que réduit la vente en vrac ?", questionJa: "量り売りが減らすものは?", options: ["les prix", "les emballages inutiles", "la qualité", "le choix"], correctAnswer: "les emballages inutiles" }
    ]
  },
  w4r3: {
    titleFr: "L'engagement citoyen des jeunes", titleJa: "若者の市民としての関与",
    textFr: "De plus en plus de jeunes s'engagent pour des causes environnementales et sociales. Des pétitions sont signées chaque jour par des milliers de citoyens pour défendre la biodiversité ou dénoncer certaines pratiques industrielles. Des manifestations sont organisées régulièrement dans les grandes villes, rassemblant parfois des milliers de participants. Beaucoup rejoignent des associations où le bénévolat est valorisé et où chacun peut sensibiliser son entourage à petite échelle. Ces jeunes citoyens engagés espèrent qu'un changement durable pourra être obtenu grâce à une mobilisation collective. Certains estiment toutefois qu'il faudrait aussi que les gouvernements prennent des mesures plus fortes, car les efforts individuels, bien qu'importants, ne suffiraient pas à eux seuls à résoudre une crise mondiale.",
    textJa: "ますます多くの若者が環境的・社会的な活動に取り組んでいる。毎日、数千人の市民によって生物多様性を守るため、あるいは一部の産業的な慣行を非難するための署名活動が行われている。デモは大都市で定期的に開催され、時には数千人の参加者が集まる。多くの人がボランティア活動が評価され、誰もが身近な人々の意識を小さな規模で高めることができる団体に参加する。これらの社会参加意識の高い若者たちは、集団的な動員によって持続可能な変化が得られることを望んでいる。しかし、一部の人は、個人の努力は重要であるとしても、世界的な危機を解決するにはそれだけでは十分ではないため、政府もより強力な対策を取るべきだと考えている。",
    questions: [
      { questionFr: "Que signent des milliers de citoyens chaque jour ?", questionJa: "毎日数千人の市民が署名するものは?", options: ["des contrats", "des pétitions", "des lettres d'amour", "des factures"], correctAnswer: "des pétitions" },
      { questionFr: "Que valorisent les associations mentionnées ?", questionJa: "取り上げられている団体が評価するものは?", options: ["le bénévolat", "l'argent", "la compétition", "la publicité"], correctAnswer: "le bénévolat" },
      { questionFr: "Que pensent certains à propos des efforts individuels ?", questionJa: "個人の努力について一部の人が考えていることは?", options: ["ils suffisent totalement", "ils ne suffiraient pas seuls", "ils sont inutiles", "ils sont interdits"], correctAnswer: "ils ne suffiraient pas seuls" }
    ]
  },

  // ---- Bilan du mois 1 (semaine 4, jour 7) — couvre les semaines 1 à 4 ----
  w4rr: {
    titleFr: "Bilan du mois 1 : un an de changements pour Camille", titleJa: "1ヶ月目の総まとめ:カミーユの1年間の変化",
    textFr: "Camille avait toujours travaillé dans la même entreprise, mais cette année-là, tout changea. Lors d'un entretien pour un nouveau poste, on lui demanda quel serait son principal point fort. Elle répondit qu'elle serait toujours rigoureuse et qu'elle ferait preuve d'autonomie dans n'importe quel projet. On lui proposa un contrat avantageux, incluant deux jours de télétravail par semaine, ce qui lui conviendrait parfaitement pour équilibrer sa vie professionnelle et personnelle. Quelques semaines plus tard, un débat éclata au sein de son nouveau bureau : fallait-il que l'entreprise interdise les téléphones portables pendant les réunions ? Certains collègues doutaient que cette règle soit vraiment utile ; d'autres étaient convaincus qu'elle améliorerait la concentration de tous. Camille, pour sa part, pensait qu'un compromis serait préférable à une interdiction totale. Pendant les vacances qui suivirent, elle décida de partir seule en Italie, un pays qu'elle n'avait jamais visité. Elle avait réservé un logement à l'avance, mais celui-ci avait été annulé sans qu'elle en soit prévenue. Grâce à cet imprévu, elle découvrit un quartier authentique où elle fut accueillie chaleureusement par une famille locale. Ce voyage lui rappela un vieux conte que sa grand-mère lui racontait autrefois, dans lequel un voyageur arriva un soir dans un village inconnu et fut reçu par une inconnue près d'un feu de cheminée. De retour au travail, Camille s'engagea dans une nouvelle mission : l'entreprise avait décidé de réduire son empreinte carbone. De nombreuses mesures furent alors mises en place par la direction : le papier serait recyclé, les déplacements en avion seraient limités, et une pétition interne fut même signée par la plupart des employés pour demander davantage d'actions écologiques. Camille, satisfaite de ce premier mois riche en événements, se dit qu'elle avait appris autant sur son métier que sur elle-même.",
    textJa: "カミーユはいつも同じ会社で働いていたが、その年、すべてが変わった。新しい職の面接で、彼女の最大の強みは何かと聞かれた。彼女は常に厳密であり、どんなプロジェクトでも自主性を示すだろうと答えた。彼女には有利な契約が提示され、週2日のテレワークが含まれていて、それは仕事と私生活のバランスを取るのに完璧に合っていた。数週間後、彼女の新しいオフィスで議論が起こった:会議中の携帯電話を会社が禁止すべきかどうか。一部の同僚はこの規則が本当に有効だとは思えなかった。他の人々は、それが皆の集中力を高めると確信していた。カミーユ自身は、完全な禁止よりも妥協案の方が望ましいと考えていた。その後の休暇中、彼女は今まで訪れたことのなかったイタリアに一人で行くことにした。彼女は事前に住居を予約していたが、それは彼女に知らされることなく取り消されていた。この予期せぬ出来事のおかげで、彼女は本物の地区を発見し、地元の家族に温かく迎えられた。この旅は、かつて祖母が語ってくれた古い物語を思い出させた。その物語では、旅人がある晩知らない村に到着し、暖炉のそばで見知らぬ女性に迎えられるという話だった。仕事に戻ると、カミーユは新しい任務に取り組んだ:会社はカーボンフットプリントを減らすことを決定していた。経営陣によって多くの対策が導入された:紙はリサイクルされ、飛行機での移動は制限され、社内の請願にはさらなる環境対策を求めるほとんどの社員によって署名された。この出来事の多い最初の1ヶ月に満足したカミーユは、自分の仕事についてだけでなく、自分自身についても多くを学んだと思った。",
    questions: [
      { questionFr: "Que répond Camille à propos de son point fort lors de l'entretien ?", questionJa: "面接で強みについてカミーユが答えたことは?", options: ["elle est créative", "elle est rigoureuse et autonome", "elle est patiente", "elle est bilingue"], correctAnswer: "elle est rigoureuse et autonome" },
      { questionFr: "Combien de jours de télétravail sont inclus dans son nouveau contrat ?", questionJa: "新しい契約に含まれるテレワークの日数は?", options: ["un jour", "deux jours", "trois jours", "cinq jours"], correctAnswer: "deux jours" },
      { questionFr: "Que pense Camille du débat sur les téléphones portables ?", questionJa: "携帯電話に関する議論についてカミーユが考えていることは?", options: ["il faut les interdire totalement", "un compromis serait préférable", "il faut les autoriser sans limite", "cela ne l'intéresse pas"], correctAnswer: "un compromis serait préférable" },
      { questionFr: "Pourquoi le logement de Camille en Italie a-t-il changé ?", questionJa: "カミーユのイタリアでの住居が変わった理由は?", options: ["elle a changé d'avis", "il avait été annulé", "il était trop cher", "il était trop loin"], correctAnswer: "il avait été annulé" },
      { questionFr: "Quelle mesure écologique est mise en place par l'entreprise ?", questionJa: "会社が導入した環境対策は?", options: ["l'interdiction de tous les voyages", "le recyclage du papier et la limitation des vols", "la fermeture du bureau", "l'augmentation des salaires"], correctAnswer: "le recyclage du papier et la limitation des vols" },
      { questionFr: "Qu'a signé la plupart des employés ?", questionJa: "ほとんどの社員が署名したものは?", options: ["un nouveau contrat", "une pétition interne", "une lettre de démission", "un accord commercial"], correctAnswer: "une pétition interne" }
    ]
  },

  // ---- Semaine 5 ----
  w5r1: {
    titleFr: "L'intelligence artificielle, ce qui change vraiment", titleJa: "人工知能、本当に変わること",
    textFr: "Ce qui frappe le plus dans le développement récent de l'intelligence artificielle, c'est la rapidité avec laquelle elle s'intègre dans notre quotidien. Ce que beaucoup de gens ignorent, c'est que ces algorithmes sont entraînés sur d'immenses quantités de données, ce dont dépend directement leur performance. Les entreprises pour lesquelles l'innovation est une priorité investissent massivement dans ce domaine. Certains experts, auxquels on demande souvent leur avis, estiment que l'IA pourrait automatiser jusqu'à un tiers des tâches actuelles dans les dix prochaines années. Ce à quoi il faut réfléchir, c'est la manière dont la société s'adaptera à ces changements, notamment en matière de formation professionnelle.",
    textJa: "人工知能の最近の発展において最も印象的なのは、それが私たちの日常生活に組み込まれる速さである。多くの人が知らないのは、これらのアルゴリズムは膨大な量のデータで学習されており、そのパフォーマンスはそれに直接依存しているということだ。イノベーションを優先事項とする企業はこの分野に大々的に投資している。しばしば意見を求められる一部の専門家は、AIが今後10年で現在のタスクの3分の1までを自動化する可能性があると考えている。考えなければならないのは、特に職業訓練の面で、社会がこれらの変化にどのように適応するかということである。",
    questions: [
      { questionFr: "Sur quoi sont entraînés les algorithmes selon le texte ?", questionJa: "テキストによるとアルゴリズムが学習するものは?", options: ["des livres uniquement", "d'immenses quantités de données", "des jeux vidéo", "des images seulement"], correctAnswer: "d'immenses quantités de données" },
      { questionFr: "Quelle proportion des tâches pourrait être automatisée selon certains experts ?", questionJa: "一部の専門家によると自動化される可能性のあるタスクの割合は?", options: ["la moitié", "un tiers", "la totalité", "aucune"], correctAnswer: "un tiers" },
      { questionFr: "À quoi la société doit-elle réfléchir selon le texte ?", questionJa: "テキストによると社会が考えなければならないことは?", options: ["à la formation professionnelle", "aux vacances", "à la mode", "au sport"], correctAnswer: "à la formation professionnelle" }
    ]
  },
  w5r2: {
    titleFr: "Les objets connectés envahissent nos maisons", titleJa: "IoT機器が家庭に広まる",
    textFr: "Les objets connectés, ceux dont on parlait encore peu il y a dix ans, font désormais partie du quotidien de millions de foyers. Montres, assistants vocaux, thermostats intelligents : ce sont des outils auxquels de plus en plus de personnes font confiance pour simplifier leur vie. Cependant, ces appareils, dont la sécurité n'est pas toujours garantie, soulèvent des questions importantes. Le principal risque, celui auquel les experts s'intéressent le plus, concerne la protection des données collectées. Beaucoup de foyers ignorent ce que ces objets font réellement de leurs informations personnelles. Il serait donc essentiel que les fabricants soient plus transparents sur ce sujet.",
    textJa: "10年前にはまだあまり語られなかったIoT機器は、今では数百万の家庭の日常生活の一部となっている。スマートウォッチ、音声アシスタント、スマート温度調節器:これらは、生活を簡素化するために信頼する人がますます増えている道具である。しかし、これらの機器はセキュリティが常に保証されているわけではなく、重要な問題を提起する。専門家が最も関心を持つ主なリスクは、収集されたデータの保護に関するものである。多くの家庭は、これらの機器が個人情報を実際にどう扱っているか知らない。したがって、製造業者がこの点についてより透明性を持つことが不可欠だろう。",
    questions: [
      { questionFr: "Depuis quand les objets connectés se sont-ils répandus ?", questionJa: "IoT機器が広まったのはいつからか?", options: ["depuis un siècle", "depuis une dizaine d'années", "depuis toujours", "depuis un mois"], correctAnswer: "depuis une dizaine d'années" },
      { questionFr: "Quel est le principal risque mentionné ?", questionJa: "触れられている主なリスクは?", options: ["le prix élevé", "la protection des données", "la couleur des objets", "la taille des objets"], correctAnswer: "la protection des données" },
      { questionFr: "Que faudrait-il que les fabricants fassent ?", questionJa: "製造業者がすべきこととされていることは?", options: ["baisser les prix", "être plus transparents", "arrêter la production", "changer de pays"], correctAnswer: "être plus transparents" }
    ]
  },
  w5r3: {
    titleFr: "Données personnelles : qui protège quoi ?", titleJa: "個人データ:誰が何を保護しているのか?",
    textFr: "La question des données personnelles, celle dont tout le monde parle depuis quelques années, reste complexe pour beaucoup d'utilisateurs. Le règlement européen sur la protection des données, auquel de nombreuses entreprises doivent désormais se conformer, impose d'obtenir le consentement des utilisateurs avant toute collecte d'informations. Ce qui inquiète les spécialistes, c'est que peu de personnes lisent réellement les conditions d'utilisation avant de les accepter. Les fuites de données, dont on entend parler régulièrement dans les médias, rappellent à quel point ce sujet reste sensible. Face à ces risques, ce qu'il convient de faire, selon les experts en cybersécurité, c'est d'utiliser des mots de passe différents pour chaque service et de rester vigilant.",
    textJa: "数年前から皆が話題にしている個人データの問題は、多くの利用者にとって依然として複雑である。多くの企業が今後従わなければならないヨーロッパのデータ保護規則は、情報収集の前に利用者の同意を得ることを義務付けている。専門家を心配させているのは、実際に利用規約を読んでから同意する人が少ないということだ。メディアで定期的に耳にするデータ漏洩は、このテーマがいかに敏感であるかを思い出させる。これらのリスクに対して、サイバーセキュリティの専門家によると、すべきことはサービスごとに異なるパスワードを使用し、警戒を続けることである。",
    questions: [
      { questionFr: "Que doit obtenir une entreprise avant de collecter des informations ?", questionJa: "情報を収集する前に企業が得るべきものは?", options: ["une autorisation gouvernementale", "le consentement des utilisateurs", "un paiement", "une licence"], correctAnswer: "le consentement des utilisateurs" },
      { questionFr: "Que font peu de personnes selon le texte ?", questionJa: "テキストによると少数の人しかしないことは?", options: ["lire les conditions d'utilisation", "utiliser internet", "acheter des objets connectés", "regarder la télévision"], correctAnswer: "lire les conditions d'utilisation" },
      { questionFr: "Que recommandent les experts en cybersécurité ?", questionJa: "サイバーセキュリティの専門家が勧めることは?", options: ["utiliser le même mot de passe partout", "utiliser des mots de passe différents", "ne jamais utiliser internet", "partager ses mots de passe"], correctAnswer: "utiliser des mots de passe différents" }
    ]
  },
  w5rr: {
    titleFr: "Bilan de la semaine 5 : nouvelles technologies", titleJa: "第5週の総まとめ:新しいテクノロジー",
    textFr: "Pendant un cours sur les nouvelles technologies, le professeur a présenté plusieurs sujets à sa classe. Il a d'abord expliqué ce qui rendait l'intelligence artificielle si puissante aujourd'hui : la quantité de données sur lesquelles elle s'entraîne. Un élève a demandé ce que deviendraient les emplois automatisés dans les dix prochaines années. Le professeur a répondu que c'était justement la question à laquelle la société devait réfléchir dès maintenant, notamment à travers la formation professionnelle. La discussion a ensuite porté sur les objets connectés, ceux dont on parle de plus en plus dans les foyers. Certains élèves ont exprimé leur inquiétude à propos de la sécurité de ces appareils, dont les fabricants ne sont pas toujours transparents. Enfin, le cours s'est terminé sur le sujet des données personnelles, celui pour lequel de nombreuses lois ont été créées récemment. Le professeur a rappelé ce qu'il fallait faire pour se protéger : utiliser des mots de passe différents et lire, autant que possible, les conditions d'utilisation avant de les accepter.",
    textJa: "新しいテクノロジーについての授業中、教師はクラスにいくつかのテーマを紹介した。彼はまず、今日人工知能をこれほど強力にしているもの、つまりそれが学習するデータの量について説明した。ある生徒は、今後10年で自動化された仕事はどうなるのか尋ねた。教師は、それこそが社会が今から、特に職業訓練を通じて考えなければならない問題だと答えた。議論はその後、家庭でますます話題になっているIoT機器に移った。一部の生徒は、製造業者が常に透明性を持っているわけではないこれらの機器のセキュリティについて心配を表明した。最後に、授業は個人データのテーマ、つまり最近多くの法律が作られたテーマで終わった。教師は、自分を守るためにすべきこと、つまりサービスごとに異なるパスワードを使い、可能な限り利用規約を読んでから同意することを改めて伝えた。",
    questions: [
      { questionFr: "Sur quoi s'entraîne l'intelligence artificielle selon le professeur ?", questionJa: "教師によると人工知能が学習するものは?", options: ["des images uniquement", "une grande quantité de données", "des sons uniquement", "rien de particulier"], correctAnswer: "une grande quantité de données" },
      { questionFr: "À quoi la société doit-elle réfléchir dès maintenant ?", questionJa: "社会が今から考えるべきことは?", options: ["à la formation professionnelle", "aux vacances scolaires", "au sport", "à la cuisine"], correctAnswer: "à la formation professionnelle" },
      { questionFr: "Quelle inquiétude les élèves expriment-ils sur les objets connectés ?", questionJa: "生徒たちがIoT機器について表明した心配は?", options: ["leur prix", "leur sécurité", "leur couleur", "leur poids"], correctAnswer: "leur sécurité" },
      { questionFr: "Que rappelle le professeur pour se protéger ?", questionJa: "教師が自分を守るために改めて伝えたことは?", options: ["utiliser des mots de passe différents", "acheter plus d'objets connectés", "arrêter d'utiliser internet", "partager ses données"], correctAnswer: "utiliser des mots de passe différents" }
    ]
  },

  // ---- Semaine 6 ----
  w6r1: {
    titleFr: "Chez le médecin", titleJa: "医者にて",
    textFr: "Hier, Paul est allé chez le médecin car il avait mal à la gorge depuis plusieurs jours. Le médecin lui a demandé s'il avait de la fièvre et depuis quand il se sentait fatigué. Paul a répondu qu'il se sentait épuisé depuis le week-end et qu'il avait aussi mal à la tête. Le médecin lui a expliqué qu'il avait probablement une angine et qu'il lui prescrirait des antibiotiques. Il lui a aussi conseillé de se reposer et de boire beaucoup d'eau. Paul lui a demandé combien de temps durerait le traitement. Le médecin a répondu qu'il faudrait environ une semaine pour guérir complètement, à condition de bien suivre l'ordonnance.",
    textJa: "昨日、ポールは数日前から喉が痛かったため医者に行った。医者は彼に熱があるか、いつから疲れを感じているか尋ねた。ポールは、週末から疲れ切っていて、頭も痛いと答えた。医者は、おそらく扁桃炎であり、抗生物質を処方するだろうと説明した。彼はまた、休息を取り、水をたくさん飲むように勧めた。ポールは治療がどれくらい続くか尋ねた。医者は、処方箋をしっかり守れば、完全に治るまでおよそ1週間かかるだろうと答えた。",
    questions: [
      { questionFr: "Depuis quand Paul a-t-il mal à la gorge ?", questionJa: "ポールはいつから喉が痛いか?", options: ["depuis une heure", "depuis plusieurs jours", "depuis un mois", "depuis un an"], correctAnswer: "depuis plusieurs jours" },
      { questionFr: "Que lui prescrit le médecin ?", questionJa: "医者が処方するものは?", options: ["des vitamines", "des antibiotiques", "une opération", "rien"], correctAnswer: "des antibiotiques" },
      { questionFr: "Combien de temps durera le traitement ?", questionJa: "治療はどれくらい続くか?", options: ["un jour", "environ une semaine", "un mois", "un an"], correctAnswer: "environ une semaine" }
    ]
  },
  w6r2: {
    titleFr: "Le bien-être au travail", titleJa: "職場でのウェルビーイング",
    textFr: "De plus en plus d'entreprises s'intéressent au bien-être de leurs employés. Un responsable des ressources humaines a expliqué que le stress était devenu la première cause d'absentéisme dans son entreprise. Il a annoncé que des séances de méditation seraient désormais proposées chaque semaine. Une employée a raconté qu'elle avait souffert d'un burn-out l'année précédente et qu'elle avait dû prendre plusieurs mois de repos. Elle a ajouté qu'elle essayait maintenant de mieux gérer son stress en pratiquant la pleine conscience chaque matin. Selon elle, apprendre à lâcher prise est essentiel pour retrouver un rythme de vie sain.",
    textJa: "ますます多くの企業が従業員のウェルビーイングに関心を持っている。ある人事責任者は、ストレスが自社における欠勤の第一の原因になったと説明した。彼は、今後毎週瞑想の時間が提供されると発表した。ある従業員は、前年に燃え尽き症候群を経験し、数ヶ月間休養を取らなければならなかったと語った。彼女は、今は毎朝マインドフルネスを実践してストレスをよりよく管理しようとしていると付け加えた。彼女によれば、こだわりを捨てることを学ぶことは、健康的な生活リズムを取り戻すために不可欠である。",
    questions: [
      { questionFr: "Qu'est devenu le stress selon le responsable RH ?", questionJa: "人事責任者によるとストレスは何になったか?", options: ["la première cause d'absentéisme", "une source de motivation", "un sujet tabou", "une opportunité"], correctAnswer: "la première cause d'absentéisme" },
      { questionFr: "Que propose désormais l'entreprise ?", questionJa: "会社が今後提供するものは?", options: ["des voyages", "des séances de méditation", "des augmentations", "des vacances illimitées"], correctAnswer: "des séances de méditation" },
      { questionFr: "Qu'a vécu l'employée l'année précédente ?", questionJa: "前年その従業員が経験したことは?", options: ["une promotion", "un burn-out", "un déménagement", "un mariage"], correctAnswer: "un burn-out" }
    ]
  },
  w6r3: {
    titleFr: "La méditation, une pratique en plein essor", titleJa: "瞑想、急速に広まる習慣",
    textFr: "La méditation, autrefois pratiquée surtout dans un contexte religieux, s'est largement démocratisée en Occident. De nombreuses applications proposent aujourd'hui des séances guidées de dix à vingt minutes. Un chercheur a expliqué lors d'une interview que la pratique régulière de la méditation pouvait réduire le niveau de stress et améliorer la concentration. Il a précisé que les effets étaient particulièrement visibles après plusieurs semaines de pratique quotidienne. Une participante a confié qu'elle avait d'abord trouvé l'exercice difficile, car elle n'arrivait pas à calmer son esprit, mais qu'elle avait fini par apprécier ces moments de calme dans son quotidien chargé.",
    textJa: "かつては主に宗教的な文脈で実践されていた瞑想は、西洋で大きく普及した。今日では多くのアプリが10分から20分のガイド付きセッションを提供している。ある研究者はインタビューで、瞑想を定期的に実践することでストレスレベルを下げ、集中力を高めることができると説明した。彼は、その効果は毎日の実践を数週間続けた後に特に顕著になると詳しく述べた。ある参加者は、最初は精神を落ち着かせることができず、この練習が難しいと感じたが、忙しい日常の中でこの静かな時間を楽しめるようになったと語った。",
    questions: [
      { questionFr: "Où la méditation était-elle pratiquée autrefois ?", questionJa: "かつて瞑想が実践されていた場は?", options: ["dans un contexte sportif", "dans un contexte religieux", "dans un contexte scolaire", "dans un contexte militaire"], correctAnswer: "dans un contexte religieux" },
      { questionFr: "Que peut réduire la pratique régulière selon le chercheur ?", questionJa: "研究者によると定期的な実践が減らせるものは?", options: ["le niveau de stress", "le sommeil", "l'appétit", "la mémoire"], correctAnswer: "le niveau de stress" },
      { questionFr: "Qu'a d'abord trouvé difficile la participante ?", questionJa: "その参加者が最初に難しいと感じたことは?", options: ["se lever tôt", "calmer son esprit", "trouver l'application", "payer l'abonnement"], correctAnswer: "calmer son esprit" }
    ]
  },
  w6rr: {
    titleFr: "Bilan de la semaine 6 : santé et bien-être", titleJa: "第6週の総まとめ:健康とウェルビーイング",
    textFr: "Cette semaine, Léa a vécu plusieurs événements liés à la santé. Elle a d'abord dû aller chez le médecin, qui lui a expliqué qu'elle avait une angine et qu'il lui prescrirait des antibiotiques pour une semaine. De retour au travail, elle a appris que son entreprise proposerait désormais des séances de méditation, car le responsable des ressources humaines avait annoncé que le stress était devenu la première cause d'absentéisme. Une collègue lui a raconté qu'elle avait souffert d'un burn-out l'année précédente et qu'elle avait appris à gérer son stress grâce à la pleine conscience. Léa a décidé d'essayer elle aussi la méditation. Elle a confié à son mari qu'elle trouvait l'exercice difficile au début, car elle n'arrivait pas à calmer son esprit, mais qu'elle sentait déjà, après quelques jours, un léger changement dans son rythme de vie. Son mari lui a répondu qu'il était fier qu'elle prenne soin d'elle-même.",
    textJa: "今週、レアは健康に関連するいくつかの出来事を経験した。彼女はまず医者に行かなければならず、医者は扁桃炎であり、1週間分の抗生物質を処方すると説明した。仕事に戻ると、彼女は会社が今後瞑想のセッションを提供することを知った。というのも人事責任者がストレスが欠勤の第一の原因になったと発表したからだ。ある同僚は、前年に燃え尽き症候群を経験し、マインドフルネスを通じてストレス管理を学んだと語った。レアも瞑想を試してみることにした。彼女は夫に、最初はこの練習が難しく、精神を落ち着かせることができなかったが、数日後にはすでに生活リズムに小さな変化を感じていると打ち明けた。夫は、彼女が自分自身を大切にしていることを誇りに思うと答えた。",
    questions: [
      { questionFr: "Que lui a expliqué le médecin ?", questionJa: "医者がレアに説明したことは?", options: ["qu'elle était en pleine forme", "qu'elle avait une angine", "qu'elle devait opérer", "qu'elle devait voyager"], correctAnswer: "qu'elle avait une angine" },
      { questionFr: "Pourquoi l'entreprise propose-t-elle désormais la méditation ?", questionJa: "会社が今後瞑想を提供する理由は?", options: ["pour économiser de l'argent", "car le stress est devenu la première cause d'absentéisme", "pour suivre une mode", "car les employés l'ont exigé par grève"], correctAnswer: "car le stress est devenu la première cause d'absentéisme" },
      { questionFr: "Qu'a vécu la collègue de Léa l'année précédente ?", questionJa: "レアの同僚が前年に経験したことは?", options: ["une promotion", "un burn-out", "un mariage", "un voyage"], correctAnswer: "un burn-out" },
      { questionFr: "Que ressent Léa après quelques jours de pratique ?", questionJa: "数日間の実践の後、レアが感じることは?", options: ["rien de spécial", "un léger changement dans son rythme de vie", "beaucoup de fatigue", "de la déception"], correctAnswer: "un léger changement dans son rythme de vie" }
    ]
  },

  // ---- Semaine 7 ----
  w7r1: {
    titleFr: "Une visite au musée", titleJa: "美術館訪問",
    textFr: "En visitant l'exposition, les visiteurs découvraient des œuvres impressionnistes tout en écoutant les commentaires du guide. Ce dernier expliquait, en montrant chaque toile, comment les peintres de l'époque avaient rompu avec les traditions académiques. Un des chefs-d'œuvre exposés, peint en travaillant directement en extérieur, avait particulièrement marqué le public lors de sa première présentation. En observant attentivement les couleurs, on comprenait mieux comment la lumière avait influencé le courant artistique tout entier. Les visiteurs, en discutant entre eux, échangeaient leurs impressions sur cette technique novatrice qui, en s'éloignant du réalisme classique, avait ouvert la voie à l'art moderne.",
    textJa: "展覧会を訪れながら、来場者はガイドの解説を聞きつつ印象派の作品を発見していった。ガイドは各絵画を示しながら、当時の画家たちがどのようにアカデミックな伝統から離れたかを説明した。屋外で直接制作されたある傑作は、初めて発表されたとき、特に観客の印象に残った。色彩を注意深く観察することで、光がこの芸術運動全体にどのように影響を与えたかがよりよく理解できた。来場者たちは互いに話し合いながら、古典的な写実主義から離れることで近代美術への道を開いた、この革新的な技法について感想を交わした。",
    questions: [
      { questionFr: "Que découvraient les visiteurs pendant l'exposition ?", questionJa: "展覧会中に来場者が発見したものは?", options: ["des sculptures modernes", "des œuvres impressionnistes", "des photographies", "des vidéos"], correctAnswer: "des œuvres impressionnistes" },
      { questionFr: "Comment le chef-d'œuvre mentionné a-t-il été peint ?", questionJa: "触れられた傑作はどのように描かれたか?", options: ["en travaillant en extérieur", "dans un studio fermé", "de mémoire uniquement", "par plusieurs peintres"], correctAnswer: "en travaillant en extérieur" },
      { questionFr: "Qu'a influencé la lumière selon le texte ?", questionJa: "テキストによると光が影響を与えたものは?", options: ["le prix des œuvres", "le courant artistique tout entier", "la taille du musée", "le nombre de visiteurs"], correctAnswer: "le courant artistique tout entier" }
    ]
  },
  w7r2: {
    titleFr: "Analyse d'un roman", titleJa: "小説の分析",
    textFr: "Ce roman captive le lecteur dès les premières pages en présentant un personnage principal complexe et attachant. En racontant son histoire à la première personne, le narrateur crée une proximité immédiate avec le lecteur. L'intrigue se développe lentement, en mêlant plusieurs récits qui, en se croisant, révèlent progressivement le passé du personnage. Le style d'écriture, en variant les rythmes de phrases, accompagne parfaitement les émotions vécues par le personnage principal. Le dénouement, inattendu pour la plupart des lecteurs, a suscité de nombreux débats parmi les critiques littéraires, certains le trouvant brillant, d'autres le jugeant trop abrupt.",
    textJa: "この小説は、複雑で愛着の持てる主人公を提示することで、最初のページから読者を惹きつける。一人称で自分の物語を語ることで、語り手は読者との即座の親近感を生み出す。筋立てはゆっくりと展開し、いくつかの物語が交差することで、主人公の過去を徐々に明らかにしていく。文の緩急を変化させることで、文体は主人公が経験する感情に完璧に寄り添う。ほとんどの読者にとって予想外だった結末は、文学評論家の間で多くの議論を引き起こし、一部は見事だと評価し、他は突然すぎると判断した。",
    questions: [
      { questionFr: "Comment le narrateur raconte-t-il l'histoire ?", questionJa: "語り手はどのように物語を語るか?", options: ["à la troisième personne", "à la première personne", "sous forme de lettres", "en vers"], correctAnswer: "à la première personne" },
      { questionFr: "Que révèle progressivement l'intrigue ?", questionJa: "筋立てが徐々に明らかにするものは?", options: ["le futur du personnage", "le passé du personnage", "la fin du livre", "le nom de l'auteur"], correctAnswer: "le passé du personnage" },
      { questionFr: "Comment les critiques ont-ils réagi au dénouement ?", questionJa: "評論家たちは結末にどう反応したか?", options: ["ils étaient tous d'accord", "les avis étaient partagés", "ils l'ont ignoré", "ils l'ont trouvé ennuyeux"], correctAnswer: "les avis étaient partagés" }
    ]
  },
  w7r3: {
    titleFr: "Critique d'une exposition contemporaine", titleJa: "現代美術展の批評",
    textFr: "En entrant dans la galerie, le visiteur est immédiatement saisi par des installations impressionnantes qui, en jouant avec la lumière et le son, créent une expérience immersive unique. Cette exposition, présentée par une jeune commissaire prometteuse, a reçu une critique élogieuse dans la plupart des journaux spécialisés. Certains visiteurs, en revanche, ont exprimé un avis plus mitigé, trouvant certaines œuvres trop abstraites pour toucher un large public. En observant les réactions du public, on constate néanmoins que cette exposition ne laisse personne indifférent : elle suscite soit une véritable émotion, soit un rejet total, ce qui est peut-être la marque d'un art contemporain audacieux et incontournable.",
    textJa: "ギャラリーに入ると、来場者は光と音を用いて独特の没入感のある体験を生み出す印象的なインスタレーションに即座に心を奪われる。この展覧会は、有望な若いキュレーターによって企画され、専門誌のほとんどで称賛する批評を受けた。一方で、一部の来場者は、いくつかの作品が広い観客層の心を動かすには抽象的すぎると感じ、より賛否両論の意見を表明した。しかし観客の反応を観察すると、この展覧会は誰にも無関心ではいさせないことが分かる:本当の感動を呼ぶか、完全な拒絶を引き起こすか、そのどちらかであり、それはおそらく大胆で必見の現代美術の証なのかもしれない。",
    questions: [
      { questionFr: "Que créent les installations selon le texte ?", questionJa: "テキストによるとインスタレーションが作り出すものは?", options: ["une expérience immersive", "un simple décor", "une odeur particulière", "un bruit désagréable"], correctAnswer: "une expérience immersive" },
      { questionFr: "Quel avis certains visiteurs ont-ils exprimé ?", questionJa: "一部の来場者が表明した意見は?", options: ["un enthousiasme total", "un avis mitigé", "une indifférence totale", "un refus de payer"], correctAnswer: "un avis mitigé" },
      { questionFr: "Que constate-t-on en observant les réactions du public ?", questionJa: "観客の反応を観察して分かることは?", options: ["personne ne réagit", "l'exposition ne laisse personne indifférent", "tout le monde est d'accord", "personne n'est venu"], correctAnswer: "l'exposition ne laisse personne indifférent" }
    ]
  },
  w7rr: {
    titleFr: "Bilan de la semaine 7 : art et littérature", titleJa: "第7週の総まとめ:芸術と文学",
    textFr: "Ce week-end, Hugo a passé une journée entière consacrée à l'art. Le matin, il a visité une exposition impressionniste en écoutant les explications du guide, qui racontait, en montrant chaque toile, comment les artistes de l'époque avaient bouleversé les traditions académiques en travaillant directement en extérieur. L'après-midi, il a rejoint un club de lecture où l'on discutait d'un roman captivant dont le narrateur racontait son histoire à la première personne. Les membres du club, en échangeant leurs impressions, ont débattu longuement du dénouement, certains le trouvant brillant, d'autres trop abrupt. Enfin, le soir, Hugo a visité une galerie d'art contemporain où des installations, en jouant avec la lumière et le son, créaient une expérience immersive saisissante. Certains visiteurs avaient un avis mitigé sur ces œuvres abstraites, mais Hugo, lui, fut profondément touché. Il se dit qu'une bonne œuvre, qu'elle soit un tableau, un roman ou une installation, était avant tout celle qui ne laissait personne indifférent.",
    textJa: "この週末、ユゴーは芸術に丸一日を費やした。朝、彼は印象派の展覧会を訪れ、ガイドの説明を聞いた。ガイドは各絵画を示しながら、当時の芸術家たちが屋外で直接制作することでアカデミックな伝統をどのように覆したかを語った。午後、彼は読書クラブに参加し、語り手が一人称で自分の物語を語る魅力的な小説について議論した。クラブのメンバーたちは感想を交換しながら、結末について長く議論し、一部は見事だと思い、他は突然すぎると思った。最後に夜、ユゴーは現代美術ギャラリーを訪れ、光と音を用いたインスタレーションが印象的な没入感のある体験を作り出していた。一部の来場者はこれらの抽象的な作品について賛否両論の意見を持っていたが、ユゴー自身は深く感動した。彼は、良い作品とは、それが絵画であれ小説であれインスタレーションであれ、何よりも誰も無関心にさせないものだと思った。",
    questions: [
      { questionFr: "Comment le chef-d'œuvre impressionniste a-t-il été peint ?", questionJa: "印象派の傑作はどのように描かれたか?", options: ["en studio", "en travaillant en extérieur", "de mémoire", "par ordinateur"], correctAnswer: "en travaillant en extérieur" },
      { questionFr: "Comment le narrateur du roman raconte-t-il l'histoire ?", questionJa: "小説の語り手はどう物語を語るか?", options: ["à la troisième personne", "à la première personne", "en dialogue seulement", "en poème"], correctAnswer: "à la première personne" },
      { questionFr: "Que pense Hugo d'une bonne œuvre d'art ?", questionJa: "良い芸術作品についてユゴーが思うことは?", options: ["elle doit être chère", "elle ne laisse personne indifférent", "elle doit être ancienne", "elle doit être simple"], correctAnswer: "elle ne laisse personne indifférent" }
    ]
  },

  // ---- Semaine 8 ----
  w8r1: {
    titleFr: "Un article de presse sur l'éducation", titleJa: "教育に関する報道記事",
    textFr: "Dès que le ministre aura présenté sa réforme, les syndicats organiseront une conférence de presse pour exprimer leur position. Il est peu probable que cette réforme ait été préparée sans consultation préalable des enseignants, mais beaucoup doutent qu'elle réponde vraiment aux besoins actuels des écoles. Une fois que les détails auront été publiés, les experts pourront analyser précisément les conséquences budgétaires de cette décision. Il est déjà certain que ce sujet fera la une de nombreux journaux dans les prochains jours, tant il touche directement des millions de familles à travers le pays.",
    textJa: "大臣が改革案を発表するとすぐに、労働組合は自分たちの立場を表明するために記者会見を開くだろう。この改革が教師との事前協議なしに準備されたとは考えにくいが、多くの人はそれが現在の学校の実際のニーズに本当に応えているとは思っていない。詳細が発表されたら、専門家はこの決定の予算的な影響を正確に分析できるだろう。この話題が数百万の家族に直接影響を与えるだけに、今後数日間で多くの新聞の一面を飾ることはすでに確実である。",
    questions: [
      { questionFr: "Que feront les syndicats après la présentation de la réforme ?", questionJa: "改革発表後に労働組合がすることは?", options: ["ils démissionneront", "ils organiseront une conférence de presse", "ils ne réagiront pas", "ils partiront en vacances"], correctAnswer: "ils organiseront une conférence de presse" },
      { questionFr: "Que doutent beaucoup de gens à propos de la réforme ?", questionJa: "多くの人が改革について疑っていることは?", options: ["qu'elle réponde aux besoins actuels", "qu'elle coûte de l'argent", "qu'elle soit publiée", "qu'elle existe"], correctAnswer: "qu'elle réponde aux besoins actuels" },
      { questionFr: "Que pourront analyser les experts une fois les détails publiés ?", questionJa: "詳細発表後に専門家が分析できることは?", options: ["les conséquences budgétaires", "la météo", "le nombre d'élus", "la couleur du logo"], correctAnswer: "les conséquences budgétaires" }
    ]
  },
  w8r2: {
    titleFr: "Éditorial : la nécessité de vérifier ses sources", titleJa: "社説:情報源を確認する必要性",
    textFr: "Il est essentiel que chaque citoyen ait développé un minimum d'esprit critique avant de partager une information sur les réseaux sociaux. Il n'est pas rare qu'une fausse nouvelle se soit propagée plus vite qu'un correctif officiel, causant des dégâts parfois irréversibles. Une fois qu'une rumeur aura circulé suffisamment longtemps, il devient très difficile de convaincre le public de la véracité des faits réels. C'est pourquoi il est regrettable que les écoles n'aient pas encore toutes intégré, dans leurs programmes, une véritable éducation aux médias. Dès que cette lacune aura été comblée, on peut espérer que la désinformation perdra une partie de son pouvoir.",
    textJa: "各市民がソーシャルネットワークで情報を共有する前に最低限の批判的思考力を身につけていることが不可欠である。フェイクニュースが公式の訂正よりも速く広まり、時には取り返しのつかない被害を引き起こすことは珍しくない。うわさが十分長く広まってしまうと、実際の事実の真実性について大衆を納得させることは非常に難しくなる。だからこそ、すべての学校がまだメディア教育を教育課程に本当に取り入れていないことは残念である。この不足が解消されたら、デマがその力の一部を失うことが期待できる。",
    questions: [
      { questionFr: "Que doit avoir développé chaque citoyen selon l'éditorial ?", questionJa: "社説によると各市民が身につけているべきものは?", options: ["un esprit critique", "un compte bancaire", "une voiture", "un diplôme"], correctAnswer: "un esprit critique" },
      { questionFr: "Que peut faire une fausse nouvelle selon le texte ?", questionJa: "テキストによるとフェイクニュースがしうることは?", options: ["se propager plus vite qu'un correctif", "disparaître immédiatement", "être toujours vraie", "être interdite partout"], correctAnswer: "se propager plus vite qu'un correctif" },
      { questionFr: "Que regrette l'auteur de l'éditorial ?", questionJa: "社説の筆者が残念に思っていることは?", options: ["le manque d'éducation aux médias dans les écoles", "le prix des journaux", "le manque de télévisions", "le nombre de journalistes"], correctAnswer: "le manque d'éducation aux médias dans les écoles" }
    ]
  },
  w8r3: {
    titleFr: "La désinformation à l'ère numérique", titleJa: "デジタル時代のデマ",
    textFr: "Bien que les plateformes numériques aient mis en place des outils de vérification, il semble que la désinformation continue de se répandre rapidement. Les chercheurs regrettent que le grand public n'ait pas toujours accès à des outils simples pour recouper les informations. Il est possible qu'une partie de la population ait perdu confiance dans les médias traditionnels, ce qui faciliterait la diffusion de contenus non vérifiés. Pour lutter contre ce phénomène, il faudrait que les gouvernements, les plateformes et les citoyens aient collaboré efficacement avant que la situation ne s'aggrave davantage.",
    textJa: "デジタルプラットフォームが検証ツールを導入したとはいえ、デマは依然として急速に広まっているようだ。研究者たちは、一般市民が情報を照合するための簡単な手段を常に持っているわけではないことを残念に思っている。一部の人々が従来のメディアへの信頼を失った可能性があり、それが未検証のコンテンツの拡散を容易にしているだろう。この現象に対抗するには、状況がさらに悪化する前に、政府、プラットフォーム、市民が効果的に協力していることが必要だろう。",
    questions: [
      { questionFr: "Que regrettent les chercheurs ?", questionJa: "研究者たちが残念に思っていることは?", options: ["le manque d'outils simples pour recouper les informations", "le prix d'internet", "le manque de smartphones", "le manque de journaux papier"], correctAnswer: "le manque d'outils simples pour recouper les informations" },
      { questionFr: "Qu'est-ce qui faciliterait la diffusion de contenus non vérifiés ?", questionJa: "未検証コンテンツの拡散を容易にするものは?", options: ["la perte de confiance dans les médias traditionnels", "le prix des journaux", "le beau temps", "les vacances scolaires"], correctAnswer: "la perte de confiance dans les médias traditionnels" },
      { questionFr: "Qui devrait collaborer selon le texte ?", questionJa: "テキストによると協力すべき者は?", options: ["gouvernements, plateformes et citoyens", "seulement les gouvernements", "seulement les citoyens", "personne"], correctAnswer: "gouvernements, plateformes et citoyens" }
    ]
  },

  // ---- Bilan du mois 2 (semaine 8, jour 7) — couvre les semaines 5 à 8 — bilan final ----
  w8rr: {
    titleFr: "Bilan final : le parcours de Nao, deux mois plus tard", titleJa: "最終総まとめ:ナオの2ヶ月間の道のり",
    textFr: "Deux mois après avoir commencé son nouveau travail dans une start-up technologique, Nao repensait à tout ce qu'elle avait appris. Ce qui l'avait le plus marquée, c'était la rapidité avec laquelle l'intelligence artificielle transformait les méthodes de travail de son équipe. Elle se souvenait d'une réunion où un collègue avait expliqué ce dont dépendait la performance de leurs algorithmes, et auquel elle n'avait alors rien compris. Quelques semaines plus tard, elle avait dû s'absenter du bureau : elle avait mal à la gorge et se sentait épuisée depuis plusieurs jours. Le médecin lui avait annoncé qu'elle aurait besoin d'une semaine de repos, ce qui lui avait permis, une fois rétablie, de mieux gérer son stress grâce à la méditation, une pratique qu'elle avait fini par apprécier après quelques jours d'hésitation. De retour au bureau, elle avait rejoint un petit groupe passionné d'art qui organisait des sorties le week-end. Ensemble, ils avaient visité une exposition d'art contemporain dont les installations, en jouant avec la lumière, avaient créé une expérience immersive saisissante. Certains collègues avaient eu un avis mitigé, mais Nao, elle, avait été profondément touchée. Enfin, cette semaine-là, toute l'équipe avait suivi avec attention les actualités concernant une nouvelle réforme numérique. Un journaliste avait publié un article expliquant que, dès que le texte de loi aurait été voté, les entreprises technologiques devraient revoir leurs pratiques concernant les données personnelles. Nao était heureuse que son équipe ait déjà anticipé ces changements. En repensant à ces deux mois, elle se dit qu'elle avait progressé non seulement en français, mais aussi dans sa capacité à s'adapter à un environnement en perpétuel changement.",
    textJa: "テクノロジー系スタートアップで新しい仕事を始めて2ヶ月後、ナオは学んできたことすべてを思い返していた。彼女が最も印象的だったのは、人工知能がチームの働き方をどれほど速く変えたかということだった。彼女は、ある同僚がアルゴリズムの性能が何に依存しているかを説明した会議のことを覚えていたが、当時はまったく理解できなかった。数週間後、彼女はオフィスを休まなければならなかった:数日前から喉が痛く、疲れ切っていたのだ。医者は1週間の休養が必要だと告げ、それによって回復した後、彼女は瞑想のおかげでストレスをよりよく管理できるようになった。瞑想は最初のためらいの数日間を経て、彼女が好きになった習慣だった。オフィスに戻ると、彼女は週末に外出を企画する芸術好きの小さなグループに参加した。一緒に、彼らは現代美術展を訪れ、そのインスタレーションは光を用いて印象的な没入感のある体験を作り出していた。一部の同僚は賛否両論の意見を持っていたが、ナオ自身は深く感動した。最後に、その週、チーム全体は新しいデジタル改革に関するニュースを注意深く追っていた。ある記者は、法案が採決されたらすぐに、テクノロジー企業は個人データに関する慣行を見直さなければならないと説明する記事を発表した。ナオは自分のチームがすでにこれらの変化を予測していたことを嬉しく思った。この2ヶ月を振り返って、彼女はフランス語だけでなく、絶えず変化する環境に適応する能力においても進歩したと思った。",
    questions: [
      { questionFr: "Qu'est-ce qui a le plus marqué Nao dans son travail ?", questionJa: "仕事の中でナオが最も印象を受けたことは?", options: ["le salaire", "la rapidité de transformation par l'IA", "le bureau", "les horaires"], correctAnswer: "la rapidité de transformation par l'IA" },
      { questionFr: "Pourquoi Nao s'est-elle absentée du bureau ?", questionJa: "ナオがオフィスを休んだ理由は?", options: ["elle était en vacances", "elle était malade (mal à la gorge, épuisée)", "elle a changé de travail", "elle a démissionné"], correctAnswer: "elle était malade (mal à la gorge, épuisée)" },
      { questionFr: "Comment Nao a-t-elle appris à gérer son stress ?", questionJa: "ナオがストレス管理を学んだ方法は?", options: ["en faisant du sport", "grâce à la méditation", "en dormant plus", "en changeant de métier"], correctAnswer: "grâce à la méditation" },
      { questionFr: "Qu'ont visité Nao et ses collègues le week-end ?", questionJa: "ナオと同僚たちが週末に訪れたものは?", options: ["un musée d'histoire", "une exposition d'art contemporain", "un parc d'attractions", "un cinéma"], correctAnswer: "une exposition d'art contemporain" },
      { questionFr: "Que devront revoir les entreprises technologiques une fois la loi votée ?", questionJa: "法律が採決されたらテクノロジー企業が見直すべきことは?", options: ["leurs pratiques concernant les données personnelles", "leurs bureaux", "leurs logos", "leurs horaires"], correctAnswer: "leurs pratiques concernant les données personnelles" },
      { questionFr: "Dans quels deux domaines Nao pense-t-elle avoir progressé ?", questionJa: "ナオが進歩したと思う2つの分野は?", options: ["le sport et la cuisine", "le français et la capacité d'adaptation", "la musique et le dessin", "la finance et le droit"], correctAnswer: "le français et la capacité d'adaptation" }
    ]
  },

  // ---- Semaine 9 : Le style journalistique ----
  w9r1: {
    titleFr: "Anatomie d'un article de presse", titleJa: "報道記事の構造",
    textFr: "Un article de presse suit généralement une structure précise. Le titre, souvent nominalisé, doit accrocher le lecteur en quelques mots. Le chapô, ce court paragraphe introductif, résume l'essentiel : qui, quoi, où, quand. Le corps de l'article développe ensuite les détails, du plus important au moins important. Cette organisation permet au lecteur pressé de saisir l'information dès les premières lignes, même s'il n'a pas le temps de lire l'article en entier.",
    textJa: "報道記事は一般的に明確な構造に従う。しばしば名詞化された見出しは、数語で読者の興味を引かなければならない。この短い導入段落であるリード文は、誰が、何を、どこで、いつ、という要点をまとめる。その後、記事本文は最も重要なことから重要度の低いことへと詳細を展開する。この構成により、急いでいる読者は記事全体を読む時間がなくても、最初の数行から情報をつかむことができる。",
    questions: [
      { questionFr: "Que doit faire le titre selon le texte ?", questionJa: "テキストによると見出しがすべきことは?", options: ["accrocher le lecteur", "être très long", "contenir un verbe conjugué", "être caché"], correctAnswer: "accrocher le lecteur" },
      { questionFr: "Que résume le chapô ?", questionJa: "リード文がまとめるものは?", options: ["qui, quoi, où, quand", "seulement la date", "l'opinion du journaliste", "la conclusion"], correctAnswer: "qui, quoi, où, quand" },
      { questionFr: "Comment le corps de l'article est-il organisé ?", questionJa: "記事本文はどう構成されているか?", options: ["du plus important au moins important", "par ordre alphabétique", "au hasard", "du moins important au plus important"], correctAnswer: "du plus important au moins important" }
    ]
  },
  w9r2: {
    titleFr: "Une dépêche transformée en titre", titleJa: "見出しに変換された配信記事",
    textFr: "La dépêche annonçait : « Le conseil municipal a voté hier soir la construction d'un nouveau pont. » Le lendemain, le journal local titrait simplement : « Vote pour la construction d'un pont. » Cette transformation illustre bien le travail de nominalisation : la phrase verbale devient un groupe nominal condensé, plus percutant pour un titre. Le rédacteur en chef a d'ailleurs précisé que chaque titre devait tenir sur une seule ligne, sans jamais sacrifier la clarté de l'information.",
    textJa: "配信記事は「市議会は昨夜、新しい橋の建設を採決した」と報じた。翌日、地元新聞は単に「橋の建設のための投票」と見出しをつけた。この変換は名詞化の作業をよく示している:動詞文が凝縮された名詞句になり、見出しとしてより力強くなる。編集長は、情報の明確さを犠牲にすることなく、各見出しが一行に収まるべきだとも明言していた。",
    questions: [
      { questionFr: "Que disait la dépêche originale ?", questionJa: "元の配信記事が伝えていたことは?", options: ["le conseil a voté la construction d'un pont", "le pont a été détruit", "le maire a démissionné", "rien de précis"], correctAnswer: "le conseil a voté la construction d'un pont" },
      { questionFr: "Que devient la phrase verbale dans le titre ?", questionJa: "見出しにおいて動詞文はどうなるか?", options: ["un groupe nominal condensé", "une question", "une citation", "un dialogue"], correctAnswer: "un groupe nominal condensé" },
      { questionFr: "Que précise le rédacteur en chef à propos des titres ?", questionJa: "編集長が見出しについて明言したことは?", options: ["ils doivent tenir sur une ligne", "ils doivent être en anglais", "ils doivent contenir une question", "ils doivent être longs"], correctAnswer: "ils doivent tenir sur une ligne" }
    ]
  },
  w9r3: {
    titleFr: "Le métier de correcteur", titleJa: "校正者の仕事",
    textFr: "Avant publication, chaque article passe entre les mains d'un correcteur. Ce dernier vérifie l'orthographe, la grammaire, mais aussi la cohérence du style et l'angle choisi par le journaliste. Un bon correcteur doit supprimer le superflu sans dénaturer le propos original. Dans les grandes rédactions, ce travail se fait sous pression, car il faut boucler le numéro avant une heure précise, chaque soir.",
    textJa: "掲載前に、各記事は校正者の手を通る。校正者は正字法、文法だけでなく、文体の一貫性や記者が選んだ切り口も確認する。良い校正者は、元の意図を損なうことなく余分なものを削らなければならない。大きな編集部では、毎晩決まった時刻までに号を締め切らなければならないため、この作業はプレッシャーの中で行われる。",
    questions: [
      { questionFr: "Que vérifie le correcteur ?", questionJa: "校正者が確認することは?", options: ["l'orthographe et la grammaire", "seulement les images", "le prix du journal", "les abonnements"], correctAnswer: "l'orthographe et la grammaire" },
      { questionFr: "Que doit faire un bon correcteur sans dénaturer le propos ?", questionJa: "良い校正者が意図を損なわずにすべきことは?", options: ["supprimer le superflu", "ajouter des titres", "changer l'auteur", "traduire l'article"], correctAnswer: "supprimer le superflu" },
      { questionFr: "Pourquoi ce travail se fait-il sous pression ?", questionJa: "この作業がプレッシャーの中で行われる理由は?", options: ["il faut boucler le numéro à une heure précise", "il n'y a pas assez de correcteurs", "le salaire est trop bas", "les journalistes sont absents"], correctAnswer: "il faut boucler le numéro à une heure précise" }
    ]
  },
  w9rr: {
    titleFr: "Bilan de la semaine 9 : le style journalistique", titleJa: "第9週の総まとめ:報道の文体",
    textFr: "Léa, jeune journaliste, découvrait cette semaine les coulisses de la rédaction. Son rédacteur en chef lui a d'abord expliqué comment transformer une phrase verbale en titre nominalisé : « Le maire a annoncé une réforme » devient « Annonce d'une réforme municipale ». Léa a compris que ce travail de condensation permettait d'accrocher le lecteur en quelques mots seulement. Elle a ensuite rédigé son premier chapô, résumant l'essentiel de son article en deux phrases. Le correcteur, en relisant son texte, lui a conseillé de supprimer le superflu : certaines phrases répétaient une information déjà donnée dans le titre. Le soir, alors que l'équipe bouclait le numéro, Léa a compris que chaque mot comptait dans ce style dépouillé et percutant propre à la presse.",
    textJa: "若い記者のレアは、今週編集部の裏側を発見していた。編集長はまず、動詞文を名詞化された見出しに変換する方法を彼女に説明した:「市長が改革を発表した」は「市の改革の発表」になる。レアは、この凝縮の作業が数語だけで読者の興味を引くことを可能にすると理解した。彼女はその後、自分の最初のリード文を書き、記事の要点を2文でまとめた。校正者は彼女の文章を読み返しながら、余分なものを削るよう助言した:一部の文が見出しで既に伝えられた情報を繰り返していたのだ。夜、チームが号を締め切る中、レアは、報道特有のこの簡素で力強い文体において、すべての言葉が重要であることを理解した。",
    questions: [
      { questionFr: "Que transforme le rédacteur en chef pour Léa ?", questionJa: "編集長がレアのために変換したものは?", options: ["une phrase verbale en titre nominalisé", "un titre en phrase verbale", "un article en photo", "une photo en article"], correctAnswer: "une phrase verbale en titre nominalisé" },
      { questionFr: "Que résume le chapô rédigé par Léa ?", questionJa: "レアが書いたリード文がまとめるものは?", options: ["l'essentiel de l'article", "la météo", "son opinion personnelle", "sa biographie"], correctAnswer: "l'essentiel de l'article" },
      { questionFr: "Que conseille le correcteur à Léa ?", questionJa: "校正者がレアに助言したことは?", options: ["supprimer le superflu", "ajouter plus de détails", "changer de sujet", "écrire plus vite"], correctAnswer: "supprimer le superflu" },
      { questionFr: "Que comprend Léa à propos du style journalistique ?", questionJa: "報道の文体についてレアが理解したことは?", options: ["chaque mot compte", "les longs textes sont préférés", "le style importe peu", "il faut écrire lentement"], correctAnswer: "chaque mot compte" }
    ]
  },

  // ---- Semaine 10 : Débats et contre-arguments ----
  w10r1: {
    titleFr: "Un débat sur la semaine de quatre jours", titleJa: "週4日勤務についての議論",
    textFr: "Bien que la semaine de quatre jours séduise de plus en plus d'entreprises, elle suscite encore de nombreuses réserves. Certains employeurs concèdent que la productivité peut rester stable, voire augmenter. Toutefois, d'autres objectent que ce modèle ne convient pas à tous les secteurs, notamment ceux qui nécessitent une présence continue. Le débat reste ouvert, sauf que, sur le terrain, de plus en plus d'entreprises testent ce format avec des résultats plutôt encourageants.",
    textJa: "週4日勤務はますます多くの企業を魅了しているとはいえ、依然として多くの懸念を引き起こしている。一部の雇用主は、生産性が安定したまま、あるいは増加する可能性があることを認めている。しかし、他の人々は、このモデルがすべての業種、特に継続的な対応が必要な業種には適さないと異論を述べている。議論は依然として続いているが、現場では、ますます多くの企業がこの形式を試し、かなり前向きな結果を得ている。",
    questions: [
      { questionFr: "Que concèdent certains employeurs ?", questionJa: "一部の雇用主が認めていることは?", options: ["la productivité peut rester stable", "les salaires doivent baisser", "le modèle est parfait", "il n'y a aucun problème"], correctAnswer: "la productivité peut rester stable" },
      { questionFr: "Que soutiennent d'autres personnes ?", questionJa: "他の人々が主張していることは?", options: ["ce modèle ne convient pas à tous les secteurs", "il faut l'interdire", "tout le monde est d'accord", "cela coûte trop cher"], correctAnswer: "ce modèle ne convient pas à tous les secteurs" },
      { questionFr: "Que se passe-t-il sur le terrain selon le texte ?", questionJa: "テキストによると現場で起きていることは?", options: ["de plus en plus d'entreprises testent ce format", "personne ne teste ce format", "le format est abandonné", "les résultats sont négatifs"], correctAnswer: "de plus en plus d'entreprises testent ce format" }
    ]
  },
  w10r2: {
    titleFr: "Réfuter un argument avec méthode", titleJa: "論拠を体系的に反論する",
    textFr: "Pour réfuter un argument efficacement, il ne suffit pas de le contredire brutalement. Il faut d'abord reconnaître le point valable qu'il contient, puis expliquer pourquoi il ne suffit pas à invalider la position générale. Un bon débatteur soulève une objection précise plutôt qu'une critique vague, et propose toujours une alternative constructive. C'est ainsi que naît un dialogue constructif plutôt qu'un simple échange de reproches.",
    textJa: "論拠を効果的に反論するには、単に激しく異論を述べるだけでは十分ではない。まずその中に含まれる妥当な指摘を認め、それが全体的な立場を無効にするには十分でない理由を説明する必要がある。良い討論者は、曖昧な批判よりも明確な異議を提起し、常に建設的な代替案を提案する。こうして単なる非難の交換ではなく、建設的な対話が生まれる。",
    questions: [
      { questionFr: "Que faut-il faire avant de réfuter un argument ?", questionJa: "論拠を反論する前にすべきことは?", options: ["reconnaître le point valable qu'il contient", "l'ignorer complètement", "crier plus fort", "changer de sujet"], correctAnswer: "reconnaître le point valable qu'il contient" },
      { questionFr: "Que soulève un bon débatteur ?", questionJa: "良い討論者が提起することは?", options: ["une objection précise", "une critique vague", "aucune objection", "une insulte"], correctAnswer: "une objection précise" },
      { questionFr: "Qu'est-ce qui naît d'une bonne réfutation ?", questionJa: "良い反論から生まれるものは?", options: ["un dialogue constructif", "une dispute", "un silence", "une rupture"], correctAnswer: "un dialogue constructif" }
    ]
  },
  w10r3: {
    titleFr: "Un débat télévisé bien mené", titleJa: "うまく進行されたテレビ討論",
    textFr: "Le modérateur a su gérer ce débat avec beaucoup d'habileté. Chaque camp a pu prendre la parole à tour de rôle, sans être interrompu. Quoique les positions restent opposées, l'échange est resté courtois du début à la fin. À moins que de nouveaux éléments ne surviennent, ce débat ne tranchera probablement pas la question, mais il aura au moins permis de clarifier les positions de chacun.",
    textJa: "司会者はこの討論を非常に巧みに進行することができた。各陣営は中断されることなく順番に発言することができた。立場は対立したままだけれども、意見交換は最初から最後まで礼儀正しいままだった。新しい要素が現れない限り、この討論はおそらく問題に決着をつけることはないだろうが、少なくとも各自の立場を明確にすることを可能にした。",
    questions: [
      { questionFr: "Comment le modérateur a-t-il géré le débat ?", questionJa: "司会者はどのように討論を進行したか?", options: ["avec beaucoup d'habileté", "très mal", "en criant", "en dormant"], correctAnswer: "avec beaucoup d'habileté" },
      { questionFr: "Comment l'échange est-il resté du début à la fin ?", questionJa: "意見交換は最初から最後までどうだったか?", options: ["courtois", "violent", "silencieux", "confus"], correctAnswer: "courtois" },
      { questionFr: "Qu'a permis ce débat selon le texte ?", questionJa: "テキストによるとこの討論が可能にしたことは?", options: ["clarifier les positions de chacun", "trancher définitivement la question", "mettre fin au sujet", "faire taire un camp"], correctAnswer: "clarifier les positions de chacun" }
    ]
  },
  w10rr: {
    titleFr: "Bilan de la semaine 10 : débats et contre-arguments", titleJa: "第10週の総まとめ:議論と反論",
    textFr: "Cette semaine, la classe de Karim a organisé un débat sur la semaine de quatre jours. Bien que le sujet divise, chaque élève a dû apprendre à concéder un point avant de contredire. Un premier élève a reconnu que ce modèle pouvait améliorer la qualité de vie, sauf qu'il craignait une baisse de productivité dans certains secteurs. Un deuxième élève a réfuté cet argument en expliquant que plusieurs entreprises avaient déjà testé le modèle avec succès, à moins que les études citées ne soient biaisées, a objecté un troisième élève. Le modérateur, qui n'était autre que le professeur, a veillé à ce que l'échange reste courtois. Il a rappelé qu'un bon débat ne consiste pas à écraser l'autre camp, mais à construire ensemble, par la concession et la réfutation, une compréhension plus nuancée du sujet.",
    textJa: "今週、カリムのクラスは週4日勤務についての討論を行った。この話題は意見を分けるものだけれども、各生徒は反論する前に一点を譲歩することを学ばなければならなかった。最初の生徒は、このモデルが生活の質を改善できることを認めたが、一部の業種で生産性の低下を懸念していた。二人目の生徒は、複数の企業が既にこのモデルを成功させて試したと説明してこの論拠に反論したが、三人目の生徒は、引用された研究が偏っているのではないかと異議を述べた。司会者、実は教師だったのだが、彼は意見交換が礼儀正しいものであるよう気を配った。彼は、良い討論とは相手の陣営を打ち負かすことではなく、譲歩と反論を通じて、その話題についてより繊細な理解を共に構築することだと改めて伝えた。",
    questions: [
      { questionFr: "Que doit apprendre chaque élève avant de contredire ?", questionJa: "反論する前に各生徒が学ぶべきことは?", options: ["concéder un point", "crier plus fort", "changer de sujet", "quitter la classe"], correctAnswer: "concéder un point" },
      { questionFr: "Que craint le premier élève ?", questionJa: "最初の生徒が懸念していることは?", options: ["une baisse de productivité", "une hausse des salaires", "la fermeture de l'école", "un manque de vacances"], correctAnswer: "une baisse de productivité" },
      { questionFr: "Qui est le modérateur du débat ?", questionJa: "討論の司会者は誰か?", options: ["le professeur", "un élève", "le directeur", "un parent"], correctAnswer: "le professeur" },
      { questionFr: "Que rappelle le modérateur sur le bon débat ?", questionJa: "司会者が良い討論について改めて伝えたことは?", options: ["il faut construire une compréhension nuancée ensemble", "il faut écraser l'autre camp", "il faut parler le plus fort possible", "il faut éviter tout désaccord"], correctAnswer: "il faut construire une compréhension nuancée ensemble" }
    ]
  },

  // ---- Semaine 11 : Rhétorique et persuasion ----
  w11r1: {
    titleFr: "L'art du discours persuasif", titleJa: "説得力のある演説の技術",
    textFr: "Ce qui distingue un bon orateur, c'est sa capacité à capter l'attention dès les premières secondes. Il utilise souvent une question rhétorique ou une formule choc pour éveiller la curiosité. Ensuite, il construit son argumentation par gradation, du point le plus faible au plus fort, avant de conclure par une phrase mémorable. Ainsi s'explique le succès de nombreux discours historiques, encore cités aujourd'hui.",
    textJa: "良い演説者を特徴づけるのは、最初の数秒から注意を引く能力である。彼らはしばしば修辞疑問や衝撃的な表現を使って興味を喚起する。その後、最も弱い点から最も強い点へと漸層的に論証を組み立て、記憶に残る一文で結論づける。このようにして、今日でも引用される多くの歴史的な演説の成功が説明される。",
    questions: [
      { questionFr: "Qu'est-ce qui distingue un bon orateur ?", questionJa: "良い演説者を特徴づけるものは?", options: ["sa capacité à capter l'attention", "sa taille", "son âge", "son accent"], correctAnswer: "sa capacité à capter l'attention" },
      { questionFr: "Comment l'orateur construit-il son argumentation ?", questionJa: "演説者はどのように論証を組み立てるか?", options: ["par gradation", "au hasard", "en une seule phrase", "en silence"], correctAnswer: "par gradation" },
      { questionFr: "Comment se termine un bon discours persuasif ?", questionJa: "良い説得力のある演説はどう終わるか?", options: ["par une phrase mémorable", "par un silence", "par une question sans réponse", "par des excuses"], correctAnswer: "par une phrase mémorable" }
    ]
  },
  w11r2: {
    titleFr: "Les figures de style au service de l'émotion", titleJa: "感情に寄り添うレトリックの技法",
    textFr: "Les figures de rhétorique ne sont pas de simples ornements : elles servent à toucher l'auditoire émotionnellement. Une métaphore bien choisie rend une idée abstraite plus concrète. Une anaphore, en répétant une même structure, crée un effet de martèlement qui reste dans les mémoires. Ce qui compte, c'est que ces figures restent au service du message et ne deviennent jamais un simple effet de style vide de sens.",
    textJa: "レトリックの技法は単なる装飾ではない:それらは聴衆の感情に訴えるために役立つ。うまく選ばれた隠喩は抽象的な考えをより具体的にする。アナフォラは同じ構造を繰り返すことで、記憶に残る反復効果を生み出す。重要なのは、これらの技法がメッセージに役立つものであり続け、意味のない単なる文体効果にならないことである。",
    questions: [
      { questionFr: "Que servent les figures de rhétorique selon le texte ?", questionJa: "テキストによるとレトリックの技法が役立つことは?", options: ["toucher l'auditoire émotionnellement", "allonger le discours", "compliquer le texte", "rien de particulier"], correctAnswer: "toucher l'auditoire émotionnellement" },
      { questionFr: "Que fait une métaphore bien choisie ?", questionJa: "うまく選ばれた隠喩がすることは?", options: ["rend une idée abstraite plus concrète", "complique le message", "supprime l'émotion", "rend le texte plus long"], correctAnswer: "rend une idée abstraite plus concrète" },
      { questionFr: "Que ne doivent jamais devenir les figures de style ?", questionJa: "レトリックの技法が決してなってはならないものは?", options: ["un effet vide de sens", "un outil utile", "une aide à la mémoire", "un moyen de persuasion"], correctAnswer: "un effet vide de sens" }
    ]
  },
  w11r3: {
    titleFr: "Un discours qui a marqué les esprits", titleJa: "人々の心に残った演説",
    textFr: "La présidente de l'association s'est adressée à l'auditoire avec un ton solennel. Elle a martelé une seule idée tout au long de son discours : l'urgence d'agir ensemble. Sa tribune, publiée le lendemain dans un grand journal, a été largement partagée. Peut-être son discours restera-t-il dans les mémoires, non pas pour sa longueur, mais pour la force tranquille de sa conviction.",
    textJa: "その協会の会長は厳粛な口調で聴衆に語りかけた。彼女は演説全体を通してただ一つの考えを繰り返し強調した:共に行動する緊急性である。翌日大手新聞に掲載された彼女の論壇記事は広く共有された。たぶん彼女の演説は、その長さのためではなく、その確信の静かな力のために、人々の記憶に残るだろう。",
    questions: [
      { questionFr: "Avec quel ton la présidente s'est-elle exprimée ?", questionJa: "会長はどんな口調で話したか?", options: ["un ton solennel", "un ton familier", "un ton comique", "un ton indifférent"], correctAnswer: "un ton solennel" },
      { questionFr: "Quelle idée a-t-elle martelée ?", questionJa: "彼女が繰り返し強調した考えは?", options: ["l'urgence d'agir ensemble", "l'importance des vacances", "le prix des billets", "la météo"], correctAnswer: "l'urgence d'agir ensemble" },
      { questionFr: "Où a été publiée sa tribune ?", questionJa: "彼女の論壇記事が掲載された場所は?", options: ["dans un grand journal", "sur une affiche", "dans un livre", "nulle part"], correctAnswer: "dans un grand journal" }
    ]
  },
  w11rr: {
    titleFr: "Bilan de la semaine 11 : rhétorique et persuasion", titleJa: "第11週の総まとめ:レトリックと説得",
    textFr: "Cette semaine, Marc préparait un discours pour un concours d'éloquence. Son professeur lui a d'abord conseillé de capter l'attention dès les premières secondes avec une question rhétorique. Marc a choisi de demander : « Que ferions-nous si nous n'avions plus le choix ? » Ce qui devait suivre, c'est une argumentation construite par gradation, lui a expliqué son professeur. Marc a donc organisé ses trois arguments du plus faible au plus fort, en utilisant une anaphore pour marquer les esprits : « Nous devons agir. Nous devons agir maintenant. Nous devons agir ensemble. » Ainsi s'est construit un discours à la fois structuré et émouvant. Le jour du concours, peut-être grâce à cette préparation minutieuse, réussira-t-il à convaincre le jury. Ce qui importait avant tout pour Marc, c'était de rester sincère tout en maîtrisant les techniques de la rhétorique.",
    textJa: "今週、マルクは弁論コンテストのための演説を準備していた。彼の先生はまず、修辞疑問を使って最初の数秒から注意を引くよう助言した。マルクは「もし選択の余地がなくなったら、私たちは何をするだろうか?」と問うことを選んだ。その後に続くべきものは、漸層的に構成された論証だと先生は説明した。そこでマルクは3つの論拠を最も弱いものから最も強いものへと組み立て、人々の心に残すためにアナフォラを使った:「私たちは行動しなければならない。今行動しなければならない。共に行動しなければならない。」このようにして、構成がとれていて感動的な演説が組み立てられた。コンテストの日、おそらくこの入念な準備のおかげで、彼は審査員を納得させることに成功するだろう。マルクにとって何よりも重要だったのは、レトリックの技法を身につけながらも誠実であり続けることだった。",
    questions: [
      { questionFr: "Que conseille le professeur à Marc en premier ?", questionJa: "先生がマルクに最初に助言したことは?", options: ["capter l'attention avec une question rhétorique", "parler très fort", "lire un livre", "chanter"], correctAnswer: "capter l'attention avec une question rhétorique" },
      { questionFr: "Comment Marc organise-t-il ses arguments ?", questionJa: "マルクはどのように論拠を組み立てたか?", options: ["du plus faible au plus fort", "au hasard", "du plus fort au plus faible", "en une seule phrase"], correctAnswer: "du plus faible au plus fort" },
      { questionFr: "Quelle figure de style Marc utilise-t-il pour marquer les esprits ?", questionJa: "マルクが人々の心に残すために使った技法は?", options: ["une anaphore", "une métaphore", "une hyperbole", "une antithèse"], correctAnswer: "une anaphore" },
      { questionFr: "Qu'est-ce qui importe avant tout pour Marc ?", questionJa: "マルクにとって何よりも重要なことは?", options: ["rester sincère", "gagner à tout prix", "parler longtemps", "impressionner par des mots compliqués"], correctAnswer: "rester sincère" }
    ]
  },

  // ---- Semaine 12 : Bilan trimestriel (mois 3) ----
  w12r1: {
    titleFr: "Relire ses titres avant publication", titleJa: "掲載前に見出しを読み返す",
    textFr: "À la fin du mois, la rédaction organise toujours une relecture collective des meilleurs titres publiés. Ce qui frappe, c'est la diversité des techniques employées : certains titres misent sur la nominalisation pour être percutants, d'autres sur une question rhétorique pour intriguer. Le rédacteur en chef rappelle que, quelle que soit la technique choisie, la clarté doit toujours primer sur l'effet de style.",
    textJa: "月末に、編集部は常に発表された最良の見出しの集団的な読み返しを行う。印象的なのは、使われた技法の多様性である:一部の見出しは力強くあるために名詞化に頼り、他は興味を引くために修辞疑問に頼る。編集長は、どの技法が選ばれようとも、明確さが常に文体の効果より優先されるべきだと改めて伝える。",
    questions: [
      { questionFr: "Que fait la rédaction à la fin du mois ?", questionJa: "月末に編集部がすることは?", options: ["une relecture collective des meilleurs titres", "une fête", "une grève", "un voyage"], correctAnswer: "une relecture collective des meilleurs titres" },
      { questionFr: "Sur quoi misent certains titres ?", questionJa: "一部の見出しが頼っているものは?", options: ["la nominalisation", "la couleur", "la musique", "le silence"], correctAnswer: "la nominalisation" },
      { questionFr: "Que doit toujours primer selon le rédacteur en chef ?", questionJa: "編集長によると常に優先されるべきものは?", options: ["la clarté", "la longueur", "l'humour", "la vitesse"], correctAnswer: "la clarté" }
    ]
  },
  w12r2: {
    titleFr: "Un débat de fin de trimestre", titleJa: "学期末の討論",
    textFr: "Pour clore le trimestre, les élèves ont organisé un débat sur l'usage des réseaux sociaux par les mineurs. Bien que les avis restent partagés, chacun a dû concéder au moins un point valable à l'équipe adverse avant de présenter sa propre objection. Le professeur a salué la qualité des contre-arguments, soulignant que la nuance rendait le débat bien plus riche qu'une simple opposition frontale.",
    textJa: "学期を終えるにあたり、生徒たちは未成年者のソーシャルネットワーク使用についての討論を行った。意見は分かれたままだったけれども、それぞれが自分の異論を提示する前に、少なくとも一つの妥当な指摘を相手陣営に譲歩しなければならなかった。教師は反論の質を称賛し、ニュアンスが単純な正面対立よりも討論をはるかに豊かにすると強調した。",
    questions: [
      { questionFr: "Sur quoi porte le débat de fin de trimestre ?", questionJa: "学期末の討論のテーマは?", options: ["l'usage des réseaux sociaux par les mineurs", "la cuisine", "le sport", "la météo"], correctAnswer: "l'usage des réseaux sociaux par les mineurs" },
      { questionFr: "Que doit concéder chaque élève ?", questionJa: "各生徒が譲歩しなければならないことは?", options: ["au moins un point valable à l'équipe adverse", "rien du tout", "toute la discussion", "son opinion complète"], correctAnswer: "au moins un point valable à l'équipe adverse" },
      { questionFr: "Que souligne le professeur ?", questionJa: "教師が強調したことは?", options: ["la nuance enrichit le débat", "il faut éviter tout désaccord", "il faut parler fort", "le débat était inutile"], correctAnswer: "la nuance enrichit le débat" }
    ]
  },
  w12r3: {
    titleFr: "Un discours de fin d'année mémorable", titleJa: "印象的な年末の演説",
    textFr: "Ce qui a marqué les esprits lors de la cérémonie, c'est le discours de la directrice. Ainsi s'est-elle adressée aux étudiants, avec une gradation soigneusement construite, du simple encouragement à l'appel à l'action. Peut-être se souviendra-t-on longtemps de sa formule finale, reprise depuis par de nombreux élèves : « Ce que nous construisons aujourd'hui, c'est notre avenir commun. »",
    textJa: "式典で人々の心に残ったのは、校長の演説だった。このようにして彼女は、単純な励ましから行動の呼びかけへと注意深く構成された漸層法をもって、学生たちに語りかけた。たぶん、彼女の最後の言葉は長く記憶され、それ以来多くの生徒によって引用されている:「私たちが今日築いているもの、それは私たちの共通の未来である。」",
    questions: [
      { questionFr: "Qui prononce le discours mémorable ?", questionJa: "印象的な演説をしたのは?", options: ["la directrice", "un élève", "un parent", "un journaliste"], correctAnswer: "la directrice" },
      { questionFr: "Comment le discours est-il construit ?", questionJa: "演説はどのように構成されているか?", options: ["par gradation", "au hasard", "en une seule phrase", "en silence"], correctAnswer: "par gradation" },
      { questionFr: "Quelle formule finale est reprise par les élèves ?", questionJa: "生徒たちに引用される最後の言葉は?", options: ["Ce que nous construisons aujourd'hui, c'est notre avenir commun", "Au revoir tout le monde", "Bonne chance", "Rien de spécial"], correctAnswer: "Ce que nous construisons aujourd'hui, c'est notre avenir commun" }
    ]
  },

  // ---- Bilan du mois 3 (semaine 12, jour 7) ----
  w12rr: {
    titleFr: "Bilan du mois 3 : le parcours de Karim, journaliste en herbe", titleJa: "3ヶ月目の総まとめ:駆け出し記者カリムの道のり",
    textFr: "Karim rêvait de devenir journaliste depuis longtemps, et ce mois lui avait beaucoup appris. Il avait d'abord découvert comment transformer une phrase verbale en titre nominalisé : « Le conseil a voté une réforme » devenait, sous sa plume, « Vote d'une réforme municipale ». Son rédacteur en chef lui avait rappelé que chaque titre devait être percutant sans jamais sacrifier la clarté. Quelques semaines plus tard, Karim avait participé à un débat organisé par son journal sur la semaine de quatre jours. Bien que le sujet fût controversé, il avait appris à concéder les points valables de ses contradicteurs avant de présenter ses propres arguments, sauf lorsque ceux-ci reposaient sur des données douteuses. Enfin, pour un article sur un discours politique marquant, Karim avait dû analyser les figures de rhétorique employées par l'orateur : une anaphore ici, une question rhétorique là, toutes au service d'un message clair. Ce qui l'avait le plus frappé, c'est la manière dont un même événement pouvait être raconté de façons si différentes selon l'angle choisi. À la fin du mois, lors d'une réunion de rédaction, son rédacteur en chef lui a confié un article important, reconnaissant ainsi les progrès accomplis. Karim, ému, a compris que le journalisme n'était pas seulement un métier d'écriture, mais aussi un exercice constant de nuance et de rigueur.",
    textJa: "カリムは長い間、記者になることを夢見ていた。この1ヶ月は彼に多くのことを学ばせた。彼はまず、動詞文を名詞化された見出しに変換する方法を発見した:「議会が改革を採決した」は、彼の筆によって「市の改革の採決」になった。編集長は、明確さを犠牲にすることなく、すべての見出しが力強くあるべきだと彼に改めて伝えた。数週間後、カリムは自分の新聞社が主催する週4日勤務についての討論に参加した。その話題は論争を呼ぶものだったけれども、彼は、疑わしいデータに基づいている場合を除き、自分自身の論拠を提示する前に相手の妥当な指摘を認めることを学んだ。最後に、印象的な政治演説についての記事のために、カリムはその演説者が使ったレトリックの技法を分析しなければならなかった:ここにアナフォラ、あそこに修辞疑問、すべてが明確なメッセージのために役立っていた。彼を最も驚かせたのは、同じ出来事が選ばれた切り口によってこれほど異なる方法で語られ得るということだった。月末、編集会議の際、編集長は彼に重要な記事を託し、こうして彼の進歩を認めた。感動したカリムは、ジャーナリズムが単なる文章を書く仕事ではなく、ニュアンスと厳密さの絶え間ない実践でもあることを理解した。",
    questions: [
      { questionFr: "Comment Karim transforme-t-il « Le conseil a voté une réforme » ?", questionJa: "カリムは「Le conseil a voté une réforme」をどう変換したか?", options: ["Vote d'une réforme municipale", "Le conseil vote", "Une réforme", "Municipal"], correctAnswer: "Vote d'une réforme municipale" },
      { questionFr: "Que doit toujours faire un bon titre selon le rédacteur en chef ?", questionJa: "編集長によると良い見出しが常にすべきことは?", options: ["rester clair", "être très long", "contenir une image", "être en anglais"], correctAnswer: "rester clair" },
      { questionFr: "Que fait Karim avant de présenter ses arguments dans le débat ?", questionJa: "討論で自分の論拠を提示する前にカリムがしたことは?", options: ["concéder les points valables des autres", "ignorer les autres", "quitter la salle", "crier"], correctAnswer: "concéder les points valables des autres" },
      { questionFr: "Qu'a le plus frappé Karim à propos du même événement ?", questionJa: "同じ出来事について、カリムを最も驚かせたことは?", options: ["il peut être raconté différemment selon l'angle", "il est toujours raconté de la même façon", "il n'intéresse personne", "il est impossible à écrire"], correctAnswer: "il peut être raconté différemment selon l'angle" },
      { questionFr: "Que confie le rédacteur en chef à Karim en fin de mois ?", questionJa: "月末に編集長がカリムに託したことは?", options: ["un article important", "un renvoi", "des vacances", "un nouveau bureau"], correctAnswer: "un article important" }
    ]
  },

  // ---- Semaine 13 : Registres de langue ----
  w13r1: {
    titleFr: "Un e-mail mal calibré", titleJa: "レベルの合っていないメール",
    textFr: "Julien a envoyé un e-mail à sa nouvelle responsable en écrivant : « Salut, j'ai un souci avec le dossier, tu peux m'aider ? » Sa collègue lui a gentiment expliqué que ce registre familier ne convenait pas dans un contexte professionnel avec une personne que l'on ne connaît pas encore. Elle lui a suggéré de reformuler : « Bonjour, je rencontre une difficulté concernant ce dossier. Pourriez-vous m'apporter votre aide ? » Julien a compris que le choix du registre dépend avant tout du destinataire.",
    textJa: "ジュリアンは新しい上司にメールを送り、「やあ、案件で困ってるんだけど、手伝ってくれる?」と書いた。同僚は親切に、この面識のない相手との職業的な場ではこのくだけたレジスターは適切ではないと説明した。彼女は「こんにちは、この案件について困っております。お手伝いいただけますでしょうか?」と言い換えることを提案した。ジュリアンは、レジスターの選択が何よりも受け手によることを理解した。",
    questions: [
      { questionFr: "Quel registre Julien a-t-il utilisé au départ ?", questionJa: "ジュリアンが最初に使ったレジスターは?", options: ["familier", "soutenu", "administratif", "poétique"], correctAnswer: "familier" },
      { questionFr: "Pourquoi ce registre ne convient-il pas ?", questionJa: "このレジスターが適切でない理由は?", options: ["le contexte est professionnel avec une personne inconnue", "l'e-mail était trop long", "il y avait des fautes d'orthographe", "le sujet était secret"], correctAnswer: "le contexte est professionnel avec une personne inconnue" },
      { questionFr: "De quoi dépend le choix du registre selon Julien ?", questionJa: "ジュリアンによるとレジスターの選択が依存するものは?", options: ["du destinataire", "de l'heure de la journée", "de la météo", "du prix du timbre"], correctAnswer: "du destinataire" }
    ]
  },
  w13r2: {
    titleFr: "Le langage administratif", titleJa: "行政的な言葉遣い",
    textFr: "Le langage administratif utilise de nombreuses expressions figées, souvent perçues comme lourdes mais qui garantissent une certaine précision juridique. « Il sied de rappeler que... », « Eu égard à la situation... » sont des formules que l'on ne rencontre jamais dans une conversation courante. Ce registre soutenu, voire très soutenu, sert à marquer la neutralité et l'objectivité attendues dans un document officiel.",
    textJa: "行政的な言葉遣いは、しばしば重厚だと感じられるが、ある種の法的な精密さを保証する多くの定型表現を使う。「Il sied de rappeler que...(〜を改めて述べるのがふさわしい)」「Eu égard à la situation...(状況を考慮して)」は、日常会話では決して出会わない表現である。この格式ある、あるいは非常に格式のあるレジスターは、公式文書で期待される中立性と客観性を示すために使われる。",
    questions: [
      { questionFr: "Que garantissent les expressions figées administratives ?", questionJa: "行政的な定型表現が保証するものは?", options: ["une certaine précision juridique", "de l'humour", "de la brièveté", "de la poésie"], correctAnswer: "une certaine précision juridique" },
      { questionFr: "Où ne rencontre-t-on jamais ces formules ?", questionJa: "これらの表現に決して出会わない場は?", options: ["dans une conversation courante", "dans un contrat", "dans une loi", "dans un jugement"], correctAnswer: "dans une conversation courante" },
      { questionFr: "Que marque ce registre soutenu dans un document officiel ?", questionJa: "公式文書におけるこの格式あるレジスターが示すものは?", options: ["la neutralité et l'objectivité", "l'humour", "la colère", "l'improvisation"], correctAnswer: "la neutralité et l'objectivité" }
    ]
  },
  w13r3: {
    titleFr: "Entre amis et au travail", titleJa: "友人同士と仕事の場で",
    textFr: "Sophie remarque qu'elle change complètement de façon de parler selon qu'elle est avec ses amis ou avec ses clients. Avec ses potes, elle dit facilement : « J'ai trop galéré ce matin, le métro était bondé ! » Avec un client, elle préfère : « J'ai rencontré quelques difficultés de transport ce matin. » Cette capacité à s'exprimer avec tact et à adapter son discours selon le contexte est, selon elle, une compétence essentielle dans son métier.",
    textJa: "ソフィーは、友人と一緒にいるか顧客と一緒にいるかによって、話し方が完全に変わることに気づいている。友達とは気軽に「今朝すごく大変だったよ、地下鉄が混んでてさ!」と言う。顧客とは「今朝、交通面でいくつか困難がありました」と言う方を好む。気配りをもって話し、文脈に応じて話し方を調整するこの能力は、彼女によれば自分の仕事において不可欠な技能である。",
    questions: [
      { questionFr: "Que dit Sophie à ses amis ?", questionJa: "ソフィーが友人に言うことは?", options: ["J'ai trop galéré ce matin", "J'ai rencontré des difficultés", "Je suis fatiguée", "Rien"], correctAnswer: "J'ai trop galéré ce matin" },
      { questionFr: "Que dit-elle à un client à la place ?", questionJa: "代わりに顧客に言うことは?", options: ["J'ai rencontré quelques difficultés de transport", "J'ai trop galéré", "Le métro était nul", "Rien"], correctAnswer: "J'ai rencontré quelques difficultés de transport" },
      { questionFr: "Que considère Sophie comme une compétence essentielle ?", questionJa: "ソフィーが不可欠な技能と考えているものは?", options: ["adapter son discours selon le contexte", "parler vite", "ne jamais parler", "utiliser des mots compliqués"], correctAnswer: "adapter son discours selon le contexte" }
    ]
  },
  w13rr: {
    titleFr: "Bilan de la semaine 13 : les registres de langue", titleJa: "第13週の総まとめ:言葉のレベル",
    textFr: "Cette semaine, Sophie a dû rédiger trois versions du même message pour un exercice de formation professionnelle. La première, destinée à un ami, disait simplement : « J'ai un truc à te dire, on peut se voir ce soir ? » La deuxième, en registre courant, pour un collègue qu'elle connaît bien : « J'ai quelque chose à te dire, peux-tu passer ce soir ? » La troisième, en registre soutenu, pour la direction de l'entreprise : « Je souhaiterais vous faire part d'une information importante ; serait-il possible de nous rencontrer ce soir ? » Sa formatrice lui a expliqué qu'un contexte formel exige toujours un ton neutre et des formules de politesse adaptées, alors qu'un contexte amical permet un ton familier, plus spontané. Sophie a compris que s'exprimer avec tact ne signifie pas changer d'idée, mais seulement adapter sa manière de la formuler.",
    textJa: "今週、ソフィーは職業研修の練習のために、同じメッセージの3つのバージョンを書かなければならなかった。1つ目は友人向けで、単に「話したいことがあるんだけど、今晩会える?」と言った。2つ目は標準レジスターで、よく知る同僚向けだった:「伝えたいことがあるんだけど、今晩来られる?」3つ目は格式あるレジスターで、会社の経営陣向けだった:「重要な情報をお伝えしたく存じます。今晩お会いすることは可能でしょうか?」研修講師は、フォーマルな場は常に中立的な口調と適切な丁寧な表現を要求するのに対し、親しい場ではよりくだけた、自然な口調が許されると説明した。ソフィーは、気配りをもって話すことは考えを変えることではなく、その表現方法を調整することだけを意味すると理解した。",
    questions: [
      { questionFr: "Que dit Sophie à un ami ?", questionJa: "ソフィーが友人に言うことは?", options: ["J'ai un truc à te dire", "Je souhaiterais vous faire part d'une information", "Rien", "Au revoir"], correctAnswer: "J'ai un truc à te dire" },
      { questionFr: "Quel registre utilise-t-elle pour la direction ?", questionJa: "経営陣に対して使うレジスターは?", options: ["soutenu", "familier", "argotique", "enfantin"], correctAnswer: "soutenu" },
      { questionFr: "Que faut-il pour un contexte formel selon la formatrice ?", questionJa: "研修講師によるとフォーマルな場に必要なものは?", options: ["un ton neutre et des formules de politesse", "un ton familier", "des blagues", "du silence"], correctAnswer: "un ton neutre et des formules de politesse" },
      { questionFr: "Que comprend Sophie sur le fait de s'exprimer avec tact ?", questionJa: "気配りをもって話すことについてソフィーが理解したことは?", options: ["cela signifie adapter sa manière de formuler, pas changer d'idée", "cela signifie mentir", "cela signifie ne jamais parler", "cela signifie changer d'avis"], correctAnswer: "cela signifie adapter sa manière de formuler, pas changer d'idée" }
    ]
  },

  // ---- Semaine 14 : Sciences et société ----
  w14r1: {
    titleFr: "Une expérience scientifique controversée", titleJa: "論争を呼ぶ科学実験",
    textFr: "L'équipe de recherche a mené une expérience sur un échantillon de mille volontaires pendant trois ans. Les résultats, validés par plusieurs laboratoires indépendants, suggèrent une avancée scientifique importante. Cependant, un comité d'éthique s'est interrogé sur les conditions de l'expérience, engendrant une controverse dans la communauté scientifique. Les chercheurs affirment que le principe de précaution a été respecté à chaque étape.",
    textJa: "研究チームは、千人のボランティアのサンプルを対象に3年間実験を行った。複数の独立した研究所によって検証された結果は、重要な科学的進歩を示唆している。しかし、倫理委員会がその実験の条件について疑問を提起し、科学界に論争を生じさせた。研究者たちは、各段階で予防原則が守られたと主張している。",
    questions: [
      { questionFr: "Sur combien de volontaires portait l'expérience ?", questionJa: "実験の対象となったボランティアの数は?", options: ["cent", "mille", "dix mille", "cinquante"], correctAnswer: "mille" },
      { questionFr: "Qui a validé les résultats ?", questionJa: "結果を検証したのは?", options: ["plusieurs laboratoires indépendants", "un seul chercheur", "le gouvernement", "personne"], correctAnswer: "plusieurs laboratoires indépendants" },
      { questionFr: "Qu'est-ce qui a engendré une controverse ?", questionJa: "論争を生じさせたものは?", options: ["les interrogations du comité d'éthique", "le prix de l'expérience", "la météo", "le nombre de chercheurs"], correctAnswer: "les interrogations du comité d'éthique" }
    ]
  },
  w14r2: {
    titleFr: "La désinformation scientifique en ligne", titleJa: "オンライン上の科学的なデマ",
    textFr: "Étant donné que les réseaux sociaux diffusent l'information à grande vitesse, la désinformation scientifique s'y propage tout aussi rapidement, si bien que corriger une fausse information prend souvent bien plus de temps que sa diffusion initiale. Un lobby peut parfois financer des études douteuses, sous prétexte de défendre l'intérêt public, ce qui complique encore la tâche des scientifiques sérieux qui cherchent à établir un consensus scientifique fiable.",
    textJa: "ソーシャルネットワークが情報を高速で拡散させることを考えると、科学的なデマもそこで同じくらい速く広まり、その結果、誤情報を訂正することは最初の拡散よりもはるかに時間がかかることが多い。ロビー団体は、公共の利益を守るという口実で、時に疑わしい研究に資金を提供することがあり、これは信頼できる科学的合意を確立しようとする真剣な科学者たちの仕事をさらに複雑にする。",
    questions: [
      { questionFr: "Pourquoi la désinformation se propage-t-elle vite ?", questionJa: "デマが速く広まる理由は?", options: ["les réseaux sociaux diffusent l'information à grande vitesse", "personne ne la lit", "elle est interdite", "elle est payante"], correctAnswer: "les réseaux sociaux diffusent l'information à grande vitesse" },
      { questionFr: "Que peut financer un lobby selon le texte ?", questionJa: "テキストによるとロビー団体が資金提供しうるものは?", options: ["des études douteuses", "des écoles publiques", "des hôpitaux", "des musées"], correctAnswer: "des études douteuses" },
      { questionFr: "Que cherchent à établir les scientifiques sérieux ?", questionJa: "真剣な科学者たちが確立しようとしていることは?", options: ["un consensus scientifique fiable", "une controverse", "une rumeur", "un lobby"], correctAnswer: "un consensus scientifique fiable" }
    ]
  },
  w14r3: {
    titleFr: "L'innovation durable en question", titleJa: "問われる持続可能なイノベーション",
    textFr: "Une entreprise a présenté une innovation durable censée réduire considérablement la consommation d'eau dans l'industrie textile. Les ingénieurs affirment que l'impact environnemental de ce nouveau procédé est nettement inférieur à celui des méthodes traditionnelles. Toutefois, certains experts s'interrogent sur le cycle de vie complet du produit, de sorte qu'une étude indépendante a été demandée avant toute généralisation de cette technologie.",
    textJa: "ある企業が、繊維産業における水の消費を大幅に削減するとされる持続可能なイノベーションを発表した。エンジニアたちは、この新しい工程の環境への影響が従来の方法よりも明らかに低いと主張している。しかし、一部の専門家は製品の完全なライフサイクルについて疑問を抱いており、その結果、この技術を普及させる前に独立した研究が求められた。",
    questions: [
      { questionFr: "Que réduit l'innovation présentée ?", questionJa: "発表されたイノベーションが減らすものは?", options: ["la consommation d'eau", "le nombre d'employés", "le prix des vêtements", "la taille des usines"], correctAnswer: "la consommation d'eau" },
      { questionFr: "Que disent les ingénieurs sur l'impact environnemental ?", questionJa: "環境への影響についてエンジニアが言っていることは?", options: ["il est nettement inférieur aux méthodes traditionnelles", "il est identique", "il est plus élevé", "il n'existe pas"], correctAnswer: "il est nettement inférieur aux méthodes traditionnelles" },
      { questionFr: "Qu'a-t-on demandé avant toute généralisation ?", questionJa: "普及の前に求められたことは?", options: ["une étude indépendante", "plus de publicité", "un prix plus bas", "moins de recherche"], correctAnswer: "une étude indépendante" }
    ]
  },
  w14rr: {
    titleFr: "Bilan de la semaine 14 : sciences et société", titleJa: "第14週の総まとめ:科学と社会",
    textFr: "Cette semaine, le laboratoire de la docteure Nadia Benali a présenté les résultats d'une expérience menée sur un échantillon de cinq cents patients. Étant donné que ces résultats semblaient prometteurs, si bien que plusieurs médias en ont immédiatement parlé, un comité d'éthique a néanmoins demandé un délai supplémentaire avant toute publication officielle. Cette prudence a suscité une controverse : certains journalistes, sous prétexte de défendre le droit à l'information, ont publié des articles avant la validation complète des données, engendrant une confusion regrettable chez le public. La docteure Benali a alors rappelé qu'il existe un consensus scientifique clair sur la nécessité de respecter le principe de précaution, quel que soit l'enjeu médiatique. Elle a ajouté que la désinformation scientifique, une fois diffusée, est extrêmement difficile à corriger, de sorte que la rigueur méthodologique doit toujours primer sur la rapidité de communication.",
    textJa: "今週、ナディア・ベナリ博士の研究室が500人の患者のサンプルを対象に行った実験の結果を発表した。これらの結果は有望に見えたため、その結果いくつかのメディアが即座に取り上げたが、倫理委員会はそれでも公式発表の前に追加の期間を求めた。この慎重さは論争を引き起こした:一部の記者は、情報への権利を守るという口実で、データが完全に検証される前に記事を発表し、大衆の間に残念な混乱を生じさせた。ベナリ博士はその後、メディア上の重要性がどうであれ、予防原則を守る必要性についての明確な科学的合意が存在すると改めて述べた。彼女は、科学的なデマは一度拡散されると訂正するのが極めて難しいため、方法論的な厳密さは常に伝達の速さより優先されるべきだと付け加えた。",
    questions: [
      { questionFr: "Sur combien de patients portait l'expérience ?", questionJa: "実験の対象となった患者の数は?", options: ["cinq cents", "cinquante", "cinq mille", "cinq"], correctAnswer: "cinq cents" },
      { questionFr: "Que demande le comité d'éthique ?", questionJa: "倫理委員会が求めたことは?", options: ["un délai supplémentaire", "une publication immédiate", "l'arrêt de l'étude", "un changement de laboratoire"], correctAnswer: "un délai supplémentaire" },
      { questionFr: "Que font certains journalistes selon le texte ?", questionJa: "テキストによると一部の記者がしたことは?", options: ["publier avant la validation complète des données", "attendre patiemment", "ignorer l'étude", "aider le laboratoire"], correctAnswer: "publier avant la validation complète des données" },
      { questionFr: "Que doit toujours primer selon la docteure Benali ?", questionJa: "ベナリ博士によると常に優先されるべきものは?", options: ["la rigueur méthodologique", "la rapidité de communication", "le nombre de vues", "le coût de l'étude"], correctAnswer: "la rigueur méthodologique" }
    ]
  },

  // ---- Semaine 15 : Économie et enjeux financiers ----
  w15r1: {
    titleFr: "Une entreprise au bord de la faillite", titleJa: "破産の危機にある会社",
    textFr: "Si la banque n'avait pas accordé cet emprunt à temps, l'entreprise aurait fait faillite dès le mois dernier. Le taux d'intérêt proposé restait élevé, mais la direction n'avait pas d'autre choix. Avec le recul, certains employés estiment que l'entreprise aurait dû diversifier ses placements plus tôt, plutôt que de dépendre d'un seul marché boursier en pleine instabilité.",
    textJa: "銀行がこの融資を期限内に承認していなかったら、その会社は先月にも破産していただろう。提示された利率は高いままだったが、経営陣には他の選択肢がなかった。後から振り返ると、一部の従業員は、非常に不安定な単一の株式市場に依存するのではなく、もっと早く投資を多様化すべきだったと考えている。",
    questions: [
      { questionFr: "Que serait-il arrivé sans l'emprunt ?", questionJa: "融資がなかったら何が起こっていたか?", options: ["l'entreprise aurait fait faillite", "l'entreprise aurait doublé ses profits", "rien ne aurait changé", "les employés auraient été augmentés"], correctAnswer: "l'entreprise aurait fait faillite" },
      { questionFr: "Comment était le taux d'intérêt proposé ?", questionJa: "提示された利率はどうだったか?", options: ["élevé", "très bas", "nul", "négatif"], correctAnswer: "élevé" },
      { questionFr: "Que pensent certains employés avec le recul ?", questionJa: "後から振り返って一部の従業員が思うことは?", options: ["il aurait fallu diversifier les placements plus tôt", "tout s'est bien passé", "il fallait investir davantage dans un seul marché", "rien n'aurait pu être fait"], correctAnswer: "il aurait fallu diversifier les placements plus tôt" }
    ]
  },
  w15r2: {
    titleFr: "Un scénario catastrophe évité", titleJa: "回避された最悪のシナリオ",
    textFr: "Les analystes avaient anticipé un scénario catastrophe pour l'économie nationale. Si le gouvernement n'avait pas agi rapidement, l'inflation aurait continué à grimper de façon incontrôlable. Grâce à des mesures budgétaires strictes, un rebond économique s'est produit plus vite que prévu. Certains experts estiment qu'en théorie, on aurait pu éviter la crise entièrement avec une meilleure anticipation.",
    textJa: "アナリストたちは国内経済に対して最悪のシナリオを予測していた。政府が迅速に行動していなかったら、インフレは制御不能なほど上昇し続けていただろう。厳格な財政対策のおかげで、予想よりも早く経済の回復が起こった。一部の専門家は、理論上、より良い予測があればその危機を完全に避けることができただろうと考えている。",
    questions: [
      { questionFr: "Que s'est-il passé sans l'intervention rapide ?", questionJa: "迅速な介入がなかったら何が起こっていたか?", options: ["l'inflation aurait continué à grimper", "l'inflation aurait immédiatement disparu", "rien de particulier", "les prix auraient baissé"], correctAnswer: "l'inflation aurait continué à grimper" },
      { questionFr: "Grâce à quoi le rebond économique s'est-il produit ?", questionJa: "経済の回復が起こったのは何のおかげか?", options: ["des mesures budgétaires strictes", "le hasard", "une baisse des impôts", "une guerre"], correctAnswer: "des mesures budgétaires strictes" },
      { questionFr: "Que pensent certains experts en théorie ?", questionJa: "一部の専門家が理論上考えていることは?", options: ["on aurait pu éviter la crise avec une meilleure anticipation", "la crise était inévitable", "rien n'aurait changé", "la crise a été inventée"], correctAnswer: "on aurait pu éviter la crise avec une meilleure anticipation" }
    ]
  },
  w15r3: {
    titleFr: "Réviser son budget familial", titleJa: "家庭の予算を見直す",
    textFr: "Si elle avait établi un budget prévisionnel plus tôt, Camille aurait évité plusieurs découverts bancaires. Elle a fini par apprendre à épargner régulièrement, même une petite somme chaque mois. Elle a aussi appris qu'un déficit ponctuel n'est pas dramatique, à condition de rembourser toute dette rapidement et de ne jamais dépendre uniquement d'un emprunt pour équilibrer ses comptes.",
    textJa: "もっと早く予算計画を立てていたら、カミーユは何度もの残高不足を避けられただろう。彼女は結局、毎月少額であっても定期的に貯金することを学んだ。彼女はまた、一時的な赤字は、借金をすぐに返済し、決して融資だけに依存して収支を整えないという条件で、大したことではないと学んだ。",
    questions: [
      { questionFr: "Qu'aurait évité Camille avec un budget prévisionnel plus tôt ?", questionJa: "もっと早く予算計画を立てていたらカミーユが避けられたことは?", options: ["plusieurs découverts bancaires", "un mariage", "un voyage", "un emploi"], correctAnswer: "plusieurs découverts bancaires" },
      { questionFr: "Qu'a-t-elle appris à faire régulièrement ?", questionJa: "彼女が定期的にすることを学んだのは?", options: ["épargner", "emprunter", "dépenser plus", "ignorer son budget"], correctAnswer: "épargner" },
      { questionFr: "Que faut-il faire avec toute dette selon le texte ?", questionJa: "テキストによると借金についてすべきことは?", options: ["la rembourser rapidement", "l'ignorer", "l'augmenter", "en avoir plusieurs"], correctAnswer: "la rembourser rapidement" }
    ]
  },
  w15rr: {
    titleFr: "Bilan de la semaine 15 : économie et enjeux financiers", titleJa: "第15週の総まとめ:経済と金融の課題",
    textFr: "Cette semaine, l'entreprise de Thomas a traversé une période difficile. Si les ventes n'avaient pas chuté aussi brutalement, l'entreprise n'aurait jamais eu besoin de cet emprunt d'urgence. Le taux d'intérêt proposé par la banque restait raisonnable, mais la direction savait que rembourser cette dette prendrait plusieurs années. Thomas, responsable financier, avait anticipé ce scénario catastrophe depuis des mois et avait préparé un budget prévisionnel alternatif. Grâce à cette anticipation, l'entreprise a pu diversifier ses placements et éviter une faillite qui semblait pourtant inévitable il y a quelques semaines. Avec le recul, Thomas pense que si la direction avait écouté ses avertissements plus tôt, la crise aurait pu être évitée entièrement. Lors de la réunion de fin de semaine, il a présenté ses projections financières pour l'année suivante, en insistant sur l'importance d'anticiper plutôt que de réagir dans l'urgence.",
    textJa: "今週、トマの会社は厳しい時期を経験した。売上がこれほど急激に落ち込んでいなかったら、その会社はこの緊急融資を必要とすることは決してなかっただろう。銀行が提示した利率は妥当なままだったが、経営陣はこの借金を返済するのに数年かかることを知っていた。財務責任者のトマは、数ヶ月前からこの最悪のシナリオを予測しており、代替の予算計画を準備していた。この予測のおかげで、会社は投資を多様化し、数週間前には避けられないように見えた破産を避けることができた。後から振り返ると、トマは、経営陣がもっと早く自分の警告に耳を傾けていたら、その危機は完全に避けられただろうと考えている。週末の会議で、彼は来年の財務予測を発表し、緊急時に対応するよりも予測することの重要性を強調した。",
    questions: [
      { questionFr: "Pourquoi l'entreprise a-t-elle eu besoin d'un emprunt ?", questionJa: "会社が融資を必要とした理由は?", options: ["les ventes ont chuté brutalement", "les ventes ont doublé", "il n'y avait aucun problème", "le patron voulait voyager"], correctAnswer: "les ventes ont chuté brutalement" },
      { questionFr: "Qu'avait préparé Thomas depuis des mois ?", questionJa: "トマが数ヶ月前から準備していたものは?", options: ["un budget prévisionnel alternatif", "un voyage", "une démission", "un nouveau logo"], correctAnswer: "un budget prévisionnel alternatif" },
      { questionFr: "Qu'a permis d'éviter la diversification des placements ?", questionJa: "投資の多様化が避けることを可能にしたものは?", options: ["une faillite", "un emprunt", "une promotion", "une réunion"], correctAnswer: "une faillite" },
      { questionFr: "Que pense Thomas avec le recul ?", questionJa: "後から振り返ってトマが思うことは?", options: ["la crise aurait pu être évitée entièrement", "rien n'aurait pu changer", "la crise était nécessaire", "il fallait plus de réunions"], correctAnswer: "la crise aurait pu être évitée entièrement" }
    ]
  },

  // ---- Semaine 16 : Bilan trimestriel (mois 4) ----
  w16r1: {
    titleFr: "Un e-mail bien calibré, enfin", titleJa: "ついにレベルの合ったメール",
    textFr: "Après plusieurs mois d'entraînement, Julien maîtrise enfin l'art d'adapter son registre. Ce matin, il a rédigé un e-mail parfaitement calibré pour sa direction : ton neutre, formules de politesse adaptées, aucune expression familière. Sa collègue, qui l'avait corrigé au début du trimestre, a plaisanté en disant qu'il était devenu, avec le recul, un vrai modèle de justesse du ton.",
    textJa: "数ヶ月の練習の後、ジュリアンはついにレジスターを調整する技術を身につけた。今朝、彼は経営陣向けに完璧に調整されたメールを書いた:中立的な口調、適切な丁寧な表現、くだけた表現は一切なし。学期の初めに彼を訂正した同僚は、後から振り返ると彼が口調の適切さの本当の模範になったと冗談を言った。",
    questions: [
      { questionFr: "Que maîtrise enfin Julien ?", questionJa: "ジュリアンがついに身につけたことは?", options: ["l'art d'adapter son registre", "la cuisine française", "le piano", "la conduite"], correctAnswer: "l'art d'adapter son registre" },
      { questionFr: "Comment est l'e-mail rédigé ce matin ?", questionJa: "今朝書かれたメールはどうか?", options: ["parfaitement calibré", "trop familier", "trop court", "illisible"], correctAnswer: "parfaitement calibré" },
      { questionFr: "Que dit la collègue avec le recul ?", questionJa: "同僚が後から振り返って言うことは?", options: ["il est devenu un modèle de justesse du ton", "il n'a pas progressé", "il devrait changer de métier", "elle est fâchée"], correctAnswer: "il est devenu un modèle de justesse du ton" }
    ]
  },
  w16r2: {
    titleFr: "Une panne évitée grâce à l'anticipation", titleJa: "予測のおかげで避けられた故障",
    textFr: "Étant donné que l'équipe technique surveillait attentivement les machines, une panne majeure a pu être évitée cette semaine. Si personne n'avait remarqué les premiers signes d'usure, la production se serait arrêtée pendant plusieurs jours. Ce succès, si bien accueilli par la direction, illustre l'importance d'anticiper plutôt que de réagir dans l'urgence.",
    textJa: "技術チームが機械を注意深く監視していたことを考えると、今週大きな故障を避けることができた。誰も最初の劣化の兆候に気づいていなかったら、生産は数日間停止していただろう。経営陣にとても好評だったこの成功は、緊急時に対応するよりも予測することの重要性を示している。",
    questions: [
      { questionFr: "Pourquoi la panne majeure a-t-elle été évitée ?", questionJa: "大きな故障が避けられた理由は?", options: ["l'équipe surveillait attentivement les machines", "il y avait de la chance", "personne n'a rien fait", "les machines étaient neuves"], correctAnswer: "l'équipe surveillait attentivement les machines" },
      { questionFr: "Que se serait-il passé sans cette vigilance ?", questionJa: "この警戒がなかったら何が起こっていたか?", options: ["la production se serait arrêtée plusieurs jours", "rien de particulier", "les salaires auraient augmenté", "l'usine aurait fermé définitivement"], correctAnswer: "la production se serait arrêtée plusieurs jours" },
      { questionFr: "Que met en évidence ce succès ?", questionJa: "この成功が明らかにすることは?", options: ["l'importance d'anticiper", "l'inutilité de la maintenance", "le hasard", "le manque de personnel"], correctAnswer: "l'importance d'anticiper" }
    ]
  },
  w16r3: {
    titleFr: "Le bilan du trimestre en réunion", titleJa: "会議での学期総括",
    textFr: "Lors de la réunion trimestrielle, chaque équipe a présenté son bilan. Si l'équipe commerciale avait atteint ses objectifs plus tôt, l'entreprise aurait pu investir davantage dans la recherche. Malgré tout, le directeur a souligné avec un ton mesuré les progrès accomplis, rappelant que chaque difficulté surmontée renforçait la solidité de l'ensemble de l'organisation.",
    textJa: "四半期会議で、各チームは自分たちの総括を発表した。営業チームがもっと早く目標を達成していたら、会社は研究にもっと投資できていただろう。それでもなお、部長は落ち着いた口調で達成された進歩を強調し、克服された各困難が組織全体の強固さを強めたと改めて述べた。",
    questions: [
      { questionFr: "Que présente chaque équipe lors de la réunion ?", questionJa: "会議で各チームが発表することは?", options: ["son bilan", "un film", "une chanson", "un repas"], correctAnswer: "son bilan" },
      { questionFr: "Qu'aurait permis un objectif atteint plus tôt ?", questionJa: "もっと早く達成された目標が可能にしていたことは?", options: ["investir davantage dans la recherche", "fermer l'entreprise", "réduire les employés", "annuler la réunion"], correctAnswer: "investir davantage dans la recherche" },
      { questionFr: "Avec quel ton le directeur s'exprime-t-il ?", questionJa: "部長がどんな口調で話したか?", options: ["mesuré", "furieux", "moqueur", "indifférent"], correctAnswer: "mesuré" }
    ]
  },

  // ---- Bilan du mois 4 (semaine 16, jour 7) ----
  w16rr: {
    titleFr: "Bilan du mois 4 : le tournant professionnel de Sophie", titleJa: "4ヶ月目の総まとめ:ソフィーの職業的転換点",
    textFr: "Sophie occupait un nouveau poste depuis un mois, et cette période l'avait profondément transformée. Elle avait d'abord dû apprendre à adapter son registre de langue selon ses interlocuteurs : un e-mail rédigé en registre familier pour sa nouvelle direction lui avait valu une remarque bienveillante mais claire de sa collègue. Depuis, elle vérifiait toujours si un contexte exigeait un ton neutre et soutenu ou si un registre plus courant restait acceptable. Quelques semaines plus tard, son équipe avait dû analyser les causes d'une baisse de production. Étant donné que plusieurs machines tombaient en panne régulièrement, si bien que les délais de livraison s'allongeaient, la direction avait décidé d'investir dans du nouveau matériel. Sophie avait alors compris que sous prétexte de réduire les coûts à court terme, l'entreprise avait négligé la maintenance pendant des années, ce qui engendrait maintenant des conséquences bien plus coûteuses. Enfin, ce mois s'était terminé sur une question délicate : si l'entreprise avait investi plus tôt dans du matériel fiable, elle aurait évité cette crise de production. Avec le recul, Sophie s'est dit que cette réflexion sur le conditionnel passé s'appliquait aussi bien à l'économie de l'entreprise qu'à sa propre vie professionnelle : elle aurait pu changer de poste plus tôt, mais elle ne regrettait pas d'avoir attendu le bon moment.",
    textJa: "ソフィーは1ヶ月前から新しい職に就いており、この期間は彼女を深く変えた。彼女はまず、相手に応じて言葉のレベルを調整することを学ばなければならなかった:新しい経営陣に向けてくだけたレジスターで書かれたメールは、同僚からの、優しくも明確な指摘を招いた。それ以来、彼女は、文脈が中立的で格式のある口調を要求しているのか、より標準的なレジスターでも受け入れられるのかを常に確認していた。数週間後、彼女のチームは生産の低下の原因を分析しなければならなかった。複数の機械が定期的に故障していたため、その結果配送期限が延びていたことを考慮し、経営陣は新しい設備への投資を決定した。ソフィーはその時、短期的なコスト削減という口実のもとで、会社が何年もメンテナンスを怠っていたことを理解した。それが今、はるかに費用のかかる結果を生じさせていた。最後に、この月はある微妙な問いで終わった:もっと早く信頼できる設備に投資していたら、会社はこの生産危機を避けられただろう。後から振り返って、ソフィーは、この条件法過去についての考察が、会社の経済にも自分自身の職業人生にも同様に当てはまると思った:もっと早く職を変えることもできただろうが、良い時期を待ったことを後悔していなかった。",
    questions: [
      { questionFr: "Quelle erreur de registre Sophie a-t-elle commise ?", questionJa: "ソフィーが犯したレジスターの誤りは?", options: ["un e-mail trop familier pour la direction", "un e-mail trop soutenu pour un ami", "elle n'a écrit aucun e-mail", "elle a parlé en anglais"], correctAnswer: "un e-mail trop familier pour la direction" },
      { questionFr: "Pourquoi les délais de livraison s'allongeaient-ils ?", questionJa: "配送期限が延びていた理由は?", options: ["plusieurs machines tombaient en panne", "il y avait trop d'employés", "les clients annulaient leurs commandes", "il n'y avait pas assez de bureaux"], correctAnswer: "plusieurs machines tombaient en panne" },
      { questionFr: "Que l'entreprise avait-elle négligé pendant des années ?", questionJa: "会社が何年も怠っていたことは?", options: ["la maintenance du matériel", "la publicité", "les salaires", "les vacances"], correctAnswer: "la maintenance du matériel" },
      { questionFr: "Qu'est-ce que Sophie applique à sa propre vie professionnelle ?", questionJa: "ソフィーが自分の職業人生に当てはめる考えは?", options: ["la réflexion sur le conditionnel passé", "la météo", "le prix des billets", "la recette de cuisine"], correctAnswer: "la réflexion sur le conditionnel passé" }
    ]
  },

  // ---- Semaine 17 : Environnement et écologie ----
  w17r1: {
    titleFr: "La transition écologique en débat", titleJa: "議論される環境への移行",
    textFr: "Bien que la transition écologique soit devenue une priorité affichée, sa mise en œuvre reste difficile. Quoique de nombreux citoyens soutiennent le principe, ils hésitent souvent dès qu'il s'agit de changer leurs habitudes. Une élue expliquait récemment que, tout en reconnaissant l'urgence climatique, sa commune devait aussi tenir compte des contraintes économiques. Malgré tout, des progrès réels ont été réalisés : transports en commun renforcés, rénovation des bâtiments, soutien aux énergies renouvelables. Le vrai défi consiste à trouver un compromis acceptable pour tous.",
    textJa: "環境への移行が明示された優先事項になったにもかかわらず、その実施は依然として困難である。多くの市民がその原則を支持しているとはいえ、自分の習慣を変えるとなるとしばしば躊躇する。ある議員は最近、気候の緊急性を認めつつも、自分の自治体は経済的な制約も考慮しなければならないと説明した。それでも、実際の進展はあった:公共交通機関の強化、建物の改修、再生可能エネルギーへの支援である。本当の課題は、すべての人にとって受け入れ可能な妥協点を見つけることにある。",
    questions: [
      { questionFr: "Que font souvent les citoyens malgré leur soutien de principe ?", questionJa: "市民は原則的に支持していてもしばしばどうするか?", options: ["ils hésitent à changer leurs habitudes", "ils déménagent", "ils refusent tout", "ils votent contre"], correctAnswer: "ils hésitent à changer leurs habitudes" },
      { questionFr: "Qu'est-ce que l'élue devait aussi prendre en compte ?", questionJa: "議員が考慮しなければならなかったものは?", options: ["les contraintes économiques", "la météo", "le tourisme", "les vacances scolaires"], correctAnswer: "les contraintes économiques" },
      { questionFr: "En quoi consiste le vrai défi ?", questionJa: "本当の課題とは?", options: ["trouver un compromis acceptable pour tous", "interdire les voitures", "augmenter les impôts", "ne rien changer"], correctAnswer: "trouver un compromis acceptable pour tous" }
    ]
  },
  w17r2: {
    titleFr: "Les énergies renouvelables", titleJa: "再生可能エネルギー",
    textFr: "Les énergies renouvelables connaissent un essor spectaculaire. Quoiqu'elles ne remplacent pas encore totalement les combustibles fossiles, leur part dans la production d'électricité augmente chaque année. Un ingénieur soulignait que, tout en installant davantage d'éoliennes et de panneaux solaires, il fallait aussi apprendre la sobriété énergétique. Bien que ces technologies aient un coût initial élevé, elles deviennent rentables sur le long terme. L'objectif de neutralité carbone semble ainsi plus réaliste qu'il y a dix ans.",
    textJa: "再生可能エネルギーは目覚ましい発展を遂げている。まだ化石燃料を完全に置き換えてはいないとはいえ、発電に占める割合は年々増加している。あるエンジニアは、より多くの風力タービンや太陽光パネルを設置しながらも、エネルギー節約を学ぶ必要があると強調した。これらの技術は初期費用が高いにもかかわらず、長期的には採算が取れるようになる。こうしてカーボンニュートラルの目標は、10年前より現実的に思える。",
    questions: [
      { questionFr: "Que fait la part des renouvelables dans l'électricité ?", questionJa: "電力に占める再生可能エネルギーの割合は?", options: ["elle augmente chaque année", "elle disparaît", "elle reste nulle", "elle diminue"], correctAnswer: "elle augmente chaque année" },
      { questionFr: "Que faut-il apprendre selon l'ingénieur ?", questionJa: "エンジニアによれば学ぶべきことは?", options: ["la sobriété énergétique", "à conduire vite", "à voyager plus", "à consommer plus"], correctAnswer: "la sobriété énergétique" },
      { questionFr: "Quand ces technologies deviennent-elles rentables ?", questionJa: "これらの技術が採算が取れるのはいつか?", options: ["sur le long terme", "jamais", "immédiatement", "seulement l'hiver"], correctAnswer: "sur le long terme" }
    ]
  },
  w17r3: {
    titleFr: "Des gestes du quotidien", titleJa: "日常の行動",
    textFr: "Camille pensait qu'un seul individu ne pouvait rien changer. Tout en gardant ce doute, elle a commencé à trier ses déchets, à limiter ses achats et à privilégier les transports en commun. Bien que ces gestes paraissent modestes, elle a constaté qu'ils modifiaient peu à peu son regard sur la consommation. Sa voisine, quoique sceptique au début, s'est laissée convaincre. Malgré tout, Camille reste lucide : les gestes individuels ne suffiront pas sans décisions politiques ambitieuses.",
    textJa: "カミーユは、一人の個人では何も変えられないと思っていた。その疑いを抱きながらも、彼女はゴミの分別を始め、買い物を控え、公共交通機関を優先するようになった。これらの行動はささやかに見えるにもかかわらず、消費に対する自分の見方が少しずつ変わっていくのに気づいた。隣人は最初は懐疑的だったとはいえ、次第に納得した。それでも、カミーユは冷静である:個人の行動は、野心的な政治的決定なしには十分ではないだろう。",
    questions: [
      { questionFr: "Que pensait Camille au départ ?", questionJa: "カミーユは最初どう思っていたか?", options: ["qu'un individu ne pouvait rien changer", "qu'elle changerait le monde seule", "que rien n'était grave", "que tout allait bien"], correctAnswer: "qu'un individu ne pouvait rien changer" },
      { questionFr: "Qu'ont modifié ses gestes peu à peu ?", questionJa: "彼女の行動が少しずつ変えたものは?", options: ["son regard sur la consommation", "son travail", "sa maison", "sa ville"], correctAnswer: "son regard sur la consommation" },
      { questionFr: "Que reconnaît Camille malgré tout ?", questionJa: "それでもカミーユが認めていることは?", options: ["les gestes individuels ne suffiront pas seuls", "elle peut tout résoudre", "rien n'a d'importance", "les décisions politiques sont inutiles"], correctAnswer: "les gestes individuels ne suffiront pas seuls" }
    ]
  },
  w17rr: {
    titleFr: "Bilan de la semaine 17 : agir pour l'environnement", titleJa: "第17週の総まとめ:環境のために行動する",
    textFr: "Cette semaine, un forum citoyen a réuni des habitants, des élus et des experts autour de la transition écologique. Bien que les points de vue aient été très différents, chacun a pu s'exprimer. Un scientifique a rappelé que, tout en restant vigilant sur les données, il fallait agir sans attendre une certitude totale. Une commerçante, quoique inquiète pour son activité, a reconnu que des changements étaient nécessaires. Malgré tout, un consensus a émergé : concilier écologie et économie exige des efforts partagés. À la fin, les participants ont admis que, bien que le chemin soit long, chaque décision comptait, et qu'un point de vue nuancé valait mieux qu'un refus catégorique.",
    textJa: "今週、市民フォーラムが住民、議員、専門家を環境への移行というテーマのもとに集めた。意見は大きく異なっていたにもかかわらず、それぞれが発言することができた。ある科学者は、データについて警戒を保ちながらも、完全な確実性を待たずに行動する必要があると改めて述べた。ある商店主は、自分の事業を心配していたとはいえ、変化が必要であると認めた。それでも、一つの合意が生まれた:環境と経済を両立させるには、分かち合われた努力が必要である。最後に参加者たちは、道のりは長いにもかかわらず、一つ一つの決定が重要であり、ニュアンスのある視点は断固とした拒否よりも良いと認めた。",
    questions: [
      { questionFr: "Qui a participé au forum citoyen ?", questionJa: "市民フォーラムに参加したのは?", options: ["des habitants, des élus et des experts", "seulement des touristes", "seulement des enfants", "personne"], correctAnswer: "des habitants, des élus et des experts" },
      { questionFr: "Que fallait-il faire selon le scientifique ?", questionJa: "科学者によればすべきことは?", options: ["agir sans attendre une certitude totale", "ne jamais agir", "attendre dix ans", "ignorer les données"], correctAnswer: "agir sans attendre une certitude totale" },
      { questionFr: "Quel consensus a émergé ?", questionJa: "生まれた合意は?", options: ["concilier écologie et économie exige des efforts partagés", "il ne faut rien faire", "l'économie seule compte", "l'écologie est impossible"], correctAnswer: "concilier écologie et économie exige des efforts partagés" },
      { questionFr: "Qu'ont admis les participants à la fin ?", questionJa: "最後に参加者が認めたことは?", options: ["chaque décision comptait malgré un long chemin", "rien ne comptait", "le refus était la meilleure option", "le forum était inutile"], correctAnswer: "chaque décision comptait malgré un long chemin" }
    ]
  },

  // ---- Semaine 18 : Politique et institutions ----
  w18r1: {
    titleFr: "Comment fonctionnent les institutions", titleJa: "制度はどう機能するか",
    textFr: "En France, une loi suit un long parcours avant d'être adoptée. Le gouvernement a expliqué qu'un projet de loi était d'abord examiné par l'Assemblée nationale, puis par le Sénat. Un professeur de droit a précisé que le principe de la séparation des pouvoirs garantissait l'équilibre entre les institutions. Il incombe au Parlement de voter le budget et de contrôler l'action du gouvernement. Le porte-parole a ajouté que ce processus, bien que lent, protégeait la démocratie.",
    textJa: "フランスでは、法律は採択される前に長い道のりをたどる。政府は、法案がまず国民議会で、次に元老院で審議されると説明した。ある法学の教授は、権力分立の原則が制度間の均衡を保証すると明言した。予算を採決し、政府の活動を監視するのは議会の責務である。広報担当者は、この過程は遅いとはいえ、民主主義を守るものだと付け加えた。",
    questions: [
      { questionFr: "Par quelles institutions un projet de loi passe-t-il ?", questionJa: "法案はどの制度を通るか?", options: ["l'Assemblée nationale puis le Sénat", "seulement la mairie", "seulement le président", "aucune"], correctAnswer: "l'Assemblée nationale puis le Sénat" },
      { questionFr: "Que garantit la séparation des pouvoirs ?", questionJa: "権力分立が保証するものは?", options: ["l'équilibre entre les institutions", "la rapidité des lois", "la fin des débats", "l'absence de contrôle"], correctAnswer: "l'équilibre entre les institutions" },
      { questionFr: "Que protège ce processus, selon le porte-parole ?", questionJa: "広報担当者によれば、この過程が守るものは?", options: ["la démocratie", "les vacances", "le tourisme", "les entreprises"], correctAnswer: "la démocratie" }
    ]
  },
  w18r2: {
    titleFr: "Une déclaration rapportée", titleJa: "報告された発言",
    textFr: "Lors d'une conférence de presse, la ministre a déclaré qu'elle maintiendrait la réforme. Le lendemain, les journaux ont rapporté qu'elle avait affirmé que le texte serait voté avant l'été. Un journaliste a expliqué qu'elle avait précisé que les négociations se poursuivraient malgré l'opposition. Selon les propos du porte-parole, le gouvernement ne reviendrait pas sur ses engagements. Cependant, l'opposition a démenti que le consensus soit proche.",
    textJa: "記者会見で、大臣は改革を維持すると宣言した。翌日、新聞は、彼女が法文は夏前に採決されると断言したと報じた。ある記者は、彼女が反対派にもかかわらず交渉は続けられると明言したと説明した。広報担当者の発言によれば、政府は自らの約束を撤回しないとのことだった。しかし、反対派は合意が近いということを否定した。",
    questions: [
      { questionFr: "Qu'a déclaré la ministre ?", questionJa: "大臣が宣言したことは?", options: ["qu'elle maintiendrait la réforme", "qu'elle démissionnait", "qu'elle partait en vacances", "qu'elle annulait tout"], correctAnswer: "qu'elle maintiendrait la réforme" },
      { questionFr: "Quand le texte serait-il voté selon les journaux ?", questionJa: "新聞によれば法文が採決されるのは?", options: ["avant l'été", "dans dix ans", "jamais", "hier"], correctAnswer: "avant l'été" },
      { questionFr: "Qu'a démenti l'opposition ?", questionJa: "反対派が否定したことは?", options: ["que le consensus soit proche", "qu'il y ait un gouvernement", "qu'une loi existe", "qu'il y ait un débat"], correctAnswer: "que le consensus soit proche" }
    ]
  },
  w18r3: {
    titleFr: "Une polémique politique", titleJa: "政治的な論争",
    textFr: "Une mesure gouvernementale a récemment déclenché une vive polémique. Le maire de la ville a affirmé qu'il n'avait pas été consulté avant l'annonce. Il a ajouté qu'il demanderait une réunion pour clarifier la situation. De son côté, un député de l'opposition a déclaré que cette mesure était prématurée. Le porte-parole du gouvernement, quant à lui, a répondu que la décision avait été prise dans l'intérêt général. Le débat, rapporté par tous les médias, a duré plusieurs jours.",
    textJa: "ある政府の措置が最近、激しい論争を引き起こした。市長は、発表の前に相談を受けていなかったと断言した。彼は状況を明らかにするために会議を要求すると付け加えた。一方、反対派のある議員は、この措置は時期尚早だと宣言した。政府の広報担当者はというと、その決定は公共の利益のために下されたと答えた。すべてのメディアによって報じられたこの議論は、数日間続いた。",
    questions: [
      { questionFr: "Qu'a affirmé le maire ?", questionJa: "市長が断言したことは?", options: ["qu'il n'avait pas été consulté", "qu'il approuvait tout", "qu'il démissionnait", "qu'il partait"], correctAnswer: "qu'il n'avait pas été consulté" },
      { questionFr: "Que pense le député de l'opposition de la mesure ?", questionJa: "反対派の議員はその措置をどう考えているか?", options: ["qu'elle est prématurée", "qu'elle est parfaite", "qu'elle est trop lente", "qu'elle n'existe pas"], correctAnswer: "qu'elle est prématurée" },
      { questionFr: "Combien de temps le débat a-t-il duré ?", questionJa: "議論はどれくらい続いたか?", options: ["plusieurs jours", "une minute", "dix ans", "aucun jour"], correctAnswer: "plusieurs jours" }
    ]
  },
  w18rr: {
    titleFr: "Bilan de la semaine 18 : rapporter la vie politique", titleJa: "第18週の総まとめ:政治の動きを報告する",
    textFr: "Un journaliste chargé de couvrir l'actualité politique racontait sa semaine. Lundi, le ministre avait déclaré que la réforme serait présentée au Parlement. Mardi, il avait rapporté que l'Assemblée nationale examinerait le texte avant le Sénat. Mercredi, une polémique avait éclaté : l'opposition affirmait que la mesure avait été décidée trop vite. Le journaliste expliquait qu'il devait toujours vérifier ses sources et distinguer ce qu'une personne avait réellement dit de ce qu'on lui prêtait. Il précisait que la concordance des temps était essentielle : quand il écrivait au passé, « je maintiendrai » devenait « il maintiendrait ». Grâce à cette rigueur, ses articles restaient fidèles aux propos rapportés, ce qui, selon lui, était la base même du métier.",
    textJa: "政治のニュースを取材する記者が自分の一週間を語っていた。月曜日、大臣は改革が議会に提出されると宣言していた。火曜日、彼は国民議会が元老院より先に法文を審議すると報じていた。水曜日、論争が勃発した:反対派は、その措置があまりに早く決定されたと断言していた。記者は、常に自分の情報源を確認し、ある人が実際に言ったことと、その人に帰されたこととを区別しなければならないと説明していた。彼は時制の一致が不可欠だと明言した:過去について書くとき、「維持します」は「維持するだろう」になる。この厳密さのおかげで、彼の記事は報告された発言に忠実であり続けた。それは彼によれば、この職業の基礎そのものだった。",
    questions: [
      { questionFr: "Qu'avait déclaré le ministre lundi ?", questionJa: "月曜日に大臣が宣言したことは?", options: ["que la réforme serait présentée au Parlement", "qu'il partait en vacances", "qu'il démissionnait", "qu'il n'y avait rien à dire"], correctAnswer: "que la réforme serait présentée au Parlement" },
      { questionFr: "Que devait toujours faire le journaliste ?", questionJa: "記者が常にすべきだったことは?", options: ["vérifier ses sources", "inventer des citations", "ignorer les faits", "écrire au futur"], correctAnswer: "vérifier ses sources" },
      { questionFr: "En quoi « je maintiendrai » se transforme-t-il au passé ?", questionJa: "「維持します」は過去でどう変わるか?", options: ["il maintiendrait", "il a maintenu hier", "je maintiens", "il maintiendra"], correctAnswer: "il maintiendrait" },
      { questionFr: "Qu'est-ce que le journaliste considère comme la base du métier ?", questionJa: "記者が職業の基礎と考えているものは?", options: ["rester fidèle aux propos rapportés", "écrire vite", "plaire au ministre", "raccourcir les articles"], correctAnswer: "rester fidèle aux propos rapportés" }
    ]
  },

  // ---- Semaine 19 : Arts et culture ----
  w19r1: {
    titleFr: "Une exposition marquante", titleJa: "印象的な展覧会",
    textFr: "L'exposition pour laquelle le musée avait travaillé pendant deux ans a enfin ouvert ses portes. Ce à quoi les visiteurs ne s'attendaient pas, c'était la place accordée à l'art contemporain. Une toile abstraite, devant laquelle beaucoup s'arrêtaient longuement, suscitait des interprétations très diverses. La conservatrice expliquait que ce dont l'artiste parlait, c'était de la fragilité de la mémoire. Les œuvres, parmi lesquelles figuraient plusieurs sculptures, dialoguaient entre elles avec subtilité.",
    textJa: "美術館が2年間取り組んできた展覧会がついに開幕した。訪問者が予想していなかったのは、現代美術に与えられた位置だった。多くの人が長く足を止める一枚の抽象画は、非常に多様な解釈を引き起こしていた。学芸員は、その芸術家が語っていたのは記憶の脆弱さについてだと説明した。いくつかの彫刻も含まれる作品群は、繊細に互いに対話していた。",
    questions: [
      { questionFr: "Combien de temps le musée avait-il travaillé sur l'exposition ?", questionJa: "美術館は展覧会にどれくらい取り組んだか?", options: ["deux ans", "deux jours", "dix ans", "une semaine"], correctAnswer: "deux ans" },
      { questionFr: "De quoi parlait l'artiste selon la conservatrice ?", questionJa: "学芸員によれば芸術家が語っていたことは?", options: ["de la fragilité de la mémoire", "de cuisine", "de sport", "de politique"], correctAnswer: "de la fragilité de la mémoire" },
      { questionFr: "Qu'est-ce qui figurait parmi les œuvres ?", questionJa: "作品群の中にあったものは?", options: ["plusieurs sculptures", "des voitures", "des ordinateurs", "des livres de cuisine"], correctAnswer: "plusieurs sculptures" }
    ]
  },
  w19r2: {
    titleFr: "Du roman au cinéma", titleJa: "小説から映画へ",
    textFr: "L'adaptation cinématographique du roman a divisé la critique. Le personnage principal, auquel le public s'était attaché, apparaissait très différent à l'écran. Le réalisateur, pour lequel ce projet représentait un rêve d'enfance, assumait ses choix. Ce sur quoi il insistait, c'était la fidélité à l'esprit du livre plutôt qu'à sa lettre. L'intrigue, dont la complexité faisait la richesse du roman, avait été simplifiée. Certains lecteurs ont regretté cette simplification ; d'autres ont apprécié la nouvelle mise en scène.",
    textJa: "その小説の映画化は批評家の間で意見が分かれた。観客が愛着を抱いていた主人公は、スクリーンでは非常に異なって見えた。この企画が子供の頃の夢だった監督は、自らの選択に責任を持っていた。彼が強調していたのは、原作の文字よりもその精神への忠実さだった。その複雑さが小説の豊かさを作っていた筋は、簡略化されていた。一部の読者はこの簡略化を残念に思い、他の読者は新しい演出を評価した。",
    questions: [
      { questionFr: "Comment le personnage principal apparaissait-il à l'écran ?", questionJa: "主人公はスクリーンでどう見えたか?", options: ["très différent", "identique au roman", "invisible", "sans importance"], correctAnswer: "très différent" },
      { questionFr: "Sur quoi le réalisateur insistait-il ?", questionJa: "監督が強調していたことは?", options: ["la fidélité à l'esprit du livre", "les effets spéciaux", "la durée du film", "le budget"], correctAnswer: "la fidélité à l'esprit du livre" },
      { questionFr: "Qu'est-il arrivé à l'intrigue complexe du roman ?", questionJa: "小説の複雑な筋はどうなったか?", options: ["elle avait été simplifiée", "elle avait été rallongée", "elle avait disparu", "elle était inchangée"], correctAnswer: "elle avait été simplifiée" }
    ]
  },
  w19r3: {
    titleFr: "Commenter une œuvre", titleJa: "作品を論評する",
    textFr: "En cours d'histoire de l'art, les étudiants apprenaient à commenter une œuvre avec précision. Le professeur montrait un tableau ce à quoi il fallait d'abord prêter attention : la composition, les couleurs, la lumière. Ce dont il fallait ensuite parler, c'était du contexte de création. Une étudiante a remarqué que la toile, à travers laquelle l'artiste exprimait sa solitude, avait une portée universelle. Le professeur a félicité cette interprétation nuancée, rappelant que chaque spectateur interprète une œuvre à sa manière.",
    textJa: "美術史の授業で、学生たちは作品を正確に論評することを学んでいた。教授は一枚の絵を見せ、まず何に注意を払うべきかを示した:構図、色彩、光である。次に語るべきことは、制作の文脈だった。ある学生は、芸術家が孤独を表現しているその絵が、普遍的な意義を持つと指摘した。教授はこのニュアンスのある解釈を称賛し、それぞれの観客が作品を自分なりに解釈すると改めて述べた。",
    questions: [
      { questionFr: "À quoi fallait-il d'abord prêter attention ?", questionJa: "まず何に注意を払うべきだったか?", options: ["la composition, les couleurs, la lumière", "le prix", "le cadre", "la signature seule"], correctAnswer: "la composition, les couleurs, la lumière" },
      { questionFr: "Qu'exprimait l'artiste à travers la toile ?", questionJa: "芸術家が絵を通して表現していたものは?", options: ["sa solitude", "sa richesse", "sa colère", "son ennui"], correctAnswer: "sa solitude" },
      { questionFr: "Qu'a rappelé le professeur ?", questionJa: "教授が改めて述べたことは?", options: ["chaque spectateur interprète une œuvre à sa manière", "il n'y a qu'une interprétation", "l'art est inutile", "il ne faut pas commenter"], correctAnswer: "chaque spectateur interprète une œuvre à sa manière" }
    ]
  },
  w19rr: {
    titleFr: "Bilan de la semaine 19 : parler d'art", titleJa: "第19週の総まとめ:芸術について語る",
    textFr: "Léa préparait une visite guidée pour un groupe d'amateurs d'art. Elle voulait leur présenter les œuvres parmi lesquelles se trouvaient ses préférées. Ce à quoi elle tenait le plus, c'était de montrer comment une toile pouvait susciter l'émotion. Devant un tableau abstrait, elle a expliqué que ce dont il était question, c'était moins le sujet représenté que les sensations éprouvées. Un visiteur, pour lequel l'art contemporain restait mystérieux, a posé de nombreuses questions. Léa lui a répondu avec patience, rappelant que l'œuvre à travers laquelle un artiste s'exprime garde toujours une part d'ouverture. À la fin de la visite, chacun avait sa propre interprétation, et c'était précisément, selon Léa, ce qui rendait l'art vivant.",
    textJa: "レアは芸術愛好家のグループのためのガイドツアーを準備していた。彼女は、自分のお気に入りも含まれる作品群を紹介したいと思っていた。彼女が最も大切にしていたのは、一枚の絵がどのように感情を引き起こしうるかを示すことだった。ある抽象画の前で、彼女は、問題になっているのは描かれた主題よりも、感じられる感覚だと説明した。現代美術が依然として謎めいていたある訪問者は、多くの質問をした。レアは忍耐強く答え、芸術家が自らを表現する作品には常に開かれた部分が残ると改めて述べた。ツアーの終わりには、それぞれが自分自身の解釈を持っていた。レアによれば、それこそが芸術を生き生きとさせるものだった。",
    questions: [
      { questionFr: "À quoi Léa tenait-elle le plus ?", questionJa: "レアが最も大切にしていたことは?", options: ["montrer comment une toile suscite l'émotion", "vendre des tableaux", "aller vite", "parler d'elle-même"], correctAnswer: "montrer comment une toile suscite l'émotion" },
      { questionFr: "Devant le tableau abstrait, de quoi était-il question ?", questionJa: "抽象画の前で、問題になっていたことは?", options: ["des sensations éprouvées", "du prix du tableau", "de la taille du cadre", "du nom du musée"], correctAnswer: "des sensations éprouvées" },
      { questionFr: "Comment Léa a-t-elle répondu au visiteur ?", questionJa: "レアは訪問者にどう答えたか?", options: ["avec patience", "avec colère", "en ignorant ses questions", "en partant"], correctAnswer: "avec patience" },
      { questionFr: "Qu'est-ce qui rend l'art vivant selon Léa ?", questionJa: "レアによれば芸術を生き生きとさせるものは?", options: ["chacun a sa propre interprétation", "une seule interprétation officielle", "l'absence de public", "le silence total"], correctAnswer: "chacun a sa propre interprétation" }
    ]
  },

  // ---- Semaine 20 : Bilan trimestriel (mois 5) ----
  w20r1: {
    titleFr: "Concilier des priorités", titleJa: "優先事項を両立させる",
    textFr: "Dans une petite ville, le conseil municipal devait décider de l'avenir d'un terrain. Bien que certains souhaitent y construire des logements, d'autres défendaient un parc écologique. Le maire, tout en reconnaissant les besoins en logement, insistait sur l'importance des espaces verts. Ce à quoi il tenait, c'était un compromis équilibré. Après plusieurs réunions, il a annoncé qu'un projet mixte serait retenu. Il a précisé que cette décision, quoique imparfaite, satisfaisait la majorité des habitants.",
    textJa: "ある小さな町で、市議会はある土地の将来を決めなければならなかった。そこに住宅を建てたい人がいる一方で、環境公園を主張する人もいた。市長は住宅の必要性を認めつつも、緑地の重要性を強調した。彼が大切にしていたのは、バランスの取れた妥協だった。何度かの会議の後、彼は混合的な計画が採用されると発表した。彼はこの決定は不完全だとはいえ、住民の大多数を満足させると明言した。",
    questions: [
      { questionFr: "Que défendaient certains pour le terrain ?", questionJa: "一部の人が土地について主張したことは?", options: ["un parc écologique", "un parking géant", "une usine", "rien"], correctAnswer: "un parc écologique" },
      { questionFr: "Sur quoi le maire insistait-il ?", questionJa: "市長が強調していたことは?", options: ["l'importance des espaces verts", "la vitesse des travaux", "le prix du terrain", "la publicité"], correctAnswer: "l'importance des espaces verts" },
      { questionFr: "Quel projet a finalement été retenu ?", questionJa: "最終的に採用された計画は?", options: ["un projet mixte", "seulement des logements", "rien du tout", "une usine"], correctAnswer: "un projet mixte" }
    ]
  },
  w20r2: {
    titleFr: "Rapporter une décision", titleJa: "決定を報告する",
    textFr: "À la sortie du conseil, une journaliste a interrogé les participants. Le maire a déclaré que le projet mixte serait lancé l'année suivante. Une conseillère a affirmé qu'elle avait toujours soutenu cette solution. Un opposant, quant à lui, a répondu qu'il aurait préféré une consultation citoyenne. La journaliste a rapporté que, selon les propos du maire, les travaux commenceraient au printemps. Elle a pris soin de citer chacun fidèlement, sans déformer ce qui avait été dit.",
    textJa: "議会の後、ある記者が参加者に質問した。市長は、混合的な計画が翌年に始められると宣言した。ある議員は、自分は常にこの解決策を支持してきたと断言した。一方、ある反対者は、市民協議の方を望んでいたと答えた。記者は、市長の発言によれば工事は春に始まると報じた。彼女は、言われたことを歪めることなく、それぞれを忠実に引用するよう気を配った。",
    questions: [
      { questionFr: "Qu'a déclaré le maire à la journaliste ?", questionJa: "市長が記者に宣言したことは?", options: ["que le projet serait lancé l'année suivante", "qu'il démissionnait", "qu'il annulait le projet", "qu'il partait"], correctAnswer: "que le projet serait lancé l'année suivante" },
      { questionFr: "Qu'aurait préféré l'opposant ?", questionJa: "反対者が望んでいたことは?", options: ["une consultation citoyenne", "aucun débat", "plus d'usines", "un parking"], correctAnswer: "une consultation citoyenne" },
      { questionFr: "Comment la journaliste a-t-elle cité les participants ?", questionJa: "記者は参加者をどう引用したか?", options: ["fidèlement, sans déformer", "en inventant", "en se moquant", "en oubliant tout"], correctAnswer: "fidèlement, sans déformer" }
    ]
  },
  w20r3: {
    titleFr: "Ce dont on se souvient", titleJa: "覚えていること",
    textFr: "Un an après, les habitants évoquaient le fameux débat sur le terrain. Ce dont ils se souvenaient surtout, c'étaient les longues discussions passionnées. Ce à quoi personne ne s'attendait, c'était de voir autant de citoyens participer. Le parc, autour duquel les familles se retrouvaient désormais, était devenu un lieu de rencontre. Bien que le projet ait suscité des tensions, il faisait aujourd'hui l'unité. Le maire, tout en restant modeste, se disait fier de ce résultat.",
    textJa: "1年後、住民たちはあの有名な土地についての議論を思い起こしていた。彼らが特に覚えていたのは、長く情熱的な議論だった。誰も予想していなかったのは、これほど多くの市民が参加するのを見ることだった。今や家族が集まる公園は、出会いの場になっていた。その計画は緊張を引き起こしたにもかかわらず、今日では団結を生んでいた。市長は謙虚であり続けながらも、この結果を誇りに思うと言っていた。",
    questions: [
      { questionFr: "De quoi les habitants se souvenaient-ils surtout ?", questionJa: "住民が特に覚えていたことは?", options: ["les longues discussions passionnées", "la météo", "les prix", "rien"], correctAnswer: "les longues discussions passionnées" },
      { questionFr: "Qu'est devenu le parc ?", questionJa: "公園はどうなったか?", options: ["un lieu de rencontre", "un parking", "une usine", "un terrain vague"], correctAnswer: "un lieu de rencontre" },
      { questionFr: "Comment se sentait le maire ?", questionJa: "市長はどう感じていたか?", options: ["fier du résultat", "furieux", "indifférent", "déçu"], correctAnswer: "fier du résultat" }
    ]
  },
  w20rr: {
    titleFr: "Bilan du mois 5 : débattre, rapporter, nuancer", titleJa: "5ヶ月目の総まとめ:議論し、報告し、ニュアンスをつける",
    textFr: "Ce mois-ci, une classe de langue avait organisé un grand débat sur l'aménagement d'un quartier. Bien que les avis aient été partagés, chacun devait défendre son point de vue avec des arguments nuancés. Une élève a soutenu que, tout en préservant le patrimoine, la ville pouvait se moderniser. Un autre a rapporté que l'architecte avait déclaré que le projet respecterait l'environnement. Ce à quoi le professeur tenait, c'était que les étudiants apprennent à rapporter fidèlement les propos des autres. À la fin, il a expliqué que le débat, quoique vif, avait montré la richesse des points de vue. Ce dont il était fier, c'était de voir ses élèves argumenter avec respect, sans jamais déformer ce que leurs camarades avaient dit.",
    textJa: "今月、ある語学クラスがある地区の整備についての大きな議論を企画した。意見は分かれていたにもかかわらず、それぞれがニュアンスのある論拠で自分の視点を主張しなければならなかった。ある生徒は、遺産を保存しながらも、町は近代化できると主張した。別の生徒は、建築家が計画は環境を尊重すると宣言したと報告した。教授が大切にしていたのは、学生たちが他者の発言を忠実に報告することを学ぶことだった。最後に彼は、議論は激しかったとはいえ、視点の豊かさを示したと説明した。彼が誇りに思っていたのは、生徒たちが仲間の言ったことを決して歪めることなく、敬意をもって論じるのを見ることだった。",
    questions: [
      { questionFr: "Qu'a soutenu une élève ?", questionJa: "ある生徒が主張したことは?", options: ["la ville peut se moderniser tout en préservant le patrimoine", "il faut tout détruire", "il ne faut rien changer", "le débat est inutile"], correctAnswer: "la ville peut se moderniser tout en préservant le patrimoine" },
      { questionFr: "Qu'avait déclaré l'architecte selon un autre élève ?", questionJa: "別の生徒によれば建築家が宣言したことは?", options: ["que le projet respecterait l'environnement", "qu'il abandonnait", "qu'il détruirait le quartier", "qu'il ne dirait rien"], correctAnswer: "que le projet respecterait l'environnement" },
      { questionFr: "À quoi le professeur tenait-il ?", questionJa: "教授が大切にしていたことは?", options: ["rapporter fidèlement les propos des autres", "gagner le débat", "parler le plus fort", "finir vite"], correctAnswer: "rapporter fidèlement les propos des autres" },
      { questionFr: "De quoi le professeur était-il fier ?", questionJa: "教授が誇りに思っていたことは?", options: ["voir ses élèves argumenter avec respect", "les longues pauses", "le silence", "l'absence de débat"], correctAnswer: "voir ses élèves argumenter avec respect" }
    ]
  },

  // ---- Semaine 21 : Philosophie et pensée critique ----
  w21r1: {
    titleFr: "Une question de liberté", titleJa: "自由についての問い",
    textFr: "En cours de philosophie, les élèves débattaient de la liberté. Le professeur doutait que la liberté soit totale : « Il n'est pas certain que nous soyons aussi libres que nous le croyons », disait-il. Une élève a répondu qu'elle doutait qu'on ait déjà résolu ce paradoxe. Un autre a soutenu qu'il était possible que nos choix soient influencés sans que nous en ayons conscience. Le professeur a félicité ces réflexions nuancées, rappelant que la libre pensée consiste justement à remettre ses certitudes en question.",
    textJa: "哲学の授業で、生徒たちは自由について議論していた。教授は自由が完全であることを疑っていた:「私たちが思っているほど自由であるかどうかは確かではない」と彼は言った。ある生徒は、このパラドックスがすでに解決されたとは思えないと答えた。別の生徒は、私たちの選択が気づかないうちに影響を受けている可能性があると主張した。教授はこれらのニュアンスのある考察を称賛し、自由な思考とはまさに自分の確信を疑問視することだと改めて述べた。",
    questions: [
      { questionFr: "De quoi le professeur doutait-il ?", questionJa: "教授が疑っていたことは?", options: ["que la liberté soit totale", "que les élèves existent", "qu'il fasse jour", "que le cours ait lieu"], correctAnswer: "que la liberté soit totale" },
      { questionFr: "Que soutenait un élève ?", questionJa: "ある生徒が主張したことは?", options: ["nos choix peuvent être influencés sans qu'on le sache", "tout est simple", "la liberté n'existe pas du tout", "rien n'a de sens"], correctAnswer: "nos choix peuvent être influencés sans qu'on le sache" },
      { questionFr: "En quoi consiste la libre pensée ?", questionJa: "自由な思考とは?", options: ["remettre ses certitudes en question", "ne jamais douter", "suivre les autres", "refuser de penser"], correctAnswer: "remettre ses certitudes en question" }
    ]
  },
  w21r2: {
    titleFr: "Le doute méthodique", titleJa: "方法的懐疑",
    textFr: "Un philosophe célèbre affirmait qu'il fallait douter de tout avant d'accepter une vérité. Il n'était pas certain que nos sens nous donnent une image fidèle du monde. Ses adversaires doutaient qu'une telle démarche soit utile. Pourtant, il est possible que ce doute ait ouvert la voie à la science moderne. Aujourd'hui encore, il n'est pas sûr que nous ayons tiré toutes les leçons de cette méthode. Ce qui est certain, en revanche, c'est que le doute reste un outil précieux pour penser librement.",
    textJa: "ある有名な哲学者は、真実を受け入れる前にすべてを疑うべきだと断言した。私たちの感覚が世界の忠実な像を与えているかどうかは確かではなかった。彼の敵対者たちは、そのような取り組みが有用であることを疑った。しかし、この疑いが近代科学への道を開いた可能性がある。今日でも、私たちがこの方法からすべての教訓を得たかどうかは定かではない。一方で確かなのは、疑いが自由に考えるための貴重な道具であり続けているということである。",
    questions: [
      { questionFr: "Que fallait-il faire avant d'accepter une vérité ?", questionJa: "真実を受け入れる前にすべきことは?", options: ["douter de tout", "tout accepter", "ne rien lire", "oublier"], correctAnswer: "douter de tout" },
      { questionFr: "À quoi ce doute a-t-il peut-être ouvert la voie ?", questionJa: "この疑いが道を開いたかもしれないものは?", options: ["la science moderne", "la fin de la pensée", "l'ignorance", "le silence"], correctAnswer: "la science moderne" },
      { questionFr: "Qu'est-ce qui est certain, en revanche ?", questionJa: "一方で確かなことは?", options: ["le doute reste un outil précieux", "le doute est inutile", "rien n'est vrai", "il ne faut jamais douter"], correctAnswer: "le doute reste un outil précieux" }
    ]
  },
  w21r3: {
    titleFr: "Un dilemme moral", titleJa: "道徳的なジレンマ",
    textFr: "Les étudiants ont étudié un dilemme moral classique. Il n'était pas évident que la bonne réponse existe vraiment. Certains pensaient qu'il fallait toujours dire la vérité ; d'autres doutaient qu'une règle absolue puisse s'appliquer à toutes les situations. Une étudiante a proposé une objection valable : peut-être fallait-il juger selon les conséquences. Le professeur a reconnu qu'il n'était pas certain qu'une seule théorie suffise. Il a conclu que réfléchir à ces questions, quoique inconfortable, aidait à mieux comprendre nos propres valeurs.",
    textJa: "学生たちは古典的な道徳的ジレンマを研究した。正しい答えが本当に存在するかどうかは明らかではなかった。常に真実を言うべきだと考える者もいれば、絶対的な規則がすべての状況に適用できることを疑う者もいた。ある学生は妥当な異議を提起した:おそらく結果に応じて判断すべきだと。教授は、一つの理論だけで十分かどうかは確かではないと認めた。彼は、これらの問いについて考えることは、居心地が悪いとはいえ、私たち自身の価値観をよりよく理解する助けになると結論づけた。",
    questions: [
      { questionFr: "Que doutaient certains étudiants ?", questionJa: "一部の学生が疑ったことは?", options: ["qu'une règle absolue s'applique à tout", "que le cours existe", "que le professeur parle", "qu'il y ait des livres"], correctAnswer: "qu'une règle absolue s'applique à tout" },
      { questionFr: "Quelle objection valable a proposé une étudiante ?", questionJa: "ある学生が提起した妥当な異議は?", options: ["juger selon les conséquences", "ne rien juger", "toujours mentir", "ignorer le problème"], correctAnswer: "juger selon les conséquences" },
      { questionFr: "Qu'a conclu le professeur ?", questionJa: "教授が結論づけたことは?", options: ["réfléchir aide à comprendre nos valeurs", "il ne faut pas réfléchir", "tout est simple", "la morale n'existe pas"], correctAnswer: "réfléchir aide à comprendre nos valeurs" }
    ]
  },
  w21rr: {
    titleFr: "Bilan de la semaine 21 : penser par soi-même", titleJa: "第21週の総まとめ:自分で考える",
    textFr: "À la fin du trimestre, la classe de philosophie a organisé un café-débat. Le sujet portait sur la place du doute dans la connaissance. Une étudiante a ouvert la discussion en affirmant qu'il n'était pas certain que la science apporte des réponses définitives. Un camarade a répondu qu'il doutait qu'on puisse tout remettre en question sans jamais rien construire. Le professeur, tout en écoutant, rappelait qu'il était possible que les deux positions soient complémentaires. Il a expliqué que douter n'empêche pas d'agir, à condition de rester rigoureux. Ce dont chacun est reparti convaincu, c'est qu'une pensée libre suppose à la fois du doute et du courage. Bien que le débat n'ait pas tranché la question, il avait, selon le professeur, atteint son but : apprendre à penser ensemble.",
    textJa: "学期の終わりに、哲学クラスはカフェ討論会を開いた。テーマは知識における疑いの位置についてだった。ある学生は、科学が決定的な答えをもたらすかどうかは確かではないと断言して討論を始めた。ある仲間は、何も築くことなくすべてを疑うことができるかどうかは疑わしいと答えた。教授は聞きながら、2つの立場が補完的である可能性があると改めて述べた。彼は、疑うことは、厳密であり続ける限り、行動を妨げないと説明した。それぞれが確信して帰ったのは、自由な思考が疑いと勇気の両方を前提とするということだった。議論はその問いに決着をつけなかったにもかかわらず、教授によれば、その目的を達成した:共に考えることを学ぶことである。",
    questions: [
      { questionFr: "Qu'a affirmé l'étudiante qui a ouvert la discussion ?", questionJa: "討論を始めた学生が断言したことは?", options: ["il n'est pas certain que la science apporte des réponses définitives", "la science sait tout", "le doute est interdit", "rien n'existe"], correctAnswer: "il n'est pas certain que la science apporte des réponses définitives" },
      { questionFr: "Que rappelait le professeur ?", questionJa: "教授が改めて述べたことは?", options: ["les deux positions pouvaient être complémentaires", "une seule position est juste", "il ne faut pas parler", "le débat est inutile"], correctAnswer: "les deux positions pouvaient être complémentaires" },
      { questionFr: "À quelle condition le doute n'empêche-t-il pas d'agir ?", questionJa: "どんな条件で疑いは行動を妨げないか?", options: ["rester rigoureux", "ne jamais décider", "tout refuser", "oublier les faits"], correctAnswer: "rester rigoureux" },
      { questionFr: "De quoi chacun est-il reparti convaincu ?", questionJa: "それぞれが確信して帰ったことは?", options: ["une pensée libre suppose doute et courage", "il ne faut jamais douter", "la philosophie est inutile", "personne n'avait raison"], correctAnswer: "une pensée libre suppose doute et courage" }
    ]
  },

  // ---- Semaine 22 : Histoire et mémoire ----
  w22r1: {
    titleFr: "Un tournant historique", titleJa: "歴史的な転換点",
    textFr: "Le manuel racontait un épisode décisif du dix-neuvième siècle. La révolution industrielle transforma profondément la société. Les villes grandirent, les campagnes se vidèrent, et de nouveaux métiers apparurent. Quand les usines s'installèrent, beaucoup de familles avaient déjà quitté leurs villages. Les historiens expliquent que ce bouleversement social eut des répercussions durables. Ce tournant historique, que l'on étudie encore aujourd'hui, marqua le début du monde moderne.",
    textJa: "教科書は19世紀の決定的な出来事を語っていた。産業革命は社会を深く変えた。都市は大きくなり、田舎は空になり、新しい職業が現れた。工場が設置されたとき、多くの家族はすでに村を離れていた。歴史家たちは、この社会的激変が持続的な影響を及ぼしたと説明する。今日でも研究されるこの歴史的転換点は、近代世界の始まりを示した。",
    questions: [
      { questionFr: "Qu'a transformé la révolution industrielle ?", questionJa: "産業革命が変えたものは?", options: ["profondément la société", "seulement la cuisine", "rien", "le climat"], correctAnswer: "profondément la société" },
      { questionFr: "Qu'avaient déjà fait beaucoup de familles quand les usines s'installèrent ?", questionJa: "工場が設置されたとき多くの家族がすでにしていたことは?", options: ["quitter leurs villages", "acheter des usines", "voyager en avion", "fonder des écoles"], correctAnswer: "quitter leurs villages" },
      { questionFr: "Que marqua ce tournant historique ?", questionJa: "この歴史的転換点が示したものは?", options: ["le début du monde moderne", "la fin de l'histoire", "une simple mode", "rien d'important"], correctAnswer: "le début du monde moderne" }
    ]
  },
  w22r2: {
    titleFr: "Le devoir de mémoire", titleJa: "記憶の義務",
    textFr: "Chaque année, une commémoration rassemble plusieurs générations. Les organisateurs rappellent que le devoir de mémoire permet de ne pas oublier les leçons du passé. Un ancien témoin racontait que, avant même que les livres n'existent, les récits se transmettaient oralement. Les historiens s'appuient aujourd'hui sur des archives que des chercheurs avaient patiemment rassemblées. Contextualiser un événement, expliquait une enseignante, est indispensable pour le comprendre. Tirer les leçons du passé, ajoutait-elle, aide à construire l'avenir.",
    textJa: "毎年、追悼式が複数の世代を集める。主催者たちは、記憶の義務が過去の教訓を忘れないことを可能にすると改めて述べる。ある年老いた証人は、本が存在する前から、物語が口承で伝えられていたと語っていた。歴史家たちは今日、研究者たちが辛抱強く集めた資料に基づいている。出来事を文脈化することは、それを理解するために不可欠だとある教師は説明した。過去から教訓を得ることは、未来を築く助けになると彼女は付け加えた。",
    questions: [
      { questionFr: "Que permet le devoir de mémoire ?", questionJa: "記憶の義務が可能にすることは?", options: ["ne pas oublier les leçons du passé", "oublier plus vite", "ignorer l'histoire", "réécrire les faits"], correctAnswer: "ne pas oublier les leçons du passé" },
      { questionFr: "Comment les récits se transmettaient-ils avant les livres ?", questionJa: "本の前、物語はどう伝えられたか?", options: ["oralement", "par internet", "par la télévision", "pas du tout"], correctAnswer: "oralement" },
      { questionFr: "Qu'est-il indispensable de faire pour comprendre un événement ?", questionJa: "出来事を理解するために不可欠なことは?", options: ["le contextualiser", "l'oublier", "l'exagérer", "le cacher"], correctAnswer: "le contextualiser" }
    ]
  },
  w22r3: {
    titleFr: "Interpréter le passé", titleJa: "過去を解釈する",
    textFr: "Deux historiens présentaient des interprétations différentes du même événement. L'un affirmait que la crise avait éclaté parce que les réformes avaient été trop lentes. L'autre soutenait qu'au contraire, elles avaient été trop rapides. Avec le bénéfice du recul, le public comprenait que la vérité était sans doute plus complexe. Une source fiable, rappelait le modérateur, ne suffit pas : encore faut-il l'interpréter avec prudence. Ce débat montrait que l'histoire n'est jamais figée, car chaque génération la relit à sa manière.",
    textJa: "2人の歴史家が同じ出来事について異なる解釈を提示していた。一人は、改革があまりに遅かったために危機が勃発したと断言した。もう一人は逆に、改革があまりに速かったと主張した。後から振り返るという利点をもって、聴衆は真実がおそらくもっと複雑だと理解した。信頼できる資料は十分ではないと司会者は改めて述べた:さらにそれを慎重に解釈する必要がある。この議論は、歴史が決して固定されていないことを示していた。なぜなら、それぞれの世代が自分なりにそれを読み直すからである。",
    questions: [
      { questionFr: "Pourquoi la crise avait-elle éclaté, selon le premier historien ?", questionJa: "最初の歴史家によれば危機が勃発した理由は?", options: ["les réformes avaient été trop lentes", "il pleuvait", "personne ne travaillait", "les livres manquaient"], correctAnswer: "les réformes avaient été trop lentes" },
      { questionFr: "Que comprenait le public avec le recul ?", questionJa: "後から振り返って聴衆が理解したことは?", options: ["la vérité était plus complexe", "tout était simple", "il n'y avait pas de crise", "l'histoire est inutile"], correctAnswer: "la vérité était plus complexe" },
      { questionFr: "Pourquoi l'histoire n'est-elle jamais figée ?", questionJa: "歴史が決して固定されていない理由は?", options: ["chaque génération la relit à sa manière", "elle n'existe pas", "personne ne l'étudie", "elle est parfaite"], correctAnswer: "chaque génération la relit à sa manière" }
    ]
  },
  w22rr: {
    titleFr: "Bilan de la semaine 22 : histoire et mémoire", titleJa: "第22週の総まとめ:歴史と記憶",
    textFr: "Pour clore le thème de l'histoire, la classe visita un musée régional. Le guide raconta comment la ville avait connu, au siècle précédent, un essor puis un déclin. Quand la grande usine ferma, la population avait déjà commencé à partir. Les habitants, qui avaient longtemps vécu de cette industrie, durent se reconvertir. Le guide expliqua que, avant que le musée n'ouvre, une association avait rassemblé des témoignages et des archives précieuses. Une élève remarqua que, avec le recul, on comprenait mieux les choix de l'époque. Le guide approuva : contextualiser les événements, dit-il, empêche de juger le passé trop vite. À la fin, chacun repartit convaincu que la mémoire collective, bien qu'imparfaite, reste essentielle pour tirer les leçons du passé.",
    textJa: "歴史のテーマを締めくくるため、クラスは地方の博物館を訪れた。ガイドは、その町が前世紀に発展し、その後衰退したかを語った。大きな工場が閉鎖したとき、住民はすでに去り始めていた。長くこの産業で生計を立てていた住民たちは、転職を余儀なくされた。ガイドは、博物館が開館する前に、ある協会が証言と貴重な資料を集めていたと説明した。ある生徒は、後から振り返ると、当時の選択がよりよく理解できると指摘した。ガイドは同意した:出来事を文脈化することは、過去をあまりに早く判断することを防ぐと彼は言った。最後に、それぞれが、集団的記憶は不完全だとはいえ、過去から教訓を得るために不可欠であると確信して帰った。",
    questions: [
      { questionFr: "Qu'avait connu la ville au siècle précédent ?", questionJa: "その町が前世紀に経験したことは?", options: ["un essor puis un déclin", "seulement la paix", "aucun changement", "une guerre mondiale"], correctAnswer: "un essor puis un déclin" },
      { questionFr: "Qu'avait fait une association avant l'ouverture du musée ?", questionJa: "博物館の開館前に協会がしたことは?", options: ["rassembler des témoignages et des archives", "démolir la ville", "fermer l'usine", "partir"], correctAnswer: "rassembler des témoignages et des archives" },
      { questionFr: "Que permet de faire la contextualisation, selon le guide ?", questionJa: "ガイドによれば文脈化が可能にすることは?", options: ["ne pas juger le passé trop vite", "oublier l'histoire", "juger plus vite", "réécrire les faits"], correctAnswer: "ne pas juger le passé trop vite" },
      { questionFr: "Pourquoi la mémoire collective reste-t-elle essentielle ?", questionJa: "集団的記憶が不可欠であり続ける理由は?", options: ["pour tirer les leçons du passé", "pour oublier", "pour s'ennuyer", "elle ne l'est pas"], correctAnswer: "pour tirer les leçons du passé" }
    ]
  },

  // ---- Semaine 23 : Santé et bioéthique ----
  w23r1: {
    titleFr: "Un traitement prometteur", titleJa: "有望な治療",
    textFr: "Un nouveau traitement expérimental suscite beaucoup d'espoir. Il ne fonctionne cependant que sur certains patients, et son efficacité reste à confirmer. Les médecins expliquent que, sauf avis contraire du comité d'éthique, l'essai clinique se poursuivra l'an prochain. Le traitement est prometteur, sauf qu'il coûte encore très cher. Les chercheurs préfèrent réserver leur jugement tant que les données ne sont pas complètes. Un diagnostic précoce, rappellent-ils, améliore toujours les chances de guérison.",
    textJa: "新しい実験的な治療が大きな希望を引き起こしている。しかしそれは一部の患者にしか効かず、その効果はまだ確認が必要である。医師たちは、倫理委員会の反対の意見がない限り、臨床試験は来年も続けられると説明する。その治療は有望だが、まだ非常に高額であるという点を除いては。研究者たちは、データが完全になるまで判断を保留することを好んでいる。早期診断は常に治癒の可能性を高めると彼らは改めて述べる。",
    questions: [
      { questionFr: "Sur qui le traitement fonctionne-t-il ?", questionJa: "その治療は誰に効くか?", options: ["seulement certains patients", "tout le monde", "personne", "seulement les médecins"], correctAnswer: "seulement certains patients" },
      { questionFr: "Quel est le principal défaut du traitement ?", questionJa: "その治療の主な欠点は?", options: ["il coûte encore très cher", "il est trop rapide", "il est trop simple", "il n'existe pas"], correctAnswer: "il coûte encore très cher" },
      { questionFr: "Que préfèrent faire les chercheurs ?", questionJa: "研究者たちが好むことは?", options: ["réserver leur jugement", "tout annoncer", "arrêter la recherche", "ignorer les données"], correctAnswer: "réserver leur jugement" }
    ]
  },
  w23r2: {
    titleFr: "Une question bioéthique", titleJa: "生命倫理の問い",
    textFr: "La manipulation génétique soulève de nombreuses questions éthiques. Un comité d'éthique a émis un avis réservé, estimant qu'il fallait avancer avec prudence. Les recherches peuvent continuer, à moins que de nouveaux risques ne soient découverts. Certains chercheurs refusent de franchir une certaine limite éthique, sauf dans des cas très encadrés. Le principe de précaution justifie, dans une certaine mesure, ces restrictions. Le débat, loin d'être clos, oppose ceux qui espèrent des avancées médicales à ceux qui craignent des dérives.",
    textJa: "遺伝子操作は多くの倫理的問いを提起する。倫理委員会は、慎重に進む必要があると考え、慎重な意見を示した。新たなリスクが発見されない限り、研究は続けられる。一部の研究者は、非常に厳しく規制された場合を除いて、ある倫理的な限界を越えることを拒む。予防原則は、ある程度これらの制限を正当化する。決着には程遠いこの議論は、医学的進歩を期待する人々と、逸脱を恐れる人々を対立させている。",
    questions: [
      { questionFr: "Quel avis le comité d'éthique a-t-il émis ?", questionJa: "倫理委員会が示した意見は?", options: ["un avis réservé", "un avis enthousiaste", "aucun avis", "un refus total"], correctAnswer: "un avis réservé" },
      { questionFr: "À quelle condition les recherches peuvent-elles continuer ?", questionJa: "どんな条件で研究は続けられるか?", options: ["à moins que de nouveaux risques ne soient découverts", "sans aucune règle", "jamais", "seulement l'été"], correctAnswer: "à moins que de nouveaux risques ne soient découverts" },
      { questionFr: "Qu'est-ce qui justifie ces restrictions ?", questionJa: "これらの制限を正当化するものは?", options: ["le principe de précaution", "le hasard", "la mode", "l'argent"], correctAnswer: "le principe de précaution" }
    ]
  },
  w23r3: {
    titleFr: "Peser les décisions", titleJa: "決定を比較検討する",
    textFr: "Un médecin expliquait comment il prenait ses décisions difficiles. Chaque choix médical, disait-il, exige de peser les risques et les bénéfices. Un traitement n'est proposé que lorsque ses avantages dépassent clairement ses dangers. Sauf urgence absolue, le patient doit donner son consentement éclairé. À moins que l'état du malade ne l'empêche, on lui explique toujours les options disponibles. Ce cas particulier, ajoutait le médecin, échappe parfois aux règles habituelles, mais l'éthique reste la même : respecter la personne avant tout.",
    textJa: "ある医師が、難しい決定をどう下すかを説明していた。すべての医療的選択は、リスクと利益を比較検討することを要求すると彼は言った。治療は、その利点が危険を明らかに上回るときにのみ提案される。絶対的な緊急時を除いて、患者は十分な説明を受けた同意を与えなければならない。病人の状態がそれを妨げない限り、常に利用可能な選択肢が説明される。この特別な場合は、時に通常の規則から外れると医師は付け加えたが、倫理は同じである:何よりも人を尊重することである。",
    questions: [
      { questionFr: "Que faut-il peser pour chaque choix médical ?", questionJa: "すべての医療的選択で比較検討すべきものは?", options: ["les risques et les bénéfices", "le prix uniquement", "la météo", "l'heure"], correctAnswer: "les risques et les bénéfices" },
      { questionFr: "Quand un traitement est-il proposé ?", questionJa: "治療が提案されるのはいつか?", options: ["quand ses avantages dépassent ses dangers", "jamais", "toujours", "au hasard"], correctAnswer: "quand ses avantages dépassent ses dangers" },
      { questionFr: "Que reste-t-il au cœur de l'éthique médicale ?", questionJa: "医療倫理の中心にあり続けるものは?", options: ["respecter la personne avant tout", "aller vite", "économiser", "suivre la mode"], correctAnswer: "respecter la personne avant tout" }
    ]
  },
  w23rr: {
    titleFr: "Bilan de la semaine 23 : santé et éthique", titleJa: "第23週の総まとめ:健康と倫理",
    textFr: "Un hôpital organisait une conférence sur l'éthique médicale. Une intervenante a rappelé que chaque décision devait peser les risques et les bénéfices. Un traitement expérimental, expliquait-elle, ne peut être proposé que sous certaines conditions strictes. À moins que le comité d'éthique n'y consente, aucune recherche sensible ne débute. Un médecin a ajouté que, sauf urgence, le consentement éclairé du patient reste indispensable. Une étudiante a demandé comment concilier progrès scientifique et respect de la personne. L'intervenante a répondu que, dans une certaine mesure, les deux étaient compatibles, à condition de garder des limites claires. Elle a conclu que l'éthique n'était pas un frein, mais une boussole : elle ne dit pas seulement ce que l'on peut faire, mais ce qu'il est juste de faire.",
    textJa: "ある病院が医療倫理についての会議を開いた。ある登壇者は、すべての決定がリスクと利益を比較検討しなければならないと改めて述べた。実験的な治療は、厳しい一定の条件下でしか提案できないと彼女は説明した。倫理委員会が同意しない限り、いかなる慎重を要する研究も始まらない。ある医師は、緊急時を除いて、患者の十分な説明を受けた同意が不可欠であり続けると付け加えた。ある学生は、科学の進歩と人の尊重をどう両立させるかを尋ねた。登壇者は、明確な限界を保つという条件で、ある程度は両者が両立すると答えた。彼女は、倫理は歯止めではなく羅針盤であると結論づけた:それは何ができるかだけでなく、何をするのが正しいかを示すのである。",
    questions: [
      { questionFr: "Que doit peser chaque décision médicale ?", questionJa: "すべての医療的決定が比較検討すべきものは?", options: ["les risques et les bénéfices", "le temps", "la mode", "la météo"], correctAnswer: "les risques et les bénéfices" },
      { questionFr: "À quelle condition une recherche sensible débute-t-elle ?", questionJa: "慎重を要する研究が始まる条件は?", options: ["si le comité d'éthique y consent", "sans aucune règle", "jamais", "au hasard"], correctAnswer: "si le comité d'éthique y consent" },
      { questionFr: "Que reste-t-il indispensable sauf urgence ?", questionJa: "緊急時を除いて不可欠であり続けるものは?", options: ["le consentement éclairé du patient", "la publicité", "le silence", "l'argent"], correctAnswer: "le consentement éclairé du patient" },
      { questionFr: "À quoi l'intervenante compare-t-elle l'éthique ?", questionJa: "登壇者は倫理を何にたとえているか?", options: ["à une boussole", "à un frein", "à un mur", "à une horloge"], correctAnswer: "à une boussole" }
    ]
  },

  // ---- Semaine 24 : Bilan trimestriel (mois 6) ----
  w24r1: {
    titleFr: "Une réflexion approfondie", titleJa: "深い考察",
    textFr: "Un chercheur revenait sur une découverte qui avait changé sa discipline. Il doutait, au début, que ses résultats aient une réelle importance. Avec le recul, il reconnaissait qu'il n'était pas certain d'avoir tout compris à l'époque. Ce qui est désormais un fait établi avait longtemps été contesté. Quand la revue publia son article, il avait déjà mené des années d'expériences. Cette remise en cause des théories anciennes, expliquait-il, était un enseignement du passé qu'il ne fallait pas oublier.",
    textJa: "ある研究者が、自分の分野を変えた発見を振り返っていた。彼は最初、自分の結果が本当に重要かどうかを疑っていた。後から振り返って、彼は当時すべてを理解していたかどうか確かではないと認めた。今や確立された事実は、長い間議論されていた。学術誌が彼の論文を掲載したとき、彼はすでに何年もの実験を行っていた。古い理論のこの見直しは、忘れてはならない過去からの教えだと彼は説明した。",
    questions: [
      { questionFr: "De quoi le chercheur doutait-il au début ?", questionJa: "研究者が最初に疑っていたことは?", options: ["que ses résultats aient une réelle importance", "que le laboratoire existe", "qu'il fasse jour", "que la revue publie"], correctAnswer: "que ses résultats aient une réelle importance" },
      { questionFr: "Qu'avait-il déjà fait quand la revue publia son article ?", questionJa: "学術誌が論文を掲載したとき彼がすでにしていたことは?", options: ["des années d'expériences", "un long voyage", "un autre métier", "rien"], correctAnswer: "des années d'expériences" },
      { questionFr: "Comment décrit-il la remise en cause des anciennes théories ?", questionJa: "彼は古い理論の見直しをどう描写しているか?", options: ["un enseignement du passé", "une erreur", "une perte de temps", "une mode"], correctAnswer: "un enseignement du passé" }
    ]
  },
  w24r2: {
    titleFr: "Un cadre légal", titleJa: "法的枠組み",
    textFr: "Une juriste expliquait comment la loi encadre la recherche médicale. Ce cadre légal, disait-elle, ne permet certaines expériences qu'à condition qu'un comité les autorise. À moins qu'une garantie juridique ne protège les patients, aucun essai ne peut commencer. La loi prévoit une exception encadrée pour des cas très précis. Un choix irréversible exige toujours une réflexion approfondie. Ce jugement récent, ajoutait-elle, a créé un précédent notable qui inspirera d'autres décisions.",
    textJa: "ある法律家が、法律が医学研究をどう規制するかを説明していた。この法的枠組みは、委員会が許可するという条件でしか、ある種の実験を認めないと彼女は言った。法的な保障が患者を保護しない限り、いかなる試験も始められない。法律は、非常に特定の場合について規制された例外を規定している。取り消せない選択は、常に深い考察を要求する。この最近の判決は、他の決定に影響を与える注目すべき先例を作ったと彼女は付け加えた。",
    questions: [
      { questionFr: "À quelle condition certaines expériences sont-elles permises ?", questionJa: "ある種の実験が認められる条件は?", options: ["qu'un comité les autorise", "sans aucune règle", "jamais", "au hasard"], correctAnswer: "qu'un comité les autorise" },
      { questionFr: "Qu'exige un choix irréversible ?", questionJa: "取り消せない選択が要求するものは?", options: ["une réflexion approfondie", "de la rapidité", "de l'argent", "du silence"], correctAnswer: "une réflexion approfondie" },
      { questionFr: "Qu'a créé le jugement récent ?", questionJa: "最近の判決が作ったものは?", options: ["un précédent notable", "une loi ancienne", "une erreur", "rien"], correctAnswer: "un précédent notable" }
    ]
  },
  w24r3: {
    titleFr: "Envisager plusieurs scénarios", titleJa: "複数のシナリオを検討する",
    textFr: "Un comité scientifique dressait un bilan mitigé d'une expérience. Quand bien même les résultats seraient partiels, l'étude restait utile. Les experts envisageaient plusieurs scénarios pour la suite. Ils reconnaissaient qu'une nuance essentielle changeait l'interprétation des données. Sans cette précaution, la crise se serait aggravée. Le rapport final proposait une synthèse rigoureuse, tout en admettant que certaines questions restaient ouvertes. Ce bilan, quoique nuancé, permettait d'avancer avec prudence.",
    textJa: "ある科学委員会が、ある実験についてはっきりしない総括を示していた。たとえ結果が部分的であっても、その研究は有用であり続けた。専門家たちは今後のために複数のシナリオを検討していた。彼らは、重要なニュアンスがデータの解釈を変えると認めていた。この予防措置がなければ、危機は悪化していただろう。最終報告書は厳密な総括を提示し、同時にいくつかの問いが未解決のままであると認めていた。この総括は、ニュアンスがあるとはいえ、慎重に前進することを可能にした。",
    questions: [
      { questionFr: "L'étude restait utile même si les résultats étaient... ?", questionJa: "結果が…でも研究は有用だった?", options: ["partiels", "parfaits", "faux", "inexistants"], correctAnswer: "partiels" },
      { questionFr: "Que changeait une nuance essentielle ?", questionJa: "重要なニュアンスが変えたものは?", options: ["l'interprétation des données", "la météo", "le budget", "rien"], correctAnswer: "l'interprétation des données" },
      { questionFr: "Que proposait le rapport final ?", questionJa: "最終報告書が提示したものは?", options: ["une synthèse rigoureuse", "aucune conclusion", "une fiction", "une publicité"], correctAnswer: "une synthèse rigoureuse" }
    ]
  },
  w24rr: {
    titleFr: "Bilan du mois 6 : douter, comprendre, décider", titleJa: "6ヶ月目の総まとめ:疑い、理解し、決定する",
    textFr: "En fin de mois, un colloque réunissait philosophes, historiens et médecins autour d'une même question : comment décider en situation d'incertitude ? Une philosophe rappela qu'il n'était pas certain qu'une seule vérité existe, et qu'il fallait souvent douter avant d'agir. Un historien ajouta que, avec le recul, on comprenait mieux des décisions que l'on avait longtemps jugées incompréhensibles. Une médecin expliqua que, sauf urgence, chaque choix devait peser les risques et les bénéfices, à moins qu'une garantie éthique ne l'impose autrement. Quand bien même les avis divergeaient, tous s'accordaient sur un point : décider suppose à la fois du doute et du courage. Le modérateur conclut que ce colloque, quoique dense, avait montré qu'une réflexion nuancée valait mieux que des certitudes hâtives.",
    textJa: "月末に、あるシンポジウムが哲学者、歴史家、医師を同じ問いのもとに集めた:不確実な状況でどう決定するか?ある哲学者は、唯一の真実が存在するかどうかは確かではなく、しばしば行動する前に疑う必要があると改めて述べた。ある歴史家は、後から振り返ると、長い間理解できないと判断していた決定がよりよく理解できると付け加えた。ある医師は、緊急時を除いて、倫理的な保障が別の形を課さない限り、すべての選択はリスクと利益を比較検討しなければならないと説明した。たとえ意見が分かれても、全員が一点で一致した:決定は疑いと勇気の両方を前提とする。司会者は、このシンポジウムは濃密だとはいえ、ニュアンスのある考察が性急な確信よりも良いことを示したと結論づけた。",
    questions: [
      { questionFr: "Quelle était la question centrale du colloque ?", questionJa: "シンポジウムの中心的な問いは?", options: ["comment décider en situation d'incertitude", "quel temps fera-t-il", "quel est le prix", "où déjeuner"], correctAnswer: "comment décider en situation d'incertitude" },
      { questionFr: "Que comprenait mieux l'historien avec le recul ?", questionJa: "歴史家が後から振り返ってよりよく理解したことは?", options: ["des décisions jugées longtemps incompréhensibles", "la météo", "les prix", "rien"], correctAnswer: "des décisions jugées longtemps incompréhensibles" },
      { questionFr: "Sur quel point tous s'accordaient-ils ?", questionJa: "全員が一致した点は?", options: ["décider suppose du doute et du courage", "il ne faut jamais décider", "tout est certain", "rien n'a d'importance"], correctAnswer: "décider suppose du doute et du courage" },
      { questionFr: "Qu'a conclu le modérateur ?", questionJa: "司会者が結論づけたことは?", options: ["une réflexion nuancée vaut mieux que des certitudes hâtives", "les certitudes hâtives sont préférables", "le colloque était inutile", "personne n'avait raison"], correctAnswer: "une réflexion nuancée vaut mieux que des certitudes hâtives" }
    ]
  },

  // ---- Semaine 25 : Voyage et interculturalité ----
  w25r1: {
    titleFr: "Un dépaysement total", titleJa: "完全な異国情緒",
    textFr: "À travers ce voyage, Nadia a vécu un dépaysement total. Au sein d'une communauté qu'elle ne connaissait pas, elle a appris à observer avant de juger. En dépit des difficultés de langue, elle s'est vite adaptée à ce nouvel environnement. Elle raconte qu'un choc culturel, loin de la décourager, a élargi ses horizons. Son attitude à l'égard des habitants a changé au fil des semaines. Ce séjour prolongé lui a permis de comprendre une autre façon de vivre.",
    textJa: "この旅を通して、ナディアは完全な異国情緒を体験した。知らない共同体の中で、彼女は判断する前に観察することを学んだ。言葉の困難にもかかわらず、彼女はすぐにこの新しい環境に適応した。彼女は、文化的な衝撃が、彼女を落胆させるどころか、視野を広げたと語る。住民に対する彼女の態度は、数週間のうちに変わった。この長期滞在は、彼女に別の生き方を理解させてくれた。",
    questions: [
      { questionFr: "Qu'a appris Nadia au sein de la communauté ?", questionJa: "ナディアが共同体の中で学んだことは?", options: ["observer avant de juger", "juger vite", "ne parler à personne", "partir aussitôt"], correctAnswer: "observer avant de juger" },
      { questionFr: "Qu'a fait le choc culturel, loin de la décourager ?", questionJa: "文化的衝撃は、落胆させるどころか何をしたか?", options: ["élargir ses horizons", "la faire fuir", "la rendre triste", "rien"], correctAnswer: "élargir ses horizons" },
      { questionFr: "Que lui a permis ce séjour prolongé ?", questionJa: "この長期滞在が彼女に可能にしたことは?", options: ["comprendre une autre façon de vivre", "gagner de l'argent", "oublier sa langue", "rester seule"], correctAnswer: "comprendre une autre façon de vivre" }
    ]
  },
  w25r2: {
    titleFr: "Comprendre l'autre", titleJa: "他者を理解する",
    textFr: "Lors d'un échange interculturel, un étudiant a raconté un malentendu qu'il avait vécu. À l'égard des coutumes locales, il avait d'abord réagi avec surprise. En dépit de sa bonne volonté, il avait commis quelques maladresses. Au sein du groupe, on lui a expliqué avec patience le sens de certains gestes. À travers cette expérience, il a appris à faire preuve d'ouverture et à dépasser ses préjugés. Il a compris qu'un malentendu culturel se dissipe souvent dès qu'on prend le temps d'écouter.",
    textJa: "ある異文化交流の際、ある学生が自分が経験した誤解を語った。現地の習慣に対して、彼は最初驚きをもって反応した。善意にもかかわらず、彼はいくつかの不手際を犯した。グループの中で、人々は忍耐強くいくつかの仕草の意味を彼に説明した。この経験を通して、彼はオープンさを示し、自分の偏見を克服することを学んだ。彼は、文化的な誤解が、耳を傾ける時間を取ればしばしば解消されると理解した。",
    questions: [
      { questionFr: "Comment l'étudiant a-t-il d'abord réagi aux coutumes ?", questionJa: "学生は習慣に最初どう反応したか?", options: ["avec surprise", "avec indifférence", "avec colère", "en partant"], correctAnswer: "avec surprise" },
      { questionFr: "Qu'a-t-il appris à travers cette expérience ?", questionJa: "この経験を通して彼が学んだことは?", options: ["faire preuve d'ouverture", "juger plus vite", "éviter les gens", "se taire"], correctAnswer: "faire preuve d'ouverture" },
      { questionFr: "Quand un malentendu culturel se dissipe-t-il souvent ?", questionJa: "文化的な誤解がしばしば解消されるのはいつか?", options: ["quand on prend le temps d'écouter", "jamais", "en criant", "en partant"], correctAnswer: "quand on prend le temps d'écouter" }
    ]
  },
  w25r3: {
    titleFr: "Un souvenir marquant", titleJa: "印象的な思い出",
    textFr: "De retour chez elle, Amélie repensait à une rencontre inattendue. À travers une simple conversation avec une inconnue, elle avait pris du recul sur sa propre vie quotidienne. En dépit de la barrière de la langue, elles s'étaient comprises. Ce souvenir marquant, disait-elle, valait tous les monuments visités. Au sein de sa famille, elle raconte désormais ce voyage avec émotion. Elle garde un œil critique, mais reconnaît que l'expérience l'a profondément transformée.",
    textJa: "帰宅して、アメリはある予期せぬ出会いを思い返していた。見知らぬ人との単純な会話を通して、彼女は自分自身の日常生活について距離を置いて考えた。言葉の壁にもかかわらず、彼女たちは理解し合った。この印象的な思い出は、訪れたすべての建造物に値すると彼女は言った。今や家族の中で、彼女は感動をもってこの旅を語る。彼女は批判的な視点を保っているが、その経験が自分を深く変えたと認めている。",
    questions: [
      { questionFr: "Sur quoi Amélie a-t-elle pris du recul ?", questionJa: "アメリが距離を置いて考えたことは?", options: ["sa propre vie quotidienne", "son travail seulement", "la météo", "rien"], correctAnswer: "sa propre vie quotidienne" },
      { questionFr: "Malgré quoi les deux femmes se sont-elles comprises ?", questionJa: "何にもかかわらず2人は理解し合ったか?", options: ["la barrière de la langue", "leur âge", "la distance", "le bruit"], correctAnswer: "la barrière de la langue" },
      { questionFr: "Comment l'expérience l'a-t-elle transformée ?", questionJa: "その経験は彼女をどう変えたか?", options: ["profondément", "pas du tout", "négativement", "à peine"], correctAnswer: "profondément" }
    ]
  },
  w25rr: {
    titleFr: "Bilan de la semaine 25 : voyager et comprendre", titleJa: "第25週の総まとめ:旅し、理解する",
    textFr: "Pour clore le thème du voyage, un club a invité plusieurs personnes à partager leurs expériences interculturelles. À travers leurs récits, on comprenait que voyager ne se résume pas à visiter des lieux. Au sein de cultures très différentes, chacun avait dû, en dépit des malentendus, apprendre à écouter et à s'adapter. Une intervenante a raconté qu'à l'égard des étrangers, son regard avait complètement changé après un long séjour. Un autre a expliqué que, en dépit de la barrière de la langue, l'essentiel passait souvent par les gestes et le respect. Tous s'accordaient : garder un esprit ouvert, tout en gardant un œil critique, permet d'élargir vraiment ses horizons. Ce dont ils étaient le plus fiers, c'était d'avoir dépassé leurs préjugés grâce à ces rencontres.",
    textJa: "旅のテーマを締めくくるため、あるクラブが数人を招いて異文化での経験を分かち合ってもらった。彼らの語りを通して、旅は場所を訪れることに尽きるものではないと理解できた。非常に異なる文化の中で、それぞれが誤解にもかかわらず、耳を傾け、適応することを学ばなければならなかった。ある登壇者は、外国人に対する自分の見方が長期滞在の後に完全に変わったと語った。別の人は、言葉の壁にもかかわらず、本質はしばしば仕草と敬意を通じて伝わると説明した。全員が一致した:開かれた心を保ちながら、同時に批判的な視点を保つことが、本当に視野を広げることを可能にする。彼らが最も誇りに思っていたのは、これらの出会いのおかげで自分の偏見を克服したことだった。",
    questions: [
      { questionFr: "À quoi voyager ne se résume-t-il pas ?", questionJa: "旅は何に尽きないか?", options: ["visiter des lieux", "manger", "dormir", "acheter"], correctAnswer: "visiter des lieux" },
      { questionFr: "Qu'avait changé un long séjour pour une intervenante ?", questionJa: "長期滞在がある登壇者にとって変えたものは?", options: ["son regard à l'égard des étrangers", "sa langue maternelle", "son adresse", "son métier"], correctAnswer: "son regard à l'égard des étrangers" },
      { questionFr: "Par quoi passait souvent l'essentiel malgré la langue ?", questionJa: "言葉にもかかわらず本質はしばしば何を通じて伝わったか?", options: ["les gestes et le respect", "l'argent", "les cartes", "le silence total"], correctAnswer: "les gestes et le respect" },
      { questionFr: "De quoi étaient-ils le plus fiers ?", questionJa: "彼らが最も誇りに思っていたことは?", options: ["avoir dépassé leurs préjugés", "être rentrés vite", "avoir tout acheté", "n'avoir parlé à personne"], correctAnswer: "avoir dépassé leurs préjugés" }
    ]
  },

  // ---- Semaine 26 : Médias et désinformation ----
  w26r1: {
    titleFr: "Vérifier ses sources", titleJa: "情報源を確認する",
    textFr: "Un professeur d'éducation aux médias apprenait à ses élèves à vérifier une information. La publication d'une nouvelle, expliquait-il, ne garantit pas sa véracité. Avant tout partage, il faut identifier la source d'information et confronter plusieurs articles de presse. Une rédaction sérieuse ne diffuse un fait qu'après vérification. L'esprit critique, insistait le professeur, est la meilleure protection contre la désinformation. Il rappelait qu'une fausse nouvelle se répand souvent plus vite qu'un fait vérifié.",
    textJa: "あるメディア教育の教師が、生徒たちに情報を確認することを教えていた。ニュースの掲載は、その真実性を保証するものではないと彼は説明した。共有する前に、情報源を特定し、複数の報道記事を照らし合わせる必要がある。まじめな編集部は、確認の後にしか事実を流さない。批判的思考は、偽情報に対する最良の保護であると教師は強調した。彼は、偽ニュースがしばしば確認された事実より速く広まると改めて述べた。",
    questions: [
      { questionFr: "Que ne garantit pas la publication d'une nouvelle ?", questionJa: "ニュースの掲載が保証しないものは?", options: ["sa véracité", "sa longueur", "sa langue", "son titre"], correctAnswer: "sa véracité" },
      { questionFr: "Que faut-il faire avant tout partage ?", questionJa: "共有する前にすべきことは?", options: ["identifier la source et confronter plusieurs articles", "partager aussitôt", "ignorer la source", "supprimer l'article"], correctAnswer: "identifier la source et confronter plusieurs articles" },
      { questionFr: "Quelle est la meilleure protection contre la désinformation ?", questionJa: "偽情報に対する最良の保護は?", options: ["l'esprit critique", "la vitesse", "le silence", "la colère"], correctAnswer: "l'esprit critique" }
    ]
  },
  w26r2: {
    titleFr: "Le style des titres", titleJa: "見出しの文体",
    textFr: "La nominalisation est très fréquente dans les titres de presse. Au lieu d'écrire « Le gouvernement a annoncé une réforme », un journal titrera « Annonce d'une réforme par le gouvernement ». Ce procédé permet de condenser l'information en peu de mots. Cependant, un titre accrocheur ne reflète pas toujours fidèlement le contenu de l'article. Selon plusieurs sources, cette tendance s'accentue avec la rapidité de diffusion. Un lecteur attentif compare donc toujours le titre au corps du texte.",
    textJa: "名詞化は報道の見出しで非常に頻繁である。「政府が改革を発表した」と書く代わりに、新聞は「政府による改革の発表」と見出しをつけるだろう。この手法は情報を少ない言葉で簡潔にすることを可能にする。しかし、目を引く見出しは、必ずしも記事の内容を忠実に反映するとは限らない。複数の情報源によれば、この傾向は拡散の速さとともに強まっている。注意深い読者はそれゆえ、常に見出しを本文と比較する。",
    questions: [
      { questionFr: "Que permet la nominalisation dans un titre ?", questionJa: "見出しにおける名詞化が可能にすることは?", options: ["condenser l'information", "rallonger le texte", "cacher le sujet", "changer la langue"], correctAnswer: "condenser l'information" },
      { questionFr: "Que ne reflète pas toujours un titre accrocheur ?", questionJa: "目を引く見出しが必ずしも反映しないものは?", options: ["le contenu de l'article", "la date", "l'auteur", "le journal"], correctAnswer: "le contenu de l'article" },
      { questionFr: "Que fait un lecteur attentif ?", questionJa: "注意深い読者がすることは?", options: ["comparer le titre au corps du texte", "ne lire que le titre", "ignorer l'article", "partager sans lire"], correctAnswer: "comparer le titre au corps du texte" }
    ]
  },
  w26r3: {
    titleFr: "Face à une rumeur", titleJa: "噂に直面して",
    textFr: "Une rumeur infondée avait circulé sur les réseaux sociaux. Il semblerait qu'aucune source fiable ne l'ait jamais confirmée. Certains sites, sous prétexte d'informer, propageaient en réalité une théorie du complot. Les autorités ont fini par démentir cette information. Selon toute vraisemblance, la rumeur était née d'une simple confusion. Cet épisode a rappelé à chacun l'importance de vérifier une allégation avant de la relayer.",
    textJa: "根拠のない噂がソーシャルネットワーク上で広まっていた。信頼できる情報源がそれを確認したことは一度もないようだ。一部のサイトは、情報を伝えるという口実で、実際には陰謀論を広めていた。当局は最終的にこの情報を否定した。おそらく、その噂は単純な混同から生まれた。この出来事は、主張を広める前に確認することの重要性を各人に改めて思い起こさせた。",
    questions: [
      { questionFr: "Qu'est-ce qu'aucune source fiable n'avait fait ?", questionJa: "信頼できる情報源がしなかったことは?", options: ["confirmer la rumeur", "publier un livre", "voyager", "se taire"], correctAnswer: "confirmer la rumeur" },
      { questionFr: "Que propageaient certains sites sous prétexte d'informer ?", questionJa: "一部のサイトが情報を伝えるという口実で広めていたものは?", options: ["une théorie du complot", "des recettes", "des poèmes", "des cartes"], correctAnswer: "une théorie du complot" },
      { questionFr: "Qu'a rappelé cet épisode ?", questionJa: "この出来事が思い起こさせたことは?", options: ["vérifier une allégation avant de la relayer", "partager plus vite", "croire tout", "ignorer les faits"], correctAnswer: "vérifier une allégation avant de la relayer" }
    ]
  },
  w26rr: {
    titleFr: "Bilan de la semaine 26 : s'informer avec discernement", titleJa: "第26週の総まとめ:分別をもって情報を得る",
    textFr: "Une rédaction scolaire avait organisé un atelier sur la fiabilité de l'information. Les élèves devaient analyser plusieurs articles portant sur un même événement. Ils ont constaté que la publication rapide d'une nouvelle n'en garantissait pas l'exactitude. Selon plusieurs sources, un titre accrocheur, construit par nominalisation, simplifiait parfois trop le contenu. Il semblerait, notaient-ils, que certaines informations n'aient jamais été vérifiées avant leur diffusion. Un élève a proposé une méthode : identifier la source, confronter les versions, et distinguer un fait vérifié d'une simple rumeur. Le professeur a conclu que l'esprit critique, tout en restant ouvert, était la meilleure défense contre la désinformation, à condition de l'exercer avec rigueur et sans céder à la précipitation.",
    textJa: "ある学校の編集チームが、情報の信頼性についてのワークショップを開いた。生徒たちは同じ出来事についての複数の記事を分析しなければならなかった。彼らは、ニュースの迅速な掲載がその正確さを保証しないことを確認した。複数の情報源によれば、名詞化によって作られた目を引く見出しは、時に内容を単純化しすぎていた。彼らは、一部の情報が拡散の前に一度も確認されなかったようだと記した。ある生徒は方法を提案した:情報源を特定し、複数のバージョンを照らし合わせ、確認された事実を単なる噂と区別することである。教授は、批判的思考は、開かれたままでありながらも、偽情報に対する最良の防御であると結論づけた。ただし、それを厳密に、性急さに屈することなく行使するという条件で。",
    questions: [
      { questionFr: "Que ne garantit pas la publication rapide d'une nouvelle ?", questionJa: "ニュースの迅速な掲載が保証しないものは?", options: ["son exactitude", "sa longueur", "son titre", "sa langue"], correctAnswer: "son exactitude" },
      { questionFr: "Que simplifiait parfois trop un titre construit par nominalisation ?", questionJa: "名詞化で作られた見出しが時に単純化しすぎたものは?", options: ["le contenu", "la date", "le nom du journal", "la photo"], correctAnswer: "le contenu" },
      { questionFr: "Quelle méthode un élève a-t-il proposée ?", questionJa: "ある生徒が提案した方法は?", options: ["identifier la source et confronter les versions", "tout croire", "ne rien lire", "partager sans lire"], correctAnswer: "identifier la source et confronter les versions" },
      { questionFr: "À quelle condition l'esprit critique est-il la meilleure défense ?", questionJa: "批判的思考が最良の防御である条件は?", options: ["l'exercer avec rigueur sans précipitation", "l'oublier", "aller vite", "suivre la foule"], correctAnswer: "l'exercer avec rigueur sans précipitation" }
    ]
  },

  // ---- Semaine 27 : Littérature et style ----
  w27r1: {
    titleFr: "Les figures de style", titleJa: "文体技法",
    textFr: "En cours de littérature, les élèves analysaient un poème riche en figures de style. L'auteur y employait une métaphore audacieuse pour décrire la ville comme un océan de lumières. Une antithèse opposait l'agitation du jour au silence de la nuit. Le professeur a montré qu'une litote, en disant moins, suggérait souvent davantage. Il a expliqué que chaque procédé stylistique renforçait une émotion précise. Loin d'être de simples ornements, ces figures donnaient au texte toute sa profondeur.",
    textJa: "文学の授業で、生徒たちは文体技法に富んだ詩を分析していた。作者はそこで、都市を光の大海として描写するために大胆な隠喩を用いていた。ある対比法は、昼の喧騒と夜の静寂を対立させていた。教授は、緩叙法が、より少なく言うことで、しばしばより多くを示唆することを示した。彼は、それぞれの文体的手法が特定の感情を強めると説明した。単なる装飾どころか、これらの技法は文章にその深みのすべてを与えていた。",
    questions: [
      { questionFr: "Comment l'auteur décrivait-il la ville ?", questionJa: "作者は都市をどう描写していたか?", options: ["comme un océan de lumières", "comme un désert", "comme une usine", "comme une prison"], correctAnswer: "comme un océan de lumières" },
      { questionFr: "Que suggère souvent une litote en disant moins ?", questionJa: "緩叙法がより少なく言うことでしばしば示唆するものは?", options: ["davantage", "rien", "le contraire exact", "une erreur"], correctAnswer: "davantage" },
      { questionFr: "Que donnaient ces figures au texte ?", questionJa: "これらの技法が文章に与えていたものは?", options: ["toute sa profondeur", "de la confusion", "de la longueur", "rien"], correctAnswer: "toute sa profondeur" }
    ]
  },
  w27r2: {
    titleFr: "L'ironie en littérature", titleJa: "文学における皮肉",
    textFr: "Un roman satirique jouait constamment sur l'ironie. Le narrateur affirmait admirer un personnage ridicule, mais le lecteur comprenait le contraire. Cette remarque devait donc être lue au second degré. L'ironie reposait sur un décalage entre le sens des mots et le ton employé. Sous une apparence légère, le texte cachait une critique voilée de la société. Pour saisir cette ironie, il fallait prendre du recul par rapport au texte et rester attentif au contexte.",
    textJa: "ある風刺小説は絶えず皮肉に基づいていた。語り手はある滑稽な登場人物を称賛すると断言したが、読者は逆のことを理解した。それゆえこの発言は裏の意味で読まれるべきだった。皮肉は、言葉の意味と使われる口調とのずれに基づいていた。軽い外見の下に、この文章は社会の隠された批判を秘めていた。この皮肉を捉えるには、文章に対して距離を置き、文脈に注意を払い続ける必要があった。",
    questions: [
      { questionFr: "Comment devait être lue la remarque du narrateur ?", questionJa: "語り手の発言はどう読まれるべきだったか?", options: ["au second degré", "au premier degré seulement", "à voix haute", "en silence"], correctAnswer: "au second degré" },
      { questionFr: "Sur quoi reposait l'ironie ?", questionJa: "皮肉は何に基づいていたか?", options: ["un décalage entre le sens et le ton", "la longueur du texte", "le titre", "la couverture"], correctAnswer: "un décalage entre le sens et le ton" },
      { questionFr: "Que cachait le texte sous une apparence légère ?", questionJa: "軽い外見の下に文章が秘めていたものは?", options: ["une critique voilée de la société", "une recette", "une carte", "un poème d'amour"], correctAnswer: "une critique voilée de la société" }
    ]
  },
  w27r3: {
    titleFr: "Analyser un style", titleJa: "文体を分析する",
    textFr: "Deux romans, très différents, illustraient deux styles opposés. Le premier, d'une plume singulière, multipliait les métaphores et les phrases longues. Le second privilégiait un style dépouillé, presque sec. Ce choix stylistique délibéré, expliquait la critique, renforçait l'atmosphère de chaque récit. Un procédé stylistique n'a de valeur que par l'effet qu'il produit sur le lecteur. La portée symbolique d'un texte, ajoutait-elle, dépasse souvent son intrigue apparente. Rédiger un commentaire de texte consiste précisément à mettre au jour ces effets.",
    textJa: "非常に異なる2つの小説が、対照的な2つの文体を示していた。1つ目は、独特な筆致で、隠喩と長い文を多用していた。2つ目は、簡素な、ほとんど無味乾燥な文体を好んでいた。この意図的な文体上の選択は、それぞれの物語の雰囲気を強めていると批評家は説明した。文体的手法は、読者に生み出す効果によってしか価値を持たない。文章の象徴的な意義は、しばしばその表面的な筋を超えると彼女は付け加えた。文章解説を書くことは、まさにこれらの効果を明らかにすることにある。",
    questions: [
      { questionFr: "Comment était le style du premier roman ?", questionJa: "1つ目の小説の文体はどうだったか?", options: ["une plume singulière avec des métaphores", "un style dépouillé", "sans aucun mot", "identique au second"], correctAnswer: "une plume singulière avec des métaphores" },
      { questionFr: "Par quoi un procédé stylistique a-t-il de la valeur ?", questionJa: "文体的手法は何によって価値を持つか?", options: ["l'effet qu'il produit sur le lecteur", "sa longueur", "son prix", "sa rareté"], correctAnswer: "l'effet qu'il produit sur le lecteur" },
      { questionFr: "En quoi consiste un commentaire de texte ?", questionJa: "文章解説とは何をすることか?", options: ["mettre au jour ces effets", "résumer vite", "recopier le texte", "changer la fin"], correctAnswer: "mettre au jour ces effets" }
    ]
  },
  w27rr: {
    titleFr: "Bilan de la semaine 27 : lire entre les lignes", titleJa: "第27週の総まとめ:行間を読む",
    textFr: "Pour clore le thème de la littérature, un atelier d'écriture proposa d'analyser puis d'imiter un style. Les participants étudièrent d'abord un extrait riche en figures de style : métaphores, antithèses et une ironie mordante. Bien que l'auteur semble faire l'éloge de son personnage, ce dont il parlait en réalité, c'était de sa propre nostalgie. Une participante remarqua qu'il fallait lire ce passage au second degré pour en saisir la critique voilée. L'animateur expliqua que chaque procédé stylistique produisait un effet précis, et que la portée symbolique d'un texte dépassait souvent son sens littéral. Tout en reconnaissant la difficulté de l'exercice, chacun tenta d'écrire un court texte à double lecture. À la fin, ils comprirent qu'analyser un style, c'est aussi apprendre à lire entre les lignes.",
    textJa: "文学のテーマを締めくくるため、ある執筆ワークショップが、ある文体を分析してから模倣することを提案した。参加者たちはまず、文体技法に富んだ一節を研究した:隠喩、対比法、そして鋭い皮肉である。作者は自分の登場人物を称賛しているように見えるにもかかわらず、彼が実際に語っていたのは、自分自身の郷愁についてだった。ある参加者は、その隠された批判を捉えるには、この一節を裏の意味で読む必要があると指摘した。進行役は、それぞれの文体的手法が特定の効果を生み出し、文章の象徴的な意義はしばしばその文字通りの意味を超えると説明した。この練習の難しさを認めつつも、それぞれが二重の読み方ができる短い文章を書こうと試みた。最後に彼らは、文体を分析することは、行間を読むことを学ぶことでもあると理解した。",
    questions: [
      { questionFr: "De quoi l'auteur parlait-il en réalité ?", questionJa: "作者が実際に語っていたことは?", options: ["de sa propre nostalgie", "de cuisine", "de sport", "de politique locale"], correctAnswer: "de sa propre nostalgie" },
      { questionFr: "Comment fallait-il lire ce passage ?", questionJa: "この一節はどう読むべきだったか?", options: ["au second degré", "au premier degré", "à l'envers", "sans le lire"], correctAnswer: "au second degré" },
      { questionFr: "Que dépassait souvent la portée symbolique d'un texte ?", questionJa: "文章の象徴的な意義がしばしば超えたものは?", options: ["son sens littéral", "sa longueur", "son titre", "sa date"], correctAnswer: "son sens littéral" },
      { questionFr: "Qu'ont-ils compris à la fin de l'atelier ?", questionJa: "ワークショップの最後に彼らが理解したことは?", options: ["analyser un style, c'est lire entre les lignes", "la littérature est inutile", "il ne faut pas analyser", "les styles sont identiques"], correctAnswer: "analyser un style, c'est lire entre les lignes" }
    ]
  },

  // ---- Semaine 28 : Bilan final ----
  w28r1: {
    titleFr: "Un regard extérieur", titleJa: "外部からの視点",
    textFr: "De retour d'un long séjour à l'étranger, Yuki portait un regard extérieur sur sa propre culture. En dépit de son attachement à ses habitudes, elle remarquait désormais des détails qui lui échappaient avant. À travers ses voyages, elle avait appris à éviter tout jugement hâtif. Au sein de chaque pays visité, elle avait cherché à comprendre plutôt qu'à comparer. Elle expliquait qu'un esprit ouvert, tout en gardant un œil critique, change durablement notre perception du monde.",
    textJa: "長い海外滞在から戻って、ユキは自分自身の文化に対して外部からの視点を持っていた。自分の習慣への愛着にもかかわらず、彼女は今や以前は見逃していた細部に気づいていた。旅を通して、彼女はあらゆる早急な判断を避けることを学んでいた。訪れたそれぞれの国の中で、彼女は比較するよりも理解しようとしていた。彼女は、開かれた心が、批判的な視点を保ちながらも、世界の見方を持続的に変えると説明した。",
    questions: [
      { questionFr: "Que remarquait désormais Yuki sur sa culture ?", questionJa: "ユキが今や自分の文化について気づいていたことは?", options: ["des détails qui lui échappaient avant", "rien de nouveau", "seulement des défauts", "le prix des choses"], correctAnswer: "des détails qui lui échappaient avant" },
      { questionFr: "Qu'avait-elle appris à éviter à travers ses voyages ?", questionJa: "旅を通して彼女が避けることを学んだものは?", options: ["tout jugement hâtif", "toute rencontre", "toute lecture", "tout repas"], correctAnswer: "tout jugement hâtif" },
      { questionFr: "Que change un esprit ouvert selon elle ?", questionJa: "彼女によれば開かれた心が変えるものは?", options: ["notre perception du monde", "la météo", "les prix", "rien"], correctAnswer: "notre perception du monde" }
    ]
  },
  w28r2: {
    titleFr: "Information et littérature", titleJa: "情報と文学",
    textFr: "Un journaliste devenu romancier comparait ses deux métiers. Dans la presse, la nominalisation et la concision permettaient de transmettre vite une information vérifiée. En littérature, au contraire, il pouvait prendre le temps de suggérer, grâce aux figures de style. Selon lui, les deux exercices exigeaient de la rigueur, quoique de manière différente. La publication d'un article demandait des faits fiables ; celle d'un roman, une vérité plus intérieure. Tout en reconnaissant ces différences, il affirmait que, dans les deux cas, le respect du lecteur restait essentiel.",
    textJa: "小説家になった元記者が、自分の2つの職業を比較していた。報道では、名詞化と簡潔さが、確認された情報を素早く伝えることを可能にした。逆に文学では、彼は文体技法のおかげで、示唆するために時間をかけることができた。彼によれば、2つの営みは、異なるやり方ではあるが、厳密さを要求した。記事の掲載は信頼できる事実を必要とし、小説のそれはより内的な真実を必要とした。これらの違いを認めつつも、彼は、どちらの場合も読者への敬意が不可欠であり続けると断言した。",
    questions: [
      { questionFr: "Que permettaient la nominalisation et la concision dans la presse ?", questionJa: "報道で名詞化と簡潔さが可能にしたことは?", options: ["transmettre vite une information vérifiée", "allonger les textes", "cacher les faits", "changer de langue"], correctAnswer: "transmettre vite une information vérifiée" },
      { questionFr: "Que pouvait-il faire en littérature ?", questionJa: "文学で彼ができたことは?", options: ["prendre le temps de suggérer", "aller plus vite", "ignorer le style", "copier la presse"], correctAnswer: "prendre le temps de suggérer" },
      { questionFr: "Qu'est-ce qui reste essentiel dans les deux cas ?", questionJa: "どちらの場合も不可欠であり続けるものは?", options: ["le respect du lecteur", "la vitesse", "le nombre de mots", "la publicité"], correctAnswer: "le respect du lecteur" }
    ]
  },
  w28r3: {
    titleFr: "Un parcours accompli", titleJa: "成し遂げた道のり",
    textFr: "Au terme de plusieurs mois d'étude, Kenji mesurait le chemin parcouru. En dépit des moments de doute, il avait progressé de manière notable. Ce dont il était le plus fier, c'était d'avoir consolidé ses acquis semaine après semaine. À travers les lectures, les dictées et les débats, il avait atteint un niveau avancé. Tout en reconnaissant qu'il lui restait beaucoup à apprendre, il comptait poursuivre son apprentissage. Ce parcours, disait-il, lui avait donné le goût de comprendre le français dans toutes ses nuances.",
    textJa: "数ヶ月の学習の終わりに、ケンジは歩んできた道のりを振り返っていた。疑いの瞬間にもかかわらず、彼は著しく進歩していた。彼が最も誇りに思っていたのは、週を追うごとに習得したことを定着させたことだった。読解、ディクテ、議論を通して、彼は上級レベルに達していた。まだ学ぶべきことがたくさん残っていると認めつつも、彼は学習を続けるつもりだった。この道のりは、フランス語をそのすべてのニュアンスにおいて理解する楽しみを与えてくれたと彼は言った。",
    questions: [
      { questionFr: "De quoi Kenji était-il le plus fier ?", questionJa: "ケンジが最も誇りに思っていたことは?", options: ["avoir consolidé ses acquis semaine après semaine", "avoir tout oublié", "être allé vite", "n'avoir rien fait"], correctAnswer: "avoir consolidé ses acquis semaine après semaine" },
      { questionFr: "Quel niveau avait-il atteint ?", questionJa: "彼が達した水準は?", options: ["un niveau avancé", "un niveau débutant", "aucun niveau", "un niveau moyen"], correctAnswer: "un niveau avancé" },
      { questionFr: "Que comptait-il faire ?", questionJa: "彼がするつもりだったことは?", options: ["poursuivre son apprentissage", "tout arrêter", "recommencer à zéro", "changer de langue"], correctAnswer: "poursuivre son apprentissage" }
    ]
  },
  w28rr: {
    titleFr: "Bilan final : le chemin parcouru", titleJa: "最終総まとめ:歩んできた道のり",
    textFr: "Au terme du programme, un petit groupe d'apprenants se réunit pour partager son expérience. Chacun mesurait, avec le recul, le chemin accompli depuis les premières semaines. Une participante rappela que, tout en gardant un esprit critique, elle avait appris à s'exprimer avec nuance sur des sujets variés : environnement, politique, arts, sciences ou philosophie. Un autre expliqua qu'il n'était plus certain d'avoir eu raison de douter de lui au début, tant ses progrès étaient notables. En dépit des difficultés, tous avaient consolidé leurs acquis grâce à un travail régulier. À travers les lectures, les dictées, les débats et les bilans mensuels, ils avaient atteint un niveau avancé. Bien que le programme s'achève, chacun comptait poursuivre son apprentissage, convaincu qu'apprendre une langue, c'est aussi apprendre à voir le monde autrement.",
    textJa: "プログラムの終わりに、学習者の小さなグループが集まって経験を分かち合った。それぞれが、後から振り返って、最初の数週間から成し遂げた道のりを振り返った。ある参加者は、批判的な精神を保ちながらも、環境、政治、芸術、科学、哲学といった様々なテーマについてニュアンスをもって表現することを学んだと改めて述べた。別の人は、進歩が著しかったので、最初に自分を疑ったことが正しかったかどうかもはや確かではないと説明した。困難にもかかわらず、全員が地道な取り組みのおかげで習得したことを定着させていた。読解、ディクテ、議論、そして月間総まとめを通して、彼らは上級レベルに達していた。プログラムは終わるにもかかわらず、それぞれが学習を続けるつもりだった。言語を学ぶことは、世界を別の形で見ることを学ぶことでもあると確信して。",
    questions: [
      { questionFr: "Qu'avait appris une participante tout en gardant un esprit critique ?", questionJa: "ある参加者が批判的精神を保ちながら学んだことは?", options: ["s'exprimer avec nuance sur des sujets variés", "parler très vite", "éviter tout sujet", "se taire"], correctAnswer: "s'exprimer avec nuance sur des sujets variés" },
      { questionFr: "Grâce à quoi tous avaient-ils consolidé leurs acquis ?", questionJa: "全員が習得を定着させたのは何のおかげか?", options: ["un travail régulier", "la chance", "un seul jour d'étude", "l'absence d'efforts"], correctAnswer: "un travail régulier" },
      { questionFr: "Quel niveau avaient-ils atteint à la fin ?", questionJa: "最後に彼らが達した水準は?", options: ["un niveau avancé", "un niveau débutant", "aucun", "un niveau moyen"], correctAnswer: "un niveau avancé" },
      { questionFr: "De quoi chacun était-il convaincu ?", questionJa: "それぞれが確信していたことは?", options: ["apprendre une langue, c'est voir le monde autrement", "il faut tout arrêter", "les langues sont inutiles", "rien n'a changé"], correctAnswer: "apprendre une langue, c'est voir le monde autrement" }
    ]
  }
};

// --------------------------------------------------------
// Dictée — 3 phrases par semaine + 4 phrases bonus
// --------------------------------------------------------
const DICTATION_ITEMS = {
  // Semaine 1 — conditionnel
  w1d1: { textFr: "Je voudrais vous poser une question, si vous avez un instant.", hintFr: "Une demande polie au conditionnel.", hintJa: "条件法を使った丁寧な依頼です。" },
  w1d2: { textFr: "Si j'avais plus de temps, je voyagerais davantage.", hintFr: "Une hypothèse avec si + imparfait, conditionnel.", hintJa: "si + 半過去、条件法を使った仮定文です。" },
  w1d3: { textFr: "Il faudrait revoir ce point avant la réunion de demain.", hintFr: "Le verbe falloir au conditionnel.", hintJa: "動詞 falloir の条件法です。" },

  // Semaine 2 — subjonctif
  w2d1: { textFr: "Il faut que nous soyons tous d'accord avant de commencer.", hintFr: "Le verbe être au subjonctif présent.", hintJa: "être の接続法現在です。" },
  w2d2: { textFr: "Je doute qu'il vienne à la réunion cet après-midi.", hintFr: "Le verbe venir au subjonctif après « je doute que ».", hintJa: "« je doute que » の後の venir の接続法です。" },
  w2d3: { textFr: "Elle est déçue que le projet ait été annulé.", hintFr: "Subjonctif passé après une expression d'émotion.", hintJa: "感情表現の後の接続法過去です。" },

  // Semaine 3 — plus-que-parfait / passé simple
  w3d1: { textFr: "Quand je suis arrivé à la gare, le train était déjà parti.", hintFr: "Plus-que-parfait pour une action antérieure.", hintJa: "過去の中でさらに前の出来事を表す大過去です。" },
  w3d2: { textFr: "Il naquit à Paris et grandit dans une famille modeste.", hintFr: "Deux verbes au passé simple (naître, grandir).", hintJa: "naître と grandir の単純過去です。" },
  w3d3: { textFr: "Nous avions fini de dîner quand il a téléphoné.", hintFr: "Plus-que-parfait suivi d'un passé composé.", hintJa: "大過去の後に複合過去が続きます。" },

  // Semaine 4 — voix passive
  w4d1: { textFr: "Le rapport a été rédigé par toute l'équipe marketing.", hintFr: "Voix passive avec agent introduit par « par ».", hintJa: "« par »で動作主を示す受動態です。" },
  w4d2: { textFr: "Cette loi sera votée le mois prochain par le parlement.", hintFr: "Voix passive au futur simple.", hintJa: "単純未来の受動態です。" },
  w4d3: { textFr: "Le pont a été fermé hier soir à cause des travaux.", hintFr: "Voix passive sans agent exprimé.", hintJa: "動作主が明示されない受動態です。" },

  // Semaine 5 — pronoms relatifs composés
  w5d1: { textFr: "Ce qui m'intéresse le plus, c'est l'intelligence artificielle.", hintFr: "Le pronom « ce qui » comme sujet.", hintJa: "主語として使われる « ce qui » です。" },
  w5d2: { textFr: "C'est exactement ce dont j'avais besoin pour ce projet.", hintFr: "Le pronom « ce dont » (avoir besoin de).", hintJa: "« avoir besoin de » を受ける « ce dont » です。" },
  w5d3: { textFr: "Le sujet auquel je pense demande beaucoup de réflexion.", hintFr: "Le pronom « auquel » après « penser à ».", hintJa: "« penser à » の後の « auquel » です。" },

  // Semaine 6 — discours indirect
  w6d1: { textFr: "Il a dit qu'il était fatigué et qu'il rentrerait tôt.", hintFr: "Discours indirect avec concordance des temps.", hintJa: "時制の一致を伴う間接話法です。" },
  w6d2: { textFr: "Elle m'a demandé si je viendrais à la réunion.", hintFr: "Discours indirect interrogatif avec « si ».", hintJa: "« si »を使った間接疑問文です。" },
  w6d3: { textFr: "Il a expliqué qu'il avait déjà terminé son travail.", hintFr: "Discours indirect avec plus-que-parfait.", hintJa: "大過去を用いた間接話法です。" },

  // Semaine 7 — gérondif
  w7d1: { textFr: "Elle écoute de la musique en travaillant chaque matin.", hintFr: "Gérondif exprimant la simultanéité.", hintJa: "同時性を表すジェロンディフです。" },
  w7d2: { textFr: "C'est en pratiquant régulièrement qu'on progresse vraiment.", hintFr: "Gérondif exprimant la manière.", hintJa: "方法を表すジェロンディフです。" },
  w7d3: { textFr: "Il a appris le français en regardant des films sous-titrés.", hintFr: "Gérondif après un verbe d'apprentissage.", hintJa: "学習を表す動詞の後のジェロンディフです。" },

  // Semaine 8 — futur antérieur / subjonctif passé
  w8d1: { textFr: "Dès qu'elle sera arrivée, nous commencerons la réunion.", hintFr: "Futur antérieur après « dès que ».", hintJa: "« dès que »の後の前未来です。" },
  w8d2: { textFr: "Je suis content que tu aies réussi ton examen difficile.", hintFr: "Subjonctif passé après une expression de sentiment.", hintJa: "感情表現の後の接続法過去です。" },
  w8d3: { textFr: "Il aura terminé le projet avant la fin du mois prochain.", hintFr: "Futur antérieur exprimant l'antériorité dans le futur.", hintJa: "未来における先行を表す前未来です。" },

  // Bonus — exploration libre
  bd1: { textFr: "Il a fini par jeter l'éponge après plusieurs échecs.", hintFr: "Expression idiomatique : abandonner.", hintJa: "「諦める」を意味する慣用表現です。" },
  bd2: { textFr: "Ces informations doivent absolument être recoupées avant publication.", hintFr: "Voix passive avec un verbe de vérification.", hintJa: "確認を表す動詞の受動態です。" },
  bd3: { textFr: "Nonobstant les difficultés, le projet a été mené à terme.", hintFr: "Registre très soutenu (nonobstant = malgré).", hintJa: "非常に格式のある表現(nonobstant = malgré)です。" },
  bd4: { textFr: "C'est ce dont on parle beaucoup en ce moment dans la presse.", hintFr: "Le pronom « ce dont » (parler de).", hintJa: "« parler de »を受ける « ce dont » です。" },

  // Semaine 9 — nominalisation
  w9d1: { textFr: "Annonce d'une réforme importante par le gouvernement.", hintFr: "Un titre nominalisé.", hintJa: "名詞化された見出しです。" },
  w9d2: { textFr: "La fermeture de l'usine a surpris tous les employés.", hintFr: "Nominalisation du verbe fermer.", hintJa: "fermer の名詞化です。" },
  w9d3: { textFr: "Le journaliste a dû condenser son article en trois lignes.", hintFr: "Verbe condenser au passé composé.", hintJa: "condenser の複合過去です。" },

  // Semaine 10 — concession et restriction
  w10d1: { textFr: "Bien que le projet soit ambitieux, il reste réalisable.", hintFr: "Bien que + subjonctif.", hintJa: "bien que + 接続法です。" },
  w10d2: { textFr: "Le plan est parfait, sauf qu'il coûte très cher.", hintFr: "Sauf que + indicatif.", hintJa: "sauf que + 直説法です。" },
  w10d3: { textFr: "Nous partirons demain, à moins qu'il ne pleuve.", hintFr: "À moins que + subjonctif.", hintJa: "à moins que + 接続法です。" },

  // Semaine 11 — mise en relief et inversion
  w11d1: { textFr: "Ce qui compte vraiment, c'est la volonté d'agir.", hintFr: "Tournure emphatique.", hintJa: "強調構文です。" },
  w11d2: { textFr: "Peut-être trouvera-t-il une solution à temps.", hintFr: "Inversion après peut-être.", hintJa: "peut-être の後の倒置です。" },
  w11d3: { textFr: "Ainsi s'achève ce chapitre de l'histoire.", hintFr: "Inversion après ainsi.", hintJa: "ainsi の後の倒置です。" },

  // Semaine 12 — bilan du mois 3
  w12d1: { textFr: "Ce qui importe avant tout, c'est la confiance entre les partenaires.", hintFr: "Tournure emphatique de bilan.", hintJa: "総まとめの強調構文です。" },
  w12d2: { textFr: "Bien que coûteuse, cette solution reste la meilleure.", hintFr: "Concession de bilan.", hintJa: "総まとめの譲歩表現です。" },
  w12d3: { textFr: "La reprise des négociations a surpris tout le monde.", hintFr: "Nominalisation de bilan.", hintJa: "総まとめの名詞化です。" },

  // Semaine 13 — registres de langue
  w13d1: { textFr: "Auriez-vous quelque chose à me confier ?", hintFr: "Registre soutenu, conditionnel de politesse.", hintJa: "格式のある条件法の丁寧表現です。" },
  w13d2: { textFr: "J'ai un truc important à te dire.", hintFr: "Registre familier.", hintJa: "くだけたレジスターです。" },
  w13d3: { textFr: "Nous vous prions de bien vouloir excuser ce contretemps.", hintFr: "Formule très soutenue.", hintJa: "非常に格式のある表現です。" },

  // Semaine 14 — cause et conséquence avancées
  w14d1: { textFr: "Il a beaucoup travaillé, si bien qu'il a obtenu une promotion.", hintFr: "Si bien que + indicatif.", hintJa: "si bien que + 直説法です。" },
  w14d2: { textFr: "Étant donné que les résultats sont concluants, le projet continuera.", hintFr: "Étant donné que + indicatif.", hintJa: "étant donné que + 直説法です。" },
  w14d3: { textFr: "Il est parti tôt, sous prétexte qu'il avait un rendez-vous.", hintFr: "Sous prétexte que + indicatif.", hintJa: "sous prétexte que + 直説法です。" },

  // Semaine 15 — conditionnel passé
  w15d1: { textFr: "Si nous avions investi plus tôt, nous aurions évité cette perte.", hintFr: "Si + plus-que-parfait, conditionnel passé.", hintJa: "si + 大過去、条件法過去です。" },
  w15d2: { textFr: "J'aurais aimé investir plus tôt dans cette entreprise.", hintFr: "Conditionnel passé, regret.", hintJa: "後悔を表す条件法過去です。" },
  w15d3: { textFr: "Avec le recul, une autre politique aurait mieux fonctionné.", hintFr: "Conditionnel passé après avec le recul.", hintJa: "avec le recul の後の条件法過去です。" },

  // Semaine 16 — bilan du mois 4
  w16d1: { textFr: "Si nous avions su, nous aurions agi différemment.", hintFr: "Hypothèse de bilan au conditionnel passé.", hintJa: "総まとめの条件法過去の仮定です。" },
  w16d2: { textFr: "Étant donné que la demande augmente, une régulation s'impose.", hintFr: "Cause de bilan.", hintJa: "総まとめの原因表現です。" },
  w16d3: { textFr: "Nous vous serions reconnaissants de confirmer votre présence.", hintFr: "Registre soutenu de bilan.", hintJa: "総まとめの格式ある表現です。" },

  // Semaine 17 — concession et opposition
  w17d1: { textFr: "Bien que la situation soit difficile, elle reste optimiste.", hintFr: "Concession avec bien que + subjonctif.", hintJa: "bien que + 接続法を使った譲歩です。" },
  w17d2: { textFr: "Tout en comprenant ses raisons, je ne partage pas son choix.", hintFr: "Gérondif de concession.", hintJa: "譲歩の現在分詞です。" },
  w17d3: { textFr: "Malgré tout, des progrès réels ont été réalisés.", hintFr: "Connecteur de contraste.", hintJa: "対比の接続語です。" },

  // Semaine 18 — discours rapporté
  w18d1: { textFr: "Il a déclaré que la réforme serait maintenue.", hintFr: "Discours indirect au passé, futur devient conditionnel présent.", hintJa: "過去の間接話法、未来は条件法現在になります。" },
  w18d2: { textFr: "Elle a expliqué qu'elle avait fini son rapport la veille.", hintFr: "Concordance des temps, plus-que-parfait.", hintJa: "時制の一致、大過去です。" },
  w18d3: { textFr: "Il incombe au Parlement de voter le budget chaque année.", hintFr: "Structure impersonnelle institutionnelle.", hintJa: "制度的な非人称構文です。" },

  // Semaine 19 — pronoms relatifs composés
  w19d1: { textFr: "Ce à quoi je pense, c'est à la place de l'art dans notre société.", hintFr: "Pronom relatif composé ce à quoi.", hintJa: "複合関係代名詞 ce à quoi です。" },
  w19d2: { textFr: "L'exposition pour laquelle il a tant travaillé ouvrira samedi.", hintFr: "Lequel après une préposition.", hintJa: "前置詞の後の lequel です。" },
  w19d3: { textFr: "Ce dont il est question ici, c'est la place de l'art dans la société.", hintFr: "Pronom relatif composé ce dont.", hintJa: "複合関係代名詞 ce dont です。" },

  // Semaine 20 — bilan mensuel (mois 5)
  w20d1: { textFr: "Bien que le sujet soit complexe, l'article reste clair.", hintFr: "Concession de bilan.", hintJa: "総まとめの譲歩表現です。" },
  w20d2: { textFr: "Il a précisé qu'ils voteraient le lendemain.", hintFr: "Discours rapporté de bilan.", hintJa: "総まとめの間接話法です。" },
  w20d3: { textFr: "Ce dont on se souvient, ce sont les débats auxquels l'artiste a participé.", hintFr: "Relatif composé de bilan.", hintJa: "総まとめの複合関係代名詞です。" },

  // Semaine 21 — subjonctif passé et doute
  w21d1: { textFr: "Je doute qu'il ait terminé sa thèse avant l'été.", hintFr: "Subjonctif passé après le doute.", hintJa: "疑いの後の接続法過去です。" },
  w21d2: { textFr: "Il n'est pas certain que cette théorie soit universellement acceptée.", hintFr: "Nuance de doute au subjonctif présent.", hintJa: "接続法現在を使った疑いのニュアンスです。" },
  w21d3: { textFr: "Il est certain que la liberté a des limites.", hintFr: "Certitude à l'indicatif.", hintJa: "直説法を使った確信表現です。" },

  // Semaine 22 — récit historique
  w22d1: { textFr: "Il naquit en 1802 et mourut en 1885.", hintFr: "Passé simple, formes à reconnaître.", hintJa: "識別すべき単純過去の形です。" },
  w22d2: { textFr: "Quand la guerre éclata, le pays avait déjà connu plusieurs crises.", hintFr: "Plus-que-parfait d'antériorité dans un récit.", hintJa: "物語における先行性の大過去です。" },
  w22d3: { textFr: "Ce traité fut signé en secret ; il continue aujourd'hui de diviser les historiens.", hintFr: "Passé simple suivi d'un présent de vérité générale.", hintJa: "単純過去の後に一般的真実の現在が続きます。" },

  // Semaine 23 — restriction et exception
  w23d1: { textFr: "Ce traitement ne fonctionne que sur certains patients.", hintFr: "Restriction avec ne...que.", hintJa: "ne...que を使った制限表現です。" },
  w23d2: { textFr: "L'opération aura lieu demain, à moins qu'un imprévu ne survienne.", hintFr: "Exception avec à moins que + subjonctif.", hintJa: "à moins que + 接続法を使った例外表現です。" },
  w23d3: { textFr: "Le protocole est efficace, sauf qu'il reste très coûteux.", hintFr: "Réserve avec sauf que.", hintJa: "sauf que を使った留保表現です。" },

  // Semaine 24 — bilan mensuel (mois 6)
  w24d1: { textFr: "Je doute qu'un consensus ait vraiment été trouvé sur cette question.", hintFr: "Subjonctif passé de bilan.", hintJa: "総まとめの接続法過去です。" },
  w24d2: { textFr: "Le traité fut ratifié après que les négociations avaient duré plusieurs mois.", hintFr: "Récit historique de bilan.", hintJa: "総まとめの歴史的な語りです。" },
  w24d3: { textFr: "Ce traitement n'est autorisé que sous conditions strictes.", hintFr: "Restriction de bilan.", hintJa: "総まとめの制限表現です。" },

  // Semaine 25 — locutions prépositives avancées
  w25d1: { textFr: "Elle a beaucoup appris au sein de cette communauté accueillante.", hintFr: "Locution au sein de.", hintJa: "前置詞的表現 au sein de です。" },
  w25d2: { textFr: "En dépit des difficultés, le séjour a été extrêmement enrichissant.", hintFr: "Locution en dépit de.", hintJa: "前置詞的表現 en dépit de です。" },
  w25d3: { textFr: "À travers ce voyage, elle a découvert une autre façon de vivre.", hintFr: "Locution à travers.", hintJa: "前置詞的表現 à travers です。" },

  // Semaine 26 — nominalisation et style journalistique
  w26d1: { textFr: "L'annonce d'une réforme par le gouvernement a surpris les observateurs.", hintFr: "Nominalisation d'un verbe.", hintJa: "動詞の名詞化です。" },
  w26d2: { textFr: "L'adoption du texte, selon plusieurs sources, ne fait plus aucun doute.", hintFr: "Style journalistique avec incise de source.", hintJa: "出典の挿入句を使った報道の文体です。" },
  w26d3: { textFr: "Il semblerait que cette information n'ait jamais été vérifiée.", hintFr: "Prudence journalistique au subjonctif.", hintJa: "接続法を使った報道の慎重さです。" },

  // Semaine 27 — figures de style et ironie
  w27d1: { textFr: "Va, je ne te hais point.", hintFr: "Litote célèbre.", hintJa: "有名な緩叙法です。" },
  w27d2: { textFr: "Quelle belle journée, dit-il en sortant sous une pluie battante.", hintFr: "Ironie par décalage contextuel.", hintJa: "文脈のずれによる皮肉です。" },
  w27d3: { textFr: "Cette antithèse souligne le contraste entre l'espoir et la réalité.", hintFr: "Analyse d'une figure de style.", hintJa: "文体技法の分析です。" },

  // Semaine 28 — bilan final du programme
  w28d1: { textFr: "En dépit de son attitude réservée, il s'est vite intégré au sein du groupe.", hintFr: "Locutions prépositives de bilan final.", hintJa: "最終総まとめの前置詞的表現です。" },
  w28d2: { textFr: "La publication de ces résultats confirme les hypothèses initiales.", hintFr: "Nominalisation de bilan final.", hintJa: "最終総まとめの名詞化です。" },
  w28d3: { textFr: "Ce dont il parle en réalité, c'est de sa propre nostalgie.", hintFr: "Relatif composé de bilan final.", hintJa: "最終総まとめの複合関係代名詞です。" }
};

// --------------------------------------------------------
// Discrimination auditive — paires et homophones piégeurs pour
// des apprenants de niveau intermédiaire/avancé (contexte requis
// pour distinguer, pas seulement le son).
// --------------------------------------------------------
const MINIMAL_PAIRS = [
  {
    id: 'mp01',
    wordA: { fr: "ces", ja: "これらの(指示形容詞、複数)" },
    wordB: { fr: "ses", ja: "彼の/彼女の(所有形容詞、複数)" },
    contrastFr: "Homophones : ces (démonstratif) vs ses (possessif) — identiques à l'oreille, il faut le contexte.",
    contrastJa: "同音異義語:ces(指示)と ses(所有)—発音は同じなので文脈で判断します。"
  },
  {
    id: 'mp02',
    wordA: { fr: "c'est", ja: "それは〜である" },
    wordB: { fr: "sais / sait", ja: "知っている(savoirの活用)" },
    contrastFr: "Homophones : c'est vs sais/sait — même prononciation, sens très différents.",
    contrastJa: "同音異義語:c'est と sais/sait—発音は同じですが意味が大きく異なります。"
  },
  {
    id: 'mp03',
    wordA: { fr: "quand", ja: "〜するとき(接続詞・疑問詞)" },
    wordB: { fr: "qu'en / quant", ja: "〜については(quant à)/ que + en" },
    contrastFr: "Homophones fréquemment confondus à l'écrit : quand / qu'en / quant.",
    contrastJa: "書き言葉でよく混同される同音異義語:quand / qu'en / quant。"
  },
  {
    id: 'mp04',
    wordA: { fr: "leur", ja: "彼らの(所有形容詞、単数)/ 彼らに(代名詞)" },
    wordB: { fr: "leurs", ja: "彼らの(所有形容詞、複数)" },
    contrastFr: "Homophones : leur (singulier) vs leurs (pluriel) — la distinction est purement grammaticale.",
    contrastJa: "同音異義語:leur(単数)と leurs(複数)—区別は文法的なものです。"
  },
  {
    id: 'mp05',
    wordA: { fr: "vert", ja: "緑色(形容詞)" },
    wordB: { fr: "verre / vers", ja: "グラス、ガラス / 〜の方へ、詩" },
    contrastFr: "Homophones à trois branches : vert / verre / vers — se distinguent uniquement par le contexte.",
    contrastJa: "3つの意味を持つ同音異義語:vert / verre / vers—文脈のみで区別します。"
  },
  {
    id: 'mp06',
    wordA: { fr: "sang", ja: "血" },
    wordB: { fr: "cent / sans / sent", ja: "100 / 〜なしに / 感じる・匂う" },
    contrastFr: "Groupe d'homophones très courant : sang / cent / sans / sent.",
    contrastJa: "非常に頻出する同音異義語グループ:sang / cent / sans / sent。"
  },
  {
    id: 'mp07',
    wordA: { fr: "il a fait", ja: "彼はした(複合過去)" },
    wordB: { fr: "il fait", ja: "彼はする(現在)" },
    contrastFr: "Distinction subtile passé composé vs présent, surtout à l'oral rapide.",
    contrastJa: "特に速い口語では区別が難しい複合過去と現在の違いです。"
  },
  {
    id: 'mp08',
    wordA: { fr: "ils sont", ja: "彼らは〜である" },
    wordB: { fr: "ils ont", ja: "彼らは持っている" },
    contrastFr: "Confusion fréquente à l'oral : être vs avoir à la 3e personne du pluriel.",
    contrastJa: "口語でよく混同される:3人称複数の être と avoir の違いです。"
  },
  {
    id: 'mp09',
    wordA: { fr: "où", ja: "どこ(疑問詞・関係代名詞)" },
    wordB: { fr: "ou", ja: "または(接続詞)" },
    contrastFr: "Homophones : où (avec accent, lieu) vs ou (sans accent, choix).",
    contrastJa: "同音異義語:où(アクセント付き、場所)と ou(アクセントなし、選択)。"
  },
  {
    id: 'mp10',
    wordA: { fr: "je voudrais", ja: "〜したいのですが(条件法)" },
    wordB: { fr: "je voulais", ja: "〜したかった(半過去)" },
    contrastFr: "Distinction conditionnel vs imparfait, cruciale pour le registre de politesse.",
    contrastJa: "条件法と半過去の区別で、丁寧さのレベルに重要な違いです。"
  }
];

// ============================================================
// Ressources complémentaires — ajoutées pour enrichir le programme :
// conjugueur, écoute, production écrite, épreuves DELF/DALF, liens
// externes, et test de niveau. Toujours disponibles en exploration
// libre ; certaines sont aussi proposées au moment opportun dans le
// programme guidé (voir weekly-plan.js / app.js).
// ============================================================

// --------------------------------------------------------
// Conjugueur — tenses simples mémorisés ; les temps composés
// (passé composé, plus-que-parfait, futur antérieur, subjonctif
// passé) sont calculés à partir de l'auxiliaire + participe passé,
// ce qui illustre directement le mécanisme de formation.
// --------------------------------------------------------
const PRONOUNS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];

const VERB_CONJUGATIONS = {
  etre: {
    infinitive: "être", infinitiveJa: "〜である", auxiliary: 'avoir', participlePast: "été",
    present: ["suis", "es", "est", "sommes", "êtes", "sont"],
    imparfait: ["étais", "étais", "était", "étions", "étiez", "étaient"],
    futur: ["serai", "seras", "sera", "serons", "serez", "seront"],
    conditionnelPresent: ["serais", "serais", "serait", "serions", "seriez", "seraient"],
    subjonctifPresent: ["sois", "sois", "soit", "soyons", "soyez", "soient"]
  },
  avoir: {
    infinitive: "avoir", infinitiveJa: "持つ", auxiliary: 'avoir', participlePast: "eu",
    present: ["ai", "as", "a", "avons", "avez", "ont"],
    imparfait: ["avais", "avais", "avait", "avions", "aviez", "avaient"],
    futur: ["aurai", "auras", "aura", "aurons", "aurez", "auront"],
    conditionnelPresent: ["aurais", "aurais", "aurait", "aurions", "auriez", "auraient"],
    subjonctifPresent: ["aie", "aies", "ait", "ayons", "ayez", "aient"]
  },
  aller: {
    infinitive: "aller", infinitiveJa: "行く", auxiliary: 'etre', participlePast: "allé(e)",
    present: ["vais", "vas", "va", "allons", "allez", "vont"],
    imparfait: ["allais", "allais", "allait", "allions", "alliez", "allaient"],
    futur: ["irai", "iras", "ira", "irons", "irez", "iront"],
    conditionnelPresent: ["irais", "irais", "irait", "irions", "iriez", "iraient"],
    subjonctifPresent: ["aille", "ailles", "aille", "allions", "alliez", "aillent"]
  },
  faire: {
    infinitive: "faire", infinitiveJa: "する、作る", auxiliary: 'avoir', participlePast: "fait",
    present: ["fais", "fais", "fait", "faisons", "faites", "font"],
    imparfait: ["faisais", "faisais", "faisait", "faisions", "faisiez", "faisaient"],
    futur: ["ferai", "feras", "fera", "ferons", "ferez", "feront"],
    conditionnelPresent: ["ferais", "ferais", "ferait", "ferions", "feriez", "feraient"],
    subjonctifPresent: ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"]
  },
  pouvoir: {
    infinitive: "pouvoir", infinitiveJa: "〜できる", auxiliary: 'avoir', participlePast: "pu",
    present: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
    imparfait: ["pouvais", "pouvais", "pouvait", "pouvions", "pouviez", "pouvaient"],
    futur: ["pourrai", "pourras", "pourra", "pourrons", "pourrez", "pourront"],
    conditionnelPresent: ["pourrais", "pourrais", "pourrait", "pourrions", "pourriez", "pourraient"],
    subjonctifPresent: ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"]
  },
  vouloir: {
    infinitive: "vouloir", infinitiveJa: "〜したい", auxiliary: 'avoir', participlePast: "voulu",
    present: ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
    imparfait: ["voulais", "voulais", "voulait", "voulions", "vouliez", "voulaient"],
    futur: ["voudrai", "voudras", "voudra", "voudrons", "voudrez", "voudront"],
    conditionnelPresent: ["voudrais", "voudrais", "voudrait", "voudrions", "voudriez", "voudraient"],
    subjonctifPresent: ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"]
  },
  devoir: {
    infinitive: "devoir", infinitiveJa: "〜しなければならない", auxiliary: 'avoir', participlePast: "dû",
    present: ["dois", "dois", "doit", "devons", "devez", "doivent"],
    imparfait: ["devais", "devais", "devait", "devions", "deviez", "devaient"],
    futur: ["devrai", "devras", "devra", "devrons", "devrez", "devront"],
    conditionnelPresent: ["devrais", "devrais", "devrait", "devrions", "devriez", "devraient"],
    subjonctifPresent: ["doive", "doives", "doive", "devions", "deviez", "doivent"]
  },
  venir: {
    infinitive: "venir", infinitiveJa: "来る", auxiliary: 'etre', participlePast: "venu(e)",
    present: ["viens", "viens", "vient", "venons", "venez", "viennent"],
    imparfait: ["venais", "venais", "venait", "venions", "veniez", "venaient"],
    futur: ["viendrai", "viendras", "viendra", "viendrons", "viendrez", "viendront"],
    conditionnelPresent: ["viendrais", "viendrais", "viendrait", "viendrions", "viendriez", "viendraient"],
    subjonctifPresent: ["vienne", "viennes", "vienne", "venions", "veniez", "viennent"]
  },
  prendre: {
    infinitive: "prendre", infinitiveJa: "取る、乗る", auxiliary: 'avoir', participlePast: "pris",
    present: ["prends", "prends", "prend", "prenons", "prenez", "prennent"],
    imparfait: ["prenais", "prenais", "prenait", "prenions", "preniez", "prenaient"],
    futur: ["prendrai", "prendras", "prendra", "prendrons", "prendrez", "prendront"],
    conditionnelPresent: ["prendrais", "prendrais", "prendrait", "prendrions", "prendriez", "prendraient"],
    subjonctifPresent: ["prenne", "prennes", "prenne", "prenions", "preniez", "prennent"]
  },
  mettre: {
    infinitive: "mettre", infinitiveJa: "置く、身につける", auxiliary: 'avoir', participlePast: "mis",
    present: ["mets", "mets", "met", "mettons", "mettez", "mettent"],
    imparfait: ["mettais", "mettais", "mettait", "mettions", "mettiez", "mettaient"],
    futur: ["mettrai", "mettras", "mettra", "mettrons", "mettrez", "mettront"],
    conditionnelPresent: ["mettrais", "mettrais", "mettrait", "mettrions", "mettriez", "mettraient"],
    subjonctifPresent: ["mette", "mettes", "mette", "mettions", "mettiez", "mettent"]
  },
  dire: {
    infinitive: "dire", infinitiveJa: "言う", auxiliary: 'avoir', participlePast: "dit",
    present: ["dis", "dis", "dit", "disons", "dites", "disent"],
    imparfait: ["disais", "disais", "disait", "disions", "disiez", "disaient"],
    futur: ["dirai", "diras", "dira", "dirons", "direz", "diront"],
    conditionnelPresent: ["dirais", "dirais", "dirait", "dirions", "diriez", "diraient"],
    subjonctifPresent: ["dise", "dises", "dise", "disions", "disiez", "disent"]
  },
  savoir: {
    infinitive: "savoir", infinitiveJa: "知っている", auxiliary: 'avoir', participlePast: "su",
    present: ["sais", "sais", "sait", "savons", "savez", "savent"],
    imparfait: ["savais", "savais", "savait", "savions", "saviez", "savaient"],
    futur: ["saurai", "sauras", "saura", "saurons", "saurez", "sauront"],
    conditionnelPresent: ["saurais", "saurais", "saurait", "saurions", "sauriez", "sauraient"],
    subjonctifPresent: ["sache", "saches", "sache", "sachions", "sachiez", "sachent"]
  }
};

/**
 * Calcule les temps composés (passé composé, plus-que-parfait, futur
 * antérieur, subjonctif passé) à partir de l'auxiliaire et du participe
 * passé. Retourne les 5 tenses simples + les 4 tenses composés.
 */
function buildFullConjugation(verbId) {
  const v = VERB_CONJUGATIONS[verbId];
  const aux = VERB_CONJUGATIONS[v.auxiliary];
  const compose = (auxForms) => auxForms.map(f => `${f} ${v.participlePast}`);
  return {
    infinitive: v.infinitive,
    infinitiveJa: v.infinitiveJa,
    auxiliary: v.auxiliary,
    participlePast: v.participlePast,
    present: v.present,
    imparfait: v.imparfait,
    futur: v.futur,
    conditionnelPresent: v.conditionnelPresent,
    subjonctifPresent: v.subjonctifPresent,
    passeCompose: compose(aux.present),
    plusQueParfait: compose(aux.imparfait),
    futurAnterieur: compose(aux.futur),
    subjonctifPasse: compose(aux.subjonctifPresent)
  };
}

// --------------------------------------------------------
// Écoute — compréhension orale distincte de la dictée : le texte
// reste caché jusqu'à ce que l'apprenant ait répondu (ou choisi de
// le révéler). Un item par semaine, difficulté croissante.
// --------------------------------------------------------
const LISTENING_ITEMS = {
  w1: {
    titleFr: "Un message vocal professionnel", titleJa: "仕事の音声メッセージ",
    textFr: "Bonjour, c'est Camille. Je vous appelle au sujet de la réunion de demain. Il faudrait que nous la décalions d'une heure, car je serais en retard à cause d'un rendez-vous chez le médecin. Si cela vous convient, pourriez-vous prévenir les autres participants ? J'aimerais aussi que vous m'envoyiez l'ordre du jour avant ce soir, afin que je puisse le préparer tranquillement. Merci beaucoup, et à demain !",
    textJa: "こんにちは、カミーユです。明日の会議についてお電話しています。医者の予約があって遅れそうなので、1時間ずらす必要があるかもしれません。もし都合が良ければ、他の参加者に伝えていただけますか?また、今夜までに議題を送っていただければ、落ち着いて準備できると思います。ありがとうございます、では明日!",
    questions: [
      { questionFr: "Pourquoi Camille serait-elle en retard ?", questionJa: "カミーユが遅れる理由は?", options: ["un rendez-vous chez le médecin", "un embouteillage", "un autre travail", "elle ne dit pas"], correctAnswer: "un rendez-vous chez le médecin" },
      { questionFr: "Que demande-t-elle en premier ?", questionJa: "彼女が最初に頼んでいることは?", options: ["annuler la réunion", "décaler la réunion d'une heure", "changer de salle", "inviter plus de personnes"], correctAnswer: "décaler la réunion d'une heure" },
      { questionFr: "Que veut-elle recevoir avant ce soir ?", questionJa: "今夜までに受け取りたいものは?", options: ["l'ordre du jour", "un cadeau", "un rapport financier", "une facture"], correctAnswer: "l'ordre du jour" }
    ]
  },
  w2: {
    titleFr: "Un micro-trottoir sur les écrans", titleJa: "画面についての街頭インタビュー",
    textFr: "Journaliste : Pensez-vous que les écrans devraient être limités à l'école ? Passant 1 : À mon avis, oui, il est important que les enfants apprennent aussi sans technologie. Passant 2 : Je ne suis pas convaincu que ce soit la meilleure solution. Il faudrait plutôt apprendre à bien les utiliser. Passant 3 : Personnellement, je doute que l'interdiction totale fonctionne. Les jeunes trouveront toujours un moyen.",
    textJa: "記者:画面は学校で制限されるべきだと思いますか?通行人1:私の意見では、はい、子供たちがテクノロジーなしでも学ぶことが重要です。通行人2:それが最良の解決策だとは確信できません。むしろうまく使う方法を学ぶべきです。通行人3:個人的には、完全な禁止がうまくいくとは思えません。若者はいつも方法を見つけるでしょう。",
    questions: [
      { questionFr: "Que pense le premier passant ?", questionJa: "最初の通行人の意見は?", options: ["il faut limiter les écrans à l'école", "les écrans sont sans danger", "il ne sait pas", "les écrans sont interdits partout"], correctAnswer: "il faut limiter les écrans à l'école" },
      { questionFr: "Que propose le deuxième passant à la place de l'interdiction ?", questionJa: "2番目の通行人が禁止の代わりに提案することは?", options: ["apprendre à bien utiliser les écrans", "acheter plus d'écrans", "ne rien faire", "punir les élèves"], correctAnswer: "apprendre à bien utiliser les écrans" },
      { questionFr: "Que doute le troisième passant ?", questionJa: "3番目の通行人が疑っていることは?", options: ["que l'interdiction totale fonctionne", "que les écrans existent", "que les jeunes aiment les écrans", "que l'école soit utile"], correctAnswer: "que l'interdiction totale fonctionne" }
    ]
  },
  w3: {
    titleFr: "Un récit de voyage à la radio", titleJa: "ラジオでの旅行談",
    textFr: "Quand je suis arrivée au village, la nuit était déjà tombée. J'avais réservé une chambre par téléphone, mais l'auberge avait fermé plus tôt que prévu. Une habitante, qui passait par là, me proposa gentiment de dormir chez elle. Le lendemain matin, elle me raconta que ce genre d'hospitalité était une coutume ancienne dans la région, transmise depuis des générations. Ce voyage reste, encore aujourd'hui, l'un de mes souvenirs les plus marquants.",
    textJa: "村に着いたとき、すでに夜になっていた。電話で部屋を予約していたが、宿は予定より早く閉まっていた。たまたま通りかかった住民が、親切に自分の家に泊まるよう勧めてくれた。翌朝、彼女はこの種のもてなしがこの地方で世代を超えて伝わる古い習慣だと話してくれた。この旅は、今でも私の最も印象深い思い出の一つである。",
    questions: [
      { questionFr: "Pourquoi la narratrice n'a-t-elle pas pu dormir à l'auberge ?", questionJa: "語り手が宿に泊まれなかった理由は?", options: ["elle était complète", "l'auberge avait fermé plus tôt", "elle a changé d'avis", "elle a perdu la réservation"], correctAnswer: "l'auberge avait fermé plus tôt" },
      { questionFr: "Qui l'a invitée à dormir chez elle ?", questionJa: "彼女を自宅に泊めるよう勧めたのは誰?", options: ["le propriétaire de l'auberge", "une habitante du village", "un chauffeur de taxi", "sa famille"], correctAnswer: "une habitante du village" },
      { questionFr: "Que représente cette hospitalité selon l'habitante ?", questionJa: "住民によるとこのもてなしは何を表しているか?", options: ["une coutume ancienne", "une règle de l'auberge", "une obligation légale", "un jeu touristique"], correctAnswer: "une coutume ancienne" }
    ]
  },
  w4: {
    titleFr: "Un reportage sur le recyclage", titleJa: "リサイクルに関するルポルタージュ",
    textFr: "Dans cette usine, des tonnes de déchets sont triées chaque jour par des machines et par des employés. Le verre est séparé du plastique, puis envoyé vers d'autres centres où il sera transformé. Selon le directeur, cette usine a été modernisée l'an dernier afin que davantage de matériaux puissent être recyclés. Il espère que la quantité de déchets non recyclés sera réduite de moitié dans les cinq prochaines années.",
    textJa: "この工場では、毎日何トンものゴミが機械と従業員によって分別されている。ガラスはプラスチックと分けられ、その後、加工される別のセンターに送られる。所長によると、より多くの素材がリサイクルされるように、この工場は昨年改修された。彼は、今後5年間でリサイクルされないゴミの量が半分に減ることを望んでいる。",
    questions: [
      { questionFr: "Qui trie les déchets dans cette usine ?", questionJa: "この工場でゴミを分別しているのは?", options: ["seulement des machines", "des machines et des employés", "seulement des employés", "personne"], correctAnswer: "des machines et des employés" },
      { questionFr: "Pourquoi l'usine a-t-elle été modernisée ?", questionJa: "工場が改修された理由は?", options: ["pour recycler davantage de matériaux", "pour réduire les employés", "pour fermer plus tôt", "pour augmenter les prix"], correctAnswer: "pour recycler davantage de matériaux" },
      { questionFr: "Que veut réduire le directeur en cinq ans ?", questionJa: "所長が5年で減らしたいと思っているものは?", options: ["les salaires", "les déchets non recyclés", "le nombre de machines", "le prix du verre"], correctAnswer: "les déchets non recyclés" }
    ]
  },
  w5: {
    titleFr: "Un podcast sur l'intelligence artificielle", titleJa: "人工知能に関するポッドキャスト",
    textFr: "Aujourd'hui, nous recevons une chercheuse spécialisée dans l'intelligence artificielle. Ce qui la passionne le plus, explique-t-elle, c'est la manière dont les algorithmes apprennent à partir des données, ce dont dépend toute leur performance. Elle ajoute que les technologies auxquelles elle travaille actuellement pourraient, dans quelques années, transformer complètement le secteur de la santé. Ce qu'elle souhaite avant tout, c'est que ces avancées restent accessibles à tous, et non réservées à une minorité.",
    textJa: "今日は人工知能を専門とする研究者をお迎えしています。彼女が説明するには、最も魅了されているのは、アルゴリズムがデータから学習する方法であり、そのパフォーマンス全体がそれに依存しているということだ。彼女は、現在取り組んでいる技術が、数年後には医療分野を完全に変える可能性があると付け加える。彼女が何よりも望んでいるのは、これらの進歩が一部の人だけでなく、すべての人にとって利用可能であることだ。",
    questions: [
      { questionFr: "Qu'est-ce qui passionne le plus la chercheuse ?", questionJa: "研究者が最も魅了されていることは?", options: ["la vitesse des ordinateurs", "la manière dont les algorithmes apprennent", "le prix des technologies", "les jeux vidéo"], correctAnswer: "la manière dont les algorithmes apprennent" },
      { questionFr: "Quel secteur pourrait être transformé selon elle ?", questionJa: "彼女によると変わる可能性のある分野は?", options: ["le sport", "la santé", "la mode", "l'agriculture"], correctAnswer: "la santé" },
      { questionFr: "Que souhaite-t-elle avant tout ?", questionJa: "彼女が何よりも望んでいることは?", options: ["devenir riche", "que les avancées restent accessibles à tous", "travailler seule", "arrêter la recherche"], correctAnswer: "que les avancées restent accessibles à tous" }
    ]
  },
  w6: {
    titleFr: "Une consultation racontée", titleJa: "診察の様子を語る",
    textFr: "Le patient est arrivé en expliquant qu'il se sentait épuisé depuis plusieurs semaines. Le médecin lui a demandé s'il dormait suffisamment et s'il avait changé ses habitudes récemment. Le patient a répondu qu'il travaillait beaucoup plus qu'avant, et qu'il n'avait presque plus de temps pour se ressourcer. Le médecin lui a alors conseillé de revoir son rythme de vie, en ajoutant qu'il valait mieux prévenir un burn-out que le traiter une fois installé.",
    textJa: "患者は、数週間前から疲れ切っていると説明しながら到着した。医者は彼が十分に眠っているか、最近生活習慣を変えたかを尋ねた。患者は、以前よりずっと多く働いており、リフレッシュする時間がほとんどないと答えた。医者は彼に生活リズムを見直すよう勧め、燃え尽き症候群になってから治療するより、予防する方が良いと付け加えた。",
    questions: [
      { questionFr: "Depuis combien de temps le patient se sent-il épuisé ?", questionJa: "患者はいつから疲れ切っているか?", options: ["quelques jours", "plusieurs semaines", "un an", "toute sa vie"], correctAnswer: "plusieurs semaines" },
      { questionFr: "Qu'est-ce que le patient n'a plus le temps de faire ?", questionJa: "患者がする時間がなくなったことは?", options: ["se ressourcer", "manger", "dormir un peu", "voyager"], correctAnswer: "se ressourcer" },
      { questionFr: "Que vaut-il mieux faire selon le médecin ?", questionJa: "医者によると何をする方が良いか?", options: ["ignorer le problème", "prévenir un burn-out plutôt que le traiter", "travailler encore plus", "changer de médecin"], correctAnswer: "prévenir un burn-out plutôt que le traiter" }
    ]
  },
  w7: {
    titleFr: "Une visite guidée au musée", titleJa: "美術館のガイドツアー",
    textFr: "Mesdames et messieurs, en avançant vers la salle suivante, vous découvrirez l'une des œuvres les plus admirées de cette collection. Ce tableau, peint en travaillant directement en extérieur, a profondément marqué son époque en s'éloignant des traditions académiques. Certains critiques, en l'observant pour la première fois, l'ont trouvé choquant ; aujourd'hui, il est considéré comme un chef-d'œuvre incontournable. Prenez le temps de l'observer avant de continuer la visite.",
    textJa: "皆様、次の展示室に進むと、このコレクションの中で最も称賛されている作品の一つを発見することになります。屋外で直接制作されたこの絵画は、アカデミックな伝統から離れることで、その時代に深い影響を与えました。初めてこの作品を見たとき、衝撃的だと感じた評論家もいましたが、今日では必見の傑作と見なされています。見学を続ける前に、じっくりご覧ください。",
    questions: [
      { questionFr: "Comment ce tableau a-t-il été peint ?", questionJa: "この絵画はどのように描かれたか?", options: ["en studio", "en travaillant en extérieur", "de mémoire", "en collaboration"], correctAnswer: "en travaillant en extérieur" },
      { questionFr: "Comment certains critiques ont-ils réagi au début ?", questionJa: "一部の評論家が最初どう反応したか?", options: ["ils l'ont adoré immédiatement", "ils l'ont trouvé choquant", "ils l'ont ignoré", "ils n'ont rien dit"], correctAnswer: "ils l'ont trouvé choquant" },
      { questionFr: "Comment ce tableau est-il considéré aujourd'hui ?", questionJa: "この絵画は今日どう見なされているか?", options: ["comme une œuvre mineure", "comme un chef-d'œuvre incontournable", "comme un faux", "comme une copie"], correctAnswer: "comme un chef-d'œuvre incontournable" }
    ]
  },
  w8: {
    titleFr: "Un flash d'actualité", titleJa: "ニュースフラッシュ",
    textFr: "Bonsoir à tous. Dès que le texte de loi aura été voté demain, les nouvelles règles concernant les données personnelles entreront en vigueur dans tout le pays. Le gouvernement a précisé que les entreprises auraient un délai de six mois pour se mettre en conformité. Il est probable que ce changement suscite encore de nombreux débats dans les prochaines semaines, tant les avis des experts restent partagés sur son efficacité réelle.",
    textJa: "皆様、こんばんは。明日法案が採決されるとすぐに、個人データに関する新しい規則が全国で施行されます。政府は、企業には対応するための6ヶ月の期間があると明言しました。専門家の意見がその実際の効果について依然として分かれているため、この変化は今後数週間、さらに多くの議論を引き起こす可能性が高いです。",
    questions: [
      { questionFr: "Quand les nouvelles règles entreront-elles en vigueur ?", questionJa: "新しい規則が施行されるのは?", options: ["dès que le texte sera voté", "dans dix ans", "elles sont déjà en vigueur", "jamais"], correctAnswer: "dès que le texte sera voté" },
      { questionFr: "Combien de temps ont les entreprises pour se mettre en conformité ?", questionJa: "企業が対応するための期間は?", options: ["un mois", "six mois", "un jour", "deux ans"], correctAnswer: "six mois" },
      { questionFr: "Que dit-on des avis des experts ?", questionJa: "専門家の意見について言われていることは?", options: ["ils sont unanimes", "ils restent partagés", "ils n'existent pas", "ils sont tous négatifs"], correctAnswer: "ils restent partagés" }
    ]
  },
  w9: {
    titleFr: "Un bulletin d'information", titleJa: "ニュース速報",
    textFr: "Voici les titres de ce midi. Adoption hier soir d'une nouvelle loi sur le télétravail : les entreprises devront proposer au moins deux jours à distance par semaine. Forte hausse de la fréquentation des transports en commun depuis la rentrée. Enfin, ouverture ce week-end du festival du film documentaire, avec une centaine d'œuvres présentées. Nous revenons dans un instant sur ces informations en détail.",
    textJa: "こんにちは、正午のニュースの見出しです。昨晩、テレワークに関する新しい法律が採択されました:企業は週に少なくとも2日の在宅勤務を提案しなければなりません。新学期以降、公共交通機関の利用が大幅に増加しています。最後に、今週末にドキュメンタリー映画祭が開幕し、約100作品が上映されます。詳細については、間もなくお伝えします。",
    questions: [
      { questionFr: "Combien de jours de télétravail les entreprises devront-elles proposer ?", questionJa: "企業が提案すべきテレワークの日数は?", options: ["au moins deux par semaine", "aucun", "cinq par semaine", "un par mois"], correctAnswer: "au moins deux par semaine" },
      { questionFr: "Qu'observe-t-on dans les transports en commun ?", questionJa: "公共交通機関で見られることは?", options: ["une forte hausse de la fréquentation", "une baisse", "une grève", "rien"], correctAnswer: "une forte hausse de la fréquentation" },
      { questionFr: "Quel festival ouvre ce week-end ?", questionJa: "今週末に開幕する映画祭は?", options: ["le festival du film documentaire", "un festival de musique", "un salon du livre", "une foire"], correctAnswer: "le festival du film documentaire" }
    ]
  },
  w10: {
    titleFr: "Un débat à la radio", titleJa: "ラジオの討論",
    textFr: "Bien que je comprenne votre point de vue, je ne le partage pas entièrement. Certes, la voiture individuelle pose de vrais problèmes en ville ; néanmoins, il serait injuste de pénaliser ceux qui n'ont pas d'alternative. Mon interlocuteur affirme qu'il faut tout interdire, mais je pense au contraire qu'il faut d'abord développer les transports. Nous sommes donc d'accord sur l'objectif, quoique en désaccord sur les moyens.",
    textJa: "あなたの視点は理解できますが、完全に賛同するわけではありません。確かに、都市部で自家用車は本当の問題を引き起こします。それでも、代替手段のない人々を罰するのは不公平でしょう。対談相手はすべてを禁止すべきだと断言しますが、私はむしろ、まず交通機関を発展させるべきだと考えます。ですから、目標については同意していますが、手段については意見が分かれています。",
    questions: [
      { questionFr: "Que reconnaît l'orateur au sujet de la voiture en ville ?", questionJa: "話者が都市の車について認めていることは?", options: ["elle pose de vrais problèmes", "elle est parfaite", "elle n'existe pas", "elle est gratuite"], correctAnswer: "elle pose de vrais problèmes" },
      { questionFr: "Que faut-il développer d'abord selon lui ?", questionJa: "彼によればまず発展させるべきものは?", options: ["les transports", "les parkings", "les autoroutes", "rien"], correctAnswer: "les transports" },
      { questionFr: "Sur quoi les deux interlocuteurs sont-ils d'accord ?", questionJa: "2人の対談相手が同意していることは?", options: ["sur l'objectif", "sur les moyens", "sur rien", "sur tout"], correctAnswer: "sur l'objectif" }
    ]
  },
  w11: {
    titleFr: "Un discours persuasif", titleJa: "説得力のある演説",
    textFr: "Mesdames, messieurs, jamais notre ville n'a connu un tel défi. Un défi, oui ; mais aussi une chance, une chance historique de nous réinventer. Que voulons-nous laisser à nos enfants ? Un héritage de courage ou un souvenir d'inaction ? Ensemble, nous pouvons agir. Ensemble, nous devons agir. Car l'avenir, mes amis, ne s'attend pas : il se construit.",
    textJa: "皆様、私たちの街はかつてこのような挑戦を経験したことがありません。挑戦、そうです。しかし同時にチャンス、私たち自身を再創造する歴史的なチャンスでもあります。私たちは子どもたちに何を残したいのでしょうか?勇気の遺産か、無為の記憶か?共に、私たちは行動できます。共に、私たちは行動しなければなりません。なぜなら、皆さん、未来は待つものではなく、築くものだからです。",
    questions: [
      { questionFr: "Comment l'orateur présente-t-il le défi ?", questionJa: "話者は挑戦をどう提示しているか?", options: ["aussi comme une chance historique", "comme une catastrophe", "comme une routine", "comme une blague"], correctAnswer: "aussi comme une chance historique" },
      { questionFr: "Quelle question pose-t-il au public ?", questionJa: "彼が聴衆に投げかける問いは?", options: ["ce que l'on veut laisser à nos enfants", "quel temps il fait", "combien ça coûte", "où déjeuner"], correctAnswer: "ce que l'on veut laisser à nos enfants" },
      { questionFr: "Selon lui, l'avenir...", questionJa: "彼によれば、未来は…", options: ["se construit", "s'attend", "n'existe pas", "est écrit"], correctAnswer: "se construit" }
    ]
  },
  w12: {
    titleFr: "Une chronique de synthèse", titleJa: "総括のコラム",
    textFr: "Dans notre chronique du mois, revenons sur trois tendances marquantes. D'abord, la presse a multiplié les titres condensés, si bien que l'information circule plus vite mais parfois moins précisément. Ensuite, les débats publics se sont durcis, bien que le fond reste souvent partagé. Enfin, l'art de convaincre revient au premier plan, non pour manipuler, mais pour éclairer. Trois signes, en somme, d'une société qui cherche encore son équilibre.",
    textJa: "今月のコラムでは、3つの顕著な傾向を振り返りましょう。まず、報道は簡潔な見出しを増やし、その結果、情報はより速く、しかし時にはより不正確に流れています。次に、公的な議論は激しくなりましたが、本質はしばしば共有されたままです。最後に、説得の技術が再び前面に出ています。操作するためではなく、明らかにするためです。要するに、まだ均衡を探している社会の3つの兆候です。",
    questions: [
      { questionFr: "Quel effet ont les titres condensés ?", questionJa: "簡潔な見出しの効果は?", options: ["l'information circule plus vite mais moins précisément", "elle disparaît", "elle devient parfaite", "rien ne change"], correctAnswer: "l'information circule plus vite mais moins précisément" },
      { questionFr: "Comment sont devenus les débats publics ?", questionJa: "公的な議論はどうなったか?", options: ["plus durs", "plus doux", "inexistants", "silencieux"], correctAnswer: "plus durs" },
      { questionFr: "Dans quel but l'art de convaincre revient-il ?", questionJa: "説得の技術は何のために戻ってきたか?", options: ["pour éclairer, non pour manipuler", "pour manipuler", "pour amuser", "pour vendre"], correctAnswer: "pour éclairer, non pour manipuler" }
    ]
  },
  w13: {
    titleFr: "Deux messages vocaux", titleJa: "2つの音声メッセージ",
    textFr: "Premier message : « Salut, c'est moi ! Bon, j'ai un petit souci, je vais avoir un peu de retard, tu me gardes une place ? Merci, à tout à l'heure ! » Deuxième message : « Bonjour, je me permets de vous contacter au sujet de notre rendez-vous. En raison d'un imprévu, je serais susceptible d'arriver avec quelques minutes de retard. Je vous prie de bien vouloir m'en excuser. » Deux messages, deux registres, pour une même situation.",
    textJa: "1つ目のメッセージ:「やあ、私だよ!ちょっと困ったことがあって、少し遅れそうなんだ、席を取っておいてくれる?ありがとう、後でね!」2つ目のメッセージ:「こんにちは、お約束の件でご連絡いたします。不測の事態により、数分遅れて到着する可能性がございます。何卒ご容赦くださいますようお願い申し上げます。」同じ状況に対する、2つのメッセージ、2つのレジスターです。",
    questions: [
      { questionFr: "Quel registre utilise le premier message ?", questionJa: "1つ目のメッセージのレジスターは?", options: ["familier", "soutenu", "administratif", "juridique"], correctAnswer: "familier" },
      { questionFr: "Que exprime le second message ?", questionJa: "2つ目のメッセージが表すことは?", options: ["une excuse en registre soutenu", "une blague", "une menace", "une commande"], correctAnswer: "une excuse en registre soutenu" },
      { questionFr: "Les deux messages concernent...", questionJa: "2つのメッセージが関係するのは…", options: ["une même situation", "deux personnes différentes", "deux villes", "deux langues"], correctAnswer: "une même situation" }
    ]
  },
  w14: {
    titleFr: "Une émission scientifique", titleJa: "科学番組",
    textFr: "Bonjour et bienvenue dans notre émission. Aujourd'hui, nous parlons du sommeil. Selon une étude récente, dormir moins de six heures par nuit augmenterait, à long terme, les risques de fatigue chronique. Étant donné que nos rythmes de vie s'accélèrent, de plus en plus de personnes sont concernées. Les chercheurs restent prudents : il semblerait que la qualité du sommeil compte autant que sa durée. Nous en discuterons avec notre invitée dans quelques minutes.",
    textJa: "こんにちは、番組へようこそ。今日は睡眠について話します。最近の研究によれば、一晩に6時間未満の睡眠は、長期的には慢性的な疲労のリスクを高める可能性があります。私たちの生活リズムが加速していることを考えると、ますます多くの人が関係しています。研究者たちは慎重です:睡眠の質は、その長さと同じくらい重要であるようです。数分後にゲストと共に議論します。",
    questions: [
      { questionFr: "Que dit l'étude sur le fait de dormir moins de six heures ?", questionJa: "6時間未満の睡眠について研究が言っていることは?", options: ["cela augmenterait les risques de fatigue chronique", "cela n'a aucun effet", "cela améliore la santé", "cela fait grandir"], correctAnswer: "cela augmenterait les risques de fatigue chronique" },
      { questionFr: "Pourquoi de plus en plus de personnes sont-elles concernées ?", questionJa: "ますます多くの人が関係している理由は?", options: ["nos rythmes de vie s'accélèrent", "il fait plus chaud", "les nuits raccourcissent", "on dort trop"], correctAnswer: "nos rythmes de vie s'accélèrent" },
      { questionFr: "Qu'est-ce qui compterait autant que la durée du sommeil ?", questionJa: "睡眠の長さと同じくらい重要なものは?", options: ["sa qualité", "son prix", "sa couleur", "son bruit"], correctAnswer: "sa qualité" }
    ]
  },
  w15: {
    titleFr: "Une chronique économique", titleJa: "経済コラム",
    textFr: "Un mot d'économie ce matin. Les prix de l'énergie ont légèrement baissé le mois dernier, ce qui a soulagé de nombreux ménages. Cependant, les experts préviennent que cette baisse pourrait n'être que temporaire. Si les tensions internationales s'aggravaient, les prix repartiraient sans doute à la hausse. Il est donc conseillé, dans une certaine mesure, de rester prudent dans ses dépenses. Nous suivrons l'évolution de cette situation la semaine prochaine.",
    textJa: "今朝は経済の話題を一言。エネルギー価格は先月わずかに下がり、多くの家庭を安心させました。しかし、専門家たちは、この下落は一時的なものにすぎないかもしれないと警告しています。国際的な緊張が悪化すれば、価格はおそらく再び上昇するでしょう。したがって、ある程度は、支出に慎重であることが勧められます。来週、この状況の推移を追います。",
    questions: [
      { questionFr: "Qu'ont fait les prix de l'énergie le mois dernier ?", questionJa: "先月エネルギー価格はどうなったか?", options: ["ils ont légèrement baissé", "ils ont doublé", "ils ont disparu", "ils n'ont pas bougé"], correctAnswer: "ils ont légèrement baissé" },
      { questionFr: "Que pourrait-il se passer si les tensions s'aggravaient ?", questionJa: "緊張が悪化したら何が起こりうるか?", options: ["les prix repartiraient à la hausse", "tout deviendrait gratuit", "rien", "les prix disparaîtraient"], correctAnswer: "les prix repartiraient à la hausse" },
      { questionFr: "Que conseille-t-on aux ménages ?", questionJa: "家庭に勧められていることは?", options: ["rester prudents dans leurs dépenses", "dépenser sans compter", "ne rien acheter", "emprunter beaucoup"], correctAnswer: "rester prudents dans leurs dépenses" }
    ]
  },
  w16: {
    titleFr: "Un bilan du trimestre", titleJa: "四半期の総括",
    textFr: "Pour clore ce trimestre, résumons l'essentiel. Sur le plan du langage, nous avons vu combien le registre choisi change la portée d'un message. Étant donné que la communication devient plus rapide, savoir adapter son ton est devenu essentiel. Si nous avions négligé ces nuances, bien des malentendus auraient pu survenir. En économie comme en sciences, une même règle s'impose : la clarté sans la simplification excessive. Voilà, en somme, le fil conducteur de ces dernières semaines.",
    textJa: "この四半期を締めくくるため、要点をまとめましょう。言語の面では、選ばれたレジスターがメッセージの影響力をどれほど変えるかを見ました。コミュニケーションがより速くなっていることを考えると、口調を調整する術を知ることが不可欠になりました。これらのニュアンスを軽視していたら、多くの誤解が生じ得たでしょう。経済でも科学でも、同じ規則が課されます:過度の単純化のない明確さです。要するに、これがここ数週間の共通の筋道です。",
    questions: [
      { questionFr: "Qu'est-ce qui change la portée d'un message ?", questionJa: "メッセージの影響力を変えるものは?", options: ["le registre choisi", "la couleur du papier", "l'heure", "le lieu"], correctAnswer: "le registre choisi" },
      { questionFr: "Pourquoi savoir adapter son ton est-il essentiel ?", questionJa: "口調を調整する術が不可欠な理由は?", options: ["la communication devient plus rapide", "il fait froid", "personne n'écoute", "c'est amusant"], correctAnswer: "la communication devient plus rapide" },
      { questionFr: "Quelle règle s'impose en économie comme en sciences ?", questionJa: "経済でも科学でも課される規則は?", options: ["la clarté sans simplification excessive", "toujours simplifier", "ne jamais expliquer", "compliquer"], correctAnswer: "la clarté sans simplification excessive" }
    ]
  },
  w17: {
    titleFr: "Une annonce environnementale", titleJa: "環境に関するお知らせ",
    textFr: "Chers habitants, à partir du mois prochain, la collecte des déchets évoluera dans notre commune. Bien que ce changement demande un effort d'adaptation, il permettra de recycler davantage. Tout en conservant le ramassage habituel, nous ajouterons un bac dédié au compost. Malgré tout, la réussite dépendra de la participation de chacun. Nous comptons sur vous pour faire de ce geste une nouvelle habitude collective.",
    textJa: "住民の皆様、来月から、私たちの自治体でゴミ収集が変わります。この変更は適応の努力を必要としますが、より多くをリサイクルすることを可能にします。通常の収集を維持しながら、堆肥専用の容器を追加します。それでも、成功は各人の参加にかかっています。この行動を新しい集団的な習慣にするため、皆様を頼りにしています。",
    questions: [
      { questionFr: "Qu'est-ce qui évoluera le mois prochain ?", questionJa: "来月変わるものは?", options: ["la collecte des déchets", "les impôts", "les horaires des bus", "le nom de la ville"], correctAnswer: "la collecte des déchets" },
      { questionFr: "Quel bac sera ajouté ?", questionJa: "追加される容器は?", options: ["un bac dédié au compost", "un bac à jouets", "un bac à eau", "aucun"], correctAnswer: "un bac dédié au compost" },
      { questionFr: "De quoi dépendra la réussite ?", questionJa: "成功は何にかかっているか?", options: ["la participation de chacun", "la météo", "le budget de l'État", "la chance"], correctAnswer: "la participation de chacun" }
    ]
  },
  w18: {
    titleFr: "Un point sur l'actualité politique", titleJa: "政治ニュースのまとめ",
    textFr: "Voici le point politique de la semaine. Le gouvernement a annoncé qu'il présenterait sa réforme au Parlement avant l'été. Le porte-parole a précisé que le texte serait d'abord examiné par l'Assemblée nationale. De son côté, l'opposition a déclaré qu'elle demanderait un débat approfondi. Selon plusieurs sources, les discussions s'annoncent longues. Nous suivrons, bien entendu, chaque étape de ce processus.",
    textJa: "今週の政治のまとめです。政府は、夏前に改革を議会に提出すると発表しました。広報担当者は、その法文がまず国民議会で審議されると明言しました。一方、反対派は、掘り下げた議論を要求すると宣言しました。複数の情報源によれば、議論は長くなる見込みです。もちろん、この過程の各段階を追っていきます。",
    questions: [
      { questionFr: "Quand le gouvernement présentera-t-il sa réforme ?", questionJa: "政府が改革を提出するのは?", options: ["avant l'été", "dans dix ans", "jamais", "hier"], correctAnswer: "avant l'été" },
      { questionFr: "Qui examinera le texte en premier ?", questionJa: "最初に法文を審議するのは?", options: ["l'Assemblée nationale", "le maire", "les citoyens", "personne"], correctAnswer: "l'Assemblée nationale" },
      { questionFr: "Qu'a déclaré l'opposition ?", questionJa: "反対派が宣言したことは?", options: ["qu'elle demanderait un débat approfondi", "qu'elle approuvait tout", "qu'elle partait", "rien"], correctAnswer: "qu'elle demanderait un débat approfondi" }
    ]
  },
  w19: {
    titleFr: "Une visite guidée au musée", titleJa: "美術館のガイドツアー",
    textFr: "Bienvenue au musée. La toile devant laquelle nous nous trouvons date de la fin du dix-neuvième siècle. Ce à quoi l'artiste tenait, c'était de saisir la lumière plutôt que le détail. Observez la manière dont les couleurs se répondent. Ce dont peu de visiteurs se rendent compte, c'est que cette œuvre a été peinte en plein air, en quelques heures seulement. Nous poursuivrons la visite dans la salle suivante.",
    textJa: "美術館へようこそ。私たちの目の前にある絵画は19世紀末のものです。この芸術家が大切にしていたのは、細部よりも光を捉えることでした。色彩がどのように響き合っているかを観察してください。ほとんどの訪問者が気づかないのは、この作品が屋外で、わずか数時間で描かれたということです。次の部屋でツアーを続けます。",
    questions: [
      { questionFr: "De quand date la toile ?", questionJa: "その絵画はいつのものか?", options: ["de la fin du dix-neuvième siècle", "d'hier", "du Moyen Âge", "de l'an 2000"], correctAnswer: "de la fin du dix-neuvième siècle" },
      { questionFr: "À quoi l'artiste tenait-il ?", questionJa: "芸術家が大切にしていたことは?", options: ["saisir la lumière", "peindre chaque détail", "utiliser du noir", "aller vite"], correctAnswer: "saisir la lumière" },
      { questionFr: "Qu'ignorent la plupart des visiteurs ?", questionJa: "ほとんどの訪問者が知らないことは?", options: ["l'œuvre a été peinte en plein air en quelques heures", "le prix", "le nom du musée", "l'heure"], correctAnswer: "l'œuvre a été peinte en plein air en quelques heures" }
    ]
  },
  w20: {
    titleFr: "Un compte rendu de réunion", titleJa: "会議の報告",
    textFr: "Merci à tous pour votre présence. Je vous rappelle les décisions prises. Bien que les avis aient divergé, un projet mixte a été retenu. Le responsable a annoncé que les travaux commenceraient au printemps. Tout en tenant compte des remarques des habitants, la mairie a confirmé qu'un espace vert serait préservé. Ce sur quoi tout le monde s'accorde, c'est la nécessité d'informer régulièrement le public. La prochaine réunion aura lieu dans un mois.",
    textJa: "ご出席ありがとうございます。決定事項を改めてお伝えします。意見は分かれましたが、混合的な計画が採用されました。担当者は、工事が春に始まると発表しました。住民の意見を考慮しつつ、市役所は緑地が保存されると確認しました。皆が同意していることは、公衆に定期的に情報を伝える必要性です。次回の会議は1ヶ月後に行われます。",
    questions: [
      { questionFr: "Quel projet a été retenu ?", questionJa: "採用された計画は?", options: ["un projet mixte", "aucun projet", "une usine", "un parking seul"], correctAnswer: "un projet mixte" },
      { questionFr: "Que sera-t-il préservé ?", questionJa: "保存されるものは?", options: ["un espace vert", "un parking", "une usine", "rien"], correctAnswer: "un espace vert" },
      { questionFr: "Sur quoi tout le monde s'accorde-t-il ?", questionJa: "皆が同意していることは?", options: ["informer régulièrement le public", "tout arrêter", "ne rien dire", "déménager"], correctAnswer: "informer régulièrement le public" }
    ]
  },
  w21: {
    titleFr: "Une capsule de philosophie", titleJa: "哲学の小話",
    textFr: "Question du jour : sommes-nous vraiment libres de nos choix ? Il n'est pas certain que la liberté totale existe. Je doute, en effet, que nos décisions échappent entièrement à notre éducation et à notre environnement. Pourtant, il serait excessif d'affirmer que nous ne décidons de rien. La vérité se trouve sans doute entre les deux. Penser par soi-même, c'est déjà exercer une part de liberté.",
    textJa: "今日の問い:私たちは自分の選択において本当に自由でしょうか?完全な自由が存在するかどうかは確かではありません。実際、私たちの決定が教育や環境から完全に逃れているとは思えません。しかし、私たちが何も決めていないと断言するのは行き過ぎでしょう。真実はおそらく両者の間にあります。自分で考えることは、すでに自由の一部を行使することなのです。",
    questions: [
      { questionFr: "De quoi doute l'orateur ?", questionJa: "話者が疑っていることは?", options: ["que nos décisions échappent à notre éducation", "que le jour existe", "que la philosophie soit utile", "que l'on parle"], correctAnswer: "que nos décisions échappent à notre éducation" },
      { questionFr: "Que serait-il excessif d'affirmer ?", questionJa: "断言するのは行き過ぎなことは?", options: ["que nous ne décidons de rien", "que nous existons", "qu'il fait jour", "que la liberté compte"], correctAnswer: "que nous ne décidons de rien" },
      { questionFr: "Qu'est-ce qu'exercer une part de liberté ?", questionJa: "自由の一部を行使することとは?", options: ["penser par soi-même", "suivre les autres", "ne rien faire", "obéir"], correctAnswer: "penser par soi-même" }
    ]
  },
  w22: {
    titleFr: "Un récit historique raconté", titleJa: "語られる歴史の物語",
    textFr: "Écoutez cette page d'histoire. Au début du siècle, la ville avait déjà connu une longue période de prospérité. Puis la grande usine ferma, et beaucoup d'habitants durent partir. Ceux qui restèrent avaient tout misé sur cette industrie unique. Avec le recul, les historiens expliquent que cette dépendance avait fragilisé toute la région. Ce passé, aujourd'hui encore, éclaire les choix économiques du présent.",
    textJa: "この歴史の一ページを聞いてください。世紀の初め、その町はすでに長い繁栄の時期を経験していました。その後、大きな工場が閉鎖し、多くの住民が去らなければなりませんでした。残った人々は、この唯一の産業にすべてを賭けていました。後から振り返って、歴史家たちは、この依存が地域全体を脆弱にしていたと説明します。この過去は、今日でも、現在の経済的な選択を照らしています。",
    questions: [
      { questionFr: "Qu'avait connu la ville au début du siècle ?", questionJa: "世紀の初めに町が経験していたことは?", options: ["une longue période de prospérité", "une guerre", "rien", "un festival"], correctAnswer: "une longue période de prospérité" },
      { questionFr: "Qu'avait fragilisé la région selon les historiens ?", questionJa: "歴史家によれば地域を脆弱にしたものは?", options: ["la dépendance à une industrie unique", "le climat", "le tourisme", "les fêtes"], correctAnswer: "la dépendance à une industrie unique" },
      { questionFr: "Que fait ce passé aujourd'hui encore ?", questionJa: "この過去が今日でもすることは?", options: ["il éclaire les choix économiques du présent", "il fait pleuvoir", "il n'a aucun effet", "il divise les familles"], correctAnswer: "il éclaire les choix économiques du présent" }
    ]
  },
  w23: {
    titleFr: "Un conseil de santé", titleJa: "健康アドバイス",
    textFr: "Chers auditeurs, un conseil santé aujourd'hui. Sauf avis contraire de votre médecin, une activité physique régulière reste l'un des meilleurs réflexes. Il ne s'agit que de bouger un peu chaque jour : marcher, monter les escaliers, jardiner. À moins d'une contre-indication précise, ces gestes simples améliorent nettement le bien-être. Bien entendu, chaque cas est particulier, et il vaut toujours mieux demander conseil à un professionnel.",
    textJa: "リスナーの皆様、今日は健康アドバイスです。医師の反対の意見がない限り、定期的な運動は最良の習慣の一つであり続けます。それは毎日少し体を動かすだけのことです:歩く、階段を上る、庭仕事をする。特定の禁忌がない限り、これらの簡単な行動は明らかに健康を改善します。もちろん、それぞれの場合は特別であり、専門家に助言を求める方が常に良いのです。",
    questions: [
      { questionFr: "Quel réflexe est recommandé ?", questionJa: "勧められている習慣は?", options: ["une activité physique régulière", "dormir toute la journée", "ne rien faire", "manger plus"], correctAnswer: "une activité physique régulière" },
      { questionFr: "En quoi consiste ce conseil ?", questionJa: "このアドバイスの内容は?", options: ["bouger un peu chaque jour", "courir un marathon", "rester assis", "arrêter le sport"], correctAnswer: "bouger un peu chaque jour" },
      { questionFr: "Que vaut-il toujours mieux faire ?", questionJa: "常にした方が良いことは?", options: ["demander conseil à un professionnel", "ignorer les médecins", "décider seul", "attendre"], correctAnswer: "demander conseil à un professionnel" }
    ]
  },
  w24: {
    titleFr: "Une table ronde", titleJa: "円卓討論",
    textFr: "Merci de nous rejoindre pour cette table ronde. Notre question : faut-il fixer des limites au progrès ? Une intervenante rappelle qu'il n'est pas certain que toute avancée soit un bien. Un autre nuance : le progrès ne devrait rencontrer de limites que lorsque la dignité humaine est en jeu. À moins qu'un cadre clair ne soit posé, disent-ils, certaines dérives deviennent possibles. Tous s'accordent pourtant sur un point : l'éthique n'est pas un frein, mais une boussole.",
    textJa: "この円卓討論にご参加いただきありがとうございます。私たちの問い:進歩に限界を設けるべきか?ある登壇者は、すべての進歩が善であるかどうかは確かではないと改めて述べます。別の人はニュアンスをつけます:進歩は、人間の尊厳が問われるときにのみ限界に出会うべきだと。明確な枠組みが設けられない限り、彼らは、ある種の逸脱が可能になると言います。しかし、全員が一点で一致します:倫理は歯止めではなく、羅針盤である、と。",
    questions: [
      { questionFr: "Quelle est la question de la table ronde ?", questionJa: "円卓討論の問いは?", options: ["faut-il fixer des limites au progrès", "quel temps fera-t-il", "où déjeuner", "quel prix"], correctAnswer: "faut-il fixer des limites au progrès" },
      { questionFr: "Quand le progrès devrait-il rencontrer des limites ?", questionJa: "進歩が限界に出会うべきときは?", options: ["quand la dignité humaine est en jeu", "jamais", "toujours", "au hasard"], correctAnswer: "quand la dignité humaine est en jeu" },
      { questionFr: "À quoi comparent-ils l'éthique ?", questionJa: "彼らは倫理を何にたとえているか?", options: ["à une boussole", "à un frein", "à un mur", "à une horloge"], correctAnswer: "à une boussole" }
    ]
  },
  w25: {
    titleFr: "Un carnet de voyage", titleJa: "旅日記",
    textFr: "Jour douze de mon voyage. À travers ce séjour, j'ai appris bien plus que la langue. Au sein d'une famille qui m'a accueilli, j'ai découvert des habitudes très différentes des miennes. En dépit de quelques malentendus, nous avons fini par nous comprendre. Mon regard à l'égard de ce pays a complètement changé. Je repars avec le sentiment d'avoir, un peu, élargi mes horizons.",
    textJa: "旅の12日目。この滞在を通して、私は言語以上のものを学びました。私を迎え入れてくれた家族の中で、自分とは非常に異なる習慣を発見しました。いくつかの誤解にもかかわらず、私たちは結局理解し合えるようになりました。この国に対する私の見方は完全に変わりました。少しばかり視野を広げたという感覚とともに、私は帰ります。",
    questions: [
      { questionFr: "Qu'a appris le voyageur à travers ce séjour ?", questionJa: "旅行者がこの滞在を通して学んだことは?", options: ["bien plus que la langue", "seulement la langue", "rien", "à cuisiner"], correctAnswer: "bien plus que la langue" },
      { questionFr: "Qu'a-t-il découvert au sein de la famille ?", questionJa: "家族の中で彼が発見したことは?", options: ["des habitudes très différentes", "sa propre langue", "un travail", "un musée"], correctAnswer: "des habitudes très différentes" },
      { questionFr: "Comment repart-il ?", questionJa: "彼はどんな気持ちで帰るか?", options: ["avec le sentiment d'avoir élargi ses horizons", "déçu", "en colère", "sans rien apprendre"], correctAnswer: "avec le sentiment d'avoir élargi ses horizons" }
    ]
  },
  w26: {
    titleFr: "Une chronique sur les médias", titleJa: "メディアについてのコラム",
    textFr: "Attention à l'information que vous partagez. La publication rapide d'une nouvelle ne garantit pas son exactitude. Il semblerait que certaines rumeurs se répandent plus vite que les faits vérifiés. Avant de relayer une information, prenez le temps d'en identifier la source. Sous prétexte d'informer, certains sites diffusent en réalité de fausses nouvelles. L'esprit critique, exercé avec rigueur, reste votre meilleure protection.",
    textJa: "共有する情報に注意してください。ニュースの迅速な掲載は、その正確さを保証しません。一部の噂は、確認された事実よりも速く広まるようです。情報を広める前に、その情報源を特定する時間を取ってください。情報を伝えるという口実で、一部のサイトは実際には偽ニュースを流しています。厳密に行使される批判的思考が、あなたの最良の保護であり続けます。",
    questions: [
      { questionFr: "Que ne garantit pas la publication rapide ?", questionJa: "迅速な掲載が保証しないものは?", options: ["l'exactitude de la nouvelle", "sa longueur", "son titre", "sa langue"], correctAnswer: "l'exactitude de la nouvelle" },
      { questionFr: "Que faut-il faire avant de relayer une information ?", questionJa: "情報を広める前にすべきことは?", options: ["identifier la source", "la partager vite", "l'ignorer", "la modifier"], correctAnswer: "identifier la source" },
      { questionFr: "Quelle est la meilleure protection ?", questionJa: "最良の保護は?", options: ["l'esprit critique exercé avec rigueur", "la vitesse", "le silence", "la colère"], correctAnswer: "l'esprit critique exercé avec rigueur" }
    ]
  },
  w27: {
    titleFr: "Une lecture commentée", titleJa: "注釈付きの朗読",
    textFr: "Écoutons ce court extrait, puis commentons-le. « La ville dormait, indifférente, sous un ciel de cendre. » Remarquez la métaphore du ciel de cendre, qui installe d'emblée une atmosphère pesante. Le mot « indifférente » personnifie la ville, comme si elle nous tournait le dos. Ce choix stylistique, loin d'être décoratif, prépare le ton mélancolique du récit. Toute la force du texte tient dans ces quelques mots.",
    textJa: "この短い一節を聞いて、それから注釈をつけましょう。「街は無関心に、灰色の空の下で眠っていた。」灰色の空という隠喩に注目してください。それは最初から重苦しい雰囲気を作り出します。「無関心な」という言葉は街を擬人化し、まるで私たちに背を向けているかのようです。この文体上の選択は、装飾的どころか、物語の憂鬱な調子を準備しています。文章のすべての力が、このわずかな言葉に宿っています。",
    questions: [
      { questionFr: "Quelle figure installe une atmosphère pesante ?", questionJa: "重苦しい雰囲気を作り出す技法は?", options: ["la métaphore du ciel de cendre", "une liste", "un chiffre", "une date"], correctAnswer: "la métaphore du ciel de cendre" },
      { questionFr: "Que fait le mot « indifférente » ?", questionJa: "「無関心な」という言葉がすることは?", options: ["il personnifie la ville", "il compte les habitants", "il donne l'heure", "il décrit la météo exacte"], correctAnswer: "il personnifie la ville" },
      { questionFr: "Que prépare ce choix stylistique ?", questionJa: "この文体上の選択が準備するものは?", options: ["le ton mélancolique du récit", "une recette", "une publicité", "un débat"], correctAnswer: "le ton mélancolique du récit" }
    ]
  },
  w28: {
    titleFr: "Un mot de la fin", titleJa: "締めくくりの言葉",
    textFr: "Nous voici au terme de ce parcours. À travers ces semaines, vous avez exploré des sujets variés, du travail à la philosophie, en dépit parfois de la difficulté. Bien que le chemin ait été long, chaque étape a consolidé vos acquis. Ce dont vous pouvez être fiers, c'est d'avoir persévéré. Apprendre une langue, au fond, c'est apprendre à voir le monde autrement. Continuez, à votre rythme : l'essentiel est de ne jamais cesser d'écouter et de lire.",
    textJa: "私たちはこの道のりの終わりに来ました。これらの週を通して、皆さんは仕事から哲学まで、時には困難にもかかわらず、様々なテーマを探求しました。道のりは長かったにもかかわらず、それぞれの段階が皆さんの習得を定着させました。皆さんが誇りに思えるのは、粘り強く続けたことです。言語を学ぶことは、結局、世界を別の形で見ることを学ぶことです。ご自分のペースで続けてください:大切なのは、聞くことと読むことを決してやめないことです。",
    questions: [
      { questionFr: "Qu'avez-vous exploré à travers ces semaines ?", questionJa: "これらの週を通して探求したものは?", options: ["des sujets variés, du travail à la philosophie", "un seul sujet", "rien", "la cuisine"], correctAnswer: "des sujets variés, du travail à la philosophie" },
      { questionFr: "De quoi peut-on être fiers ?", questionJa: "誇りに思えることは?", options: ["d'avoir persévéré", "d'avoir abandonné", "d'être allé vite", "de rien"], correctAnswer: "d'avoir persévéré" },
      { questionFr: "Quel est l'essentiel selon ce mot de la fin ?", questionJa: "この締めくくりの言葉によれば大切なことは?", options: ["ne jamais cesser d'écouter et de lire", "tout arrêter", "oublier", "recommencer à zéro"], correctAnswer: "ne jamais cesser d'écouter et de lire" }
    ]
  }
};

// --------------------------------------------------------
// Production écrite — un sujet guidé par semaine, avec une
// proposition de corrigé à comparer (pas une correction automatique).
// --------------------------------------------------------
const WRITING_PROMPTS = {
  w1: {
    titleFr: "Rédiger un e-mail professionnel", titleJa: "ビジネスメールを書く",
    promptFr: "Écrivez un e-mail à votre responsable pour demander, poliment, à décaler une réunion. Utilisez au moins trois formes de politesse au conditionnel (ex : je voudrais, pourriez-vous, il serait possible de...).",
    promptJa: "上司に会議の延期を丁寧に依頼するメールを書いてください。条件法を使った丁寧な表現を少なくとも3つ使いましょう(例:je voudrais, pourriez-vous, il serait possible de...)。",
    guidanceFr: "Pensez à une formule d'ouverture, l'objet de la demande, une justification, et une formule de politesse pour terminer.",
    guidanceJa: "書き出し、依頼の内容、理由、そして結びの言葉を考えましょう。",
    modelAnswerFr: "Bonjour,\n\nJe me permets de vous écrire au sujet de notre réunion prévue jeudi à 10h. Serait-il possible de la décaler à 14h ? Je voudrais en effet assister à un rendez-vous important ce matin-là. Il serait également utile que nous ajoutions Sophie à l'invitation, car son avis nous aiderait sur ce dossier.\n\nJe reste disponible si vous souhaitez en discuter.\n\nCordialement,\nAlex",
    modelAnswerJa: "こんにちは、\n\n木曜日10時に予定している会議についてご連絡いたします。14時に変更することは可能でしょうか?実は、その朝重要な予定があるためです。また、この案件について彼女の意見が役立つと思いますので、ソフィーを招待に加えることも有益だと思います。\n\nご相談があればいつでもご連絡ください。\n\n敬具、アレックス"
  },
  w2: {
    titleFr: "Donner son avis sur un sujet de société", titleJa: "社会的なテーマについて意見を述べる",
    promptFr: "Rédigez un court paragraphe (5-6 phrases) donnant votre opinion sur l'usage des téléphones à l'école. Utilisez au moins deux expressions d'opinion suivies du subjonctif (je doute que, il est important que...) et un connecteur logique (cependant, néanmoins...).",
    promptJa: "学校での携帯電話の使用について、あなたの意見を5〜6文の短い段落で書いてください。接続法を伴う意見表現(je doute que, il est important queなど)を少なくとも2つ、そして論理的な接続語(cependant, néanmoinsなど)を1つ使いましょう。",
    guidanceFr: "Commencez par annoncer votre position, développez avec un argument, puis nuancez avec un connecteur.",
    guidanceJa: "まず自分の立場を示し、論拠を展開し、接続語でニュアンスを加えましょう。",
    modelAnswerFr: "À mon avis, il est important que les téléphones restent éteints pendant les cours. Je doute en effet qu'ils apportent un vrai bénéfice pédagogique pour la majorité des élèves. Cependant, je pense qu'il serait exagéré de les interdire complètement dans l'établissement, car ils peuvent être utiles pour certaines recherches. Il faudrait donc trouver un compromis raisonnable.",
    modelAnswerJa: "私の意見では、授業中は携帯電話の電源を切っておくことが重要です。実際、それが大多数の生徒にとって本当の教育的利益をもたらすとは思えません。しかし、校内で完全に禁止するのは行き過ぎだと思います。一部の調べ物には役立つことがあるからです。したがって、合理的な妥協点を見つける必要があるでしょう。"
  },
  w3: {
    titleFr: "Raconter un souvenir de voyage", titleJa: "旅の思い出を語る",
    promptFr: "Racontez un souvenir de voyage (réel ou imaginaire) en 5-6 phrases. Utilisez au moins un plus-que-parfait pour exprimer une action antérieure, et l'imparfait pour décrire le contexte.",
    promptJa: "旅の思い出(実際のものでも想像でも)を5〜6文で語ってください。過去の中でさらに前の出来事を表す大過去を少なくとも1つ、そして背景を描写する半過去を使いましょう。",
    guidanceFr: "Décrivez d'abord le contexte (imparfait), puis un événement inattendu (passé composé), puis expliquez ce qui l'avait causé (plus-que-parfait).",
    guidanceJa: "まず背景(半過去)を描写し、次に予期しない出来事(複合過去)、そしてその原因(大過去)を説明しましょう。",
    modelAnswerFr: "L'année dernière, je voyageais seul en Grèce. Un soir, je suis arrivé dans un petit village où tout semblait fermé. J'avais pourtant réservé une chambre par téléphone la veille, mais l'auberge avait changé d'adresse sans m'en informer. Heureusement, un habitant m'a aidé à retrouver le nouvel emplacement. Ce petit incident reste, aujourd'hui encore, un souvenir amusant de ce voyage.",
    modelAnswerJa: "去年、私はギリシャを一人で旅していた。ある晩、すべてが閉まっているように見える小さな村に到着した。前日に電話で部屋を予約していたのだが、宿は私に知らせることなく場所を変えていた。幸い、住民の一人が新しい場所を見つけるのを手伝ってくれた。この小さな出来事は、今でもこの旅の楽しい思い出として残っている。"
  },
  w4: {
    titleFr: "Décrire une mesure écologique (voix passive)", titleJa: "環境対策を説明する(受動態)",
    promptFr: "Décrivez, en 4-5 phrases, une mesure écologique mise en place dans votre ville ou votre entreprise (réelle ou imaginée). Utilisez au moins trois phrases à la voix passive.",
    promptJa: "あなたの街や会社(実際または想像)で導入された環境対策を4〜5文で説明してください。受動態の文を少なくとも3つ使いましょう。",
    guidanceFr: "Pensez au recyclage, aux transports, à l'énergie... Qui a mis en place la mesure ? Est-elle obligatoire ?",
    guidanceJa: "リサイクル、交通、エネルギーなどを考えてみましょう。誰がその対策を導入したのか?それは義務なのか?",
    modelAnswerFr: "Dans mon entreprise, une nouvelle politique environnementale a été mise en place l'année dernière. Le papier est désormais recyclé systématiquement, et les déplacements en avion sont limités aux cas nécessaires. Une pétition avait même été signée par la majorité des employés pour demander ces changements. Grâce à ces mesures, l'empreinte carbone de l'entreprise a été réduite de vingt pour cent.",
    modelAnswerJa: "私の会社では、昨年新しい環境政策が導入されました。紙は今では体系的にリサイクルされ、飛行機での移動は必要な場合に限定されています。これらの変化を求めて、社員の大多数によって請願書が署名されたほどでした。これらの対策のおかげで、会社のカーボンフットプリントは20%削減されました。"
  },
  w5: {
    titleFr: "Présenter une technologie (pronoms relatifs)", titleJa: "テクノロジーを紹介する(関係代名詞)",
    promptFr: "Présentez une technologie que vous utilisez souvent, en 4-5 phrases. Utilisez au moins deux pronoms relatifs composés (ce qui, ce que, ce dont, auquel...).",
    promptJa: "よく使うテクノロジーを4〜5文で紹介してください。複合関係代名詞(ce qui, ce que, ce dont, auquelなど)を少なくとも2つ使いましょう。",
    guidanceFr: "Qu'est-ce que cette technologie ? Qu'est-ce qui vous plaît ? De quoi avez-vous besoin pour l'utiliser ?",
    guidanceJa: "そのテクノロジーとは何か?何が気に入っているか?使うために何が必要か?",
    modelAnswerFr: "L'application que j'utilise le plus souvent est un assistant de traduction. Ce qui me plaît le plus, c'est la rapidité avec laquelle elle propose des phrases naturelles. C'est exactement ce dont j'avais besoin pour progresser en français. Le seul défaut auquel je pense parfois, c'est qu'elle ne comprend pas toujours les expressions familières.",
    modelAnswerJa: "私が最もよく使うアプリは翻訳アシスタントです。最も気に入っているのは、自然な文を提案する速さです。それはまさに私がフランス語を伸ばすために必要だったものです。時々思う唯一の欠点は、それがくだけた表現を常に理解しないことです。"
  },
  w6: {
    titleFr: "Rapporter une conversation (discours indirect)", titleJa: "会話を伝える(間接話法)",
    promptFr: "Rapportez une courte conversation imaginaire avec un médecin, en 4-5 phrases, en utilisant le discours indirect (il/elle m'a dit que, il/elle m'a demandé si...).",
    promptJa: "医者との短い想像上の会話を、間接話法(il/elle m'a dit que, il/elle m'a demandé siなど)を使って4〜5文で伝えてください。",
    guidanceFr: "Pensez à varier les verbes introducteurs : dire, demander, expliquer, conseiller.",
    guidanceJa: "導入動詞を変えてみましょう:dire, demander, expliquer, conseiller。",
    modelAnswerFr: "Le médecin m'a demandé depuis quand je me sentais fatigué. Je lui ai répondu que cela durait depuis plusieurs semaines. Il m'a expliqué que je devrais mieux gérer mon stress, et il m'a conseillé de faire une pause régulièrement. Il a ajouté qu'il valait mieux prévenir un burn-out que le traiter plus tard.",
    modelAnswerJa: "医者は私にいつから疲れを感じているか尋ねました。私は数週間続いていると答えました。彼は私にストレスをよりよく管理すべきだと説明し、定期的に休憩を取るよう勧めました。彼は、後で治療するより燃え尽き症候群を予防する方が良いと付け加えました。"
  },
  w7: {
    titleFr: "Décrire une œuvre d'art (gérondif)", titleJa: "芸術作品を説明する(ジェロンディフ)",
    promptFr: "Décrivez une œuvre d'art (tableau, film, livre) que vous aimez, en 4-5 phrases. Utilisez au moins deux gérondifs (en + participe présent).",
    promptJa: "好きな芸術作品(絵画、映画、本)を4〜5文で説明してください。ジェロンディフ(en + 現在分詞)を少なくとも2つ使いましょう。",
    guidanceFr: "Pensez à la manière dont l'œuvre a été créée, ou à ce que vous faites en la regardant/lisant.",
    guidanceJa: "作品がどのように作られたか、またそれを見ながら/読みながら何をするかを考えましょう。",
    modelAnswerFr: "J'aime beaucoup ce tableau, peint en travaillant directement en extérieur. En observant les couleurs, on comprend mieux comment la lumière a influencé l'artiste. C'est en le regardant plusieurs fois que j'ai fini par remarquer tous les détails. Cette œuvre, en jouant avec la lumière, crée une atmosphère saisissante.",
    modelAnswerJa: "私はこの絵画がとても好きです。屋外で直接描かれたものです。色を観察することで、光が画家にどのように影響を与えたかがよりよく分かります。何度も見ることで、すべての細部に気づくようになりました。この作品は光を用いることで、印象的な雰囲気を作り出しています。"
  },
  w8: {
    titleFr: "Résumer une actualité (futur antérieur)", titleJa: "ニュースを要約する(前未来)",
    promptFr: "Résumez une actualité récente (réelle ou imaginée) en 4-5 phrases. Utilisez au moins un futur antérieur et un subjonctif passé.",
    promptJa: "最近のニュース(実際または想像)を4〜5文で要約してください。前未来と接続法過去をそれぞれ少なくとも1つ使いましょう。",
    guidanceFr: "Pensez à une loi, une élection ou une décision importante. Qu'est-ce qui se sera passé avant un certain moment ? Qu'est-ce qui est regrettable ou heureux ?",
    guidanceJa: "法律、選挙、重要な決定を考えてみましょう。ある時点までに何が完了しているでしょうか?何が残念、または嬉しいことでしょうか?",
    modelAnswerFr: "Dès que la nouvelle loi aura été votée, les entreprises devront revoir leurs pratiques concernant les données personnelles. Je suis content que le gouvernement ait pris cette décision, car la protection des citoyens me semble essentielle. Il est toutefois regrettable que ce changement n'ait pas été proposé plus tôt.",
    modelAnswerJa: "新しい法律が採決されるとすぐに、企業は個人データに関する慣行を見直さなければなりません。市民の保護は不可欠だと思うので、政府がこの決定を下したことを嬉しく思います。しかし、この変化がもっと早く提案されなかったことは残念です。"
  },
  bonus_email: {
    titleFr: "Bonus — Répondre à une réclamation client", titleJa: "ボーナス — 顧客からの苦情に返信する",
    promptFr: "Un client se plaint d'un retard de livraison. Rédigez une réponse professionnelle en 5-6 phrases, en vous excusant et en proposant une solution, avec au moins deux formes de politesse au conditionnel.",
    promptJa: "配送の遅れについて顧客が苦情を言っています。謝罪し、解決策を提案するプロフェッショナルな返信を5〜6文で書いてください。条件法を使った丁寧な表現を少なくとも2つ使いましょう。",
    guidanceFr: "Structure : excuse, explication brève, solution concrète, formule de politesse finale.",
    guidanceJa: "構成:謝罪、簡単な説明、具体的な解決策、最後の丁寧な言葉。",
    modelAnswerFr: "Madame, Monsieur,\n\nNous vous prions de nous excuser pour le retard de votre commande. Celui-ci est dû à un problème logistique exceptionnel. Nous voudrions vous proposer un remboursement des frais de livraison, ainsi qu'une réduction de 10 % sur votre prochaine commande. Il serait également possible de suivre votre colis en temps réel via ce lien.\n\nNous restons à votre disposition pour toute question.\n\nCordialement",
    modelAnswerJa: "お客様、\n\nご注文の遅延についてお詫び申し上げます。これは例外的な物流上の問題によるものです。配送料の返金と、次回のご注文における10%の割引をご提案させていただきたいと思います。また、こちらのリンクからリアルタイムで荷物を追跡することも可能です。\n\nご質問がございましたらいつでもご連絡ください。\n\n敬具"
  },
  w9: {
    titleFr: "Réécrire en style journalistique", titleJa: "報道の文体で書き直す",
    promptFr: "Transformez ces deux phrases en titres de presse concis grâce à la nominalisation : « Le gouvernement a annoncé une réforme » et « Les prix ont augmenté rapidement ». Puis rédigez un court chapeau de 3-4 phrases présentant l'information.",
    promptJa: "名詞化を使って、次の2文を簡潔な報道の見出しに変えてください:「Le gouvernement a annoncé une réforme」「Les prix ont augmenté rapidement」。次に、その情報を提示する3〜4文の短いリード文を書いてください。",
    guidanceFr: "Pour le titre, transformez le verbe en nom (annoncer → annonce). Le chapeau répond aux questions : qui, quoi, quand, pourquoi.",
    guidanceJa: "見出しでは動詞を名詞にします(annoncer → annonce)。リード文は、誰が、何を、いつ、なぜに答えます。",
    modelAnswerFr: "Titres : « Annonce d'une réforme par le gouvernement » ; « Hausse rapide des prix ».\n\nLe gouvernement a présenté hier une réforme attendue depuis plusieurs mois. Cette annonce intervient dans un contexte de hausse rapide des prix, qui inquiète de nombreux ménages. Selon plusieurs sources, le texte sera examiné au Parlement avant l'été. Les réactions, déjà nombreuses, s'annoncent contrastées.",
    modelAnswerJa: "見出し:「政府による改革の発表」「価格の急速な上昇」。\n\n政府は昨日、数ヶ月前から待たれていた改革を発表した。この発表は、多くの家庭を不安にさせている価格の急速な上昇という文脈の中で行われた。複数の情報源によれば、その法文は夏前に議会で審議される。すでに多くの反応があり、意見は分かれる見込みである。"
  },
  w10: {
    titleFr: "Argumenter avec concession", titleJa: "譲歩を使って論じる",
    promptFr: "Rédigez un paragraphe (5-6 phrases) répondant à la question : « Faut-il limiter la voiture en ville ? » Utilisez au moins une concession (bien que / quoique + subjonctif) et un connecteur d'opposition (néanmoins, en revanche).",
    promptJa: "「都市部で車を制限すべきか?」という問いに答える段落(5〜6文)を書いてください。譲歩(bien que / quoique + 接続法)を少なくとも1つ、そして対立の接続語(néanmoins, en revanche)を使いましょう。",
    guidanceFr: "Reconnaissez d'abord l'argument adverse (concession), puis introduisez votre position avec un connecteur d'opposition.",
    guidanceJa: "まず反対の論拠を認め(譲歩)、次に対立の接続語で自分の立場を導入しましょう。",
    modelAnswerFr: "Bien que la voiture individuelle offre une réelle liberté de déplacement, son usage massif pose de graves problèmes en ville. La pollution et les embouteillages nuisent à la qualité de vie ; néanmoins, il serait injuste de pénaliser ceux qui n'ont pas d'alternative. Quoique les transports en commun se soient améliorés, ils restent insuffisants dans certaines zones. En revanche, développer les pistes cyclables et les lignes de bus me paraît une solution plus équitable. Il ne s'agit donc pas d'interdire, mais d'offrir de vraies alternatives.",
    modelAnswerJa: "自家用車は本当の移動の自由を提供するにもかかわらず、その大量の使用は都市部で深刻な問題を引き起こす。汚染と渋滞は生活の質を損なう。それでも、代替手段のない人々を罰するのは不公平だろう。公共交通機関は改善されたとはいえ、一部の地域では依然として不十分である。一方で、自転車道やバス路線を発展させることは、より公平な解決策だと私には思える。したがって、禁止するのではなく、本当の代替手段を提供することが問題なのである。"
  },
  w11: {
    titleFr: "Rédiger un court discours persuasif", titleJa: "短い説得の演説を書く",
    promptFr: "Rédigez un court discours (5-6 phrases) pour convaincre votre quartier de participer à un projet commun (jardin partagé, nettoyage, fête). Utilisez au moins une mise en relief (c'est... qui / ce que... c'est) et une question rhétorique.",
    promptJa: "共同プロジェクト(共同菜園、清掃、お祭り)への参加を近所の人に呼びかける短い演説(5〜6文)を書いてください。強調構文(c'est... qui / ce que... c'est)を少なくとも1つ、そして修辞疑問を使いましょう。",
    guidanceFr: "Interpellez l'auditoire, mettez en valeur l'idée clé par une tournure emphatique, terminez par un appel à l'action.",
    guidanceJa: "聴衆に呼びかけ、強調構文で核心の考えを際立たせ、行動への呼びかけで締めくくりましょう。",
    modelAnswerFr: "Chers voisins, qu'attendons-nous pour agir ensemble ? Ce dont notre quartier a besoin, c'est d'un lieu qui nous rassemble. C'est ce jardin partagé qui pourra devenir ce point de rencontre. Imaginez : des légumes cultivés par tous, des moments d'échange, des sourires retrouvés. N'est-ce pas là ce qui donne du sens à la vie de quartier ? Rejoignez-nous : ensemble, nous pouvons faire de cette idée une réalité.",
    modelAnswerJa: "親愛なる隣人の皆さん、共に行動するのを何を待っているのでしょうか?私たちの地区に必要なのは、私たちを集める場所です。その集いの場になり得るのは、この共同菜園です。想像してください:みんなで育てる野菜、交流の時間、取り戻された笑顔を。それこそが地区の生活に意味を与えるものではないでしょうか?私たちに加わってください:共に、この考えを現実にできるのです。"
  },
  w12: {
    titleFr: "Synthèse du trimestre", titleJa: "四半期の総括",
    promptFr: "Rédigez une synthèse (6-8 phrases) résumant ce que vous avez appris ce trimestre sur le style journalistique, l'argumentation et la persuasion. Utilisez la nominalisation, une concession et une mise en relief.",
    promptJa: "報道の文体、論証、説得についてこの四半期に学んだことをまとめる総括(6〜8文)を書いてください。名詞化、譲歩、強調構文を使いましょう。",
    guidanceFr: "Organisez votre synthèse en trois temps (style, argumentation, persuasion) et concluez par ce que vous en retenez.",
    guidanceJa: "総括を3つの段階(文体、論証、説得)に構成し、そこから学んだことで締めくくりましょう。",
    modelAnswerFr: "Ce trimestre m'a permis de mieux comprendre la fabrique de l'information et du discours. La découverte de la nominalisation, par exemple, a éclairé la construction des titres de presse. Bien que ces procédés rendent l'information plus dense, ils exigent un lecteur attentif. Ce que j'ai surtout appris, c'est à argumenter avec nuance, en reconnaissant les objections plutôt qu'en les ignorant. La concession, notamment, s'est révélée un outil précieux. Enfin, l'étude de la persuasion m'a montré que convaincre n'est pas manipuler : c'est éclairer. C'est cette rigueur, au fond, que je retiendrai le plus.",
    modelAnswerJa: "この四半期は、情報と言説の作られ方をよりよく理解させてくれた。例えば名詞化の発見は、報道の見出しの構成を明らかにした。これらの手法は情報をより濃密にするにもかかわらず、注意深い読者を要求する。私が特に学んだのは、異議を無視するのではなく認めながら、ニュアンスをもって論じることである。とりわけ譲歩は、貴重な道具であることが分かった。最後に、説得の研究は、納得させることは操作することではなく、明らかにすることだと示してくれた。結局、私が最も心に留めるのは、この厳密さである。"
  },
  w13: {
    titleFr: "Reformuler dans trois registres", titleJa: "3つのレジスターで言い換える",
    promptFr: "Écrivez le même message — annoncer un léger retard à un rendez-vous — dans trois registres différents : familier (à un ami), courant (à un collègue) et soutenu (à un supérieur). Une à deux phrases par registre.",
    promptJa: "同じメッセージ — 約束に少し遅れることを伝える — を3つの異なるレジスターで書いてください:くだけた(友人へ)、標準的(同僚へ)、格式ある(上司へ)。各レジスター1〜2文で。",
    guidanceFr: "Faites varier le vocabulaire, la syntaxe et les formules de politesse selon le destinataire.",
    guidanceJa: "受け手に応じて、語彙、構文、丁寧な決まり文句を変化させましょう。",
    modelAnswerFr: "Familier : « Salut ! Désolé, je vais avoir un peu de retard, à tout de suite ! »\n\nCourant : « Bonjour, je vous préviens que j'aurai quelques minutes de retard. À tout à l'heure. »\n\nSoutenu : « Bonjour, je me permets de vous informer que je serais susceptible d'arriver avec un léger retard. Je vous prie de bien vouloir m'en excuser. »",
    modelAnswerJa: "くだけた:「やあ!ごめん、ちょっと遅れる、じゃあまた後で!」\n\n標準的:「こんにちは、数分遅れることをお知らせします。また後ほど。」\n\n格式ある:「こんにちは、少し遅れて到着する可能性があることをお知らせいたします。何卒ご容赦くださいますようお願い申し上げます。」"
  },
  w14: {
    titleFr: "Expliquer un enjeu scientifique", titleJa: "科学的な課題を説明する",
    promptFr: "Rédigez un paragraphe (5-6 phrases) expliquant un enjeu scientifique de votre choix (sommeil, alimentation, climat...). Utilisez au moins deux expressions de cause/conséquence (étant donné que, si bien que, de sorte que).",
    promptJa: "選んだ科学的な課題(睡眠、食事、気候など)を説明する段落(5〜6文)を書いてください。原因・結果の表現(étant donné que, si bien que, de sorte que)を少なくとも2つ使いましょう。",
    guidanceFr: "Présentez le phénomène, expliquez sa cause, puis sa conséquence, en restant nuancé (il semblerait que...).",
    guidanceJa: "現象を提示し、その原因、次にその結果を説明し、ニュアンスを保ちましょう(il semblerait que...)。",
    modelAnswerFr: "Le manque de sommeil est devenu un problème de santé publique. Étant donné que nos rythmes de vie s'accélèrent, de nombreuses personnes dorment moins de six heures par nuit. Ce déficit s'accumule, si bien que la fatigue chronique s'installe peu à peu. Il semblerait, par ailleurs, que la qualité du sommeil compte autant que sa durée. Les écrans, utilisés tard le soir, perturbent l'endormissement, de sorte qu'il est conseillé de les éviter avant de se coucher. Mieux dormir est donc autant une question d'habitudes que de temps.",
    modelAnswerJa: "睡眠不足は公衆衛生の問題となった。私たちの生活リズムが加速していることを考えると、多くの人が一晩に6時間未満しか眠っていない。この不足は蓄積し、その結果、慢性的な疲労が少しずつ定着する。さらに、睡眠の質はその長さと同じくらい重要であるようだ。夜遅くに使われる画面は寝つきを妨げるので、寝る前には避けることが勧められる。したがって、よりよく眠ることは、時間と同じくらい習慣の問題なのである。"
  },
  w15: {
    titleFr: "Imaginer un scénario économique", titleJa: "経済シナリオを想像する",
    promptFr: "Rédigez un paragraphe (4-5 phrases) évoquant une décision économique passée et ce qui aurait pu se passer autrement. Utilisez au moins deux fois le conditionnel passé (si + plus-que-parfait, conditionnel passé).",
    promptJa: "過去の経済的な決定と、別の形で起こり得たことを述べる段落(4〜5文)を書いてください。条件法過去(si + 大過去、条件法過去)を少なくとも2回使いましょう。",
    guidanceFr: "Décrivez la situation réelle, puis l'hypothèse non réalisée avec « si + plus-que-parfait, conditionnel passé ».",
    guidanceJa: "実際の状況を描写し、次に「si + 大過去、条件法過去」で実現しなかった仮定を述べましょう。",
    modelAnswerFr: "L'an dernier, l'entreprise a tardé à investir dans de nouveaux équipements. Si elle avait pris cette décision plus tôt, elle aurait sans doute évité une partie de ses difficultés. De même, si les responsables avaient mieux anticipé la hausse des prix, ils auraient pu protéger leurs marges. Avec le recul, chacun reconnaît que ces choix, pourtant prudents sur le moment, se sont révélés coûteux. Cette expérience servira, espérons-le, de leçon pour l'avenir.",
    modelAnswerJa: "昨年、その会社は新しい設備への投資が遅れた。もっと早くこの決定を下していたら、おそらく困難の一部を避けられただろう。同様に、責任者たちが価格の上昇をよりよく予測していたら、利益率を守れただろう。後から振り返って、その時は慎重だったこれらの選択が、結局は高くついたと誰もが認めている。この経験が、願わくば、将来への教訓となるだろう。"
  },
  w16: {
    titleFr: "Compte rendu du mois", titleJa: "月間レポート",
    promptFr: "Rédigez un compte rendu (6-8 phrases) synthétisant les thèmes du mois (registres, sciences, économie). Restez objectif et structuré ; utilisez la cause/conséquence et au moins un conditionnel passé.",
    promptJa: "今月のテーマ(レジスター、科学、経済)をまとめるレポート(6〜8文)を書いてください。客観的で構成されたものにし、原因・結果と少なくとも1つの条件法過去を使いましょう。",
    guidanceFr: "Introduisez le sujet, développez chaque thème brièvement, puis concluez sur un lien commun.",
    guidanceJa: "テーマを導入し、各テーマを簡潔に展開し、共通の関連性で締めくくりましょう。",
    modelAnswerFr: "Ce mois a mis en lumière la manière dont nous communiquons une information complexe. En matière de langue, nous avons vu que le registre choisi modifie profondément la portée d'un message. Étant donné que la communication s'accélère, savoir adapter son ton est devenu essentiel. Les thèmes scientifiques et économiques ont montré, quant à eux, la difficulté de vulgariser sans trahir. Si les acteurs concernés avaient toujours privilégié la clarté, bien des malentendus auraient été évités. En définitive, un fil relie ces sujets : la recherche d'un équilibre entre précision et accessibilité.",
    modelAnswerJa: "今月は、複雑な情報をどう伝えるかを浮き彫りにした。言語に関しては、選ばれたレジスターがメッセージの影響力を深く変えることを見た。コミュニケーションが加速していることを考えると、口調を調整する術を知ることが不可欠になった。科学的・経済的なテーマは、裏切ることなく分かりやすくすることの難しさを示した。関係者が常に明確さを優先していたら、多くの誤解が避けられただろう。結局、これらのテーマを結ぶ一本の糸がある:精密さと分かりやすさの間の均衡の追求である。"
  },
  w17: {
    titleFr: "Débattre d'une mesure écologique", titleJa: "環境対策について議論する",
    promptFr: "Rédigez un paragraphe (5-6 phrases) donnant votre avis sur une mesure écologique locale (tri obligatoire, zone sans voiture...). Utilisez au moins une concession (bien que / quoique + subjonctif) et le gérondif de concession (tout en + participe présent).",
    promptJa: "地域の環境対策(分別義務、車両禁止区域など)についての意見を述べる段落(5〜6文)を書いてください。譲歩(bien que / quoique + 接続法)と譲歩の現在分詞(tout en + 現在分詞)を少なくとも1つずつ使いましょう。",
    guidanceFr: "Reconnaissez la contrainte, tout en soulignant le bénéfice collectif, puis nuancez avec « malgré tout ».",
    guidanceJa: "制約を認めつつ、集団的な利益を強調し、次に「malgré tout」でニュアンスをつけましょう。",
    modelAnswerFr: "Bien que le tri obligatoire des déchets demande un effort d'organisation, il me semble tout à fait justifié. Tout en reconnaissant la contrainte qu'il représente au quotidien, je pense qu'il s'agit d'un geste essentiel pour l'avenir. Quoique certains habitants s'en plaignent, la plupart s'y habituent rapidement. Malgré tout, la mesure ne suffira pas seule : elle devrait s'accompagner d'une vraie politique de réduction des emballages. C'est en combinant ces efforts que la commune obtiendra des résultats durables.",
    modelAnswerJa: "ゴミの分別義務は組織的な努力を必要とするにもかかわらず、私には完全に正当だと思える。それが日常においてもたらす制約を認めつつも、それは未来のために不可欠な行動だと考える。一部の住民は不満を言うとはいえ、ほとんどはすぐに慣れる。それでも、この対策だけでは十分ではないだろう:包装削減の本当の政策を伴うべきである。これらの努力を組み合わせることによって、自治体は持続的な結果を得るだろう。"
  },
  w18: {
    titleFr: "Rapporter une déclaration", titleJa: "発言を報告する",
    promptFr: "Un responsable a dit : « Je présenterai la réforme au Parlement et je maintiendrai mes engagements. » Rapportez ces propos au discours indirect passé (Il a déclaré que...), puis ajoutez 2-3 phrases de contexte. Respectez la concordance des temps.",
    promptJa: "ある責任者が言いました:「私は改革を議会に提出し、約束を守ります。」この発言を過去の間接話法(Il a déclaré que...)で報告し、次に2〜3文の文脈を加えてください。時制の一致を守りましょう。",
    guidanceFr: "Au passé, le futur « je présenterai » devient « il présenterait ». Adaptez aussi les pronoms.",
    guidanceJa: "過去では、未来「je présenterai」は「il présenterait」になります。代名詞も調整しましょう。",
    modelAnswerFr: "Lors de la conférence de presse, le responsable a déclaré qu'il présenterait la réforme au Parlement et qu'il maintiendrait ses engagements. Il a ajouté que le texte serait examiné avant l'été. Selon plusieurs journalistes, cette annonce visait à rassurer une partie de l'opinion. L'opposition, quant à elle, a répondu qu'elle demanderait un débat approfondi.",
    modelAnswerJa: "記者会見の際、責任者は、改革を議会に提出し、約束を守ると宣言した。彼は、その法文が夏前に審議されると付け加えた。複数の記者によれば、この発表は世論の一部を安心させることを狙っていた。反対派はというと、掘り下げた議論を要求すると答えた。"
  },
  w19: {
    titleFr: "Commenter une œuvre d'art", titleJa: "芸術作品について論評する",
    promptFr: "Décrivez une œuvre d'art (réelle ou imaginée) en 5-6 phrases. Utilisez au moins un pronom relatif composé (ce à quoi, ce dont, ce sur quoi) et un « préposition + lequel/laquelle ».",
    promptJa: "芸術作品(実際または想像)を5〜6文で描写してください。複合関係代名詞(ce à quoi, ce dont, ce sur quoi)と「前置詞 + lequel/laquelle」を少なくとも1つずつ使いましょう。",
    guidanceFr: "Présentez l'œuvre, ce qu'elle exprime, et l'émotion sur laquelle repose son impact.",
    guidanceJa: "作品、それが表すもの、そしてその影響力が基づく感情を提示しましょう。",
    modelAnswerFr: "Cette toile, devant laquelle je me suis longtemps arrêté, représente une ville sous la pluie. Ce à quoi l'artiste tient, c'est manifestement la lumière plutôt que le détail. Ce dont il est question, au fond, c'est de la solitude urbaine. Les reflets sur lesquels le regard glisse créent une atmosphère mélancolique. L'émotion sur laquelle repose toute l'œuvre naît de ce contraste entre la foule et l'isolement. C'est une image simple, mais dont la portée me semble universelle.",
    modelAnswerJa: "私が長く足を止めたこの絵画は、雨の中の街を表している。芸術家が大切にしているのは、明らかに細部よりも光である。結局、話題になっているのは都会の孤独である。視線が滑る反射は、憂鬱な雰囲気を作り出す。作品全体が基づく感情は、群衆と孤立との対比から生まれる。それは単純な絵だが、その意義は普遍的だと私には思える。"
  },
  w20: {
    titleFr: "Synthèse du mois 5", titleJa: "5ヶ月目の総括",
    promptFr: "Rédigez une synthèse (6-8 phrases) sur les thèmes du mois (environnement, politique, arts). Combinez concession, discours rapporté et un pronom relatif composé.",
    promptJa: "今月のテーマ(環境、政治、芸術)についての総括(6〜8文)を書いてください。譲歩、間接話法、複合関係代名詞を組み合わせましょう。",
    guidanceFr: "Reliez les trois thèmes par une idée commune : la recherche du compromis et du dialogue.",
    guidanceJa: "3つのテーマを共通の考えで結びましょう:妥協と対話の追求。",
    modelAnswerFr: "Ce mois a exploré des domaines variés, mais reliés par une même exigence : celle du dialogue. Bien que les questions environnementales suscitent des tensions, elles appellent à des compromis équilibrés. En politique, nous avons appris à rapporter fidèlement des propos ; un élu, par exemple, a déclaré qu'il tiendrait compte de l'avis des habitants. Ce à quoi ces débats nous invitent, c'est à écouter avant de trancher. Les arts, enfin, nous ont rappelé que ce dont une œuvre témoigne dépasse souvent son sujet apparent. Tout en gardant un esprit critique, j'ai compris que nuancer n'est pas hésiter, mais penser avec justesse.",
    modelAnswerJa: "今月は様々な領域を探求したが、それらは同じ要請、すなわち対話の要請によって結ばれていた。環境問題は緊張を引き起こすにもかかわらず、バランスの取れた妥協を求める。政治では、発言を忠実に報告することを学んだ。例えば、ある議員は住民の意見を考慮すると宣言した。これらの議論が私たちに促すのは、決断する前に耳を傾けることである。最後に芸術は、作品が証しするものがしばしばその表面的な主題を超えることを思い起こさせた。批判的な精神を保ちながら、私は、ニュアンスをつけることは躊躇することではなく、的確に考えることだと理解した。"
  },
  w21: {
    titleFr: "Argumenter sur une question philosophique", titleJa: "哲学的な問いについて論じる",
    promptFr: "Rédigez un paragraphe (5-6 phrases) répondant à : « Sommes-nous vraiment libres de nos choix ? » Utilisez le subjonctif du doute (il n'est pas certain que, je doute que) et au moins un subjonctif passé.",
    promptJa: "「私たちは自分の選択において本当に自由か?」に答える段落(5〜6文)を書いてください。疑いの接続法(il n'est pas certain que, je doute que)と少なくとも1つの接続法過去を使いましょう。",
    guidanceFr: "Posez la thèse, nuancez avec le doute, reconnaissez une part de liberté, puis concluez.",
    guidanceJa: "主張を立て、疑いでニュアンスをつけ、自由の一部を認め、締めくくりましょう。",
    modelAnswerFr: "La question de la liberté est plus complexe qu'elle n'y paraît. Il n'est pas certain que nos choix échappent entièrement à notre éducation et à notre milieu. Je doute même qu'une liberté totale ait jamais existé pour qui que ce soit. Pourtant, il serait excessif d'affirmer que nous ne décidons de rien. Bien que nos décisions soient influencées, le fait de nous interroger prouve déjà une part d'autonomie. Penser par soi-même, c'est peut-être là que commence la vraie liberté.",
    modelAnswerJa: "自由の問いは見かけよりも複雑である。私たちの選択が教育や環境から完全に逃れているかどうかは確かではない。誰にとっても完全な自由がかつて存在したことがあるのかさえ疑わしい。しかし、私たちが何も決めていないと断言するのは行き過ぎだろう。私たちの決定が影響を受けているにもかかわらず、自問するという事実こそがすでに自律性の一部を証明している。自分で考えること、そこにこそ本当の自由が始まるのかもしれない。"
  },
  w22: {
    titleFr: "Raconter un événement historique", titleJa: "歴史的な出来事を語る",
    promptFr: "Racontez un événement historique (réel ou imaginé) en 5-6 phrases, comme dans un récit. Utilisez le plus-que-parfait pour marquer l'antériorité et un présent de vérité générale pour la portée actuelle.",
    promptJa: "歴史的な出来事(実際または想像)を、物語のように5〜6文で語ってください。先行性を示す大過去と、現在の意義を表す一般的真実の現在を使いましょう。",
    guidanceFr: "Situez le contexte, rappelez ce qui s'était passé avant (plus-que-parfait), puis reliez au présent.",
    guidanceJa: "文脈を設定し、その前に起こっていたこと(大過去)を述べ、次に現在と結びつけましょう。",
    modelAnswerFr: "Au début du siècle dernier, une petite ville industrielle connut un essor remarquable. Les usines avaient attiré des milliers de travailleurs venus de toute la région. Mais quand la crise éclata, beaucoup se retrouvèrent sans emploi, car ils avaient tout misé sur une seule industrie. Ce bouleversement transforma durablement le paysage social. Aujourd'hui encore, cet épisode nous rappelle qu'une économie trop dépendante reste fragile. L'histoire, en somme, éclaire souvent les choix du présent.",
    modelAnswerJa: "前世紀の初め、ある小さな工業都市が目覚ましい発展を遂げた。工場は地域全体から来た何千人もの労働者を引き寄せていた。しかし危機が勃発したとき、多くの人が職を失った。彼らは唯一の産業にすべてを賭けていたからである。この激変は社会の姿を持続的に変えた。今日でも、この出来事は、あまりに依存した経済が脆弱であり続けることを思い起こさせる。要するに、歴史はしばしば現在の選択を照らすのである。"
  },
  w23: {
    titleFr: "Débattre d'une question de santé", titleJa: "健康の問題について議論する",
    promptFr: "Rédigez un paragraphe (5-6 phrases) sur une question de santé ou de bioéthique. Utilisez la restriction (ne... que, sauf que) et l'exception (à moins que + subjonctif).",
    promptJa: "健康または生命倫理の問題についての段落(5〜6文)を書いてください。制限(ne...que, sauf que)と例外(à moins que + 接続法)を使いましょう。",
    guidanceFr: "Présentez le progrès, posez ses limites, puis nuancez avec une exception encadrée.",
    guidanceJa: "進歩を提示し、その限界を示し、次に規制された例外でニュアンスをつけましょう。",
    modelAnswerFr: "Les avancées médicales suscitent de grands espoirs, mais elles n'ont de valeur que si elles respectent la dignité du patient. Un traitement expérimental ne devrait être proposé qu'après l'accord d'un comité d'éthique. Il est prometteur, sauf qu'il reste souvent coûteux et difficile d'accès. À moins qu'un cadre clair ne l'encadre, la recherche pourrait ouvrir des dérives. C'est pourquoi l'éthique ne freine pas le progrès : elle en garantit le sens.",
    modelAnswerJa: "医学的進歩は大きな希望を引き起こすが、それは患者の尊厳を尊重する場合にしか価値がない。実験的な治療は、倫理委員会の同意の後にしか提案されるべきではない。それは有望だが、しばしば高額でアクセスが難しいという点を除いては。明確な枠組みがそれを規制しない限り、研究は逸脱を開く可能性がある。だからこそ、倫理は進歩を妨げない:それはその意味を保証するのである。"
  },
  w24: {
    titleFr: "Synthèse du mois 6", titleJa: "6ヶ月目の総括",
    promptFr: "Rédigez une synthèse (6-8 phrases) sur les thèmes du mois (philosophie, histoire, bioéthique). Combinez subjonctif du doute, récit au passé et restriction/exception.",
    promptJa: "今月のテーマ(哲学、歴史、生命倫理)についての総括(6〜8文)を書いてください。疑いの接続法、過去の語り、制限・例外を組み合わせましょう。",
    guidanceFr: "Reliez les trois thèmes par l'idée de décider en situation d'incertitude.",
    guidanceJa: "3つのテーマを、不確実な状況で決定するという考えで結びましょう。",
    modelAnswerFr: "Ce mois nous a confrontés à une même difficulté : comment décider quand rien n'est certain ? En philosophie, il n'est pas certain que la vérité soit unique, et je doute qu'une seule réponse suffise. L'histoire, quant à elle, montre que bien des crises n'avaient éclaté qu'après de longues hésitations. En bioéthique, le progrès n'a de sens que s'il respecte des limites claires, à moins qu'un cadre strict ne l'encadre. Ces trois domaines rappellent qu'il faut du doute autant que du courage. Décider, au fond, c'est accepter d'avancer sans tout maîtriser.",
    modelAnswerJa: "今月は私たちを同じ困難に直面させた:何も確実でないとき、どう決定するか?哲学では、真実が唯一であるかどうかは確かではなく、一つの答えで十分かどうかも疑わしい。歴史はというと、多くの危機が長い躊躇の後にしか勃発しなかったことを示す。生命倫理では、進歩は明確な限界を尊重する場合にしか意味がない。厳格な枠組みがそれを規制しない限りは。これら3つの領域は、勇気と同じくらい疑いが必要であることを思い起こさせる。決定するとは、結局、すべてを支配せずに前進することを受け入れることである。"
  },
  w25: {
    titleFr: "Raconter une expérience interculturelle", titleJa: "異文化での経験を語る",
    promptFr: "Racontez une expérience de voyage ou de rencontre interculturelle (réelle ou imaginée) en 5-6 phrases. Utilisez au moins trois locutions prépositives avancées (au sein de, à l'égard de, en dépit de, à travers).",
    promptJa: "旅行または異文化での出会いの経験(実際または想像)を5〜6文で語ってください。高度な前置詞的表現(au sein de, à l'égard de, en dépit de, à travers)を少なくとも3つ使いましょう。",
    guidanceFr: "Décrivez le contexte, un malentendu ou une découverte, puis ce que l'expérience a changé en vous.",
    guidanceJa: "文脈、誤解や発見、そしてその経験があなたの中で変えたものを描写しましょう。",
    modelAnswerFr: "L'été dernier, j'ai passé un mois au sein d'une famille dans un pays que je ne connaissais pas. Au début, mon attitude à l'égard de certaines coutumes était faite de surprise, parfois de maladresse. En dépit de la barrière de la langue, nous avons fini par nous comprendre, souvent grâce aux gestes et aux sourires. À travers cette expérience, j'ai appris à observer avant de juger. Mon regard sur ma propre culture, en dépit de moi, a lui aussi changé. Ce séjour, plus que tout voyage touristique, a véritablement élargi mes horizons.",
    modelAnswerJa: "去年の夏、私は知らない国で1ヶ月を家族の中で過ごした。最初、いくつかの習慣に対する私の態度は驚きで、時には不手際でできていた。言葉の壁にもかかわらず、私たちは結局、しばしば仕草と笑顔のおかげで理解し合えるようになった。この経験を通して、私は判断する前に観察することを学んだ。自分自身の文化に対する私の見方も、思わず変わった。この滞在は、どんな観光旅行よりも、本当に私の視野を広げてくれた。"
  },
  w26: {
    titleFr: "Analyser une source d'information", titleJa: "情報源を分析する",
    promptFr: "Rédigez un paragraphe (5-6 phrases) expliquant comment vérifier une information avant de la partager. Utilisez la nominalisation et au moins une marque de prudence (il semblerait que, selon toute vraisemblance).",
    promptJa: "情報を共有する前にどう確認するかを説明する段落(5〜6文)を書いてください。名詞化と、少なくとも1つの慎重さを示す表現(il semblerait que, selon toute vraisemblance)を使いましょう。",
    guidanceFr: "Insistez sur l'identification de la source, la comparaison des versions, et la distinction fait/rumeur.",
    guidanceJa: "情報源の特定、複数のバージョンの比較、事実と噂の区別を強調しましょう。",
    modelAnswerFr: "La vérification d'une information est devenue un réflexe indispensable. La publication rapide d'une nouvelle ne garantit pas son exactitude, et il semblerait que les rumeurs se propagent plus vite que les faits. Avant tout partage, l'identification de la source est essentielle. La comparaison de plusieurs versions permet, selon toute vraisemblance, de distinguer un fait vérifié d'une simple allégation. C'est par cette rigueur, et non par la méfiance systématique, que se construit un véritable esprit critique.",
    modelAnswerJa: "情報の確認は不可欠な習慣となった。ニュースの迅速な掲載はその正確さを保証せず、噂は事実よりも速く広まるようだ。共有する前に、情報源の特定が不可欠である。複数のバージョンの比較は、おそらく、確認された事実を単なる主張と区別することを可能にする。体系的な不信によってではなく、この厳密さによってこそ、本当の批判的思考が築かれる。"
  },
  w27: {
    titleFr: "Écrire un court texte littéraire", titleJa: "短い文学的な文章を書く",
    promptFr: "Rédigez un court texte descriptif (5-6 phrases) évoquant un lieu ou un moment. Utilisez au moins deux figures de style (métaphore, personnification, antithèse, litote) et soignez l'atmosphère.",
    promptJa: "ある場所や瞬間を描く短い描写文(5〜6文)を書いてください。文体技法(隠喩、擬人法、対比法、緩叙法)を少なくとも2つ使い、雰囲気に気を配りましょう。",
    guidanceFr: "Choisissez une atmosphère (calme, mélancolie, joie), puis servez-la par vos images. La cohérence prime sur la quantité.",
    guidanceJa: "雰囲気(静けさ、憂鬱、喜び)を選び、それをあなたのイメージで支えましょう。量より一貫性が大切です。",
    modelAnswerFr: "La gare dormait encore, indifférente aux premiers voyageurs. Sous la verrière, la lumière du matin glissait comme une eau timide. Les quais, ces longues avenues de silence, attendaient patiemment le vacarme du jour. Ce n'était pas un endroit triste ; disons qu'il n'était pas tout à fait joyeux. Puis un train siffla, et la ville entière sembla ouvrir les yeux. En quelques instants, le calme n'était plus qu'un souvenir.",
    modelAnswerJa: "駅はまだ眠っていた、最初の旅行者たちに無関心に。ガラス屋根の下、朝の光が臆病な水のように滑っていた。ホーム、この長い沈黙の並木道は、辛抱強く昼の喧騒を待っていた。それは悲しい場所ではなかった。まったく陽気ではなかった、と言っておこう。それから列車が汽笛を鳴らし、街全体が目を開けたように見えた。数瞬のうちに、静けさはもはや思い出にすぎなかった。"
  },
  w28: {
    titleFr: "Essai de synthèse final", titleJa: "最終総合エッセイ",
    promptFr: "Rédigez un essai (8-10 phrases) répondant à : « En quoi apprendre une langue change-t-il notre regard sur le monde ? » Mobilisez les structures avancées du programme : concession, discours rapporté, subjonctif, restriction, locutions prépositives.",
    promptJa: "「言語を学ぶことは、世界に対する見方をどう変えるか?」に答えるエッセイ(8〜10文)を書いてください。プログラムの高度な構造を動員しましょう:譲歩、間接話法、接続法、制限、前置詞的表現。",
    guidanceFr: "Introduction, deux ou trois idées développées avec exemples, conclusion ouverte. Variez les structures apprises.",
    guidanceJa: "序論、具体例を伴う2〜3の展開された考え、開かれた結論。学んだ構造を変化させましょう。",
    modelAnswerFr: "Apprendre une langue étrangère ne se réduit pas à mémoriser des mots : c'est une ouverture sur le monde. Bien que la grammaire paraisse parfois ardue, chaque nuance révèle une manière différente de penser. À travers l'apprentissage du français, on découvre des subtilités qui, en dépit de leur discrétion, changent notre perception. De nombreux voyageurs ont déclaré qu'au sein d'une culture étrangère, leur regard sur leur propre pays avait évolué. Il n'est pas certain que l'on comprenne vraiment une culture sans en approcher la langue. Apprendre à lire entre les lignes, à saisir l'ironie, développe aussi une pensée plus fine. Une langue ne se maîtrise qu'à condition d'en accepter la complexité. Tout en gardant sa langue maternelle comme repère, on acquiert ainsi un second regard. Ce regard ne remplace pas le nôtre : il l'enrichit. Voir le monde avec plus de profondeur, n'est-ce pas là le véritable but de tout apprentissage ?",
    modelAnswerJa: "外国語を学ぶことは、単語を暗記することに尽きるものではない:それは世界への開かれである。文法は時に難しく見えるにもかかわらず、それぞれのニュアンスは異なる考え方を明らかにする。フランス語の学習を通して、目立たないにもかかわらず私たちの認識を変える微妙な差異を発見する。多くの旅行者が、異文化の中で、自分の国に対する見方が変わったと述べた。その言語に近づかずに、ある文化を本当に理解できるかどうかは確かではない。行間を読み、皮肉を捉えることを学ぶことは、より繊細な思考をも育てる。言語は、その複雑さを受け入れるという条件でしか習得できない。母語を指標として保ちながら、こうして第二の視点を得る。この視点は私たちのものに取って代わるのではなく、それを豊かにする。より深く世界を見ること、それこそがあらゆる学習の本当の目的ではないだろうか?"
  }
};

// --------------------------------------------------------
// Épreuves DELF B2 / DALF C1 — proposées lors des bilans mensuels
// (semaines 4 et 8), en lien avec les thèmes des 4 semaines du mois.
// --------------------------------------------------------
const DELF_TASKS = {
  month1: {
    titleFr: "Épreuve DELF B2 — Essai argumenté", titleJa: "DELF B2試験 — 論説文(essai argumenté)",
    levelFr: "Niveau visé : DELF B2 — Production écrite", levelJa: "対象レベル:DELF B2 — 作文",
    instructionsFr: "En vous appuyant sur les thèmes du mois (vie professionnelle, débats de société, voyages, environnement), rédigez un essai argumenté (180-220 mots) sur le sujet suivant : « Le télétravail est-il vraiment une solution d'avenir, pour les salariés comme pour l'environnement ? » Présentez une introduction, deux arguments développés avec des exemples, et une conclusion.",
    instructionsJa: "今月のテーマ(仕事、社会的議論、旅行、環境)を踏まえ、次の課題について180〜220語の論説文を書いてください:「テレワークは、従業員にとっても環境にとっても、本当に将来の解決策なのか?」序論、具体例を伴う2つの論拠、そして結論を示してください。",
    guidanceFr: "Utilisez le conditionnel pour nuancer vos hypothèses, le subjonctif après vos expressions d'opinion, et des connecteurs logiques pour structurer votre essai.",
    guidanceJa: "仮定にニュアンスを加えるために条件法を、意見表現の後に接続法を、そして論説を構成するために論理的な接続語を使いましょう。",
    modelAnswerFr: "Le télétravail s'est largement développé ces dernières années, et il est légitime de se demander s'il représente une réelle solution d'avenir.\n\nD'une part, le télétravail présenterait des avantages certains pour les salariés. Il leur permettrait d'économiser du temps de transport et de mieux équilibrer leur vie professionnelle et personnelle. De nombreux employés apprécient également l'autonomie que cette organisation leur offre.\n\nD'autre part, il est important que l'on considère aussi l'impact environnemental. Moins de déplacements signifierait moins d'émissions de gaz à effet de serre. Cependant, je doute que cet effet positif suffise seul à résoudre la crise climatique, car il pourrait être limité par une hausse de la consommation d'énergie à domicile.\n\nEn conclusion, le télétravail semble être une piste intéressante, à condition qu'il soit encadré intelligemment et combiné à d'autres mesures écologiques.",
    modelAnswerJa: "近年テレワークは大きく発展しており、それが本当に将来の解決策となるのか自問することは正当である。\n\n一方で、テレワークは従業員にとって確かな利点をもたらすだろう。通勤時間を節約し、仕事と私生活のバランスをよりよく取れるようになるだろう。多くの従業員はこの働き方が与える自律性も評価している。\n\n他方で、環境への影響も考慮することが重要である。移動が減ることは温室効果ガスの排出量減少を意味するだろう。しかし、この良い影響だけで気候危機を解決できるとは思えない。自宅でのエネルギー消費増加によって限定される可能性があるからだ。\n\n結論として、テレワークは、知的に管理され、他の環境対策と組み合わされることを条件に、興味深い方向性であるように思われる。"
  },
  month2: {
    titleFr: "Épreuve DALF C1 — Synthèse et compte rendu", titleJa: "DALF C1試験 — 要約とレポート(synthèse et compte rendu)",
    levelFr: "Niveau visé : DALF C1 — Production écrite", levelJa: "対象レベル:DALF C1 — 作文",
    instructionsFr: "En vous appuyant sur les thèmes du mois (technologies, santé, art, médias), rédigez un compte rendu synthétique (220-250 mots) présentant les enjeux principaux de la transformation numérique de la société actuelle (intelligence artificielle, données personnelles, désinformation). Votre texte doit être objectif, structuré en parties clairement identifiables, et ne pas exprimer votre opinion personnelle.",
    instructionsJa: "今月のテーマ(テクノロジー、健康、芸術、メディア)を踏まえ、現代社会のデジタル変革(人工知能、個人データ、デマ)の主な課題を提示する220〜250語のレポートを書いてください。文章は客観的で、明確に区分された構成にし、個人的な意見は表現しないでください。",
    guidanceFr: "Utilisez la nominalisation pour un style plus formel, la voix passive pour rester objectif, et des pronoms relatifs composés pour lier vos idées avec précision.",
    guidanceJa: "より格式のある文体にするために名詞化を、客観性を保つために受動態を、そして正確にアイデアをつなぐために複合関係代名詞を使いましょう。",
    modelAnswerFr: "La transformation numérique de la société actuelle soulève plusieurs enjeux majeurs.\n\nPremièrement, le développement de l'intelligence artificielle transforme rapidement de nombreux secteurs, dont la santé et le monde professionnel. Ce qui inquiète certains experts, c'est la rapidité de cette évolution par rapport à la capacité d'adaptation des institutions.\n\nDeuxièmement, la question des données personnelles reste centrale. De nombreuses réglementations ont été mises en place afin que le consentement des utilisateurs soit systématiquement demandé. Cependant, peu de personnes lisent réellement les conditions d'utilisation avant de les accepter.\n\nEnfin, la désinformation constitue un enjeu de société majeur. La rapidité de circulation des fausses informations sur les réseaux sociaux rend leur correction particulièrement difficile.\n\nCes trois enjeux sont profondément liés : ils invitent à une réflexion collective sur la manière d'accompagner cette transformation numérique de façon responsable.",
    modelAnswerJa: "現代社会のデジタル変革は、いくつかの重要な課題を提起している。\n\n第一に、人工知能の発展は、医療や職業の世界を含む多くの分野を急速に変革している。一部の専門家を心配させているのは、制度の適応能力に対してこの進化があまりに速いということである。\n\n第二に、個人データの問題は依然として中心的な課題である。利用者の同意が体系的に求められるように、多くの規制が導入されてきた。しかし、実際に利用規約を読んでから同意する人は少ない。\n\n最後に、デマの拡散は社会の重要な課題を構成している。ソーシャルネットワーク上での誤情報の拡散の速さは、その訂正を特に困難にしている。\n\nこれら3つの課題は深く結びついており、このデジタル変革に責任を持って向き合う方法について、集団的な考察を促している。"
  },
  month3: {
    titleFr: "Épreuve DALF C1 — Essai argumenté (style et rhétorique)", titleJa: "DALF C1試験 — 論説文(文体とレトリック)",
    levelFr: "Niveau visé : DALF C1 — Production écrite", levelJa: "対象レベル:DALF C1 — 作文",
    instructionsFr: "En vous appuyant sur les thèmes du mois (style journalistique, débats, rhétorique), rédigez un essai argumenté (200-230 mots) sur le sujet suivant : « Dans un débat, est-il toujours possible de convaincre sans manipuler ? » Présentez une introduction, deux arguments développés, et une conclusion nuancée.",
    instructionsJa: "今月のテーマ(報道文体、議論、レトリック)を踏まえ、次の課題について200〜230語の論説文を書いてください:「議論において、操作することなく説得することは常に可能なのか?」序論、2つの詳しく述べた論拠、そしてニュアンスのある結論を示してください。",
    guidanceFr: "Utilisez la concession (bien que, quoique) pour nuancer vos arguments, des tournures emphatiques pour les mettre en valeur, et des connecteurs logiques pour structurer votre essai.",
    guidanceJa: "論拠にニュアンスを加えるために譲歩表現(bien que, quoique)を、それらを強調するために強調構文を、そして論説を構成するために論理的な接続語を使いましょう。",
    modelAnswerFr: "Convaincre sans manipuler : voilà une question qui traverse tous les débats publics.\n\nBien que la persuasion repose souvent sur des techniques rhétoriques (gradation, métaphores, questions rhétoriques), ces outils ne sont pas en eux-mêmes malhonnêtes. Ce qui compte, c'est l'intention et le respect de la vérité des faits présentés. Un orateur peut capter l'attention et construire un discours mémorable sans jamais déformer la réalité.\n\nCependant, la frontière avec la manipulation reste ténue. Quoique la gradation soit une figure légitime, elle devient manipulatoire si elle exagère artificiellement l'importance d'un argument faible. De même, une question rhétorique peut orienter la pensée du public de façon abusive, sauf qu'elle reste alors fondée sur des faits vérifiables.\n\nEn conclusion, convaincre sans manipuler semble possible à condition de respecter deux principes : la rigueur factuelle et la transparence des intentions. La rhétorique n'est un problème que lorsqu'elle remplace la vérité plutôt que de la mettre en valeur.",
    modelAnswerJa: "操作せずに説得すること:これはすべての公的な議論を貫く問いである。\n\n説得はしばしばレトリックの技法(漸層法、隠喩、修辞疑問)に基づいているとはいえ、これらの手段自体は不正なものではない。重要なのは、意図と提示された事実の真実性への敬意である。演説者は現実を歪めることなく、注意を引き、記憶に残る演説を組み立てることができる。\n\nしかし、操作との境界線は依然として薄い。漸層法は正当な技法であるとはいえ、弱い論拠の重要性を人為的に誇張すれば操作的になる。同様に、修辞疑問は大衆の思考を不当な方向に導くことがあるが、それが検証可能な事実に基づいている限りはそうではない。\n\n結論として、操作せずに説得することは、2つの原則を守ることを条件に可能であるように思われる:事実の厳密さと意図の透明性である。レトリックは、真実に取って代わる場合にのみ問題となり、真実を際立たせる場合には問題とならない。"
  },
  month4: {
    titleFr: "Épreuve DALF C1 — Synthèse et compte rendu (registres, causalité, hypothèse)", titleJa: "DALF C1試験 — 要約とレポート(レジスター、因果関係、仮定表現)",
    levelFr: "Niveau visé : DALF C1 — Production écrite", levelJa: "対象レベル:DALF C1 — 作文",
    instructionsFr: "En vous appuyant sur les thèmes du mois (registres de langue, sciences et société, économie), rédigez un compte rendu synthétique (220-250 mots) présentant les défis liés à la communication de l'information complexe (scientifique, économique) auprès du grand public. Restez objectif et structurez votre texte en parties claires.",
    instructionsJa: "今月のテーマ(言葉のレベル、科学と社会、経済)を踏まえ、複雑な情報(科学的、経済的)を一般大衆に伝えることに関連する課題を提示する220〜250語のレポートを書いてください。客観的であり、明確に区分された構成にしてください。",
    guidanceFr: "Utilisez des expressions de cause/conséquence (étant donné que, si bien que) pour structurer vos idées, et le conditionnel passé pour évoquer des scénarios alternatifs qui auraient pu se produire.",
    guidanceJa: "アイデアを構成するために原因・結果の表現(étant donné que, si bien que)を、そして起こり得た別のシナリオを述べるために条件法過去を使いましょう。",
    modelAnswerFr: "La communication de l'information complexe auprès du grand public soulève plusieurs défis majeurs.\n\nPremièrement, le langage scientifique et économique utilise un registre technique souvent éloigné du registre courant. Étant donné que la plupart des citoyens ne maîtrisent pas ce vocabulaire spécialisé, les médias doivent constamment reformuler l'information, si bien qu'une part de précision est parfois perdue dans ce processus de simplification.\n\nDeuxièmement, la rapidité de diffusion sur les réseaux sociaux complique la vérification des faits avant publication. Si les rédactions avaient systématiquement pris le temps de valider chaque donnée, de nombreuses controverses auraient probablement été évitées.\n\nEnfin, la confiance du public envers les institutions scientifiques et économiques varie selon les registres utilisés : un discours perçu comme trop soutenu ou trop technique peut créer une distance, tandis qu'un registre trop familier risque de nuire à la crédibilité du message.\n\nCes trois défis sont liés : ils appellent à un équilibre entre rigueur, accessibilité et rapidité, condition nécessaire à une communication publique responsable de l'information complexe.",
    modelAnswerJa: "複雑な情報を一般大衆に伝えることは、いくつかの重要な課題を提起している。\n\n第一に、科学的・経済的な言葉遣いは、標準的なレジスターからかけ離れた専門的なレジスターを使う。ほとんどの市民がこの専門語彙を習得していないことを考えると、メディアは常に情報を言い換えなければならず、その結果、この簡略化の過程で精密さの一部が失われることがある。\n\n第二に、ソーシャルネットワーク上の拡散の速さは、掲載前の事実確認を複雑にしている。編集部が体系的に各データを検証する時間を取っていたら、多くの論争はおそらく避けられただろう。\n\n最後に、科学的・経済的な機関への大衆の信頼は使われるレジスターによって異なる:あまりに格式ある、あるいはあまりに専門的だと感じられる話し方は距離を生み出す可能性があり、一方であまりにくだけたレジスターはメッセージの信頼性を損なうリスクがある。\n\nこれら3つの課題は結びついている:それらは、複雑な情報についての責任ある公的なコミュニケーションに必要な条件である、厳密さ、分かりやすさ、速さの間のバランスを求めている。"
  },
  month5: {
    titleFr: "Épreuve DALF C1 — Essai argumenté (concession et discours rapporté)", titleJa: "DALF C1試験 — 論説文(譲歩と間接話法)",
    levelFr: "Niveau visé : DALF C1 — Production écrite", levelJa: "対象レベル:DALF C1 — 作文",
    instructionsFr: "En vous appuyant sur les thèmes du mois (environnement, politique, arts), rédigez un essai argumenté (220-250 mots) répondant à la question : « Les décisions collectives doivent-elles toujours rechercher le consensus ? » Défendez un point de vue nuancé.",
    instructionsJa: "今月のテーマ(環境、政治、芸術)を踏まえ、「集団的な決定は常に合意を目指すべきか?」という問いに答える論説文(220〜250語)を書いてください。ニュアンスのある立場を主張してください。",
    guidanceFr: "Utilisez la concession (bien que, quoique + subjonctif ; tout en + participe présent) pour reconnaître les arguments adverses, et le discours rapporté pour citer des positions ou des études.",
    guidanceJa: "反対の論拠を認めるために譲歩(bien que, quoique + 接続法;tout en + 現在分詞)を、立場や研究を引用するために間接話法を使いましょう。",
    modelAnswerFr: "La recherche du consensus est souvent présentée comme un idéal démocratique. Pourtant, faut-il toujours la privilégier ?\n\nBien que le consensus favorise l'adhésion de tous, il peut aussi conduire à des compromis timides. Certains responsables ont déclaré que les décisions les plus courageuses avaient rarement fait l'unanimité au départ. Tout en reconnaissant l'importance du dialogue, on doit admettre qu'un accord obtenu à tout prix risque de vider une réforme de sa substance.\n\nQuoique l'opposition systématique soit stérile, la confrontation des idées reste nécessaire. Un débat vif, dès lors qu'il respecte chacun, éclaire souvent mieux les enjeux qu'un consensus prématuré.\n\nEn définitive, le consensus me semble un objectif souhaitable mais non absolu : il vaut mieux une décision claire, assumée et discutée qu'un accord mou qui ne satisfait personne. La démocratie suppose autant l'écoute que le courage de trancher.",
    modelAnswerJa: "合意の追求はしばしば民主主義の理想として提示される。しかし、常にそれを優先すべきだろうか?\n\n合意は全員の賛同を促すとはいえ、臆病な妥協につながることもある。一部の責任者は、最も勇気ある決定が最初から全会一致だったことはまれだと述べた。対話の重要性を認めつつも、あらゆる犠牲を払って得られた合意は、改革をその実質から空にするリスクがあると認めなければならない。\n\n体系的な反対は不毛であるとはいえ、意見の対立は依然として必要である。激しい議論は、それぞれを尊重する限り、性急な合意よりもしばしば争点をよりよく照らし出す。\n\n結局のところ、合意は望ましいが絶対的ではない目標であるように私には思える:誰も満足させない生ぬるい合意よりも、明確で、責任を持って引き受けられ、議論された決定の方が良い。民主主義は、傾聴と同じくらい、決断する勇気を前提とする。"
  },
  month6: {
    titleFr: "Épreuve DALF C1 — Essai argumenté (doute, histoire, éthique)", titleJa: "DALF C1試験 — 論説文(疑い、歴史、倫理)",
    levelFr: "Niveau visé : DALF C1 — Production écrite", levelJa: "対象レベル:DALF C1 — 作文",
    instructionsFr: "En vous appuyant sur les thèmes du mois (philosophie, histoire, santé et bioéthique), rédigez un essai argumenté (220-250 mots) répondant à la question : « Le progrès scientifique doit-il connaître des limites ? » Nuancez votre position.",
    instructionsJa: "今月のテーマ(哲学、歴史、健康と生命倫理)を踏まえ、「科学の進歩には限界があるべきか?」という問いに答える論説文(220〜250語)を書いてください。立場にニュアンスをつけてください。",
    guidanceFr: "Utilisez le subjonctif du doute (il n'est pas certain que, je doute que) et la restriction/exception (ne... que, à moins que, sauf que) pour nuancer un raisonnement éthique.",
    guidanceJa: "倫理的な論理にニュアンスをつけるために、疑いの接続法(il n'est pas certain que, je doute que)と制限・例外(ne...que, à moins que, sauf que)を使いましょう。",
    modelAnswerFr: "Le progrès scientifique a transformé nos vies, mais doit-il tout se permettre ?\n\nIl n'est pas certain que chaque avancée soit un bien en soi. L'histoire montre que des découvertes majeures, tout en apportant d'immenses bienfaits, ont parfois eu des conséquences imprévues. Je doute qu'un progrès sans aucune limite éthique soit réellement souhaitable.\n\nCertes, la recherche ne doit pas être bridée par excès de prudence. Elle ne devrait rencontrer de limites que lorsque la dignité humaine est en jeu. À moins qu'un cadre éthique clair ne l'encadre, la manipulation du vivant peut ouvrir des dérives difficiles à maîtriser.\n\nEn définitive, le progrès et l'éthique ne s'opposent pas : ils se complètent. Sauf à renoncer à toute responsabilité, la science gagne à se donner des repères. Ces limites ne sont pas un frein, mais la condition d'un progrès véritablement au service de l'humain.",
    modelAnswerJa: "科学の進歩は私たちの生活を変えたが、すべてを自らに許してよいのだろうか?\n\nそれぞれの進歩がそれ自体で善であるかどうかは確かではない。歴史は、大きな発見が、計り知れない恩恵をもたらしながらも、時に予期せぬ結果を招いたことを示している。いかなる倫理的限界もない進歩が本当に望ましいとは私には思えない。\n\nたしかに、研究は過度の慎重さによって抑制されるべきではない。人間の尊厳が問われるときにのみ、限界に出会うべきである。明確な倫理的枠組みがそれを規制しない限り、生命の操作は制御の難しい逸脱を開く可能性がある。\n\n結局のところ、進歩と倫理は対立しない:それらは補い合う。あらゆる責任を放棄するのでない限り、科学は自らに指標を与えることで得をする。これらの限界は歯止めではなく、真に人間に奉仕する進歩の条件である。"
  },
  month7: {
    titleFr: "Épreuve DALF C1 — Essai de synthèse final (voyage, médias, littérature)", titleJa: "DALF C1試験 — 最終総合論説文(旅行、メディア、文学)",
    levelFr: "Niveau visé : DALF C1 — Production écrite", levelJa: "対象レベル:DALF C1 — 作文",
    instructionsFr: "Pour clore le programme, rédigez un essai de synthèse (250-280 mots) répondant à la question : « En quoi apprendre une langue étrangère change-t-il notre regard sur le monde ? » Mobilisez les structures avancées étudiées durant l'ensemble du parcours.",
    instructionsJa: "プログラムを締めくくるため、「外国語を学ぶことは、世界に対する私たちの見方をどのように変えるか?」という問いに答える総合論説文(250〜280語)を書いてください。この課程全体で学んだ高度な構造を動員してください。",
    guidanceFr: "Combinez concession, discours rapporté, subjonctif, restriction et locutions prépositives (au sein de, à travers, en dépit de). Soignez le style : nominalisation pour condenser, figures de style pour nuancer.",
    guidanceJa: "譲歩、間接話法、接続法、制限、そして前置詞的表現(au sein de, à travers, en dépit de)を組み合わせましょう。文体に気を配ること:簡潔にするための名詞化、ニュアンスをつけるための文体技法。",
    modelAnswerFr: "Apprendre une langue étrangère ne se réduit pas à mémoriser des mots : c'est une véritable ouverture sur le monde.\n\nÀ travers l'apprentissage du français, on découvre une autre manière de penser et de nommer les choses. Bien que la grammaire paraisse parfois difficile, chaque nuance révèle une vision particulière de la réalité. Tout en gardant sa langue maternelle comme repère, l'apprenant apprend à percevoir des subtilités qui lui échappaient.\n\nDe nombreux voyageurs ont déclaré qu'au sein d'une culture étrangère, leur regard sur leur propre pays avait changé. En dépit des malentendus, la rencontre de l'autre nourrit l'esprit critique et dissipe bien des préjugés. Il n'est pas certain qu'on puisse vraiment comprendre une culture sans en approcher la langue.\n\nApprendre à lire entre les lignes, à saisir l'ironie ou la nuance d'un texte, développe aussi une pensée plus fine. Une langue ne s'apprend pleinement qu'à condition d'en accepter la complexité.\n\nEn définitive, maîtriser une langue étrangère, c'est acquérir un second regard : non pour renoncer au sien, mais pour voir le monde avec plus de profondeur et d'humilité.",
    modelAnswerJa: "外国語を学ぶことは、単語を暗記することに尽きるものではない:それは世界への真の開かれである。\n\nフランス語の学習を通して、人は物事を考え、名づける別のやり方を発見する。文法は時に難しく見えるにもかかわらず、それぞれのニュアンスは現実についての特別な見方を明らかにする。母語を指標として保ちながらも、学習者は、自分が見逃していた微妙な差異を感じ取ることを学ぶ。\n\n多くの旅行者が、異文化の中で、自分の国に対する見方が変わったと述べた。誤解にもかかわらず、他者との出会いは批判的精神を育て、多くの偏見を払拭する。その言語に近づかずに、ある文化を本当に理解できるかどうかは確かではない。\n\n行間を読み、皮肉や文章のニュアンスを捉えることを学ぶことは、より繊細な思考をも育てる。言語は、その複雑さを受け入れるという条件でしか、十分には学べない。\n\n結局のところ、外国語を習得することは、第二の視点を得ることである:自分の視点を放棄するためではなく、より深く、より謙虚に世界を見るためである。"
  }
};

// --------------------------------------------------------
// Liens externes « pour aller plus loin » — contenu authentique,
// non hors-ligne, ouvert dans un nouvel onglet. Deux liens par semaine.
// --------------------------------------------------------
const EXTERNAL_LINKS = {
  w1: [
    { labelFr: "RFI — Journal en français facile", labelJa: "RFI — やさしいフランス語のニュース", url: "https://www.rfi.fr/fr/podcasts/journal-en-français-facile/", noteFr: "Actualité quotidienne en français ralenti et simplifié.", noteJa: "ゆっくり簡略化されたフランス語の日々のニュース。" },
    { labelFr: "Pôle emploi — Conseils entretien d'embauche", labelJa: "求人局 — 面接のアドバイス", url: "https://www.pole-emploi.fr/candidat/mes-services/preparer-son-entretien-dembauche.html", noteFr: "Vocabulaire et conseils authentiques pour un entretien en France.", noteJa: "フランスでの面接のための本格的な語彙とアドバイス。" }
  ],
  w2: [
    { labelFr: "TV5MONDE — Apprendre le français avec l'actualité", labelJa: "TV5MONDE — ニュースでフランス語を学ぶ", url: "https://apprendre.tv5monde.com/fr", noteFr: "Vidéos d'actualité avec exercices de compréhension par niveau.", noteJa: "レベル別の理解問題付きニュース動画。" },
    { labelFr: "France Culture — Débats de société", labelJa: "France Culture — 社会的議論", url: "https://www.radiofrance.fr/franceculture", noteFr: "Émissions de débat pour s'immerger dans l'argumentation à la française.", noteJa: "フランス式の議論に浸るためのディベート番組。" }
  ],
  w3: [
    { labelFr: "France Bienvenue — Culture et traditions", labelJa: "France Bienvenue — 文化と伝統", url: "https://www.francebienvenue.fr/", noteFr: "Articles sur les traditions et fêtes régionales françaises.", noteJa: "フランスの地方の伝統や祭りに関する記事。" },
    { labelFr: "RFI Savoirs — Récits et littérature", labelJa: "RFI Savoirs — 物語と文学", url: "https://savoirs.rfi.fr/fr", noteFr: "Extraits littéraires commentés, utiles pour le passé simple.", noteJa: "単純過去の練習に役立つ、注釈付きの文学抜粋。" }
  ],
  w4: [
    { labelFr: "ADEME — Agir pour la transition écologique", labelJa: "ADEME — 環境転換のための行動", url: "https://www.ademe.fr/", noteFr: "Ressources officielles françaises sur l'environnement.", noteJa: "環境に関するフランスの公式情報源。" },
    { labelFr: "RFI — Le journal de l'environnement", labelJa: "RFI — 環境ニュース", url: "https://www.rfi.fr/fr/environnement/", noteFr: "Actualité environnementale en français.", noteJa: "フランス語での環境ニュース。" }
  ],
  w5: [
    { labelFr: "France Num — Comprendre le numérique", labelJa: "France Num — デジタルを理解する", url: "https://www.francenum.gouv.fr/", noteFr: "Ressources officielles sur les technologies et le numérique.", noteJa: "テクノロジーとデジタルに関する公式情報源。" },
    { labelFr: "CNIL — Protection des données personnelles", labelJa: "CNIL — 個人データの保護", url: "https://www.cnil.fr/", noteFr: "Site officiel français sur la vie privée en ligne.", noteJa: "オンラインでの個人情報保護に関するフランスの公式サイト。" }
  ],
  w6: [
    { labelFr: "Ameli.fr — Le système de santé français", labelJa: "Ameli.fr — フランスの医療制度", url: "https://www.ameli.fr/", noteFr: "Site officiel de l'Assurance Maladie, vocabulaire authentique.", noteJa: "健康保険の公式サイト、本格的な語彙。" },
    { labelFr: "France Inter — Émissions bien-être", labelJa: "France Inter — ウェルビーイング番組", url: "https://www.radiofrance.fr/franceinter", noteFr: "Podcasts sur la santé et le bien-être.", noteJa: "健康とウェルビーイングに関するポッドキャスト。" }
  ],
  w7: [
    { labelFr: "Musée du Louvre — Visite virtuelle", labelJa: "ルーヴル美術館 — バーチャル訪問", url: "https://www.louvre.fr/visites-en-ligne", noteFr: "Visitez virtuellement l'un des plus grands musées du monde.", noteJa: "世界最大級の美術館をバーチャルで訪れる。" },
    { labelFr: "France Culture — Fictions et littérature", labelJa: "France Culture — 文学作品", url: "https://www.radiofrance.fr/franceculture/podcasts", noteFr: "Lectures et fictions radiophoniques en français.", noteJa: "フランス語のラジオドラマと文学作品。" }
  ],
  w8: [
    { labelFr: "France 24 — Actualité internationale", labelJa: "France 24 — 国際ニュース", url: "https://www.france24.com/fr/", noteFr: "Articles et vidéos d'actualité en français standard.", noteJa: "標準フランス語での記事とニュース動画。" },
    { labelFr: "CLEMI — Éducation aux médias", labelJa: "CLEMI — メディア教育", url: "https://www.clemi.fr/", noteFr: "Ressources officielles pour développer son esprit critique face aux médias.", noteJa: "メディアに対する批判的思考力を育てるための公式リソース。" }
  ],
  w9: [
    { labelFr: "Le Monde — Journal de référence", labelJa: "Le Monde — 主要日刊紙", url: "https://www.lemonde.fr/", noteFr: "Articles en français soutenu, style journalistique dense.", noteJa: "格式あるフランス語の記事、濃密な報道の文体。" },
    { labelFr: "franceinfo — Titres et brèves", labelJa: "franceinfo — 見出しと速報", url: "https://www.francetvinfo.fr/", noteFr: "Titres condensés utiles pour repérer la nominalisation.", noteJa: "名詞化を見つけるのに役立つ簡潔な見出し。" }
  ],
  w10: [
    { labelFr: "France Culture — Le Débat", labelJa: "France Culture — 討論番組", url: "https://www.radiofrance.fr/franceculture", noteFr: "Débats d'idées où concession et opposition abondent.", noteJa: "譲歩と対立が豊富な思想の討論。" },
    { labelFr: "Public Sénat — Débats parlementaires", labelJa: "Public Sénat — 議会討論", url: "https://www.publicsenat.fr/", noteFr: "Débats publics pour observer l'art du contre-argument.", noteJa: "反論の技術を観察するための公開討論。" }
  ],
  w11: [
    { labelFr: "INA — Grands discours", labelJa: "INA — 名演説", url: "https://www.ina.fr/", noteFr: "Archives de discours célèbres, rhétorique et mise en relief.", noteJa: "有名な演説のアーカイブ、レトリックと強調構文。" },
    { labelFr: "TV5MONDE — Apprendre le français", labelJa: "TV5MONDE — フランス語学習", url: "https://apprendre.tv5monde.com/fr", noteFr: "Exercices d'écoute et de compréhension par niveaux.", noteJa: "レベル別の聴解と読解の練習。" }
  ],
  w12: [
    { labelFr: "Arte — Reportages et documentaires", labelJa: "Arte — ルポと ドキュメンタリー", url: "https://www.arte.tv/fr/", noteFr: "Documentaires en français soutenu, idéaux pour la synthèse.", noteJa: "格式あるフランス語のドキュメンタリー、総括に最適。" },
    { labelFr: "Courrier international — Regards croisés", labelJa: "Courrier international — 多角的な視点", url: "https://www.courrierinternational.com/", noteFr: "Articles qui confrontent des points de vue variés.", noteJa: "様々な視点を対比させる記事。" }
  ],
  w13: [
    { labelFr: "Projet Voltaire — Registres et orthographe", labelJa: "Projet Voltaire — レジスターと正書法", url: "https://www.projet-voltaire.fr/", noteFr: "Ressources sur les niveaux de langue et le bon usage.", noteJa: "言葉のレベルと正しい用法に関する情報源。" },
    { labelFr: "TV5MONDE — Langue française", labelJa: "TV5MONDE — フランス語", url: "https://langue-francaise.tv5monde.com/", noteFr: "Chroniques sur les registres et les expressions.", noteJa: "レジスターと表現に関するコラム。" }
  ],
  w14: [
    { labelFr: "CNRS Le Journal — Actualité scientifique", labelJa: "CNRS Le Journal — 科学ニュース", url: "https://lejournal.cnrs.fr/", noteFr: "Articles de vulgarisation scientifique en français.", noteJa: "フランス語の科学啓蒙記事。" },
    { labelFr: "The Conversation France — Sciences", labelJa: "The Conversation France — 科学", url: "https://theconversation.com/fr", noteFr: "Analyses d'experts avec cause et conséquence.", noteJa: "原因と結果を伴う専門家の分析。" }
  ],
  w15: [
    { labelFr: "La finance pour tous — Économie", labelJa: "La finance pour tous — 経済", url: "https://www.lafinancepourtous.com/", noteFr: "Pédagogie économique en français clair.", noteJa: "分かりやすいフランス語での経済教育。" },
    { labelFr: "INSEE — Chiffres et analyses", labelJa: "INSEE — 統計と分析", url: "https://www.insee.fr/fr/accueil", noteFr: "Données officielles pour appuyer une argumentation.", noteJa: "論証を支えるための公式データ。" }
  ],
  w16: [
    { labelFr: "Arte — Le dessous des cartes", labelJa: "Arte — 地図の裏側", url: "https://www.arte.tv/fr/", noteFr: "Analyses géopolitiques synthétiques et nuancées.", noteJa: "簡潔でニュアンスのある地政学分析。" },
    { labelFr: "France Culture — Entendez-vous l'éco ?", labelJa: "France Culture — 経済を聞く", url: "https://www.radiofrance.fr/franceculture", noteFr: "Émissions d'économie pour réviser le mois.", noteJa: "月の復習のための経済番組。" }
  ],
  w17: [
    { labelFr: "Ministère de la Transition écologique", labelJa: "生態系移行省", url: "https://www.ecologie.gouv.fr/", noteFr: "Vocabulaire officiel de l'environnement et de l'écologie.", noteJa: "環境と生態学の公式語彙。" },
    { labelFr: "ADEME — Transition écologique", labelJa: "ADEME — 環境への移行", url: "https://www.ademe.fr/", noteFr: "Ressources concrètes sur les gestes écoresponsables.", noteJa: "環境配慮行動に関する具体的な情報源。" }
  ],
  w18: [
    { labelFr: "Assemblée nationale — Fonctionnement", labelJa: "国民議会 — 仕組み", url: "https://www.assemblee-nationale.fr/", noteFr: "Site officiel pour comprendre les institutions françaises.", noteJa: "フランスの制度を理解するための公式サイト。" },
    { labelFr: "Vie publique — Décryptage", labelJa: "Vie publique — 解説", url: "https://www.vie-publique.fr/", noteFr: "Explications claires des politiques publiques.", noteJa: "公共政策の分かりやすい説明。" }
  ],
  w19: [
    { labelFr: "Centre Pompidou — Art moderne", labelJa: "ポンピドゥーセンター — 近現代美術", url: "https://www.centrepompidou.fr/fr/", noteFr: "Ressources sur l'art moderne et contemporain.", noteJa: "近代・現代美術に関する情報源。" },
    { labelFr: "France Culture — Les arts", labelJa: "France Culture — 芸術", url: "https://www.radiofrance.fr/franceculture", noteFr: "Émissions et podcasts sur les arts et la culture.", noteJa: "芸術と文化に関する番組とポッドキャスト。" }
  ],
  w20: [
    { labelFr: "TV5MONDE — Culture", labelJa: "TV5MONDE — 文化", url: "https://information.tv5monde.com/culture", noteFr: "Actualité culturelle pour réviser le mois.", noteJa: "月の復習のための文化ニュース。" },
    { labelFr: "Arte — Spectacles et arts", labelJa: "Arte — 舞台と芸術", url: "https://www.arte.tv/fr/", noteFr: "Captations et documentaires artistiques.", noteJa: "舞台収録と芸術ドキュメンタリー。" }
  ],
  w21: [
    { labelFr: "Philosophie Magazine", labelJa: "Philosophie Magazine（哲学雑誌）", url: "https://www.philomag.com/", noteFr: "Articles de philosophie accessibles, raisonnement nuancé.", noteJa: "分かりやすい哲学記事、ニュアンスのある論理。" },
    { labelFr: "France Culture — Philosophie", labelJa: "France Culture — 哲学", url: "https://www.radiofrance.fr/franceculture", noteFr: "Émissions de philosophie pour approfondir la réflexion.", noteJa: "考察を深めるための哲学番組。" }
  ],
  w22: [
    { labelFr: "INA — Histoire et archives", labelJa: "INA — 歴史とアーカイブ", url: "https://www.ina.fr/", noteFr: "Archives audiovisuelles pour explorer le passé.", noteJa: "過去を探るための視聴覚アーカイブ。" },
    { labelFr: "Retronews — Presse ancienne (BnF)", labelJa: "Retronews — 古い新聞（BnF）", url: "https://www.retronews.fr/", noteFr: "Journaux d'époque, mémoire et récit historique.", noteJa: "当時の新聞、記憶と歴史的な語り。" }
  ],
  w23: [
    { labelFr: "Institut Pasteur — Santé et recherche", labelJa: "パスツール研究所 — 健康と研究", url: "https://www.pasteur.fr/fr", noteFr: "Vocabulaire de la recherche médicale et de la santé.", noteJa: "医学研究と健康の語彙。" },
    { labelFr: "Comité d'éthique (CCNE)", labelJa: "国家倫理諮問委員会（CCNE）", url: "https://www.ccne-ethique.fr/", noteFr: "Avis officiels sur les grandes questions bioéthiques.", noteJa: "主要な生命倫理の問題に関する公式見解。" }
  ],
  w24: [
    { labelFr: "The Conversation France — Santé", labelJa: "The Conversation France — 健康", url: "https://theconversation.com/fr", noteFr: "Analyses d'experts pour réviser le mois.", noteJa: "月の復習のための専門家の分析。" },
    { labelFr: "France Culture — Sciences et éthique", labelJa: "France Culture — 科学と倫理", url: "https://www.radiofrance.fr/franceculture", noteFr: "Débats mêlant science, histoire et morale.", noteJa: "科学、歴史、道徳が交わる討論。" }
  ],
  w25: [
    { labelFr: "TV5MONDE — Voyage et découverte", labelJa: "TV5MONDE — 旅と発見", url: "https://www.tv5monde.com/", noteFr: "Reportages sur les cultures francophones du monde.", noteJa: "世界のフランス語圏文化に関するルポ。" },
    { labelFr: "Géo — Voyages et cultures", labelJa: "Géo — 旅行と文化", url: "https://www.geo.fr/", noteFr: "Articles sur les pays, les peuples et l'interculturalité.", noteJa: "国、人々、異文化理解に関する記事。" }
  ],
  w26: [
    { labelFr: "AFP Factuel — Vérification des faits", labelJa: "AFP Factuel — ファクトチェック", url: "https://factuel.afp.com/", noteFr: "Cellule de fact-checking, exemples de désinformation.", noteJa: "ファクトチェック部門、偽情報の事例。" },
    { labelFr: "Les Décodeurs (Le Monde)", labelJa: "Les Décodeurs（Le Monde）", url: "https://www.lemonde.fr/les-decodeurs/", noteFr: "Décryptage et vérification de l'information.", noteJa: "情報の解読と検証。" }
  ],
  w27: [
    { labelFr: "Gallica — Bibliothèque numérique (BnF)", labelJa: "Gallica — 電子図書館（BnF）", url: "https://gallica.bnf.fr/", noteFr: "Textes littéraires du patrimoine français en accès libre.", noteJa: "自由にアクセスできるフランスの文学遺産テキスト。" },
    { labelFr: "France Culture — Littérature", labelJa: "France Culture — 文学", url: "https://www.radiofrance.fr/franceculture", noteFr: "Lectures, analyses de style et d'ironie littéraire.", noteJa: "朗読、文体と文学的皮肉の分析。" }
  ],
  w28: [
    { labelFr: "TV5MONDE — Apprendre le français", labelJa: "TV5MONDE — フランス語学習", url: "https://apprendre.tv5monde.com/fr", noteFr: "Pour poursuivre l'apprentissage après le programme.", noteJa: "プログラム後も学習を続けるために。" },
    { labelFr: "France Éducation international — DELF/DALF", labelJa: "France Éducation international — DELF/DALF", url: "https://www.france-education-international.fr/", noteFr: "Informations officielles sur les diplômes DELF et DALF.", noteJa: "DELF・DALF資格に関する公式情報。" }
  ]
};

// --------------------------------------------------------
// Test de niveau — recommande une semaine de départ. Chaque question
// cible le point de grammaire central d'une semaine donnée.
// --------------------------------------------------------
const PLACEMENT_QUIZ = [
  { questionFr: "Complétez : « Si j'avais le temps, je ___ davantage. »", questionJa: "空欄を埋めてください:「Si j'avais le temps, je ___ davantage.」", options: ["voyage", "voyagerais", "ai voyagé", "voyageais"], correctAnswer: "voyagerais", targetWeek: 'w1' },
  { questionFr: "Complétez : « Il faut que tu ___ à l'heure. »", questionJa: "空欄を埋めてください:「Il faut que tu ___ à l'heure.」", options: ["es", "seras", "sois", "étais"], correctAnswer: "sois", targetWeek: 'w2' },
  { questionFr: "Quel temps exprime une action antérieure à une autre action passée ?", questionJa: "過去のある行為よりさらに前の行為を表す時制は?", options: ["le passé composé", "le plus-que-parfait", "le futur simple", "le présent"], correctAnswer: "le plus-que-parfait", targetWeek: 'w3' },
  { questionFr: "Complétez à la voix passive : « La décision ___ par le comité. »", questionJa: "受動態で空欄を埋めてください:「La décision ___ par le comité.」", options: ["a pris", "a été prise", "prenait", "prendra"], correctAnswer: "a été prise", targetWeek: 'w4' },
  { questionFr: "Complétez : « C'est exactement ___ j'avais besoin. »", questionJa: "空欄を埋めてください:「C'est exactement ___ j'avais besoin.」", options: ["ce qui", "ce que", "ce dont", "lequel"], correctAnswer: "ce dont", targetWeek: 'w5' },
  { questionFr: "Discours direct « Je suis fatigué » devient, au discours indirect passé :", questionJa: "直接話法「Je suis fatigué」を過去の間接話法にすると:", options: ["qu'il est fatigué", "qu'il était fatigué", "qu'il sera fatigué", "qu'il a été fatigué"], correctAnswer: "qu'il était fatigué", targetWeek: 'w6' },
  { questionFr: "Quelle phrase utilise correctement le gérondif ?", questionJa: "ジェロンディフを正しく使っている文は?", options: ["Il travaille en chantant.", "Il travaille et chantant.", "Il travaille chantant.", "Il travaille pour chanter."], correctAnswer: "Il travaille en chantant.", targetWeek: 'w7' },
  { questionFr: "Complétez : « Dès qu'elle ___ arrivée, nous commencerons. »", questionJa: "空欄を埋めてください:「Dès qu'elle ___ arrivée, nous commencerons.」", options: ["est", "sera", "était", "soit"], correctAnswer: "sera", targetWeek: 'w8' },
  { questionFr: "Quelle est la forme correcte du subjonctif présent de « pouvoir » (que je) ?", questionJa: "「pouvoir」の接続法現在の正しい形は(que je)?", options: ["que je peux", "que je puisse", "que je pourrai", "que je pourrais"], correctAnswer: "que je puisse", targetWeek: 'w2' },
  { questionFr: "« Pourriez-vous m'aider ? » est un exemple de :", questionJa: "「Pourriez-vous m'aider ?」の例は:", options: ["l'indicatif", "le conditionnel de politesse", "le subjonctif", "l'impératif"], correctAnswer: "le conditionnel de politesse", targetWeek: 'w1' },
  { questionFr: "Quel pronom complète : « Le sujet ___ je pense est complexe » ?", questionJa: "どの代名詞が入るか:「Le sujet ___ je pense est complexe」?", options: ["que", "dont", "auquel", "où"], correctAnswer: "auquel", targetWeek: 'w5' },
  { questionFr: "« Il aura terminé avant vendredi » utilise :", questionJa: "「Il aura terminé avant vendredi」で使われている時制は:", options: ["le futur simple", "le futur antérieur", "le conditionnel passé", "le passé composé"], correctAnswer: "le futur antérieur", targetWeek: 'w8' }
];
