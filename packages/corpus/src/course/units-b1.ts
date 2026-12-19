import type { CourseUnit } from "../schemas";

export const COURSE_UNITS_B1: CourseUnit[] = [
  {
    id: "unit_17_adjective_monoflexion",
    unitNumber: 17,
    spiralStage: "STAGE_B1",
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 16,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 48, 49, 50",
    oneRuleSummary: {
      fr: "1 seule règle : le Relais du Signal (Monoflexion). 1) Après « sein » (Das Zimmer ist ruhig), l'adjectif ne prend AUCUNE terminaison ! 2) Devant un nom : si l'article montre déjà le signal fort (der/das/die -> -e / -en), l'adjectif se repose ; si « ein » est muet (ein Zimmer, ein Kaffee), l'adjectif prend le relais (-es pour neutre : ein ruhiges Zimmer ; -er pour masc. Nom. : ein guter Kaffee ; -en pour masc. Akk. : einen guten Kaffee).",
      en: "1 single rule: Signal Relay (Monoflexion). 1) After 'sein' ('Das Zimmer ist ruhig'), adjectives stay bare! 2) Before a noun: if 'der/das/die' already shows the strong gender signal, the adjective relaxes ('-e' / '-en'); when 'ein' lacks the signal ('ein Zimmer', 'ein Kaffee'), the adjective relays it ('ein ruhiges Zimmer', 'ein guter Kaffee', Acc. 'einen guten Kaffee').",
    },
    recycledUnitNumbers: [3, 4, 6, 10, 14],
    recycledRatioPercent: 86,
    title: {
      fr: "Décrire précisément : terminaisons d'adjectifs sans tableaux par cœur (Monoflexion)",
      en: "Describing Precisely: Adjective Endings Without Rote Tables (Monoflexion)",
    },
    goal: {
      fr: "Placer un adjectif devant n'importe quel nom quotidien (ein ruhiges Zimmer, einen guten Kaffee, mit dem neuen Mietvertrag) grâce à la loi du relais unique.",
      en: "Inflect pre-noun adjectives intuitively (ein ruhiges Zimmer, einen guten Kaffee, im neuen Büro) via the single-signal relay law.",
    },
    grammarModuleId: "mod_concept_monoflexion",
    unitCoachTip: {
      fr: "Bonus dyslexie ultra-rassurant : dès qu'il y a un Datif (mit dem, in der, im) ou un Masculin Accusatif (den, einen), l'adjectif finit TOUJOURS en « -en » (einen guten Kaffee, im neuen Büro, in der großen Küche) !",
      en: "Dyslexia superpower: in EVERY Dative phrase (mit dem, in der, im) and EVERY masculine Accusative (den, einen), the adjective ALWAYS ends in '-en' ('einen guten Kaffee', 'im neuen Büro')!",
    },
    essentialLexemeIds: [
      "fnd_surv_adjectives_core",
      "lex_n_mietvertrag_01",
      "lex_adj_verfuegbar_01",
      "lex_adj_eventuell_01",
      "fnd_surv_apartment_rooms",
    ],
    recommendedRootId: "root_v_stellen",
    unitDialogue: {
      location: "Berlin-Prenzlauer Berg · Wohnungsbesichtigung",
      title: {
        fr: "Un appartement calme et un bon café à côté",
        en: "A Quiet Apartment and Good Coffee Next Door",
      },
      lines: [
        {
          speaker: "Vermieterin",
          german: "Hier sehen Sie das helle Wohnzimmer. Die Wohnung ist sehr ruhig.",
          translation: {
            fr: "Voici le salon lumineux. L'appartement est très calme.",
            en: "Here you can see the bright living room. The apartment is very quiet.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Wunderbar! Ich suche genau ein ruhiges Zimmer zum Arbeiten.",
          translation: {
            fr: "Merveilleux ! Je cherche exactement une pièce calme pour travailler.",
            en: "Wonderful! I am looking for a quiet room for working.",
          },
        },
        {
          speaker: "Vermieterin",
          german: "Unten im Haus gibt es auch einen guten Bäcker mit frischem Brot.",
          translation: {
            fr: "En bas de l'immeuble, il y a aussi une bonne boulangerie avec du pain frais.",
            en: "Downstairs in the building there is also a good bakery with fresh bread.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Perfekt! Können Sie mir den neuen Mietvertrag heute per E-Mail schicken?",
          translation: {
            fr: "Parfait ! Pouvez-vous m'envoyer le nouveau bail aujourd'hui par courriel ?",
            en: "Perfect! Can you email me the new lease agreement today?",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_17_a",
        questionDe: "Warum heißt es « das helle Zimmer » (-e), aber « ein ruhiges Zimmer » (-es)?",
        questionTranslation: {
          fr: "Pourquoi dit-on « das helle Zimmer » (-e), mais « ein ruhiges Zimmer » (-es) ?",
          en: "Why is it 'das helle Zimmer' (-e), yet 'ein ruhiges Zimmer' (-es)?",
        },
        optionsDe: [
          "« das » trägt schon das -s; « ein » hat kein -s, also übernimmt « ruhiges » das -s!",
          "Weil « ruhig » ein Verb ist.",
          "Es ist beides Zufall.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Loi du relais : « das » montre déjà le -s du neutre (donc helle prend -e), alors que « ein » est muet (donc ruhiges porte le -es) !",
          en: "Signal relay: 'das' already displays neuter '-s' ('das helle'), whereas 'ein' is silent so 'ruhiges' carries '-es'!",
        },
      },
      {
        id: "ucmp_17_b",
        questionDe: "Warum hat « ruhig » in « Die Wohnung ist sehr ruhig » gar keine Endung?",
        questionTranslation: {
          fr: "Pourquoi « ruhig » n'a-t-il aucune terminaison dans « Die Wohnung ist sehr ruhig » ?",
          en: "Why does 'ruhig' take zero ending in 'Die Wohnung ist sehr ruhig'?",
        },
        optionsDe: [
          "Nach « sein / werden / bleiben » (ohne Nomen dahinter) bleibt das Adjektiv im Deutschen immer unverändert.",
          "Weil « Wohnung » Plural ist.",
          "Weil es im Dativ steht.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Contrairement au français (« est calme / est grande »), l'adjectif attribut après « ist » reste 100 % nu en allemand !",
          en: "Predicate adjectives after 'sein / werden / bleiben' never inflect in German!",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_17_a",
        interlocutorDe: "Was für ein Zimmer suchst du in Berlin?",
        interlocutorTranslation: {
          fr: "Quel genre de pièce cherches-tu à Berlin ?",
          en: "What kind of room are you looking for in Berlin?",
        },
        situationIcons: ["🔍", "🤫", "🛏️"],
        replyIntent: {
          fr: "Je cherche une pièce calme.",
          en: "I am looking for a quiet room.",
        },
        targetTokens: ["ich", "suche", "ein", "ruhiges", "Zimmer"],
        distractorTokens: ["ruhige", "ruhigen", "eine"],
        punctuation: ".",
        targetGerman: "Ich suche ein ruhiges Zimmer.",
        focusLexemeId: "fnd_surv_adjectives_core",
        coachingHint: {
          fr: "« das Zimmer » est neutre ; comme « ein » ne montre pas le -s du neutre, l'adjectif prend le relais : « ein ruhiges Zimmer » !",
          en: "'das Zimmer' is neuter; since 'ein' lacks '-s', the adjective relays it: 'ein ruhiges Zimmer'!",
        },
      },
      {
        id: "uasm_17_b",
        interlocutorDe: "Was trinkst du morgens gern?",
        interlocutorTranslation: {
          fr: "Que bois-tu volontiers le matin ?",
          en: "What do you enjoy drinking in the morning?",
        },
        situationIcons: ["☕", "⭐"],
        replyIntent: {
          fr: "Je bois volontiers un bon café.",
          en: "I gladly drink a good coffee.",
        },
        targetTokens: ["ich", "trinke", "gern", "einen", "guten", "Kaffee"],
        distractorTokens: ["guter", "gutes", "ein"],
        punctuation: ".",
        targetGerman: "Ich trinke gern einen guten Kaffee.",
        focusLexemeId: "fnd_surv_adjectives_core",
        coachingHint: {
          fr: "Masculin Accusatif : « einen » + l'adjectif finit toujours en « -en » -> « einen guten Kaffee » !",
          en: "Masculine Accusative: 'einen' + '-en' on the adjective -> 'einen guten Kaffee'!",
        },
      },
      {
        id: "uasm_17_c",
        interlocutorDe: "Wo arbeitest du heute?",
        interlocutorTranslation: {
          fr: "Où travailles-tu aujourd'hui ?",
          en: "Where are you working today?",
        },
        situationIcons: ["💻", "🏢"],
        replyIntent: {
          fr: "Aujourd'hui, je travaille dans le nouveau bureau. (commence par le moment)",
          en: "Today, I am working in the new office. (lead with the time)",
        },
        targetTokens: ["heute", "arbeite", "ich", "im", "neuen", "Büro"],
        distractorTokens: ["neue", "neuer", "ins"],
        punctuation: ".",
        targetGerman: "Heute arbeite ich im neuen Büro.",
        focusLexemeId: "fnd_surv_adjectives_core",
        coachingHint: {
          fr: "1) « Heute » en Pos. 1 -> « arbeite ich » ; 2) « im » (= in dem, Datif statique Wo) -> après un Datif défini, l'adjectif prend toujours « -en » : « im neuen Büro » !",
          en: "1) 'Heute' leads -> 'arbeite ich'; 2) static Dative 'im' (= in dem) always triggers '-en' on the adjective: 'im neuen Büro'!",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_17_a",
        interlocutorDe: "Wie ist deine neue Küche?",
        cuePrompt: {
          fr: "La cuisine est très grande. (adjectif groß placé APRÈS ist !)",
          en: "The kitchen is very big. (adjective 'groß' placed AFTER 'ist'!)",
        },
        clozeTemplateDe: "Die Küche ist sehr ___.",
        expectedAnswerDe: "groß",
        acceptedVariantsDe: ["gross"],
        fullSentenceDe: "Die Küche ist sehr groß.",
        focusLexemeId: "fnd_surv_adjectives_core",
        explanation: {
          fr: "Après « ist » (sans nom derrière), l'adjectif ne prend jamais de terminaison : sehr groß.",
          en: "After 'ist' (with no noun following), German adjectives stay completely bare: 'sehr groß'.",
        },
      },
      {
        id: "urec_17_b",
        interlocutorDe: "Was möchten Sie bestellen?",
        cuePrompt: {
          fr: "Une eau froide, s'il vous plaît. (kalt devant neutre das Wasser avec ein)",
          en: "One cold water, please. ('kalt' before neuter 'das Wasser' with 'ein')",
        },
        clozeTemplateDe: "Ein ___ Wasser, bitte.",
        expectedAnswerDe: "kaltes",
        fullSentenceDe: "Ein kaltes Wasser, bitte.",
        focusLexemeId: "fnd_surv_adjectives_core",
        explanation: {
          fr: "das Wasser (neutre) + ein (muet) -> l'adjectif porte le -es : ein kaltes Wasser (comme ein stilles Wasser !).",
          en: "Neuter 'das Wasser' + silent 'ein' -> adjective carries '-es': 'ein kaltes Wasser' (just like 'ein stilles Wasser'!).",
        },
      },
      {
        id: "urec_17_c",
        interlocutorDe: "Hast du den Mietvertrag gelesen?",
        cuePrompt: {
          fr: "Oui, je lis le nouveau bail. (neu après masculin Accusatif den)",
          en: "Yes, I am reading the new lease. ('neu' after masculine Accusative 'den')",
        },
        clozeTemplateDe: "Ja, ich lese den ___ Mietvertrag.",
        expectedAnswerDe: "neuen",
        fullSentenceDe: "Ja, ich lese den neuen Mietvertrag.",
        focusLexemeId: "lex_n_mietvertrag_01",
        explanation: {
          fr: "Après « den » (masculin Accusatif), l'adjectif finit toujours en -en : den neuen Mietvertrag.",
          en: "After masculine Accusative 'den', the adjective always ends in '-en': 'den neuen Mietvertrag'.",
        },
      },
    ],
  },
  {
    id: "unit_18_prepositional_verbs",
    unitNumber: 18,
    spiralStage: "STAGE_B1",
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 16,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 31, 59, 60, 61",
    oneRuleSummary: {
      fr: "1 seule règle : mémorise les verbes B1 d'un seul bloc avec leur préposition et leur cas fixes : « warten auf + Akk. » (attendre), « denken an + Akk. » (penser à), « sprechen über + Akk. » (parler de), « abhängen von + Dat. » (dépendre de). Et une action qui dure encore s'exprime au Présent + « seit » (Datif) !",
      en: "1 single rule: store B1 prepositional verbs as one fused chunk with their fixed case: 'warten auf + Acc.' (wait for), 'denken an + Acc.' (think of), 'sprechen über + Acc.' (talk about), 'abhängen von + Dat.' (depend on). Ongoing states use Present + 'seit' (Dative)!",
    },
    recycledUnitNumbers: [6, 9, 11, 13, 15],
    recycledRatioPercent: 86,
    title: {
      fr: "Verbes à préposition fixe (warten auf, denken an, abhängen von) et durée « seit »",
      en: "Fixed-Preposition Verbs (warten auf, denken an, abhängen von) & 'seit' Duration",
    },
    goal: {
      fr: "Éliminer les calques du français (« attendre quelqu'un -> warten auf », « penser à -> denken an ») et exprimer une durée continue (« Ich wohne seit einem Monat in Berlin »).",
      en: "Fire German verb + preposition contracts natively and express ongoing duration with Present + 'seit'.",
    },
    grammarModuleId: "mod_concept_valenz",
    unitCoachTip: {
      fr: "Pour poser une question sur une CHOSE avec ces verbes, soude « wo(r)- + préposition » : Worauf wartest du? (Qu'attends-tu ?), Woran denkst du? (À quoi penses-tu ?).",
      en: "To ask 'what' with prepositional verbs, fuse 'wo(r)- + preposition': 'Worauf wartest du?' (What are you waiting for?), 'Woran denkst du?'.",
    },
    essentialLexemeIds: [
      "lex_v_abhaengen_01",
      "lex_v_nachdenken_01",
      "lex_n_termin_01",
      "lex_n_gespraech_01",
      "lex_adj_zustaendig_01",
    ],
    recommendedRootId: "root_v_warten",
    unitDialogue: {
      location: "Berlin-Mitte · Wartebereich & Café",
      title: {
        fr: "Attendre son rendez-vous et discuter du projet",
        en: "Waiting for an Appointment and Discussing Plans",
      },
      lines: [
        {
          speaker: "Lena",
          german: "Hallo Zacharie! Worauf wartest du hier?",
          translation: {
            fr: "Salut Zacharie ! Qu'est-ce que tu attends ici ?",
            en: "Hi Zacharie! What are you waiting for here?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ich warte seit zwanzig Minuten auf meinen Termin.",
          translation: {
            fr: "J'attends mon rendez-vous depuis vingt minutes.",
            en: "I have been waiting twenty minutes for my appointment.",
          },
        },
        {
          speaker: "Lena",
          german: "Denkst du schon über das Gespräch am Freitag nach?",
          translation: {
            fr: "Réfléchis-tu déjà à l'entretien de vendredi ?",
            en: "Are you already thinking over Friday's meeting?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja! Alles hängt jetzt vom Preis und vom neuen Vertrag ab.",
          translation: {
            fr: "Oui ! Tout dépend maintenant du prix et du nouveau contrat.",
            en: "Yes! Everything now depends on the price and on the new contract.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_18_a",
        questionDe: "Welchen Kasus verlangt « warten auf » in « auf meinen Termin »?",
        questionTranslation: {
          fr: "Quel cas « warten auf » exige-t-il dans « auf meinen Termin » ?",
          en: "Which case does 'warten auf' require in 'auf meinen Termin'?",
        },
        optionsDe: [
          "Akkusativ (der Termin -> auf meinen Termin).",
          "Dativ (auf meinem Termin).",
          "Nominativ (auf mein Termin).",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Avec « warten auf », « auf » est abstrait et fixe toujours l'Accusatif : auf den Bus, auf meinen Termin, auf dich !",
          en: "In 'warten auf', abstract 'auf' always governs Accusative: 'auf den Bus', 'auf meinen Termin', 'auf dich'!",
        },
      },
      {
        id: "ucmp_18_b",
        questionDe: "Wovon hängt für Zacharie alles ab?",
        questionTranslation: {
          fr: "De quoi tout dépend-il pour Zacharie ?",
          en: "What does everything depend on for Zacharie?",
        },
        optionsDe: [
          "Vom Preis und vom neuen Vertrag (ab·hängen von + Dativ).",
          "Vom Wetter in Kanada.",
          "Von der U-Bahn.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "ab·hängen von + Datif (von + dem = vom Preis, et le préfixe « ab » ferme la phrase).",
          en: "'ab·hängen von' + Dative ('von + dem = vom Preis', with separable 'ab' closing the clause).",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_18_a",
        interlocutorDe: "Stehst du schon lange an der Haltestelle?",
        interlocutorTranslation: {
          fr: "Es-tu à l'arrêt depuis longtemps ?",
          en: "Have you been standing at the stop for long?",
        },
        situationIcons: ["⏳ 10", "🚌"],
        replyIntent: {
          fr: "J'attends l'autobus depuis dix minutes.",
          en: "I have been waiting ten minutes for the bus.",
        },
        targetTokens: ["ich", "warte", "seit", "zehn", "Minuten", "auf", "den", "Bus"],
        distractorTokens: ["für", "dem", "habe"],
        punctuation: ".",
        targetGerman: "Ich warte seit zehn Minuten auf den Bus.",
        focusLexemeId: "lex_n_termin_01",
        coachingHint: {
          fr: "1) Durée toujours en cours = Présent « warte » + « seit » ; 2) « warten auf » + Accusatif masculin « auf den Bus ».",
          en: "1) Ongoing duration = Present 'warte' + 'seit'; 2) 'warten auf' + masculine Accusative 'auf den Bus'.",
        },
      },
      {
        id: "uasm_18_b",
        interlocutorDe: "Kommen wir heute Abend draußen im Park zusammen?",
        interlocutorTranslation: {
          fr: "Est-ce qu'on se retrouve dehors au parc ce soir ?",
          en: "Are we meeting outside in the park tonight?",
        },
        situationIcons: ["🌦️", "⚖️"],
        replyIntent: {
          fr: "Ça dépend de la météo ! (das Wetter, neutre)",
          en: "That depends on the weather! ('das Wetter', neuter)",
        },
        targetTokens: ["das", "hängt", "vom", "Wetter", "ab"],
        distractorTokens: ["abhängt", "über", "auf"],
        punctuation: "!",
        targetGerman: "Das hängt vom Wetter ab!",
        focusLexemeId: "lex_v_abhaengen_01",
        coachingHint: {
          fr: "« ab·hängen von + Datif » : « hängt » en Pos. 2 + « vom Wetter » (von + dem) + préfixe « ab » tout au bout.",
          en: "'ab·hängen von + Dative': 'hängt' in Pos. 2 + 'vom Wetter' (von + dem) + separable 'ab' at the end.",
        },
      },
      {
        id: "uasm_18_c",
        interlocutorDe: "Du bist heute so ruhig. Was ist los?",
        interlocutorTranslation: {
          fr: "Tu es bien silencieux aujourd'hui. Qu'est-ce qui se passe ?",
          en: "You are so quiet today. What is on your mind?",
        },
        situationIcons: ["💭", "🗣️"],
        replyIntent: {
          fr: "Je réfléchis à notre conversation. (das Gespräch, neutre)",
          en: "I am thinking over our conversation. ('das Gespräch', neuter)",
        },
        targetTokens: ["ich", "denke", "über", "unser", "Gespräch", "nach"],
        distractorTokens: ["von", "nachdenke", "unserem"],
        punctuation: ".",
        targetGerman: "Ich denke über unser Gespräch nach.",
        focusLexemeId: "lex_v_nachdenken_01",
        coachingHint: {
          fr: "« nach·denken über + Accusatif » : neutre « unser Gespräch » + préfixe séparable « nach » en fin de phrase.",
          en: "'nach·denken über + Accusative': neuter 'unser Gespräch' + separable 'nach' at the end.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_18_a",
        interlocutorDe: "Ich komme gleich!",
        cuePrompt: {
          fr: "Pas de souci, je t'attends devant le café ! (préposition fixe de warten)",
          en: "No worries, I am waiting for you in front of the cafe! (fixed preposition of 'warten')",
        },
        clozeTemplateDe: "Kein Problem, ich warte vor dem Café ___ dich!",
        expectedAnswerDe: "auf",
        fullSentenceDe: "Kein Problem, ich warte vor dem Café auf dich!",
        focusLexemeId: "lex_n_termin_01",
        explanation: {
          fr: "warten AUF + Accusatif (auf dich).",
          en: "'warten AUF' + Accusative ('auf dich').",
        },
      },
      {
        id: "urec_18_b",
        interlocutorDe: "Lebst du schon lange hier?",
        cuePrompt: {
          fr: "J'habite à Berlin depuis un mois. (« depuis » + Présent)",
          en: "I have been living in Berlin for one month. ('since / for' + Present tense)",
        },
        clozeTemplateDe: "Ich wohne ___ einem Monat in Berlin.",
        expectedAnswerDe: "seit",
        fullSentenceDe: "Ich wohne seit einem Monat in Berlin.",
        focusLexemeId: "fnd_time_weekdays",
        explanation: {
          fr: "Une situation commencée dans le passé et toujours vraie utilise le Présent + « seit » (+ Datif : einem Monat).",
          en: "An ongoing state that started in the past uses Present + 'seit' (+ Dative: 'einem Monat').",
        },
      },
      {
        id: "urec_18_c",
        interlocutorDe: "Vergiss den Schlüssel bitte nicht!",
        cuePrompt: {
          fr: "Oui, je pense à la clé ! (préposition fixe de denken : penser à = denken ___ + Akk.)",
          en: "Yes, I will remember / think of the key! (fixed preposition of 'denken')",
        },
        clozeTemplateDe: "Ja, ich denke ___ den Schlüssel!",
        expectedAnswerDe: "an",
        fullSentenceDe: "Ja, ich denke an den Schlüssel!",
        focusLexemeId: "lex_v_nachdenken_01",
        explanation: {
          fr: "denken AN + Accusatif (an den Schlüssel, an dich).",
          en: "'denken AN' + Accusative ('an den Schlüssel', 'an dich').",
        },
      },
    ],
  },
  {
    id: "unit_19_berlin_admin_dual_stress",
    unitNumber: 19,
    spiralStage: "STAGE_B1",
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 17,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 8 & B2-C1 · Kap. 2",
    oneRuleSummary: {
      fr: "1 seule règle : les 5 préfixes caméléons (um-, über-, unter-, durch-, wieder-) suivent la Loi de l'Accent. Accent sur le PRÉFIXE = sens physique concret et SÉPARABLE (úm·ziehen -> wir ziehen um = déménager) ; accent sur le RADICAL = sens abstrait/global, SOUDÉ en Position 2 et SANS « ge- » au Perfekt (unter·schréi·ben -> ich unterschreibe / habe unterschrieben ; über·wéi·sen = virer de l'argent ; um·fáh·ren = contourner).",
      en: "1 single rule: the 5 dual-way prefixes (um-, über-, unter-, durch-, wieder-) obey the Stress Law. PREFIX stress = concrete & SEPARABLE (úm·ziehen -> 'wir ziehen um', 'umgezogen'); STEM stress = abstract/holistic, WELDED in Position 2, and ZERO 'ge-' in Perfekt (unter·schréi·ben -> 'ich unterschreibe' / 'habe unterschrieben'; über·wéi·sen; um·fáh·ren).",
    },
    recycledUnitNumbers: [8, 10, 12, 16, 17],
    recycledRatioPercent: 86,
    title: {
      fr: "S'installer à Berlin (bail, virement, Bürgeramt) et préfixes à double accent",
      en: "Settling in Berlin (Lease, Bank Transfer, Bürgeramt) & Dual-Stress Prefixes",
    },
    goal: {
      fr: "Gérer son installation berlinoise (Mietvertrag unterschreiben, Kaution überweisen, umziehen) sans jamais couper par erreur un verbe soudé.",
      en: "Handle real Berlin housing and banking actions (unterschreiben, überweisen, umziehen, umfahren) with 100% prefix accuracy.",
    },
    grammarModuleId: "mod_concept_wortbildung",
    unitCoachTip: {
      fr: "Compare : « Wir ziehen am Samstag um » (úm·ziehen = changer d'appartement, séparable) vs « Wir unterschreiben den Mietvertrag » et « Ich überweise die Kaution » (accent sur le radical = 100 % soudés !).",
      en: "Contrast: 'Wir ziehen am Samstag um' (úm·ziehen = move house, separable) vs 'Wir unterschreiben den Mietvertrag' and 'Ich überweise die Kaution' (stem-stressed = 100% welded!).",
    },
    essentialLexemeIds: [
      "lex_n_mietvertrag_01",
      "lex_n_kaution_01",
      "lex_n_kontoauszug_01",
      "lex_v_unterschreiben_01",
      "lex_v_ueberweisen_01",
      "lex_v_umfahren_insep_01",
    ],
    dialogueId: "dlg_berlin_wohnung_01",
    recommendedRootId: "root_v_schreiben",
    unitDialogue: {
      location: "Berlin-Kreuzberg · Hausverwaltung",
      title: {
        fr: "Signer le bail et virer le dépôt de garantie",
        en: "Signing the Lease and Transferring the Deposit",
      },
      lines: [
        {
          speaker: "Vermieter",
          german: "Herr Houle, unterschreiben wir heute den neuen Mietvertrag?",
          translation: {
            fr: "Monsieur Houle, signons-nous le nouveau bail aujourd'hui ?",
            en: "Mr. Houle, are we signing the new lease agreement today?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, sehr gern! Ich habe den Vertrag gestern Abend genau gelesen.",
          translation: {
            fr: "Oui, très volontiers ! J'ai lu le contrat attentivement hier soir.",
            en: "Yes, very gladly! I read the contract carefully last night.",
          },
        },
        {
          speaker: "Vermieter",
          german: "Wann überweisen Sie die erste Miete und die Kaution?",
          translation: {
            fr: "Quand virez-vous le premier loyer et le dépôt de garantie ?",
            en: "When are you transferring the first rent and the security deposit?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ich überweise die Kaution noch heute, und am Samstag ziehe ich ein!",
          translation: {
            fr: "Je vire le dépôt dès aujourd'hui, et samedi j'emménage !",
            en: "I am transferring the deposit today, and on Saturday I move in!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_19_a",
        questionDe: "Warum bleibt « überweise » in « Ich überweise die Kaution » zusammen?",
        questionTranslation: {
          fr: "Pourquoi « überweise » reste-t-il soudé en un seul mot en Position 2 ?",
          en: "Why does 'überweise' stay welded in Position 2 instead of splitting?",
        },
        optionsDe: [
          "Weil die Betonung auf dem Stamm liegt (über·WEI·sen = untrennbar).",
          "Weil es ein Nebensatz mit « weil » ist.",
          "Weil « Kaution » feminin ist.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "über·wéi·sen et unter·schréi·ben portent l'accent sur le radical : ils restent soudés en Position 2 et forment leur Perfekt sans ge- (überwiesen, unterschrieben).",
          en: "'über·wéi·sen' and 'unter·schréi·ben' stress the verb stem: they stay welded in Position 2 and take zero 'ge-' in Perfekt ('überwiesen', 'unterschrieben').",
        },
      },
      {
        id: "ucmp_19_b",
        questionDe: "Wann zieht Zacharie in die Wohnung ein?",
        questionTranslation: {
          fr: "Quand Zacharie emménage-t-il dans l'appartement ?",
          en: "When does Zacharie move into the apartment?",
        },
        optionsDe: [
          "Am Samstag (« am Samstag ziehe ich ein »).",
          "Gestern Abend.",
          "Erst im nächsten Jahr.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "ein·ziehen a l'accent sur « éin- » -> il s'ouvre : « am Samstag ziehe ich ein ».",
          en: "'éin·ziehen' stresses 'ein-' -> it splits: 'am Samstag ziehe ich ein'.",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_19_a",
        interlocutorDe: "Ist mit der Wohnung alles klar?",
        interlocutorTranslation: {
          fr: "Est-ce que tout est réglé pour l'appartement ?",
          en: "Is everything settled with the apartment?",
        },
        situationIcons: ["✍️", "📄"],
        replyIntent: {
          fr: "Oui, nous signons le bail demain.",
          en: "Yes, we are signing the lease tomorrow.",
        },
        targetTokens: ["ja", "wir", "unterschreiben", "morgen", "den", "Mietvertrag"],
        distractorTokens: ["schreiben", "unter", "dem"],
        punctuation: ".",
        targetGerman: "Ja, wir unterschreiben morgen den Mietvertrag.",
        focusLexemeId: "lex_v_unterschreiben_01",
        coachingHint: {
          fr: "« unter·schréi·ben » est accentué sur le radical -> il ne se sépare JAMAIS (jamais « schreiben ... unter ») ! Et der Mietvertrag -> den Mietvertrag.",
          en: "'unter·schréi·ben' stresses the stem -> it NEVER splits (never 'schreiben ... unter')! Plus masc. Acc. 'den Mietvertrag'.",
        },
      },
      {
        id: "uasm_19_b",
        interlocutorDe: "Haben Sie die Kaution schon bezahlt?",
        interlocutorTranslation: {
          fr: "Avez-vous déjà payé le dépôt de garantie ?",
          en: "Have you already paid the security deposit?",
        },
        situationIcons: ["🏦", "✅"],
        replyIntent: {
          fr: "Oui, j'ai viré le dépôt de garantie hier. (au Perfekt)",
          en: "Yes, I transferred the deposit yesterday. (in Perfekt)",
        },
        targetTokens: ["ja", "ich", "habe", "gestern", "die", "Kaution", "überwiesen"],
        distractorTokens: ["übergeweisen", "geüberwiesen", "bin"],
        punctuation: ".",
        targetGerman: "Ja, ich habe gestern die Kaution überwiesen.",
        focusLexemeId: "lex_v_ueberweisen_01",
        coachingHint: {
          fr: "« über·wéi·sen » est soudé -> son Partizip II ne prend AUCUN « -ge- » : « habe ... überwiesen » !",
          en: "'über·wéi·sen' is stem-stressed and welded -> zero '-ge-' in Partizip II: 'habe ... überwiesen'!",
        },
      },
      {
        id: "uasm_19_c",
        interlocutorDe: "Auf der Stadtautobahn ist heute ein langer Stau.",
        interlocutorTranslation: {
          fr: "Il y a un long bouchon sur l'autoroute urbaine aujourd'hui.",
          en: "There is a long traffic jam on the city highway today.",
        },
        situationIcons: ["🚗", "↪️"],
        replyIntent: {
          fr: "Nous contournons le bouchon aujourd'hui. (der Stau, masculin)",
          en: "We are bypassing the traffic jam today. ('der Stau', masculine)",
        },
        targetTokens: ["wir", "umfahren", "heute", "den", "Stau"],
        distractorTokens: ["fahren", "um", "dem"],
        punctuation: ".",
        targetGerman: "Wir umfahren heute den Stau.",
        focusLexemeId: "lex_v_umfahren_insep_01",
        coachingHint: {
          fr: "Contourner = « um·fáh·ren » (soudé en Pos. 2) ! Si tu coupais « Wir fahren den Stau um », cela voudrait dire « renverser » !",
          en: "Bypassing around = welded 'um·fáh·ren' in Pos. 2! Splitting 'fahren ... um' means knocking something over!",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_19_a",
        interlocutorDe: "Hast du den Vertrag schon fertig?",
        cuePrompt: {
          fr: "Oui, j'ai déjà signé le bail ! (Partizip II de unterschreiben)",
          en: "Yes, I have already signed the lease! (Partizip II of 'unterschreiben')",
        },
        clozeTemplateDe: "Ja, ich habe den Mietvertrag schon ___!",
        expectedAnswerDe: "unterschrieben",
        fullSentenceDe: "Ja, ich habe den Mietvertrag schon unterschrieben!",
        focusLexemeId: "lex_v_unterschreiben_01",
        explanation: {
          fr: "schreiben -> geschrieben, mais avec préfixe soudé unter- -> unterschrieben (zéro ge-).",
          en: "schreiben -> geschrieben, so stem-stressed 'unter-' drops 'ge-' -> 'unterschrieben'.",
        },
      },
      {
        id: "urec_19_b",
        interlocutorDe: "Wohnst du noch in der alten Wohnung?",
        cuePrompt: {
          fr: "Nous déménageons samedi prochain : Am Samstag ziehen wir ___. (préfixe séparable de déménager)",
          en: "We are moving house on Saturday: Am Samstag ziehen wir ___. (separable prefix of 'move house')",
        },
        clozeTemplateDe: "Am Samstag ziehen wir ___.",
        expectedAnswerDe: "um",
        fullSentenceDe: "Am Samstag ziehen wir um.",
        focusLexemeId: "lex_v_umziehen_01",
        explanation: {
          fr: "úm·ziehen (changer d'appartement) porte l'accent sur úm- -> il se sépare : wir ziehen um.",
          en: "'úm·ziehen' (move house) stresses 'úm-' -> it splits: 'wir ziehen um'.",
        },
      },
      {
        id: "urec_19_c",
        interlocutorDe: "Braucht die Vermieterin noch Unterlagen?",
        cuePrompt: {
          fr: "Oui, elle a besoin d'un relevé bancaire actuel : Sie braucht einen aktuellen ___. (« relevé de compte »)",
          en: "Yes, she needs a current bank statement: Sie braucht einen aktuellen ___.",
        },
        clozeTemplateDe: "Ja, sie braucht einen aktuellen ___.",
        expectedAnswerDe: "Kontoauszug",
        fullSentenceDe: "Ja, sie braucht einen aktuellen Kontoauszug.",
        focusLexemeId: "lex_n_kontoauszug_01",
        explanation: {
          fr: "das Konto + der Auszug = der Kontoauszug (le dernier mot donne toujours le genre masculin -> einen aktuellen Kontoauszug).",
          en: "das Konto + der Auszug = masculine 'der Kontoauszug' (compound gender always comes from the final noun!).",
        },
      },
    ],
  },
  {
    id: "unit_20_work_meetings_collocations",
    unitNumber: 20,
    spiralStage: "STAGE_B1",
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 17,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 43 & B2-C1 · Kap. 14",
    oneRuleSummary: {
      fr: "1 seule règle : en allemand courant et professionnel, les blocs Nom-Verbe (« jemandem Bescheid geben » = tenir au courant, « eine Entscheidung treffen » = prendre une décision, « Fragen stellen » = poser des questions) fonctionnent comme une tenaille : le verbe conjugué tient la Position 2 et le nom partenaire ferme la fin de la phrase ! Et « obwohl » (bien que) envoie le verbe tout au bout.",
      en: "1 single rule: idiomatic Noun-Verb chunks ('jemandem Bescheid geben' = let someone know, 'eine Entscheidung treffen' = make a decision, 'eine Frage stellen' = ask a question) form a sentence bracket: the conjugated verb sits in Position 2 while the partner noun closes the end! And 'obwohl' (although) pushes the verb to the end.",
    },
    recycledUnitNumbers: [7, 12, 13, 15, 16, 17, 18],
    recycledRatioPercent: 88,
    title: {
      fr: "Travailler en équipe à Berlin, nuancer (obwohl) et blocs Nom-Verbe (Bescheid geben)",
      en: "Working in a Berlin Team, Concession (obwohl) & Noun-Verb Chunks (Bescheid geben)",
    },
    goal: {
      fr: "Participer à une réunion d'équipe à Berlin, promettre un suivi (Ich gebe dir morgen Bescheid), nuancer une idée (obwohl) et conclure le parcours A1.1-B1.",
      en: "Collaborate naturally in a Berlin workplace using Noun-Verb brackets (Bescheid geben, eine Entscheidung treffen) and 'obwohl' clauses.",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "En allemand, on ne « fait » pas une question ni une décision : on « pose » une question (eine Frage stellen) et on « frappe/atteint » une décision (eine Entscheidung treffen) !",
      en: "German never 'makes' a question or a decision: you 'place' a question ('eine Frage stellen') and 'hit' a decision ('eine Entscheidung treffen')!",
    },
    essentialLexemeIds: [
      "fnd_surv_work_team",
      "lex_n_entscheidung_01",
      "lex_n_moeglichkeit_01",
      "lex_adj_verbindlich_01",
      "lex_adj_wesentlich_01",
    ],
    dialogueId: "dlg_berlin_audit_01",
    recommendedRootId: "root_v_geben",
    unitDialogue: {
      location: "Berlin-Mitte · Team-Besprechung",
      title: {
        fr: "Faire le point avec l'équipe et confirmer demain",
        en: "Syncing with the Team and Confirming Tomorrow",
      },
      lines: [
        {
          speaker: "Kollegin Nora",
          german: "Zacharie, hast du einen Moment Zeit für unser Projekt?",
          translation: {
            fr: "Zacharie, as-tu un instant pour notre projet ?",
            en: "Zacharie, do you have a moment for our project?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, obwohl ich heute viele Termine habe, können wir kurz sprechen.",
          translation: {
            fr: "Oui, bien que j'aie beaucoup de rendez-vous aujourd'hui, nous pouvons parler un instant.",
            en: "Yes, although I have many appointments today, we can talk briefly.",
          },
        },
        {
          speaker: "Kollegin Nora",
          german: "Super! Treffen wir heute schon eine verbindliche Entscheidung?",
          translation: {
            fr: "Super ! Prenons-nous déjà une décision ferme aujourd'hui ?",
            en: "Great! Are we making a binding decision today already?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ich prüfe noch die Zahlen und gebe dir morgen früh telefonisch Bescheid!",
          translation: {
            fr: "Je vérifie encore les chiffres et je te tiens au courant demain matin par téléphone !",
            en: "I will double-check the numbers and let you know tomorrow morning by phone!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_20_a",
        questionDe:
          "Wo steht das Verb « habe » nach « obwohl » (« obwohl ich heute viele Termine habe »)?",
        questionTranslation: {
          fr: "Où se place le verbe « habe » après « obwohl » ?",
          en: "Where does 'habe' sit inside the 'obwohl' clause?",
        },
        optionsDe: [
          "Ganz am Ende des Nebensatzes (wie bei weil, dass, wenn).",
          "Direkt nach « obwohl ».",
          "Vor « obwohl ».",
        ],
        correctIndex: 0,
        explanation: {
          fr: "« obwohl » (bien que) est un aimant de subordonnée comme weil/dass/wenn : le verbe conjugué « habe » va tout au bout (et la principale qui suit commence directement par le verbe « können wir ») !",
          en: "'obwohl' (although) is an end-magnet like weil/dass/wenn: 'habe' goes to the end of its clause, and the following main clause starts immediately with finite 'können wir'!",
        },
      },
      {
        id: "ucmp_20_b",
        questionDe: "Was verspricht Zacharie mit « Ich gebe dir morgen früh Bescheid »?",
        questionTranslation: {
          fr: "Que promet Zacharie avec « Ich gebe dir morgen früh Bescheid » ?",
          en: "What does Zacharie promise with 'Ich gebe dir morgen früh Bescheid'?",
        },
        optionsDe: [
          "Er informiert Nora morgen früh über das Ergebnis.",
          "Er kündigt seinen Mietvertrag.",
          "Er fährt morgen in den Urlaub.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "« jemandem (Dat.) Bescheid geben / Bescheid sagen » est l'expression quotidienne #1 en Allemagne pour dire « tenir quelqu'un au courant / confirmer ».",
          en: "'jemandem (Dat.) Bescheid geben / sagen' is Germany's #1 everyday & workplace phrase for 'let someone know'.",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_20_a",
        interlocutorDe: "Wann wissen wir, ob das klappt?",
        interlocutorTranslation: {
          fr: "Quand saurons-nous si ça fonctionne ?",
          en: "When will we know whether that works out?",
        },
        situationIcons: ["🎩", "📞", "🌅"],
        replyIntent: {
          fr: "Je vous tiens au courant demain. (vouvoiement poli avec Bescheid geben)",
          en: "I will let you know tomorrow. (polite formal with 'Bescheid geben')",
        },
        targetTokens: ["ich", "gebe", "Ihnen", "morgen", "Bescheid"],
        distractorTokens: ["Sie", "mache", "dir"],
        punctuation: ".",
        targetGerman: "Ich gebe Ihnen morgen Bescheid.",
        focusLexemeId: "fnd_surv_work_team",
        coachingHint: {
          fr: "« jemandem (Datif poli : Ihnen) Bescheid geben » : « gebe » tient la Pos. 2, et « Bescheid » ferme la phrase.",
          en: "'jemandem (formal Dative: Ihnen) Bescheid geben': 'gebe' holds Pos. 2 while 'Bescheid' closes the sentence.",
        },
      },
      {
        id: "uasm_20_b",
        interlocutorDe: "Gehst du heute trotz des Regens spazieren?",
        interlocutorTranslation: {
          fr: "Vas-tu marcher aujourd'hui malgré la pluie ?",
          en: "Are you going for a walk today despite the rain?",
        },
        situationIcons: ["🚶", "🌧️"],
        replyIntent: {
          fr: "Je sors bien qu'il pleuve aujourd'hui.",
          en: "I am going outside although it is raining today.",
        },
        targetTokens: ["ich", "gehe", "raus", "obwohl", "es", "heute", "regnet"],
        distractorTokens: ["trotzdem", "deshalb", "regnen"],
        punctuation: ".",
        targetGerman: "Ich gehe raus, obwohl es heute regnet.",
        focusLexemeId: "fnd_surv_work_team",
        coachingHint: {
          fr: "« obwohl » (bien que) envoie le verbe conjugué « regnet » tout au bout de la phrase.",
          en: "'obwohl' (although) pushes finite 'regnet' to the final slot of the subordinate clause.",
        },
      },
      {
        id: "uasm_20_c",
        interlocutorDe: "Haben Sie sich schon entschieden?",
        interlocutorTranslation: {
          fr: "Vous êtes-vous déjà décidés ?",
          en: "Have you already decided?",
        },
        situationIcons: ["👥", "✅", "📅"],
        replyIntent: {
          fr: "Nous prenons une décision aujourd'hui.",
          en: "We are making a decision today.",
        },
        targetTokens: ["wir", "treffen", "heute", "eine", "Entscheidung"],
        distractorTokens: ["machen", "nehmen", "einen"],
        punctuation: ".",
        targetGerman: "Wir treffen heute eine Entscheidung.",
        focusLexemeId: "lex_n_entscheidung_01",
        coachingHint: {
          fr: "Collocation fixe : « eine Entscheidung treffen » (jamais machen ni nehmen !), et «-ung » est toujours féminin (« eine »).",
          en: "Fixed collocation: 'eine Entscheidung treffen' (never 'machen' or 'nehmen'!), and '-ung' nouns are always feminine ('eine').",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_20_a",
        interlocutorDe: "Ist alles klar im neuen Team?",
        cuePrompt: {
          fr: "Puis-je encore vous poser une question ? (verbe idiomatique avec eine Frage)",
          en: "May I ask you one more question? (idiomatic verb paired with 'eine Frage')",
        },
        clozeTemplateDe: "Darf ich Ihnen noch eine Frage ___?",
        expectedAnswerDe: "stellen",
        fullSentenceDe: "Darf ich Ihnen noch eine Frage stellen?",
        focusLexemeId: "fnd_surv_work_team",
        explanation: {
          fr: "En allemand comme en français, on « pose » une question : eine Frage stellen !",
          en: "In German you 'place' a question: 'eine Frage stellen'!",
        },
      },
      {
        id: "urec_20_b",
        interlocutorDe: "Ich prüfe den Terminkalender.",
        cuePrompt: {
          fr: "Super, dis-moi / tiens-moi au courant s'il te plaît ! (nom partenaire de geben/sagen)",
          en: "Great, please let me know! (partner noun of 'mir ... geben/sagen')",
        },
        clozeTemplateDe: "Super, gib mir bitte kurz ___!",
        expectedAnswerDe: "Bescheid",
        fullSentenceDe: "Super, gib mir bitte kurz Bescheid!",
        focusLexemeId: "fnd_surv_work_team",
        explanation: {
          fr: "jemandem Bescheid geben / Bescheid sagen (avec B majuscule : c'est un nom !).",
          en: "'jemandem Bescheid geben / sagen' (capitalized noun 'Bescheid' closing the bracket!).",
        },
      },
      {
        id: "urec_20_c",
        interlocutorDe: "Ist dieser Punkt für das Projekt wichtig?",
        cuePrompt: {
          fr: "Oui, ce point est essentiel / significatif. (adjectif B1/B2 « essentiel / significatif », invariable après ist)",
          en: "Yes, this point is essential / material. (predicate adjective after 'ist')",
        },
        clozeTemplateDe: "Ja, dieser Punkt ist für uns ___.",
        expectedAnswerDe: "wesentlich",
        acceptedVariantsDe: ["wichtig"],
        fullSentenceDe: "Ja, dieser Punkt ist für uns wesentlich.",
        focusLexemeId: "lex_adj_wesentlich_01",
        explanation: {
          fr: "wesentlich = essentiel / significatif (et invariable en position d'attribut après ist).",
          en: "'wesentlich' = essential / material (and uninflected after 'ist').",
        },
      },
    ],
  },
];
