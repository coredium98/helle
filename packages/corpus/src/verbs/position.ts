import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_POSITION: VerbRoot[] = [
  {
    id: "root_v_stehen",
    categoryId: "cat_position",
    root: "stehen",
    syllables: "ste·hen",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 18,
    presentDuStem: "steh",
    presentErForm: "steht",
    praeteritumIch: "stand",
    partizipII: "gestanden",
    auxiliary: "hat",
    phonetics: {
      fr: "CHTÉ-ène",
      en: "SHTAY-en",
    },
    natural: {
      fr: "être debout, se trouver",
      en: "To stand / be located",
    },
    literal: {
      fr: "tenir verticalement",
      en: "To stand upright / be positioned",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gestanden).",
      en: "Standing in place is spoken in Präsens (Present Tense): 'Er steht dort' ('He is standing there').",
    },
    derivatives: [
      {
        id: "lex_v_aufstehen_01",
        rootId: "root_v_stehen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufstehen",
        syllables: "auf·ste·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "-",
        praeteritumRoot: "stand",
        partizipII: "aufgestanden",
        cefr: "A1",
        frequencyRank: 218,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OFF-chté-ène",
          en: "OWF-shtay-en",
        },
        natural: {
          fr: "se lever (du lit)",
          en: "To get up (from bed)",
        },
        literal: {
          fr: "auf- (se lever) + être debout",
          en: "To stand up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe aufgestanden).",
          en: "Getting up out of bed in daily talk is Perfekt (Present Perfect): 'Ich bin um 6 Uhr aufgestanden' ('I got up at 6 o'clock').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich stehe jeden Morgen um 6 Uhr auf.",
            v2Token: "stehe",
            closingToken: "auf",
            natural: {
              fr: "I get up every morning at 6 o'clock.",
              en: "I get up every morning at 6 o'clock.",
            },
            literal: {
              fr: "I stand every morning at 6 o'clock up.",
              en: "I stand every morning at 6 o'clock up.",
            },
          },
          perfekt: {
            germanPlain: "Heute Morgen ist er früh aufgestanden.",
            v2Token: "ist",
            closingToken: "aufgestanden",
            natural: {
              fr: "He got up early this morning.",
              en: "He got up early this morning.",
            },
            literal: {
              fr: "Today morning is he early up-stood.",
              en: "Today morning is he early up-stood.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist schwer, wenn man früh aufsteht.",
            v2Token: "aufsteht",
            closingToken: "",
            natural: {
              fr: "It is hard when one gets up early.",
              en: "It is hard when one gets up early.",
            },
            literal: {
              fr: "It is hard when one early up-stands.",
              en: "It is hard when one early up-stands.",
            },
          },
        },
      },
      {
        id: "lex_v_verstehen_01",
        rootId: "root_v_stehen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verstehen",
        syllables: "ver·ste·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "stand",
        partizipII: "verstanden",
        cefr: "B1",
        frequencyRank: 225,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-CHTÉ-ène",
          en: "fehr-SHTAY-en",
        },
        natural: {
          fr: "comprendre",
          en: "To understand",
        },
        literal: {
          fr: "ver- (comprendre) + être debout",
          en: "To for-stand / comprehend fully",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe verstanden).",
          en: "Understanding right now is Präsens (Present Tense) ('Ich verstehe' : 'I understand'); past comprehension is Perfekt (Present Perfect) ('Ich habe verstanden' : 'I understood').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich verstehe diese Grammatikregel jetzt.",
            v2Token: "verstehe",
            closingToken: "",
            natural: {
              fr: "I understand this grammar rule now.",
              en: "I understand this grammar rule now.",
            },
            literal: {
              fr: "I for-stand this grammar-rule now.",
              en: "I for-stand this grammar-rule now.",
            },
          },
          perfekt: {
            germanPlain: "Hast du den Vortrag verstanden?",
            v2Token: "hat",
            closingToken: "verstanden",
            natural: {
              fr: "Did you understand the lecture?",
              en: "Did you understand the lecture?",
            },
            literal: {
              fr: "Have you the lecture for-stood?",
              en: "Have you the lecture for-stood?",
            },
          },
          nebensatz: {
            germanPlain: "Er erklärt, bis alle es verstehen.",
            v2Token: "verstehen",
            closingToken: "",
            natural: {
              fr: "He explains until everyone understands it.",
              en: "He explains until everyone understands it.",
            },
            literal: {
              fr: "He explains until all it for-stand.",
              en: "He explains until all it for-stand.",
            },
          },
        },
      },
      {
        id: "lex_v_entstehen_01",
        rootId: "root_v_stehen",
        prefixId: "pfx_ent_insep",
        prefix: "ent-",
        verb: "entstehen",
        syllables: "ent·ste·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "ist",
        valency: "aus + Dat",
        praeteritumRoot: "stand",
        partizipII: "entstanden",
        cefr: "B1",
        frequencyRank: 232,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "enn-CHTÉ-ène",
          en: "ent-SHTAY-en",
        },
        natural: {
          fr: "naître, résulter de",
          en: "To originate / emerge / arise from",
        },
        literal: {
          fr: "ent- (naître) + être debout",
          en: "To off-stand / emerge",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe entstanden).",
          en: "Emergence of ideas/projects in past uses Perfekt (Present Perfect): 'Aus der Idee ist ein Projekt entstanden' ('A project emerged from the idea').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Hier entsteht ein moderner Neubau.",
            v2Token: "entsteht",
            closingToken: "",
            natural: {
              fr: "A modern new building is arising here.",
              en: "A modern new building is arising here.",
            },
            literal: {
              fr: "Here off-stands a modern new-building.",
              en: "Here off-stands a modern new-building.",
            },
          },
          perfekt: {
            germanPlain: "Aus der Idee ist ein Projekt entstanden.",
            v2Token: "ist",
            closingToken: "entstanden",
            natural: {
              fr: "A project emerged from the idea.",
              en: "A project emerged from the idea.",
            },
            literal: {
              fr: "Out of the idea is a project off-stood.",
              en: "Out of the idea is a project off-stood.",
            },
          },
          nebensatz: {
            germanPlain: "Man weiß nicht, wie das Gerücht entstand.",
            v2Token: "entstand",
            closingToken: "",
            natural: {
              fr: "Nobody knows how the rumor originated.",
              en: "Nobody knows how the rumor originated.",
            },
            literal: {
              fr: "One knows not how the rumor off-stood.",
              en: "One knows not how the rumor off-stood.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_stellen",
    categoryId: "cat_position",
    root: "stellen",
    syllables: "stel·len",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 37,
    presentDuStem: "stell",
    presentErForm: "stellt",
    praeteritumIch: "stellte",
    partizipII: "gestellt",
    auxiliary: "hat",
    phonetics: {
      fr: "CHTEL-lène",
      en: "SHTEL-len",
    },
    natural: {
      fr: "placer debout, régler",
      en: "To place upright / put / set",
    },
    literal: {
      fr: "mettre en position verticale",
      en: "To place upright / position vertically",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gestellt).",
      en: "Placing an object in the past uses Perfekt (Present Perfect): 'Ich habe die Tasse auf den Tisch gestellt' ('I put the cup on the table').",
    },
    derivatives: [
      {
        id: "lex_v_vorstellen_01",
        rootId: "root_v_stellen",
        prefixId: "pfx_vor_sep",
        prefix: "vor-",
        verb: "vorstellen",
        syllables: "vor·stel·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / sich Dat",
        praeteritumRoot: "stellte",
        partizipII: "vorgestellt",
        cefr: "B1",
        frequencyRank: 155,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "FOR-chtel-lène",
          en: "FOHR-shtel-len",
        },
        natural: {
          fr: "présenter, s'imaginer",
          en: "To introduce / imagine",
        },
        literal: {
          fr: "vor- (présenter) + placer debout",
          en: "To place before",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe vorgestellt).",
          en: "Introducing someone or imagining something in past uses Perfekt (Present Perfect): 'Sie hat sich das vorgestellt' ('She imagined that / introduced herself').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er stellt dem Team die Strategie vor.",
            v2Token: "stellt",
            closingToken: "vor",
            natural: {
              fr: "He introduces the strategy to the team.",
              en: "He introduces the strategy to the team.",
            },
            literal: {
              fr: "He places to-the team the strategy before.",
              en: "He places to-the team the strategy before.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat sich das anders vorgestellt.",
            v2Token: "hat",
            closingToken: "vorgestellt",
            natural: {
              fr: "She imagined that differently.",
              en: "She imagined that differently.",
            },
            literal: {
              fr: "She has to-herself that differently before-placed.",
              en: "She has to-herself that differently before-placed.",
            },
          },
          nebensatz: {
            germanPlain: "Darf ich bitten, dass du dich vorstellst?",
            v2Token: "vorstellst",
            closingToken: "",
            natural: {
              fr: "May I ask you to introduce yourself?",
              en: "May I ask you to introduce yourself?",
            },
            literal: {
              fr: "May I ask that you yourself before-place?",
              en: "May I ask that you yourself before-place?",
            },
          },
        },
      },
      {
        id: "lex_v_einstellen_01",
        rootId: "root_v_stellen",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einstellen",
        syllables: "ein·stel·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "stellte",
        partizipII: "eingestellt",
        cefr: "B1",
        frequencyRank: 162,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-chtel-lène",
          en: "EYEN-shtel-len",
        },
        natural: {
          fr: "embaucher, régler, cesser",
          en: "To hire / adjust / discontinue",
        },
        literal: {
          fr: "ein- (embaucher) + placer debout",
          en: "To place in",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe eingestellt).",
          en: "Hiring staff or adjusting settings in past uses Perfekt (Present Perfect): 'Die Firma hat zwei Entwickler eingestellt' ('The company hired two developers').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Firma stellt drei Entwickler ein.",
            v2Token: "stellt",
            closingToken: "ein",
            natural: {
              fr: "The company hires three developers.",
              en: "The company hires three developers.",
            },
            literal: {
              fr: "The company places three developers in.",
              en: "The company places three developers in.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben die Arbeit eingestellt.",
            v2Token: "haben",
            closingToken: "eingestellt",
            natural: {
              fr: "We discontinued the work.",
              en: "We discontinued the work.",
            },
            literal: {
              fr: "We have the work in-placed.",
              en: "We have the work in-placed.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist toll, dass sie neue Leute einstellt.",
            v2Token: "einstellt",
            closingToken: "",
            natural: {
              fr: "It is great that she is hiring new people.",
              en: "It is great that she is hiring new people.",
            },
            literal: {
              fr: "It is great that she new people in-places.",
              en: "It is great that she new people in-places.",
            },
          },
        },
      },
      {
        id: "lex_v_bestellen_01",
        rootId: "root_v_stellen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "bestellen",
        syllables: "be·stel·len",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "stellte",
        partizipII: "bestellt",
        cefr: "B1",
        frequencyRank: 169,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-chtel-lène",
          en: "be-SHTEL-len",
        },
        natural: {
          fr: "commander, réserver",
          en: "To order / reserve",
        },
        literal: {
          fr: "be- (commander) + placer debout",
          en: "To be-place / order directly",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe bestellt).",
          en: "Ordering food or products in past uses Perfekt (Present Perfect): 'Hast du Pizza bestellt?' ('Did you order pizza?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir bestellen Pizza für das Team.",
            v2Token: "bestellen",
            closingToken: "",
            natural: {
              fr: "We are ordering pizza for the team.",
              en: "We are ordering pizza for the team.",
            },
            literal: {
              fr: "We order pizza for the team.",
              en: "We order pizza for the team.",
            },
          },
          perfekt: {
            germanPlain: "Hast du die Bücher schon bestellt?",
            v2Token: "hat",
            closingToken: "bestellt",
            natural: {
              fr: "Did you already order the books?",
              en: "Did you already order the books?",
            },
            literal: {
              fr: "Have you the books already ordered?",
              en: "Have you the books already ordered?",
            },
          },
          nebensatz: {
            germanPlain: "Ich frage mich, was er bestellt.",
            v2Token: "bestellt",
            closingToken: "",
            natural: {
              fr: "I wonder what he is ordering.",
              en: "I wonder what he is ordering.",
            },
            literal: {
              fr: "I ask myself what he orders.",
              en: "I ask myself what he orders.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_halten",
    categoryId: "cat_position",
    root: "halten",
    syllables: "hal·ten",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 41,
    presentDuStem: "hält",
    presentErForm: "hält",
    praeteritumIch: "hielt",
    partizipII: "gehalten",
    auxiliary: "hat",
    phonetics: {
      fr: "RAL-tène",
      en: "HAHL-ten",
    },
    natural: {
      fr: "tenir, s'arrêter",
      en: "To hold / stop",
    },
    literal: {
      fr: "maintenir fermement",
      en: "To hold / stop / maintain position",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gehalten).",
      en: "Holding/stopping in past uses Perfekt (Present Perfect): 'Der Bus hat angehalten' ('The bus stopped').",
    },
    derivatives: [
      {
        id: "lex_v_anhalten_01",
        rootId: "root_v_halten",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anhalten",
        syllables: "an·hal·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat/ist",
        valency: "vor + Dat",
        praeteritumRoot: "hielt",
        partizipII: "angehalten",
        cefr: "B1",
        frequencyRank: 281,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-ral-tène",
          en: "AHN-hahl-ten",
        },
        natural: {
          fr: "s'arrêter, stopper",
          en: "To stop (vehicle)",
        },
        literal: {
          fr: "an- (s'arrêter) + tenir",
          en: "To hold on / stop motion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat/ist, participe angehalten).",
          en: "Vehicles stopping in past uses Perfekt (Present Perfect): 'Der Bus hat angehalten' ('The bus stopped').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Bus hält an der Ampel an.",
            v2Token: "hält",
            closingToken: "an",
            natural: {
              fr: "The bus stops at the traffic light.",
              en: "The bus stops at the traffic light.",
            },
            literal: {
              fr: "The bus holds at the traffic-light on.",
              en: "The bus holds at the traffic-light on.",
            },
          },
          perfekt: {
            germanPlain: "Die Polizei hat den Wagen angehalten.",
            v2Token: "hat",
            closingToken: "angehalten",
            natural: {
              fr: "The police pulled over the car.",
              en: "The police pulled over the car.",
            },
            literal: {
              fr: "The police has the car on-held.",
              en: "The police has the car on-held.",
            },
          },
          nebensatz: {
            germanPlain: "Schau mal, ob der Bus dort anhält.",
            v2Token: "anhält",
            closingToken: "",
            natural: {
              fr: "Check if the bus stops there.",
              en: "Check if the bus stops there.",
            },
            literal: {
              fr: "Look once if the bus there on-holds.",
              en: "Look once if the bus there on-holds.",
            },
          },
        },
      },
      {
        id: "lex_v_behalten_01",
        rootId: "root_v_halten",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "behalten",
        syllables: "be·hal·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "hielt",
        partizipII: "behalten",
        cefr: "B1",
        frequencyRank: 288,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-ral-tène",
          en: "be-HAHL-ten",
        },
        natural: {
          fr: "garder, retenir",
          en: "To keep / retain",
        },
        literal: {
          fr: "be- (garder) + tenir",
          en: "To be-hold / retain",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe behalten).",
          en: "Keeping an item is Präsens (Present Tense) ('Du kannst es behalten' : 'You can keep it') or Perfekt (Present Perfect) ('Er hat es behalten' : 'He kept it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Du kannst das Buch als Geschenk behalten.",
            v2Token: "behalten",
            closingToken: "",
            natural: {
              fr: "You can keep the book as a gift.",
              en: "You can keep the book as a gift.",
            },
            literal: {
              fr: "You can the book as gift be-hold.",
              en: "You can the book as gift be-hold.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das Restgeld behalten.",
            v2Token: "hat",
            closingToken: "behalten",
            natural: {
              fr: "He kept the change.",
              en: "He kept the change.",
            },
            literal: {
              fr: "He has the remaining-money be-held.",
              en: "He has the remaining-money be-held.",
            },
          },
          nebensatz: {
            germanPlain: "Ich bin froh, dass du die Idee behältst.",
            v2Token: "behältst",
            closingToken: "",
            natural: {
              fr: "I am glad that you are keeping the idea.",
              en: "I am glad that you are keeping the idea.",
            },
            literal: {
              fr: "I am glad that you the idea be-holdest.",
              en: "I am glad that you the idea be-holdest.",
            },
          },
        },
      },
      {
        id: "lex_v_unterhalten_01",
        rootId: "root_v_halten",
        prefixId: "pfx_unter_dual",
        prefix: "unter-",
        verb: "unterhalten",
        syllables: "unter·hal·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "über + Akk (sich)",
        praeteritumRoot: "hielt",
        partizipII: "unterhalten",
        cefr: "B1",
        frequencyRank: 295,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ounn-tair-RAL-tène",
          en: "oon-ter-HAHL-ten",
        },
        natural: {
          fr: "discuter, divertir",
          en: "To converse / chat / entertain",
        },
        literal: {
          fr: "unter- (discuter) + tenir",
          en: "To under-hold / converse",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe unterhalten).",
          en: "Conversing in past uses Perfekt (Present Perfect): 'Wir haben uns gut unterhalten' ('We had a good conversation').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir unterhalten uns über Sprachen.",
            v2Token: "unterhalten",
            closingToken: "",
            natural: {
              fr: "We enjoy chatting about languages.",
              en: "We enjoy chatting about languages.",
            },
            literal: {
              fr: "We under-hold ourselves about languages.",
              en: "We under-hold ourselves about languages.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben sich gut unterhalten.",
            v2Token: "haben",
            closingToken: "unterhalten",
            natural: {
              fr: "They had a good conversation.",
              en: "They had a good conversation.",
            },
            literal: {
              fr: "They have themselves well under-held.",
              en: "They have themselves well under-held.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist schön, wenn man sich gut unterhält.",
            v2Token: "unterhält",
            closingToken: "",
            natural: {
              fr: "It is nice when people have a good chat.",
              en: "It is nice when people have a good chat.",
            },
            literal: {
              fr: "It is nice when one self well under-holds.",
              en: "It is nice when one self well under-holds.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_setzen",
    categoryId: "cat_position",
    root: "setzen",
    syllables: "set·zen",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 52,
    presentDuStem: "setz",
    presentErForm: "setzt",
    praeteritumIch: "setzte",
    partizipII: "gesetzt",
    auxiliary: "hat",
    phonetics: {
      fr: "ZET-tsène",
      en: "ZET-zen",
    },
    natural: {
      fr: "asseoir, poser, fixer",
      en: "To set / put",
    },
    literal: {
      fr: "mettre en place",
      en: "To set / Place in a seated upright position",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gesetzt).",
      en: "Sitting down uses Perfekt (Present Perfect): 'Er hat sich auf den Stuhl gesetzt' ('He sat down on the chair').",
    },
    derivatives: [
      {
        id: "lex_v_umsetzen_01",
        rootId: "root_v_setzen",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umsetzen",
        syllables: "um·set·zen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "setzte",
        partizipII: "umgesetzt",
        cefr: "B1",
        frequencyRank: 596,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUME-zet-tsène",
          en: "OOM-zet-zen",
        },
        natural: {
          fr: "mettre en œuvre, concrétiser",
          en: "To implement / execute",
        },
        literal: {
          fr: "um- (mettre en œuvre) + asseoir",
          en: "To set around into action",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe umgesetzt).",
          en: "Implementing plans uses Perfekt (Present Perfect): 'Wir haben die Idee umgesetzt' ('We implemented the idea').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er setzt den Plan um.",
            v2Token: "setzt",
            closingToken: "um",
            natural: {
              fr: "He implements the plan.",
              en: "He implements the plan.",
            },
            literal: {
              fr: "He sets the plan around.",
              en: "He sets the plan around.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Projekt umgesetzt.",
            v2Token: "haben",
            closingToken: "umgesetzt",
            natural: {
              fr: "They executed the project.",
              en: "They executed the project.",
            },
            literal: {
              fr: "They have the project around-set.",
              en: "They have the project around-set.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, wie man die Idee umsetzt.",
            v2Token: "umsetzt",
            closingToken: "",
            natural: {
              fr: "It is important how one implements the idea.",
              en: "It is important how one implements the idea.",
            },
            literal: {
              fr: "Important is how one the idea around-sets.",
              en: "Important is how one the idea around-sets.",
            },
          },
        },
      },
      {
        id: "lex_v_durchsetzen_01",
        rootId: "root_v_setzen",
        prefixId: "pfx_durch_dual",
        prefix: "durch-",
        verb: "durchsetzen",
        syllables: "durch·set·zen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "setzte",
        partizipII: "durchgesetzt",
        cefr: "B1",
        frequencyRank: 603,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "DORCHE-zet-tsène",
          en: "DOORCH-zet-zen",
        },
        natural: {
          fr: "faire appliquer, s'imposer",
          en: "To enforce / assert oneself",
        },
        literal: {
          fr: "durch- (faire appliquer) + asseoir",
          en: "To set through obstacle",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe durchgesetzt).",
          en: "Enforcing rules uses Perfekt (Present Perfect): 'Er hat seine Meinung durchgesetzt' ('He enforced his opinion').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er setzt seinen Willen durch.",
            v2Token: "setzt",
            closingToken: "durch",
            natural: {
              fr: "He asserts his will.",
              en: "He asserts his will.",
            },
            literal: {
              fr: "He sets his will through.",
              en: "He sets his will through.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat das Gesetz durchgesetzt.",
            v2Token: "hat",
            closingToken: "durchgesetzt",
            natural: {
              fr: "She enforced the law.",
              en: "She enforced the law.",
            },
            literal: {
              fr: "She has the law through-set.",
              en: "She has the law through-set.",
            },
          },
          nebensatz: {
            germanPlain: "Er weiß, wie man sich durchsetzt.",
            v2Token: "durchsetzt",
            closingToken: "",
            natural: {
              fr: "He knows how to assert oneself.",
              en: "He knows how to assert oneself.",
            },
            literal: {
              fr: "He knows how one oneself through-sets.",
              en: "He knows how one oneself through-sets.",
            },
          },
        },
      },
      {
        id: "lex_v_uebersetzen_sep_01",
        rootId: "root_v_setzen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "übersetzen",
        syllables: "Ü·BER·set·zen",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_uebersetzen_insep_01",
        stressVariantNote: {
          fr: "Accent sur ÜBER- (séparable) : faire passer d'une rive à l'autre (ferry).",
          en: "Stress on ÜBER- (separable): ferry physically across water.",
        },
        auxiliary: "ist",
        valency: "ans andere Ufer",
        praeteritumRoot: "setzte",
        partizipII: "übergesetzt",
        cefr: "C1",
        frequencyRank: 610,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "U-beur-zet-seun",
          en: "OO-ber-zet-sen",
        },
        natural: {
          fr: "traverser en bac / bateau",
          en: "To ferry across",
        },
        literal: {
          fr: "poser sur l'autre rive",
          en: "Set across to the other bank",
        },
        spokenRegisterNote: {
          fr: "Sens concret spatial -> séparable (Die Fähre setzt am Wannsee über).",
          en: "Concrete spatial crossing -> separable (Die Fähre setzt am Wannsee über).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Fähre setzt jede Stunde über den Wannsee über.",
            v2Token: "setzt",
            closingToken: "über",
            natural: {
              fr: "Le ferry traverse le Wannsee toutes les heures.",
              en: "The ferry crosses Lake Wannsee every hour.",
            },
            literal: {
              fr: "Le ferry pose chaque heure par-dessus.",
              en: "The ferry sets across hourly.",
            },
          },
          perfekt: {
            germanPlain: "Wir sind mit der Fähre nach Kladow übergesetzt.",
            v2Token: "sind",
            closingToken: "übergesetzt",
            natural: {
              fr: "Nous avons traversé en ferry jusqu'à Kladow.",
              en: "We ferried across to Kladow.",
            },
            literal: {
              fr: "Sommes vers Kladow traversés (über-ge-setzt).",
              en: "Are ferried-across to Kladow.",
            },
          },
          nebensatz: {
            germanPlain: "Wir warten am Steg, bis die Fähre übersetzt.",
            v2Token: "bis",
            closingToken: "übersetzt",
            natural: {
              fr: "Nous attendons au ponton jusqu'à ce que le ferry traverse.",
              en: "We wait at the pier until the ferry crosses.",
            },
            literal: {
              fr: "...jusqu'à ce que le ferry par-dessus-pose.",
              en: "...until the ferry across-sets.",
            },
          },
        },
      },
      {
        id: "lex_v_uebersetzen_insep_01",
        rootId: "root_v_setzen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "übersetzen",
        syllables: "ü·ber·SÉT·zen",
        stressedSyllableIndex: 2,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_uebersetzen_sep_01",
        stressVariantNote: {
          fr: "Accent sur -SÉT- (inséparable, sans -ge-) : traduire d'une langue à l'autre.",
          en: "Stress on -SÉT- (inseparable, no -ge-): translate between languages.",
        },
        auxiliary: "hat",
        valency: "in + Akk",
        praeteritumRoot: "setzte",
        partizipII: "übersetzt",
        cefr: "B1",
        frequencyRank: 215,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "u-beur-ZET-seun",
          en: "oo-ber-ZET-sen",
        },
        natural: {
          fr: "traduire (une langue)",
          en: "To translate",
        },
        literal: {
          fr: "transposer dans un autre code",
          en: "Transpose into another language",
        },
        spokenRegisterNote: {
          fr: "Sens abstrait linguistique -> inséparable (Ich übersetze den Vertrag, ich habe übersetzt).",
          en: "Abstract linguistic transfer -> inseparable (Ich übersetze den Vertrag, ich habe übersetzt).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie übersetzt das Zeugnis offiziell ins Deutsche.",
            v2Token: "übersetzt",
            closingToken: "",
            natural: {
              fr: "Elle traduit officiellement le diplôme en allemand.",
              en: "She officially translates the diploma into German.",
            },
            literal: {
              fr: "Elle traduit (soudé en V2) le diplôme.",
              en: "She translates (welded in V2) the diploma.",
            },
          },
          perfekt: {
            germanPlain: "Er hat den gesamten Prüfungsbericht auf Deutsch übersetzt.",
            v2Token: "hat",
            closingToken: "übersetzt",
            natural: {
              fr: "Il a traduit tout le rapport d'audit en allemand.",
              en: "He translated the entire audit report into German.",
            },
            literal: {
              fr: "Il a le rapport traduit (sans -ge-).",
              en: "He has translated the report (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Das Amt verlangt, dass ein Profi die Urkunde übersetzt.",
            v2Token: "dass",
            closingToken: "übersetzt",
            natural: {
              fr: "L'administration exige qu'un professionnel traduise l'acte.",
              en: "The office requires that a certified pro translate the certificate.",
            },
            literal: {
              fr: "...qu'un pro l'acte traduise.",
              en: "...that a pro translate the document.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_sitzen",
    categoryId: "cat_position",
    root: "sitzen",
    syllables: "sit·zen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 59,
    presentDuStem: "sitz",
    presentErForm: "sitzt",
    praeteritumIch: "saß",
    partizipII: "gesessen",
    auxiliary: "hat",
    phonetics: {
      fr: "ZIT-tsène",
      en: "ZIT-zen",
    },
    natural: {
      fr: "être assis",
      en: "To sit",
    },
    literal: {
      fr: "occuper une place assise",
      en: "To sit / Occupy a seat",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe gesessen).",
      en: 'Sitting is spoken in Präsens ("Er sitzt am Tisch" : "He is sitting at the table"); possessing uses Präsens/Perfekt.',
    },
    derivatives: [
      {
        id: "lex_v_besitzen_01",
        rootId: "root_v_sitzen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "besitzen",
        syllables: "be·sit·zen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "saß",
        partizipII: "besessen",
        cefr: "B1",
        frequencyRank: 848,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-zit-tsène",
          en: "be-ZIT-zen",
        },
        natural: {
          fr: "posséder, détenir",
          en: "To possess / own",
        },
        literal: {
          fr: "be- (posséder) + être assis",
          en: "To sit upon property / own",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (auxiliaire hat, participe besessen).",
          en: 'Ownership is predominantly spoken in Präsens: "Er besitzt zwei Häuser" ("He owns two houses").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er besitzt ein schönes Haus am See.",
            v2Token: "besitzt",
            closingToken: "",
            natural: {
              fr: "He owns a beautiful house by the lake.",
              en: "He owns a beautiful house by the lake.",
            },
            literal: {
              fr: "He possesses a beautiful house at-the lake.",
              en: "He possesses a beautiful house at-the lake.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat viel Land besessen.",
            v2Token: "hat",
            closingToken: "besessen",
            natural: {
              fr: "She owned a lot of land.",
              en: "She owned a lot of land.",
            },
            literal: {
              fr: "She has much land possessed.",
              en: "She has much land possessed.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass er ein Auto besitzt.",
            v2Token: "besitzt",
            closingToken: "",
            natural: {
              fr: "I know that he owns a car.",
              en: "I know that he owns a car.",
            },
            literal: {
              fr: "I know that he a car possesses.",
              en: "I know that he a car possesses.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_legen",
    categoryId: "cat_position",
    root: "legen",
    syllables: "le·gen",
    vowelLengthHint: "LONG",
    cefr: "A2",
    frequencyRank: 74,
    presentDuStem: "leg",
    presentErForm: "legt",
    praeteritumIch: "legte",
    partizipII: "gelegt",
    auxiliary: "hat",
    phonetics: {
      fr: "LÉ-gène",
      en: "LAY-gen",
    },
    natural: {
      fr: "poser à plat",
      en: "To lay / put flat",
    },
    literal: {
      fr: "mettre à l'horizontale",
      en: "To lay something flat horizontally",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gelegt).",
      en: "Placing objects in past uses Perfekt (Present Perfect): 'Ich habe das Buch auf den Tisch gelegt' ('I laid the book on the table').",
    },
    derivatives: [
      {
        id: "lex_v_ablegen_01",
        rootId: "root_v_legen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "ablegen",
        syllables: "ab·le·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "legte",
        partizipII: "abgelegt",
        cefr: "B1",
        frequencyRank: 533,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-lé-gène",
          en: "AHP-lay-gen",
        },
        natural: {
          fr: "ôter un manteau, passer un examen",
          en: "To take off coat / pass exam",
        },
        literal: {
          fr: "ab- (ôter un manteau) + poser à plat",
          en: "To lay off / deposit",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe abgelegt).",
          en: "Taking off coats or taking exams uses Perfekt (Present Perfect): 'Er hat die Prüfung erfolgreich abgelegt' ('He passed/took the exam successfully').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er legt seinen Mantel ab.",
            v2Token: "legt",
            closingToken: "ab",
            natural: {
              fr: "He takes off his coat.",
              en: "He takes off his coat.",
            },
            literal: {
              fr: "He lays his coat off.",
              en: "He lays his coat off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat die Prüfung abgelegt.",
            v2Token: "hat",
            closingToken: "abgelegt",
            natural: {
              fr: "She took/passed the exam.",
              en: "She took/passed the exam.",
            },
            literal: {
              fr: "She has the exam off-laid.",
              en: "She has the exam off-laid.",
            },
          },
          nebensatz: {
            germanPlain: "Er freut sich, dass er die Prüfung ablegt.",
            v2Token: "ablegt",
            closingToken: "",
            natural: {
              fr: "He is glad to take the exam.",
              en: "He is glad to take the exam.",
            },
            literal: {
              fr: "He is happy that he the exam off-lays.",
              en: "He is happy that he the exam off-lays.",
            },
          },
        },
      },
      {
        id: "lex_v_ueberlegen_01",
        rootId: "root_v_legen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "überlegen",
        syllables: "über·le·gen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "legte",
        partizipII: "überlegt",
        cefr: "B1",
        frequencyRank: 540,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "u-bair-LÉ-gène",
          en: "ue-ber-LAY-gen",
        },
        natural: {
          fr: "réfléchir, peser le pour et le contre",
          en: "To consider / ponder",
        },
        literal: {
          fr: "über- (réfléchir) + poser à plat",
          en: "To lay over in mind",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe überlegt).",
          en: "Pondering options uses Perfekt (Present Perfect): 'Ich habe mir das gut überlegt' ('I thought it through carefully').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er überlegt seine Antwort genau.",
            v2Token: "überlegt",
            closingToken: "",
            natural: {
              fr: "He considers his answer carefully.",
              en: "He considers his answer carefully.",
            },
            literal: {
              fr: "He considers his answer exactly.",
              en: "He considers his answer exactly.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe mir das gut überlegt.",
            v2Token: "habe",
            closingToken: "überlegt",
            natural: {
              fr: "I thought it over carefully.",
              en: "I thought it over carefully.",
            },
            literal: {
              fr: "I have to-me that well considered.",
              en: "I have to-me that well considered.",
            },
          },
          nebensatz: {
            germanPlain: "Gib mir Zeit, während ich es mir überlege.",
            v2Token: "überlege",
            closingToken: "",
            natural: {
              fr: "Give me time while I think it over.",
              en: "Give me time while I think it over.",
            },
            literal: {
              fr: "Give me time while I it to-me consider.",
              en: "Give me time while I it to-me consider.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_haengen",
    categoryId: "cat_position",
    root: "hängen",
    syllables: "hän·gen",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 105,
    presentDuStem: "häng",
    presentErForm: "hängt",
    praeteritumIch: "hing",
    partizipII: "gehangen",
    auxiliary: "hat",
    phonetics: {
      fr: "RENG-gène",
      en: "HENG-en",
    },
    natural: {
      fr: "pendre, être accroché",
      en: "To hang / depend",
    },
    literal: {
      fr: "être suspendu",
      en: "To hang / Suspend from above",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe gehangen).",
      en: 'Dependency is spoken in Präsens: "Es hängt vom Wetter ab" ("It depends on the weather").',
    },
    derivatives: [
      {
        id: "lex_v_abhaengen_01",
        rootId: "root_v_haengen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abhängen",
        syllables: "ab·hän·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "von + Dat",
        praeteritumRoot: "hing",
        partizipII: "abgehangen",
        cefr: "B1",
        frequencyRank: 827,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-reng-gène",
          en: "AHP-heng-en",
        },
        natural: {
          fr: "dépendre de",
          en: "To depend on / hang out",
        },
        literal: {
          fr: "ab- (dépendre de) + pendre",
          en: "To hang down from condition",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (auxiliaire hat, participe abgehangen).",
          en: 'The idiom is spoken 90%+ in Präsens: "Das hängt davon ab" ("That depends on it").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das hängt vom Wetter ab.",
            v2Token: "hängt",
            closingToken: "ab",
            natural: {
              fr: "That depends on the weather.",
              en: "That depends on the weather.",
            },
            literal: {
              fr: "That hangs from-the weather off.",
              en: "That hangs from-the weather off.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben am Wochenende abgehangen.",
            v2Token: "haben",
            closingToken: "abgehangen",
            natural: {
              fr: "We hung out over the weekend.",
              en: "We hung out over the weekend.",
            },
            literal: {
              fr: "We have on-the weekend off-hung.",
              en: "We have on-the weekend off-hung.",
            },
          },
          nebensatz: {
            germanPlain: "Wir entscheiden, sobald es davon abhängt.",
            v2Token: "abhängt",
            closingToken: "",
            natural: {
              fr: "We will decide as soon as it depends on that.",
              en: "We will decide as soon as it depends on that.",
            },
            literal: {
              fr: "We decide as-soon-as it from-it off-hangs.",
              en: "We decide as-soon-as it from-it off-hangs.",
            },
          },
        },
      },
      {
        id: "lex_v_anhaengen_01",
        rootId: "root_v_haengen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anhängen",
        syllables: "an·hän·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "an + Akk",
        praeteritumRoot: "hing",
        partizipII: "angehängt",
        cefr: "B1",
        frequencyRank: 834,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-reng-gène",
          en: "AHN-heng-en",
        },
        natural: {
          fr: "joindre un fichier, accrocher",
          en: "To attach (file) / append",
        },
        literal: {
          fr: "an- (joindre un fichier) + pendre",
          en: "To hang onto object",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe angehängt).",
          en: 'Attaching email files uses Perfekt: "Ich habe die Datei angehängt" ("I attached the file").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er hängt die Datei an die E-Mail an.",
            v2Token: "hängt",
            closingToken: "an",
            natural: {
              fr: "He attaches the file to the email.",
              en: "He attaches the file to the email.",
            },
            literal: {
              fr: "He hangs the file on the email onto.",
              en: "He hangs the file on the email onto.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Dokument angehängt.",
            v2Token: "habe",
            closingToken: "angehängt",
            natural: {
              fr: "I attached the document.",
              en: "I attached the document.",
            },
            literal: {
              fr: "I have the document onto-hung.",
              en: "I have the document onto-hung.",
            },
          },
          nebensatz: {
            germanPlain: "Prüfe, ob du die Datei anhängst.",
            v2Token: "anhängst",
            closingToken: "",
            natural: {
              fr: "Check if you attach the file.",
              en: "Check if you attach the file.",
            },
            literal: {
              fr: "Check if you the file onto-hang.",
              en: "Check if you the file onto-hang.",
            },
          },
        },
      },
    ],
  },
];
