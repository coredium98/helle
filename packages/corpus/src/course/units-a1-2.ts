import type { CourseUnit } from "../schemas";

export const COURSE_UNITS_A1_2: CourseUnit[] = [
  {
    id: "unit_07_modals_bracket",
    unitNumber: 7,
    spiralStage: "STAGE_A1_2",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 5, 6, 7, 13",
    oneRuleSummary: {
      fr: "1 seule règle : la Tenaille des Modaux (können, müssen, wollen, dürfen). Le modal conjugué tient la Position 2 (sans -t à ich/er : ich kann, ich muss, ich darf !) et le 2e verbe va tout au bout à l'infinitif (-en).",
      en: "1 single rule: the Modal Bracket (können, müssen, wollen, dürfen). The modal sits in Position 2 (zero '-t' on ich/er: ich kann, ich muss, ich darf!) and the action verb closes the sentence in raw '-en' form.",
    },
    recycledUnitNumbers: [2, 3, 4, 5, 6],
    recycledRatioPercent: 85,
    title: {
      fr: "Pouvoir, devoir et demander la permission (La tenaille des Modaux)",
      en: "Can, Must & Asking Permission (The Modal Bracket)",
    },
    goal: {
      fr: "Ouvrir la phrase avec ich kann / ich muss / darf ich / können Sie et placer automatiquement l'infinitif tout à la fin.",
      en: "Open with ich kann / ich muss / darf ich / können Sie and snap the raw infinitive to the end of the clause.",
    },
    grammarModuleId: "mod_concept_felder",
    unitCoachTip: {
      fr: "Pense en parenthèses : [Pos. 2 : Kann] ich hier mit Karte ... [Fin : bezahlen]?",
      en: "Think in brackets: [Pos. 2: Kann] ich hier mit Karte ... [End: bezahlen]?",
    },
    essentialLexemeIds: [
      "fnd_mod_koennen",
      "fnd_mod_muessen",
      "fnd_mod_duerfen",
      "fnd_mod_wollen",
      "fnd_mod_sollen",
    ],
    dialogueId: "dlg_berlin_supermarkt_01",
    recommendedRootId: "root_v_brauchen",
    unitDialogue: {
      location: "Berlin-Mitte · Kasse & Telefon",
      title: {
        fr: "Payer par carte et demander de répéter",
        en: "Paying by Card and Asking to Repeat",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Entschuldigung, ich habe kein Bargeld. Kann ich hier mit Karte bezahlen?",
          translation: {
            fr: "Excusez-moi, je n'ai pas de comptant. Puis-je payer par carte ici ?",
            en: "Excuse me, I have no cash. Can I pay by card here?",
          },
        },
        {
          speaker: "Kassierer",
          german: "Ab fünf Euro können Sie mit Karte bezahlen.",
          translation: {
            fr: "À partir de cinq euros, vous pouvez payer par carte.",
            en: "Starting from five euros, you can pay by card.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Können Sie das bitte langsam sagen? Ich lerne noch Deutsch.",
          translation: {
            fr: "Pouvez-vous dire ça lentement, s'il vous plaît ? J'apprends encore l'allemand.",
            en: "Can you say that slowly, please? I am still learning German.",
          },
        },
        {
          speaker: "Kassierer",
          german: "Kein Problem! Sie müssen nur noch einen Apfel kaufen, dann geht die Karte.",
          translation: {
            fr: "Pas de problème ! Vous devez juste acheter encore une pomme, puis la carte passe.",
            en: "No problem! You just have to buy one more apple, then the card works.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_07_a",
        questionDe: "Ab wie viel Euro kann Zacharie mit Karte bezahlen?",
        questionTranslation: {
          fr: "À partir de combien d'euros Zacharie peut-il payer par carte ?",
          en: "From how many euros can Zacharie pay by card?",
        },
        optionsDe: ["Ab drei Euro.", "Ab fünf Euro.", "Mit Karte geht gar nicht."],
        correctIndex: 1,
        explanation: {
          fr: "Le caissier explique : « Ab fünf Euro können Sie mit Karte bezahlen. »",
          en: "The cashier says: 'Ab fünf Euro können Sie mit Karte bezahlen.'",
        },
      },
      {
        id: "ucmp_07_b",
        questionDe: "Was muss Zacharie noch kaufen?",
        questionTranslation: {
          fr: "Que doit-il acheter de plus ?",
          en: "What else does Zacharie have to buy?",
        },
        optionsDe: ["Einen Apfel.", "Einen Tee.", "Ein Brot."],
        correctIndex: 0,
        explanation: {
          fr: "« Sie müssen nur noch einen Apfel kaufen. » (müssen Pos. 2 ... kaufen Fin).",
          en: "'Sie müssen nur noch einen Apfel kaufen.' (müssen Pos. 2 ... kaufen End).",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_07_a",
        interlocutorDe: "Das macht sechs Euro, bitte.",
        interlocutorTranslation: {
          fr: "Ça fait six euros, s'il vous plaît.",
          en: "That will be six euros, please.",
        },
        situationIcons: ["❓", "💳"],
        replyIntent: {
          fr: "Est-ce que j'ai la permission de payer par carte ici ?",
          en: "May I have permission to pay by card here?",
        },
        targetTokens: ["darf", "ich", "hier", "mit", "Karte", "bezahlen"],
        distractorTokens: ["dürfe", "bezahle", "darfst"],
        punctuation: "?",
        targetGerman: "Darf ich hier mit Karte bezahlen?",
        focusLexemeId: "fnd_mod_duerfen",
        coachingHint: {
          fr: "ich/er darf (sans -e ni -t !) ouvre la question, et l'infinitif « bezahlen » ferme la phrase tout au bout.",
          en: "'ich darf' opens the question, and raw infinitive 'bezahlen' closes the very end.",
        },
      },
      {
        id: "uasm_07_b",
        interlocutorDe: "Kommst du heute Nachmittag ins Café?",
        interlocutorTranslation: {
          fr: "Viens-tu au café cet après-midi ?",
          en: "Are you coming to the cafe this afternoon?",
        },
        situationIcons: ["💻", "🕔"],
        replyIntent: {
          fr: "Je dois malheureusement travailler aujourd'hui.",
          en: "Unfortunately I have to work today.",
        },
        targetTokens: ["ich", "muss", "heute", "leider", "arbeiten"],
        distractorTokens: ["müsse", "arbeite", "musst"],
        punctuation: ".",
        targetGerman: "Ich muss heute leider arbeiten.",
        focusLexemeId: "fnd_mod_muessen",
        coachingHint: {
          fr: "ich muss (sans umlaut !) en Position 2 + l'action à l'infinitif « arbeiten » à la toute fin.",
          en: "'ich muss' (no umlaut!) in Position 2 + raw infinitive 'arbeiten' at the very end.",
        },
      },
      {
        id: "uasm_07_c",
        interlocutorDe: "Ihre Nummer ist vierundsiebzig...",
        interlocutorTranslation: {
          fr: "Votre numéro est soixante-quatorze...",
          en: "Your number is seventy-four...",
        },
        situationIcons: ["🎩", "🐢"],
        replyIntent: {
          fr: "Pouvez-vous dire ça lentement, s'il vous plaît ?",
          en: "Can you say that slowly, please?",
        },
        targetTokens: ["können", "Sie", "das", "bitte", "langsam", "sagen"],
        distractorTokens: ["kann", "sagst", "könnt"],
        punctuation: "?",
        targetGerman: "Können Sie das bitte langsam sagen?",
        focusLexemeId: "fnd_mod_koennen",
        coachingHint: {
          fr: "Vouvoiement « Können Sie... » à l'ouverture + infinitif « sagen » qui ferme la tenaille.",
          en: "Formal 'Können Sie...' up front + raw infinitive 'sagen' closing the bracket.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_07_a",
        interlocutorDe: "Wollen wir heute Abend kochen?",
        cuePrompt: {
          fr: "Oui, mais je ___ encore acheter du pain. (verbe müssen avec ich)",
          en: "Yes, but I still ___ buy bread. ('müssen' with ich)",
        },
        clozeTemplateDe: "Ja, aber ich ___ noch Brot kaufen.",
        expectedAnswerDe: "muss",
        fullSentenceDe: "Ja, aber ich muss noch Brot kaufen.",
        focusLexemeId: "fnd_mod_muessen",
        explanation: {
          fr: "müssen perd l'umlaut au singulier : ich muss, du musst, er muss.",
          en: "'müssen' drops the umlaut in singular: ich muss, du musst, er muss.",
        },
      },
      {
        id: "urec_07_b",
        interlocutorDe: "Sprichst du schon gut Deutsch?",
        cuePrompt: {
          fr: "Je ___ déjà commander un café ! (verbe können avec ich)",
          en: "I ___ already order a coffee! ('können' with ich)",
        },
        clozeTemplateDe: "Ich ___ schon einen Kaffee bestellen!",
        expectedAnswerDe: "kann",
        fullSentenceDe: "Ich kann schon einen Kaffee bestellen!",
        focusLexemeId: "fnd_mod_koennen",
        explanation: {
          fr: "können au singulier : ich kann, du kannst, er kann.",
          en: "'können' in singular: ich kann, du kannst, er kann.",
        },
      },
      {
        id: "urec_07_c",
        interlocutorDe: "Hier ist Rauchverbot.",
        cuePrompt: {
          fr: "Ici on n'a pas le droit de fumer : Hier ___ man nicht rauchen. (dürfen avec man/er)",
          en: "One may not smoke here: Hier ___ man nicht rauchen. ('dürfen' with man/er)",
        },
        clozeTemplateDe: "Hier ___ man nicht rauchen.",
        expectedAnswerDe: "darf",
        fullSentenceDe: "Hier darf man nicht rauchen.",
        focusLexemeId: "fnd_mod_duerfen",
        explanation: {
          fr: "dürfen au singulier : ich darf, du darfst, er/man darf.",
          en: "'dürfen' in singular: ich darf, du darfst, er/man darf.",
        },
      },
    ],
  },
  {
    id: "unit_08_ubahn_separable_verbs",
    unitNumber: 8,
    spiralStage: "STAGE_A1_2",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 15,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 8, 13",
    oneRuleSummary: {
      fr: "1 seule règle : les verbes à préfixe séparable (ab·fahren, an·kommen, ein·steigen, um·steigen, aus·steigen). Au présent, la racine va en Position 2 et le petit préfixe spatial ferme la toute fin de la phrase !",
      en: "1 single rule: separable-prefix verbs (ab·fahren, an·kommen, ein·steigen, um·steigen, aus·steigen). In Present tense, the stem sits in Position 2 while the spatial prefix snaps to the very end!",
    },
    recycledUnitNumbers: [2, 5, 6, 7],
    recycledRatioPercent: 84,
    title: {
      fr: "Prendre le U-Bahn et les verbes séparables (ein-, um-, aus-, ab-, an-)",
      en: "Riding the U-Bahn & Separable Verbs (ein-, um-, aus-, ab-, an-)",
    },
    goal: {
      fr: "Lire un quai berlinois et dire où on embarque (einsteigen), change de ligne (umsteigen), débarque (aussteigen) et à quelle heure le train part (abfährt).",
      en: "Navigate Berlin transit using separable motion brackets (steigen ... ein/um/aus, fährt ... ab, kommt ... an).",
    },
    grammarModuleId: "mod_concept_wortbildung",
    unitCoachTip: {
      fr: "Si un modal s'invite (Unit 7 !), le verbe séparable retourne se souder à la fin : « Wir müssen am Alex umsteigen. »",
      en: "When a modal verb is in Position 2 (Unit 7!), the separable verb stays welded at the end: 'Wir müssen am Alex umsteigen.'",
    },
    essentialLexemeIds: [
      "fnd_surv_transit_steigen",
      "fnd_surv_transit_vehicles",
      "lex_v_abfahren_01",
      "lex_v_ankommen_01",
      "lex_v_mitfahren_01",
      "lex_n_bahnsteig_01",
    ],
    dialogueId: "dlg_berlin_ubahn_weg_01",
    recommendedRootId: "root_v_fahren",
    unitDialogue: {
      location: "Berlin-Alexanderplatz · Bahnsteig",
      title: {
        fr: "Correspondance sur le quai à Alexanderplatz",
        en: "Transferring Platforms at Alexanderplatz",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Entschuldigung, wann fährt der Zug nach Potsdam ab?",
          translation: {
            fr: "Excusez-moi, quand part le train pour Potsdam ?",
            en: "Excuse me, when does the train to Potsdam depart?",
          },
        },
        {
          speaker: "Fahrgast",
          german: "Der Zug fährt um halb drei ab. Steigen Sie schnell ein!",
          translation: {
            fr: "Le train part à 14 h 30. Embarquez vite !",
            en: "The train departs at two-thirty. Hop on quickly!",
          },
        },
        {
          speaker: "Zacharie",
          german: "Muss ich am Hauptbahnhof umsteigen?",
          translation: {
            fr: "Dois-je changer de train à la gare centrale ?",
            en: "Do I have to transfer at Central Station?",
          },
        },
        {
          speaker: "Fahrgast",
          german: "Nein, der Zug kommt direkt in Potsdam an. Sie steigen erst dort aus.",
          translation: {
            fr: "Non, le train arrive directement à Potsdam. Vous débarquez seulement là-bas.",
            en: "No, the train arrives directly in Potsdam. You only get off there.",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_08_a",
        questionDe: "Muss Zacharie am Hauptbahnhof umsteigen?",
        questionTranslation: {
          fr: "Zacharie doit-il changer de ligne à la gare centrale ?",
          en: "Does Zacharie have to transfer at Central Station?",
        },
        optionsDe: [
          "Ja, er muss zweimal umsteigen.",
          "Nein, der Zug fährt direkt bis Potsdam.",
          "Er nimmt den Bus.",
        ],
        correctIndex: 1,
        explanation: {
          fr: "« Nein, der Zug kommt direkt in Potsdam an. »",
          en: "'Nein, der Zug kommt direkt in Potsdam an.'",
        },
      },
      {
        id: "ucmp_08_b",
        questionDe: "Wann fährt der Zug ab?",
        questionTranslation: {
          fr: "À quelle heure le train part-il ?",
          en: "When does the train depart?",
        },
        optionsDe: ["Um drei Uhr.", "Um halb drei (14:30).", "Am Abend."],
        correctIndex: 1,
        explanation: {
          fr: "Rebrassage Unité 5 : « Der Zug fährt um halb drei ab. »",
          en: "Spiral check from Unit 5: 'Der Zug fährt um halb drei ab.'",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_08_a",
        interlocutorDe: "Hier ist schon Gleis 3.",
        interlocutorTranslation: {
          fr: "Voici déjà la voie 3.",
          en: "Here is track 3 already.",
        },
        situationIcons: ["❓", "⏰", "🚆"],
        replyIntent: {
          fr: "Quand part le train ?",
          en: "When does the train depart?",
        },
        targetTokens: ["wann", "fährt", "der", "Zug", "ab"],
        distractorTokens: ["abfährt", "fahren", "an"],
        punctuation: "?",
        targetGerman: "Wann fährt der Zug ab?",
        focusLexemeId: "lex_v_abfahren_01",
        coachingHint: {
          fr: "En proposition principale, « ab·fahren » s'ouvre : « fährt » en Position 2 (avec umlaut ä !) et « ab » tout au bout.",
          en: "In a main clause, 'ab·fahren' splits open: 'fährt' in Position 2 and 'ab' at the very end.",
        },
      },
      {
        id: "uasm_08_b",
        interlocutorDe: "Wie fahren wir zum Büro?",
        interlocutorTranslation: {
          fr: "Comment allons-nous au bureau ?",
          en: "How do we get to the office?",
        },
        situationIcons: ["🚇", "🔄 Alex"],
        replyIntent: {
          fr: "On embarque ici et on change de ligne à Alex.",
          en: "We get on here and transfer at Alex.",
        },
        targetTokens: ["wir", "steigen", "hier", "ein", "und", "am", "Alex", "um"],
        distractorTokens: ["aus", "einsteigen", "steigt"],
        punctuation: ".",
        targetGerman: "Wir steigen hier ein und am Alex um.",
        focusLexemeId: "fnd_surv_transit_steigen",
        coachingHint: {
          fr: "ein = entrer dans la rame (steigen ... ein), um = changer de ligne (am Alex ... um).",
          en: "'ein' = step into the train, 'um' = switch lines at Alex.",
        },
      },
      {
        id: "uasm_08_c",
        interlocutorDe: "Ich fahre jetzt mit der U-Bahn nach Mitte.",
        interlocutorTranslation: {
          fr: "Je vais maintenant en métro vers Mitte.",
          en: "I am taking the U-Bahn to Mitte now.",
        },
        situationIcons: ["❓", "🚆", "🤝"],
        replyIntent: {
          fr: "Viens-tu avec moi maintenant (en transport) ?",
          en: "Are you riding along with me now?",
        },
        targetTokens: ["fährst", "du", "jetzt", "mit"],
        distractorTokens: ["fahrst", "mitfährst", "gehst"],
        punctuation: "?",
        targetGerman: "Fährst du jetzt mit?",
        focusLexemeId: "lex_v_mitfahren_01",
        coachingHint: {
          fr: "« fahren » prend l'umlaut avec du/er : Fährst du ... mit? (jamais fahrst).",
          en: "'fahren' takes an umlaut on du/er: 'Fährst du ... mit?' (never 'fahrst').",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_08_a",
        interlocutorDe: "Nächste Station: Rosenthaler Platz.",
        cuePrompt: {
          fr: "Ici nous débarquons : Hier steigen wir ___. (préfixe « dehors »)",
          en: "We get off here: Hier steigen wir ___. ('out' prefix)",
        },
        clozeTemplateDe: "Hier steigen wir ___.",
        expectedAnswerDe: "aus",
        fullSentenceDe: "Hier steigen wir aus.",
        focusLexemeId: "fnd_surv_transit_steigen",
        explanation: {
          fr: "ein = dedans, um = changement, aus = dehors (aus·steigen).",
          en: "ein = in, um = switch, aus = out (aus·steigen).",
        },
      },
      {
        id: "urec_08_b",
        interlocutorDe: "Wann bist du in Berlin?",
        cuePrompt: {
          fr: "Mon train arrive à huit heures : Mein Zug kommt um acht Uhr ___. (préfixe d'arrivée)",
          en: "My train arrives at eight: Mein Zug kommt um acht Uhr ___. (arrival prefix)",
        },
        clozeTemplateDe: "Mein Zug kommt um acht Uhr ___.",
        expectedAnswerDe: "an",
        fullSentenceDe: "Mein Zug kommt um acht Uhr an.",
        focusLexemeId: "lex_v_ankommen_01",
        explanation: {
          fr: "an·kommen (arriver) vs ab·fahren (partir).",
          en: "an·kommen (arrive) vs ab·fahren (depart).",
        },
      },
      {
        id: "urec_08_c",
        interlocutorDe: "Fährt die U8 direkt?",
        cuePrompt: {
          fr: "Non, nous devons changer de ligne : Nein, wir müssen am Alex ___. (avec modal müssen, le verbe reste soudé !)",
          en: "No, we have to transfer: Nein, wir müssen am Alex ___. (after modal 'müssen', keep separable verb welded!)",
        },
        clozeTemplateDe: "Nein, wir müssen am Alex ___.",
        expectedAnswerDe: "umsteigen",
        fullSentenceDe: "Nein, wir müssen am Alex umsteigen.",
        focusLexemeId: "fnd_surv_transit_steigen",
        explanation: {
          fr: "Après un modal en Position 2 (müssen), le verbe séparable reste soudé à l'infinitif en fin de phrase : umsteigen.",
          en: "After a modal in Position 2 ('müssen'), the separable verb stays welded at the end: 'umsteigen'.",
        },
      },
    ],
  },
  {
    id: "unit_09_directions_dativ_imperativ",
    unitNumber: 9,
    spiralStage: "STAGE_A1_2",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 9, 18",
    oneRuleSummary: {
      fr: "1 seule règle : après « mit » (en/avec) et « zu » (vers un lieu en ville), l'allemand utilise toujours le Datif : der/das -> dem (zu dem = zum Bahnhof, mit dem Bus) ; die -> der (zu der = zur U-Bahn, mit der S-Bahn).",
      en: "1 single rule: after 'mit' (by/with) and 'zu' (to a city place), German always uses Dative: der/das -> dem (zu dem = zum Bahnhof, mit dem Bus); die -> der (zu der = zur U-Bahn, mit der S-Bahn).",
    },
    recycledUnitNumbers: [2, 5, 7, 8],
    recycledRatioPercent: 85,
    title: {
      fr: "Demander son chemin, l'Impératif poli et le Datif (mit dem / zur)",
      en: "Asking Directions, Polite Imperative & Dative (mit dem / zur)",
    },
    goal: {
      fr: "Guider quelqu'un dans la rue (Gehen Sie geradeaus, dann links) et dire comment on se déplace (mit dem Bus, mit der U-Bahn, zum Bahnhof).",
      en: "Give clear street directions (Gehen Sie geradeaus, dann links) and use Dative transport/destination phrases (mit dem Bus, zum Bahnhof).",
    },
    grammarModuleId: "mod_concept_kasus",
    unitCoachTip: {
      fr: "Retiens les 2 fusions ultra-fréquentes : « zum » (masc./neutre : zum Bahnhof, zum Büro) et « zur » (féminin : zur U-Bahn, zur Arbeit).",
      en: "Memorize the two daily contractions: 'zum' (der/das: zum Bahnhof, zum Büro) and 'zur' (die: zur U-Bahn, zur Arbeit).",
    },
    essentialLexemeIds: [
      "fnd_verb_gehen_fahren",
      "fnd_time_directions",
      "fnd_surv_city_places",
      "lex_n_buero_01",
      "fnd_surv_transit_vehicles",
    ],
    recommendedRootId: "root_v_gehen",
    unitDialogue: {
      location: "Berlin-Friedrichstraße · Gehweg",
      title: {
        fr: "Comment aller à la gare ?",
        en: "How Do I Get to the Station?",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Entschuldigung, wie komme ich zum Bahnhof? Ist das weit?",
          translation: {
            fr: "Excusez-moi, comment est-ce que je me rends à la gare ? Est-ce loin ?",
            en: "Excuse me, how do I get to the train station? Is that far?",
          },
        },
        {
          speaker: "Passantin",
          german: "Nein, gehen Sie hier geradeaus und dann die erste Straße links.",
          translation: {
            fr: "Non, allez tout droit ici et ensuite la première rue à gauche.",
            en: "No, walk straight ahead here and then take the first street left.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Oder kann ich mit dem Bus fahren?",
          translation: {
            fr: "Ou puis-je y aller en autobus ?",
            en: "Or can I take the bus?",
          },
        },
        {
          speaker: "Passantin",
          german: "Ja, fahren Sie zwei Stationen mit dem Bus oder mit der U-Bahn!",
          translation: {
            fr: "Oui, faites deux arrêts en autobus ou en métro !",
            en: "Yes, ride two stops by bus or by U-Bahn!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_09_a",
        questionDe: "Wohin möchte Zacharie gehen?",
        questionTranslation: {
          fr: "Où Zacharie veut-il se rendre ?",
          en: "Where is Zacharie trying to go?",
        },
        optionsDe: ["Zum Supermarkt.", "Zum Bahnhof.", "Nach Hause."],
        correctIndex: 1,
        explanation: {
          fr: "der Bahnhof -> zu dem = zum Bahnhof.",
          en: "der Bahnhof -> zu dem = zum Bahnhof.",
        },
      },
      {
        id: "ucmp_09_b",
        questionDe: "Welchen Weg zu Fuß beschreibt die Frau?",
        questionTranslation: {
          fr: "Quel trajet à pied la passante indique-t-elle ?",
          en: "Which walking route does the woman describe?",
        },
        optionsDe: [
          "Geradeaus und dann links.",
          "Rechts und dann zurück.",
          "Es geht nur mit dem Zug.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "« Gehen Sie hier geradeaus und dann die erste Straße links. »",
          en: "'Gehen Sie hier geradeaus und dann die erste Straße links.'",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_09_a",
        interlocutorDe: "Entschuldigung, wo ist hier der Supermarkt?",
        interlocutorTranslation: {
          fr: "Excusez-moi, où est le supermarché par ici ?",
          en: "Excuse me, where is the supermarket around here?",
        },
        situationIcons: ["🎩", "⬆️", "⬅️"],
        replyIntent: {
          fr: "Allez tout droit ici et puis à gauche. (impératif poli)",
          en: "Walk straight ahead here and then left. (polite imperative)",
        },
        targetTokens: ["gehen", "Sie", "hier", "geradeaus", "und", "dann", "links"],
        distractorTokens: ["fahren", "gehst", "rechts"],
        punctuation: ".",
        targetGerman: "Gehen Sie hier geradeaus und dann links.",
        focusLexemeId: "fnd_time_directions",
        coachingHint: {
          fr: "L'impératif poli met le verbe en tête devant Sie : « Gehen Sie... » (à pied = gehen).",
          en: "Polite imperative places the verb first ahead of Sie: 'Gehen Sie...' (on foot = gehen).",
        },
      },
      {
        id: "uasm_09_b",
        interlocutorDe: "Gehst du heute zu Fuß zum Büro?",
        interlocutorTranslation: {
          fr: "Vas-tu au bureau à pied aujourd'hui ?",
          en: "Are you walking to the office today?",
        },
        situationIcons: ["❌ 🚶", "🚇"],
        replyIntent: {
          fr: "Non, j'y vais en métro aujourd'hui.",
          en: "No, I am going by U-Bahn today.",
        },
        targetTokens: ["nein", "ich", "fahre", "heute", "mit", "der", "U-Bahn"],
        distractorTokens: ["gehe", "die", "dem"],
        punctuation: ".",
        targetGerman: "Nein ich fahre heute mit der U-Bahn.",
        focusLexemeId: "fnd_verb_gehen_fahren",
        coachingHint: {
          fr: "En véhicule = « fahre » (jamais gehe !), et « mit » déclenche le Datif : féminin « die U-Bahn -> mit DER U-Bahn ».",
          en: "Vehicle = 'fahre' (never 'gehe'!), and 'mit' triggers Dative: feminine 'die U-Bahn -> mit DER U-Bahn'.",
        },
      },
      {
        id: "uasm_09_c",
        interlocutorDe: "Hallo! Kann ich helfen?",
        interlocutorTranslation: {
          fr: "Bonjour ! Puis-je vous aider ?",
          en: "Hello! Can I help?",
        },
        situationIcons: ["❓", "🗺️", "🚉"],
        replyIntent: {
          fr: "Comment est-ce que je me rends à la gare ?",
          en: "How do I get to the train station?",
        },
        targetTokens: ["wie", "komme", "ich", "zum", "Bahnhof"],
        distractorTokens: ["zur", "den", "woher"],
        punctuation: "?",
        targetGerman: "Wie komme ich zum Bahnhof?",
        focusLexemeId: "fnd_surv_city_places",
        coachingHint: {
          fr: "« der Bahnhof » est masculin -> zu + dem = « zum Bahnhof » (zur = féminin).",
          en: "'der Bahnhof' is masculine -> zu + dem = 'zum Bahnhof' ('zur' is for feminine nouns).",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_09_a",
        interlocutorDe: "Fährst du mit der S-Bahn?",
        cuePrompt: {
          fr: "Non, je vais en autobus : Nein, ich fahre mit ___ Bus. (Datif de « der Bus »)",
          en: "No, I ride the bus: Nein, ich fahre mit ___ Bus. (Dative of 'der Bus')",
        },
        clozeTemplateDe: "Nein, ich fahre mit ___ Bus.",
        expectedAnswerDe: "dem",
        fullSentenceDe: "Nein, ich fahre mit dem Bus.",
        focusLexemeId: "fnd_surv_transit_vehicles",
        explanation: {
          fr: "mit + Datif : masculin der Bus -> mit dem Bus.",
          en: "mit + Dative: masculine 'der Bus' -> 'mit dem Bus'.",
        },
      },
      {
        id: "urec_09_b",
        interlocutorDe: "Wo ist die U-Bahn?",
        cuePrompt: {
          fr: "Comment vais-je vers le métro ? -> Wie komme ich ___ U-Bahn? (zu + der pour féminin die U-Bahn)",
          en: "How do I get to the U-Bahn? -> Wie komme ich ___ U-Bahn? (zu + der for feminine 'die U-Bahn')",
        },
        clozeTemplateDe: "Wie komme ich ___ U-Bahn?",
        expectedAnswerDe: "zur",
        fullSentenceDe: "Wie komme ich zur U-Bahn?",
        focusLexemeId: "fnd_surv_city_places",
        explanation: {
          fr: "Féminin die U-Bahn : zu + der = zur U-Bahn.",
          en: "Feminine 'die U-Bahn': zu + der = 'zur U-Bahn'.",
        },
      },
      {
        id: "urec_09_c",
        interlocutorDe: "Kommst du zu Fuß nach Potsdam?",
        cuePrompt: {
          fr: "Non, j'y vais en train : Nein, ich ___ mit dem Zug. (aller en véhicule avec ich)",
          en: "No, I am going by train: Nein, ich ___ mit dem Zug. ('go by vehicle' with ich)",
        },
        clozeTemplateDe: "Nein, ich ___ mit dem Zug.",
        expectedAnswerDe: "fahre",
        fullSentenceDe: "Nein, ich fahre mit dem Zug.",
        focusLexemeId: "fnd_verb_gehen_fahren",
        explanation: {
          fr: "Avec un train, bus, métro ou vélo -> toujours « fahren » (ich fahre).",
          en: "With any train, bus, subway, or bike -> always 'fahren' (ich fahre).",
        },
      },
    ],
  },
  {
    id: "unit_10_apartment_possessives",
    unitNumber: 10,
    spiralStage: "STAGE_A1_2",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 17, 19",
    oneRuleSummary: {
      fr: "1 seule règle : les possessifs (mein, dein, Ihr) suivent exactement « ein / eine » : sans -e devant der/das (mein Schlüssel, mein Zimmer), avec -e devant die/pluriel (meine Wohnung). Et « es gibt » (il y a) prend toujours l'Accusatif !",
      en: "1 single rule: possessives (mein, dein, Ihr) mirror 'ein / eine': no '-e' before der/das (mein Schlüssel, mein Zimmer), '-e' before die/plural (meine Wohnung). And 'es gibt' (there is) always takes Accusative!",
    },
    recycledUnitNumbers: [1, 4, 6, 9],
    recycledRatioPercent: 85,
    title: {
      fr: "Appartement, clés et possessifs (mein/meine, Ihr/Ihre + es gibt)",
      en: "Apartment, Keys & Possessives (mein/meine, Ihr/Ihre + es gibt)",
    },
    goal: {
      fr: "Décrire son logement berlinois (meine Wohnung, mein Zimmer, es gibt einen Balkon) et parler de ses affaires (mein Schlüssel, Ihre Adresse).",
      en: "Describe your Berlin home (meine Wohnung, mein Zimmer, es gibt...) and personal items (mein Schlüssel, Ihre Adresse).",
    },
    grammarModuleId: "mod_concept_monoflexion",
    unitCoachTip: {
      fr: "En français « mon/ma » dépend du mot possédé aussi, mais attention aux genres allemands : die Wohnung -> meine Wohnung ; der Schlüssel (masc. !) -> mein Schlüssel !",
      en: "Match the German noun's gender: feminine 'die Wohnung -> meine Wohnung', masculine 'der Schlüssel -> mein Schlüssel', neuter 'das Zimmer -> mein Zimmer'.",
    },
    essentialLexemeIds: [
      "fnd_pron_mein_dein",
      "fnd_surv_apartment_rooms",
      "fnd_verb_es_gibt",
      "lex_n_schluessel_01",
      "fnd_surv_home_warmmiete",
    ],
    recommendedRootId: "root_v_ziehen",
    unitDialogue: {
      location: "Berlin-Friedrichshain · Neue Wohnung",
      title: {
        fr: "Visite du nouvel appartement",
        en: "Touring the New Apartment",
      },
      lines: [
        {
          speaker: "Zacharie",
          german: "Willkommen! Das ist meine Wohnung hier im Kiez.",
          translation: {
            fr: "Bienvenue ! Voici mon appartement ici dans le quartier.",
            en: "Welcome! This is my apartment here in the neighborhood.",
          },
        },
        {
          speaker: "Lena",
          german: "Schön! Dein Zimmer ist hell, und deine Küche ist groß.",
          translation: {
            fr: "Super ! Ta pièce est lumineuse, et ta cuisine est grande.",
            en: "Nice! Your room is bright, and your kitchen is big.",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, und hier im Kiez gibt es einen Supermarkt und ein Café.",
          translation: {
            fr: "Oui, et ici dans le quartier il y a un supermarché et un café.",
            en: "Yes, and right here in the neighborhood there is a supermarket and a cafe.",
          },
        },
        {
          speaker: "Lena",
          german: "Moment, wo ist mein Schlüssel? - Keine Sorge, hier ist er!",
          translation: {
            fr: "Attends, où est ma clé ? - Pas d'inquiétude, la voici !",
            en: "Wait, where is my key? - No worries, here it is!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_10_a",
        questionDe: "Was gibt es im Kiez von Zacharie?",
        questionTranslation: {
          fr: "Qu'y a-t-il dans le quartier de Zacharie ?",
          en: "What is there in Zacharie's neighborhood?",
        },
        optionsDe: [
          "Es gibt keinen Supermarkt.",
          "Es gibt einen Supermarkt und ein Café.",
          "Es gibt einen Bahnhof im Zimmer.",
        ],
        correctIndex: 1,
        explanation: {
          fr: "es gibt + Accusatif : der Supermarkt -> einen Supermarkt ; das Café -> ein Café.",
          en: "es gibt + Accusative: 'einen Supermarkt' (masc.) and 'ein Café' (neuter).",
        },
      },
      {
        id: "ucmp_10_b",
        questionDe: "Warum sagt Lena « mein Schlüssel » (ohne -e)?",
        questionTranslation: {
          fr: "Pourquoi Lena dit-elle « mein Schlüssel » sans -e ?",
          en: "Why does Lena say 'mein Schlüssel' without '-e'?",
        },
        optionsDe: [
          "Weil « der Schlüssel » auf Deutsch maskulin ist.",
          "Weil « Schlüssel » Plural ist.",
          "Weil sie im Café ist.",
        ],
        correctIndex: 0,
        explanation: {
          fr: "Contrairement à « la clé » en français, « der Schlüssel » est masculin -> mein Schlüssel (et « er » !).",
          en: "'der Schlüssel' is masculine in German -> 'mein Schlüssel' (referred to as 'er').",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_10_a",
        interlocutorDe: "Wie ist deine neue Wohnung?",
        interlocutorTranslation: {
          fr: "Comment est ton nouvel appartement ?",
          en: "How is your new apartment?",
        },
        situationIcons: ["🏠", "🍳", "🛁"],
        replyIntent: {
          fr: "Mon appartement a une cuisine et une salle de bain.",
          en: "My apartment has a kitchen and a bathroom.",
        },
        targetTokens: ["meine", "Wohnung", "hat", "eine", "Küche", "und", "ein", "Bad"],
        distractorTokens: ["mein", "einen", "keine"],
        punctuation: ".",
        targetGerman: "Meine Wohnung hat eine Küche und ein Bad.",
        focusLexemeId: "fnd_surv_apartment_rooms",
        coachingHint: {
          fr: "die Wohnung -> meine Wohnung ; die Küche -> eine Küche ; das Bad (neutre) -> ein Bad.",
          en: "die Wohnung -> meine Wohnung; die Küche -> eine Küche; neuter das Bad -> ein Bad.",
        },
      },
      {
        id: "uasm_10_b",
        interlocutorDe: "Warum wohnst du gern hier?",
        interlocutorTranslation: {
          fr: "Pourquoi aimes-tu habiter ici ?",
          en: "Why do you like living here?",
        },
        situationIcons: ["📍", "🛒"],
        replyIntent: {
          fr: "Ici, il y a un supermarché. (commence par le lieu)",
          en: "Right here, there is a supermarket. (lead with the place)",
        },
        targetTokens: ["hier", "gibt", "es", "einen", "Supermarkt"],
        distractorTokens: ["ein", "eine", "dem"],
        punctuation: ".",
        targetGerman: "Hier gibt es einen Supermarkt.",
        focusLexemeId: "fnd_verb_es_gibt",
        coachingHint: {
          fr: "« Hier » en Position 1 -> verbe « gibt » en Position 2 (« Hier gibt es... ») + Accusatif masculin « einen Supermarkt ».",
          en: "'Hier' in Position 1 -> verb 'gibt' in Position 2 ('Hier gibt es...') + masculine Accusative 'einen Supermarkt'.",
        },
      },
      {
        id: "uasm_10_c",
        interlocutorDe: "Was suchst du denn?",
        interlocutorTranslation: {
          fr: "Qu'est-ce que tu cherches donc ?",
          en: "What are you looking for?",
        },
        situationIcons: ["🔑", "🔍"],
        replyIntent: {
          fr: "Je cherche ma clé !",
          en: "I am looking for my key!",
        },
        targetTokens: ["ich", "suche", "meinen", "Schlüssel"],
        distractorTokens: ["meine", "mein", "deiner"],
        punctuation: "!",
        targetGerman: "Ich suche meinen Schlüssel!",
        focusLexemeId: "lex_n_schluessel_01",
        coachingHint: {
          fr: "« der Schlüssel » est masculin ET objet direct de « suche » (Accusatif) -> ein devient einen, donc mein devient « meinen Schlüssel » !",
          en: "'der Schlüssel' is masculine AND the direct object of 'suche' (Accusative) -> 'meinen Schlüssel'!",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_10_a",
        interlocutorDe: "Ist das dein Büro?",
        cuePrompt: {
          fr: "Non, c'est ma chambre / ma pièce.",
          en: "No, this is my room.",
        },
        clozeTemplateDe: "Nein, das ist ___ Zimmer.",
        expectedAnswerDe: "mein",
        fullSentenceDe: "Nein, das ist mein Zimmer.",
        focusLexemeId: "fnd_pron_mein_dein",
        explanation: {
          fr: "das Zimmer est neutre -> mein Zimmer (sans -e).",
          en: "'das Zimmer' is neuter -> 'mein Zimmer' (no '-e').",
        },
      },
      {
        id: "urec_10_b",
        interlocutorDe: "Guten Tag, Herr Houle.",
        cuePrompt: {
          fr: "Quelle est votre adresse ? (vouvoiement poli)",
          en: "What is your address? (polite formal)",
        },
        clozeTemplateDe: "Wie ist ___ Adresse?",
        expectedAnswerDe: "Ihre",
        fullSentenceDe: "Wie ist Ihre Adresse?",
        focusLexemeId: "fnd_pron_mein_dein",
        explanation: {
          fr: "Vouvoiement majuscule + féminin die Adresse (-e) -> Ihre Adresse.",
          en: "Formal capitalized 'Ihr-' + feminine 'die Adresse' (-e) -> 'Ihre Adresse'.",
        },
      },
      {
        id: "urec_10_c",
        interlocutorDe: "Kann man hier Kaffee trinken?",
        cuePrompt: {
          fr: "Oui, il y a un café ici : Ja, hier ___ es ein Café. (verbe de « es gibt »)",
          en: "Yes, there is a cafe here: Ja, hier ___ es ein Café.",
        },
        clozeTemplateDe: "Ja, hier ___ es ein Café.",
        expectedAnswerDe: "gibt",
        fullSentenceDe: "Ja, hier gibt es ein Café.",
        focusLexemeId: "fnd_verb_es_gibt",
        explanation: {
          fr: "es gibt = il y a (et avec « hier » devant : hier gibt es...).",
          en: "es gibt = there is/are (inverted to 'hier gibt es...' when 'hier' leads).",
        },
      },
    ],
  },
  {
    id: "unit_11_daily_routine_time_calls",
    unitNumber: 11,
    spiralStage: "STAGE_A1_2",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 15,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 8, 21, 31",
    oneRuleSummary: {
      fr: "1 seule règle : les repères de temps prennent « um » pour l'heure (um 8 Uhr), « am » pour le jour/moment (am Montag, am Abend) et « von ... bis » pour une plage. Et « an·rufen » (téléphoner) prend l'Accusatif direct (« Ich rufe dich an », jamais dir !).",
      en: "1 single rule: time anchors take 'um' for clock hours (um 8 Uhr), 'am' for days/dayparts (am Montag, am Abend), and 'von ... bis' for ranges. And 'an·rufen' takes direct Accusative ('Ich rufe dich an').",
    },
    recycledUnitNumbers: [5, 6, 7, 8],
    recycledRatioPercent: 86,
    title: {
      fr: "Routine, jours de la semaine (am / um) et fixer un rendez-vous (anrufen)",
      en: "Daily Routine, Weekdays (am / um) & Making Plans (anrufen)",
    },
    goal: {
      fr: "Raconter son horaire de la semaine (aufstehen, arbeiten, einkaufen) et organiser une sortie ou un appel à Berlin.",
      en: "Talk through your weekly schedule (aufstehen, arbeiten, einkaufen) and set up a call or evening plan.",
    },
    grammarModuleId: "mod_concept_valenz",
    unitCoachTip: {
      fr: "Dans une phrase allemande, le TEMPS vient toujours avant le LIEU : « Ich arbeite am Montag zu Hause » (Temps -> Lieu).",
      en: "German puts TIME ahead of PLACE in the middle field: 'Ich arbeite am Montag zu Hause' (Time -> Place).",
    },
    essentialLexemeIds: [
      "fnd_time_weekdays",
      "fnd_verb_arbeiten_machen",
      "lex_v_aufstehen_01",
      "lex_v_einkaufen_01",
      "lex_v_anrufen_01",
      "fnd_surv_social_treffen",
    ],
    dialogueId: "dlg_berlin_spaeti_01",
    recommendedRootId: "root_v_rufen",
    unitDialogue: {
      location: "Berlin-Kreuzberg · Telefonat",
      title: {
        fr: "Planifier la semaine et s'appeler",
        en: "Planning the Week and Calling Back",
      },
      lines: [
        {
          speaker: "Lena",
          german: "Hallo Zacharie! Wann stehst du am Montag auf?",
          translation: {
            fr: "Salut Zacharie ! À quelle heure te lèves-tu lundi ?",
            en: "Hi Zacharie! What time do you get up on Monday?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Am Montag stehe ich um sieben Uhr auf. Ich arbeite von neun bis fünf Uhr.",
          translation: {
            fr: "Lundi je me lève à sept heures. Je travaille de neuf à dix-sept heures.",
            en: "On Monday I get up at seven o'clock. I work from nine to five.",
          },
        },
        {
          speaker: "Lena",
          german: "Hast du am Freitagabend frei? Wollen wir zusammen einkaufen oder ausgehen?",
          translation: {
            fr: "As-tu congé vendredi soir ? Veux-tu qu'on fasse les courses ou qu'on sorte ensemble ?",
            en: "Are you free Friday evening? Do you want to shop or go out together?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, gern! Ich rufe dich am Freitag um vier Uhr an. Bis bald!",
          translation: {
            fr: "Oui, volontiers ! Je t'appelle vendredi à seize heures. À bientôt !",
            en: "Yes, gladly! I will call you on Friday at four o'clock. See you soon!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_11_a",
        questionDe: "Um wie viel Uhr steht Zacharie am Montag auf?",
        questionTranslation: {
          fr: "À quelle heure Zacharie se lève-t-il le lundi ?",
          en: "At what time does Zacharie get up on Monday?",
        },
        optionsDe: ["Um neun Uhr.", "Um sieben Uhr.", "Um vier Uhr."],
        correctIndex: 1,
        explanation: {
          fr: "auf·stehen s'ouvre : « Am Montag stehe ich um sieben Uhr auf. »",
          en: "'auf·stehen' splits: 'Am Montag stehe ich um sieben Uhr auf.'",
        },
      },
      {
        id: "ucmp_11_b",
        questionDe: "Wann ruft Zacharie Lena an?",
        questionTranslation: {
          fr: "Quand Zacharie appelle-t-il Lena ?",
          en: "When will Zacharie call Lena?",
        },
        optionsDe: ["Am Montag um sieben Uhr.", "Am Freitag um vier Uhr.", "Er ruft sie nicht an."],
        correctIndex: 1,
        explanation: {
          fr: "« Ich rufe dich am Freitag um vier Uhr an. » (an·rufen + Accusatif dich).",
          en: "'Ich rufe dich am Freitag um vier Uhr an.' ('an·rufen' + Accusative 'dich').",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_11_a",
        interlocutorDe: "Stehst du morgens früh auf?",
        interlocutorTranslation: {
          fr: "Te lèves-tu tôt le matin ?",
          en: "Do you get up early in the morning?",
        },
        situationIcons: ["🕖 07:00", "🌅"],
        replyIntent: {
          fr: "Je me lève tous les jours à sept heures.",
          en: "I get up every day at seven o'clock.",
        },
        targetTokens: ["ich", "stehe", "jeden", "Tag", "um", "sieben", "Uhr", "auf"],
        distractorTokens: ["am", "aufstehe", "an"],
        punctuation: ".",
        targetGerman: "Ich stehe jeden Tag um sieben Uhr auf.",
        focusLexemeId: "lex_v_aufstehen_01",
        coachingHint: {
          fr: "L'heure prend « um » (um sieben Uhr), et le préfixe « auf » de auf·stehen ferme la phrase.",
          en: "Clock hours take 'um' ('um sieben Uhr'), and 'auf' from 'auf·stehen' closes the sentence.",
        },
      },
      {
        id: "uasm_11_b",
        interlocutorDe: "Wann sprechen wir über das Wochenende?",
        interlocutorTranslation: {
          fr: "Quand parlons-nous de la fin de semaine ?",
          en: "When are we talking about the weekend?",
        },
        situationIcons: ["📞", "📅"],
        replyIntent: {
          fr: "Je t'appelle vendredi !",
          en: "I will call you on Friday!",
        },
        targetTokens: ["ich", "rufe", "dich", "am", "Freitag", "an"],
        distractorTokens: ["dir", "um", "auf"],
        punctuation: "!",
        targetGerman: "Ich rufe dich am Freitag an!",
        focusLexemeId: "lex_v_anrufen_01",
        coachingHint: {
          fr: "1) « an·rufen » veut un objet direct Accusatif -> « dich » (jamais dir !) ; 2) un jour prend « am » (am Freitag).",
          en: "1) 'an·rufen' takes direct Accusative -> 'dich' (never 'dir'); 2) days take 'am' ('am Freitag').",
        },
      },
      {
        id: "uasm_11_c",
        interlocutorDe: "Was macht ihr am Samstagvormittag?",
        interlocutorTranslation: {
          fr: "Que faites-vous samedi matin ?",
          en: "What are you guys doing Saturday morning?",
        },
        situationIcons: ["🗓️", "🛒"],
        replyIntent: {
          fr: "Samedi, nous faisons l'épicerie au supermarché. (commence par le jour)",
          en: "On Saturday, we do grocery shopping at the supermarket. (lead with the day)",
        },
        targetTokens: ["am", "Samstag", "kaufen", "wir", "im", "Supermarkt", "ein"],
        distractorTokens: ["um", "einkaufen", "an"],
        punctuation: ".",
        targetGerman: "Am Samstag kaufen wir im Supermarkt ein.",
        focusLexemeId: "lex_v_einkaufen_01",
        coachingHint: {
          fr: "« Am Samstag » en Position 1 -> « kaufen » en Position 2 devant « wir » ... et le préfixe « ein » tout au bout.",
          en: "'Am Samstag' in Position 1 -> 'kaufen' in Position 2 ahead of 'wir' ... and separable 'ein' at the end.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_11_a",
        interlocutorDe: "Arbeitest du am Sonntag?",
        cuePrompt: {
          fr: "Non, ___ fin de semaine j'ai congé. (préposition devant Wochenende)",
          en: "No, ___ the weekend I am off. (preposition before 'Wochenende')",
        },
        clozeTemplateDe: "Nein, ___ Wochenende habe ich frei.",
        expectedAnswerDe: "am",
        acceptedVariantsDe: ["Am"],
        fullSentenceDe: "Nein, am Wochenende habe ich frei.",
        focusLexemeId: "fnd_time_weekdays",
        explanation: {
          fr: "Les jours et la fin de semaine prennent « am » : am Montag, am Wochenende.",
          en: "Weekdays and the weekend take 'am': am Montag, am Wochenende.",
        },
      },
      {
        id: "urec_11_b",
        interlocutorDe: "Wann beginnt die Arbeit?",
        cuePrompt: {
          fr: "___ huit heures pile. (préposition devant l'heure)",
          en: "___ eight o'clock sharp. (preposition before clock hours)",
        },
        clozeTemplateDe: "Die Arbeit beginnt ___ acht Uhr.",
        expectedAnswerDe: "um",
        fullSentenceDe: "Die Arbeit beginnt um acht Uhr.",
        focusLexemeId: "fnd_time_weekdays",
        explanation: {
          fr: "Devant une heure précise -> toujours « um » (um acht Uhr).",
          en: "Before a clock time -> always 'um' ('um acht Uhr').",
        },
      },
      {
        id: "urec_11_c",
        interlocutorDe: "Sprechen wir morgen?",
        cuePrompt: {
          fr: "Oui, je ___ appelle demain matin ! (« te » à l'accusatif direct avec an·rufen)",
          en: "Yes, I will call ___ tomorrow! ('you' in direct Accusative with 'an·rufen')",
        },
        clozeTemplateDe: "Ja, ich rufe ___ morgen an!",
        expectedAnswerDe: "dich",
        fullSentenceDe: "Ja, ich rufe dich morgen an!",
        focusLexemeId: "lex_v_anrufen_01",
        explanation: {
          fr: "jemanden (Akk.) an·rufen -> ich rufe dich an.",
          en: "'jemanden (Akk.) an·rufen' -> 'ich rufe dich an'.",
        },
      },
    ],
  },
  {
    id: "unit_12_past_perfekt_war_hatte",
    unitNumber: 12,
    spiralStage: "STAGE_A1_2",
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 16,
    cornelsenRef: "Grammatik aktiv A1-B1 · Kap. 25, 26, 27, 28",
    oneRuleSummary: {
      fr: "1 seule règle : pour parler d'hier à l'oral : 1) utilise « ich war » (j'étais) et « ich hatte » (j'avais) ; 2) pour les autres actions, ouvre la tenaille [habe / bin en Pos. 2 ... Partizip II à la fin]. Déplacement A->B = « bin » (bin angekommen), action sur place = « habe » (habe eingekauft).",
      en: "1 single rule: for yesterday in spoken German: 1) use short 'ich war' (was) and 'ich hatte' (had); 2) for all other actions, use [habe / bin in Pos. 2 ... Partizip II at End]. A->B travel takes 'bin'; non-motion actions take 'habe'.",
    },
    recycledUnitNumbers: [1, 6, 8, 9, 11],
    recycledRatioPercent: 87,
    title: {
      fr: "Raconter sa journée d'hier (ich war/hatte + Perfekt haben vs sein)",
      en: "Talking About Yesterday (ich war/hatte + Perfekt haben vs sein)",
    },
    goal: {
      fr: "Raconter naturellement ce qu'on a fait hier à Berlin sans jamais hésiter entre war/hatte, habe gekauft et bin gefahren.",
      en: "Narrate yesterday's events naturally using war/hatte, habe + Partizip II, and bin + travel Partizip II.",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "Sur un verbe séparable (ein·kaufen, an·kommen), le « -ge- » se glisse au milieu : ein·ge·kauft, an·ge·kommen. Sur un verbe soudé (be·kommen, ver·stehen), jamais de ge- !",
      en: "Separable verbs wedge '-ge-' in the middle (ein·ge·kauft, an·ge·kommen); welded prefixes (be-, ver-) never add 'ge-' (bekommen, verstanden)!",
    },
    essentialLexemeIds: [
      "fnd_verb_perfekt_core",
      "lex_v_bekommen_01",
      "lex_v_umziehen_01",
      "lex_v_mitbringen_01",
      "lex_v_ausgehen_01",
    ],
    dialogueId: "dlg_berlin_buergeramt_01",
    recommendedRootId: "root_v_kommen",
    unitDialogue: {
      location: "Berlin-Mitte · Kaffeepause am Montag",
      title: {
        fr: "Comment s'est passée ta fin de semaine ?",
        en: "How Was Your Weekend?",
      },
      lines: [
        {
          speaker: "Lena",
          german: "Hallo Zacharie! Wie war dein Wochenende? Hattest du frei?",
          translation: {
            fr: "Salut Zacharie ! Comment était ta fin de semaine ? Avais-tu congé ?",
            en: "Hi Zacharie! How was your weekend? Did you have time off?",
          },
        },
        {
          speaker: "Zacharie",
          german: "Ja, am Samstag habe ich im Supermarkt eingekauft und zu Hause gekocht.",
          translation: {
            fr: "Oui, samedi j'ai fait l'épicerie au supermarché et j'ai cuisiné à la maison.",
            en: "Yes, on Saturday I did grocery shopping at the supermarket and cooked at home.",
          },
        },
        {
          speaker: "Lena",
          german: "Und gestern? Bist du gestern Abend ausgegangen?",
          translation: {
            fr: "Et hier ? Es-tu sorti hier soir ?",
            en: "And yesterday? Did you go out last night?",
          },
        },
        {
          speaker: "Zacharie",
          german:
            "Nein, gestern war ich müde, aber mein Freund aus Kanada ist in Berlin angekommen!",
          translation: {
            fr: "Non, hier j'étais fatigué, mais mon ami du Canada est arrivé à Berlin !",
            en: "No, yesterday I was tired, but my friend from Canada arrived in Berlin!",
          },
        },
      ],
    },
    comprehensionChecks: [
      {
        id: "ucmp_12_a",
        questionDe: "Was hat Zacharie am Samstag gemacht?",
        questionTranslation: {
          fr: "Qu'a fait Zacharie samedi ?",
          en: "What did Zacharie do on Saturday?",
        },
        optionsDe: [
          "Er ist nach Kanada gefahren.",
          "Er hat eingekauft und zu Hause gekocht.",
          "Er hat im Büro gearbeitet.",
        ],
        correctIndex: 1,
        explanation: {
          fr: "Action sans déplacement A->B -> auxiliaire « habe » : « habe ... eingekauft ».",
          en: "Non-travel action -> 'habe': 'habe ... eingekauft'.",
        },
      },
      {
        id: "ucmp_12_b",
        questionDe: "Wer ist gestern in Berlin angekommen?",
        questionTranslation: {
          fr: "Qui est arrivé à Berlin hier ?",
          en: "Who arrived in Berlin yesterday?",
        },
        optionsDe: ["Sein Freund aus Kanada.", "Seine Schwester.", "Niemand ist angekommen."],
        correctIndex: 0,
        explanation: {
          fr: "Déplacement A->B (arriver) -> auxiliaire « ist » : « Mein Freund ist angekommen. »",
          en: "A->B arrival -> auxiliary 'ist': 'Mein Freund ist angekommen.'",
        },
      },
    ],
    assemblyExercises: [
      {
        id: "uasm_12_a",
        interlocutorDe: "Seit wann bist du hier in der Stadt?",
        interlocutorTranslation: {
          fr: "Depuis quand es-tu ici en ville ?",
          en: "How long have you been here in the city?",
        },
        situationIcons: ["✈️", "📍 Berlin"],
        replyIntent: {
          fr: "Je suis arrivé à Berlin hier.",
          en: "I arrived in Berlin yesterday.",
        },
        targetTokens: ["ich", "bin", "gestern", "in", "Berlin", "angekommen"],
        distractorTokens: ["habe", "ankommen", "geankommen"],
        punctuation: ".",
        targetGerman: "Ich bin gestern in Berlin angekommen.",
        focusLexemeId: "lex_v_ankommen_01",
        coachingHint: {
          fr: "Trajet A->B = « ich bin » (jamais ich habe !) + séparable avec -ge- au milieu : « an·ge·kommen » en fin de phrase.",
          en: "A->B travel = 'ich bin' (never 'habe'!) + '-ge-' wedged inside separable 'an·ge·kommen' at the end.",
        },
      },
      {
        id: "uasm_12_b",
        interlocutorDe: "Haben wir Brot und Käse für heute Abend?",
        interlocutorTranslation: {
          fr: "Avons-nous du pain et du fromage pour ce soir ?",
          en: "Do we have bread and cheese for tonight?",
        },
        situationIcons: ["✅", "🛒"],
        replyIntent: {
          fr: "Oui, j'ai déjà fait les courses aujourd'hui.",
          en: "Yes, I already went grocery shopping today.",
        },
        targetTokens: ["ja", "ich", "habe", "heute", "schon", "eingekauft"],
        distractorTokens: ["bin", "einkaufen", "geeinkauft"],
        punctuation: ".",
        targetGerman: "Ja ich habe heute schon eingekauft.",
        focusLexemeId: "fnd_verb_perfekt_core",
        coachingHint: {
          fr: "Faire des achats = « ich habe » + « ein·ge·kauft » tout au bout.",
          en: "Shopping action = 'ich habe' + 'ein·ge·kauft' closing the sentence.",
        },
      },
      {
        id: "uasm_12_c",
        interlocutorDe: "Hast du meine E-Mail gesehen?",
        interlocutorTranslation: {
          fr: "As-tu vu mon courriel ?",
          en: "Did you see my email?",
        },
        situationIcons: ["📩", "✅"],
        replyIntent: {
          fr: "Oui, j'ai reçu ton message aujourd'hui.",
          en: "Yes, I received your message today.",
        },
        targetTokens: ["ja", "ich", "habe", "deine", "Nachricht", "heute", "bekommen"],
        distractorTokens: ["gebekommen", "bin", "geworden"],
        punctuation: ".",
        targetGerman: "Ja ich habe deine Nachricht heute bekommen.",
        focusLexemeId: "lex_v_bekommen_01",
        coachingHint: {
          fr: "1) « bekommen » = recevoir (jamais devenir !) ; 2) « be- » est inséparable, donc zéro ge- au Perfekt : « habe ... bekommen ».",
          en: "1) 'bekommen' = receive (never 'become'!); 2) unstressed 'be-' never takes 'ge-': 'habe ... bekommen'.",
        },
      },
    ],
    recallExercises: [
      {
        id: "urec_12_a",
        interlocutorDe: "Wo warst du gestern?",
        cuePrompt: {
          fr: "Hier j'___ au bureau toute la journée. (passé parlé court de sein avec ich)",
          en: "Yesterday I ___ at the office. (spoken past of 'sein' with ich)",
        },
        clozeTemplateDe: "Gestern ___ ich im Büro.",
        expectedAnswerDe: "war",
        fullSentenceDe: "Gestern war ich im Büro.",
        focusLexemeId: "fnd_verb_perfekt_core",
        explanation: {
          fr: "À l'oral, pour « être » au passé on dit toujours « ich war » (et avec Gestern devant : Gestern war ich...).",
          en: "In spoken German, 'sein' uses crisp Präteritum 'war': 'Gestern war ich...'.",
        },
      },
      {
        id: "urec_12_b",
        interlocutorDe: "Warum bist du gestern nicht mitgekommen?",
        cuePrompt: {
          fr: "Je n'___ malheureusement pas le temps hier. (passé parlé court de haben avec ich)",
          en: "Unfortunately I ___ no time yesterday. (spoken past of 'haben' with ich)",
        },
        clozeTemplateDe: "Ich ___ gestern leider keine Zeit.",
        expectedAnswerDe: "hatte",
        fullSentenceDe: "Ich hatte gestern leider keine Zeit.",
        focusLexemeId: "fnd_verb_perfekt_core",
        explanation: {
          fr: "haben au passé parlé = « ich hatte » (j'avais).",
          en: "'haben' in spoken past = 'ich hatte' (I had).",
        },
      },
      {
        id: "urec_12_c",
        interlocutorDe: "Wie bist du nach Berlin gekommen?",
        cuePrompt: {
          fr: "Je ___ venu en train hier. (auxiliaire Perfekt de fahren = déplacement A->B !)",
          en: "I ___ traveled by train yesterday. (Perfekt auxiliary of A->B travel 'gefahren')",
        },
        clozeTemplateDe: "Ich ___ gestern mit dem Zug gefahren.",
        expectedAnswerDe: "bin",
        fullSentenceDe: "Ich bin gestern mit dem Zug gefahren.",
        focusLexemeId: "fnd_verb_perfekt_core",
        explanation: {
          fr: "fahren change de lieu (A->B) -> auxiliaire « bin » : Ich bin gefahren.",
          en: "'fahren' moves from A to B -> auxiliary 'bin': 'Ich bin gefahren'.",
        },
      },
    ],
  },
];
