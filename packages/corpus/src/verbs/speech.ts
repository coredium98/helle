import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_SPEECH: VerbRoot[] = [
  {
    id: "root_v_wissen",
    categoryId: "cat_speech",
    root: "wissen",
    syllables: "wis·sen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 15,
    presentDuStem: "weiß",
    presentErForm: "weiß",
    praeteritumIch: "wusste",
    partizipII: "gewusst",
    auxiliary: "hat",
    phonetics: {
      fr: "VIS-sène",
      en: "VIS-sen",
    },
    natural: {
      fr: "savoir (un fait)",
      en: "To know (facts)",
    },
    literal: {
      fr: "détenir une information",
      en: "To know factual information",
    },
    spokenTense: "Präsens (Present Tense) & Präteritum (Simple Past)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Präteritum (Simple Past) (auxiliaire hat, participe gewusst).",
      en: "Factual knowledge is spoken in Präsens (Present Tense) ('Ich weiß das' : 'I know that') or Präteritum (Simple Past) ('Ich wusste das nicht' : 'I didn't know that').",
    },
    derivatives: [
      {
        id: "lex_v_mitwissen_01",
        rootId: "root_v_wissen",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitwissen",
        syllables: "mit·wis·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "von + Dat",
        praeteritumRoot: "wusste",
        partizipII: "mitgewusst",
        cefr: "B1",
        frequencyRank: 652,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-vis-sène",
          en: "MIT-vis-sen",
        },
        natural: {
          fr: "être au courant d'un secret",
          en: "To be aware of / share knowledge",
        },
        literal: {
          fr: "mit- (être au courant d'un secret) + savoir",
          en: "To know along with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) (auxiliaire hat, participe mitgewusst).",
          en: "Shared knowledge uses Präsens (Present Tense): 'Er weiß davon mit' ('He shares knowledge of it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er weiß von dem Plan mit.",
            v2Token: "weiß",
            closingToken: "mit",
            natural: {
              fr: "He is aware of the plan.",
              en: "He is aware of the plan.",
            },
            literal: {
              fr: "He knows of the plan with.",
              en: "He knows of the plan with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat davon mitgewusst.",
            v2Token: "hat",
            closingToken: "mitgewusst",
            natural: {
              fr: "She was aware of it.",
              en: "She was aware of it.",
            },
            literal: {
              fr: "She has of-it with-known.",
              en: "She has of-it with-known.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass er davon mitweiß.",
            v2Token: "mitweiß",
            closingToken: "",
            natural: {
              fr: "I know that he is aware of it.",
              en: "I know that he is aware of it.",
            },
            literal: {
              fr: "I know that he of-it with-knows.",
              en: "I know that he of-it with-knows.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_denken",
    categoryId: "cat_speech",
    root: "denken",
    syllables: "den·ken",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 22,
    presentDuStem: "denk",
    presentErForm: "denkt",
    praeteritumIch: "dachte",
    partizipII: "gedacht",
    auxiliary: "hat",
    phonetics: {
      fr: "DENN-kène",
      en: "DENK-en",
    },
    natural: {
      fr: "penser",
      en: "To think",
    },
    literal: {
      fr: "former une pensée",
      en: "To think / Form mental thoughts",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gedacht).",
      en: "Opinions use Präsens (Present Tense) ('Was denkst du?' : 'What do you think?'); past thoughts use Perfekt (Present Perfect) ('Ich habe an dich gedacht' : 'I thought of you').",
    },
    derivatives: [
      {
        id: "lex_v_nachdenken_01",
        rootId: "root_v_denken",
        prefixId: "pfx_nach_sep",
        prefix: "nach-",
        verb: "nachdenken",
        syllables: "nach·den·ken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "über + Akk",
        praeteritumRoot: "dachte",
        partizipII: "nachgedacht",
        cefr: "B1",
        frequencyRank: 400,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "NAK-denn-kène",
          en: "NAKH-denk-en",
        },
        natural: {
          fr: "réfléchir mûrement",
          en: "To reflect / ponder",
        },
        literal: {
          fr: "nach- (réfléchir mûrement) + penser",
          en: "To think after / deeply",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe nachgedacht).",
          en: "Reflecting uses Perfekt (Present Perfect): 'Ich habe darüber nachgedacht' ('I thought about it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er denkt über das Angebot nach.",
            v2Token: "denkt",
            closingToken: "nach",
            natural: {
              fr: "He reflects on the offer.",
              en: "He reflects on the offer.",
            },
            literal: {
              fr: "He thinks over the offer after.",
              en: "He thinks over the offer after.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe lange nachgedacht.",
            v2Token: "habe",
            closingToken: "nachgedacht",
            natural: {
              fr: "I reflected for a long time.",
              en: "I reflected for a long time.",
            },
            literal: {
              fr: "I have long after-thought.",
              en: "I have long after-thought.",
            },
          },
          nebensatz: {
            germanPlain: "Gib mir Zeit, damit ich nachdenke.",
            v2Token: "nachdenke",
            closingToken: "",
            natural: {
              fr: "Give me time so I can reflect.",
              en: "Give me time so I can reflect.",
            },
            literal: {
              fr: "Give me time so that I after-think.",
              en: "Give me time so that I after-think.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_sprechen",
    categoryId: "cat_speech",
    root: "sprechen",
    syllables: "spre·chen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 27,
    presentDuStem: "sprich",
    presentErForm: "spricht",
    praeteritumIch: "sprach",
    partizipII: "gesprochen",
    auxiliary: "hat",
    phonetics: {
      fr: "CHPREK-ène",
      en: "SHPREKH-en",
    },
    natural: {
      fr: "parler",
      en: "To speak / talk",
    },
    literal: {
      fr: "articuler la parole",
      en: "To speak / Articulate words",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gesprochen).",
      en: "Speaking a language uses Präsens (Present Tense) ('Sprichst du Deutsch?' : 'Do you speak German?'); past conversation uses Perfekt (Present Perfect) ('Wir haben gesprochen' : 'We spoke').",
    },
    derivatives: [
      {
        id: "lex_v_besprechen_01",
        rootId: "root_v_sprechen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "besprechen",
        syllables: "be·spre·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "sprach",
        partizipII: "besprochen",
        cefr: "B1",
        frequencyRank: 386,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-chprek-ène",
          en: "be-SHPREKH-en",
        },
        natural: {
          fr: "discuter en réunion",
          en: "To discuss / talk over",
        },
        literal: {
          fr: "be- (discuter en réunion) + parler",
          en: "To speak about",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe besprochen).",
          en: "Discussing topics uses Perfekt (Present Perfect): 'Wir haben das Thema besprochen' ('We discussed the topic').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Team bespricht die Details.",
            v2Token: "bespricht",
            closingToken: "",
            natural: {
              fr: "The team discusses the details.",
              en: "The team discusses the details.",
            },
            literal: {
              fr: "The team discusses the details.",
              en: "The team discusses the details.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben das Problem besprochen.",
            v2Token: "haben",
            closingToken: "besprochen",
            natural: {
              fr: "We discussed the problem.",
              en: "We discussed the problem.",
            },
            literal: {
              fr: "We have the problem discussed.",
              en: "We have the problem discussed.",
            },
          },
          nebensatz: {
            germanPlain: "Bevor wir entscheiden, müssen wir das besprechen.",
            v2Token: "besprechen",
            closingToken: "",
            natural: {
              fr: "Before deciding, we must discuss that.",
              en: "Before deciding, we must discuss that.",
            },
            literal: {
              fr: "Before we decide must we that discuss.",
              en: "Before we decide must we that discuss.",
            },
          },
        },
      },
      {
        id: "lex_v_versprechen_01",
        rootId: "root_v_sprechen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "versprechen",
        syllables: "ver·spre·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "sprach",
        partizipII: "versprochen",
        cefr: "B1",
        frequencyRank: 393,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-CHPREK-ène",
          en: "fehr-SHPREKH-en",
        },
        natural: {
          fr: "promettre",
          en: "To promise",
        },
        literal: {
          fr: "ver- (promettre) + parler",
          en: "To speak firmly to bind",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe versprochen).",
          en: "Making a promise uses Perfekt (Present Perfect): 'Er hat es mir versprochen' ('He promised it to me').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich verspreche dir zu helfen.",
            v2Token: "verspreche",
            closingToken: "",
            natural: {
              fr: "I promise to help you.",
              en: "I promise to help you.",
            },
            literal: {
              fr: "I promise to-you to help.",
              en: "I promise to-you to help.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mir das Buch versprochen.",
            v2Token: "hat",
            closingToken: "versprochen",
            natural: {
              fr: "He promised me the book.",
              en: "He promised me the book.",
            },
            literal: {
              fr: "He has to-me the book promised.",
              en: "He has to-me the book promised.",
            },
          },
          nebensatz: {
            germanPlain: "Ich hoffe, dass du hältst, was du versprichst.",
            v2Token: "versprichst",
            closingToken: "",
            natural: {
              fr: "I hope you keep what you promise.",
              en: "I hope you keep what you promise.",
            },
            literal: {
              fr: "I hope that you keep what you promise.",
              en: "I hope that you keep what you promise.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_hoeren",
    categoryId: "cat_speech",
    root: "hören",
    syllables: "hö·ren",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 29,
    presentDuStem: "hör",
    presentErForm: "hört",
    praeteritumIch: "hörte",
    partizipII: "gehört",
    auxiliary: "hat",
    phonetics: {
      fr: "REU-rène",
      en: "HUE-ren",
    },
    natural: {
      fr: "entendre, écouter",
      en: "To hear",
    },
    literal: {
      fr: "percevoir par l'oreille",
      en: "To hear / Perceive sound",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gehört).",
      en: "Hearing is Präsens (Present Tense) ('Hörst du das?' : 'Do you hear that?'); past listening uses Perfekt (Present Perfect) ('Ich habe es gehört' : 'I heard it').",
    },
    derivatives: [
      {
        id: "lex_v_aufhoeren_01",
        rootId: "root_v_hoeren",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufhören",
        syllables: "auf·hö·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "mit + Dat",
        praeteritumRoot: "hörte",
        partizipII: "aufgehört",
        cefr: "B1",
        frequencyRank: 435,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-reu-rène",
          en: "OWF-hue-ren",
        },
        natural: {
          fr: "arrêter, cesser",
          en: "To stop / cease",
        },
        literal: {
          fr: "auf- (arrêter) + entendre",
          en: "To hear up / cease",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe aufgehört).",
          en: "Stopping an action uses Perfekt (Present Perfect): 'Es hat aufgehört zu regnen' ('It stopped raining').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Regen hört endlich auf.",
            v2Token: "hört",
            closingToken: "auf",
            natural: {
              fr: "The rain finally stops.",
              en: "The rain finally stops.",
            },
            literal: {
              fr: "The rain hears finally up.",
              en: "The rain hears finally up.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mit dem Rauchen aufgehört.",
            v2Token: "hat",
            closingToken: "aufgehört",
            natural: {
              fr: "He quit smoking.",
              en: "He quit smoking.",
            },
            literal: {
              fr: "He has with the smoking up-heard.",
              en: "He has with the smoking up-heard.",
            },
          },
          nebensatz: {
            germanPlain: "Sag Bescheid, wenn es aufhört.",
            v2Token: "aufhört",
            closingToken: "",
            natural: {
              fr: "Let me know when it stops.",
              en: "Let me know when it stops.",
            },
            literal: {
              fr: "Tell notice when it up-hears.",
              en: "Tell notice when it up-hears.",
            },
          },
        },
      },
      {
        id: "lex_v_zuhoeren_01",
        rootId: "root_v_hoeren",
        prefixId: "pfx_zu_sep",
        prefix: "zu-",
        verb: "zuhören",
        syllables: "zu·hö·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat",
        praeteritumRoot: "hörte",
        partizipII: "zugehört",
        cefr: "B1",
        frequencyRank: 442,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "TSOU-reu-rène",
          en: "TSOO-hue-ren",
        },
        natural: {
          fr: "écouter attentivement",
          en: "To listen attentively",
        },
        literal: {
          fr: "zu- (écouter attentivement) + entendre",
          en: "To hear towards someone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe zugehört).",
          en: "Listening attentively uses Perfekt (Present Perfect): 'Hast du mir zugehört?' ('Were you listening to me?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Schüler hören dem Lehrer zu.",
            v2Token: "hören",
            closingToken: "zu",
            natural: {
              fr: "The students listen to the teacher.",
              en: "The students listen to the teacher.",
            },
            literal: {
              fr: "The students hear to-the teacher to.",
              en: "The students hear to-the teacher to.",
            },
          },
          perfekt: {
            germanPlain: "Du hast mir gar nicht zugehört.",
            v2Token: "hast",
            closingToken: "zugehört",
            natural: {
              fr: "You didn't listen to me at all.",
              en: "You didn't listen to me at all.",
            },
            literal: {
              fr: "You have to-me at-all not to-heard.",
              en: "You have to-me at-all not to-heard.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist wichtig, dass man genau zuhört.",
            v2Token: "zuhört",
            closingToken: "",
            natural: {
              fr: "It is important to listen carefully.",
              en: "It is important to listen carefully.",
            },
            literal: {
              fr: "It is important that one exactly to-hears.",
              en: "It is important that one exactly to-hears.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_lernen",
    categoryId: "cat_speech",
    root: "lernen",
    syllables: "ler·nen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 33,
    presentDuStem: "lern",
    presentErForm: "lernt",
    praeteritumIch: "lernte",
    partizipII: "gelernt",
    auxiliary: "hat",
    phonetics: {
      fr: "LAIR-nène",
      en: "LAIR-nen",
    },
    natural: {
      fr: "apprendre",
      en: "To learn / study",
    },
    literal: {
      fr: "acquérir un savoir",
      en: "To learn / Acquire skills or knowledge",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gelernt).",
      en: "Studying is **Präsens (Present Tense)** ('Ich lerne Deutsch' : 'I am learning German'); past learning uses **Perfekt (Present Perfect)** ('Er hat viel gelernt' : 'He learned a lot').",
    },
    derivatives: [
      {
        id: "lex_v_kennenlernen_01",
        rootId: "root_v_lernen",
        prefixId: "pfx_kennen_sep",
        prefix: "kennen-",
        verb: "kennenlernen",
        syllables: "kennen·ler·nen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "lernte",
        partizipII: "kennengelernt",
        cefr: "B1",
        frequencyRank: 659,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "KEN-nène-lair-nène",
          en: "KEN-nen-lair-nen",
        },
        natural: {
          fr: "faire la connaissance de",
          en: "To get to know / meet",
        },
        literal: {
          fr: "kennen- (faire la connaissance de) + apprendre",
          en: "To learn to know someone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe kennengelernt).",
          en: "Meeting someone for the first time strictly uses Perfekt (Present Perfect): 'Ich habe ihn gestern kennengelernt' ('I met him yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er lernt sie kennen.",
            v2Token: "lernt",
            closingToken: "kennen",
            natural: {
              fr: "He gets to know her.",
              en: "He gets to know her.",
            },
            literal: {
              fr: "He learns her to-know.",
              en: "He learns her to-know.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben uns im Urlaub kennengelernt.",
            v2Token: "haben",
            closingToken: "kennengelernt",
            natural: {
              fr: "We met during vacation.",
              en: "We met during vacation.",
            },
            literal: {
              fr: "We have us in-the vacation known-learned.",
              en: "We have us in-the vacation known-learned.",
            },
          },
          nebensatz: {
            germanPlain: "Schön, dass ich dich kennenlerne.",
            v2Token: "kennenlerne",
            closingToken: "",
            natural: {
              fr: "Nice to get to know you.",
              en: "Nice to get to know you.",
            },
            literal: {
              fr: "Nice that I you know-learn.",
              en: "Nice that I you know-learn.",
            },
          },
        },
      },
      {
        id: "lex_v_erlernen_01",
        rootId: "root_v_lernen",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "erlernen",
        syllables: "er·ler·nen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "lernte",
        partizipII: "erlernt",
        cefr: "B1",
        frequencyRank: 666,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-LAIR-nène",
          en: "ehr-LAIR-nen",
        },
        natural: {
          fr: "maîtriser par l'étude",
          en: "To master / learn thoroughly",
        },
        literal: {
          fr: "er- (maîtriser par l'étude) + apprendre",
          en: "To learn to completion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe erlernt).",
          en: "Mastering a trade or profession uses Perfekt (Present Perfect): 'Er hat einen Beruf erlernt' ('He learned a profession').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie erlernt den Beruf des Tischlers.",
            v2Token: "erlernt",
            closingToken: "",
            natural: {
              fr: "She is learning the trade of a carpenter.",
              en: "She is learning the trade of a carpenter.",
            },
            literal: {
              fr: "She masters the trade of-the carpenter.",
              en: "She masters the trade of-the carpenter.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das Handwerk erlernt.",
            v2Token: "hat",
            closingToken: "erlernt",
            natural: {
              fr: "He learned the trade.",
              en: "He learned the trade.",
            },
            literal: {
              fr: "He has the trade learned.",
              en: "He has the trade learned.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass er eine Sprache erlernt.",
            v2Token: "erlernt",
            closingToken: "",
            natural: {
              fr: "Good that he is mastering a language.",
              en: "Good that he is mastering a language.",
            },
            literal: {
              fr: "Good that he a language masters.",
              en: "Good that he a language masters.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schreiben",
    categoryId: "cat_speech",
    root: "schreiben",
    syllables: "schrei·ben",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A1",
    frequencyRank: 35,
    presentDuStem: "schreib",
    presentErForm: "schreibt",
    praeteritumIch: "schrieb",
    partizipII: "geschrieben",
    auxiliary: "hat",
    phonetics: {
      fr: "CHRAÏ-bène",
      en: "SHRYE-ben",
    },
    natural: {
      fr: "écrire",
      en: "To write",
    },
    literal: {
      fr: "tracer par écrit",
      en: "To write / Form letters and text",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe geschrieben).",
      en: "Written messages in daily German strictly use Perfekt (Present Perfect): 'Ich habe dir eine E-Mail geschrieben' ('I wrote you an email').",
    },
    derivatives: [
      {
        id: "lex_v_aufschreiben_01",
        rootId: "root_v_schreiben",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufschreiben",
        syllables: "auf·schrei·ben",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "aufgeschrieben",
        cefr: "B1",
        frequencyRank: 365,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-chraï-bène",
          en: "OWF-shrye-ben",
        },
        natural: {
          fr: "noter par écrit",
          en: "To write down / note",
        },
        literal: {
          fr: "auf- (noter par écrit) + écrire",
          en: "To write on [paper]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe aufgeschrieben).",
          en: "Taking notes uses Perfekt (Present Perfect): 'Hast du die Adresse aufgeschrieben?' ('Did you write down the address?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schreibt die Nummer auf.",
            v2Token: "schreibt",
            closingToken: "auf",
            natural: {
              fr: "He writes down the number.",
              en: "He writes down the number.",
            },
            literal: {
              fr: "He writes the number on.",
              en: "He writes the number on.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Liste aufgeschrieben.",
            v2Token: "habe",
            closingToken: "aufgeschrieben",
            natural: {
              fr: "I wrote down the list.",
              en: "I wrote down the list.",
            },
            literal: {
              fr: "I have the list on-written.",
              en: "I have the list on-written.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis ich mir das aufschreibe.",
            v2Token: "aufschreibe",
            closingToken: "",
            natural: {
              fr: "Wait until I write that down.",
              en: "Wait until I write that down.",
            },
            literal: {
              fr: "Wait until I to-me that on-write.",
              en: "Wait until I to-me that on-write.",
            },
          },
        },
      },
      {
        id: "lex_v_beschreiben_01",
        rootId: "root_v_schreiben",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "beschreiben",
        syllables: "be·schrei·ben",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "beschrieben",
        cefr: "B1",
        frequencyRank: 372,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-chraï-bène",
          en: "be-SHRYE-ben",
        },
        natural: {
          fr: "décrire",
          en: "To describe",
        },
        literal: {
          fr: "be- (décrire) + écrire",
          en: "To cover in writing",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe beschrieben).",
          en: "Describing something uses Präsens (Present Tense) ('Wie beschreibst du das?' : 'How do you describe that?') or Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie beschreibt den Ort genau.",
            v2Token: "beschreibt",
            closingToken: "",
            natural: {
              fr: "She describes the place accurately.",
              en: "She describes the place accurately.",
            },
            literal: {
              fr: "She describes the place exactly.",
              en: "She describes the place exactly.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Lage beschrieben.",
            v2Token: "hat",
            closingToken: "beschrieben",
            natural: {
              fr: "He described the situation.",
              en: "He described the situation.",
            },
            literal: {
              fr: "He has the situation described.",
              en: "He has the situation described.",
            },
          },
          nebensatz: {
            germanPlain: "Kannst du sagen, wie es ist, wenn du es beschreibst?",
            v2Token: "beschreibst",
            closingToken: "",
            natural: {
              fr: "Can you tell how it is when you describe it?",
              en: "Can you tell how it is when you describe it?",
            },
            literal: {
              fr: "Can you say how it is when you it describe?",
              en: "Can you say how it is when you it describe?",
            },
          },
        },
      },
      {
        id: "lex_v_unterschreiben_01",
        rootId: "root_v_schreiben",
        prefixId: "pfx_unter_dual",
        prefix: "unter-",
        verb: "unterschreiben",
        syllables: "unter·schrei·ben",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "unterschrieben",
        cefr: "B1",
        frequencyRank: 379,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ounn-tair-CHRAÏ-bène",
          en: "oon-ter-SHRYE-ben",
        },
        natural: {
          fr: "signer (un contrat)",
          en: "To sign a document",
        },
        literal: {
          fr: "unter- (signer) + écrire",
          en: "To write under",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe unterschrieben).",
          en: "Signing documents uses Perfekt (Present Perfect): 'Ich habe den Vertrag unterschrieben' ('I signed the contract').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er unterschreibt den Vertrag.",
            v2Token: "unterschreibt",
            closingToken: "",
            natural: {
              fr: "He signs the contract.",
              en: "He signs the contract.",
            },
            literal: {
              fr: "He signs the contract.",
              en: "He signs the contract.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Zettel unterschrieben.",
            v2Token: "haben",
            closingToken: "unterschrieben",
            natural: {
              fr: "We signed the paper.",
              en: "We signed the paper.",
            },
            literal: {
              fr: "We have the paper signed.",
              en: "We have the paper signed.",
            },
          },
          nebensatz: {
            germanPlain: "Gib mir das Formular, nachdem du es unterschreibst.",
            v2Token: "unterschreibst",
            closingToken: "",
            natural: {
              fr: "Give me the form after you sign it.",
              en: "Give me the form after you sign it.",
            },
            literal: {
              fr: "Give me the form after you it sign.",
              en: "Give me the form after you it sign.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_rufen",
    categoryId: "cat_speech",
    root: "rufen",
    syllables: "ru·fen",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 79,
    presentDuStem: "ruf",
    presentErForm: "ruft",
    praeteritumIch: "rief",
    partizipII: "gerufen",
    auxiliary: "hat",
    phonetics: {
      fr: "ROU-fène",
      en: "ROO-fen",
    },
    natural: {
      fr: "appeler, crier",
      en: "To call out / shout",
    },
    literal: {
      fr: "lancer un appel vocal",
      en: "To shout / Call out with voice",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gerufen).",
      en: "Shouting is Präsens (Present Tense) ('Er ruft deinen Namen' : 'He is calling your name'); past calls use Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_anrufen_01",
        rootId: "root_v_rufen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anrufen",
        syllables: "an·ru·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "rief",
        partizipII: "angerufen",
        cefr: "B1",
        frequencyRank: 519,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-rou-fène",
          en: "AHN-roo-fen",
        },
        natural: {
          fr: "téléphoner à",
          en: "To phone / call someone",
        },
        literal: {
          fr: "an- (téléphoner à) + appeler",
          en: "To call at via phone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angerufen).",
          en: "Phoning someone in daily German strictly uses Perfekt (Present Perfect): 'Ich habe dich gestern angerufen' ('I called you yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er ruft seine Mutter an.",
            v2Token: "ruft",
            closingToken: "an",
            natural: {
              fr: "He calls his mother on the phone.",
              en: "He calls his mother on the phone.",
            },
            literal: {
              fr: "He calls his mother at.",
              en: "He calls his mother at.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe dich dreimal angerufen.",
            v2Token: "habe",
            closingToken: "angerufen",
            natural: {
              fr: "I called you three times.",
              en: "I called you three times.",
            },
            literal: {
              fr: "I have you thrice at-called.",
              en: "I have you thrice at-called.",
            },
          },
          nebensatz: {
            germanPlain: "Sag ihm, dass er mich anruft.",
            v2Token: "anruft",
            closingToken: "",
            natural: {
              fr: "Tell him to call me.",
              en: "Tell him to call me.",
            },
            literal: {
              fr: "Tell him that he me at-calls.",
              en: "Tell him that he me at-calls.",
            },
          },
        },
      },
      {
        id: "lex_v_abrufen_01",
        rootId: "root_v_rufen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abrufen",
        syllables: "ab·ru·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "rief",
        partizipII: "abgerufen",
        cefr: "B1",
        frequencyRank: 526,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-rou-fène",
          en: "AHP-roo-fen",
        },
        natural: {
          fr: "consulter, récupérer des données",
          en: "To retrieve / fetch data",
        },
        literal: {
          fr: "ab- (consulter) + appeler",
          en: "To call off data",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe abgerufen).",
          en: "Fetching data or emails uses Perfekt (Present Perfect): 'Ich habe meine Mails abgerufen' ('I fetched my emails').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Server ruft die Daten ab.",
            v2Token: "ruft",
            closingToken: "ab",
            natural: {
              fr: "The server fetches the data.",
              en: "The server fetches the data.",
            },
            literal: {
              fr: "The server calls the data off.",
              en: "The server calls the data off.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Nachrichten abgerufen.",
            v2Token: "hat",
            closingToken: "abgerufen",
            natural: {
              fr: "He retrieved the messages.",
              en: "He retrieved the messages.",
            },
            literal: {
              fr: "He has the messages off-called.",
              en: "He has the messages off-called.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass das System die Daten abruft.",
            v2Token: "abruft",
            closingToken: "",
            natural: {
              fr: "It is important that the system retrieves the data.",
              en: "It is important that the system retrieves the data.",
            },
            literal: {
              fr: "Important is that the system the data off-calls.",
              en: "Important is that the system the data off-calls.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_teilen",
    categoryId: "cat_speech",
    root: "teilen",
    syllables: "tei·len",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A2",
    frequencyRank: 84,
    presentDuStem: "teil",
    presentErForm: "teilt",
    praeteritumIch: "teilte",
    partizipII: "geteilt",
    auxiliary: "hat",
    phonetics: {
      fr: "TAÏ-lène",
      en: "TYE-len",
    },
    natural: {
      fr: "partager, diviser",
      en: "To share / divide",
    },
    literal: {
      fr: "séparer en parts",
      en: "To divide into parts / Share",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe geteilt).",
      en: 'Sharing now is Präsens ("Wir teilen das Essen"), past sharing uses Perfekt.',
    },
    derivatives: [
      {
        id: "lex_v_mitteilen_01",
        rootId: "root_v_teilen",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitteilen",
        syllables: "mit·tei·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "teilte",
        partizipII: "mitgeteilt",
        cefr: "B1",
        frequencyRank: 743,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-taï-lène",
          en: "MIT-tye-len",
        },
        natural: {
          fr: "communiquer, informer",
          en: "To inform / communicate",
        },
        literal: {
          fr: "mit- (communiquer) + partager",
          en: "To share info with someone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe mitgeteilt).",
          en: 'Informing someone uses Perfekt: "Er hat mir das Ergebnis mitgeteilt" ("He communicated the result to me").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er teilt uns die Entscheidung mit.",
            v2Token: "teilt",
            closingToken: "mit",
            natural: {
              fr: "He informs us of the decision.",
              en: "He informs us of the decision.",
            },
            literal: {
              fr: "He shares to-us the decision with.",
              en: "He shares to-us the decision with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat mir den Termin mitgeteilt.",
            v2Token: "hat",
            closingToken: "mitgeteilt",
            natural: {
              fr: "She informed me of the appointment.",
              en: "She informed me of the appointment.",
            },
            literal: {
              fr: "She has to-me the appointment with-shared.",
              en: "She has to-me the appointment with-shared.",
            },
          },
          nebensatz: {
            germanPlain: "Danke, dass du mir das mitteilst.",
            v2Token: "mitteilst",
            closingToken: "",
            natural: {
              fr: "Thanks for letting me know.",
              en: "Thanks for letting me know.",
            },
            literal: {
              fr: "Thanks that you to-me that with-share.",
              en: "Thanks that you to-me that with-share.",
            },
          },
        },
      },
      {
        id: "lex_v_verteilen_01",
        rootId: "root_v_teilen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verteilen",
        syllables: "ver·tei·len",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + an + Akk",
        praeteritumRoot: "teilte",
        partizipII: "verteilt",
        cefr: "B1",
        frequencyRank: 750,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-TAÏ-lène",
          en: "fehr-TYE-len",
        },
        natural: {
          fr: "distribuer, répartir",
          en: "To distribute / spread out",
        },
        literal: {
          fr: "ver- (distribuer) + partager",
          en: "To divide out into distribution",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe verteilt).",
          en: 'Distributing items uses Perfekt: "Wir haben die Aufgaben verteilt" ("We distributed the tasks").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er verteilt die Zettel in der Klasse.",
            v2Token: "verteilt",
            closingToken: "",
            natural: {
              fr: "He distributes the worksheets in class.",
              en: "He distributes the worksheets in class.",
            },
            literal: {
              fr: "He distributes the notes in the class.",
              en: "He distributes the notes in the class.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben die Geschenke verteilt.",
            v2Token: "haben",
            closingToken: "verteilt",
            natural: {
              fr: "We distributed the gifts.",
              en: "We distributed the gifts.",
            },
            literal: {
              fr: "We have the gifts distributed.",
              en: "We have the gifts distributed.",
            },
          },
          nebensatz: {
            germanPlain: "Er hilft, wenn man die Flyer verteilt.",
            v2Token: "verteilt",
            closingToken: "",
            natural: {
              fr: "He helps when flyers are distributed.",
              en: "He helps when flyers are distributed.",
            },
            literal: {
              fr: "He helps when one the flyers distributes.",
              en: "He helps when one the flyers distributes.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_weisen",
    categoryId: "cat_speech",
    root: "weisen",
    syllables: "wei·sen",
    vowelLengthHint: "DIPHTHONG",
    cefr: "B1",
    frequencyRank: 118,
    presentDuStem: "weis",
    presentErForm: "weist",
    praeteritumIch: "wies",
    partizipII: "gewiesen",
    auxiliary: "hat",
    phonetics: {
      fr: "VAÏ-zène",
      en: "VYE-zen",
    },
    natural: {
      fr: "indiquer, orienter",
      en: "To point / show",
    },
    literal: {
      fr: "pointer du doigt",
      en: "To point / Show direction",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe gewiesen).",
      en: 'Indicating or pointing is spoken in Präsens, while transfers/proofs use Perfekt: "Ich habe Geld überwiesen" ("I transferred money").',
    },
    derivatives: [
      {
        id: "lex_v_ueberweisen_01",
        rootId: "root_v_weisen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "überweisen",
        syllables: "über·wei·sen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "wies",
        partizipII: "überwiesen",
        cefr: "B1",
        frequencyRank: 722,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "u-bair-VAÏ-zène",
          en: "ue-ber-VYE-zen",
        },
        natural: {
          fr: "faire un virement bancaire",
          en: "To transfer money / refer patient",
        },
        literal: {
          fr: "über- (faire un virement bancaire) + indiquer",
          en: "To point across / transfer",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe überwiesen).",
          en: 'Bank transfers strictly use Perfekt in daily talk: "Ich habe das Geld überwiesen" ("I transferred the money").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er überweist die Miete heute.",
            v2Token: "überweist",
            closingToken: "",
            natural: {
              fr: "He is transferring the rent today.",
              en: "He is transferring the rent today.",
            },
            literal: {
              fr: "He transfers the rent today.",
              en: "He transfers the rent today.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Geld überwiesen.",
            v2Token: "habe",
            closingToken: "überwiesen",
            natural: {
              fr: "I transferred the money.",
              en: "I transferred the money.",
            },
            literal: {
              fr: "I have the money transferred.",
              en: "I have the money transferred.",
            },
          },
          nebensatz: {
            germanPlain: "Sag mir, wenn du das Geld überweist.",
            v2Token: "überweist",
            closingToken: "",
            natural: {
              fr: "Tell me when you transfer the money.",
              en: "Tell me when you transfer the money.",
            },
            literal: {
              fr: "Tell me when you the money transfer.",
              en: "Tell me when you the money transfer.",
            },
          },
        },
      },
      {
        id: "lex_v_beweisen_01",
        rootId: "root_v_weisen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "beweisen",
        syllables: "be·wei·sen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "wies",
        partizipII: "bewiesen",
        cefr: "B1",
        frequencyRank: 729,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-vaï-zène",
          en: "be-VYE-zen",
        },
        natural: {
          fr: "prouver, démontrer",
          en: "To prove / demonstrate",
        },
        literal: {
          fr: "be- (prouver) + indiquer",
          en: "To point proof onto object",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe bewiesen).",
          en: 'Proving facts in past uses Perfekt: "Er hat seine Unschuld bewiesen" ("He proved his innocence").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Studie beweist die Theorie.",
            v2Token: "beweist",
            closingToken: "",
            natural: {
              fr: "The study proves the theory.",
              en: "The study proves the theory.",
            },
            literal: {
              fr: "The study proves the theory.",
              en: "The study proves the theory.",
            },
          },
          perfekt: {
            germanPlain: "Er hat seine Theorie bewiesen.",
            v2Token: "hat",
            closingToken: "bewiesen",
            natural: {
              fr: "He proved his theory.",
              en: "He proved his theory.",
            },
            literal: {
              fr: "He has his theory proven.",
              en: "He has his theory proven.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gut, dass er das beweist.",
            v2Token: "beweist",
            closingToken: "",
            natural: {
              fr: "It is good that he proves that.",
              en: "It is good that he proves that.",
            },
            literal: {
              fr: "It is good that he that proves.",
              en: "It is good that he that proves.",
            },
          },
        },
      },
      {
        id: "lex_v_hinweisen_01",
        rootId: "root_v_weisen",
        prefixId: "pfx_hin_sep",
        prefix: "hin-",
        verb: "hinweisen",
        syllables: "hin·wei·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "auf + Akk",
        praeteritumRoot: "wies",
        partizipII: "hingewiesen",
        cefr: "B1",
        frequencyRank: 736,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "HINN-vaï-zène",
          en: "HIN-vye-zen",
        },
        natural: {
          fr: "attirer l'attention sur",
          en: "To point out / indicate",
        },
        literal: {
          fr: "hin- (attirer l'attention sur) + indiquer",
          en: "To point towards detail",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe hingewiesen).",
          en: 'Pointing out facts uses Perfekt: "Er hat auf den Fehler hingewiesen" ("He pointed out the mistake").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er weist auf das Risiko hin.",
            v2Token: "weist",
            closingToken: "hin",
            natural: {
              fr: "He points out the risk.",
              en: "He points out the risk.",
            },
            literal: {
              fr: "He points on the risk towards.",
              en: "He points on the risk towards.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat auf das Problem hingewiesen.",
            v2Token: "hat",
            closingToken: "hingewiesen",
            natural: {
              fr: "She pointed out the problem.",
              en: "She pointed out the problem.",
            },
            literal: {
              fr: "She has on the problem towards-pointed.",
              en: "She has on the problem towards-pointed.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass er darauf hinweist.",
            v2Token: "hinweist",
            closingToken: "",
            natural: {
              fr: "It is important that he points that out.",
              en: "It is important that he points that out.",
            },
            literal: {
              fr: "Important is that he on-it towards-points.",
              en: "Important is that he on-it towards-points.",
            },
          },
        },
      },
    ],
  },
];
