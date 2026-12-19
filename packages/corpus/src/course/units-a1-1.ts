import type { CourseUnit } from "../schemas";

export const COURSE_UNITS_A1_1: CourseUnit[] = [
  {
    id: "unit_01_greetings_sein",
    unitNumber: 1,
    spiralStage: "STAGE_A1_1",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 12,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 1, 3, 11",
    oneRuleSummary: {
      fr: "1 seule règle : dire qui tu es et où tu es avec « sein » (ich bin, du bist, er/sie ist, Sie sind). Dans une question Oui/Non, le verbe passe devant (« Bist du...? »).",
      en: "1 single rule: state who and where you are with 'sein' (ich bin, du bist, er/sie ist, Sie sind). In a Yes/No question, put the verb first ('Bist du...?').",
    },
    recycledUnitNumbers: [],
    recycledRatioPercent: 0,
    title: {
      fr: "Saluer et dire qui on est (ich, du, Sie + sein)",
      en: "Greetings & Saying Who You Are (ich, du, Sie + sein)",
    },
    goal: {
      fr: "Se présenter, demander qui est quelqu'un ou où il est, et répondre oui ou non sans traduire.",
      en: "Introduce yourself, ask who or where someone is, and answer yes or no directly.",
    },
    grammarModuleId: "mod_msl_sounds",
    unitCoachTip: {
      fr: "Retiens le trio de base : ich -> bin, du -> bist, Sie (poli) -> sind.",
      en: "Lock in the core trio: ich -> bin, du -> bist, formal Sie -> sind.",
    },
    essentialLexemeIds: [
      "fnd_surv_greetings",
      "fnd_pron_ich_du",
      "fnd_pron_sie_polite",
      "fnd_verb_sein",
      "fnd_neg_ja_nein_doch",
      "fnd_q_wer_was",
    ],
    dialogueId: "dlg_berlin_kiez_intro_01",
    recommendedRootId: "root_v_kommen",
    unitDialogue: {
      location: "Berlin-Mitte · Hausflur",
      title: {
        fr: "Premier bonjour dans l'entrée",
        en: "First Hello in the Hallway",
      },
      lines: [
        {
          speaker: "Jonas",
          german: "Hallo! Ich bin Jonas. Wer bist du?",
          translation: {
            fr: "Salut ! Je suis Jonas. Qui es-tu ?",
            en: "Hello! I am Jonas. Who are you?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Hallo Jonas! Ich bin Zacharie. Ich bin neu hier in Berlin.",
          translation: {
            fr: "Salut Jonas ! Je suis Zacharie. Je suis nouveau ici à Berlin.",
            en: "Hello Jonas! I am Zacharie. I am new here in Berlin.",
          },
        },
        {
          speaker: "Jonas",
          german: "Bist du aus Frankreich?",
          translation: {
            fr: "Es-tu de France ?",
            en: "Are you from France?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Nein, ich bin aus Kanada. Tschüss!",
          translation: {
            fr: "Non, je suis du Canada. Salut !",
            en: "No, I am from Canada. Bye!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_01_a",
        questionDe: "Ist Zacharie neu in Berlin?",
        questionTranslation: {
          fr: "Est-ce que Zacharie est nouveau à Berlin ?",
          en: "Is Zacharie new in Berlin?",
        },
        optionsDe: [
          "Ja, er ist neu in Berlin.",
          "Nein, Jonas ist aus Kanada.",
          "Nein, er ist in Frankreich.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Zacharie dit : « Ich bin neu hier in Berlin. »",
          en: "Zacharie says: 'Ich bin neu hier in Berlin.'",
        },
      },
      {
        id: "ucmp_01_b",
        questionDe: "Ist Zacharie aus Frankreich?",
        questionTranslation: {
          fr: "Est-ce que Zacharie vient de France ?",
          en: "Is Zacharie from France?",
        },
        optionsDe: ["Ja, aus Frankreich.", "Nein, er ist aus Kanada.", "Ja, er ist Jonas."],
        correctIndex: 1,
        explanation: {
          fr: "Il répond : « Nein, ich bin aus Kanada. »",
          en: "He answers: 'Nein, ich bin aus Kanada.'",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_01_a",
        interlocutorDe: "Hallo! Wer bist du?",
        interlocutorTranslation: {
          fr: "Salut ! Qui es-tu ?",
          en: "Hello! Who are you?",
        },
        situationIcons: ["🇨🇦 Kanada", "📍 Berlin"],
        replyIntent: {
          fr: "Je suis du Canada et je suis nouveau à Berlin.",
          en: "I am from Canada and I am new in Berlin.",
        },
        targetTokens: ["ich", "bin", "aus", "Kanada", "und", "neu", "in", "Berlin"],
        distractorTokens: ["bist", "ist", "sind"],
        punctuation: ".",
        targetGerman: "Ich bin aus Kanada und neu in Berlin.",
        focusLexemeId: "fnd_verb_sein",
        coachingHint: {
          fr: "Avec « ich », le verbe être est toujours « bin » (jamais bist ni ist).",
          en: "With 'ich', 'sein' is always 'bin' (never 'bist' or 'ist').",
        },
      },
      {
        id: "uasm_01_b",
        interlocutorDe: "Ich bin Lena.",
        interlocutorTranslation: {
          fr: "Je suis Lena.",
          en: "I am Lena.",
        },
        situationIcons: ["❓", "👋"],
        replyIntent: {
          fr: "Es-tu nouvelle ici aussi ? (tutoiement)",
          en: "Are you new here too? (informal)",
        },
        targetTokens: ["bist", "du", "auch", "neu", "hier"],
        distractorTokens: ["bin", "ist", "sind"],
        punctuation: "?",
        targetGerman: "Bist du auch neu hier?",
        focusLexemeId: "fnd_pron_ich_du",
        coachingHint: {
          fr: "Pour une question Oui/Non avec « du », commence directement par le verbe « bist » devant « du ».",
          en: "For a Yes/No question with 'du', open directly with 'bist' ahead of 'du'.",
        },
      },
      {
        id: "uasm_01_c",
        interlocutorDe: "Guten Tag! Ich bin Frau Weber.",
        interlocutorTranslation: {
          fr: "Bonjour ! Je suis madame Weber.",
          en: "Good day! I am Ms. Weber.",
        },
        situationIcons: ["🎩", "📍 Berlin"],
        replyIntent: {
          fr: "Êtes-vous de Berlin ? (vouvoiement poli)",
          en: "Are you from Berlin? (polite formal)",
        },
        targetTokens: ["sind", "Sie", "aus", "Berlin"],
        distractorTokens: ["bist", "ist", "du"],
        punctuation: "?",
        targetGerman: "Sind Sie aus Berlin?",
        focusLexemeId: "fnd_pron_sie_polite",
        coachingHint: {
          fr: "Avec une adulte qu'on vouvoie (Frau Weber), utilise « Sie » (majuscule) avec « sind » en tête de question.",
          en: "With formal 'Sie' (Ms. Weber), pair capitalized 'Sie' with 'sind' at the front of the question.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_01_a",
        interlocutorDe: "Bist du aus Kanada?",
        cuePrompt: {
          fr: "Oui, je ___ du Canada. (verbe être avec ich)",
          en: "Yes, I ___ from Canada. ('sein' with ich)",
        },
        clozeTemplateDe: "Ja, ich ___ aus Kanada.",
        expectedAnswerDe: "bin",
        fullSentenceDe: "Ja, ich bin aus Kanada.",
        focusLexemeId: "fnd_verb_sein",
        explanation: {
          fr: "ich -> bin.",
          en: "ich -> bin.",
        },
      },
      {
        id: "urec_01_b",
        interlocutorDe: "Hallo! Ich bin Zacharie.",
        cuePrompt: {
          fr: "Et qui ___-tu ? (verbe être avec du)",
          en: "And who ___ you? ('sein' with du)",
        },
        clozeTemplateDe: "Und wer ___ du?",
        expectedAnswerDe: "bist",
        fullSentenceDe: "Und wer bist du?",
        focusLexemeId: "fnd_pron_ich_du",
        explanation: {
          fr: "du -> bist.",
          en: "du -> bist.",
        },
      },
      {
        id: "urec_01_c",
        interlocutorDe: "Guten Tag, Herr Meyer.",
        cuePrompt: {
          fr: "___-vous ici à Berlin aujourd'hui ? (vouvoiement poli avec Sie)",
          en: "___ you here in Berlin today? (formal 'sein' with Sie)",
        },
        clozeTemplateDe: "___ Sie heute in Berlin?",
        expectedAnswerDe: "Sind",
        acceptedVariantsDe: ["sind"],
        fullSentenceDe: "Sind Sie heute in Berlin?",
        focusLexemeId: "fnd_pron_sie_polite",
        explanation: {
          fr: "Vouvoiement « Sie » -> Sind Sie...?",
          en: "Formal 'Sie' -> Sind Sie...?",
        },
      },
    ],
  },
  {
    id: "unit_02_origins_present_verbs",
    unitNumber: 2,
    spiralStage: "STAGE_A1_1",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 13,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 2, 4, 10",
    oneRuleSummary: {
      fr: "1 seule règle : les terminaisons du présent : ich -e (wohne), du -st (wohnst), er/sie -t (wohnt), wir/Sie -en (wohnen). Exception fréquente : sprechen -> du sprichst.",
      en: "1 single rule: Present endings: ich -e (wohne), du -st (wohnst), er/sie -t (wohnt), wir/Sie -en (wohnen). Key vowel shift: sprechen -> du sprichst.",
    },
    recycledUnitNumbers: [1],
    recycledRatioPercent: 82,
    title: {
      fr: "Origine, quartier et langues (Présent -e/-st/-t/-en & W-Fragen)",
      en: "Origin, Neighborhood & Languages (Present -e/-st/-t/-en & W-Questions)",
    },
    goal: {
      fr: "Conjuguer les verbes de présentation (kommen, wohnen, heißen, lernen, sprechen) et poser des questions en Wo / Woher / Wie.",
      en: "Conjugate core introduction verbs (kommen, wohnen, heißen, lernen, sprechen) and ask Wo / Woher / Wie questions.",
    },
    grammarModuleId: "mod_msl_sounds",
    unitCoachTip: {
      fr: "Dans une question avec mot interrogatif (Woher, Wo, Wie), le verbe vient tout de suite en 2e position : Woher kommst du?",
      en: "In any W-question (Woher, Wo, Wie), the conjugated verb locks into Position 2: Woher kommst du?",
    },
    essentialLexemeIds: [
      "fnd_verb_heissen_wohnen",
      "fnd_verb_sprechen_lernen",
      "fnd_q_wo_wohin_woher",
      "fnd_surv_slowly_repeat",
      "fnd_pron_er_sie_es",
      "fnd_pron_wir_ihr",
    ],
    recommendedRootId: "root_v_sprechen",
    unitDialogue: {
      location: "Berlin-Kreuzberg · Hof",
      title: {
        fr: "D'où viens-tu et quelles langues parles-tu ?",
        en: "Where Are You From and What Languages Do You Speak?",
      },
      lines: [
        {
          speaker: "Lena",
          german: "Hallo! Wie heißt du und woher kommst du?",
          translation: {
            fr: "Salut ! Comment t'appelles-tu et d'où viens-tu ?",
            en: "Hello! What is your name and where do you come from?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ich heiße Zacharie. Ich komme aus Kanada und wohne jetzt in Berlin.",
          translation: {
            fr: "Je m'appelle Zacharie. Je viens du Canada et j'habite maintenant à Berlin.",
            en: "My name is Zacharie. I come from Canada and live in Berlin now.",
          },
        },
        {
          speaker: "Lena",
          german: "Sprichst du Französisch und Englisch?",
          translation: {
            fr: "Parles-tu français et anglais ?",
            en: "Do you speak French and English?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, und ich lerne jetzt Deutsch!",
          translation: {
            fr: "Oui, et j'apprends maintenant l'allemand !",
            en: "Yes, and I am learning German now!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_02_a",
        questionDe: "Wo wohnt Zacharie jetzt?",
        questionTranslation: {
          fr: "Où habite Zacharie maintenant ?",
          en: "Where does Zacharie live now?",
        },
        optionsDe: [
          "Er wohnt jetzt in Kanada.",
          "Er wohnt jetzt in Berlin.",
          "Er wohnt in Frankreich.",
        ],
        correctIndex: 1,
        explanation: {
          fr: "Il vient du Canada (aus Kanada), mais il habite maintenant à Berlin (wohnt jetzt in Berlin).",
          en: "He comes from Canada, and lives in Berlin now ('wohnt jetzt in Berlin').",
        },
      },
      {
        id: "ucmp_02_b",
        questionDe: "Welche Sprache lernt Zacharie?",
        questionTranslation: {
          fr: "Quelle langue Zacharie apprend-il ?",
          en: "Which language is Zacharie learning?",
        },
        optionsDe: ["Er lernt Deutsch.", "Er lernt Französisch.", "Er lernt kein Deutsch."],
        correctIndex: 0,
        explanation: {
          fr: "Il parle déjà français et anglais, et il apprend l'allemand (« ich lerne jetzt Deutsch »).",
          en: "He already speaks French and English and is learning German ('ich lerne jetzt Deutsch').",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_02_a",
        interlocutorDe: "Woher kommst du und wo wohnst du?",
        interlocutorTranslation: {
          fr: "D'où viens-tu et où habites-tu ?",
          en: "Where do you come from and where do you live?",
        },
        situationIcons: ["🇨🇦 Kanada", "🏠 Berlin"],
        replyIntent: {
          fr: "Je viens du Canada et j'habite à Berlin.",
          en: "I come from Canada and live in Berlin.",
        },
        targetTokens: ["ich", "komme", "aus", "Kanada", "und", "wohne", "in", "Berlin"],
        distractorTokens: ["kommst", "wohnst", "nach"],
        punctuation: ".",
        targetGerman: "Ich komme aus Kanada und wohne in Berlin.",
        focusLexemeId: "fnd_verb_heissen_wohnen",
        coachingHint: {
          fr: "Avec « ich », la terminaison est « -e » (komme, wohne). Origine = « aus Kanada », ville actuelle = « in Berlin ».",
          en: "With 'ich', use the '-e' ending (komme, wohne). Origin takes 'aus Kanada', current city takes 'in Berlin'.",
        },
      },
      {
        id: "uasm_02_b",
        interlocutorDe: "Ich komme aus Montreal.",
        interlocutorTranslation: {
          fr: "Je viens de Montréal.",
          en: "I come from Montreal.",
        },
        situationIcons: ["❓", "🗣️"],
        replyIntent: {
          fr: "Parles-tu français aussi ? (tutoiement)",
          en: "Do you speak French too? (informal)",
        },
        targetTokens: ["sprichst", "du", "auch", "Französisch"],
        distractorTokens: ["sprechst", "spreche", "sprechen"],
        punctuation: "?",
        targetGerman: "Sprichst du auch Französisch?",
        focusLexemeId: "fnd_verb_sprechen_lernen",
        coachingHint: {
          fr: "Attention au changement e -> i de « sprechen » avec « du » : du sprichst (jamais sprechst) !",
          en: "Watch the e -> i vowel shift on 'sprechen' with 'du': du sprichst (never 'sprechst').",
        },
      },
      {
        id: "uasm_02_c",
        interlocutorDe: "Entschuldigung, Sie sprechen sehr schnell.",
        interlocutorTranslation: {
          fr: "Excusez-moi, vous parlez très vite.",
          en: "Excuse me, you are speaking very fast.",
        },
        situationIcons: ["🎩", "🗣️"],
        replyIntent: {
          fr: "Parlez-vous anglais ? (vouvoiement poli)",
          en: "Do you speak English? (polite formal)",
        },
        targetTokens: ["sprechen", "Sie", "Englisch"],
        distractorTokens: ["sprichst", "spricht", "du"],
        punctuation: "?",
        targetGerman: "Sprechen Sie Englisch?",
        focusLexemeId: "fnd_surv_slowly_repeat",
        coachingHint: {
          fr: "Avec le vouvoiement « Sie », le verbe garde toujours sa forme complète en « -en » : Sprechen Sie...?",
          en: "With formal 'Sie', the verb always keeps its full '-en' form: Sprechen Sie...?",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_02_a",
        interlocutorDe: "Wo wohnst du jetzt?",
        cuePrompt: {
          fr: "J'habite maintenant à Berlin.",
          en: "I live in Berlin now.",
        },
        clozeTemplateDe: "Ich ___ jetzt in Berlin.",
        expectedAnswerDe: "wohne",
        acceptedVariantsDe: ["lebe"],
        fullSentenceDe: "Ich wohne jetzt in Berlin.",
        focusLexemeId: "fnd_verb_heissen_wohnen",
        explanation: {
          fr: "ich -> wohne (terminaison -e).",
          en: "ich -> wohne ('-e' ending).",
        },
      },
      {
        id: "urec_02_b",
        interlocutorDe: "Ich lerne Deutsch.",
        cuePrompt: {
          fr: "___-tu aussi anglais ? (verbe sprechen avec du, attention e -> i)",
          en: "Do you ___ English too? ('sprechen' with du, watch e -> i)",
        },
        clozeTemplateDe: "___ du auch Englisch?",
        expectedAnswerDe: "Sprichst",
        acceptedVariantsDe: ["sprichst"],
        fullSentenceDe: "Sprichst du auch Englisch?",
        focusLexemeId: "fnd_verb_sprechen_lernen",
        explanation: {
          fr: "sprechen change e -> i au singulier : du sprichst.",
          en: "sprechen shifts e -> i in singular: du sprichst.",
        },
      },
      {
        id: "urec_02_c",
        interlocutorDe: "Ich bin aus Québec.",
        cuePrompt: {
          fr: "Et ___ viens-tu ? (mot interrogatif « d'où »)",
          en: "And ___ do you come from? (question word 'where from')",
        },
        clozeTemplateDe: "Und ___ kommst du?",
        expectedAnswerDe: "woher",
        acceptedVariantsDe: ["Woher"],
        fullSentenceDe: "Und woher kommst du?",
        focusLexemeId: "fnd_q_wo_wohin_woher",
        explanation: {
          fr: "Wo = où (statique), Woher = d'où (origine).",
          en: "Wo = where (location), Woher = where from (origin).",
        },
      },
    ],
  },
  {
    id: "unit_03_cafe_haben_moechten",
    unitNumber: 3,
    spiralStage: "STAGE_A1_1",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 13,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 3, 11",
    oneRuleSummary: {
      fr: "1 seule règle : commander poliment avec « ich möchte... » (sans -t à er/sie möchte !) et vérifier ce qu'il y a avec « haben » (ich habe, du hast, er hat, Haben Sie...?).",
      en: "1 single rule: order politely with 'ich möchte...' and ask availability with 'haben' (ich habe, du hast, er hat, Haben Sie...?).",
    },
    recycledUnitNumbers: [1, 2],
    recycledRatioPercent: 83,
    title: {
      fr: "Commander simplement au café (ich möchte, haben, bitte/danke)",
      en: "Ordering Simply at a Cafe (ich möchte, haben, bitte/danke)",
    },
    goal: {
      fr: "Commander un café, un thé ou de l'eau (avec ou sans lait, sur place ou pour emporter) sans grammaire compliquée.",
      en: "Order coffee, tea, or water (with or without milk, here or to go) naturally at a Berlin counter.",
    },
    grammarModuleId: "mod_concept_valenz",
    unitCoachTip: {
      fr: "Ne complique rien au niveau A1.1 : « Ich möchte Kaffee mit Milch, bitte » ou « Ein Wasser zum Mitnehmen, bitte » fonctionne dans tous les cafés de Berlin.",
      en: "Keep A1.1 crisp and natural: 'Ich möchte Kaffee mit Milch, bitte' or 'Ein Wasser zum Mitnehmen, bitte' works at every Berlin counter.",
    },
    essentialLexemeIds: [
      "fnd_mod_moechten",
      "fnd_verb_haben",
      "fnd_surv_drinks_cafe",
      "fnd_surv_polite_bitte_danke",
      "fnd_surv_cafe_water_card",
      "fnd_glue_und_aber_oder",
    ],
    dialogueId: "dlg_berlin_baeckerei_01",
    recommendedRootId: "root_v_nehmen",
    unitDialogue: {
      location: "Berlin-Prenzlauer Berg · Café",
      title: {
        fr: "Un café et une eau au comptoir",
        en: "Coffee and Water at the Counter",
      },
      lines: [
        {
          speaker: "Barista",
          german: "Guten Morgen! Was möchten Sie?",
          translation: {
            fr: "Bonjour ! Que désirez-vous ?",
            en: "Good morning! What would you like?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Guten Morgen! Ich möchte Kaffee mit Milch, bitte. Haben Sie auch Tee?",
          translation: {
            fr: "Bonjour ! Je voudrais un café avec du lait, s'il vous plaît. Avez-vous aussi du thé ?",
            en: "Good morning! I would like coffee with milk, please. Do you have tea too?",
          },
        },
        {
          speaker: "Barista",
          german: "Ja, wir haben Tee. Möchten Sie das zum Mitnehmen?",
          translation: {
            fr: "Oui, nous avons du thé. Voulez-vous ça pour emporter ?",
            en: "Yes, we have tea. Would you like that to go?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, zum Mitnehmen, bitte. Danke!",
          translation: {
            fr: "Oui, pour emporter, s'il vous plaît. Merci !",
            en: "Yes, to go, please. Thank you!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_03_a",
        questionDe: "Wie möchte Zacharie den Kaffee?",
        questionTranslation: {
          fr: "Comment Zacharie veut-il son café ?",
          en: "How does Zacharie want his coffee?",
        },
        optionsDe: ["Kaffee ohne Milch.", "Kaffee mit Milch.", "Nur Wasser."],
        correctIndex: 1,
        explanation: {
          fr: "Il demande : « Ich möchte Kaffee mit Milch, bitte. »",
          en: "He orders: 'Ich möchte Kaffee mit Milch, bitte.'",
        },
      },
      {
        id: "ucmp_03_b",
        questionDe: "Trinkt Zacharie im Café oder unterwegs?",
        questionTranslation: {
          fr: "Est-ce qu'il boit sur place ou pour emporter ?",
          en: "Is he drinking in the cafe or taking it to go?",
        },
        optionsDe: ["Zum Mitnehmen.", "Er bleibt im Café.", "Er kauft nichts."],
        correctIndex: 0,
        explanation: {
          fr: "Il confirme : « Ja, zum Mitnehmen, bitte. »",
          en: "He confirms: 'Ja, zum Mitnehmen, bitte.'",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_03_a",
        interlocutorDe: "Hallo! Was möchten Sie?",
        interlocutorTranslation: {
          fr: "Bonjour ! Que voudriez-vous ?",
          en: "Hello! What would you like?",
        },
        situationIcons: ["🍵", "🚫 🥛", "🥡"],
        replyIntent: {
          fr: "Je voudrais du thé sans lait pour emporter, s'il vous plaît.",
          en: "I would like tea without milk to go, please.",
        },
        targetTokens: ["ich", "möchte", "Tee", "ohne", "Milch", "zum", "Mitnehmen", "bitte"],
        distractorTokens: ["mit", "möchtest", "haben"],
        punctuation: ".",
        targetGerman: "Ich möchte Tee ohne Milch zum Mitnehmen bitte.",
        focusLexemeId: "fnd_mod_moechten",
        coachingHint: {
          fr: "Avec « ich » -> « möchte » ; sans lait = « ohne Milch » (mit = avec).",
          en: "With 'ich' -> 'möchte'; without milk = 'ohne Milch' ('mit' = with).",
        },
      },
      {
        id: "uasm_03_b",
        interlocutorDe: "Guten Tag! Bitte schön?",
        interlocutorTranslation: {
          fr: "Bonjour ! Je vous écoute ?",
          en: "Good day! How can I help you?",
        },
        situationIcons: ["❓", "🎩", "💧"],
        replyIntent: {
          fr: "Excusez-moi, avez-vous aussi de l'eau ?",
          en: "Excuse me, do you also have water?",
        },
        targetTokens: ["entschuldigung", "haben", "Sie", "auch", "Wasser"],
        distractorTokens: ["hast", "hat", "du"],
        punctuation: "?",
        targetGerman: "Entschuldigung haben Sie auch Wasser?",
        focusLexemeId: "fnd_verb_haben",
        coachingHint: {
          fr: "Vouvoiement « Sie » -> « haben Sie » (du -> hast, er -> hat).",
          en: "Formal 'Sie' -> 'haben Sie' ('hast' is for 'du', 'hat' for 'er/sie').",
        },
      },
      {
        id: "uasm_03_c",
        interlocutorDe: "Ich trinke Kaffee. Und du?",
        interlocutorTranslation: {
          fr: "Je bois du café. Et toi ?",
          en: "I am drinking coffee. And you?",
        },
        situationIcons: ["❓", "⏰", "☕"],
        replyIntent: {
          fr: "As-tu le temps pour un café maintenant ?",
          en: "Do you have time for coffee right now?",
        },
        targetTokens: ["hast", "du", "jetzt", "Zeit"],
        distractorTokens: ["habst", "haben", "hat"],
        punctuation: "?",
        targetGerman: "Hast du jetzt Zeit?",
        focusLexemeId: "fnd_verb_haben",
        coachingHint: {
          fr: "« haben » perd son « b » avec du/er : du hast, er hat (jamais habst) !",
          en: "'haben' drops its 'b' on du/er: du hast, er hat (never 'habst').",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_03_a",
        interlocutorDe: "Was möchten Sie trinken?",
        cuePrompt: {
          fr: "Je ___ de l'eau, s'il vous plaît. (verbe möchten avec ich)",
          en: "I ___ water, please. ('möchten' with ich)",
        },
        clozeTemplateDe: "Ich ___ Wasser, bitte.",
        expectedAnswerDe: "möchte",
        fullSentenceDe: "Ich möchte Wasser, bitte.",
        focusLexemeId: "fnd_mod_moechten",
        explanation: {
          fr: "ich möchte = je voudrais.",
          en: "ich möchte = I would like.",
        },
      },
      {
        id: "urec_03_b",
        interlocutorDe: "Wir gehen ins Café.",
        cuePrompt: {
          fr: "___-tu faim ou soif ? (verbe haben avec du)",
          en: "Do you ___ hunger? ('haben' with du)",
        },
        clozeTemplateDe: "___ du Hunger?",
        expectedAnswerDe: "Hast",
        acceptedVariantsDe: ["hast"],
        fullSentenceDe: "Hast du Hunger?",
        focusLexemeId: "fnd_verb_haben",
        explanation: {
          fr: "du -> hast (sans b) + nom Hunger.",
          en: "du -> hast (drops the 'b').",
        },
      },
      {
        id: "urec_03_c",
        interlocutorDe: "Möchten Sie Milch?",
        cuePrompt: {
          fr: "Non, ___ lait, merci. (« sans » en allemand)",
          en: "No, ___ milk, thank you. ('without' in German)",
        },
        clozeTemplateDe: "Nein, ___ Milch, danke.",
        expectedAnswerDe: "ohne",
        acceptedVariantsDe: ["Ohne"],
        fullSentenceDe: "Nein, ohne Milch, danke.",
        focusLexemeId: "fnd_surv_drinks_cafe",
        explanation: {
          fr: "mit = avec, ohne = sans.",
          en: "mit = with, ohne = without.",
        },
      },
    ],
  },
  {
    id: "unit_04_articles_kein_nicht",
    unitNumber: 4,
    spiralStage: "STAGE_A1_1",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 15, 16",
    oneRuleSummary: {
      fr: "1 seule règle : pour nier un NOM sans article ou avec ein/eine, utilise « kein » (masc./neutre) ou « keine » (fém./pluriel). Pour nier un VERBE, un ADJECTIF ou un LIEU, utilise « nicht ».",
      en: "1 single rule: to negate an indefinite NOUN, use 'kein' (der/das) or 'keine' (die/plural). To negate a VERB, ADJECTIVE, or PLACE, use 'nicht'.",
    },
    recycledUnitNumbers: [1, 2, 3],
    recycledRatioPercent: 85,
    title: {
      fr: "Articles (der/das/die, ein/eine) et dire non (kein vs nicht)",
      en: "Articles (der/das/die, ein/eine) & Saying No (kein vs nicht)",
    },
    goal: {
      fr: "Choisir sans hésiter entre kein/keine (zéro exemplaire d'un nom) et nicht (nier une action, un prix ou un lieu).",
      en: "Choose cleanly between kein/keine (zero of a noun) and nicht (negating an action, quality, or place).",
    },
    grammarModuleId: "mod_concept_monoflexion",
    unitCoachTip: {
      fr: "Regarde juste le mot qui suit : ein Brot -> kein Brot ; eine Karte -> keine Karte ; teuer / hier / wohne -> nicht !",
      en: "Look right after the negation: ein Brot -> kein Brot; eine Karte -> keine Karte; teuer / hier / wohne -> nicht!",
    },
    essentialLexemeIds: [
      "fnd_surv_articles_core",
      "fnd_neg_nicht_vs_kein",
      "fnd_time_money_euro",
      "lex_n_broetchen_01",
      "fnd_glue_gern_schon_noch",
    ],
    recommendedRootId: "root_v_kaufen",
    unitDialogue: {
      location: "Berlin-Neukölln · Bäckerei",
      title: {
        fr: "Pas d'argent comptant à la boulangerie",
        en: "No Cash at the Bakery",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Hallo! Ich möchte ein Brot und ein Brötchen, bitte.",
          translation: {
            fr: "Bonjour ! Je voudrais un pain et un petit pain, s'il vous plaît.",
            en: "Hello! I would like a loaf of bread and a roll, please.",
          },
        },
        {
          speaker: "Bäcker",
          german: "Das ist nicht teuer: drei Euro, bitte. Haben Sie Bargeld?",
          translation: {
            fr: "Ce n'est pas cher : trois euros, s'il vous plaît. Avez-vous de l'argent comptant ?",
            en: "That is not expensive: three euros, please. Do you have cash?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Nein, ich habe leider kein Bargeld. Ich habe nur eine Karte.",
          translation: {
            fr: "Non, je n'ai malheureusement pas d'argent comptant. J'ai seulement une carte.",
            en: "No, unfortunately I have no cash. I only have a card.",
          },
        },
        {
          speaker: "Bäcker",
          german: "Kein Problem, mit Karte geht hier auch!",
          translation: {
            fr: "Pas de problème, par carte ça fonctionne ici aussi !",
            en: "No problem, paying by card works here too!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_04_a",
        questionDe: "Hat Zacharie Bargeld?",
        questionTranslation: {
          fr: "Est-ce que Zacharie a de l'argent comptant ?",
          en: "Does Zacharie have cash?",
        },
        optionsDe: [
          "Ja, er hat drei Euro Bargeld.",
          "Nein, er hat kein Bargeld, nur eine Karte.",
          "Nein, er hat keine Karte.",
        ],
        correctIndex: 1,
        explanation: {
          fr: "das Bargeld (neutre) -> « kein Bargeld » ; die Karte (féminin) -> « eine Karte ».",
          en: "das Bargeld (neuter) -> 'kein Bargeld'; die Karte (feminine) -> 'eine Karte'.",
        },
      },
      {
        id: "ucmp_04_b",
        questionDe: "Ist das Brot teuer?",
        questionTranslation: {
          fr: "Est-ce que le pain est cher ?",
          en: "Is the bread expensive?",
        },
        optionsDe: ["Ja, sehr teuer.", "Nein, das ist nicht teuer.", "Es kostet zehn Euro."],
        correctIndex: 1,
        explanation: {
          fr: "« teuer » est un adjectif, donc on le nie avec « nicht » : « nicht teuer ».",
          en: "'teuer' is an adjective, so it is negated with 'nicht': 'nicht teuer'.",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_04_a",
        interlocutorDe: "Nur Barzahlung bitte! Haben Sie Bargeld?",
        interlocutorTranslation: {
          fr: "Paiement comptant seulement ! Avez-vous du comptant ?",
          en: "Cash only please! Do you have cash?",
        },
        situationIcons: ["❌", "💶"],
        replyIntent: {
          fr: "Je n'ai malheureusement pas d'argent comptant.",
          en: "Unfortunately I do not have any cash.",
        },
        targetTokens: ["ich", "habe", "leider", "kein", "Bargeld"],
        distractorTokens: ["nicht", "keine", "hast"],
        punctuation: ".",
        targetGerman: "Ich habe leider kein Bargeld.",
        focusLexemeId: "fnd_neg_nicht_vs_kein",
        coachingHint: {
          fr: "« das Bargeld » est un nom neutre -> on le nie avec « kein » (keine = féminin/pluriel, nicht = verbe/adjectif).",
          en: "'das Bargeld' is a neuter noun -> negate it with 'kein' ('keine' is fem./plural, 'nicht' is for verbs/adjectives).",
        },
      },
      {
        id: "uasm_04_b",
        interlocutorDe: "Wohnst du noch in Montreal?",
        interlocutorTranslation: {
          fr: "Habites-tu encore à Montréal ?",
          en: "Do you still live in Montreal?",
        },
        situationIcons: ["❌ 📍 Montreal"],
        replyIntent: {
          fr: "Non, je n'habite plus à Montréal.",
          en: "No, I do not live in Montreal anymore.",
        },
        targetTokens: ["nein", "ich", "wohne", "nicht", "mehr", "in", "Montreal"],
        distractorTokens: ["kein", "keine", "wohnst"],
        punctuation: ".",
        targetGerman: "Nein ich wohne nicht mehr in Montreal.",
        focusLexemeId: "fnd_neg_nicht_vs_kein",
        coachingHint: {
          fr: "Ici tu nies le verbe/lieu « wohne in Montreal » (pas un nom avec ein) -> « nicht mehr » !",
          en: "Here you negate living in Montreal (verb + place, not an indefinite noun) -> 'nicht mehr'!",
        },
      },
      {
        id: "uasm_04_c",
        interlocutorDe: "Hast du heute Zeit für Tee?",
        interlocutorTranslation: {
          fr: "As-tu du temps pour un thé aujourd'hui ?",
          en: "Do you have time for tea today?",
        },
        situationIcons: ["❌", "⏰"],
        replyIntent: {
          fr: "Je n'ai malheureusement pas le temps aujourd'hui.",
          en: "Unfortunately I have no time today.",
        },
        targetTokens: ["ich", "habe", "heute", "leider", "keine", "Zeit"],
        distractorTokens: ["kein", "nicht", "hast"],
        punctuation: ".",
        targetGerman: "Ich habe heute leider keine Zeit.",
        focusLexemeId: "fnd_surv_articles_core",
        coachingHint: {
          fr: "« die Zeit » est féminin (die -> eine -> keine) : « Ich habe keine Zeit » !",
          en: "'die Zeit' is feminine (die -> eine -> keine): 'Ich habe keine Zeit'!",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_04_a",
        interlocutorDe: "Ist der Kaffee teuer?",
        cuePrompt: {
          fr: "Non, le café n'est ___ cher. (nier l'adjectif teuer)",
          en: "No, the coffee is ___ expensive. (negate adjective 'teuer')",
        },
        clozeTemplateDe: "Nein, der Kaffee ist ___ teuer.",
        expectedAnswerDe: "nicht",
        fullSentenceDe: "Nein, der Kaffee ist nicht teuer.",
        focusLexemeId: "fnd_neg_nicht_vs_kein",
        explanation: {
          fr: "Devant un adjectif (teuer, gut, neu) -> toujours « nicht ».",
          en: "Before an adjective (teuer, gut, neu) -> always 'nicht'.",
        },
      },
      {
        id: "urec_04_b",
        interlocutorDe: "Haben Sie eine Karte?",
        cuePrompt: {
          fr: "Non, je n'ai pas de carte.",
          en: "No, I have no card.",
        },
        clozeTemplateDe: "Nein, ich habe ___ Karte.",
        expectedAnswerDe: "keine",
        fullSentenceDe: "Nein, ich habe keine Karte.",
        focusLexemeId: "fnd_surv_articles_core",
        explanation: {
          fr: "die Karte -> eine Karte -> keine Karte (avec -e).",
          en: "die Karte -> eine Karte -> keine Karte (with '-e').",
        },
      },
      {
        id: "urec_04_c",
        interlocutorDe: "Trinkst du Milch?",
        cuePrompt: {
          fr: "Mais si ! (« si ! » pour contredire une question négative : Trinkst du keine Milch?)",
          en: "Actually yes! (German word that flips a negative question 'Trinkst du keine Milch?')",
        },
        clozeTemplateDe: "Trinkst du keine Milch? - ___, ich trinke gern Milch!",
        expectedAnswerDe: "Doch",
        acceptedVariantsDe: ["doch"],
        fullSentenceDe: "Trinkst du keine Milch? - Doch, ich trinke gern Milch!",
        focusLexemeId: "fnd_neg_ja_nein_doch",
        explanation: {
          fr: "« Doch! » est l'équivalent exact de notre « Mais si / Ben oui ! » face à une question négative.",
          en: "'Doch!' overturns a negative question ('Don't you drink milk? - Yes I do!').",
        },
      },
    ],
  },
  {
    id: "unit_05_numbers_clock_v2",
    unitNumber: 5,
    spiralStage: "STAGE_A1_1",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 10, 12",
    oneRuleSummary: {
      fr: "1 seule règle : le verbe conjugué est boulonné en Position 2 ! Si tu commences par le temps (« Heute », « Um acht Uhr »), le sujet glisse juste derrière le verbe (« Heute arbeite ich »). Et « halb drei » = 14 h 30 (mi-chemin vers 3 h).",
      en: "1 single rule: the conjugated verb is bolted to Position 2! Start with a time word ('Heute', 'Um acht Uhr') and the subject slides right after the verb ('Heute arbeite ich'). And 'halb drei' = 2:30 (halfway to 3).",
    },
    recycledUnitNumbers: [1, 2, 3, 4],
    recycledRatioPercent: 84,
    title: {
      fr: "Chiffres, prix, l'heure « halb drei » et la loi du Verbe en Position 2",
      en: "Numbers, Prices, 'halb drei' Clock & the Verb-Second (V2) Law",
    },
    goal: {
      fr: "Demander un prix, donner un rendez-vous à l'heure allemande et garder le verbe en Position 2 quand la phrase commence par Heute ou Jetzt.",
      en: "Ask prices, tell German clock times, and keep the verb in Position 2 whenever a time expression leads the sentence.",
    },
    grammarModuleId: "mod_concept_felder",
    unitCoachTip: {
      fr: "Jamais de virgule après « Heute » en allemand : [1: Heute] [2: arbeite] [3: ich].",
      en: "Never put a comma after 'Heute' in German: [1: Heute] [2: arbeite] [3: ich].",
    },
    essentialLexemeIds: [
      "fnd_time_numbers_core",
      "fnd_time_halb_drei",
      "fnd_q_wie_wieviel",
      "fnd_q_wann_warum",
      "fnd_verb_kaufen_kosten",
      "fnd_time_heute_morgen_gestern",
    ],
    dialogueId: "dlg_berlin_markt_preise_01",
    recommendedRootId: "root_v_arbeiten",
    unitDialogue: {
      location: "Berlin-Maybachufer · Wochenmarkt",
      title: {
        fr: "Combien ça coûte et à quelle heure ?",
        en: "How Much Is It and at What Time?",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Entschuldigung, wie viel kostet der Kaffee hier?",
          translation: {
            fr: "Excusez-moi, combien coûte le café ici ?",
            en: "Excuse me, how much does the coffee cost here?",
          },
        },
        {
          speaker: "Verkäufer",
          german: "Der Kaffee kostet drei Euro. Und das Brot kostet vier Euro.",
          translation: {
            fr: "Le café coûte trois euros. Et le pain coûte quatre euros.",
            en: "The coffee costs three euros. And the bread costs four euros.",
          },
        },
        {
          speaker: "Lena",
          german: "Zacharie, wann hast du heute Zeit? Um zwei Uhr?",
          translation: {
            fr: "Zacharie, quand as-tu du temps aujourd'hui ? À quatorze heures ?",
            en: "Zacharie, when are you free today? At two o'clock?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Um zwei Uhr arbeite ich noch. Aber um halb drei habe ich Zeit!",
          translation: {
            fr: "À 14 h je travaille encore. Mais à 14 h 30 j'ai du temps !",
            en: "At two o'clock I am still working. But at two-thirty I have time!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_05_a",
        questionDe: "Wie viel kosten ein Kaffee und ein Brot zusammen?",
        questionTranslation: {
          fr: "Combien coûtent un café et un pain ensemble ?",
          en: "How much do one coffee and one bread cost together?",
        },
        optionsDe: ["Drei Euro.", "Vier Euro.", "Sieben Euro (3 + 4)."],
        correctIndex: 2,
        explanation: {
          fr: "drei Euro (3) + vier Euro (4) = sieben Euro (7).",
          en: "drei Euro (3) + vier Euro (4) = sieben Euro (7).",
        },
      },
      {
        id: "ucmp_05_b",
        questionDe: "Um wie viel Uhr hat Zacharie Zeit (um halb drei)?",
        questionTranslation: {
          fr: "À quelle heure précise Zacharie est-il libre (« um halb drei ») ?",
          en: "At what exact clock time is Zacharie free ('um halb drei')?",
        },
        optionsDe: ["14:30", "15:30", "14:00"],
        correctIndex: 0,
        explanation: {
          fr: "« halb drei » = la moitié de la 3e heure, donc 2 h 30 / 14 h 30 (jamais 15 h 30 !).",
          en: "'halb drei' = halfway toward 3, which is 2:30 / 14:30 (never 3:30!).",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_05_a",
        interlocutorDe: "Guten Tag! Möchten Sie das Brot?",
        interlocutorTranslation: {
          fr: "Bonjour ! Voulez-vous ce pain ?",
          en: "Good day! Would you like the bread?",
        },
        situationIcons: ["❓", "💶", "🍞"],
        replyIntent: {
          fr: "Combien coûte le pain ?",
          en: "How much does the bread cost?",
        },
        targetTokens: ["wie", "viel", "kostet", "das", "Brot"],
        distractorTokens: ["kosten", "wann", "wie"],
        punctuation: "?",
        targetGerman: "Wie viel kostet das Brot?",
        focusLexemeId: "fnd_verb_kaufen_kosten",
        coachingHint: {
          fr: "« Wie viel » occupe la Position 1 -> « kostet » (singulier pour das Brot) occupe la Position 2.",
          en: "'Wie viel' fills Position 1 -> singular 'kostet' (for 'das Brot') takes Position 2.",
        },
      },
      {
        id: "uasm_05_b",
        interlocutorDe: "Hast du heute Morgen Zeit?",
        interlocutorTranslation: {
          fr: "As-tu du temps ce matin ?",
          en: "Do you have time this morning?",
        },
        situationIcons: ["📅", "💻", "🏠"],
        replyIntent: {
          fr: "Aujourd'hui, je travaille à la maison. (commence par le moment)",
          en: "Today, I am working at home. (lead with the time)",
        },
        targetTokens: ["heute", "arbeite", "ich", "zu", "Hause"],
        distractorTokens: ["arbeiten", "arbeitest", "am"],
        punctuation: ".",
        targetGerman: "Heute arbeite ich zu Hause.",
        focusLexemeId: "fnd_time_heute_morgen_gestern",
        coachingHint: {
          fr: "« Heute » prend le siège 1, donc le verbe « arbeite » DOIT prendre le siège 2 devant « ich » (jamais « Heute ich arbeite »).",
          en: "'Heute' takes Seat 1, so 'arbeite' MUST sit in Seat 2 ahead of 'ich' (never 'Heute ich arbeite').",
        },
      },
      {
        id: "uasm_05_c",
        interlocutorDe: "Wann hast du heute Nachmittag frei?",
        interlocutorTranslation: {
          fr: "Quand es-tu libre cet après-midi ?",
          en: "When are you free this afternoon?",
        },
        situationIcons: ["🕝 14:30"],
        replyIntent: {
          fr: "À 14 h 30 j'ai du temps. (commence par l'heure)",
          en: "At 2:30 I have time. (start with the time)",
        },
        targetTokens: ["um", "halb", "drei", "habe", "ich", "Zeit"],
        distractorTokens: ["zwei", "vier", "hast"],
        punctuation: ".",
        targetGerman: "Um halb drei habe ich Zeit.",
        focusLexemeId: "fnd_time_halb_drei",
        coachingHint: {
          fr: "14:30 = « um halb drei » (siège 1 complet) + « habe » (siège 2) + « ich » (siège 3).",
          en: "14:30 = 'um halb drei' (all in Seat 1) + 'habe' (Seat 2) + 'ich' (Seat 3).",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_05_a",
        interlocutorDe: "Die Uhr zeigt 14:30.",
        cuePrompt: {
          fr: "Il est 14 h 30 = Es ist halb ___. (attention au piège francophone !)",
          en: "It is 2:30 = Es ist halb ___. (halfway toward which hour?)",
        },
        clozeTemplateDe: "14:30 -> Es ist halb ___.",
        expectedAnswerDe: "drei",
        fullSentenceDe: "14:30 -> Es ist halb drei.",
        focusLexemeId: "fnd_time_halb_drei",
        explanation: {
          fr: "14 h 30 est la moitié vers 3 h -> « halb drei » (halb zwei = 13 h 30 !).",
          en: "2:30 is halfway to 3 -> 'halb drei' ('halb zwei' would be 1:30!).",
        },
      },
      {
        id: "urec_05_b",
        interlocutorDe: "Was machst du morgen?",
        cuePrompt: {
          fr: "Demain j'ai congé : Morgen ___ ich frei. (verbe haben en Position 2 devant ich !)",
          en: "Tomorrow I am off: Morgen ___ ich frei. ('haben' in Position 2 ahead of ich)",
        },
        clozeTemplateDe: "Morgen ___ ich frei.",
        expectedAnswerDe: "habe",
        fullSentenceDe: "Morgen habe ich frei.",
        focusLexemeId: "fnd_time_heute_morgen_gestern",
        explanation: {
          fr: "[1: Morgen] [2: habe] [3: ich] frei.",
          en: "[1: Morgen] [2: habe] [3: ich] frei.",
        },
      },
      {
        id: "urec_05_c",
        interlocutorDe: "Das Brot und der Kaffee, bitte.",
        cuePrompt: {
          fr: "Combien coûtent les deux ? -> ___ viel kostet das? (mot interrogatif)",
          en: "How much does that cost? -> ___ viel kostet das?",
        },
        clozeTemplateDe: "___ viel kostet das?",
        expectedAnswerDe: "Wie",
        acceptedVariantsDe: ["wie"],
        fullSentenceDe: "Wie viel kostet das?",
        focusLexemeId: "fnd_q_wie_wieviel",
        explanation: {
          fr: "Wie viel = combien.",
          en: "Wie viel = how much.",
        },
      },
    ],
  },
  {
    id: "unit_06_groceries_akkusativ",
    unitNumber: 6,
    spiralStage: "STAGE_A1_1",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 15,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 4, 17",
    oneRuleSummary: {
      fr: "1 seule règle : quand tu achètes, prends, manges ou cherches quelque chose (objet direct = Accusatif), SEUL le masculin change : der -> den, ein -> einen, kein -> keinen ! Le neutre (das/ein) et le féminin (die/eine) ne bougent pas.",
      en: "1 single rule: for a direct object (Accusative: buying, eating, taking, needing), ONLY masculine changes: der -> den, ein -> einen, kein -> keinen! Neuter and feminine stay unchanged.",
    },
    recycledUnitNumbers: [1, 3, 4, 5],
    recycledRatioPercent: 86,
    title: {
      fr: "Épicerie et comptoir : l'Accusatif masculin (den / einen / keinen)",
      en: "Groceries & Counter: Masculine Accusative (den / einen / keinen)",
    },
    goal: {
      fr: "Appliquer le réflexe unique « masculin objet direct = -en » (einen Kaffee, einen Apfel, den Käse) avec kaufen, nehmen, essen et brauchen.",
      en: "Apply the single masculine direct-object shift ('einen Kaffee', 'einen Apfel', 'den Käse') with kaufen, nehmen, essen, and brauchen.",
    },
    grammarModuleId: "mod_concept_kasus",
    unitCoachTip: {
      fr: "Sujet qui agit = der Kaffee (Der Kaffee kostet 3 EUR). Objet que tu prends = einen / den Kaffee (Ich nehme einen Kaffee).",
      en: "Subject = der Kaffee ('Der Kaffee kostet 3 EUR'). Direct object you take = einen / den Kaffee ('Ich nehme einen Kaffee').",
    },
    essentialLexemeIds: [
      "fnd_verb_essen_trinken",
      "fnd_surv_groceries_core",
      "fnd_verb_brauchen_suchen",
      "fnd_surv_food_meals",
      "lex_n_termin_01",
    ],
    recommendedRootId: "root_v_nehmen",
    unitDialogue: {
      location: "Berlin-Kreuzberg · Supermarkt",
      title: {
        fr: "Qu'est-ce qu'on achète pour souper ?",
        en: "What Are We Buying for Dinner?",
      },
      lines: [
        {
          speaker: "Lena",
          german: "Was brauchen wir heute für das Abendessen? Isst du Käse?",
          translation: {
            fr: "De quoi avons-nous besoin aujourd'hui pour le souper ? Manges-tu du fromage ?",
            en: "What do we need for dinner today? Do you eat cheese?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja! Ich kaufe den Käse und ein Brot. Nimmst du auch einen Apfel?",
          translation: {
            fr: "Oui ! J'achète le fromage et un pain. Prends-tu aussi une pomme ?",
            en: "Yes! I am buying the cheese and a bread. Are you taking an apple too?",
          },
        },
        {
          speaker: "Lena",
          german: "Ja, ich nehme einen Apfel und eine Suppe.",
          translation: {
            fr: "Oui, je prends une pomme et une soupe.",
            en: "Yes, I am taking an apple and a soup.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Super, wir brauchen keinen Tee, wir haben noch Tee zu Hause.",
          translation: {
            fr: "Super, on n'a pas besoin de thé, on a encore du thé à la maison.",
            en: "Great, we do not need any tea; we still have tea at home.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_06_a",
        questionDe: "Was kauft Zacharie im Supermarkt?",
        questionTranslation: {
          fr: "Qu'achète Zacharie au supermarché ?",
          en: "What does Zacharie buy at the supermarket?",
        },
        optionsDe: ["Den Käse und ein Brot.", "Einen Tee und Milch.", "Kein Brot."],
        correctIndex: 0,
        explanation: {
          fr: "der Käse (masc.) -> den Käse ; das Brot (neutre) -> ein Brot.",
          en: "der Käse (masc.) -> den Käse; das Brot (neuter) -> ein Brot.",
        },
      },
      {
        id: "ucmp_06_b",
        questionDe: "Warum kaufen sie keinen Tee?",
        questionTranslation: {
          fr: "Pourquoi n'achètent-ils pas de thé (« keinen Tee ») ?",
          en: "Why do they buy no tea ('keinen Tee')?",
        },
        optionsDe: [
          "Der Tee ist zu teuer.",
          "Sie haben noch Tee zu Hause.",
          "Zacharie trinkt keinen Tee.",
        ],
        correctIndex: 1,
        explanation: {
          fr: "« Wir haben noch Tee zu Hause. » (et der Tee -> keinen Tee à l'accusatif !).",
          en: "'Wir haben noch Tee zu Hause.' (and masc. 'der Tee' -> 'keinen Tee' as direct object).",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_06_a",
        interlocutorDe: "Was nimmst du im Café?",
        interlocutorTranslation: {
          fr: "Qu'est-ce que tu prends au café ?",
          en: "What are you getting at the cafe?",
        },
        situationIcons: ["☕", "🍎"],
        replyIntent: {
          fr: "Je prends un café et une pomme.",
          en: "I will take a coffee and an apple.",
        },
        targetTokens: ["ich", "nehme", "einen", "Kaffee", "und", "einen", "Apfel"],
        distractorTokens: ["ein", "eine", "nimmst"],
        punctuation: ".",
        targetGerman: "Ich nehme einen Kaffee und einen Apfel.",
        focusLexemeId: "fnd_verb_essen_trinken",
        coachingHint: {
          fr: "« der Kaffee » et « der Apfel » sont tous les deux masculins -> objet direct « einen » !",
          en: "Both 'der Kaffee' and 'der Apfel' are masculine -> direct object 'einen'!",
        },
      },
      {
        id: "uasm_06_b",
        interlocutorDe: "Guten Tag! Wie kann ich helfen?",
        interlocutorTranslation: {
          fr: "Bonjour ! Comment puis-je aider ?",
          en: "Good day! How can I help?",
        },
        situationIcons: ["📅", "🗓️"],
        replyIntent: {
          fr: "J'ai besoin d'un rendez-vous aujourd'hui.",
          en: "I need an appointment today.",
        },
        targetTokens: ["ich", "brauche", "heute", "einen", "Termin"],
        distractorTokens: ["ein", "eine", "den"],
        punctuation: ".",
        targetGerman: "Ich brauche heute einen Termin.",
        focusLexemeId: "fnd_verb_brauchen_suchen",
        coachingHint: {
          fr: "« brauchen » prend l'objet direct sans préposition, et « der Termin » est masculin -> « einen Termin ».",
          en: "'brauchen' takes a direct object with no preposition, and 'der Termin' is masculine -> 'einen Termin'.",
        },
      },
      {
        id: "uasm_06_c",
        interlocutorDe: "Möchtest du auch Käse auf das Brot?",
        interlocutorTranslation: {
          fr: "Veux-tu aussi du fromage sur le pain ?",
          en: "Would you like cheese on the bread too?",
        },
        situationIcons: ["❌", "🧀"],
        replyIntent: {
          fr: "Non, je ne mange pas de fromage.",
          en: "No, I do not eat cheese.",
        },
        targetTokens: ["nein", "ich", "esse", "keinen", "Käse"],
        distractorTokens: ["kein", "keine", "isst"],
        punctuation: ".",
        targetGerman: "Nein ich esse keinen Käse.",
        focusLexemeId: "fnd_surv_groceries_core",
        coachingHint: {
          fr: "« der Käse » est masculin et objet direct de « esse » -> « keinen Käse » (avec -en) !",
          en: "'der Käse' is masculine and the direct object of 'esse' -> 'keinen Käse' (with '-en')!",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_06_a",
        interlocutorDe: "Der Kaffee riecht gut!",
        cuePrompt: {
          fr: "Je bois un café.",
          en: "I am drinking a coffee.",
        },
        clozeTemplateDe: "Ich trinke ___ Kaffee.",
        expectedAnswerDe: "einen",
        fullSentenceDe: "Ich trinke einen Kaffee.",
        focusLexemeId: "fnd_surv_drinks_cafe",
        explanation: {
          fr: "der Kaffee (masc.) -> objet direct « einen Kaffee ».",
          en: "der Kaffee (masc.) -> direct object 'einen Kaffee'.",
        },
      },
      {
        id: "urec_06_b",
        interlocutorDe: "Ich nehme eine Suppe.",
        cuePrompt: {
          fr: "Et qu'est-ce que tu ___ ? (verbe nehmen avec du, attention e -> imm)",
          en: "And what are you ___? ('nehmen' with du, watch e -> imm)",
        },
        clozeTemplateDe: "Und was ___ du?",
        expectedAnswerDe: "nimmst",
        fullSentenceDe: "Und was nimmst du?",
        focusLexemeId: "fnd_verb_essen_trinken",
        explanation: {
          fr: "nehmen -> ich nehme, mais du nimmst / er nimmt !",
          en: "nehmen -> ich nehme, du nimmst, er nimmt!",
        },
      },
      {
        id: "urec_06_c",
        interlocutorDe: "Wo ist das Brot?",
        cuePrompt: {
          fr: "J'achète un pain ici.",
          en: "I am buying a loaf of bread here.",
        },
        clozeTemplateDe: "Ich kaufe ___ Brot hier.",
        expectedAnswerDe: "ein",
        fullSentenceDe: "Ich kaufe ein Brot hier.",
        focusLexemeId: "fnd_surv_groceries_core",
        explanation: {
          fr: "Neutre « das Brot » -> « ein Brot » (seul le masculin prend -en !).",
          en: "Neuter 'das Brot' -> 'ein Brot' (only masculine adds '-en'!).",
        },
      },
    ],
  },
];
