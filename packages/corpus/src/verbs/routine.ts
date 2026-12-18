import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_ROUTINE: VerbRoot[] = [
  {
    id: "root_v_brauchen",
    categoryId: "cat_routine",
    root: "brauchen",
    syllables: "brau·chen",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A1",
    frequencyRank: 30,
    presentDuStem: "brauch",
    presentErForm: "braucht",
    praeteritumIch: "brauchte",
    partizipII: "gebraucht",
    auxiliary: "hat",
    phonetics: {
      fr: "BROU-kène",
      en: "BROW-khen",
    },
    natural: {
      fr: "avoir besoin de",
      en: "To need",
    },
    literal: {
      fr: "nécessiter",
      en: "To need / Require something",
    },
    spokenTense: "Präsens (Present Tense)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) (auxiliaire hat, participe gebraucht).",
      en: "Needing items is spoken in Präsens (Present Tense): 'Ich brauche Hilfe' ('I need help').",
    },
    derivatives: [
      {
        id: "lex_v_verbrauchen_01",
        rootId: "root_v_brauchen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verbrauchen",
        syllables: "ver·brau·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "brauchte",
        partizipII: "verbraucht",
        cefr: "B1",
        frequencyRank: 673,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-BROU-kène",
          en: "fehr-BROW-khen",
        },
        natural: {
          fr: "consommer, épuiser",
          en: "To consume / use up",
        },
        literal: {
          fr: "ver- (consommer) + avoir besoin de",
          en: "To need away into consumption",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verbraucht).",
          en: "Consuming energy or resources uses Perfekt (Present Perfect): 'Das Auto hat viel Benzin verbraucht' ('The car consumed a lot of petrol').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Auto verbraucht wenig Strom.",
            v2Token: "verbraucht",
            closingToken: "",
            natural: {
              fr: "The car consumes little electricity.",
              en: "The car consumes little electricity.",
            },
            literal: {
              fr: "The car consumes little power.",
              en: "The car consumes little power.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben alle Reserven verbraucht.",
            v2Token: "haben",
            closingToken: "verbraucht",
            natural: {
              fr: "We used up all reserves.",
              en: "We used up all reserves.",
            },
            literal: {
              fr: "We have all reserves consumed.",
              en: "We have all reserves consumed.",
            },
          },
          nebensatz: {
            germanPlain: "Er schaut, wie viel Wasser er verbraucht.",
            v2Token: "verbraucht",
            closingToken: "",
            natural: {
              fr: "He checks how much water he consumes.",
              en: "He checks how much water he consumes.",
            },
            literal: {
              fr: "He looks how much water he consumes.",
              en: "He looks how much water he consumes.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_essen",
    categoryId: "cat_routine",
    root: "essen",
    syllables: "es·sen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 38,
    presentDuStem: "iss",
    presentErForm: "isst",
    praeteritumIch: "aß",
    partizipII: "gegessen",
    auxiliary: "hat",
    phonetics: {
      fr: "ES-sène",
      en: "ES-sen",
    },
    natural: {
      fr: "manger",
      en: "To eat",
    },
    literal: {
      fr: "prendre un repas",
      en: "To eat / Consume food",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gegessen).",
      en: "Eating now is **Präsens (Present Tense)** ('Was isst du?' : 'What are you eating?'); past eating uses **Perfekt (Present Perfect)** ('Ich habe gegessen' : 'I ate').",
    },
    derivatives: [
      {
        id: "lex_v_aufessen_01",
        rootId: "root_v_essen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufessen",
        syllables: "auf·es·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "aß",
        partizipII: "aufgegessen",
        cefr: "B1",
        frequencyRank: 694,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-es-sène",
          en: "OWF-es-sen",
        },
        natural: {
          fr: "finir son assiette",
          en: "To eat up / finish food",
        },
        literal: {
          fr: "auf- (finir son assiette) + manger",
          en: "To eat up completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe aufgegessen).",
          en: "Finishing your plate uses **Perfekt (Present Perfect)**: 'Er hat alles aufgegessen' ('He ate everything up').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er isst den Teller auf.",
            v2Token: "isst",
            closingToken: "auf",
            natural: {
              fr: "He finishes his plate.",
              en: "He finishes his plate.",
            },
            literal: {
              fr: "He eats the plate up.",
              en: "He eats the plate up.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat die Suppe aufgegessen.",
            v2Token: "hat",
            closingToken: "aufgegessen",
            natural: {
              fr: "She ate up the soup.",
              en: "She ate up the soup.",
            },
            literal: {
              fr: "She has the soup up-eaten.",
              en: "She has the soup up-eaten.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du alles aufisst.",
            v2Token: "aufisst",
            closingToken: "",
            natural: {
              fr: "Good that you are eating everything up.",
              en: "Good that you are eating everything up.",
            },
            literal: {
              fr: "Good that you all up-eat.",
              en: "Good that you all up-eat.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_zeigen",
    categoryId: "cat_routine",
    root: "zeigen",
    syllables: "zei·gen",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A1",
    frequencyRank: 42,
    presentDuStem: "zeig",
    presentErForm: "zeigt",
    praeteritumIch: "zeigte",
    partizipII: "gezeigt",
    auxiliary: "hat",
    phonetics: {
      fr: "TZAÏE-gène",
      en: "TSEYE-gen",
    },
    natural: {
      fr: "montrer",
      en: "To show",
    },
    literal: {
      fr: "rendre visible",
      en: "To show / Point out visually",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gezeigt).",
      en: "Showing something right now is **Präsens (Present Tense)** ('Ich zeige dir das Foto' : 'I'll show you the photo'); past showing uses **Perfekt (Present Perfect)**.",
    },
    derivatives: [
      {
        id: "lex_v_anzeigen_01",
        rootId: "root_v_zeigen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anzeigen",
        syllables: "an·zei·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "zeigte",
        partizipII: "angezeigt",
        cefr: "B1",
        frequencyRank: 680,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-tzaïe-gène",
          en: "AHN-tseye-gen",
        },
        natural: {
          fr: "afficher, signaler à la police",
          en: "To display / report",
        },
        literal: {
          fr: "an- (afficher) + montrer",
          en: "To show at / onto screen",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe angezeigt).",
          en: "Displaying data on screens or reporting to police uses Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Display zeigt den Fehler an.",
            v2Token: "zeigt",
            closingToken: "an",
            natural: {
              fr: "The display indicates the error.",
              en: "The display indicates the error.",
            },
            literal: {
              fr: "The display shows the error at.",
              en: "The display shows the error at.",
            },
          },
          perfekt: {
            germanPlain: "Er hat den Diebstahl angezeigt.",
            v2Token: "hat",
            closingToken: "angezeigt",
            natural: {
              fr: "He reported the theft.",
              en: "He reported the theft.",
            },
            literal: {
              fr: "He has the theft at-shown [reported].",
              en: "He has the theft at-shown [reported].",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, was der Bildschirm anzeigt.",
            v2Token: "anzeigt",
            closingToken: "",
            natural: {
              fr: "It is important what the screen displays.",
              en: "It is important what the screen displays.",
            },
            literal: {
              fr: "Important is what the screen at-shows.",
              en: "Important is what the screen at-shows.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_trinken",
    categoryId: "cat_routine",
    root: "trinken",
    syllables: "trin·ken",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 45,
    presentDuStem: "trink",
    presentErForm: "trinkt",
    praeteritumIch: "trank",
    partizipII: "getrunken",
    auxiliary: "hat",
    phonetics: {
      fr: "TRINN-kène",
      en: "TRIN-ken",
    },
    natural: {
      fr: "boire",
      en: "To drink",
    },
    literal: {
      fr: "avaler un liquide",
      en: "To drink / Consume liquid",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe getrunken).",
      en: "Drinking is **Präsens (Present Tense)** ('Trinkst du Wasser?' : 'Do you drink water?'); past drinking uses **Perfekt (Present Perfect)** ('Er hat Kaffee getrunken' : 'He drank coffee').",
    },
    derivatives: [
      {
        id: "lex_v_austrinken_01",
        rootId: "root_v_trinken",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "austrinken",
        syllables: "aus·trin·ken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "trank",
        partizipII: "ausgetrunken",
        cefr: "B1",
        frequencyRank: 701,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-trinn-kène",
          en: "OWS-trin-ken",
        },
        natural: {
          fr: "boire jusqu'au bout",
          en: "To drink up / finish drink",
        },
        literal: {
          fr: "aus- (boire jusqu'au bout) + boire",
          en: "To drink out completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe ausgetrunken).",
          en: "Finishing a glass uses **Perfekt (Present Perfect)**: 'Ich habe das Glas ausgetrunken' ('I drank up the glass').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er trinkt sein Glas aus.",
            v2Token: "trinkt",
            closingToken: "aus",
            natural: {
              fr: "He drinks up his glass.",
              en: "He drinks up his glass.",
            },
            literal: {
              fr: "He drinks his glass out.",
              en: "He drinks his glass out.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat den Saft ausgetrunken.",
            v2Token: "hat",
            closingToken: "ausgetrunken",
            natural: {
              fr: "She drank up the juice.",
              en: "She drank up the juice.",
            },
            literal: {
              fr: "She has the juice out-drunk.",
              en: "She has the juice out-drunk.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis ich den Kaffee austrinke.",
            v2Token: "austrinke",
            closingToken: "",
            natural: {
              fr: "Wait until I finish my coffee.",
              en: "Wait until I finish my coffee.",
            },
            literal: {
              fr: "Wait until I the coffee out-drink.",
              en: "Wait until I the coffee out-drink.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_spielen",
    categoryId: "cat_routine",
    root: "spielen",
    syllables: "spie·len",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 49,
    presentDuStem: "spiel",
    presentErForm: "spielt",
    praeteritumIch: "spielte",
    partizipII: "gespielt",
    auxiliary: "hat",
    phonetics: {
      fr: "CHPI-lène",
      en: "SHPEE-len",
    },
    natural: {
      fr: "jouer",
      en: "To play",
    },
    literal: {
      fr: "pratiquer un jeu/instrument",
      en: "To play / Engage in game or music",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gespielt).",
      en: "Playing sports/music is **Präsens (Present Tense)** ('Er spielt Fußball' : 'He plays football'); past play uses **Perfekt (Present Perfect)** ('Wir haben gespielt' : 'We played').",
    },
    derivatives: [
      {
        id: "lex_v_mitspielen_01",
        rootId: "root_v_spielen",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitspielen",
        syllables: "mit·spie·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "bei + Dat",
        praeteritumRoot: "spielte",
        partizipII: "mitgespielt",
        cefr: "B1",
        frequencyRank: 687,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-chpi-lène",
          en: "MIT-shpee-len",
        },
        natural: {
          fr: "participer au jeu",
          en: "To play along / join game",
        },
        literal: {
          fr: "mit- (participer au jeu) + jouer",
          en: "To play with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe mitgespielt).",
          en: "Joining a game uses Perfekt (Present Perfect): 'Er hat im Spiel mitgespielt' ('He played along in the match').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er spielt im Team mit.",
            v2Token: "spielt",
            closingToken: "mit",
            natural: {
              fr: "He plays along in the team.",
              en: "He plays along in the team.",
            },
            literal: {
              fr: "He plays in-the team with.",
              en: "He plays in-the team with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat gestern mitgespielt.",
            v2Token: "hat",
            closingToken: "mitgespielt",
            natural: {
              fr: "She played along yesterday.",
              en: "She played along yesterday.",
            },
            literal: {
              fr: "She has yesterday with-played.",
              en: "She has yesterday with-played.",
            },
          },
          nebensatz: {
            germanPlain: "Frag ihn, ob er mitspielen möchte.",
            v2Token: "mitspielen",
            closingToken: "",
            natural: {
              fr: "Ask him if he wants to play along.",
              en: "Ask him if he wants to play along.",
            },
            literal: {
              fr: "Ask him if he with-play wants.",
              en: "Ask him if he with-play wants.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_warten",
    categoryId: "cat_routine",
    root: "warten",
    syllables: "war·ten",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 54,
    presentDuStem: "wart",
    presentErForm: "wartet",
    praeteritumIch: "wartete",
    partizipII: "gewartet",
    auxiliary: "hat",
    phonetics: {
      fr: "VAR-tène",
      en: "VAHR-ten",
    },
    natural: {
      fr: "attendre",
      en: "To wait",
    },
    literal: {
      fr: "patienter sur place",
      en: "To wait / Remain in place until an event occurs",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gewartet).",
      en: "Waiting right now is Präsens (Present Tense) ('Ich warte auf den Bus' : 'I am waiting for the bus'); past waiting uses Perfekt (Present Perfect) ('Er hat lange gewartet' : 'He waited for a long time').",
    },
    derivatives: [
      {
        id: "lex_v_abwarten_01",
        rootId: "root_v_warten",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abwarten",
        syllables: "ab·war·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "wartete",
        partizipII: "abgewartet",
        cefr: "B1",
        frequencyRank: 638,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-var-tène",
          en: "AHP-vahr-ten",
        },
        natural: {
          fr: "attendre de voir",
          en: "To wait out / see",
        },
        literal: {
          fr: "ab- (attendre de voir) + attendre",
          en: "To wait off / wait out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe abgewartet).",
          en: "Waiting out a result is spoken in Präsens (Present Tense): 'Wir müssen abwarten' ('We have to wait and see').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er wartet das Ergebnis ab.",
            v2Token: "wartet",
            closingToken: "ab",
            natural: {
              fr: "He waits for the result.",
              en: "He waits for the result.",
            },
            literal: {
              fr: "He waits the result off.",
              en: "He waits the result off.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Ende abgewartet.",
            v2Token: "haben",
            closingToken: "abgewartet",
            natural: {
              fr: "They waited until the end.",
              en: "They waited until the end.",
            },
            literal: {
              fr: "They have the end off-waited.",
              en: "They have the end off-waited.",
            },
          },
          nebensatz: {
            germanPlain: "Wir sehen, wenn wir abwarten.",
            v2Token: "abwarten",
            closingToken: "",
            natural: {
              fr: "We will see if we wait it out.",
              en: "We will see if we wait it out.",
            },
            literal: {
              fr: "We see when we off-wait.",
              en: "We see when we off-wait.",
            },
          },
        },
      },
      {
        id: "lex_v_erwarten_01",
        rootId: "root_v_warten",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "erwarten",
        syllables: "er·war·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "wartete",
        partizipII: "erwartet",
        cefr: "B1",
        frequencyRank: 645,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-VAR-tène",
          en: "ehr-VAHR-ten",
        },
        natural: {
          fr: "s'attendre à, attendre qqn",
          en: "To expect / await",
        },
        literal: {
          fr: "er- (s'attendre à) + attendre",
          en: "To wait out with expectation",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe erwartet).",
          en: "Expecting someone/something uses Präsens (Present Tense): 'Ich erwarte deinen Anruf' ('I expect your call').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie erwartet ein Paket.",
            v2Token: "erwartet",
            closingToken: "",
            natural: {
              fr: "She is expecting a package.",
              en: "She is expecting a package.",
            },
            literal: {
              fr: "She expects a package.",
              en: "She expects a package.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mehr Gäste erwartet.",
            v2Token: "hat",
            closingToken: "erwartet",
            natural: {
              fr: "He expected more guests.",
              en: "He expected more guests.",
            },
            literal: {
              fr: "He has more guests expected.",
              en: "He has more guests expected.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, was du von mir erwartest.",
            v2Token: "erwartest",
            closingToken: "",
            natural: {
              fr: "I know what you expect from me.",
              en: "I know what you expect from me.",
            },
            literal: {
              fr: "I know what you from me expect.",
              en: "I know what you from me expect.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schlafen",
    categoryId: "cat_routine",
    root: "schlafen",
    syllables: "schla·fen",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 57,
    presentDuStem: "schläf",
    presentErForm: "schläft",
    praeteritumIch: "schlief",
    partizipII: "geschlafen",
    auxiliary: "hat",
    phonetics: {
      fr: "CHLA-fène",
      en: "SHLAH-fen",
    },
    natural: {
      fr: "dormir",
      en: "To sleep",
    },
    literal: {
      fr: "être en sommeil",
      en: "To sleep / Rest body and mind in sleep",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe geschlafen).",
      en: "Sleeping is **Präsens (Present Tense)** ('Er schläft gut' : 'He sleeps well'); past sleep uses **Perfekt (Present Perfect)** ('Ich habe gut geschlafen' : 'I slept well').",
    },
    derivatives: [
      {
        id: "lex_v_einschlafen_01",
        rootId: "root_v_schlafen",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einschlafen",
        syllables: "ein·schla·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "Akkusativ",
        praeteritumRoot: "schlief",
        partizipII: "eingeschlafen",
        cefr: "A1",
        frequencyRank: 708,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-chla-fène",
          en: "EYEN-shlah-fen",
        },
        natural: {
          fr: "s'endormir",
          en: "To fall asleep",
        },
        literal: {
          fr: "ein- (s'endormir) + dormir",
          en: "To sleep into state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe eingeschlafen).",
          en: "Falling asleep in daily German uses **Perfekt (Present Perfect)**: 'Das Baby ist schnell eingeschlafen' ('The baby fell asleep quickly').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schläft um 22 Uhr ein.",
            v2Token: "schläft",
            closingToken: "ein",
            natural: {
              fr: "He falls asleep at 10 PM.",
              en: "He falls asleep at 10 PM.",
            },
            literal: {
              fr: "He sleeps at 22 o'clock in.",
              en: "He sleeps at 22 o'clock in.",
            },
          },
          perfekt: {
            germanPlain: "Das Kind ist sofort eingeschlafen.",
            v2Token: "ist",
            closingToken: "eingeschlafen",
            natural: {
              fr: "The child fell asleep immediately.",
              en: "The child fell asleep immediately.",
            },
            literal: {
              fr: "The child is immediately in-slept.",
              en: "The child is immediately in-slept.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn das Baby einschläft.",
            v2Token: "einschläft",
            closingToken: "",
            natural: {
              fr: "I am happy when the baby falls asleep.",
              en: "I am happy when the baby falls asleep.",
            },
            literal: {
              fr: "I am happy when the baby in-sleeps.",
              en: "I am happy when the baby in-sleeps.",
            },
          },
        },
      },
      {
        id: "lex_v_ausschlafen_01",
        rootId: "root_v_schlafen",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausschlafen",
        syllables: "aus·schla·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "Akkusativ",
        praeteritumRoot: "schlief",
        partizipII: "ausgeschlafen",
        cefr: "A1",
        frequencyRank: 715,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-chla-fène",
          en: "OWS-shlah-fen",
        },
        natural: {
          fr: "faire la grasse matinée",
          en: "To sleep in / get full sleep",
        },
        literal: {
          fr: "aus- (faire la grasse matinée) + dormir",
          en: "To sleep out completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe ausgeschlafen).",
          en: "Sleeping in on weekends uses **Perfekt (Present Perfect)**: 'Am Sonntag habe ich lange ausgeschlafen' ('On Sunday I slept in for a long time').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Am Wochenende schläft er aus.",
            v2Token: "schläft",
            closingToken: "aus",
            natural: {
              fr: "On the weekend he sleeps in.",
              en: "On the weekend he sleeps in.",
            },
            literal: {
              fr: "On-the weekend sleeps he out.",
              en: "On-the weekend sleeps he out.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe heute ausgeschlafen.",
            v2Token: "habe",
            closingToken: "ausgeschlafen",
            natural: {
              fr: "I slept in today.",
              en: "I slept in today.",
            },
            literal: {
              fr: "I have today out-slept.",
              en: "I have today out-slept.",
            },
          },
          nebensatz: {
            germanPlain: "Schön, wenn man am Sonntag ausschläft.",
            v2Token: "ausschläft",
            closingToken: "",
            natural: {
              fr: "Nice when one sleeps in on Sunday.",
              en: "Nice when one sleeps in on Sunday.",
            },
            literal: {
              fr: "Nice when one on-the Sunday out-sleeps.",
              en: "Nice when one on-the Sunday out-sleeps.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_passen",
    categoryId: "cat_routine",
    root: "passen",
    syllables: "pas·sen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 61,
    presentDuStem: "pass",
    presentErForm: "passt",
    praeteritumIch: "passte",
    partizipII: "gepasst",
    auxiliary: "hat",
    phonetics: {
      fr: "PAS-sène",
      en: "PAHS-sen",
    },
    natural: {
      fr: "convenir, aller (taille)",
      en: "To fit / suit",
    },
    literal: {
      fr: "s'emboîter exactement",
      en: "To fit / Be suitable in size or time",
    },
    spokenTense: "Präsens (Present Tense)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) (auxiliaire hat, participe gepasst).",
      en: "Suitability is predominantly spoken in Präsens (Present Tense): 'Das passt mir gut' ('That suits me well').",
    },
    derivatives: [
      {
        id: "lex_v_anpassen_01",
        rootId: "root_v_passen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anpassen",
        syllables: "an·pas·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + an + Akk",
        praeteritumRoot: "passte",
        partizipII: "angepasst",
        cefr: "B1",
        frequencyRank: 624,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-pas-sène",
          en: "AHN-pahs-sen",
        },
        natural: {
          fr: "adapter, ajuster",
          en: "To adapt / customize",
        },
        literal: {
          fr: "an- (adapter) + convenir",
          en: "To fit at / onto target",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angepasst).",
          en: "Adapting to new situations uses Perfekt (Present Perfect): 'Er hat sich schnell angepasst' ('He adapted quickly').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er passt die Größe an.",
            v2Token: "passt",
            closingToken: "an",
            natural: {
              fr: "He adjusts the size.",
              en: "He adjusts the size.",
            },
            literal: {
              fr: "He fits the size at.",
              en: "He fits the size at.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat sich dem Klima angepasst.",
            v2Token: "hat",
            closingToken: "angepasst",
            natural: {
              fr: "She adapted to the climate.",
              en: "She adapted to the climate.",
            },
            literal: {
              fr: "She has to-the climate at-fitted.",
              en: "She has to-the climate at-fitted.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass man sich anpasst.",
            v2Token: "anpasst",
            closingToken: "",
            natural: {
              fr: "It is important that one adapts.",
              en: "It is important that one adapts.",
            },
            literal: {
              fr: "Important is that one oneself at-fits.",
              en: "Important is that one oneself at-fits.",
            },
          },
        },
      },
      {
        id: "lex_v_aufpassen_01",
        rootId: "root_v_passen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufpassen",
        syllables: "auf·pas·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "auf + Akk",
        praeteritumRoot: "passte",
        partizipII: "aufgepasst",
        cefr: "B1",
        frequencyRank: 631,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-pas-sène",
          en: "OWF-pahs-sen",
        },
        natural: {
          fr: "faire attention",
          en: "To pay attention / watch out",
        },
        literal: {
          fr: "auf- (faire attention) + convenir",
          en: "To fit eyes up / watch out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe aufgepasst).",
          en: "Paying attention uses Präsens (Present Tense): 'Pass auf!' ('Watch out!') or Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er passt auf die Kinder auf.",
            v2Token: "passt",
            closingToken: "auf",
            natural: {
              fr: "He watches the children.",
              en: "He watches the children.",
            },
            literal: {
              fr: "He fits on the children up.",
              en: "He fits on the children up.",
            },
          },
          perfekt: {
            germanPlain: "Hast du gut aufgepasst?",
            v2Token: "hat",
            closingToken: "aufgepasst",
            natural: {
              fr: "Did you pay close attention?",
              en: "Did you pay close attention?",
            },
            literal: {
              fr: "Have you well up-fitted?",
              en: "Have you well up-fitted?",
            },
          },
          nebensatz: {
            germanPlain: "Ich bitte dich, dass du gut aufpasst.",
            v2Token: "aufpasst",
            closingToken: "",
            natural: {
              fr: "I ask you to pay close attention.",
              en: "I ask you to pay close attention.",
            },
            literal: {
              fr: "I ask you that you well up-fit.",
              en: "I ask you that you well up-fit.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schliessen",
    categoryId: "cat_routine",
    root: "schließen",
    syllables: "schlie·ßen",
    vowelLengthHint: "LONG",
    cefr: "A2",
    frequencyRank: 66,
    presentDuStem: "schließ",
    presentErForm: "schließt",
    praeteritumIch: "schloss",
    partizipII: "geschlossen",
    auxiliary: "hat",
    phonetics: {
      fr: "CHLIS-sène",
      en: "SHLEES-sen",
    },
    natural: {
      fr: "fermer, conclure",
      en: "To close / conclude",
    },
    literal: {
      fr: "verrouiller / clore",
      en: "To close / Fasten shut",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe geschlossen).",
      en: "Closing doors or contracts uses Perfekt (Present Perfect): 'Er hat die Tür geschlossen' ('He closed the door').",
    },
    derivatives: [
      {
        id: "lex_v_abschliessen_01",
        rootId: "root_v_schliessen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abschließen",
        syllables: "ab·schlie·ßen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schloss",
        partizipII: "abgeschlossen",
        cefr: "B1",
        frequencyRank: 582,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-chlis-sène",
          en: "AHP-shlees-sen",
        },
        natural: {
          fr: "verrouiller, clôturer, souscrire",
          en: "To lock / complete",
        },
        literal: {
          fr: "ab- (verrouiller) + fermer",
          en: "To close off / lock",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe abgeschlossen).",
          en: "Locking doors or completing studies uses Perfekt (Present Perfect): 'Ich habe die Tür abgeschlossen' ('I locked the door').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schließt die Tür ab.",
            v2Token: "schließt",
            closingToken: "ab",
            natural: {
              fr: "He locks the door.",
              en: "He locks the door.",
            },
            literal: {
              fr: "He closes the door off.",
              en: "He closes the door off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat ihr Studium abgeschlossen.",
            v2Token: "hat",
            closingToken: "abgeschlossen",
            natural: {
              fr: "She completed her studies.",
              en: "She completed her studies.",
            },
            literal: {
              fr: "She has her studies off-closed.",
              en: "She has her studies off-closed.",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, dass du die Tür abschließt.",
            v2Token: "abschließt",
            closingToken: "",
            natural: {
              fr: "Don't forget to lock the door.",
              en: "Don't forget to lock the door.",
            },
            literal: {
              fr: "Forget not that you the door off-close.",
              en: "Forget not that you the door off-close.",
            },
          },
        },
      },
      {
        id: "lex_v_beschliessen_01",
        rootId: "root_v_schliessen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "beschließen",
        syllables: "be·schlie·ßen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / + zu Inf",
        praeteritumRoot: "schloss",
        partizipII: "beschlossen",
        cefr: "B1",
        frequencyRank: 589,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-chlis-sène",
          en: "be-SHLEES-sen",
        },
        natural: {
          fr: "décider formellement",
          en: "To decide / resolve",
        },
        literal: {
          fr: "be- (décider formellement) + fermer",
          en: "To close firmly upon a decision",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe beschlossen).",
          en: "Deciding plans uses Perfekt (Present Perfect): 'Wir haben beschlossen zu gehen' ('We decided to leave').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Rat beschließt ein neues Gesetz.",
            v2Token: "beschließt",
            closingToken: "",
            natural: {
              fr: "The council decides a new law.",
              en: "The council decides a new law.",
            },
            literal: {
              fr: "The council decides a new law.",
              en: "The council decides a new law.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben gemeinsam beschlossen zu reisen.",
            v2Token: "haben",
            closingToken: "beschlossen",
            natural: {
              fr: "We decided together to travel.",
              en: "We decided together to travel.",
            },
            literal: {
              fr: "We have together decided to travel.",
              en: "We have together decided to travel.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, was ihr beschließt.",
            v2Token: "beschließt",
            closingToken: "",
            natural: {
              fr: "I am happy with what you decide.",
              en: "I am happy with what you decide.",
            },
            literal: {
              fr: "I am happy what you decide.",
              en: "I am happy what you decide.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_binden",
    categoryId: "cat_routine",
    root: "binden",
    syllables: "bin·den",
    vowelLengthHint: "SHORT",
    cefr: "B1",
    frequencyRank: 121,
    presentDuStem: "bind",
    presentErForm: "bindet",
    praeteritumIch: "band",
    partizipII: "gebunden",
    auxiliary: "hat",
    phonetics: {
      fr: "BINN-dène",
      en: "BIN-den",
    },
    natural: {
      fr: "lier, attacher",
      en: "To bind / tie",
    },
    literal: {
      fr: "nouer ensemble",
      en: "To bind / Tie together with rope or string",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gebunden).",
      en: "Tying shoes or packages uses Perfekt (Present Perfect): 'Ich habe meine Schuhe gebunden' ('I tied my shoes').",
    },
    derivatives: [
      {
        id: "lex_v_verbinden_01",
        rootId: "root_v_binden",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verbinden",
        syllables: "ver·bin·den",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + mit + Dat",
        praeteritumRoot: "band",
        partizipII: "verbunden",
        cefr: "B1",
        frequencyRank: 561,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-BINN-dène",
          en: "fehr-BIN-den",
        },
        natural: {
          fr: "relier, connecter",
          en: "To connect / combine",
        },
        literal: {
          fr: "ver- (relier) + lier",
          en: "To bind together into one",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verbunden).",
          en: "Connecting calls or cities uses Perfekt (Present Perfect): 'Die Brücke hat zwei Städte verbunden' ('The bridge connected two cities').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Straße verbindet die Orte.",
            v2Token: "verbindet",
            closingToken: "",
            natural: {
              fr: "The road connects the towns.",
              en: "The road connects the towns.",
            },
            literal: {
              fr: "The road connects the places.",
              en: "The road connects the places.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Geräte verbunden.",
            v2Token: "habe",
            closingToken: "verbunden",
            natural: {
              fr: "I connected the devices.",
              en: "I connected the devices.",
            },
            literal: {
              fr: "I have the devices connected.",
              en: "I have the devices connected.",
            },
          },
          nebensatz: {
            germanPlain: "Er zeigt, wie man die Kabel verbindet.",
            v2Token: "verbindet",
            closingToken: "",
            natural: {
              fr: "He shows how to connect the cables.",
              en: "He shows how to connect the cables.",
            },
            literal: {
              fr: "He shows how one the cables connects.",
              en: "He shows how one the cables connects.",
            },
          },
        },
      },
    ],
  },
];
