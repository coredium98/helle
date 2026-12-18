import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_TRADE: VerbRoot[] = [
  {
    id: "root_v_geben",
    categoryId: "cat_trade",
    root: "geben",
    syllables: "ge·ben",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 11,
    presentDuStem: "gib",
    presentErForm: "gibt",
    praeteritumIch: "gab",
    partizipII: "gegeben",
    auxiliary: "hat",
    phonetics: {
      fr: "GUÉ-bène",
      en: "GAY-ben",
    },
    natural: {
      fr: "donner",
      en: "To give / hand",
    },
    literal: {
      fr: "remettre en main",
      en: "To give / pass over",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gegeben).",
      en: "Giving something in past uses Perfekt (Present Perfect): 'Er hat mir das Buch gegeben' ('He gave me the book').",
    },
    derivatives: [
      {
        id: "lex_v_abgeben_01",
        rootId: "root_v_geben",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abgeben",
        syllables: "ab·ge·ben",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / bei + Dat",
        praeteritumRoot: "gab",
        partizipII: "abgegeben",
        cefr: "B1",
        frequencyRank: 260,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-gué-bène",
          en: "AHP-gay-ben",
        },
        natural: {
          fr: "remettre, déposer un dossier",
          en: "To hand in / submit",
        },
        literal: {
          fr: "ab- (remettre) + donner",
          en: "To give off / hand away",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe abgegeben).",
          en: "Handing in forms/assignments uses Perfekt (Present Perfect): 'Hast du das Formular abgegeben?' ('Did you hand in the form?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er gibt die Hausaufgabe ab.",
            v2Token: "gibt",
            closingToken: "ab",
            natural: {
              fr: "He hands in his homework.",
              en: "He hands in his homework.",
            },
            literal: {
              fr: "He gives the homework off.",
              en: "He gives the homework off.",
            },
          },
          perfekt: {
            germanPlain: "Hast du das Formular abgegeben?",
            v2Token: "hat",
            closingToken: "abgegeben",
            natural: {
              fr: "Did you hand in the form?",
              en: "Did you hand in the form?",
            },
            literal: {
              fr: "Have you the form off-given?",
              en: "Have you the form off-given?",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, dass du den Schlüssel abgibst.",
            v2Token: "abgibst",
            closingToken: "",
            natural: {
              fr: "Don't forget to hand in the key.",
              en: "Don't forget to hand in the key.",
            },
            literal: {
              fr: "Forget not that you the key off-give.",
              en: "Forget not that you the key off-give.",
            },
          },
        },
      },
      {
        id: "lex_v_ausgeben_01",
        rootId: "root_v_geben",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausgeben",
        syllables: "aus·ge·ben",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "für + Akk",
        praeteritumRoot: "gab",
        partizipII: "ausgegeben",
        cefr: "B1",
        frequencyRank: 267,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-gué-bène",
          en: "OWS-gay-ben",
        },
        natural: {
          fr: "dépenser (de l'argent)",
          en: "To spend (money) / issue",
        },
        literal: {
          fr: "aus- (dépenser) + donner",
          en: "To give out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe ausgegeben).",
          en: "Spending money in past uses Perfekt (Present Perfect): 'Wir haben viel Geld ausgegeben' ('We spent a lot of money').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er gibt viel Geld für Bücher aus.",
            v2Token: "gibt",
            closingToken: "aus",
            natural: {
              fr: "He spends a lot of money on books.",
              en: "He spends a lot of money on books.",
            },
            literal: {
              fr: "He gives much money for books out.",
              en: "He gives much money for books out.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben zu viel Geld ausgegeben.",
            v2Token: "haben",
            closingToken: "ausgegeben",
            natural: {
              fr: "We spent too much money.",
              en: "We spent too much money.",
            },
            literal: {
              fr: "We have too much money out-given.",
              en: "We have too much money out-given.",
            },
          },
          nebensatz: {
            germanPlain: "Er schaut, wie viel er im Monat ausgibt.",
            v2Token: "ausgibt",
            closingToken: "",
            natural: {
              fr: "He monitors how much he spends per month.",
              en: "He monitors how much he spends per month.",
            },
            literal: {
              fr: "He watches how much he in-the month out-gives.",
              en: "He watches how much he in-the month out-gives.",
            },
          },
        },
      },
      {
        id: "lex_v_ergeben_01",
        rootId: "root_v_geben",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "ergeben",
        syllables: "er·ge·ben",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / sich",
        praeteritumRoot: "gab",
        partizipII: "ergeben",
        cefr: "B1",
        frequencyRank: 274,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-GUÉ-bène",
          en: "ehr-GAY-ben",
        },
        natural: {
          fr: "donner comme résultat",
          en: "To result in / yield / show",
        },
        literal: {
          fr: "er- (donner comme résultat) + donner",
          en: "To out-give / yield",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) (auxiliaire hat, participe ergeben).",
          en: "The phrase 'Das ergibt Sinn' ('That makes sense') is predominantly spoken in Präsens (Present Tense).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Studie ergibt ein klares Bild.",
            v2Token: "ergibt",
            closingToken: "",
            natural: {
              fr: "The study shows a clear picture.",
              en: "The study shows a clear picture.",
            },
            literal: {
              fr: "The study out-gives a clear picture.",
              en: "The study out-gives a clear picture.",
            },
          },
          perfekt: {
            germanPlain: "Die Recherche hat keine Hinweise ergaben.",
            v2Token: "hat",
            closingToken: "ergaben",
            natural: {
              fr: "The research yielded no clues.",
              en: "The research yielded no clues.",
            },
            literal: {
              fr: "The research has no clues out-given.",
              en: "The research has no clues out-given.",
            },
          },
          nebensatz: {
            germanPlain: "Wir warten ab, was die Analyse ergibt.",
            v2Token: "ergibt",
            closingToken: "",
            natural: {
              fr: "We are waiting to see what the analysis reveals.",
              en: "We are waiting to see what the analysis reveals.",
            },
            literal: {
              fr: "We wait out what the analysis out-gives.",
              en: "We wait out what the analysis out-gives.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_nehmen",
    categoryId: "cat_trade",
    root: "nehmen",
    syllables: "neh·men",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 16,
    presentDuStem: "nimm",
    presentErForm: "nimmt",
    praeteritumIch: "nahm",
    partizipII: "genommen",
    auxiliary: "hat",
    phonetics: {
      fr: "NÉ-mène",
      en: "NAY-men",
    },
    natural: {
      fr: "prendre",
      en: "To take / seize",
    },
    literal: {
      fr: "saisir vers soi",
      en: "To take / grasp",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe genommen).",
      en: "Taking an item in past uses Perfekt (Present Perfect): 'Ich habe das Geld genommen' ('I took the money').",
    },
    derivatives: [
      {
        id: "lex_v_annehmen_01",
        rootId: "root_v_nehmen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "annehmen",
        syllables: "an·neh·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "nahm",
        partizipII: "angenommen",
        cefr: "B1",
        frequencyRank: 239,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-né-mène",
          en: "AHN-nay-men",
        },
        natural: {
          fr: "accepter, supposer",
          en: "To accept / assume",
        },
        literal: {
          fr: "an- (accepter) + prendre",
          en: "To take on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angenommen).",
          en: "Accepting an offer in past uses Perfekt (Present Perfect): 'Er hat die Stelle angenommen' ('He accepted the job offer').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich nehme das Angebot gerne an.",
            v2Token: "nehme",
            closingToken: "an",
            natural: {
              fr: "I gladly accept the offer.",
              en: "I gladly accept the offer.",
            },
            literal: {
              fr: "I take the offer gladly on.",
              en: "I take the offer gladly on.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Stelle in Berlin angenommen.",
            v2Token: "hat",
            closingToken: "angenommen",
            natural: {
              fr: "He accepted the position in Berlin.",
              en: "He accepted the position in Berlin.",
            },
            literal: {
              fr: "He has the position in Berlin on-taken.",
              en: "He has the position in Berlin on-taken.",
            },
          },
          nebensatz: {
            germanPlain: "Wir stimmen zu, wenn wir das annehmen.",
            v2Token: "annehmen",
            closingToken: "",
            natural: {
              fr: "We agree if we assume that.",
              en: "We agree if we assume that.",
            },
            literal: {
              fr: "We agree if we that on-take.",
              en: "We agree if we that on-take.",
            },
          },
        },
      },
      {
        id: "lex_v_abnehmen_01",
        rootId: "root_v_nehmen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abnehmen",
        syllables: "ab·neh·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / an + Dat",
        praeteritumRoot: "nahm",
        partizipII: "abgenommen",
        cefr: "B1",
        frequencyRank: 246,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-né-mène",
          en: "AHP-nay-men",
        },
        natural: {
          fr: "maigrir, décrocher, diminuer",
          en: "To lose weight / decrease / answer phone",
        },
        literal: {
          fr: "ab- (maigrir) + prendre",
          en: "To take off",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe abgenommen).",
          en: "Losing weight in past uses Perfekt (Present Perfect): 'Sie hat drei Kilo abgenommen' ('She lost three kilos').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er nimmt durch Sport an Gewicht ab.",
            v2Token: "nimmt",
            closingToken: "ab",
            natural: {
              fr: "He is losing weight through sports.",
              en: "He is losing weight through sports.",
            },
            literal: {
              fr: "He takes through sports of weight off.",
              en: "He takes through sports of weight off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat drei Kilo abgenommen.",
            v2Token: "hat",
            closingToken: "abgenommen",
            natural: {
              fr: "She lost three kilos.",
              en: "She lost three kilos.",
            },
            literal: {
              fr: "She has three kilos off-taken.",
              en: "She has three kilos off-taken.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gut, wenn man gesund abnimmt.",
            v2Token: "abnimmt",
            closingToken: "",
            natural: {
              fr: "It is good when one loses weight healthily.",
              en: "It is good when one loses weight healthily.",
            },
            literal: {
              fr: "It is good when one healthily off-takes.",
              en: "It is good when one healthily off-takes.",
            },
          },
        },
      },
      {
        id: "lex_v_zunehmen_01",
        rootId: "root_v_nehmen",
        prefixId: "pfx_zu_sep",
        prefix: "zu-",
        verb: "zunehmen",
        syllables: "zu·neh·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "an + Dat",
        praeteritumRoot: "nahm",
        partizipII: "zugenommen",
        cefr: "B1",
        frequencyRank: 253,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "TSOU-né-mène",
          en: "TSOO-nay-men",
        },
        natural: {
          fr: "grossir, augmenter",
          en: "To gain weight / increase",
        },
        literal: {
          fr: "zu- (grossir) + prendre",
          en: "To take to / add on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe zugenommen).",
          en: "Gaining weight in past uses Perfekt (Present Perfect): 'Ich habe im Winter zugenommen' ('I gained weight in winter').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Bevölkerung nimmt stetig zu.",
            v2Token: "nimmt",
            closingToken: "zu",
            natural: {
              fr: "The population is steadily increasing.",
              en: "The population is steadily increasing.",
            },
            literal: {
              fr: "The population takes steadily to.",
              en: "The population takes steadily to.",
            },
          },
          perfekt: {
            germanPlain: "Im Winter habe ich etwas zugenommen.",
            v2Token: "habe",
            closingToken: "zugenommen",
            natural: {
              fr: "In the winter I gained some weight.",
              en: "In the winter I gained some weight.",
            },
            literal: {
              fr: "In-the winter have I somewhat to-taken.",
              en: "In-the winter have I somewhat to-taken.",
            },
          },
          nebensatz: {
            germanPlain: "Man sieht, dass das Interesse zunimmt.",
            v2Token: "zunimmt",
            closingToken: "",
            natural: {
              fr: "One sees that interest is increasing.",
              en: "One sees that interest is increasing.",
            },
            literal: {
              fr: "One sees that the interest to-takes.",
              en: "One sees that the interest to-takes.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_kaufen",
    categoryId: "cat_trade",
    root: "kaufen",
    syllables: "kau·fen",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A1",
    frequencyRank: 39,
    presentDuStem: "kauf",
    presentErForm: "kauft",
    praeteritumIch: "kaufte",
    partizipII: "gekauft",
    auxiliary: "hat",
    phonetics: {
      fr: "KOFF-ène",
      en: "KOW-fen",
    },
    natural: {
      fr: "acheter",
      en: "To buy",
    },
    literal: {
      fr: "acquérir contre paiement",
      en: "To buy / Exchange money for goods",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gekauft).",
      en: "Purchases in spoken German use Perfekt (Present Perfect): 'Ich habe ein Buch gekauft' ('I bought a book').",
    },
    derivatives: [
      {
        id: "lex_v_einkaufen_01",
        rootId: "root_v_kaufen",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einkaufen",
        syllables: "ein·kau·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "kaufte",
        partizipII: "eingekauft",
        cefr: "A1",
        frequencyRank: 407,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-koff-ène",
          en: "EYEN-kow-fen",
        },
        natural: {
          fr: "faire les courses",
          en: "To shop / buy groceries",
        },
        literal: {
          fr: "ein- (faire les courses) + acheter",
          en: "To buy into [store]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe eingekauft).",
          en: "Grocery shopping uses Perfekt (Present Perfect): 'Wir haben im Supermarkt eingekauft' ('We bought groceries').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie kauft samstags ein.",
            v2Token: "kauft",
            closingToken: "ein",
            natural: {
              fr: "She goes shopping on Saturdays.",
              en: "She goes shopping on Saturdays.",
            },
            literal: {
              fr: "She buys Saturdays in.",
              en: "She buys Saturdays in.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben Brot eingekauft.",
            v2Token: "haben",
            closingToken: "eingekauft",
            natural: {
              fr: "We bought bread.",
              en: "We bought bread.",
            },
            literal: {
              fr: "We have bread in-bought.",
              en: "We have bread in-bought.",
            },
          },
          nebensatz: {
            germanPlain: "Er fragt, wann wir einkaufen.",
            v2Token: "einkaufen",
            closingToken: "",
            natural: {
              fr: "He asks when we go shopping.",
              en: "He asks when we go shopping.",
            },
            literal: {
              fr: "He asks when we in-buy.",
              en: "He asks when we in-buy.",
            },
          },
        },
      },
      {
        id: "lex_v_verkaufen_01",
        rootId: "root_v_kaufen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verkaufen",
        syllables: "ver·kau·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + an + Akk",
        praeteritumRoot: "kaufte",
        partizipII: "verkauft",
        cefr: "B1",
        frequencyRank: 414,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-KOFF-ène",
          en: "fehr-KOW-fen",
        },
        natural: {
          fr: "vendre",
          en: "To sell",
        },
        literal: {
          fr: "ver- (vendre) + acheter",
          en: "To trade away for money",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verkauft).",
          en: "Selling items uses Perfekt (Present Perfect): 'Er hat sein Fahrrad verkauft' ('He sold his bicycle').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er verkauft sein Auto.",
            v2Token: "verkauft",
            closingToken: "",
            natural: {
              fr: "He is selling his car.",
              en: "He is selling his car.",
            },
            literal: {
              fr: "He sells his car.",
              en: "He sells his car.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Haus verkauft.",
            v2Token: "haben",
            closingToken: "verkauft",
            natural: {
              fr: "They sold the house.",
              en: "They sold the house.",
            },
            literal: {
              fr: "They have the house sold.",
              en: "They have the house sold.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass er das Auto verkauft.",
            v2Token: "verkauft",
            closingToken: "",
            natural: {
              fr: "I know that he sells the car.",
              en: "I know that he sells the car.",
            },
            literal: {
              fr: "I know that he the car sells.",
              en: "I know that he the car sells.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_tragen",
    categoryId: "cat_trade",
    root: "tragen",
    syllables: "tra·gen",
    vowelLengthHint: "LONG",
    cefr: "A2",
    frequencyRank: 50,
    presentDuStem: "träg",
    presentErForm: "trägt",
    praeteritumIch: "trug",
    partizipII: "getragen",
    auxiliary: "hat",
    phonetics: {
      fr: "TRA-gène",
      en: "TRAH-gen",
    },
    natural: {
      fr: "porter (vêtement ou charge)",
      en: "To carry / wear",
    },
    literal: {
      fr: "supporter un poids",
      en: "To carry weight / Wear clothing",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe getragen).",
      en: "Wearing clothes is spoken in Präsens (Present Tense) ('Sie trägt eine Jacke' : 'She is wearing a jacket'); past carrying uses Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_beitragen_01",
        rootId: "root_v_tragen",
        prefixId: "pfx_bei_sep",
        prefix: "bei-",
        verb: "beitragen",
        syllables: "bei·tra·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "zu + Dat",
        praeteritumRoot: "trug",
        partizipII: "beigetragen",
        cefr: "B1",
        frequencyRank: 477,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "BAÏE-tra-gène",
          en: "BYE-trah-gen",
        },
        natural: {
          fr: "contribuer à",
          en: "To contribute to",
        },
        literal: {
          fr: "bei- (contribuer à) + porter",
          en: "To carry to the pile",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe beigetragen).",
          en: "Contributing to success uses Perfekt (Present Perfect): 'Er hat viel zum Erfolg beigetragen' ('He contributed a lot to the success').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Jeder trägt zum Projekt bei.",
            v2Token: "trägt",
            closingToken: "bei",
            natural: {
              fr: "Everyone contributes to the project.",
              en: "Everyone contributes to the project.",
            },
            literal: {
              fr: "Everyone carries to-the project by.",
              en: "Everyone carries to-the project by.",
            },
          },
          perfekt: {
            germanPlain: "Er hat viel dazu beigetragen.",
            v2Token: "hat",
            closingToken: "beigetragen",
            natural: {
              fr: "He contributed a lot to it.",
              en: "He contributed a lot to it.",
            },
            literal: {
              fr: "He has much to-it by-carried.",
              en: "He has much to-it by-carried.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, dass du dazu beiträgst.",
            v2Token: "beiträgst",
            closingToken: "",
            natural: {
              fr: "I am happy that you are contributing to it.",
              en: "I am happy that you are contributing to it.",
            },
            literal: {
              fr: "I am happy that you to-it by-carry.",
              en: "I am happy that you to-it by-carry.",
            },
          },
        },
      },
      {
        id: "lex_v_uebertragen_01",
        rootId: "root_v_tragen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "übertragen",
        syllables: "über·tra·gen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + auf + Akk",
        praeteritumRoot: "trug",
        partizipII: "übertragen",
        cefr: "B1",
        frequencyRank: 484,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "u-bair-TRA-gène",
          en: "ue-ber-TRAH-gen",
        },
        natural: {
          fr: "transférer, retransmettre",
          en: "To transfer / broadcast",
        },
        literal: {
          fr: "über- (transférer) + porter",
          en: "To carry across",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe übertragen).",
          en: "Broadcasting matches or transferring data uses Perfekt (Present Perfect): 'Das Spiel wurde live übertragen' ('The match was broadcast live').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Sender überträgt das Spiel live.",
            v2Token: "überträgt",
            closingToken: "",
            natural: {
              fr: "The station broadcasts the game live.",
              en: "The station broadcasts the game live.",
            },
            literal: {
              fr: "The station transfers the game live.",
              en: "The station transfers the game live.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben die Rechte übertragen.",
            v2Token: "haben",
            closingToken: "übertragen",
            natural: {
              fr: "They transferred the rights.",
              en: "They transferred the rights.",
            },
            literal: {
              fr: "They have the rights transferred.",
              en: "They have the rights transferred.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass man die Daten überträgt.",
            v2Token: "überträgt",
            closingToken: "",
            natural: {
              fr: "It is important to transfer the data.",
              en: "It is important to transfer the data.",
            },
            literal: {
              fr: "Important is that one the data transfers.",
              en: "Important is that one the data transfers.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_bieten",
    categoryId: "cat_trade",
    root: "bieten",
    syllables: "bie·ten",
    vowelLengthHint: "LONG",
    cefr: "B1",
    frequencyRank: 77,
    presentDuStem: "biet",
    presentErForm: "bietet",
    praeteritumIch: "bot",
    partizipII: "geboten",
    auxiliary: "hat",
    phonetics: {
      fr: "BI-tène",
      en: "BEE-ten",
    },
    natural: {
      fr: "offrir, proposer",
      en: "To offer",
    },
    literal: {
      fr: "tendre une offre",
      en: "To offer / Present an opportunity or price",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe geboten).",
      en: "Presenting options uses Präsens (Present Tense) ('Das Hotel bietet guten Service' : 'The hotel offers good service'); past offers use Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_anbieten_01",
        rootId: "root_v_bieten",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anbieten",
        syllables: "an·bie·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "bot",
        partizipII: "angeboten",
        cefr: "B1",
        frequencyRank: 449,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-bi-tène",
          en: "AHN-bee-ten",
        },
        natural: {
          fr: "offrir, proposer",
          en: "To offer / provide",
        },
        literal: {
          fr: "an- (offrir) + offrir",
          en: "To offer towards",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angeboten).",
          en: "Offering help or food uses Perfekt (Present Perfect): 'Er hat mir Hilfe angeboten' ('He offered me help').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bietet ihm einen Kaffee an.",
            v2Token: "bietet",
            closingToken: "an",
            natural: {
              fr: "He offers him a coffee.",
              en: "He offers him a coffee.",
            },
            literal: {
              fr: "He offers to-him a coffee at.",
              en: "He offers to-him a coffee at.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat Hilfe angeboten.",
            v2Token: "hat",
            closingToken: "angeboten",
            natural: {
              fr: "She offered help.",
              en: "She offered help.",
            },
            literal: {
              fr: "She has help at-offered.",
              en: "She has help at-offered.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du deine Hilfe anbietest.",
            v2Token: "anbietest",
            closingToken: "",
            natural: {
              fr: "Good that you are offering your help.",
              en: "Good that you are offering your help.",
            },
            literal: {
              fr: "Good that you your help at-offer.",
              en: "Good that you your help at-offer.",
            },
          },
        },
      },
      {
        id: "lex_v_verbieten_01",
        rootId: "root_v_bieten",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verbieten",
        syllables: "ver·bie·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "bot",
        partizipII: "verboten",
        cefr: "B1",
        frequencyRank: 456,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-BI-tène",
          en: "fehr-BEE-ten",
        },
        natural: {
          fr: "interdire",
          en: "To forbid / ban",
        },
        literal: {
          fr: "ver- (interdire) + offrir",
          en: "To offer away into ban",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verboten).",
          en: "Forbidding actions uses Perfekt (Present Perfect): 'Der Arzt hat das Rauchen verboten' ('The doctor forbade smoking').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Gesetz verbietet das Parken.",
            v2Token: "verbietet",
            closingToken: "",
            natural: {
              fr: "The law prohibits parking.",
              en: "The law prohibits parking.",
            },
            literal: {
              fr: "The law forbids the parking.",
              en: "The law forbids the parking.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das verboten.",
            v2Token: "hat",
            closingToken: "verboten",
            natural: {
              fr: "He forbade that.",
              en: "He forbade that.",
            },
            literal: {
              fr: "He has that forbidden.",
              en: "He has that forbidden.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass man das verbietet.",
            v2Token: "verbietet",
            closingToken: "",
            natural: {
              fr: "I know that that is prohibited.",
              en: "I know that that is prohibited.",
            },
            literal: {
              fr: "I know that one that forbids.",
              en: "I know that one that forbids.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_fordern",
    categoryId: "cat_trade",
    root: "fordern",
    syllables: "for·dern",
    vowelLengthHint: "SHORT",
    cefr: "B1",
    frequencyRank: 108,
    presentDuStem: "forder",
    presentErForm: "fordert",
    praeteritumIch: "forderte",
    partizipII: "gefordert",
    auxiliary: "hat",
    phonetics: {
      fr: "FOR-dairne",
      en: "FOR-dern",
    },
    natural: {
      fr: "exiger, réclamer",
      en: "To demand / require",
    },
    literal: {
      fr: "demander formellement",
      en: "To demand / Claim as necessary",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe gefordert).",
      en: "Demanding rights uses Präsens, while past requests use Perfekt.",
    },
    derivatives: [
      {
        id: "lex_v_anfordern_01",
        rootId: "root_v_fordern",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anfordern",
        syllables: "an·for·dern",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "forderte",
        partizipII: "angefordert",
        cefr: "B1",
        frequencyRank: 799,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-for-dairne",
          en: "AHN-for-dern",
        },
        natural: {
          fr: "réclamer officiellement (une pièce)",
          en: "To request (documents/files)",
        },
        literal: {
          fr: "an- (réclamer officiellement) + exiger",
          en: "To demand towards oneself",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe angefordert).",
          en: 'Requesting documents uses Perfekt: "Ich habe die Unterlagen angefordert" ("I requested the documents").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Firma fordert die Berichte an.",
            v2Token: "fordert",
            closingToken: "an",
            natural: {
              fr: "The company requests the reports.",
              en: "The company requests the reports.",
            },
            literal: {
              fr: "The company demands the reports towards.",
              en: "The company demands the reports towards.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Formular angefordert.",
            v2Token: "habe",
            closingToken: "angefordert",
            natural: {
              fr: "I requested the form.",
              en: "I requested the form.",
            },
            literal: {
              fr: "I have the form towards-demanded.",
              en: "I have the form towards-demanded.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du die Dokumente anforderst.",
            v2Token: "anforderst",
            closingToken: "",
            natural: {
              fr: "Good that you are requesting the documents.",
              en: "Good that you are requesting the documents.",
            },
            literal: {
              fr: "Good that you the documents towards-demand.",
              en: "Good that you the documents towards-demand.",
            },
          },
        },
      },
      {
        id: "lex_v_erfordern_01",
        rootId: "root_v_fordern",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "erfordern",
        syllables: "er·for·dern",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "forderte",
        partizipII: "erfordert",
        cefr: "B1",
        frequencyRank: 806,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-FOR-dairne",
          en: "ehr-FOR-dern",
        },
        natural: {
          fr: "exiger, requérir",
          en: "To require / call for",
        },
        literal: {
          fr: "er- (exiger) + exiger",
          en: "To require out as prerequisite",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (auxiliaire hat, participe erfordert).",
          en: 'Necessity is spoken in Präsens: "Das erfordert viel Geduld" ("That requires a lot of patience").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Diese Arbeit erfordert viel Konzentration.",
            v2Token: "erfordert",
            closingToken: "",
            natural: {
              fr: "This work requires high concentration.",
              en: "This work requires high concentration.",
            },
            literal: {
              fr: "This work requires much concentration.",
              en: "This work requires much concentration.",
            },
          },
          perfekt: {
            germanPlain: "Das Projekt hat viel Mut erfordert.",
            v2Token: "hat",
            closingToken: "erfordert",
            natural: {
              fr: "The project required a lot of courage.",
              en: "The project required a lot of courage.",
            },
            literal: {
              fr: "The project has much courage required.",
              en: "The project has much courage required.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass diese Aufgabe Zeit erfordert.",
            v2Token: "erfordert",
            closingToken: "",
            natural: {
              fr: "I know that this task requires time.",
              en: "I know that this task requires time.",
            },
            literal: {
              fr: "I know that this task time requires.",
              en: "I know that this task time requires.",
            },
          },
        },
      },
    ],
  },
];
