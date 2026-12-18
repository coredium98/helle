import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_ACTION: VerbRoot[] = [
  {
    id: "root_v_machen",
    categoryId: "cat_action",
    root: "machen",
    syllables: "ma·chen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 7,
    presentDuStem: "mach",
    presentErForm: "macht",
    praeteritumIch: "machte",
    partizipII: "gemacht",
    auxiliary: "hat",
    phonetics: {
      fr: "MAK-ène",
      en: "MAKH-en",
    },
    natural: {
      fr: "faire, fabriquer",
      en: "To make / do / render",
    },
    literal: {
      fr: "produire une action",
      en: "To make / do / put into a state",
    },
    spokenTense: "Perfekt (Present Perfect) & Präsens (Present Tense)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) & Präsens (Present Tense) (auxiliaire hat, participe gemacht).",
      en: "Doing something in the past is almost 100% Perfekt (Present Perfect) in conversation: 'Was hast du gemacht?' ('What did you do?').",
    },
    derivatives: [
      {
        id: "lex_v_anmachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anmachen",
        syllables: "an·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "angemacht",
        cefr: "B1",
        frequencyRank: 127,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-mak-ène",
          en: "AHN-makh-en",
        },
        natural: {
          fr: "allumer (lumière, appareil)",
          en: "To turn on / switch on",
        },
        literal: {
          fr: "an- (allumer) + faire",
          en: "To make on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angemacht).",
          en: "Turning on a light/appliance is spoken in Perfekt (Present Perfect): 'Wer hat das Licht angemacht?' ('Who turned on the light?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er macht das Licht im Büro an.",
            v2Token: "macht",
            closingToken: "an",
            natural: {
              fr: "He turns on the light in the office.",
              en: "He turns on the light in the office.",
            },
            literal: {
              fr: "He makes the light in-the office on.",
              en: "He makes the light in-the office on.",
            },
          },
          perfekt: {
            germanPlain: "Wer hat die Heizung angemacht?",
            v2Token: "hat",
            closingToken: "angemacht",
            natural: {
              fr: "Who turned on the heating?",
              en: "Who turned on the heating?",
            },
            literal: {
              fr: "Who has the heating on-made?",
              en: "Who has the heating on-made?",
            },
          },
          nebensatz: {
            germanPlain: "Es ist dunkel, sodass er die Lampe anmacht.",
            v2Token: "anmacht",
            closingToken: "",
            natural: {
              fr: "It is dark, so he turns on the lamp.",
              en: "It is dark, so he turns on the lamp.",
            },
            literal: {
              fr: "It is dark so-that he the lamp on-makes.",
              en: "It is dark so-that he the lamp on-makes.",
            },
          },
        },
      },
      {
        id: "lex_v_ausmachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausmachen",
        syllables: "aus·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "ausgemacht",
        cefr: "B1",
        frequencyRank: 134,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-mak-ène",
          en: "OWS-makh-en",
        },
        natural: {
          fr: "éteindre, convenir de",
          en: "To turn off / switch off / agree on",
        },
        literal: {
          fr: "aus- (éteindre) + faire",
          en: "To make off",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe ausgemacht).",
          en: "Turning off devices uses Perfekt (Present Perfect): 'Hast du den Herd ausgemacht?' ('Did you turn off the stove?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Vor dem Schlafen macht er den Fernseher aus.",
            v2Token: "macht",
            closingToken: "aus",
            natural: {
              fr: "Before sleeping he turns off the TV.",
              en: "Before sleeping he turns off the TV.",
            },
            literal: {
              fr: "Before the sleeping makes he the TV off.",
              en: "Before the sleeping makes he the TV off.",
            },
          },
          perfekt: {
            germanPlain: "Hast du den Herd ausgemacht?",
            v2Token: "hat",
            closingToken: "ausgemacht",
            natural: {
              fr: "Did you turn off the stove?",
              en: "Did you turn off the stove?",
            },
            literal: {
              fr: "Have you the stove off-made?",
              en: "Have you the stove off-made?",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, das Licht auszumachen.",
            v2Token: "auszumachen",
            closingToken: "",
            natural: {
              fr: "Don't forget to turn off the light.",
              en: "Don't forget to turn off the light.",
            },
            literal: {
              fr: "Forget not the light off-to-make.",
              en: "Forget not the light off-to-make.",
            },
          },
        },
      },
      {
        id: "lex_v_aufmachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufmachen",
        syllables: "auf·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "aufgemacht",
        cefr: "B1",
        frequencyRank: 141,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-mak-ène",
          en: "OWF-makh-en",
        },
        natural: {
          fr: "ouvrir (porte, fenêtre)",
          en: "To open (door, window)",
        },
        literal: {
          fr: "auf- (ouvrir) + faire",
          en: "To make up / open up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe aufgemacht).",
          en: "Opening a door/window in past uses Perfekt (Present Perfect): 'Er hat das Fenster aufgemacht' ('He opened the window').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Lukas macht das Fenster im Zimmer auf.",
            v2Token: "macht",
            closingToken: "auf",
            natural: {
              fr: "Lukas opens the window in the room.",
              en: "Lukas opens the window in the room.",
            },
            literal: {
              fr: "Lukas makes the window in-the room up.",
              en: "Lukas makes the window in-the room up.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Tür für den Gast aufgemacht.",
            v2Token: "hat",
            closingToken: "aufgemacht",
            natural: {
              fr: "He opened the door for the guest.",
              en: "He opened the door for the guest.",
            },
            literal: {
              fr: "He has the door for the guest up-made.",
              en: "He has the door for the guest up-made.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist heiß, weshalb er das Fenster aufmacht.",
            v2Token: "aufmacht",
            closingToken: "",
            natural: {
              fr: "It is hot, which is why he opens the window.",
              en: "It is hot, which is why he opens the window.",
            },
            literal: {
              fr: "It is hot which-is-why he the window up-makes.",
              en: "It is hot which-is-why he the window up-makes.",
            },
          },
        },
      },
      {
        id: "lex_v_zumachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_zu_sep",
        prefix: "zu-",
        verb: "zumachen",
        syllables: "zu·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "zugemacht",
        cefr: "B1",
        frequencyRank: 148,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "TSOU-mak-ène",
          en: "TSOO-makh-en",
        },
        natural: {
          fr: "fermer",
          en: "To close / shut",
        },
        literal: {
          fr: "zu- (fermer) + faire",
          en: "To make to / close up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe zugemacht).",
          en: "Closing doors/stores uses Perfekt (Present Perfect): 'Die Geschäfte haben zugemacht' ('The shops closed / have closed').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Es zieht stark, er macht die Tür zu.",
            v2Token: "macht",
            closingToken: "zu",
            natural: {
              fr: "There is a strong draft, so he closes the door.",
              en: "There is a strong draft, so he closes the door.",
            },
            literal: {
              fr: "It drafts strongly he makes the door to.",
              en: "It drafts strongly he makes the door to.",
            },
          },
          perfekt: {
            germanPlain: "Die Geschäfte haben um 20 Uhr zugemacht.",
            v2Token: "haben",
            closingToken: "zugemacht",
            natural: {
              fr: "The stores closed at 8 PM.",
              en: "The stores closed at 8 PM.",
            },
            literal: {
              fr: "The stores have at 20 o'clock to-made.",
              en: "The stores have at 20 o'clock to-made.",
            },
          },
          nebensatz: {
            germanPlain: "Ich bitte dich, dass du die Tür zumachst.",
            v2Token: "zumachst",
            closingToken: "",
            natural: {
              fr: "I ask you to close the door.",
              en: "I ask you to close the door.",
            },
            literal: {
              fr: "I ask you that you the door to-make.",
              en: "I ask you that you the door to-make.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_lassen",
    categoryId: "cat_action",
    root: "lassen",
    syllables: "las·sen",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 20,
    presentDuStem: "läss",
    presentErForm: "lässt",
    praeteritumIch: "ließ",
    partizipII: "gelassen",
    auxiliary: "hat",
    phonetics: {
      fr: "LAS-sène",
      en: "LAHS-sen",
    },
    natural: {
      fr: "laisser, faire faire",
      en: "To let / allow / leave",
    },
    literal: {
      fr: "permettre ou quitter",
      en: "To let / allow / leave behind",
    },
    spokenTense: "Perfekt (Present Perfect) & Präsens (Present Tense)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) & Präsens (Present Tense) (auxiliaire hat, participe gelassen).",
      en: "Leaving things behind in past uses Perfekt (Present Perfect): 'Ich habe die Schlüssel gelassen' ('I left the keys').",
    },
    derivatives: [
      {
        id: "lex_v_verlassen_01",
        rootId: "root_v_lassen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verlassen",
        syllables: "ver·las·sen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / auf + Akk (sich)",
        praeteritumRoot: "ließ",
        partizipII: "verlassen",
        cefr: "B1",
        frequencyRank: 302,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-LAS-sène",
          en: "fehr-LAHS-sen",
        },
        natural: {
          fr: "quitter, compter sur",
          en: "To leave / abandon / rely on",
        },
        literal: {
          fr: "ver- (quitter) + laisser",
          en: "To for-let / leave behind",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verlassen).",
          en: "Leaving a place in spoken German uses Perfekt (Present Perfect): 'Er hat das Büro verlassen' ('He left the office').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er verlässt das Büro um 17 Uhr.",
            v2Token: "verlässt",
            closingToken: "",
            natural: {
              fr: "He leaves the office at 5 PM.",
              en: "He leaves the office at 5 PM.",
            },
            literal: {
              fr: "He for-lets the office at 17 o'clock.",
              en: "He for-lets the office at 17 o'clock.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat die Stadt verlassen.",
            v2Token: "hat",
            closingToken: "verlassen",
            natural: {
              fr: "She left the city.",
              en: "She left the city.",
            },
            literal: {
              fr: "She has the city for-let.",
              en: "She has the city for-let.",
            },
          },
          nebensatz: {
            germanPlain: "Du kannst dich voll auf mich verlassen.",
            v2Token: "verlassen",
            closingToken: "",
            natural: {
              fr: "You can fully rely on me.",
              en: "You can fully rely on me.",
            },
            literal: {
              fr: "You can yourself fully on me for-let.",
              en: "You can yourself fully on me for-let.",
            },
          },
        },
      },
      {
        id: "lex_v_zulassen_01",
        rootId: "root_v_lassen",
        prefixId: "pfx_zu_sep",
        prefix: "zu-",
        verb: "zulassen",
        syllables: "zu·las·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "ließ",
        partizipII: "zugelassen",
        cefr: "B1",
        frequencyRank: 309,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "TSOU-las-sène",
          en: "TSOO-lahs-sen",
        },
        natural: {
          fr: "autoriser, immatriculer",
          en: "To allow / admit / permit",
        },
        literal: {
          fr: "zu- (autoriser) + laisser",
          en: "To let to / allow access",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe zugelassen).",
          en: "Allowing an exception is Präsens (Present Tense): 'Das lässt keine Ausnahme zu' ('That permits no exception').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Gesetz lässt keine Ausnahme zu.",
            v2Token: "lässt",
            closingToken: "zu",
            natural: {
              fr: "The law permits no exception.",
              en: "The law permits no exception.",
            },
            literal: {
              fr: "The law lets no exception to.",
              en: "The law lets no exception to.",
            },
          },
          perfekt: {
            germanPlain: "Sie wurde zum Studium zugelassen.",
            v2Token: "hat",
            closingToken: "zugelassen",
            natural: {
              fr: "She was admitted to the university.",
              en: "She was admitted to the university.",
            },
            literal: {
              fr: "She was to-the study to-let.",
              en: "She was to-the study to-let.",
            },
          },
          nebensatz: {
            germanPlain: "Er hofft, dass man den Antrag zulässt.",
            v2Token: "zulässt",
            closingToken: "",
            natural: {
              fr: "He hopes that the application will be permitted.",
              en: "He hopes that the application will be permitted.",
            },
            literal: {
              fr: "He hopes that one the application to-lets.",
              en: "He hopes that one the application to-lets.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_arbeiten",
    categoryId: "cat_action",
    root: "arbeiten",
    syllables: "ar·bei·ten",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 26,
    presentDuStem: "arbeit",
    presentErForm: "arbeitet",
    praeteritumIch: "arbeitete",
    partizipII: "gearbeitet",
    auxiliary: "hat",
    phonetics: {
      fr: "AR-baïe-tène",
      en: "AHR-by-ten",
    },
    natural: {
      fr: "travailler",
      en: "To work",
    },
    literal: {
      fr: "fournir un travail",
      en: "To work / Perform labor or tasks",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gearbeitet).",
      en: "Current employment is spoken in Präsens (Present Tense) ('Ich arbeite bei Siemens' : 'I work at Siemens'); past work uses Perfekt (Present Perfect) ('Er hat viel gearbeitet' : 'He worked a lot').",
    },
    derivatives: [
      {
        id: "lex_v_ausarbeiten_01",
        rootId: "root_v_arbeiten",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausarbeiten",
        syllables: "aus·ar·bei·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "arbeitete",
        partizipII: "ausgearbeitet",
        cefr: "B1",
        frequencyRank: 344,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-ar-baïe-tène",
          en: "OWS-ahr-by-ten",
        },
        natural: {
          fr: "élaborer, rédiger en détail",
          en: "To draft / elaborate",
        },
        literal: {
          fr: "aus- (élaborer) + travailler",
          en: "To work out completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe ausgearbeitet).",
          en: "Drafting plans uses Perfekt (Present Perfect): 'Das Team hat ein Konzept ausgearbeitet' ('The team worked out a concept').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Team arbeitet den Plan aus.",
            v2Token: "arbeitet",
            closingToken: "aus",
            natural: {
              fr: "The team works out the plan.",
              en: "The team works out the plan.",
            },
            literal: {
              fr: "The team works the plan out.",
              en: "The team works the plan out.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Projekt ausgearbeitet.",
            v2Token: "haben",
            closingToken: "ausgearbeitet",
            natural: {
              fr: "They drafted the project.",
              en: "They drafted the project.",
            },
            literal: {
              fr: "They have the project out-worked.",
              en: "They have the project out-worked.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass wir das Konzept ausarbeiten.",
            v2Token: "ausarbeiten",
            closingToken: "",
            natural: {
              fr: "It is important that we elaborate the concept.",
              en: "It is important that we elaborate the concept.",
            },
            literal: {
              fr: "Important is that we the concept out-work.",
              en: "Important is that we the concept out-work.",
            },
          },
        },
      },
      {
        id: "lex_v_verarbeiten_01",
        rootId: "root_v_arbeiten",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verarbeiten",
        syllables: "ver·ar·bei·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "arbeitete",
        partizipII: "verarbeitet",
        cefr: "B1",
        frequencyRank: 351,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-AR-baïe-tène",
          en: "fehr-AHR-by-ten",
        },
        natural: {
          fr: "traiter, assimiler",
          en: "To process / digest",
        },
        literal: {
          fr: "ver- (traiter) + travailler",
          en: "To work material into finished state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verarbeitet).",
          en: "Processing data or emotions uses Perfekt (Present Perfect): 'Er hat die Nachricht verarbeitet' ('He processed the news').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Fabrik verarbeitet Holz.",
            v2Token: "verarbeitet",
            closingToken: "",
            natural: {
              fr: "The factory processes wood.",
              en: "The factory processes wood.",
            },
            literal: {
              fr: "The factory processes wood.",
              en: "The factory processes wood.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Nachricht gut verarbeitet.",
            v2Token: "hat",
            closingToken: "verarbeitet",
            natural: {
              fr: "He processed the news well.",
              en: "He processed the news well.",
            },
            literal: {
              fr: "He has the news well processed.",
              en: "He has the news well processed.",
            },
          },
          nebensatz: {
            germanPlain: "Der Computer muss die Daten verarbeiten.",
            v2Token: "verarbeiten",
            closingToken: "",
            natural: {
              fr: "The computer needs to process the data.",
              en: "The computer needs to process the data.",
            },
            literal: {
              fr: "The computer must the data process.",
              en: "The computer must the data process.",
            },
          },
        },
      },
      {
        id: "lex_v_mitarbeiten_01",
        rootId: "root_v_arbeiten",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitarbeiten",
        syllables: "mit·ar·bei·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "bei/an + Dat",
        praeteritumRoot: "arbeitete",
        partizipII: "mitgearbeitet",
        cefr: "B1",
        frequencyRank: 358,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-ar-baïe-tène",
          en: "MIT-ahr-by-ten",
        },
        natural: {
          fr: "collaborer",
          en: "To collaborate / assist",
        },
        literal: {
          fr: "mit- (collaborer) + travailler",
          en: "To work with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe mitgearbeitet).",
          en: "Collaborating is spoken in Präsens (Present Tense) or Perfekt (Present Perfect) ('Er arbeitet am Projekt mit' : 'He is collaborating on the project').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie arbeitet am Projekt mit.",
            v2Token: "arbeitet",
            closingToken: "mit",
            natural: {
              fr: "She collaborates on the project.",
              en: "She collaborates on the project.",
            },
            literal: {
              fr: "She works on-the project with.",
              en: "She works on-the project with.",
            },
          },
          perfekt: {
            germanPlain: "Er hat hier mitgearbeitet.",
            v2Token: "hat",
            closingToken: "mitgearbeitet",
            natural: {
              fr: "He collaborated here.",
              en: "He collaborated here.",
            },
            literal: {
              fr: "He has here with-worked.",
              en: "He has here with-worked.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, dass du mitarbeitest.",
            v2Token: "mitarbeitest",
            closingToken: "",
            natural: {
              fr: "I am glad that you are collaborating.",
              en: "I am glad that you are collaborating.",
            },
            literal: {
              fr: "I am happy that you with-work.",
              en: "I am happy that you with-work.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_treffen",
    categoryId: "cat_action",
    root: "treffen",
    syllables: "tref·fen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 44,
    presentDuStem: "triff",
    presentErForm: "trifft",
    praeteritumIch: "traf",
    partizipII: "getroffen",
    auxiliary: "hat",
    phonetics: {
      fr: "TREF-fène",
      en: "TREF-fen",
    },
    natural: {
      fr: "rencontrer, atteindre",
      en: "To meet / hit",
    },
    literal: {
      fr: "toucher juste",
      en: "To hit a target / Meet a person",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe getroffen).",
      en: "Meeting friends in past strictly uses Perfekt (Present Perfect): 'Ich habe gestern Freunde getroffen' ('I met friends yesterday').",
    },
    derivatives: [
      {
        id: "lex_v_betreffen_01",
        rootId: "root_v_treffen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "betreffen",
        syllables: "be·tref·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "traf",
        partizipII: "betroffen",
        cefr: "B1",
        frequencyRank: 568,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-tref-fène",
          en: "be-TREF-fen",
        },
        natural: {
          fr: "concerner, affecter",
          en: "To concern / affect",
        },
        literal: {
          fr: "be- (concerner) + rencontrer",
          en: "To hit upon / concern",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) (auxiliaire hat, participe betroffen).",
          en: "Concerning a topic uses Präsens (Present Tense): 'Das betrifft uns alle' ('That concerns us all').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Gesetz betrifft alle Bürger.",
            v2Token: "betrifft",
            closingToken: "",
            natural: {
              fr: "The law affects all citizens.",
              en: "The law affects all citizens.",
            },
            literal: {
              fr: "The law concerns all citizens.",
              en: "The law concerns all citizens.",
            },
          },
          perfekt: {
            germanPlain: "Das Thema hat viele Menschen betroffen.",
            v2Token: "hat",
            closingToken: "betroffen",
            natural: {
              fr: "The topic affected many people.",
              en: "The topic affected many people.",
            },
            literal: {
              fr: "The topic has many people affected.",
              en: "The topic has many people affected.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass dies deine Arbeit betrifft.",
            v2Token: "betrifft",
            closingToken: "",
            natural: {
              fr: "I know that this affects your work.",
              en: "I know that this affects your work.",
            },
            literal: {
              fr: "I know that this your work concerns.",
              en: "I know that this your work concerns.",
            },
          },
        },
      },
      {
        id: "lex_v_eintreffen_01",
        rootId: "root_v_treffen",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "eintreffen",
        syllables: "ein·tref·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "in + Dat",
        praeteritumRoot: "traf",
        partizipII: "eingetroffen",
        cefr: "B1",
        frequencyRank: 575,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-tref-fène",
          en: "EYEN-tref-fen",
        },
        natural: {
          fr: "arriver sur place",
          en: "To arrive / come in",
        },
        literal: {
          fr: "ein- (arriver sur place) + rencontrer",
          en: "To hit into destination",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe eingetroffen).",
          en: "Arrivals of guests or shipments use Perfekt (Present Perfect): 'Der Paket ist eingetroffen' ('The package arrived').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Zug trifft pünktlich ein.",
            v2Token: "trifft",
            closingToken: "ein",
            natural: {
              fr: "The train arrives on time.",
              en: "The train arrives on time.",
            },
            literal: {
              fr: "The train hits on-time in.",
              en: "The train hits on-time in.",
            },
          },
          perfekt: {
            germanPlain: "Die Gäste sind eingetroffen.",
            v2Token: "sind",
            closingToken: "eingetroffen",
            natural: {
              fr: "The guests have arrived.",
              en: "The guests have arrived.",
            },
            literal: {
              fr: "The guests are in-hit [arrived].",
              en: "The guests are in-hit [arrived].",
            },
          },
          nebensatz: {
            germanPlain: "Sag mir, sobald die Ware eintrifft.",
            v2Token: "eintrifft",
            closingToken: "",
            natural: {
              fr: "Tell me as soon as the goods arrive.",
              en: "Tell me as soon as the goods arrive.",
            },
            literal: {
              fr: "Tell me as-soon-as the goods in-hits.",
              en: "Tell me as-soon-as the goods in-hits.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_fuehren",
    categoryId: "cat_action",
    root: "führen",
    syllables: "füh·ren",
    vowelLengthHint: "LONG",
    cefr: "B1",
    frequencyRank: 55,
    presentDuStem: "führ",
    presentErForm: "führt",
    praeteritumIch: "führte",
    partizipII: "geführt",
    auxiliary: "hat",
    phonetics: {
      fr: "FU-rène",
      en: "FYUE-ren",
    },
    natural: {
      fr: "mener, diriger",
      en: "To lead / guide",
    },
    literal: {
      fr: "guider en tête",
      en: "To lead / Guide direction or process",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe geführt).",
      en: "Leading a company/team uses Präsens (Present Tense) ('Er führt das Team' : 'He leads the team'); past guidance uses Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_ausfuehren_01",
        rootId: "root_v_fuehren",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausführen",
        syllables: "aus·füh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "führte",
        partizipII: "ausgeführt",
        cefr: "B1",
        frequencyRank: 463,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-fu-rène",
          en: "OWS-fyue-ren",
        },
        natural: {
          fr: "exécuter, réaliser",
          en: "To execute / carry out",
        },
        literal: {
          fr: "aus- (exécuter) + mener",
          en: "To lead out to completion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe ausgeführt).",
          en: "Executing orders or code uses Perfekt (Present Perfect): 'Der Computer hat das Programm ausgeführt' ('The computer executed the program').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er führt den Befehl aus.",
            v2Token: "führt",
            closingToken: "aus",
            natural: {
              fr: "He carries out the order.",
              en: "He carries out the order.",
            },
            literal: {
              fr: "He leads the order out.",
              en: "He leads the order out.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben den Plan ausgeführt.",
            v2Token: "haben",
            closingToken: "ausgeführt",
            natural: {
              fr: "They executed the plan.",
              en: "They executed the plan.",
            },
            literal: {
              fr: "They have the plan out-led.",
              en: "They have the plan out-led.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist nötig, dass man die Arbeit ausführt.",
            v2Token: "ausführt",
            closingToken: "",
            natural: {
              fr: "It is necessary to carry out the work.",
              en: "It is necessary to carry out the work.",
            },
            literal: {
              fr: "It is necessary that one the work out-leads.",
              en: "It is necessary that one the work out-leads.",
            },
          },
        },
      },
      {
        id: "lex_v_einfuehren_01",
        rootId: "root_v_fuehren",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einführen",
        syllables: "ein·füh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "führte",
        partizipII: "eingeführt",
        cefr: "B1",
        frequencyRank: 470,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-fu-rène",
          en: "EYEN-fyue-ren",
        },
        natural: {
          fr: "introduire, importer",
          en: "To introduce / import",
        },
        literal: {
          fr: "ein- (introduire) + mener",
          en: "To lead inside",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe eingeführt).",
          en: "Introducing new rules or importing products uses Perfekt (Present Perfect): 'Die Firma hat ein neues System eingeführt' ('The company introduced a new system').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Stadt führt neue Regeln ein.",
            v2Token: "führt",
            closingToken: "ein",
            natural: {
              fr: "The city introduces new rules.",
              en: "The city introduces new rules.",
            },
            literal: {
              fr: "The city leads new rules in.",
              en: "The city leads new rules in.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Produkt eingeführt.",
            v2Token: "haben",
            closingToken: "eingeführt",
            natural: {
              fr: "They launched/imported the product.",
              en: "They launched/imported the product.",
            },
            literal: {
              fr: "They have the product in-led.",
              en: "They have the product in-led.",
            },
          },
          nebensatz: {
            germanPlain: "Er erklärt, wie man das System einführt.",
            v2Token: "einführt",
            closingToken: "",
            natural: {
              fr: "He explains how to introduce the system.",
              en: "He explains how to introduce the system.",
            },
            literal: {
              fr: "He explains how one the system in-leads.",
              en: "He explains how one the system in-leads.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_bauen",
    categoryId: "cat_action",
    root: "bauen",
    syllables: "bau·en",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A2",
    frequencyRank: 72,
    presentDuStem: "bau",
    presentErForm: "baut",
    praeteritumIch: "baute",
    partizipII: "gebaut",
    auxiliary: "hat",
    phonetics: {
      fr: "BOU-ène",
      en: "BOW-en",
    },
    natural: {
      fr: "construire",
      en: "To build",
    },
    literal: {
      fr: "assembler une structure",
      en: "To build / Construct structures",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gebaut).",
      en: "Constructing something in past uses Perfekt (Present Perfect): 'Sie haben ein neues Haus gebaut' ('They built a new house').",
    },
    derivatives: [
      {
        id: "lex_v_aufbauen_01",
        rootId: "root_v_bauen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufbauen",
        syllables: "auf·bau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "baute",
        partizipII: "aufgebaut",
        cefr: "B1",
        frequencyRank: 547,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-bou-ène",
          en: "OWF-bow-en",
        },
        natural: {
          fr: "bâtir, monter",
          en: "To build up / assemble",
        },
        literal: {
          fr: "auf- (bâtir) + construire",
          en: "To build up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe aufgebaut).",
          en: "Setting up furniture or a business uses Perfekt (Present Perfect): 'Wir haben die Möbel aufgebaut' ('We assembled the furniture').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er baut das Zelt auf.",
            v2Token: "baut",
            closingToken: "auf",
            natural: {
              fr: "He sets up the tent.",
              en: "He sets up the tent.",
            },
            literal: {
              fr: "He builds the tent up.",
              en: "He builds the tent up.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Tisch aufgebaut.",
            v2Token: "haben",
            closingToken: "aufgebaut",
            natural: {
              fr: "We assembled the table.",
              en: "We assembled the table.",
            },
            literal: {
              fr: "We have the table up-built.",
              en: "We have the table up-built.",
            },
          },
          nebensatz: {
            germanPlain: "Er hilft mir, damit wir das Zelt aufbauen.",
            v2Token: "aufbauen",
            closingToken: "",
            natural: {
              fr: "He helps me so we can set up the tent.",
              en: "He helps me so we can set up the tent.",
            },
            literal: {
              fr: "He helps me so that we the tent up-build.",
              en: "He helps me so that we the tent up-build.",
            },
          },
        },
      },
      {
        id: "lex_v_abbauen_01",
        rootId: "root_v_bauen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abbauen",
        syllables: "ab·bau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "baute",
        partizipII: "abgebaut",
        cefr: "B1",
        frequencyRank: 554,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-bou-ène",
          en: "AHP-bow-en",
        },
        natural: {
          fr: "démonter, réduire",
          en: "To dismantle / reduce",
        },
        literal: {
          fr: "ab- (démonter) + construire",
          en: "To build off / dismantle",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe abgebaut).",
          en: "Dismantling stands or reducing stress uses Perfekt (Present Perfect): 'Sie haben die Stände abgebaut' ('They dismantled the booths').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Arbeiter bauen die Bühne ab.",
            v2Token: "bauen",
            closingToken: "ab",
            natural: {
              fr: "The workers dismantle the stage.",
              en: "The workers dismantle the stage.",
            },
            literal: {
              fr: "The workers build the stage off.",
              en: "The workers build the stage off.",
            },
          },
          perfekt: {
            germanPlain: "Er hat den Stress abgebaut.",
            v2Token: "hat",
            closingToken: "abgebaut",
            natural: {
              fr: "He reduced the stress.",
              en: "He reduced the stress.",
            },
            literal: {
              fr: "He has the stress off-built.",
              en: "He has the stress off-built.",
            },
          },
          nebensatz: {
            germanPlain: "Nach dem Konzert muss man alles abbauen.",
            v2Token: "abbauen",
            closingToken: "",
            natural: {
              fr: "After the concert, everything must be dismantled.",
              en: "After the concert, everything must be dismantled.",
            },
            literal: {
              fr: "After the concert must one all off-build.",
              en: "After the concert must one all off-build.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schlagen",
    categoryId: "cat_action",
    root: "schlagen",
    syllables: "schla·gen",
    vowelLengthHint: "LONG",
    cefr: "B1",
    frequencyRank: 96,
    presentDuStem: "schläg",
    presentErForm: "schlägt",
    praeteritumIch: "schlug",
    partizipII: "geschlagen",
    auxiliary: "hat",
    phonetics: {
      fr: "CHLA-gène",
      en: "SHLAH-gen",
    },
    natural: {
      fr: "frapper, battre",
      en: "To hit / beat",
    },
    literal: {
      fr: "porter un coup",
      en: "To hit / strike / beat",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe geschlagen).",
      en: "Striking or winning in conversation uses Perfekt (Present Perfect): 'Er hat den Ball geschlagen' ('He hit the ball').",
    },
    derivatives: [
      {
        id: "lex_v_vorschlagen_01",
        rootId: "root_v_schlagen",
        prefixId: "pfx_vor_sep",
        prefix: "vor-",
        verb: "vorschlagen",
        syllables: "vor·schla·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "schlug",
        partizipII: "vorgeschlagen",
        cefr: "B1",
        frequencyRank: 491,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "FOR-chla-gène",
          en: "FOHR-shlah-gen",
        },
        natural: {
          fr: "proposer, suggérer",
          en: "To suggest / propose",
        },
        literal: {
          fr: "vor- (proposer) + frapper",
          en: "To strike forward an option",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe vorgeschlagen).",
          en: "Proposing ideas uses Perfekt (Present Perfect): 'Er hat eine Pause vorgeschlagen' ('He suggested a break').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie schlägt eine Lösung vor.",
            v2Token: "schlägt",
            closingToken: "vor",
            natural: {
              fr: "She proposes a solution.",
              en: "She proposes a solution.",
            },
            literal: {
              fr: "She strikes a solution forward.",
              en: "She strikes a solution forward.",
            },
          },
          perfekt: {
            germanPlain: "Er hat ein Treffen vorgeschlagen.",
            v2Token: "hat",
            closingToken: "vorgeschlagen",
            natural: {
              fr: "He suggested a meeting.",
              en: "He suggested a meeting.",
            },
            literal: {
              fr: "He has a meeting forward-struck.",
              en: "He has a meeting forward-struck.",
            },
          },
          nebensatz: {
            germanPlain: "Ich stimme zu, was du vorschlägst.",
            v2Token: "vorschlägst",
            closingToken: "",
            natural: {
              fr: "I agree with what you suggest.",
              en: "I agree with what you suggest.",
            },
            literal: {
              fr: "I agree to what you forward-strike.",
              en: "I agree to what you forward-strike.",
            },
          },
        },
      },
      {
        id: "lex_v_nachschlagen_01",
        rootId: "root_v_schlagen",
        prefixId: "pfx_nach_sep",
        prefix: "nach-",
        verb: "nachschlagen",
        syllables: "nach·schla·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "in + Dat",
        praeteritumRoot: "schlug",
        partizipII: "nachgeschlagen",
        cefr: "B1",
        frequencyRank: 498,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "NAK-chla-gène",
          en: "NAKH-shlah-gen",
        },
        natural: {
          fr: "chercher dans un dictionnaire",
          en: "To look up in a dictionary",
        },
        literal: {
          fr: "nach- (chercher dans un dictionnaire) + frapper",
          en: "To strike after in reference",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe nachgeschlagen).",
          en: "Looking up words in a dictionary uses Perfekt (Present Perfect): 'Ich habe das Wort im Wörterbuch nachgeschlagen' ('I looked up the word in the dictionary').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schlägt das Wort im Buch nach.",
            v2Token: "schlägt",
            closingToken: "nach",
            natural: {
              fr: "He looks up the word in the book.",
              en: "He looks up the word in the book.",
            },
            literal: {
              fr: "He strikes the word in-the book after.",
              en: "He strikes the word in-the book after.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe den Begriff nachgeschlagen.",
            v2Token: "habe",
            closingToken: "nachgeschlagen",
            natural: {
              fr: "I looked up the term.",
              en: "I looked up the term.",
            },
            literal: {
              fr: "I have the term after-struck.",
              en: "I have the term after-struck.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis ich das im Wörterbuch nachschlage.",
            v2Token: "nachschlage",
            closingToken: "",
            natural: {
              fr: "Wait until I look that up in the dictionary.",
              en: "Wait until I look that up in the dictionary.",
            },
            literal: {
              fr: "Wait until I that in-the dictionary after-strike.",
              en: "Wait until I that in-the dictionary after-strike.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_druecken",
    categoryId: "cat_action",
    root: "drücken",
    syllables: "drü·cken",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 99,
    presentDuStem: "drück",
    presentErForm: "drückt",
    praeteritumIch: "drückte",
    partizipII: "gedrückt",
    auxiliary: "hat",
    phonetics: {
      fr: "DRUK-kène",
      en: "DRUEK-ken",
    },
    natural: {
      fr: "appuyer, presser",
      en: "To press / push",
    },
    literal: {
      fr: "exercer une pression",
      en: "To press / Push down",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe gedrückt).",
      en: 'Pressing buttons is Präsens ("Drück den Knopf!"), expressing oneself uses Perfekt.',
    },
    derivatives: [
      {
        id: "lex_v_ausdruecken_01",
        rootId: "root_v_druecken",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausdrücken",
        syllables: "aus·drü·cken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich)",
        praeteritumRoot: "drückte",
        partizipII: "ausgedrückt",
        cefr: "B1",
        frequencyRank: 841,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-druk-kène",
          en: "OWS-druek-ken",
        },
        natural: {
          fr: "exprimer (une idée)",
          en: "To express (oneself)",
        },
        literal: {
          fr: "aus- (exprimer) + appuyer",
          en: "To press out inner thoughts",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe ausgedrückt).",
          en: 'Expressing thoughts uses Perfekt: "Er hat sich klar ausgedrückt" ("He expressed himself clearly").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er drückt seine Meinung klar aus.",
            v2Token: "drückt",
            closingToken: "aus",
            natural: {
              fr: "He expresses his opinion clearly.",
              en: "He expresses his opinion clearly.",
            },
            literal: {
              fr: "He presses his opinion clearly out.",
              en: "He presses his opinion clearly out.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat sich gut ausgedrückt.",
            v2Token: "hat",
            closingToken: "ausgedrückt",
            natural: {
              fr: "She expressed herself well.",
              en: "She expressed herself well.",
            },
            literal: {
              fr: "She has herself well out-pressed.",
              en: "She has herself well out-pressed.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, wie man sich ausdrückt.",
            v2Token: "ausdrückt",
            closingToken: "",
            natural: {
              fr: "It is important how one expresses oneself.",
              en: "It is important how one expresses oneself.",
            },
            literal: {
              fr: "Important is how one self out-presses.",
              en: "Important is how one self out-presses.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_richten",
    categoryId: "cat_action",
    root: "richten",
    syllables: "rich·ten",
    vowelLengthHint: "SHORT",
    cefr: "B1",
    frequencyRank: 112,
    presentDuStem: "richt",
    presentErForm: "richtet",
    praeteritumIch: "richtete",
    partizipII: "gerichtet",
    auxiliary: "hat",
    phonetics: {
      fr: "RIK-tène",
      en: "RIKH-ten",
    },
    natural: {
      fr: "orienter, aménager",
      en: "To set up / direct",
    },
    literal: {
      fr: "aligner vers une cible",
      en: "To straighten / Direct toward target",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe gerichtet).",
      en: "Aligning things is Präsens; past setup/reports use Perfekt.",
    },
    derivatives: [
      {
        id: "lex_v_einrichten_01",
        rootId: "root_v_richten",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einrichten",
        syllables: "ein·rich·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "richtete",
        partizipII: "eingerichtet",
        cefr: "B1",
        frequencyRank: 813,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-rik-tène",
          en: "EYEN-rikh-ten",
        },
        natural: {
          fr: "aménager, configurer un compte",
          en: "To furnish / set up (account/room)",
        },
        literal: {
          fr: "ein- (aménager) + orienter",
          en: "To direct into place / set up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe eingerichtet).",
          en: 'Furnishing rooms or setting up IT accounts uses Perfekt: "Ich habe das Wlan eingerichtet" ("I set up the Wi-Fi").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er richtet seine neue Wohnung ein.",
            v2Token: "richtet",
            closingToken: "ein",
            natural: {
              fr: "He is furnishing his new apartment.",
              en: "He is furnishing his new apartment.",
            },
            literal: {
              fr: "He directs his new apartment in.",
              en: "He directs his new apartment in.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben das Konto eingerichtet.",
            v2Token: "haben",
            closingToken: "eingerichtet",
            natural: {
              fr: "We set up the account.",
              en: "We set up the account.",
            },
            literal: {
              fr: "We have the account in-directed.",
              en: "We have the account in-directed.",
            },
          },
          nebensatz: {
            germanPlain: "Er hilft mir, während ich das WLAN einrichte.",
            v2Token: "einrichte",
            closingToken: "",
            natural: {
              fr: "He helps me while I set up the Wi-Fi.",
              en: "He helps me while I set up the Wi-Fi.",
            },
            literal: {
              fr: "He helps me while I the Wi-Fi in-direct.",
              en: "He helps me while I the Wi-Fi in-direct.",
            },
          },
        },
      },
      {
        id: "lex_v_berichten_01",
        rootId: "root_v_richten",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "berichten",
        syllables: "be·rich·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "über + Akk / von + Dat",
        praeteritumRoot: "richtete",
        partizipII: "berichtet",
        cefr: "B1",
        frequencyRank: 820,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-rik-tène",
          en: "be-RIKH-ten",
        },
        natural: {
          fr: "faire un rapport, relater",
          en: "To report / give account of",
        },
        literal: {
          fr: "be- (faire un rapport) + orienter",
          en: "To direct report onto object",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe berichtet).",
          en: 'Reporting news uses Perfekt: "Er hat vom Unfall berichtet" ("He reported on the accident").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Zeitung berichtet über die Wahl.",
            v2Token: "berichtet",
            closingToken: "",
            natural: {
              fr: "The newspaper is reporting on the election.",
              en: "The newspaper is reporting on the election.",
            },
            literal: {
              fr: "The newspaper reports over the election.",
              en: "The newspaper reports over the election.",
            },
          },
          perfekt: {
            germanPlain: "Er hat vom Urlaub berichtet.",
            v2Token: "hat",
            closingToken: "berichtet",
            natural: {
              fr: "He reported on his vacation.",
              en: "He reported on his vacation.",
            },
            literal: {
              fr: "He has of-the vacation reported.",
              en: "He has of-the vacation reported.",
            },
          },
          nebensatz: {
            germanPlain: "Ich höre zu, während er darüber berichtet.",
            v2Token: "berichtet",
            closingToken: "",
            natural: {
              fr: "I listen while he reports on it.",
              en: "I listen while he reports on it.",
            },
            literal: {
              fr: "I listen to while he about-it reports.",
              en: "I listen to while he about-it reports.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schalten",
    categoryId: "cat_action",
    root: "schalten",
    syllables: "schal·ten",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 124,
    presentDuStem: "schalt",
    presentErForm: "schaltet",
    praeteritumIch: "schaltete",
    partizipII: "geschaltet",
    auxiliary: "hat",
    phonetics: {
      fr: "CHAL-tène",
      en: "SHAHL-ten",
    },
    natural: {
      fr: "commuter, passer une vitesse",
      en: "To switch / shift",
    },
    literal: {
      fr: "actionner un circuit",
      en: "To switch electrical state or shift gear",
    },
    spokenTense: "Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (auxiliaire hat, participe geschaltet).",
      en: 'Switching appliances or gear uses Perfekt: "Ich habe das Gerät eingeschaltet" ("I switched on the device").',
    },
    derivatives: [
      {
        id: "lex_v_einschalten_01",
        rootId: "root_v_schalten",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einschalten",
        syllables: "ein·schal·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schaltete",
        partizipII: "eingeschaltet",
        cefr: "B1",
        frequencyRank: 771,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-chal-tène",
          en: "EYEN-shahl-ten",
        },
        natural: {
          fr: "allumer, mettre sous tension",
          en: "To switch on / turn on",
        },
        literal: {
          fr: "ein- (allumer) + commuter",
          en: "To switch into ON state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe eingeschaltet).",
          en: 'Turning on tech uses Perfekt: "Hast du den Radio eingeschaltet?" ("Did you turn on the radio?").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaltet den Computer ein.",
            v2Token: "schaltet",
            closingToken: "ein",
            natural: {
              fr: "He switches on the computer.",
              en: "He switches on the computer.",
            },
            literal: {
              fr: "He switches the computer in.",
              en: "He switches the computer in.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Lampe eingeschaltet.",
            v2Token: "habe",
            closingToken: "eingeschaltet",
            natural: {
              fr: "I turned on the lamp.",
              en: "I turned on the lamp.",
            },
            literal: {
              fr: "I have the lamp in-switched.",
              en: "I have the lamp in-switched.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist dunkel, weshalb er das Licht einschaltet.",
            v2Token: "einschaltet",
            closingToken: "",
            natural: {
              fr: "It is dark, which is why he turns on the light.",
              en: "It is dark, which is why he turns on the light.",
            },
            literal: {
              fr: "It is dark which-is-why he the light in-switches.",
              en: "It is dark which-is-why he the light in-switches.",
            },
          },
        },
      },
      {
        id: "lex_v_ausschalten_01",
        rootId: "root_v_schalten",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausschalten",
        syllables: "aus·schal·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schaltete",
        partizipII: "ausgeschaltet",
        cefr: "B1",
        frequencyRank: 778,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-chal-tène",
          en: "OWS-shahl-ten",
        },
        natural: {
          fr: "éteindre, couper",
          en: "To switch off / turn off",
        },
        literal: {
          fr: "aus- (éteindre) + commuter",
          en: "To switch out into OFF state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe ausgeschaltet).",
          en: 'Turning off tech uses Perfekt: "Ich habe den Motor ausgeschaltet" ("I turned off the engine").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaltet das Handy vor dem Flug aus.",
            v2Token: "schaltet",
            closingToken: "aus",
            natural: {
              fr: "He turns off his phone before the flight.",
              en: "He turns off his phone before the flight.",
            },
            literal: {
              fr: "He switches the phone before the flight out.",
              en: "He switches the phone before the flight out.",
            },
          },
          perfekt: {
            germanPlain: "Hast du den Fernseher ausgeschaltet?",
            v2Token: "hat",
            closingToken: "ausgeschaltet",
            natural: {
              fr: "Did you turn off the TV?",
              en: "Did you turn off the TV?",
            },
            literal: {
              fr: "Have you the TV out-switched?",
              en: "Have you the TV out-switched?",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, das Gerät auszuschalten.",
            v2Token: "auszuschalten",
            closingToken: "",
            natural: {
              fr: "Don't forget to turn off the device.",
              en: "Don't forget to turn off the device.",
            },
            literal: {
              fr: "Forget not the device out-to-switch.",
              en: "Forget not the device out-to-switch.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_drucken",
    categoryId: "cat_action",
    root: "drucken",
    syllables: "dru·cken",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 130,
    presentDuStem: "druck",
    presentErForm: "druckt",
    praeteritumIch: "druckte",
    partizipII: "gedruckt",
    auxiliary: "hat",
    phonetics: {
      fr: "DROU-keun",
      en: "DROO-ken",
    },
    natural: {
      fr: "imprimer (sans tréma)",
      en: "To print",
    },
    literal: {
      fr: "imprimer sur papier",
      en: "To print onto paper",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gedruckt).",
      en: "Spoken German uses Perfekt: 'Ich habe das Formular ausgedruckt' ('I printed out the form').",
    },
    derivatives: [
      {
        id: "lex_v_ausdrucken_01",
        rootId: "root_v_drucken",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausdrucken",
        syllables: "aus·dru·cken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "druckte",
        partizipII: "ausgedruckt",
        cefr: "B1",
        frequencyRank: 855,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-drouk-kène",
          en: "OWS-drook-ken",
        },
        natural: {
          fr: "imprimer sur papier",
          en: "To print out",
        },
        literal: {
          fr: "aus- (imprimer sur papier) + imprimer",
          en: "To print out onto paper",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe ausgedruckt).",
          en: 'Printing documents uses Perfekt: "Ich habe das Ticket ausgedruckt" ("I printed the ticket").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er druckt den Vertrag aus.",
            v2Token: "druckt",
            closingToken: "aus",
            natural: {
              fr: "He prints out the contract.",
              en: "He prints out the contract.",
            },
            literal: {
              fr: "He prints the contract out.",
              en: "He prints the contract out.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Tickets ausgedruckt.",
            v2Token: "habe",
            closingToken: "ausgedruckt",
            natural: {
              fr: "I printed out the tickets.",
              en: "I printed out the tickets.",
            },
            literal: {
              fr: "I have the tickets out-printed.",
              en: "I have the tickets out-printed.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis er die Seiten ausdruckt.",
            v2Token: "ausdruckt",
            closingToken: "",
            natural: {
              fr: "Wait until he prints out the pages.",
              en: "Wait until he prints out the pages.",
            },
            literal: {
              fr: "Wait until he the pages out-prints.",
              en: "Wait until he the pages out-prints.",
            },
          },
        },
      },
    ],
  },
];
