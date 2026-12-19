import type { CourseUnit } from "../schemas";

export const COURSE_UNITS_A2: CourseUnit[] = [
  {
    id: "unit_13_health_dative_pronouns",
    unitNumber: 13,
    spiralStage: "STAGE_A2",
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 15,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 21, 22",
    oneRuleSummary: {
      fr: "1 seule règle : certains verbes très fréquents (helfen, gefallen, gehören, passen, wehtun, es geht) prennent un bénéficiaire au Datif : ich -> mir, du -> dir, Sie -> Ihnen (« Wie geht es dir? - Mir geht es gut! », « Kannst du mir helfen? »).",
      en: "1 single rule: key recipient/experiencer verbs (helfen, gefallen, gehören, passen, wehtun, es geht) take Dative pronouns: ich -> mir, du -> dir, Sie -> Ihnen ('Wie geht es dir? - Mir geht es gut!', 'Kannst du mir helfen?').",
    },
    recycledUnitNumbers: [1, 6, 7, 11, 12],
    recycledRatioPercent: 85,
    title: {
      fr: "Santé, pharmacie et pronoms au Datif (mir, dir, Ihnen + helfen/gefallen)",
      en: "Health, Pharmacy & Dative Pronouns (mir, dir, Ihnen + helfen/gefallen)",
    },
    goal: {
      fr: "Dire comment on se sent (Mir geht es gut, Mir tut der Kopf weh), demander de l'aide (Können Sie mir helfen?) et exprimer ses goûts (Berlin gefällt mir).",
      en: "Describe how you feel (Mir geht es gut, Mir tut der Kopf weh), ask for help (Können Sie mir helfen?), and express likes (Berlin gefällt mir).",
    },
    grammarModuleId: "mod_concept_valenz",
    unitCoachTip: {
      fr: "Contraste les 2 contrats : « an·rufen » frappe directement (Ich rufe dich an = Accusatif), tandis que « helfen » et « gefallen » visent la personne au Datif (Ich helfe dir / Das gefällt mir).",
      en: "Contrast the two contracts: 'an·rufen' takes direct Accusative ('Ich rufe dich an'), whereas 'helfen' and 'gefallen' take Dative ('Ich helfe dir', 'Das gefällt mir').",
    },
    essentialLexemeIds: [
      "fnd_pron_akk_dat_core",
      "fnd_verb_helfen_gefallen",
      "fnd_surv_health_apotheke",
      "lex_n_krankenversicherungskarte_01",
      "lex_v_zuhoeren_01",
    ],
    dialogueId: "dlg_berlin_praxis_01",
    recommendedRootId: "root_v_hoeren",
    unitDialogue: {
      location: "Berlin-Charlottenburg · Apotheke",
      title: {
        fr: "Mal de tête et passage à la pharmacie",
        en: "A Headache and a Stop at the Pharmacy",
      },
      lines: [
        {
          speaker: "Apothekerin",
          german: "Guten Tag! Wie kann ich Ihnen heute helfen?",
          translation: {
            fr: "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
            en: "Good day! How can I help you today?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Guten Tag, mir geht es heute nicht so gut. Mir tut der Kopf weh.",
          translation: {
            fr: "Bonjour, je ne me sens pas très bien aujourd'hui. J'ai mal à la tête.",
            en: "Good day, I am not feeling so well today. My head hurts.",
          },
        },
        {
          speaker: "Apothekerin",
          german: "Dieser Tee und diese Tabletten helfen Ihnen schnell.",
          translation: {
            fr: "Cette tisane et ces comprimés vont vous aider rapidement.",
            en: "This herbal tea and these tablets will help you quickly.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Vielen Dank! Die Apotheke hier im Kiez gefällt mir wirklich sehr.",
          translation: {
            fr: "Merci beaucoup ! La pharmacie ici dans le quartier me plaît vraiment beaucoup.",
            en: "Thank you very much! I really like this neighborhood pharmacy.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_13_a",
        questionDe: "Was tut Zacharie heute weh?",
        questionTranslation: {
          fr: "Où Zacharie a-t-il mal aujourd'hui ?",
          en: "What hurts Zacharie today?",
        },
        optionsDe: [
          "Ihm tut der Kopf weh.",
          "Ihm geht es sehr gut.",
          "Er sucht eine Drogerie für Seife.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Il dit : « Mir tut der Kopf weh » (weh·tun + Datif : mir / ihm).",
          en: "He says: 'Mir tut der Kopf weh' ('weh·tun' + Dative experiencer).",
        },
      },
      {
        id: "ucmp_13_b",
        questionDe: "Warum sagt die Apothekerin « helfen Ihnen » statt « helfen Sie »?",
        questionTranslation: {
          fr: "Pourquoi la pharmacienne dit-elle « helfen Ihnen » et non « helfen Sie » ?",
          en: "Why does the pharmacist say 'helfen Ihnen' instead of 'helfen Sie'?",
        },
        optionsDe: [
          "Weil « helfen » immer den Dativ verlangt (Sie -> Ihnen).",
          "Weil « Ihnen » Akkusativ ist.",
          "Weil es Vergangenheitsform ist.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Le verbe « helfen » exige toujours le Datif : ich -> mir, du -> dir, Sie -> Ihnen.",
          en: "'helfen' always requires a Dative recipient: ich -> mir, du -> dir, Sie -> Ihnen.",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_13_a",
        interlocutorDe: "Die Tasche ist schwer!",
        interlocutorTranslation: {
          fr: "Le sac est lourd !",
          en: "The bag is heavy!",
        },
        situationIcons: ["🤝", "❓"],
        replyIntent: {
          fr: "Peux-tu m'aider un instant, s'il te plaît ? (tutoiement)",
          en: "Can you help me briefly, please? (informal)",
        },
        targetTokens: ["kannst", "du", "mir", "bitte", "kurz", "helfen"],
        distractorTokens: ["mich", "ich", "hilfst"],
        punctuation: "?",
        targetGerman: "Kannst du mir bitte kurz helfen?",
        focusLexemeId: "fnd_verb_helfen_gefallen",
        coachingHint: {
          fr: "1) « helfen » prend le Datif -> « mir » (jamais mich !) ; 2) « Kannst » en tête renvoie l'infinitif « helfen » à la fin.",
          en: "1) 'helfen' takes Dative -> 'mir' (never 'mich'); 2) 'Kannst' up front sends raw 'helfen' to the end.",
        },
      },
      {
        id: "uasm_13_b",
        interlocutorDe: "Wie findest du deine neue Wohnung in Berlin?",
        interlocutorTranslation: {
          fr: "Comment trouves-tu ton nouvel appartement à Berlin ?",
          en: "How do you like your new apartment in Berlin?",
        },
        situationIcons: ["🏠", "❤️"],
        replyIntent: {
          fr: "L'appartement me plaît beaucoup !",
          en: "I like the apartment very much! (literally: pleases me)",
        },
        targetTokens: ["die", "Wohnung", "gefällt", "mir", "sehr", "gut"],
        distractorTokens: ["mich", "gefallen", "gefallt"],
        punctuation: "!",
        targetGerman: "Die Wohnung gefällt mir sehr gut!",
        focusLexemeId: "fnd_verb_helfen_gefallen",
        coachingHint: {
          fr: "C'est l'appartement (singulier) qui plaît (« gefällt » avec umlaut ä) À moi (« mir » au Datif).",
          en: "The singular apartment pleases ('gefällt' with umlaut) ME in Dative ('mir').",
        },
      },
      {
        id: "uasm_13_c",
        interlocutorDe: "Kommst du heute Abend mit ins Café?",
        interlocutorTranslation: {
          fr: "Viens-tu au café avec nous ce soir ?",
          en: "Are you coming along to the cafe tonight?",
        },
        situationIcons: ["🤕", "❌"],
        replyIntent: {
          fr: "Non, j'ai malheureusement mal à la tête aujourd'hui.",
          en: "No, unfortunately my head hurts today.",
        },
        targetTokens: ["nein", "mir", "tut", "heute", "leider", "der", "Kopf", "weh"],
        distractorTokens: ["mich", "den", "wehtut"],
        punctuation: ".",
        targetGerman: "Nein, mir tut heute leider der Kopf weh.",
        focusLexemeId: "fnd_surv_health_apotheke",
        coachingHint: {
          fr: "« weh·tun » s'ouvre : « Mir » (Datif) + « tut » (Pos. 2) + « der Kopf » (sujet Nominatif) + « weh » (fin).",
          en: "'weh·tun' splits: 'Mir' (Dative) + 'tut' (Pos. 2) + 'der Kopf' (subject) + 'weh' at the end.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_13_a",
        interlocutorDe: "Hallo! Schön, dich zu sehen.",
        cuePrompt: {
          fr: "Comment vas-tu aujourd'hui ? (tutoiement)",
          en: "How are you doing today? (informal)",
        },
        clozeTemplateDe: "Wie geht es ___ heute?",
        expectedAnswerDe: "dir",
        fullSentenceDe: "Wie geht es dir heute?",
        focusLexemeId: "fnd_pron_akk_dat_core",
        explanation: {
          fr: "Wie geht es + Datif : du -> dir (Sie -> Ihnen).",
          en: "'Wie geht es' + Dative: du -> dir (formal Sie -> Ihnen).",
        },
      },
      {
        id: "urec_13_b",
        interlocutorDe: "Entschuldigung, ich suche Gleis 4.",
        cuePrompt: {
          fr: "Bien sûr, je vous aide volontiers ! (vouvoiement poli au Datif)",
          en: "Of course, I will gladly help you! (formal Dative)",
        },
        clozeTemplateDe: "Natürlich, ich helfe ___ gern!",
        expectedAnswerDe: "Ihnen",
        fullSentenceDe: "Natürlich, ich helfe Ihnen gern!",
        focusLexemeId: "fnd_pron_akk_dat_core",
        explanation: {
          fr: "helfen + Datif poli majuscule : Sie -> Ihnen.",
          en: "'helfen' + capitalized formal Dative: Sie -> Ihnen.",
        },
      },
      {
        id: "urec_13_c",
        interlocutorDe: "Ich erkläre die Adresse.",
        cuePrompt: {
          fr: "J'écoute attentivement : Ich höre ___ zu. (« t' » au Datif avec zu·hören)",
          en: "I am listening to you: Ich höre ___ zu. (informal Dative with 'zu·hören')",
        },
        clozeTemplateDe: "Ich höre ___ genau zu.",
        expectedAnswerDe: "dir",
        fullSentenceDe: "Ich höre dir genau zu.",
        focusLexemeId: "lex_v_zuhoeren_01",
        explanation: {
          fr: "jemandem (Dat.) zu·hören -> Ich höre dir zu.",
          en: "'jemandem (Dat.) zu·hören' -> 'Ich höre dir zu'.",
        },
      },
    ],
  },
  {
    id: "unit_14_space_wohin_wo",
    unitNumber: 14,
    spiralStage: "STAGE_A2",
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 16,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 33, 34, 35, 36",
    oneRuleSummary: {
      fr: "1 seule règle : les prépositions spatiales (in, auf, an, unter, neben) changent de cas selon la caméra : franchissement d'une frontière A->B (Wohin? + legen/stellen/gehen) = Accusatif (auf den Tisch, in die Küche) ; position immobile (Wo? + liegen/stehen/sein) = Datif (auf dem Tisch, in der Küche).",
      en: "1 single rule: two-way spatial prepositions (in, auf, an, unter, neben) switch case by motion: crossing onto/into B (Wohin? + legen/stellen/gehen) = Accusative (auf den Tisch, in die Küche); resting inside B (Wo? + liegen/stehen/sein) = Dative (auf dem Tisch, in der Küche).",
    },
    recycledUnitNumbers: [6, 8, 9, 10],
    recycledRatioPercent: 85,
    title: {
      fr: "Espace et meubles : franchir (Wohin + Akk.) vs être posé (Wo + Dat.)",
      en: "Space & Furniture: Boundary Crossing (Wohin + Acc.) vs Static Rest (Wo + Dat.)",
    },
    goal: {
      fr: "Distinguer poser à plat vs debout (legen/liegen, stellen/stehen) et basculer sans effort entre auf den Tisch (mouvement) et auf dem Tisch (statique).",
      en: "Pair German posture verbs (legen/liegen, stellen/stehen) with Wohin Accusative (auf den Tisch) vs Wo Dative (auf dem Tisch).",
    },
    grammarModuleId: "mod_concept_kasus",
    unitCoachTip: {
      fr: "Retiens les fusions spatiales : in + das = ins Café (Wohin), in + dem = im Café (Wo) ; an + das = ans Fenster, an + dem = am Fenster.",
      en: "Use the daily contractions: in + das = ins Café (Wohin), in + dem = im Café (Wo); an + das = ans Fenster, an + dem = am Fenster.",
    },
    essentialLexemeIds: [
      "fnd_surv_furniture_space",
      "lex_n_schluessel_01",
      "lex_v_anmachen_01",
      "lex_v_aufmachen_01",
      "fnd_surv_apartment_rooms",
    ],
    dialogueId: "dlg_berlin_fahrrad_01",
    recommendedRootId: "root_v_legen",
    unitDialogue: {
      location: "Berlin-Friedrichshain · Wohnzimmer",
      title: {
        fr: "Où as-tu posé la clé et le café ?",
        en: "Where Did You Put the Key and the Coffee?",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Lena, es ist dunkel hier. Ich mache kurz das Licht an.",
          translation: {
            fr: "Lena, il fait sombre ici. J'allume la lumière un instant.",
            en: "Lena, it is dark in here. I am turning the light on.",
          },
        },
        {
          speaker: "Lena",
          german: "Danke! Wohin legst du deinen Schlüssel?",
          translation: {
            fr: "Merci ! Où poses-tu ta clé ?",
            en: "Thanks! Where are you putting your key?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ich lege den Schlüssel auf den Tisch. Und wo steht mein Kaffee?",
          translation: {
            fr: "Je pose la clé sur la table. Et où est posé mon café ?",
            en: "I am laying the key onto the table. And where is my coffee standing?",
          },
        },
        {
          speaker: "Lena",
          german: "Dein Kaffee steht schon in der Küche neben der Tür!",
          translation: {
            fr: "Ton café est déjà dans la cuisine à côté de la porte !",
            en: "Your coffee is already standing in the kitchen next to the door!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_14_a",
        questionDe: "Warum heißt es « auf den Tisch », aber « in der Küche »?",
        questionTranslation: {
          fr: "Pourquoi dit-on « auf den Tisch », mais « in der Küche » ?",
          en: "Why is it 'auf den Tisch' (Acc.), yet 'in der Küche' (Dat.)?",
        },
        optionsDe: [
          "legen = Bewegung A->B (Akkusativ: den Tisch); stehen = Ort ohne Wechsel (Dativ: der Küche).",
          "Beide sind im Nominativ.",
          "Weil « Küche » maskulin ist.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "La main dépose la clé (Wohin? -> Accusatif : auf den Tisch), tandis que la tasse est déjà immobile dans la cuisine (Wo? -> Datif féminin : in der Küche).",
          en: "Placing the key crosses onto the table (Wohin -> Accusative 'auf den Tisch'); the cup rests still in the kitchen (Wo -> feminine Dative 'in der Küche').",
        },
      },
      {
        id: "ucmp_14_b",
        questionDe: "Wo steht Zacharies Kaffee?",
        questionTranslation: {
          fr: "Où se trouve le café de Zacharie ?",
          en: "Where is Zacharie's coffee?",
        },
        optionsDe: ["Auf dem Stuhl im Bad.", "In der Küche neben der Tür.", "Im Supermarkt."],
        correctIndex: 1,
        explanation: {
          fr: "« Dein Kaffee steht schon in der Küche neben der Tür! »",
          en: "'Dein Kaffee steht schon in der Küche neben der Tür!'",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_14_a",
        interlocutorDe: "Wohin legst du den Schlüssel?",
        interlocutorTranslation: {
          fr: "Où poses-tu la clé ?",
          en: "Where are you putting the key?",
        },
        situationIcons: ["🔑", "➡️", "🪑"],
        replyIntent: {
          fr: "Je pose la clé à plat sur la table.",
          en: "I am laying the key onto the table.",
        },
        targetTokens: ["ich", "lege", "den", "Schlüssel", "auf", "den", "Tisch"],
        distractorTokens: ["liege", "dem", "der"],
        punctuation: ".",
        targetGerman: "Ich lege den Schlüssel auf den Tisch.",
        focusLexemeId: "fnd_surv_furniture_space",
        coachingHint: {
          fr: "Action de poser à plat = « lege » + franchissement Wohin -> masculin Accusatif « auf DEN Tisch ».",
          en: "Placing flat = 'lege' + Wohin crossing -> masculine Accusative 'auf DEN Tisch'.",
        },
      },
      {
        id: "uasm_14_b",
        interlocutorDe: "Ich finde meinen Schlüssel nicht! Wo ist er?",
        interlocutorTranslation: {
          fr: "Je ne trouve pas ma clé ! Où est-elle ?",
          en: "I cannot find my key! Where is it?",
        },
        situationIcons: ["🔑", "📍"],
        replyIntent: {
          fr: "La clé est posée sur la table.",
          en: "The key is lying on the table.",
        },
        targetTokens: ["der", "Schlüssel", "liegt", "auf", "dem", "Tisch"],
        distractorTokens: ["legt", "den", "das"],
        punctuation: ".",
        targetGerman: "Der Schlüssel liegt auf dem Tisch.",
        focusLexemeId: "fnd_surv_furniture_space",
        coachingHint: {
          fr: "Position immobile à plat = « liegt » + ancrage Wo -> masculin Datif « auf DEM Tisch ».",
          en: "Resting flat = 'liegt' + static Wo -> masculine Dative 'auf DEM Tisch'.",
        },
      },
      {
        id: "uasm_14_c",
        interlocutorDe: "Es ist sehr warm im Zimmer.",
        interlocutorTranslation: {
          fr: "Il fait très chaud dans la pièce.",
          en: "It is very warm in the room.",
        },
        situationIcons: ["🪟", "🌬️"],
        replyIntent: {
          fr: "J'ouvre la fenêtre maintenant.",
          en: "I am opening the window right now.",
        },
        targetTokens: ["ich", "mache", "jetzt", "das", "Fenster", "auf"],
        distractorTokens: ["an", "aufmache", "dem"],
        punctuation: ".",
        targetGerman: "Ich mache jetzt das Fenster auf.",
        focusLexemeId: "lex_v_aufmachen_01",
        coachingHint: {
          fr: "Ouvrir physiquement une fenêtre/porte = « auf·machen » (allumer un appareil = an·machen).",
          en: "Opening a window/door = 'auf·machen' (switching power/light on = 'an·machen').",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_14_a",
        interlocutorDe: "Wo ist Lena gerade?",
        cuePrompt: {
          fr: "Elle est dans la cuisine (statique Wo : die Küche).",
          en: "She is in the kitchen (static Wo: feminine 'die Küche').",
        },
        clozeTemplateDe: "Sie ist in ___ Küche.",
        expectedAnswerDe: "der",
        fullSentenceDe: "Sie ist in der Küche.",
        focusLexemeId: "fnd_surv_apartment_rooms",
        explanation: {
          fr: "Wo? (sans changement de lieu) = Datif : féminin die Küche -> in der Küche.",
          en: "Static Wo? = Dative: feminine 'die Küche' -> 'in der Küche'.",
        },
      },
      {
        id: "urec_14_b",
        interlocutorDe: "Wohin gehst du jetzt?",
        cuePrompt: {
          fr: "Je vais au café (mouvement Wohin : in + das Café contracté).",
          en: "I am going into the cafe (Wohin contraction of 'in + das' Café).",
        },
        clozeTemplateDe: "Ich gehe jetzt ___ Café.",
        expectedAnswerDe: "ins",
        fullSentenceDe: "Ich gehe jetzt ins Café.",
        focusLexemeId: "fnd_surv_furniture_space",
        explanation: {
          fr: "Wohin? = Accusatif : neutre in + das Café = ins Café (statique Wo = im Café).",
          en: "Wohin? = Accusative: neuter 'in + das Café' contracts to 'ins Café' (static Wo = 'im Café').",
        },
      },
      {
        id: "urec_14_c",
        interlocutorDe: "Hier im Zimmer ist es dunkel.",
        cuePrompt: {
          fr: "Peux-tu allumer la lumière ? (préfixe de contact électrique avec machen)",
          en: "Can you turn the light on? (power-contact prefix with 'machen')",
        },
        clozeTemplateDe: "Machst du bitte das Licht ___?",
        expectedAnswerDe: "an",
        fullSentenceDe: "Machst du bitte das Licht an?",
        focusLexemeId: "lex_v_anmachen_01",
        explanation: {
          fr: "an·machen = allumer (lumière, écran), aus·machen = éteindre.",
          en: "'an·machen' = switch on (light/device), 'aus·machen' = switch off.",
        },
      },
    ],
  },
  {
    id: "unit_15_connectors_weil_deshalb",
    unitNumber: 15,
    spiralStage: "STAGE_A2",
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 16,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 40, 41, 42",
    oneRuleSummary: {
      fr: "1 seule règle : les aimants de subordonnée « weil » (parce que), « dass » (que) et « wenn » (quand/si) éjectent le verbe conjugué TOUT À LA FIN (en ressoudant les préfixes séparables !). À l'inverse, « deshalb » (c'est pourquoi) occupe la Position 1 et garde le verbe immédiatement en Position 2 !",
      en: "1 single rule: subordinating magnets 'weil' (because), 'dass' (that), and 'wenn' (when/if) kick the conjugated verb ALL THE WAY TO THE END (re-welding separable prefixes!). Conversely, 'deshalb' (therefore) sits in Position 1 and keeps the verb right in Position 2!",
    },
    recycledUnitNumbers: [5, 7, 8, 12, 13],
    recycledRatioPercent: 86,
    title: {
      fr: "Expliquer pourquoi : l'aimant de fin (weil, dass, wenn) vs l'inversion (deshalb)",
      en: "Explaining Reasons: End-Magnets (weil, dass, wenn) vs V2 Inverter (deshalb)",
    },
    goal: {
      fr: "Relier deux idées avec fluidité en envoyant automatiquement le verbe en fin de phrase après weil/dass/wenn et en Position 2 après deshalb.",
      en: "Connect causes and conditions cleanly by sending the finite verb to the end after weil/dass/wenn and to Position 2 after deshalb.",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "Astuce d'or à l'oral : « denn » (car) ne bouge RIEN (Position 0 : « Ich bleibe hier, denn ich bin müde »), alors que « weil » envoie « bin » tout au bout (« ..., weil ich müde bin ») !",
      en: "Spoken shortcut: 'denn' (for/because) leaves V2 untouched (Position 0), whereas 'weil' pulls the conjugated verb to the very end ('..., weil ich müde bin')!",
    },
    essentialLexemeIds: [
      "fnd_glue_weil_dass_wenn",
      "fnd_glue_deshalb_ob",
      "lex_v_nachdenken_01",
      "lex_v_verstehen_01",
      "lex_adj_puenktlich_01",
    ],
    dialogueId: "dlg_berlin_ringbahn_01",
    recommendedRootId: "root_v_denken",
    unitDialogue: {
      location: "Berlin-Ostkreuz · S-Bahn-Ring",
      title: {
        fr: "Retard sur la Ringbahn sous la pluie",
        en: "Delayed on the Ringbahn in the Rain",
      },
      lines: [
        {
          speaker: "Lena",
          german: "Kommst du heute pünktlich ins Büro, Zacharie?",
          translation: {
            fr: "Arrives-tu à l'heure au bureau aujourd'hui, Zacharie ?",
            en: "Are you getting to the office on time today, Zacharie?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ich glaube, dass ich zehn Minuten später ankomme, weil die S-Bahn nicht fährt.",
          translation: {
            fr: "Je pense que j'arrive dix minutes plus tard parce que le S-Bahn ne roule pas.",
            en: "I think that I will arrive ten minutes later because the S-Bahn is not running.",
          },
        },
        {
          speaker: "Lena",
          german: "Kein Problem! Es regnet stark, deshalb arbeiten viele heute zu Hause.",
          translation: {
            fr: "Pas de problème ! Il pleut fort, c'est pourquoi beaucoup travaillent à la maison aujourd'hui.",
            en: "No problem! It is raining hard, so many people are working from home today.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Gut! Ich rufe dich an, wenn ich im Büro bin.",
          translation: {
            fr: "Super ! Je t'appelle quand je suis au bureau.",
            en: "Great! I will call you when I am at the office.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_15_a",
        questionDe: "Warum kommt Zacharie heute zehn Minuten später an?",
        questionTranslation: {
          fr: "Pourquoi Zacharie arrive-t-il dix minutes en retard aujourd'hui ?",
          en: "Why is Zacharie arriving ten minutes late today?",
        },
        optionsDe: [
          "Weil die S-Bahn nicht fährt.",
          "Weil er noch schläft.",
          "Weil er in Kanada ist.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "« ..., weil die S-Bahn nicht fährt » (le verbe conjugué fährt est envoyé tout au bout).",
          en: "'..., weil die S-Bahn nicht fährt' ('weil' pushes finite 'fährt' to the end).",
        },
      },
      {
        id: "ucmp_15_b",
        questionDe:
          "Was passiert mit « an·kommen » nach « dass » (« ..., dass ich später ankomme »)?",
        questionTranslation: {
          fr: "Que fait le verbe séparable « an·kommen » après « dass » ?",
          en: "What happens to separable 'an·kommen' inside a 'dass' clause?",
        },
        optionsDe: [
          "Präfix und Verb verschmelzen wieder am Ende (« ankomme »).",
          "« an » steht vor « dass ».",
          "Das Verb bleibt auf Position 2.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Quand « dass / weil / wenn » pousse « komme » à la fin, il retrouve son préfixe « an » et se ressoude en un seul mot : « ankomme » !",
          en: "When 'dass / weil / wenn' pushes 'komme' to the end, it meets 'an' and re-welds into 'ankomme'!",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_15_a",
        interlocutorDe: "Warum nimmst du heute die U-Bahn?",
        interlocutorTranslation: {
          fr: "Pourquoi prends-tu le métro aujourd'hui ?",
          en: "Why are you taking the U-Bahn today?",
        },
        situationIcons: ["🚇", "🌧️"],
        replyIntent: {
          fr: "Je prends le métro parce qu'il pleut aujourd'hui.",
          en: "I am taking the U-Bahn because it is raining today.",
        },
        targetTokens: ["ich", "nehme", "die", "U-Bahn", "weil", "es", "heute", "regnet"],
        distractorTokens: ["deshalb", "denn", "regnen"],
        punctuation: ".",
        targetGerman: "Ich nehme die U-Bahn, weil es heute regnet.",
        focusLexemeId: "fnd_glue_weil_dass_wenn",
        coachingHint: {
          fr: "« weil » est un aimant de fin : le verbe conjugué « regnet » se place tout au bout de la phrase.",
          en: "'weil' is an end-magnet: finite 'regnet' drops to the very last slot.",
        },
      },
      {
        id: "uasm_15_b",
        interlocutorDe: "Kommst du heute ins Büro?",
        interlocutorTranslation: {
          fr: "Viens-tu au bureau aujourd'hui ?",
          en: "Are you coming to the office today?",
        },
        situationIcons: ["🤒", "➡️", "🏠"],
        replyIntent: {
          fr: "Je suis malade, c'est pourquoi je reste à la maison.",
          en: "I am sick; therefore I am staying at home.",
        },
        targetTokens: ["ich", "bin", "krank", "deshalb", "bleibe", "ich", "zu", "Hause"],
        distractorTokens: ["weil", "bleiben", "krankt"],
        punctuation: ".",
        targetGerman: "Ich bin krank, deshalb bleibe ich zu Hause.",
        focusLexemeId: "fnd_glue_deshalb_ob",
        coachingHint: {
          fr: "« deshalb » prend le siège 1 de la 2e proposition -> le verbe « bleibe » frappe tout de suite au siège 2 devant « ich » !",
          en: "'deshalb' fills Seat 1 of the second clause -> 'bleibe' must sit immediately in Seat 2 ahead of 'ich'!",
        },
      },
      {
        id: "uasm_15_c",
        interlocutorDe: "Wann telefonieren wir?",
        interlocutorTranslation: {
          fr: "Quand est-ce qu'on s'appelle ?",
          en: "When are we talking on the phone?",
        },
        situationIcons: ["📞", "⏰"],
        replyIntent: {
          fr: "Je t'appelle quand j'ai du temps.",
          en: "I will call you when I have time.",
        },
        targetTokens: ["ich", "rufe", "dich", "an", "wenn", "ich", "Zeit", "habe"],
        distractorTokens: ["dir", "hast", "haben"],
        punctuation: ".",
        targetGerman: "Ich rufe dich an, wenn ich Zeit habe.",
        focusLexemeId: "fnd_glue_weil_dass_wenn",
        coachingHint: {
          fr: "1re partie : « Ich rufe dich an » ; 2e partie : « wenn » pousse « habe » tout à la fin (« wenn ich Zeit habe »).",
          en: "Clause 1 closes its separable verb ('Ich rufe dich an'), then 'wenn' pushes 'habe' to the end ('wenn ich Zeit habe').",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_15_a",
        interlocutorDe: "Warum kaufst du heute kein Brot?",
        cuePrompt: {
          fr: "Parce que nous avons encore du pain à la maison.",
          en: "Because we still have bread at home.",
        },
        clozeTemplateDe: "___ wir noch Brot zu Hause haben.",
        expectedAnswerDe: "Weil",
        acceptedVariantsDe: ["weil"],
        fullSentenceDe: "Weil wir noch Brot zu Hause haben.",
        focusLexemeId: "fnd_glue_weil_dass_wenn",
        explanation: {
          fr: "Regarde la fin de la phrase : « haben » est tout au bout -> c'est l'aimant « Weil » !",
          en: "Notice 'haben' at the very end -> subordinating 'Weil'!",
        },
      },
      {
        id: "urec_15_b",
        interlocutorDe: "Der Kaffee ist leer.",
        cuePrompt: {
          fr: "C'est pourquoi j'achète un café maintenant.",
          en: "Therefore I am buying a coffee now.",
        },
        clozeTemplateDe: "Der Kaffee ist leer, ___ kaufe ich jetzt neuen Kaffee.",
        expectedAnswerDe: "deshalb",
        acceptedVariantsDe: ["darum", "deswegen"],
        fullSentenceDe: "Der Kaffee ist leer, deshalb kaufe ich jetzt neuen Kaffee.",
        focusLexemeId: "fnd_glue_deshalb_ob",
        explanation: {
          fr: "Le verbe « kaufe » vient immédiatement devant « ich » (Position 2) -> connecteur d'inversion « deshalb ».",
          en: "'kaufe' sits right before 'ich' in Position 2 -> V2 inverter 'deshalb'.",
        },
      },
      {
        id: "urec_15_c",
        interlocutorDe: "Sprichst du schon gut Deutsch?",
        cuePrompt: {
          fr: "Je suis content que je comprenne déjà beaucoup !",
          en: "I am glad that I already understand a lot!",
        },
        clozeTemplateDe: "Ich bin froh, ___ ich schon viel verstehe!",
        expectedAnswerDe: "dass",
        fullSentenceDe: "Ich bin froh, dass ich schon viel verstehe!",
        focusLexemeId: "fnd_glue_weil_dass_wenn",
        explanation: {
          fr: "« que » complétif en allemand s'écrit avec deux s (« dass ») et envoie « verstehe » à la fin.",
          en: "Conjunction 'that' is spelled with double 's' ('dass') and sends 'verstehe' to the end.",
        },
      },
    ],
  },
  {
    id: "unit_16_polite_requests_indirect_ob",
    unitNumber: 16,
    spiralStage: "STAGE_A2",
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 15,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 42, 45, 51",
    oneRuleSummary: {
      fr: "1 seule règle : pour adoucir une demande comme un natif, passe de kann/habe à « Könnten Sie...? / Ich hätte gern... / Ich würde gern... » (Konjunktiv II). Et pour une question indirecte en « si » (oui ou non), utilise « ob » avec le verbe soudé tout au bout (« Wissen Sie, ob der Zug hier abfährt? »).",
      en: "1 single rule: soften requests like a native with 'Könnten Sie...? / Ich hätte gern... / Ich würde gern...' (Konjunktiv II). For indirect Yes/No questions ('whether/if'), use 'ob' and push the verb to the very end ('Wissen Sie, ob der Zug hier abfährt?').",
    },
    recycledUnitNumbers: [3, 7, 8, 13, 15],
    recycledRatioPercent: 87,
    title: {
      fr: "Demandes polies (Ich hätte gern / Könnten Sie), questions en « ob » et préférences",
      en: "Polite Requests (Ich hätte gern / Könnten Sie), Indirect 'ob' & Preferences",
    },
    goal: {
      fr: "Passer du ton A1 direct au ton berlinois courtois (Könnten Sie mir sagen, ob...?, Ich hätte gern...) et exprimer une préférence (lieber / besser als).",
      en: "Upgrade direct A1 requests to natural polite German (Könnten Sie mir sagen, ob...?, Ich hätte gern...) and state preferences (lieber).",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "En français « si » fait les deux, mais en allemand jamais : condition (« Si j'ai le temps ») = « wenn » ; doute oui/non (« Savez-vous si... ») = « ob » !",
      en: "English 'if' covers both, German never mixes them: condition ('if/whenever') = 'wenn'; indirect Yes/No ('whether') = 'ob'!",
    },
    essentialLexemeIds: [
      "fnd_surv_polite_konjunktiv",
      "fnd_verb_wissen_denken",
      "fnd_glue_deshalb_ob",
      "lex_v_aufpassen_01",
      "lex_adj_aktuell_01",
    ],
    recommendedRootId: "root_v_wissen",
    unitDialogue: {
      location: "Berlin-Hauptbahnhof · Info & Bistro",
      title: {
        fr: "S'informer poliment au guichet",
        en: "Asking Politely at the Info Counter",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Entschuldigung, könnten Sie mir kurz helfen?",
          translation: {
            fr: "Excusez-moi, pourriez-vous m'aider un instant ?",
            en: "Excuse me, could you help me for a moment?",
          },
        },
        {
          speaker: "Mitarbeiter",
          german: "Natürlich! Was möchten Sie wissen?",
          translation: {
            fr: "Bien sûr ! Que voudriez-vous savoir ?",
            en: "Of course! What would you like to know?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Wissen Sie, ob der Zug nach Hamburg heute pünktlich abfährt?",
          translation: {
            fr: "Savez-vous si le train pour Hambourg part à l'heure aujourd'hui ?",
            en: "Do you know whether the train to Hamburg is departing on time today?",
          },
        },
        {
          speaker: "Mitarbeiter",
          german:
            "Ja, er ist pünktlich! - Super, dann hätte ich noch gern einen Tee zum Mitnehmen.",
          translation: {
            fr: "Oui, il est à l'heure ! - Super, alors j'aimerais encore bien un thé pour emporter.",
            en: "Yes, it is on time! - Great, then I would also like a tea to go.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_16_a",
        questionDe: "Warum benutzt Zacharie « ob » in « Wissen Sie, ob der Zug ... abfährt? »?",
        questionTranslation: {
          fr: "Pourquoi Zacharie utilise-t-il « ob » dans cette phrase ?",
          en: "Why does Zacharie use 'ob' in 'Wissen Sie, ob der Zug ... abfährt?'?",
        },
        optionsDe: [
          "Weil es eine indirekte Ja/Nein-Frage (« savoir si ») ist.",
          "Weil es eine Uhrzeit ist.",
          "Weil « ob » Position 2 nicht verändert.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "La question directe est Oui/Non (« Fährt der Zug pünktlich ab? ») -> en question indirecte on utilise « ob » + verbe ressoudé à la fin (« abfährt »).",
          en: "The underlying question is Yes/No ('Fährt der Zug pünktlich ab?') -> indirect 'ob' + re-welded 'abfährt' at the end.",
        },
      },
      {
        id: "ucmp_16_b",
        questionDe: "Was bestellt Zacharie am Ende mit « hätte ich gern »?",
        questionTranslation: {
          fr: "Que commande poliment Zacharie à la fin ?",
          en: "What does Zacharie politely order at the end?",
        },
        optionsDe: ["Einen Tee zum Mitnehmen.", "Ein Zugticket nach Kanada.", "Keinen Tee."],
        correctIndex: 0,
        explanation: {
          fr: "« Ich hätte gern einen Tee » est la variante ultra-naturelle et polie de « Ich möchte einen Tee ».",
          en: "'Ich hätte gern einen Tee' is the warm, idiomatic Konjunktiv II upgrade to 'Ich möchte einen Tee'.",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_16_a",
        interlocutorDe: "Guten Tag! Was darf es für Sie sein?",
        interlocutorTranslation: {
          fr: "Bonjour ! Qu'est-ce que je vous sers ?",
          en: "Good day! What can I get for you?",
        },
        situationIcons: ["🎩", "☕", "🥐"],
        replyIntent: {
          fr: "J'aimerais bien un café et un petit pain, s'il vous plaît. (avec hätte gern)",
          en: "I would really like a coffee and a roll, please. (using 'hätte gern')",
        },
        targetTokens: ["ich", "hätte", "gern", "einen", "Kaffee", "und", "ein", "Brötchen"],
        distractorTokens: ["hatte", "ein", "einen"],
        punctuation: ".",
        targetGerman: "Ich hätte gern einen Kaffee und ein Brötchen.",
        focusLexemeId: "fnd_surv_polite_konjunktiv",
        coachingHint: {
          fr: "Attention à l'umlaut : « ich hätte gern » = j'aimerais bien (sans umlaut, « ich hatte » = j'avais hier !). Et der Kaffee -> einen, das Brötchen -> ein.",
          en: "Watch the umlaut: 'ich hätte gern' = I would like (without umlaut, 'ich hatte' = I had!). Plus masc. 'einen Kaffee', neuter 'ein Brötchen'.",
        },
      },
      {
        id: "uasm_16_b",
        interlocutorDe: "Entschuldigung, ich stehe auch hier am Bahnsteig.",
        interlocutorTranslation: {
          fr: "Excusez-moi, j'attends aussi ici sur le quai.",
          en: "Excuse me, I am standing on the platform here too.",
        },
        situationIcons: ["🎩", "❓", "🚆"],
        replyIntent: {
          fr: "Savez-vous si le train part ici ? (vouvoiement poli)",
          en: "Do you know whether the train departs here? (polite formal)",
        },
        targetTokens: ["wissen", "Sie", "ob", "der", "Zug", "hier", "abfährt"],
        distractorTokens: ["wenn", "fährt", "weißt"],
        punctuation: "?",
        targetGerman: "Wissen Sie, ob der Zug hier abfährt?",
        focusLexemeId: "fnd_verb_wissen_denken",
        coachingHint: {
          fr: "« savoir si » = « Wissen Sie, ob... » + le verbe séparable « ab·fahren » se ressoude tout à la fin (« abfährt ») !",
          en: "'know whether' = 'Wissen Sie, ob...' + separable 'ab·fahren' re-welds at the end ('abfährt')!",
        },
      },
      {
        id: "uasm_16_c",
        interlocutorDe: "Das Fenster klemmt ein bisschen.",
        interlocutorTranslation: {
          fr: "La fenêtre coince un peu.",
          en: "The window is sticking a bit.",
        },
        situationIcons: ["🎩", "🤝", "🪟"],
        replyIntent: {
          fr: "Pourriez-vous m'aider un instant, s'il vous plaît ? (vouvoiement poli)",
          en: "Could you help me briefly, please? (polite formal)",
        },
        targetTokens: ["könnten", "Sie", "mir", "bitte", "kurz", "helfen"],
        distractorTokens: ["konnten", "mich", "hilfst"],
        punctuation: "?",
        targetGerman: "Könnten Sie mir bitte kurz helfen?",
        focusLexemeId: "fnd_surv_polite_konjunktiv",
        coachingHint: {
          fr: "Politesse Konjunktiv II avec umlaut : « Könnten Sie » + Datif « mir » + infinitif « helfen » en fin de phrase.",
          en: "Polite Konjunktiv II with umlaut: 'Könnten Sie' + Dative 'mir' + raw 'helfen' at the end.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_16_a",
        interlocutorDe: "Wann fährt der nächste Bus?",
        cuePrompt: {
          fr: "Désolé, je ne sais malheureusement pas ça. (verbe wissen avec ich)",
          en: "Sorry, unfortunately I do not know that. ('wissen' with ich)",
        },
        clozeTemplateDe: "Entschuldigung, das ___ ich leider nicht.",
        expectedAnswerDe: "weiß",
        acceptedVariantsDe: ["weiss"],
        fullSentenceDe: "Entschuldigung, das weiß ich leider nicht.",
        focusLexemeId: "fnd_verb_wissen_denken",
        explanation: {
          fr: "wissen change de voyelle au singulier : ich weiß, du weißt, er weiß.",
          en: "'wissen' shifts in singular: ich weiß, du weißt, er weiß.",
        },
      },
      {
        id: "urec_16_b",
        interlocutorDe: "Ist das Café heute offen?",
        cuePrompt: {
          fr: "Je ne sais pas si le café est ouvert aujourd'hui.",
          en: "I do not know whether the cafe is open today.",
        },
        clozeTemplateDe: "Ich weiß nicht, ___ das Café heute offen ist.",
        expectedAnswerDe: "ob",
        fullSentenceDe: "Ich weiß nicht, ob das Café heute offen ist.",
        focusLexemeId: "fnd_glue_deshalb_ob",
        explanation: {
          fr: "Question indirecte Oui/Non (« je ne sais pas si... ») -> toujours « ob » (jamais wenn !).",
          en: "Indirect Yes/No ('whether') -> always 'ob' (never 'wenn'!).",
        },
      },
      {
        id: "urec_16_c",
        interlocutorDe: "Trinkst du gern Kaffee?",
        cuePrompt: {
          fr: "Oui, mais le soir je bois plutôt du thé. (« plutôt / de préférence » = comparatif de gern)",
          en: "Yes, but in the evening I prefer drinking tea. (comparative of 'gern')",
        },
        clozeTemplateDe: "Ja, aber am Abend trinke ich ___ Tee.",
        expectedAnswerDe: "lieber",
        fullSentenceDe: "Ja, aber am Abend trinke ich lieber Tee.",
        focusLexemeId: "fnd_glue_gern_schon_noch",
        explanation: {
          fr: "gern (volontiers) -> lieber (de préférence / plutôt) -> am liebsten.",
          en: "gern (gladly) -> lieber (prefer to) -> am liebsten (most of all).",
        },
      },
    ],
  },
];
