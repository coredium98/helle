import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_PERCEPTION: VerbRoot[] = [
  {
    id: "root_v_sehen",
    categoryId: "cat_perception",
    root: "sehen",
    syllables: "se·hen",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 14,
    presentDuStem: "sieh",
    presentErForm: "sieht",
    praeteritumIch: "sah",
    partizipII: "gesehen",
    auxiliary: "hat",
    phonetics: {
      fr: "ZÉ-ène",
      en: "ZAY-en",
    },
    natural: {
      fr: "voir, regarder",
      en: "To see / watch / look",
    },
    literal: {
      fr: "percevoir par la vue",
      en: "To perceive visually",
    },
    spokenTense: "Perfekt (Present Perfect) & Präsens (Present Tense)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) & Präsens (Present Tense) (auxiliaire hat, participe gesehen).",
      en: "Seeing something live is Präsens (Present Tense); past seeing is spoken in Perfekt (Present Perfect): 'Hast du das gesehen?' ('Have you seen that?').",
    },
    derivatives: [
      {
        id: "lex_v_ansehen_01",
        rootId: "root_v_sehen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "ansehen",
        syllables: "an·se·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich Dat)",
        praeteritumRoot: "sah",
        partizipII: "angesehen",
        cefr: "B1",
        frequencyRank: 106,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-zé-ène",
          en: "AHN-zay-en",
        },
        natural: {
          fr: "regarder attentivement",
          en: "To watch / inspect / look at",
        },
        literal: {
          fr: "an- (regarder attentivement) + voir",
          en: "To look at / gaze upon",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angesehen).",
          en: "Watching a film/picture in the past uses Perfekt (Present Perfect): 'Ich habe mir den Film angesehen' ('I watched the movie').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Lukas sieht sich den neuen Film an.",
            v2Token: "sieht",
            closingToken: "an",
            natural: {
              fr: "Lukas is watching the new movie.",
              en: "Lukas is watching the new movie.",
            },
            literal: {
              fr: "Lukas sees to-himself the new movie at.",
              en: "Lukas sees to-himself the new movie at.",
            },
          },
          perfekt: {
            germanPlain: "Hast du dir das Bild genauer angesehen?",
            v2Token: "hat",
            closingToken: "angesehen",
            natural: {
              fr: "Did you take a closer look at the picture?",
              en: "Did you take a closer look at the picture?",
            },
            literal: {
              fr: "Have you to-yourself the picture closer at-seen?",
              en: "Have you to-yourself the picture closer at-seen?",
            },
          },
          nebensatz: {
            germanPlain: "Es lohnt sich, wenn man sich dieses Museum ansieht.",
            v2Token: "ansieht",
            closingToken: "",
            natural: {
              fr: "It is worth visiting this museum.",
              en: "It is worth visiting this museum.",
            },
            literal: {
              fr: "It pays off when one to-oneself this museum at-sees.",
              en: "It pays off when one to-oneself this museum at-sees.",
            },
          },
        },
      },
      {
        id: "lex_v_aussehen_01",
        rootId: "root_v_sehen",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "aussehen",
        syllables: "aus·se·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "wie / nach",
        praeteritumRoot: "sah",
        partizipII: "ausgesehen",
        cefr: "A1",
        frequencyRank: 113,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-zé-ène",
          en: "OWS-zay-en",
        },
        natural: {
          fr: "avoir l'air, paraître",
          en: "To look like / appear",
        },
        literal: {
          fr: "aus- (avoir l'air) + voir",
          en: "To look out / project appearance",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) (auxiliaire hat, participe ausgesehen).",
          en: "Describing current appearance is predominantly spoken in Präsens (Present Tense): 'Das sieht super aus' ('That looks great').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das neue Projekt sieht sehr gut aus.",
            v2Token: "sieht",
            closingToken: "aus",
            natural: {
              fr: "The new project looks very promising.",
              en: "The new project looks very promising.",
            },
            literal: {
              fr: "The new project sees very good out.",
              en: "The new project sees very good out.",
            },
          },
          perfekt: {
            germanPlain: "Er hat gestern ziemlich müde ausgesehen.",
            v2Token: "hat",
            closingToken: "ausgesehen",
            natural: {
              fr: "He looked quite tired yesterday.",
              en: "He looked quite tired yesterday.",
            },
            literal: {
              fr: "He has yesterday quite tired out-seen.",
              en: "He has yesterday quite tired out-seen.",
            },
          },
          nebensatz: {
            germanPlain: "Es sieht so aus, als ob es bald regnet.",
            v2Token: "regnet",
            closingToken: "",
            natural: {
              fr: "It looks like it will rain soon.",
              en: "It looks like it will rain soon.",
            },
            literal: {
              fr: "It sees so out as if it soon rains.",
              en: "It sees so out as if it soon rains.",
            },
          },
        },
      },
      {
        id: "lex_v_uebersehen_01",
        rootId: "root_v_sehen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "übersehen",
        syllables: "über·se·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "sah",
        partizipII: "übersehen",
        cefr: "B1",
        frequencyRank: 120,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "u-bair-ZÉ-ène",
          en: "ue-ber-ZAY-en",
        },
        natural: {
          fr: "ne pas remarquer, omettre",
          en: "To overlook / miss / fail to notice",
        },
        literal: {
          fr: "über- (ne pas remarquer) + voir",
          en: "To over-see / look past",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe übersehen).",
          en: "Overlooking a detail in the past uses Perfekt (Present Perfect): 'Ich habe das Schild übersehen' ('I overlooked the sign').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich übersehe oft kleine Fehler.",
            v2Token: "übersehe",
            closingToken: "",
            natural: {
              fr: "I often overlook small mistakes.",
              en: "I often overlook small mistakes.",
            },
            literal: {
              fr: "I over-see often small mistakes.",
              en: "I over-see often small mistakes.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Stoppschild übersehen.",
            v2Token: "habe",
            closingToken: "übersehen",
            natural: {
              fr: "I missed the stop sign.",
              en: "I missed the stop sign.",
            },
            literal: {
              fr: "I have the stop-sign over-seen.",
              en: "I have the stop-sign over-seen.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gefährlich, wenn man Signale übersieht.",
            v2Token: "übersieht",
            closingToken: "",
            natural: {
              fr: "It is dangerous when one misses signals.",
              en: "It is dangerous when one misses signals.",
            },
            literal: {
              fr: "It is dangerous when one signals over-sees.",
              en: "It is dangerous when one signals over-sees.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_finden",
    categoryId: "cat_perception",
    root: "finden",
    syllables: "fin·den",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 19,
    presentDuStem: "find",
    presentErForm: "findet",
    praeteritumIch: "fand",
    partizipII: "gefunden",
    auxiliary: "hat",
    phonetics: {
      fr: "FINN-dène",
      en: "FIN-den",
    },
    natural: {
      fr: "trouver",
      en: "To find",
    },
    literal: {
      fr: "tomber sur / découvrir",
      en: "To find / Discover something",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gefunden).",
      en: "Opinions are spoken in Präsens (Present Tense) ('Ich finde das gut' : 'I find that good'); discovering things uses Perfekt (Present Perfect) ('Er hat den Schlüssel gefunden' : 'He found the key').",
    },
    derivatives: [
      {
        id: "lex_v_erfinden_01",
        rootId: "root_v_finden",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "erfinden",
        syllables: "er·fin·den",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fand",
        partizipII: "erfunden",
        cefr: "B1",
        frequencyRank: 505,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-FINN-dène",
          en: "ehr-FIN-den",
        },
        natural: {
          fr: "inventer",
          en: "To invent / fabricate",
        },
        literal: {
          fr: "er- (inventer) + trouver",
          en: "To find out of nothing",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe erfunden).",
          en: "Inventing technology in past uses Perfekt (Present Perfect): 'Edison hat die Glühbirne erfunden' ('Edison invented the lightbulb').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Ingenieur erfindet eine neue Maschine.",
            v2Token: "erfindet",
            closingToken: "",
            natural: {
              fr: "The engineer invents a new machine.",
              en: "The engineer invents a new machine.",
            },
            literal: {
              fr: "The engineer invents a new machine.",
              en: "The engineer invents a new machine.",
            },
          },
          perfekt: {
            germanPlain: "Wer hat das Rad erfunden?",
            v2Token: "hat",
            closingToken: "erfunden",
            natural: {
              fr: "Who invented the wheel?",
              en: "Who invented the wheel?",
            },
            literal: {
              fr: "Who has the wheel invented?",
              en: "Who has the wheel invented?",
            },
          },
          nebensatz: {
            germanPlain: "Er erzählt eine Geschichte, die er erfindet.",
            v2Token: "erfindet",
            closingToken: "",
            natural: {
              fr: "He tells a story that he is fabricating.",
              en: "He tells a story that he is fabricating.",
            },
            literal: {
              fr: "He tells a story that he invents.",
              en: "He tells a story that he invents.",
            },
          },
        },
      },
      {
        id: "lex_v_stattfinden_01",
        rootId: "root_v_finden",
        prefixId: "pfx_statt_sep",
        prefix: "statt-",
        verb: "stattfinden",
        syllables: "statt·fin·den",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "in + Dat",
        praeteritumRoot: "fand",
        partizipII: "stattgefunden",
        cefr: "B1",
        frequencyRank: 512,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "CHTAT-finn-dène",
          en: "SHTAT-fin-den",
        },
        natural: {
          fr: "avoir lieu",
          en: "To take place / occur",
        },
        literal: {
          fr: "statt- (avoir lieu) + trouver",
          en: "To find place/location",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe stattgefunden).",
          en: "Events taking place use Präsens (Present Tense) ('Das Konzert findet heute statt' : 'The concert takes place today') or Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Treffen findet um 10 Uhr statt.",
            v2Token: "findet",
            closingToken: "statt",
            natural: {
              fr: "The meeting takes place at 10 o'clock.",
              en: "The meeting takes place at 10 o'clock.",
            },
            literal: {
              fr: "The meeting finds place at 10 o'clock.",
              en: "The meeting finds place at 10 o'clock.",
            },
          },
          perfekt: {
            germanPlain: "Das Spiel hat gestern stattgefunden.",
            v2Token: "hat",
            closingToken: "stattgefunden",
            natural: {
              fr: "The game took place yesterday.",
              en: "The game took place yesterday.",
            },
            literal: {
              fr: "The game has yesterday place-found.",
              en: "The game has yesterday place-found.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass die Konferenz morgen stattfindet.",
            v2Token: "stattfindet",
            closingToken: "",
            natural: {
              fr: "I know that the conference takes place tomorrow.",
              en: "I know that the conference takes place tomorrow.",
            },
            literal: {
              fr: "I know that the conference tomorrow place-finds.",
              en: "I know that the conference tomorrow place-finds.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_suchen",
    categoryId: "cat_perception",
    root: "suchen",
    syllables: "su·chen",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 48,
    presentDuStem: "such",
    presentErForm: "sucht",
    praeteritumIch: "suchte",
    partizipII: "gesucht",
    auxiliary: "hat",
    phonetics: {
      fr: "ZOU-kène",
      en: "ZOO-khen",
    },
    natural: {
      fr: "chercher",
      en: "To search / look for",
    },
    literal: {
      fr: "être en quête de",
      en: "To search / Look for something",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gesucht).",
      en: "Searching right now is Präsens (Present Tense) ('Ich suche den Schlüssel' : 'I am looking for the key'); completed search uses Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_besuchen_01",
        rootId: "root_v_suchen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "besuchen",
        syllables: "be·su·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "suchte",
        partizipII: "besucht",
        cefr: "B1",
        frequencyRank: 421,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-zou-kène",
          en: "be-ZOO-khen",
        },
        natural: {
          fr: "rendre visite, fréquenter",
          en: "To visit",
        },
        literal: {
          fr: "be- (rendre visite) + chercher",
          en: "To search out person / place",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe besucht).",
          en: "Visiting friends in past uses Perfekt (Present Perfect): 'Wir haben Oma besucht' ('We visited grandma').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er besucht seine Eltern.",
            v2Token: "besucht",
            closingToken: "",
            natural: {
              fr: "He is visiting his parents.",
              en: "He is visiting his parents.",
            },
            literal: {
              fr: "He visits his parents.",
              en: "He visits his parents.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben Berlin besucht.",
            v2Token: "haben",
            closingToken: "besucht",
            natural: {
              fr: "We visited Berlin.",
              en: "We visited Berlin.",
            },
            literal: {
              fr: "We have Berlin visited.",
              en: "We have Berlin visited.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn du uns besuchst.",
            v2Token: "besuchst",
            closingToken: "",
            natural: {
              fr: "I am happy when you visit us.",
              en: "I am happy when you visit us.",
            },
            literal: {
              fr: "I am happy when you us visit.",
              en: "I am happy when you us visit.",
            },
          },
        },
      },
      {
        id: "lex_v_versuchen_01",
        rootId: "root_v_suchen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "versuchen",
        syllables: "ver·su·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / + zu Inf",
        praeteritumRoot: "suchte",
        partizipII: "versucht",
        cefr: "B1",
        frequencyRank: 428,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-zou-kène",
          en: "fehr-ZOO-khen",
        },
        natural: {
          fr: "essayer, tenter",
          en: "To try / attempt",
        },
        literal: {
          fr: "ver- (essayer) + chercher",
          en: "To test through searching",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe versucht).",
          en: "Attempting something in past uses Perfekt (Present Perfect): 'Ich habe es versucht' ('I tried it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie versucht es noch einmal.",
            v2Token: "versucht",
            closingToken: "",
            natural: {
              fr: "She tries it once more.",
              en: "She tries it once more.",
            },
            literal: {
              fr: "She tries it once again.",
              en: "She tries it once again.",
            },
          },
          perfekt: {
            germanPlain: "Er hat alles versucht.",
            v2Token: "hat",
            closingToken: "versucht",
            natural: {
              fr: "He tried everything.",
              en: "He tried everything.",
            },
            literal: {
              fr: "He has all tried.",
              en: "He has all tried.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du es versuchst.",
            v2Token: "versuchst",
            closingToken: "",
            natural: {
              fr: "Good that you are trying it.",
              en: "Good that you are trying it.",
            },
            literal: {
              fr: "Good that you it try.",
              en: "Good that you it try.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schauen",
    categoryId: "cat_perception",
    root: "schauen",
    syllables: "schau·en",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A1",
    frequencyRank: 63,
    presentDuStem: "schau",
    presentErForm: "schaut",
    praeteritumIch: "schaute",
    partizipII: "geschaut",
    auxiliary: "hat",
    phonetics: {
      fr: "CHOU-ène",
      en: "SHOW-en",
    },
    natural: {
      fr: "regarder, jeter un œil",
      en: "To look / watch",
    },
    literal: {
      fr: "porter le regard",
      en: "To look with eyes",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire hat, participe geschaut).",
      en: 'Looking is spoken in Präsens ("Schau mal!" : "Look!"); past watching uses Perfekt.',
    },
    derivatives: [
      {
        id: "lex_v_anschauen_01",
        rootId: "root_v_schauen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anschauen",
        syllables: "an·schau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich Dat)",
        praeteritumRoot: "schaute",
        partizipII: "angeschaut",
        cefr: "B1",
        frequencyRank: 785,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-chou-ène",
          en: "AHN-show-en",
        },
        natural: {
          fr: "regarder",
          en: "To look at / watch",
        },
        literal: {
          fr: "an- (regarder) + regarder",
          en: "To look at / watch closely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe angeschaut).",
          en: 'Watching a video/picture uses Perfekt: "Ich habe mir das Video angeschaut" ("I watched the video").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaut sich das Foto an.",
            v2Token: "schaut",
            closingToken: "an",
            natural: {
              fr: "He is looking at the photo.",
              en: "He is looking at the photo.",
            },
            literal: {
              fr: "He looks to-himself the photo at.",
              en: "He looks to-himself the photo at.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben uns den Film angeschaut.",
            v2Token: "haben",
            closingToken: "angeschaut",
            natural: {
              fr: "We watched the movie.",
              en: "We watched the movie.",
            },
            literal: {
              fr: "We have to-ourselves the movie at-looked.",
              en: "We have to-ourselves the movie at-looked.",
            },
          },
          nebensatz: {
            germanPlain: "Sieh mal, wie er sich das Bild anschaut.",
            v2Token: "anschaut",
            closingToken: "",
            natural: {
              fr: "Look at how he is inspecting the picture.",
              en: "Look at how he is inspecting the picture.",
            },
            literal: {
              fr: "Look once how he to-himself the picture at-looks.",
              en: "Look once how he to-himself the picture at-looks.",
            },
          },
        },
      },
      {
        id: "lex_v_vorbeischauen_01",
        rootId: "root_v_schauen",
        prefixId: "pfx_vorbei_sep",
        prefix: "vorbei-",
        verb: "vorbeischauen",
        syllables: "vorbei·schau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "bei + Dat",
        praeteritumRoot: "schaute",
        partizipII: "vorbeigeschaut",
        cefr: "B1",
        frequencyRank: 792,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "for-BAÏ-chou-ène",
          en: "for-BYE-show-en",
        },
        natural: {
          fr: "passer faire un tour",
          en: "To drop by / pop in",
        },
        literal: {
          fr: "vorbei- (passer faire un tour) + regarder",
          en: "To look past / drop by",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat, participe vorbeigeschaut).",
          en: 'Popping in to visit friends uses Perfekt: "Er ist gestern vorbeigeschaut" ("He dropped by yesterday").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaut heute Nachmittag bei uns vorbei.",
            v2Token: "schaut",
            closingToken: "vorbei",
            natural: {
              fr: "He is dropping by our place this afternoon.",
              en: "He is dropping by our place this afternoon.",
            },
            literal: {
              fr: "He looks this afternoon by us past.",
              en: "He looks this afternoon by us past.",
            },
          },
          perfekt: {
            germanPlain: "Lukas hat kurz vorbeigeschaut.",
            v2Token: "hat",
            closingToken: "vorbeigeschaut",
            natural: {
              fr: "Lukas dropped by briefly.",
              en: "Lukas dropped by briefly.",
            },
            literal: {
              fr: "Lukas is briefly past-looked.",
              en: "Lukas is briefly past-looked.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn du bald vorbeischaust.",
            v2Token: "vorbeischaust",
            closingToken: "",
            natural: {
              fr: "I'll be happy if you drop by soon.",
              en: "I'll be happy if you drop by soon.",
            },
            literal: {
              fr: "I am happy when you soon past-look.",
              en: "I am happy when you soon past-look.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_greifen",
    categoryId: "cat_perception",
    root: "greifen",
    syllables: "grei·fen",
    vowelLengthHint: "DIPHTHONG",
    cefr: "B1",
    frequencyRank: 115,
    presentDuStem: "greif",
    presentErForm: "greift",
    praeteritumIch: "griff",
    partizipII: "gegriffen",
    auxiliary: "hat",
    phonetics: {
      fr: "GRAÏE-fène",
      en: "GRYE-fen",
    },
    natural: {
      fr: "saisir, attraper",
      en: "To grab / grasp",
    },
    literal: {
      fr: "refermer la main sur",
      en: "To grasp / Grab with fingers",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gegriffen).",
      en: "Grabbing an object uses Perfekt (Present Perfect): 'Er hat nach dem Stift gegriffen' ('He reached for the pen').",
    },
    derivatives: [
      {
        id: "lex_v_begreifen_01",
        rootId: "root_v_greifen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "begreifen",
        syllables: "be·grei·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "griff",
        partizipII: "begriffen",
        cefr: "B1",
        frequencyRank: 610,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-graïe-fène",
          en: "be-GRYE-fen",
        },
        natural: {
          fr: "saisir intellectuellement",
          en: "To comprehend / grasp",
        },
        literal: {
          fr: "be- (saisir intellectuellement) + saisir",
          en: "To grasp mentally around",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe begriffen).",
          en: "Comprehending concepts uses Perfekt (Present Perfect): 'Ich habe das endlich begriffen' ('I finally grasped that').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er begreift die Lösung schnell.",
            v2Token: "begreift",
            closingToken: "",
            natural: {
              fr: "He comprehends the solution quickly.",
              en: "He comprehends the solution quickly.",
            },
            literal: {
              fr: "He grasps the solution quickly.",
              en: "He grasps the solution quickly.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe den Zusammenhang begriffen.",
            v2Token: "habe",
            closingToken: "begriffen",
            natural: {
              fr: "I understood the context.",
              en: "I understood the context.",
            },
            literal: {
              fr: "I have the connection grasped.",
              en: "I have the connection grasped.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist schwer, bis man das begreift.",
            v2Token: "begreift",
            closingToken: "",
            natural: {
              fr: "It is hard until one comprehends that.",
              en: "It is hard until one comprehends that.",
            },
            literal: {
              fr: "It is hard until one that grasps.",
              en: "It is hard until one that grasps.",
            },
          },
        },
      },
      {
        id: "lex_v_angreifen_01",
        rootId: "root_v_greifen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "angreifen",
        syllables: "an·grei·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "griff",
        partizipII: "angegriffen",
        cefr: "B1",
        frequencyRank: 617,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-graïe-fène",
          en: "AHN-grye-fen",
        },
        natural: {
          fr: "attaquer",
          en: "To attack / charge",
        },
        literal: {
          fr: "an- (attaquer) + saisir",
          en: "To reach aggressively at",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angegriffen).",
          en: "Attacking in sports or military uses Perfekt (Present Perfect): 'Die Mannschaft hat angegriffen' ('The team attacked').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Hund greift nicht an.",
            v2Token: "greift",
            closingToken: "an",
            natural: {
              fr: "The dog does not attack.",
              en: "The dog does not attack.",
            },
            literal: {
              fr: "The dog grabs not at.",
              en: "The dog grabs not at.",
            },
          },
          perfekt: {
            germanPlain: "Die Spieler haben sofort angegriffen.",
            v2Token: "haben",
            closingToken: "angegriffen",
            natural: {
              fr: "The players attacked immediately.",
              en: "The players attacked immediately.",
            },
            literal: {
              fr: "The players have immediately at-grabbed.",
              en: "The players have immediately at-grabbed.",
            },
          },
          nebensatz: {
            germanPlain: "Ich hoffe nicht, dass man uns angreift.",
            v2Token: "angreift",
            closingToken: "",
            natural: {
              fr: "I hope people don't attack us.",
              en: "I hope people don't attack us.",
            },
            literal: {
              fr: "I hope not that one us at-grabs.",
              en: "I hope not that one us at-grabs.",
            },
          },
        },
      },
    ],
  },
];
