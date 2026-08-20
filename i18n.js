// ============================================================
// i18n — langue de l'INTERFACE uniquement (français par défaut,
// japonais en option dans le menu déroulant). Le contenu appris
// (mots, phrases, textes français) ne change JAMAIS : seuls les
// libellés, boutons et instructions de l'appli changent de langue.
// ============================================================
const UI_STRINGS = {
  fr: {
    appTitle: "Français Approfondi",
    appSubtitle: "Du niveau intermédiaire vers l'avancé — pour apprenants japonais",
    navDashboard: "Tableau de bord",
    navProgramme: "Programme",
    navVocabulary: "Vocabulaire",
    navDictation: "Dictée",
    navReading: "Lecture",
    navGrammar: "Grammaire",
    navExplore: "Explorer",

    // Page d'accueil — présentation du programme
    overviewTitle: "Comment fonctionne ce programme",
    overviewIntro: "Un aperçu du contenu et des deux façons d'apprendre, avant de commencer.",
    overviewPoint1Title: "Quatre sections",
    overviewPoint1Desc: "Vocabulaire, grammaire, lecture et dictée, réparties sur 28 semaines thématiques (environ 6 mois et demi), du niveau intermédiaire vers l'avancé.",
    overviewPoint2Title: "Le programme guidé",
    overviewPoint2Desc: "Un parcours jour par jour, environ 45 minutes par séance : deux nouveaux exercices par semaine (jours 1 et 3), des révisions, un approfondissement, puis un bilan chaque semaine. Toutes les 4 semaines, un bilan mensuel complet vient consolider les notions du mois.",
    overviewPoint3Title: "L'exploration libre",
    overviewPoint3Desc: "Un accès direct à tout le contenu, sans ordre imposé, pour réviser un point précis ou avancer à votre rythme.",
    overviewPoint4Title: "Des ressources complémentaires",
    overviewPoint4Desc: "Un conjugueur, des exercices d'écoute et de production écrite, des épreuves DELF/DALF, une révision espacée du vocabulaire et un suivi des points à retravailler.",
    overviewPoint5Title: "Une interface bilingue",
    overviewPoint5Desc: "Le contenu appris reste toujours en français ; l'interface et les explications peuvent être affichées en japonais à tout moment, en haut de l'écran.",

    // Sélection du mode (page d'accueil)
    chooseModeTitle: "Comment souhaitez-vous apprendre ?",
    chooseModeIntro: "Choisissez le programme guidé pour une progression pas à pas, ou explorez librement tout le contenu à votre rythme. Vous pourrez changer de mode à tout moment.",
    guidedModeTitle: "Programme guidé",
    guidedModeDesc: "28 semaines structurées (environ 6 mois et demi), environ 45 minutes par jour. Deux nouveaux exercices par semaine (jours 1 et 3), des révisions (jours 2 et 4), un approfondissement (jours 5 et 6), et un bilan chaque semaine (jour 7).",
    exploreModeTitle: "Explorer librement",
    exploreModeDesc: "Parcourez le vocabulaire, la grammaire, la lecture et la dictée dans l'ordre de votre choix, sans parcours imposé.",
    startGuided: "Commencer le programme guidé",
    startExplore: "Explorer librement",
    switchMode: "Changer de mode",
    guidedBadge: "Mode guidé",
    exploreBadge: "Mode exploration",

    dashboardWelcome: "Bienvenue !",
    dashboardIntro: "Reprenez votre progression ou changez de mode d'apprentissage à tout moment.",
    overallProgress: "Progression générale du programme",
    weekLabel: "Semaine",
    dayLabel: "Jour",
    monthLabel: "Mois",
    // Gamification (XP, niveaux, célébrations)
    levelLabel: "Niveau",
    xpShort: "XP",
    xpLabel: "Points d'expérience",
    levelUpTitle: "Niveau atteint :",
    dayCompleteTitle: "Journée terminée !",
    weekCompleteTitle: "Semaine terminée !",
    monthCompleteTitle: "Mois terminé — bravo !",
    celebrationContinue: "Continuer",
    missionLabel: "Mission de la semaine",
    objectivesLabel: "Objectifs",
    grammarFocusLabel: "Point de grammaire central",
    dayOf: "sur",
    doneLabel: "terminé",
    wordsLabel: "mots",
    cardLabel: "Carte",
    score: "Score",

    statusNew: "Nouveau",
    statusReview: "Révision",
    statusExtended: "Approfondissement",
    statusExtendedReview: "Révision approfondie",
    statusTest: "Bilan",
    statusDone: "Fait",
    statusLocked: "Verrouillé",
    lockedTaskNote: "Terminez l'activité précédente pour débloquer celle-ci.",

    todaySession: "La séance d'aujourd'hui",
    viewFullProgramme: "Voir le programme complet",
    backToToday: "Retour à aujourd'hui",
    backToDashboard: "Retour au tableau de bord",
    goButton: "Commencer",
    reviewButton: "Réviser",
    continueButton: "Continuer",
    startButton: "Commencer",

    // Vocabulaire
    flipCard: "Retourner la carte",
    hideMeaning: "Cacher le sens (s'auto-tester)",
    showMeaning: "Afficher le sens",
    iKnowIt: "Je connais",
    listenButton: "Écouter",
    quizButton: "Faire le quiz de cet ensemble",
    quizTitle: "Quiz de vocabulaire",
    testQuizTitle: "Quiz de bilan — tout le vocabulaire de la semaine",
    monthTestQuizTitle: "Quiz de bilan mensuel — tout le vocabulaire du mois",
    quizQuestionFr: "Que veut dire ce mot ?",
    vocabClozePrompt: "Complétez la phrase avec le bon mot :",
    nextQuestion: "Suivant",
    restartQuiz: "Recommencer",
    correct: "Bonne réponse !",
    incorrect: "Réponse incorrecte",
    correctAnswerWas: "La bonne réponse était :",

    // Grammaire
    patternLabel: "Structure",
    conjugationLabel: "Conjugaison",
    examplesLabel: "Exemples",
    markAsViewed: "J'ai compris cette leçon",
    markAllViewed: "J'ai tout révisé",
    grammarTestIntro: "Relisez les points de grammaire de la semaine, puis confirmez votre révision.",
    grammarMonthTestIntro: "Relisez tous les points de grammaire du mois, puis confirmez votre révision.",

    // Lecture
    showTranslation: "Voir la traduction",
    hideTranslation: "Cacher la traduction",
    comprehensionQuestions: "Questions de compréhension",
    submitAnswers: "Valider mes réponses",

    // Dictée
    dictationInstructions: "Écoutez la phrase, puis écrivez ce que vous entendez en français.",
    dicteeModeTab: "Dictée",
    discriminationModeTab: "Discrimination",
    discriminationInstructions: "Écoutez, puis choisissez le mot que vous avez entendu. Ces paires ciblent des sons et homophones difficiles à distinguer, même à un niveau avancé.",
    yourAnswer: "Votre réponse",
    checkDictation: "Vérifier ma dictée",
    perfect: "Parfait !",
    almostCorrect: "Presque ! Voici la différence :",
    dictationCorrectLabel: "Réponse correcte :",
    dictationValidateButton: "J'ai vérifié — valider et continuer",
    dictationValidatedMsg: "Validé ✓ — vous pouvez continuer",
    hintLabel: "Indice",
    dictationTestIntro: "Confirmez que vous avez bien complété les dictées de la semaine.",
    dictationMonthTestIntro: "Confirmez que vous avez bien complété toutes les dictées du mois.",

    // Bilan hebdomadaire / mensuel
    weekTestTitle: "Bilan de la semaine",
    monthTestTitle: "Bilan du mois",
    weekTestIntro: "Cette semaine se termine par un bilan : un quiz combinant tout le vocabulaire appris, une relecture de la grammaire et de la dictée, et un texte de synthèse inédit.",
    monthTestIntro: "Ce mois se termine par un grand bilan : il reprend toutes les notions des 4 dernières semaines, avec un texte de synthèse complet.",
    recapReadingLabel: "Texte de synthèse",

    // Explorer / parcourir
    exploreTitle: "Explorer librement",
    exploreIntro: "Choisissez une section pour parcourir tout le contenu disponible, y compris des exercices bonus réservés à l'exploration libre.",
    browseIntro: "Choisissez un exercice pour commencer. Les coches vertes ✓ indiquent les exercices déjà terminés.",
    bonusLabel: "Bonus",
    weekTag: "Semaine",

    // Programme complet
    programmeTitle: "Programme complet (28 semaines)",
    programmeIntro: "Suivez ce parcours jour après jour. Chaque semaine propose 2 nouveautés (jours 1 et 3), 2 révisions (jours 2 et 4), un approfondissement (jours 5 et 6), et un bilan le jour 7.",
    allCaughtUp: "Félicitations ! Vous avez terminé l'ensemble du programme guidé !",

    // Séance guidée
    sessionTitle: "Séance guidée",
    taskLabel: "Étape",
    exitSession: "Quitter la séance",
    taskCompleteMsg: "Bravo, cette activité est terminée !",
    continueToNext: "Continuer →",
    finishSession: "Terminer la séance ✓",

    // Authentification
    loginTab: "Connexion",
    registerTab: "Inscription",
    firstnameLabel: "Prénom",
    emailLabel: "E-mail",
    aliasLabel: "Identifiant",
    passwordLabel: "Mot de passe",
    confirmPasswordLabel: "Confirmer le mot de passe",
    loginButton: "Se connecter",
    registerButton: "S'inscrire",
    welcomeMsg: "Bonjour",
    logoutButton: "Déconnexion",
    errorRequired: "Ce champ est requis.",
    errorEmailInvalid: "Veuillez entrer une adresse e-mail valide.",
    errorAliasTooShort: "L'identifiant doit contenir au moins 3 caractères.",
    errorPasswordTooShort: "Le mot de passe doit contenir au moins 6 caractères.",
    errorAliasTaken: "Cet identifiant est déjà utilisé.",
    errorEmailTaken: "Cette adresse e-mail est déjà utilisée.",
    errorPasswordMismatch: "Les mots de passe ne correspondent pas.",
    errorLoginFailed: "Identifiant ou mot de passe incorrect.",
    errorGeneric: "Une erreur est survenue. Merci de réessayer.",

    speakNotSupported: "La lecture audio n'est pas prise en charge par ce navigateur.",
    noFrenchVoiceWarning: "Aucune voix française n'est installée sur cet appareil, donc le son ne fonctionnera pas. Sur Android : Paramètres → Langues et saisie → Synthèse vocale → paramètres du moteur Google → installez les données vocales du français.",
    speakErrorWarning: "La lecture audio a échoué sur cet appareil.",

    // Explorer — ressources complémentaires
    secondaryResourcesTitle: "Ressources complémentaires",
    secondaryResourcesIntro: "Des outils supplémentaires pour approfondir votre apprentissage, à votre rythme.",
    exploreCardSrsTitle: "Révision intelligente",
    exploreCardSrsDesc: "Mots à réviser aujourd'hui (répétition espacée)",
    exploreCardWeakSpotsTitle: "Points à retravailler",
    exploreCardWeakSpotsDesc: "Vos erreurs récentes, à revoir en priorité",
    exploreCardConjugatorTitle: "Conjugueur",
    exploreCardConjugatorDesc: "12 verbes irréguliers, tous les temps du programme",
    exploreCardListeningTitle: "Écoute",
    exploreCardListeningDesc: "Compréhension orale, une par semaine",
    exploreCardWritingTitle: "Production écrite",
    exploreCardWritingDesc: "Sujets guidés avec corrigé modèle",
    exploreCardDelfTitle: "Épreuves DELF/DALF",
    exploreCardDelfDesc: "Essai argumenté et synthèse, niveau B2/C1",
    exploreCardLinksTitle: "Pour aller plus loin",
    exploreCardLinksDesc: "Contenu authentique francophone, par thème",
    exploreCardPlacementTitle: "Test de niveau",
    exploreCardPlacementDesc: "Découvrez par quelle semaine commencer",

    // Répétition espacée (SRS)
    srsTitle: "Révision intelligente",
    srsIntro: "Ce système vous fait revoir un mot plus ou moins souvent selon que vous le connaissez bien ou non, pour mémoriser durablement le vocabulaire du programme.",
    srsDueCount: "mot(s) à réviser aujourd'hui",
    srsReviewButton: "Réviser maintenant",
    srsEmptyMessage: "Aucun mot à réviser pour le moment. Bravo, revenez plus tard !",
    srsGradeKnew: "✓ Je savais",
    srsGradeDidNotKnow: "✗ Je ne savais pas",
    srsProgressLabel: "Progression de la séance",
    srsFinished: "Séance de révision terminée !",

    // Points à retravailler
    weakSpotsTitle: "Points à retravailler",
    weakSpotsIntro: "Retrouvez ici le vocabulaire, les questions de lecture et les dictées où vous avez fait des erreurs récemment.",
    weakSpotsEmptyMessage: "Aucun point faible enregistré pour le moment. Continuez comme ça !",
    weakSpotsVocabLabel: "Vocabulaire à revoir",
    weakSpotsReadingLabel: "Questions de lecture à revoir",
    weakSpotsDictationLabel: "Dictées à revoir",
    retryButton: "Réessayer",

    // Conjugueur
    conjugatorTitle: "Conjugueur — verbes irréguliers",
    conjugatorIntro: "Sélectionnez un verbe pour voir sa conjugaison complète. Les temps composés sont construits à partir de l'auxiliaire et du participe passé — observez le mécanisme !",
    conjugatorSelectLabel: "Choisir un verbe",
    conjugatorAuxiliaryLabel: "Auxiliaire",
    conjugatorParticipleLabel: "Participe passé",
    tensePresent: "Présent",
    tenseImparfait: "Imparfait",
    tenseFutur: "Futur simple",
    tenseFuturAnterieur: "Futur antérieur",
    tenseConditionnelPresent: "Conditionnel présent",
    tenseSubjonctifPresent: "Subjonctif présent",
    tenseSubjonctifPasse: "Subjonctif passé",
    tensePasseCompose: "Passé composé",
    tensePlusQueParfait: "Plus-que-parfait",
    conjugatorComposedNote: "Temps composé = auxiliaire + participe passé.",

    // Écoute
    listeningTitle: "Compréhension orale",
    listeningIntro: "Écoutez d'abord sans lire le texte, puis répondez aux questions. Vous pourrez révéler le texte ensuite.",
    revealTextButton: "Révéler le texte",
    hideTextButton: "Cacher le texte",
    listenBeforeAnswerNote: "Écoutez au moins une fois avant de répondre.",

    // Production écrite
    writingTitle: "Production écrite",
    writingIntro: "Rédigez votre réponse sur papier ou dans un document à part, puis comparez avec la proposition de corrigé. Il n'y a pas de correction automatique : c'est à vous de vous auto-évaluer.",
    guidanceLabel: "Piste de rédaction",
    showModelAnswerButton: "Voir la proposition de corrigé",
    hideModelAnswerButton: "Cacher le corrigé",
    markWritingDoneButton: "J'ai rédigé ma réponse",
    writingDoneLabel: "Rédaction faite",

    // Épreuves DELF/DALF
    delfTaskTitle: "Épreuve DELF/DALF",
    delfLevelLabel: "Niveau",
    delfInstructionsLabel: "Consigne",
    delfGuidanceLabel: "Conseils de rédaction",
    delfModelAnswerButton: "Voir la proposition de corrigé",

    // Liens externes
    externalLinksTitle: "Pour aller plus loin",
    externalLinksIntro: "Contenu authentique francophone, en lien avec le thème de chaque semaine. Ces liens ouvrent un nouvel onglet et nécessitent une connexion internet.",
    openLinkLabel: "Ouvrir ↗",

    // Test de niveau
    placementQuizTitle: "Test de niveau",
    placementQuizIntro: "Répondez à ces questions pour découvrir par quelle semaine du programme guidé vous devriez commencer.",
    placementResultTitle: "Résultat du test de niveau",
    placementRecommendationPrefix: "Nous vous recommandons de commencer à la",
    jumpToWeekButton: "Passer directement à cette semaine",
    placementRestartButton: "Refaire le test",
    placementStartFromBeginning: "Vos réponses montrent qu'il vaut mieux commencer au tout début du programme.",
    placementAllCorrect: "Bravo, vous maîtrisez déjà toutes les notions testées ! Vous pouvez commencer directement par le bilan final, ou explorer librement tout le contenu.",

    // Séquence (streak) et badges
    streakLabel: "Série de jours actifs",
    streakDays: "jours",
    badgesTitle: "Badges obtenus",
    badgeWeekDone: "Semaine terminée",
    badgeMonthDone: "Bilan mensuel réussi",
    badgeUnlockedTitle: "Succès débloqué !",
    badgeFirstSteps: "Premiers pas",
    badgeStreak7: "Série de 7 jours",
    badgeStreak30: "Série de 30 jours",
    badgeStreak100: "Série de 100 jours",
    badgePerfectReading: "Lecture sans faute",
    badgePerfect10: "10 lectures sans faute",
    badgeMasteryVocab: "Vocabulaire maîtrisé",
    badgeMasteryGrammar: "Grammaire maîtrisée",
    badgeMasteryReading: "Lectures maîtrisées",
    badgeMasteryDictation: "Dictées maîtrisées",
    dailyGoalTitle: "Objectif du jour",
    dailyGoalReached: "Objectif atteint — excellent rythme !",
    streakCalendarTitle: "Votre régularité",
    calendarLess: "Moins",
    calendarMore: "Plus",
    mascotWelcome: "Bonjour ! Prêt(e) pour un peu de français aujourd'hui ?",
    mascotKeepGoing: "Beau début ! Continuez, vous êtes sur la bonne voie.",
    mascotStreak: "{n} jours d'affilée — quelle régularité, bravo !",
    mascotGoalDone: "Objectif du jour atteint ! Je suis fier de vous.",
    soundOn: "Son",
    soundOff: "Son coupé",
    themeDark: "Mode sombre",
    themeLight: "Mode clair",
    noBadgesYet: "Aucun badge pour le moment. Terminez un bilan de semaine pour en obtenir un !",

    // Vitesse audio
    audioSpeedLabel: "Vitesse audio",
    speedSlow: "Lent",
    speedNormal: "Normal",

    // Traduction en ligne (réglage global)
    showTranslationToggle: "Afficher la traduction",
    hideTranslationToggle: "Masquer la traduction",

    // Reconnaissance vocale (expérimental)
    repeatMicButton: "Répéter à voix haute",
    micListening: "Écoute en cours... parlez maintenant",
    micNotSupported: "La reconnaissance vocale n'est pas prise en charge par ce navigateur.",
    micResultGood: "Bien prononcé !",
    micResultRetry: "Pas tout à fait — comparez avec le texte et réessayez.",
    micHeardLabel: "Ce qui a été entendu :",

    bonusActivitiesLabel: "Activités bonus du bilan",
    optionalLabel: "(optionnel)",

    footerCopyright: "© 2026 Nipponmboa Consulting — Tous droits réservés.",

    feedbackBannerText: "Version bêta — merci de donner votre avis :",
    feedbackBannerLink: "Formulaire de feedback →"
  },

  ja: {
    appTitle: "フランス語上級",
    appSubtitle: "中級から上級へ — 日本語話者のためのフランス語学習",
    navDashboard: "ダッシュボード",
    navProgramme: "プログラム",
    navVocabulary: "語彙",
    navDictation: "ディクテ",
    navReading: "読解",
    navGrammar: "文法",
    navExplore: "自由に探す",

    // ホームページ — プログラムの紹介
    overviewTitle: "このプログラムの仕組み",
    overviewIntro: "始める前に、内容と2つの学習方法についての概要をご紹介します。",
    overviewPoint1Title: "4つのセクション",
    overviewPoint1Desc: "語彙、文法、読解、ディクテを、中級から上級へと進む28週間(約6ヶ月半)のテーマ別プログラムに分けて学習します。",
    overviewPoint2Title: "ガイド付きプログラム",
    overviewPoint2Desc: "1日約45分、日ごとに進むプログラムです。毎週2つの新しい練習問題(1日目・3日目)、復習、深化、そして毎週の総まとめがあります。4週間ごとに月間総まとめも追加されます。",
    overviewPoint3Title: "自由な探索",
    overviewPoint3Desc: "決められた順序なしにすべてのコンテンツに直接アクセスできます。特定の項目を復習したり、自分のペースで進めたりできます。",
    overviewPoint4Title: "追加のリソース",
    overviewPoint4Desc: "動詞活用ツール、聞き取りと作文の練習、DELF/DALF試験、語彙の分散復習、そして苦手項目の記録が利用できます。",
    overviewPoint5Title: "二言語対応のインターフェース",
    overviewPoint5Desc: "学習するコンテンツは常にフランス語のままです。インターフェースと説明は、画面上部からいつでも日本語で表示できます。",

    chooseModeTitle: "どのように学習しますか?",
    chooseModeIntro: "ガイド付きプログラムで一歩ずつ進むか、自分のペースで自由にすべてのコンテンツを探索するかを選べます。モードはいつでも変更できます。",
    guidedModeTitle: "ガイド付きプログラム",
    guidedModeDesc: "28週間の構成プログラム(約6ヶ月半)、1日約45分。毎週2つの新しい練習問題(1日目・3日目)、復習(2日目・4日目)、深化(5日目・6日目)、そして毎週の総まとめ(7日目)があります。",
    exploreModeTitle: "自由に探す",
    exploreModeDesc: "語彙・文法・読解・ディクテを、決められた順序なしに好きな順番で進められます。",
    startGuided: "ガイド付きプログラムを始める",
    startExplore: "自由に探す",
    switchMode: "モードを変更",
    guidedBadge: "ガイドモード",
    exploreBadge: "探索モード",

    dashboardWelcome: "ようこそ!",
    dashboardIntro: "進捗を再開するか、いつでも学習モードを変更できます。",
    overallProgress: "プログラム全体の進捗",
    weekLabel: "第",
    dayLabel: "Day",
    monthLabel: "月",
    // ゲーミフィケーション(XP、レベル、お祝い)
    levelLabel: "レベル",
    xpShort: "XP",
    xpLabel: "経験値",
    levelUpTitle: "レベル達成:",
    dayCompleteTitle: "今日の学習が完了しました!",
    weekCompleteTitle: "今週が完了しました!",
    monthCompleteTitle: "今月が完了しました — お見事!",
    celebrationContinue: "続ける",
    missionLabel: "今週のミッション",
    objectivesLabel: "目標",
    grammarFocusLabel: "中心となる文法項目",
    dayOf: "/",
    doneLabel: "完了",
    wordsLabel: "単語",
    cardLabel: "カード",
    score: "点数",

    statusNew: "新しい",
    statusReview: "復習",
    statusExtended: "深化学習",
    statusExtendedReview: "深化復習",
    statusTest: "総まとめ",
    statusDone: "完了",
    statusLocked: "ロック中",
    lockedTaskNote: "前のアクティビティを終えるとこれが解放されます。",

    todaySession: "今日のレッスン",
    viewFullProgramme: "プログラム全体を見る",
    backToToday: "今日に戻る",
    backToDashboard: "ダッシュボードに戻る",
    goButton: "始める",
    reviewButton: "復習する",
    continueButton: "続ける",
    startButton: "始める",

    flipCard: "カードを裏返す",
    hideMeaning: "意味を隠す(自己テスト)",
    showMeaning: "意味を表示する",
    iKnowIt: "わかる",
    listenButton: "聞く",
    quizButton: "このセットのクイズをする",
    quizTitle: "語彙クイズ",
    testQuizTitle: "総まとめクイズ — 今週の語彙すべて",
    monthTestQuizTitle: "月間総まとめクイズ — 今月の語彙すべて",
    quizQuestionFr: "この単語の意味は?",
    vocabClozePrompt: "正しい語で文を完成させてください:",
    nextQuestion: "次へ",
    restartQuiz: "やり直す",
    correct: "正解!",
    incorrect: "不正解",
    correctAnswerWas: "正解は:",

    patternLabel: "文型",
    conjugationLabel: "活用",
    examplesLabel: "例文",
    markAsViewed: "このレッスンを理解した",
    markAllViewed: "すべて復習した",
    grammarTestIntro: "今週の文法項目を読み返して、復習を確認してください。",
    grammarMonthTestIntro: "今月のすべての文法項目を読み返して、復習を確認してください。",

    showTranslation: "翻訳を見る",
    hideTranslation: "翻訳を隠す",
    comprehensionQuestions: "内容理解の質問",
    submitAnswers: "答えを確認する",

    dictationInstructions: "文章を聞いて、聞こえたフランス語をそのまま書きましょう。",
    dicteeModeTab: "ディクテ",
    discriminationModeTab: "聞き分け",
    discriminationInstructions: "音声を聞いて、聞こえた単語を選びましょう。これらのペアは、上級レベルでも区別が難しい音や同音異義語を対象としています。",
    yourAnswer: "あなたの答え",
    checkDictation: "答えを確認する",
    perfect: "完璧です!",
    almostCorrect: "もう少し!違いはこちらです:",
    dictationCorrectLabel: "正しい答え:",
    dictationValidateButton: "確認しました — 完了にして次へ",
    dictationValidatedMsg: "完了 ✓ — 次に進めます",
    hintLabel: "ヒント",
    dictationTestIntro: "今週のディクテをすべて完了したか確認してください。",
    dictationMonthTestIntro: "今月のディクテをすべて完了したか確認してください。",

    weekTestTitle: "週の総まとめ",
    monthTestTitle: "月の総まとめ",
    weekTestIntro: "この週は総まとめで終わります:学んだ語彙をすべて含むクイズ、文法とディクテの読み返し、そして新しい総合テキストです。",
    monthTestIntro: "この月は大きな総まとめで終わります:過去4週間のすべての項目を含む、完全な総合テキストです。",
    recapReadingLabel: "総合テキスト",

    exploreTitle: "自由に探す",
    exploreIntro: "セクションを選んで、自由探索専用のボーナス演習も含む、利用可能なすべてのコンテンツを見てみましょう。",
    browseIntro: "始めたい練習問題を選んでください。緑のチェック✓は既に完了した練習問題を示します。",
    bonusLabel: "ボーナス",
    weekTag: "第",

    programmeTitle: "全プログラム(28週間)",
    programmeIntro: "この順序で最後まで進みましょう。毎週2つの新項目(1日目・3日目)、2つの復習(2日目・4日目)、深化(5日目・6日目)、そして7日目に総まとめがあります。",
    allCaughtUp: "おめでとうございます!ガイド付きプログラム全体を終えました!",

    sessionTitle: "ガイド付きレッスン",
    taskLabel: "タスク",
    exitSession: "レッスンを終了",
    taskCompleteMsg: "よくできました、このアクティビティは完了です!",
    continueToNext: "次へ →",
    finishSession: "レッスンを終了する ✓",

    loginTab: "ログイン",
    registerTab: "新規登録",
    firstnameLabel: "名前",
    emailLabel: "メールアドレス",
    aliasLabel: "ユーザーID",
    passwordLabel: "パスワード",
    confirmPasswordLabel: "パスワード(確認)",
    loginButton: "ログイン",
    registerButton: "登録する",
    welcomeMsg: "こんにちは",
    logoutButton: "ログアウト",
    errorRequired: "この項目は必須です。",
    errorEmailInvalid: "有効なメールアドレスを入力してください。",
    errorAliasTooShort: "ユーザーIDは3文字以上にしてください。",
    errorPasswordTooShort: "パスワードは6文字以上にしてください。",
    errorAliasTaken: "このユーザーIDは既に使われています。",
    errorEmailTaken: "このメールアドレスは既に使われています。",
    errorPasswordMismatch: "パスワードが一致しません。",
    errorLoginFailed: "ユーザーIDまたはパスワードが正しくありません。",
    errorGeneric: "エラーが発生しました。もう一度お試しください。",

    speakNotSupported: "このブラウザは音声読み上げに対応していません。",
    noFrenchVoiceWarning: "この端末にフランス語の音声データがインストールされていないため、音声が再生されません。Android:「設定」→「言語と入力」→「テキスト読み上げの出力」→ Googleの音声合成エンジンの設定 → フランス語の音声データをインストールしてください。",
    speakErrorWarning: "この端末で音声の再生に失敗しました。",

    // 自由探索 — 追加リソース
    secondaryResourcesTitle: "追加リソース",
    secondaryResourcesIntro: "自分のペースで学習を深めるための追加ツールです。",
    exploreCardSrsTitle: "インテリジェント復習",
    exploreCardSrsDesc: "今日復習すべき単語(分散復習)",
    exploreCardWeakSpotsTitle: "復習すべき苦手項目",
    exploreCardWeakSpotsDesc: "最近の間違い、優先的に復習しましょう",
    exploreCardConjugatorTitle: "動詞活用ツール",
    exploreCardConjugatorDesc: "不規則動詞12個、プログラムのすべての時制",
    exploreCardListeningTitle: "聞き取り",
    exploreCardListeningDesc: "リスニング理解、週に1つ",
    exploreCardWritingTitle: "作文",
    exploreCardWritingDesc: "ガイド付きの課題とモデル解答",
    exploreCardDelfTitle: "DELF/DALF試験",
    exploreCardDelfDesc: "論説文と要約、B2/C1レベル",
    exploreCardLinksTitle: "もっと学びたい方へ",
    exploreCardLinksDesc: "テーマ別の本格的なフランス語コンテンツ",
    exploreCardPlacementTitle: "レベル診断テスト",
    exploreCardPlacementDesc: "どの週から始めるべきか診断します",

    // 分散復習(SRS)
    srsTitle: "インテリジェント復習",
    srsIntro: "このシステムは、単語をよく知っているかどうかに応じて、復習の頻度を調整し、プログラムの語彙を長期的に記憶できるようにします。",
    srsDueCount: "個の単語が今日復習対象です",
    srsReviewButton: "今すぐ復習する",
    srsEmptyMessage: "今のところ復習すべき単語はありません。よくできました、後でまた来てください!",
    srsGradeKnew: "✓ わかった",
    srsGradeDidNotKnow: "✗ わからなかった",
    srsProgressLabel: "セッションの進捗",
    srsFinished: "復習セッションが終了しました!",

    // 復習すべき苦手項目
    weakSpotsTitle: "復習すべき苦手項目",
    weakSpotsIntro: "最近間違えた語彙、読解の質問、ディクテをここで確認できます。",
    weakSpotsEmptyMessage: "今のところ記録された苦手項目はありません。このまま頑張りましょう!",
    weakSpotsVocabLabel: "復習すべき語彙",
    weakSpotsReadingLabel: "復習すべき読解の質問",
    weakSpotsDictationLabel: "復習すべきディクテ",
    retryButton: "もう一度試す",

    // 動詞活用ツール
    conjugatorTitle: "動詞活用ツール — 不規則動詞",
    conjugatorIntro: "動詞を選んで完全な活用を見てみましょう。複合時制は助動詞と過去分詞から作られています — その仕組みを観察してみましょう!",
    conjugatorSelectLabel: "動詞を選ぶ",
    conjugatorAuxiliaryLabel: "助動詞",
    conjugatorParticipleLabel: "過去分詞",
    tensePresent: "現在",
    tenseImparfait: "半過去",
    tenseFutur: "単純未来",
    tenseFuturAnterieur: "前未来",
    tenseConditionnelPresent: "条件法現在",
    tenseSubjonctifPresent: "接続法現在",
    tenseSubjonctifPasse: "接続法過去",
    tensePasseCompose: "複合過去",
    tensePlusQueParfait: "大過去",
    conjugatorComposedNote: "複合時制 = 助動詞 + 過去分詞。",

    // 聞き取り
    listeningTitle: "リスニング理解",
    listeningIntro: "まずテキストを見ずに聞いて、質問に答えましょう。その後テキストを表示できます。",
    revealTextButton: "テキストを表示する",
    hideTextButton: "テキストを隠す",
    listenBeforeAnswerNote: "答える前に少なくとも一度聞きましょう。",

    // 作文
    writingTitle: "作文",
    writingIntro: "紙や別の文書に答えを書いてから、モデル解答と比較しましょう。自動採点はありません:自己評価が基本です。",
    guidanceLabel: "作文のヒント",
    showModelAnswerButton: "モデル解答を見る",
    hideModelAnswerButton: "モデル解答を隠す",
    markWritingDoneButton: "回答を書きました",
    writingDoneLabel: "作文完了",

    // DELF/DALF試験
    delfTaskTitle: "DELF/DALF試験",
    delfLevelLabel: "レベル",
    delfInstructionsLabel: "指示事項",
    delfGuidanceLabel: "作文のアドバイス",
    delfModelAnswerButton: "モデル解答を見る",

    // 外部リンク
    externalLinksTitle: "もっと学びたい方へ",
    externalLinksIntro: "各週のテーマに関連した本格的なフランス語コンテンツです。これらのリンクは新しいタブで開き、インターネット接続が必要です。",
    openLinkLabel: "開く ↗",

    // レベル診断テスト
    placementQuizTitle: "レベル診断テスト",
    placementQuizIntro: "これらの質問に答えて、ガイド付きプログラムのどの週から始めるべきかを確認しましょう。",
    placementResultTitle: "レベル診断テストの結果",
    placementRecommendationPrefix: "次の週から始めることをお勧めします:",
    jumpToWeekButton: "この週に直接移動する",
    placementRestartButton: "テストをやり直す",
    placementStartFromBeginning: "回答によると、プログラムの最初から始めるのが良いでしょう。",
    placementAllCorrect: "おめでとうございます、テストされたすべての項目をすでに習得しています!最終総まとめから直接始めるか、すべてのコンテンツを自由に探索することができます。",

    // 連続記録(ストリーク)とバッジ
    streakLabel: "連続学習日数",
    streakDays: "日",
    badgesTitle: "獲得したバッジ",
    badgeWeekDone: "週の完了",
    badgeMonthDone: "月間総まとめ達成",
    badgeUnlockedTitle: "実績を解除しました!",
    badgeFirstSteps: "はじめの一歩",
    badgeStreak7: "7日連続",
    badgeStreak30: "30日連続",
    badgeStreak100: "100日連続",
    badgePerfectReading: "読解ノーミス",
    badgePerfect10: "読解ノーミス10回",
    badgeMasteryVocab: "語彙マスター",
    badgeMasteryGrammar: "文法マスター",
    badgeMasteryReading: "読解マスター",
    badgeMasteryDictation: "ディクテマスター",
    dailyGoalTitle: "今日の目標",
    dailyGoalReached: "目標達成 — 素晴らしいペースです!",
    streakCalendarTitle: "学習の記録",
    calendarLess: "少",
    calendarMore: "多",
    mascotWelcome: "こんにちは!今日も少しフランス語を学びましょう。",
    mascotKeepGoing: "いい調子です!その調子で続けましょう。",
    mascotStreak: "{n}日連続 — 素晴らしい継続力です!",
    mascotGoalDone: "今日の目標を達成しました!よくできました。",
    soundOn: "サウンド",
    soundOff: "サウンド オフ",
    themeDark: "ダークモード",
    themeLight: "ライトモード",
    noBadgesYet: "まだバッジはありません。週の総まとめを完了してバッジを獲得しましょう!",

    // 音声速度
    audioSpeedLabel: "音声の速さ",
    speedSlow: "ゆっくり",
    speedNormal: "通常",

    // 翻訳表示(全体設定)
    showTranslationToggle: "翻訳を表示",
    hideTranslationToggle: "翻訳を隠す",

    // 音声認識(実験的機能)
    repeatMicButton: "声に出して繰り返す",
    micListening: "聞き取り中... 今話してください",
    micNotSupported: "このブラウザは音声認識に対応していません。",
    micResultGood: "よく発音できました!",
    micResultRetry: "少し違います — テキストと比較してもう一度試してください。",
    micHeardLabel: "認識された内容:",

    bonusActivitiesLabel: "総まとめのボーナス活動",
    optionalLabel: "(任意)",

    footerCopyright: "© 2026 Nipponmboa Consulting — 無断複写・転載を禁じます。",

    feedbackBannerText: "ベータ版テスト中 — ご意見をお願いします:",
    feedbackBannerLink: "フィードバックフォーム →"
  }
};

let currentUiLang = 'fr';

function t(key) {
  return (UI_STRINGS[currentUiLang] && UI_STRINGS[currentUiLang][key]) || key;
}

// Pour le contenu pédagogique qui a une version FR et une version JA
// (explications de grammaire, questions de lecture, indices de dictée) :
// affiche la version correspondant à la langue d'interface choisie.
// Le français appris lui-même (mots, phrases, textes) reste toujours
// affiché en français, quelle que soit la langue de l'UI.
function loc(frText, jaText) {
  return currentUiLang === 'ja' ? jaText : frText;
}

function setUiLanguage(lang) {
  currentUiLang = (lang === 'ja') ? 'ja' : 'fr';
  localStorage.setItem('lfa-ui-lang', currentUiLang);
  document.documentElement.lang = currentUiLang === 'ja' ? 'ja' : 'fr';
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentUiLang);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
}

function initUiLanguage() {
  const saved = localStorage.getItem('lfa-ui-lang');
  setUiLanguage(saved || 'fr');
}

// --------------------------------------------------------
// Lecture audio française via la synthèse vocale du navigateur.
// --------------------------------------------------------
let cachedVoices = null;
let voicesLoadingPromise = null;

function loadVoices() {
  if (voicesLoadingPromise) return voicesLoadingPromise;
  voicesLoadingPromise = new Promise(resolve => {
    const existing = window.speechSynthesis.getVoices();
    if (existing.length) {
      resolve(existing);
      return;
    }
    let resolved = false;
    const finish = () => {
      if (resolved) return;
      resolved = true;
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener('voiceschanged', finish, { once: true });
    setTimeout(finish, 1200);
  });
  return voicesLoadingPromise;
}

// --------------------------------------------------------
// Préférence de vitesse audio (lent / normal), partagée par tous
// les boutons d'écoute (dictée, lecture, grammaire, vocabulaire).
// --------------------------------------------------------
function getAudioSpeed() {
  return localStorage.getItem('lfa-audio-speed') || 'normal';
}

function setAudioSpeed(speed) {
  localStorage.setItem('lfa-audio-speed', speed === 'slow' ? 'slow' : 'normal');
}

// Effets sonores de gamification (activés par défaut, coupables).
function isSoundEnabled() {
  return localStorage.getItem('lfa-sound-on') !== 'false';
}

function setSoundEnabled(on) {
  localStorage.setItem('lfa-sound-on', on ? 'true' : 'false');
}

// Thème clair / sombre. Par défaut : préférence système, sinon clair.
function getTheme() {
  const saved = localStorage.getItem('lfa-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}

function setTheme(theme) {
  localStorage.setItem('lfa-theme', theme === 'dark' ? 'dark' : 'light');
}

// --------------------------------------------------------
// Traduction en ligne (indépendante de la langue de l'interface) —
// réglage global unique, cohérent sur toutes les pages : le contenu
// s'affiche toujours dans la langue de l'interface (le français par
// défaut) ; ce réglage ajoute simplement la traduction juste en
// dessous quand l'apprenant le souhaite.
// --------------------------------------------------------
function isTranslationVisible() {
  return localStorage.getItem('lfa-translation-visible') === 'true';
}

function setTranslationVisible(visible) {
  localStorage.setItem('lfa-translation-visible', visible ? 'true' : 'false');
}

async function speakFrench(text, rateOverride) {
  if (!('speechSynthesis' in window)) {
    alert(t('speakNotSupported'));
    return;
  }

  if (!cachedVoices) {
    cachedVoices = await loadVoices();
  }
  const frenchVoice = cachedVoices.find(v => v.lang && v.lang.toLowerCase().startsWith('fr'));

  const speed = getAudioSpeed();
  const rate = rateOverride || (speed === 'slow' ? 0.68 : 0.92);

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'fr-FR';
  utterance.rate = rate;
  if (frenchVoice) utterance.voice = frenchVoice;

  utterance.onerror = () => {
    if (!frenchVoice) {
      alert(t('noFrenchVoiceWarning'));
    } else {
      alert(t('speakErrorWarning'));
    }
  };

  window.speechSynthesis.speak(utterance);
}
