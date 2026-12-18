import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_MOTION: VerbRoot[] = [
  {
    id: "root_v_gehen",
    categoryId: "cat_motion",
    root: "gehen",
    syllables: "ge·hen",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 9,
    presentDuStem: "geh",
    presentErForm: "geht",
    praeteritumIch: "ging",
    partizipII: "gegangen",
    auxiliary: "ist",
    phonetics: {
      fr: "GUÉ-ène",
      en: "GAY-en",
    },
    natural: {
      fr: "aller, marcher",
      en: "To go / walk",
    },
    literal: {
      fr: "avancer à pied",
      en: "To go / walk / move on foot",
    },
    spokenTense: "Perfekt (Present Perfect) & Präsens (Present Tense)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) & Präsens (Present Tense) (auxiliaire ist, participe gegangen).",
      en: "Going somewhere in the past uses Perfekt (Present Perfect): 'Er ist nach Hause gegangen' ('He went home').",
    },
    derivatives: [
      {
        id: "lex_v_ausgehen_01",
        rootId: "root_v_gehen",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausgehen",
        syllables: "aus·ge·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "in / mit",
        praeteritumRoot: "ging",
        partizipII: "ausgegangen",
        cefr: "A1",
        frequencyRank: 176,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-gué-ène",
          en: "OWS-gay-en",
        },
        natural: {
          fr: "sortir, s'éteindre",
          en: "To go out / turn off / extinguish",
        },
        literal: {
          fr: "aus- (sortir) + aller",
          en: "To go out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe ausgegangen).",
          en: "Going out socially in past uses Perfekt (Present Perfect): 'Wir sind gestern ausgegangen' ('We went out yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir gehen heute Abend mit Freunden aus.",
            v2Token: "gehen",
            closingToken: "aus",
            natural: {
              fr: "We are going out with friends tonight.",
              en: "We are going out with friends tonight.",
            },
            literal: {
              fr: "We go tonight with friends out.",
              en: "We go tonight with friends out.",
            },
          },
          perfekt: {
            germanPlain: "Plötzlich ist das Licht ausgegangen.",
            v2Token: "ist",
            closingToken: "ausgegangen",
            natural: {
              fr: "Suddenly the light went out.",
              en: "Suddenly the light went out.",
            },
            literal: {
              fr: "Suddenly the light is out-gone.",
              en: "Suddenly the light is out-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Freitags ist der Tag, an dem wir ausgehen.",
            v2Token: "ausgehen",
            closingToken: "",
            natural: {
              fr: "Friday is the day when we go out.",
              en: "Friday is the day when we go out.",
            },
            literal: {
              fr: "Fridays is the day on which we out-go.",
              en: "Fridays is the day on which we out-go.",
            },
          },
        },
      },
      {
        id: "lex_v_vergehen_01",
        rootId: "root_v_gehen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "vergehen",
        syllables: "ver·ge·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "ist",
        valency: "-",
        praeteritumRoot: "ging",
        partizipII: "vergangen",
        cefr: "A1",
        frequencyRank: 183,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-GUÉ-ène",
          en: "fehr-GAY-en",
        },
        natural: {
          fr: "s'écouler (le temps)",
          en: "To pass / elapse (time)",
        },
        literal: {
          fr: "ver- (s'écouler) + aller",
          en: "To for-go / pass away",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire ist, participe vergangen).",
          en: "Idioms use Präsens (Present Tense) ('Die Zeit vergeht schnell' : 'Time passes quickly') while past elapsed time uses Perfekt (Present Perfect) ('Ein Jahr ist vergangen' : 'A year has passed').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Zeit vergeht im Urlaub wie im Flug.",
            v2Token: "vergeht",
            closingToken: "",
            natural: {
              fr: "Time flies by on vacation.",
              en: "Time flies by on vacation.",
            },
            literal: {
              fr: "The time for-goes in-the vacation like in-the flight.",
              en: "The time for-goes in-the vacation like in-the flight.",
            },
          },
          perfekt: {
            germanPlain: "Seit dem Treffen ist ein Jahr vergangen.",
            v2Token: "ist",
            closingToken: "vergangen",
            natural: {
              fr: "A year has passed since the meeting.",
              en: "A year has passed since the meeting.",
            },
            literal: {
              fr: "Since the meeting is a year for-gone.",
              en: "Since the meeting is a year for-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Wir merken nicht, wie schnell Stunden vergehen.",
            v2Token: "vergehen",
            closingToken: "",
            natural: {
              fr: "We don't notice how quickly hours pass.",
              en: "We don't notice how quickly hours pass.",
            },
            literal: {
              fr: "We notice not how quickly hours for-go.",
              en: "We notice not how quickly hours for-go.",
            },
          },
        },
      },
      {
        id: "lex_v_angehen_01",
        rootId: "root_v_gehen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "angehen",
        syllables: "an·ge·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat/ist",
        valency: "+ Akk",
        praeteritumRoot: "ging",
        partizipII: "angegangen",
        cefr: "B1",
        frequencyRank: 190,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-gué-ène",
          en: "AHN-gay-en",
        },
        natural: {
          fr: "concerner, s'allumer",
          en: "To concern / turn on",
        },
        literal: {
          fr: "an- (concerner) + aller",
          en: "To go at / touch upon",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) (auxiliaire hat/ist, participe angegangen).",
          en: "The common idiom is overwhelmingly spoken in Präsens (Present Tense): 'Das geht dich nichts an' ('That is none of your business').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das geht dich überhaupt nichts an!",
            v2Token: "geht",
            closingToken: "an",
            natural: {
              fr: "That is none of your business at all!",
              en: "That is none of your business at all!",
            },
            literal: {
              fr: "That goes you at-all nothing at!",
              en: "That goes you at-all nothing at!",
            },
          },
          perfekt: {
            germanPlain: "Das Straßenlicht ist endlich angegangen.",
            v2Token: "ist",
            closingToken: "angegangen",
            natural: {
              fr: "The street light finally turned on.",
              en: "The street light finally turned on.",
            },
            literal: {
              fr: "The street light is finally at-gone.",
              en: "The street light is finally at-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Das ist etwas, das alle angeht.",
            v2Token: "angeht",
            closingToken: "",
            natural: {
              fr: "That is something that concerns everyone.",
              en: "That is something that concerns everyone.",
            },
            literal: {
              fr: "That is something that all at-goes.",
              en: "That is something that all at-goes.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_kommen",
    categoryId: "cat_motion",
    root: "kommen",
    syllables: "kom·men",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 12,
    presentDuStem: "komm",
    presentErForm: "kommt",
    praeteritumIch: "kam",
    partizipII: "gekommen",
    auxiliary: "ist",
    phonetics: {
      fr: "KOM-mène",
      en: "KOM-men",
    },
    natural: {
      fr: "venir, arriver",
      en: "To come / arrive",
    },
    literal: {
      fr: "se déplacer vers ici",
      en: "To come / Move from point A to point B",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire ist, participe gekommen).",
      en: "Native speakers use Präsens (Present Tense) for present/future coming ('Er kommt' : 'He is coming') and Perfekt (Present Perfect) for past arrival ('Er ist gekommen' : 'He has come').",
    },
    derivatives: [
      {
        id: "lex_v_ankommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "ankommen",
        syllables: "an·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "in/an + Dat",
        praeteritumRoot: "kam",
        partizipII: "angekommen",
        cefr: "A1",
        frequencyRank: 22,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-kom-mène",
          en: "AHN-kom-men",
        },
        natural: {
          fr: "arriver à destination",
          en: "To arrive",
        },
        literal: {
          fr: "an- (arriver à destination) + venir",
          en: "To come at [destination]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe angekommen).",
          en: "Native speakers use Perfekt (Present Perfect) ~90% of the time in conversation: 'Der Zug ist angekommen' ('The train arrived / has arrived') rather than 'Der Zug kam an' ('The train arrived').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Zug kommt um 8 Uhr in Berlin an.",
            v2Token: "kommt",
            closingToken: "an",
            natural: {
              fr: "The train arrives in Berlin at 8 o'clock.",
              en: "The train arrives in Berlin at 8 o'clock.",
            },
            literal: {
              fr: "The train comes at 8 o'clock in Berlin at [destination].",
              en: "The train comes at 8 o'clock in Berlin at [destination].",
            },
          },
          perfekt: {
            germanPlain: "Der Zug ist pünktlich in Berlin angekommen.",
            v2Token: "ist",
            closingToken: "angekommen",
            natural: {
              fr: "The train arrived in Berlin on time.",
              en: "The train arrived in Berlin on time.",
            },
            literal: {
              fr: "The train is on time in Berlin at-come [arrived].",
              en: "The train is on time in Berlin at-come [arrived].",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass der Zug um 8 Uhr ankommt.",
            v2Token: "ankommt",
            closingToken: "",
            natural: {
              fr: "I know that the train arrives at 8 o'clock.",
              en: "I know that the train arrives at 8 o'clock.",
            },
            literal: {
              fr: "I know that the train at 8 o'clock at-comes.",
              en: "I know that the train at 8 o'clock at-comes.",
            },
          },
        },
      },
      {
        id: "lex_v_abkommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abkommen",
        syllables: "ab·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "von + Dat",
        praeteritumRoot: "kam",
        partizipII: "abgekommen",
        cefr: "B1",
        frequencyRank: 29,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-kom-mène",
          en: "AHP-kom-men",
        },
        natural: {
          fr: "dévier, s'écarter du sujet",
          en: "To deviate / stray off course",
        },
        literal: {
          fr: "ab- (dévier) + venir",
          en: "To come off [path]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe abgekommen).",
          en: "In spoken German, Perfekt (Present Perfect) is used to describe completed events: 'Das Auto ist abgekommen' ('The car strayed off / ran off').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Auto kommt von der Straße ab.",
            v2Token: "kommt",
            closingToken: "ab",
            natural: {
              fr: "The car strays off the road.",
              en: "The car strays off the road.",
            },
            literal: {
              fr: "The car comes off the road off.",
              en: "The car comes off the road off.",
            },
          },
          perfekt: {
            germanPlain: "Das Fahrzeug ist vom Weg abgekommen.",
            v2Token: "ist",
            closingToken: "abgekommen",
            natural: {
              fr: "The vehicle strayed from the path.",
              en: "The vehicle strayed from the path.",
            },
            literal: {
              fr: "The vehicle is off the path off-come.",
              en: "The vehicle is off the path off-come.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gefährlich, wenn man vom Weg abkommt.",
            v2Token: "abkommt",
            closingToken: "",
            natural: {
              fr: "It is dangerous when one strays from the path.",
              en: "It is dangerous when one strays from the path.",
            },
            literal: {
              fr: "It is dangerous when one off the path off-comes.",
              en: "It is dangerous when one off the path off-comes.",
            },
          },
        },
      },
      {
        id: "lex_v_mitkommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitkommen",
        syllables: "mit·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "mit + Dat",
        praeteritumRoot: "kam",
        partizipII: "mitgekommen",
        cefr: "B1",
        frequencyRank: 36,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-kom-mène",
          en: "MIT-kom-men",
        },
        natural: {
          fr: "venir avec, accompagner",
          en: "To come along / accompany",
        },
        literal: {
          fr: "mit- (venir avec) + venir",
          en: "To come with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire ist, participe mitgekommen).",
          en: "Extremely common in Präsens (Present Tense) invitations ('Kommst du mit?' : 'Are you coming along?') and Perfekt (Present Perfect) for completed actions ('Er ist mitgekommen' : 'He came along').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Lukas kommt heute Abend ins Kino mit.",
            v2Token: "kommt",
            closingToken: "mit",
            natural: {
              fr: "Lukas is coming along to the cinema tonight.",
              en: "Lukas is coming along to the cinema tonight.",
            },
            literal: {
              fr: "Lukas comes tonight into the cinema with.",
              en: "Lukas comes tonight into the cinema with.",
            },
          },
          perfekt: {
            germanPlain: "Lukas ist gestern gerne mitgekommen.",
            v2Token: "ist",
            closingToken: "mitgekommen",
            natural: {
              fr: "Lukas was happy to come along yesterday.",
              en: "Lukas was happy to come along yesterday.",
            },
            literal: {
              fr: "Lukas is yesterday gladly with-come.",
              en: "Lukas is yesterday gladly with-come.",
            },
          },
          nebensatz: {
            germanPlain: "Frag ihn, ob er ins Kino mitkommt.",
            v2Token: "mitkommt",
            closingToken: "",
            natural: {
              fr: "Ask him if he is coming along to the cinema.",
              en: "Ask him if he is coming along to the cinema.",
            },
            literal: {
              fr: "Ask him if he into the cinema with-comes.",
              en: "Ask him if he into the cinema with-comes.",
            },
          },
        },
      },
      {
        id: "lex_v_zurueckkommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_zurueck_sep",
        prefix: "zurück-",
        verb: "zurückkommen",
        syllables: "zurück·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "nach / aus",
        praeteritumRoot: "kam",
        partizipII: "zurückgekommen",
        cefr: "A1",
        frequencyRank: 43,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "tsou-RUKE-kom-mène",
          en: "tsoo-RUEK-kom-men",
        },
        natural: {
          fr: "revenir",
          en: "To return / come back",
        },
        literal: {
          fr: "zurück- (revenir) + venir",
          en: "To come back",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe zurückgekommen).",
          en: "Native speakers prefer Perfekt (Present Perfect) in daily conversation: 'Er ist gestern zurückgekommen' ('He returned yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wann kommst du aus dem Urlaub zurück?",
            v2Token: "kommst",
            closingToken: "zurück",
            natural: {
              fr: "When are you returning from vacation?",
              en: "When are you returning from vacation?",
            },
            literal: {
              fr: "When come you out of the vacation back?",
              en: "When come you out of the vacation back?",
            },
          },
          perfekt: {
            germanPlain: "Er ist gestern späten Abend zurückgekommen.",
            v2Token: "ist",
            closingToken: "zurückgekommen",
            natural: {
              fr: "He returned late yesterday evening.",
              en: "He returned late yesterday evening.",
            },
            literal: {
              fr: "He is yesterday late evening back-come.",
              en: "He is yesterday late evening back-come.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn du bald zurückkommst.",
            v2Token: "zurückkommst",
            closingToken: "",
            natural: {
              fr: "I will be happy when you return soon.",
              en: "I will be happy when you return soon.",
            },
            literal: {
              fr: "I rejoice myself when you soon back-come.",
              en: "I rejoice myself when you soon back-come.",
            },
          },
        },
      },
      {
        id: "lex_v_auskommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "auskommen",
        syllables: "aus·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "mit + Dat",
        praeteritumRoot: "kam",
        partizipII: "ausgekommen",
        cefr: "B1",
        frequencyRank: 50,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-kom-mène",
          en: "OWS-kom-men",
        },
        natural: {
          fr: "s'en sortir, bien s'entendre",
          en: "To get along / manage with",
        },
        literal: {
          fr: "aus- (s'en sortir) + venir",
          en: "To come out [with/manage]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) (auxiliaire ist, participe ausgekommen).",
          en: "Most commonly spoken in Präsens (Present Tense) to state current living states: 'Er kommt gut mit dem Geld aus' ('He gets by well with the money').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er kommt mit seinem Budget gut aus.",
            v2Token: "kommt",
            closingToken: "aus",
            natural: {
              fr: "He manages well on his budget.",
              en: "He manages well on his budget.",
            },
            literal: {
              fr: "He comes with his budget well out.",
              en: "He comes with his budget well out.",
            },
          },
          perfekt: {
            germanPlain: "Sie sind immer gut miteinander ausgekommen.",
            v2Token: "sind",
            closingToken: "ausgekommen",
            natural: {
              fr: "They always got along well with each other.",
              en: "They always got along well with each other.",
            },
            literal: {
              fr: "They are always well with-one-another out-come.",
              en: "They are always well with-one-another out-come.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist wichtig, dass man gut miteinander auskommt.",
            v2Token: "auskommt",
            closingToken: "",
            natural: {
              fr: "It is important that people get along well with each other.",
              en: "It is important that people get along well with each other.",
            },
            literal: {
              fr: "It is important that one well with-one-another out-comes.",
              en: "It is important that one well with-one-another out-comes.",
            },
          },
        },
      },
      {
        id: "lex_v_bekommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "bekommen",
        syllables: "be·kom·men",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "kam",
        partizipII: "bekommen",
        cefr: "B1",
        frequencyRank: 57,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-kom-mène",
          en: "be-KOM-men",
        },
        natural: {
          fr: "recevoir, obtenir",
          en: "To receive / get",
        },
        literal: {
          fr: "be- (recevoir) + venir",
          en: "To come-by / receive",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) & Präsens (Present Tense) (auxiliaire hat, participe bekommen).",
          en: "In conversational German, past receiving is Perfekt (Present Perfect): 'Ich habe ein Paket bekommen' ('I received a package').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bekommt morgen einen wichtigen Brief.",
            v2Token: "bekommt",
            closingToken: "",
            natural: {
              fr: "He will receive an important letter tomorrow.",
              en: "He will receive an important letter tomorrow.",
            },
            literal: {
              fr: "He receives tomorrow an important letter.",
              en: "He receives tomorrow an important letter.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe eine tolle Nachricht bekommen.",
            v2Token: "habe",
            closingToken: "bekommen",
            natural: {
              fr: "I received great news.",
              en: "I received great news.",
            },
            literal: {
              fr: "I have a great message received.",
              en: "I have a great message received.",
            },
          },
          nebensatz: {
            germanPlain: "Er freut sich, weil er ein Geschenk bekommt.",
            v2Token: "bekommt",
            closingToken: "",
            natural: {
              fr: "He is happy because he is getting a gift.",
              en: "He is happy because he is getting a gift.",
            },
            literal: {
              fr: "He rejoices himself because he a gift receives.",
              en: "He rejoices himself because he a gift receives.",
            },
          },
        },
        falseFriendAlert: {
          fr: "Faux-ami majeur : bekommen = recevoir / obtenir, jamais 'devenir' (werden).",
          en: "Major false friend: bekommen means 'to receive/get', never 'to become' (werden).",
        },
      },
      {
        id: "lex_v_vorkommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_vor_sep",
        prefix: "vor-",
        verb: "vorkommen",
        syllables: "vor·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "+ Dat",
        praeteritumRoot: "kam",
        partizipII: "vorgekommen",
        cefr: "B1",
        frequencyRank: 64,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "FOR-kom-mène",
          en: "FOHR-kom-men",
        },
        natural: {
          fr: "se produire, arriver",
          en: "To happen / seem to someone",
        },
        literal: {
          fr: "vor- (se produire) + venir",
          en: "To come forward / occur",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire ist, participe vorgekommen).",
          en: "Used in Präsens (Present Tense) for impressions ('Das kommt mir bekannt vor' : 'That seems familiar to me') and Perfekt (Present Perfect) for past occurrences ('Das ist vorgekommen' : 'That occurred / happened').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das kommt mir sehr bekannt vor.",
            v2Token: "kommt",
            closingToken: "vor",
            natural: {
              fr: "That seems very familiar to me.",
              en: "That seems very familiar to me.",
            },
            literal: {
              fr: "That comes to-me very known forward.",
              en: "That comes to-me very known forward.",
            },
          },
          perfekt: {
            germanPlain: "So etwas ist noch nie vorgekommen.",
            v2Token: "ist",
            closingToken: "vorgekommen",
            natural: {
              fr: "Such a thing has never happened before.",
              en: "Such a thing has never happened before.",
            },
            literal: {
              fr: "Such a thing is yet never forward-come.",
              en: "Such a thing is yet never forward-come.",
            },
          },
          nebensatz: {
            germanPlain: "Es kann sein, dass Fehler vorkommen.",
            v2Token: "vorkommen",
            closingToken: "",
            natural: {
              fr: "It is possible that mistakes occur.",
              en: "It is possible that mistakes occur.",
            },
            literal: {
              fr: "It can be that mistakes forward-come.",
              en: "It can be that mistakes forward-come.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_fahren",
    categoryId: "cat_motion",
    root: "fahren",
    syllables: "fah·ren",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 24,
    presentDuStem: "fähr",
    presentErForm: "fährt",
    praeteritumIch: "fuhr",
    partizipII: "gefahren",
    auxiliary: "ist",
    phonetics: {
      fr: "FAR-ène",
      en: "FAH-ren",
    },
    natural: {
      fr: "rouler, aller en véhicule",
      en: "To drive / travel by vehicle",
    },
    literal: {
      fr: "se déplacer sur roues/rails",
      en: "To move with a vehicle / drive",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire ist, participe gefahren).",
      en: "Driven movement in the past almost strictly uses Perfekt (Present Perfect): 'Ich bin gefahren' ('I drove / travelled').",
    },
    derivatives: [
      {
        id: "lex_v_abfahren_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abfahren",
        syllables: "ab·fah·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "von + Dat",
        praeteritumRoot: "fuhr",
        partizipII: "abgefahren",
        cefr: "B1",
        frequencyRank: 71,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-far-ène",
          en: "AHP-fah-ren",
        },
        natural: {
          fr: "partir (train, bus)",
          en: "To depart / leave",
        },
        literal: {
          fr: "ab- (partir) + rouler",
          en: "To drive off / depart",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe abgefahren).",
          en: "Past departures use Perfekt (Present Perfect): 'Der Zug ist abgefahren' ('The train departed / left').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der ICE fährt pünktlich um 09:15 Uhr ab.",
            v2Token: "fährt",
            closingToken: "ab",
            natural: {
              fr: "The train departs on time at 09:15.",
              en: "The train departs on time at 09:15.",
            },
            literal: {
              fr: "The ICE train drives on-time at 09:15 off.",
              en: "The ICE train drives on-time at 09:15 off.",
            },
          },
          perfekt: {
            germanPlain: "Der Bus ist vor fünf Minuten abgefahren.",
            v2Token: "ist",
            closingToken: "abgefahren",
            natural: {
              fr: "The bus departed five minutes ago.",
              en: "The bus departed five minutes ago.",
            },
            literal: {
              fr: "The bus is ago five minutes off-driven.",
              en: "The bus is ago five minutes off-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Beeil dich, bevor der Zug abfährt!",
            v2Token: "abfährt",
            closingToken: "",
            natural: {
              fr: "Hurry up before the train departs!",
              en: "Hurry up before the train departs!",
            },
            literal: {
              fr: "Hurry yourself before the train off-drives!",
              en: "Hurry yourself before the train off-drives!",
            },
          },
        },
      },
      {
        id: "lex_v_losfahren_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_los_sep",
        prefix: "los-",
        verb: "losfahren",
        syllables: "los·fah·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "-",
        praeteritumRoot: "fuhr",
        partizipII: "losgefahren",
        cefr: "A1",
        frequencyRank: 78,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "LOSS-far-ène",
          en: "LOHS-fah-ren",
        },
        natural: {
          fr: "démarrer, prendre la route",
          en: "To start driving / set off",
        },
        literal: {
          fr: "los- (démarrer) + rouler",
          en: "To drive loose / set off",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe losgefahren).",
          en: "Setting off in a car is spoken in Perfekt (Present Perfect): 'Wir sind losgefahren' ('We set off / drove off').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir fahren jetzt sofort mit dem Auto los.",
            v2Token: "fahren",
            closingToken: "los",
            natural: {
              fr: "We are setting off in the car right now.",
              en: "We are setting off in the car right now.",
            },
            literal: {
              fr: "We drive now immediately with the car loose.",
              en: "We drive now immediately with the car loose.",
            },
          },
          perfekt: {
            germanPlain: "Sie sind schon früh am Morgen losgefahren.",
            v2Token: "sind",
            closingToken: "losgefahren",
            natural: {
              fr: "They set off early in the morning.",
              en: "They set off early in the morning.",
            },
            literal: {
              fr: "They are already early in-the morning loose-driven.",
              en: "They are already early in-the morning loose-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Ruf mich an, wenn du losfährst.",
            v2Token: "losfährst",
            closingToken: "",
            natural: {
              fr: "Call me when you start driving.",
              en: "Call me when you start driving.",
            },
            literal: {
              fr: "Call me up when you loose-drive.",
              en: "Call me up when you loose-drive.",
            },
          },
        },
      },
      {
        id: "lex_v_erfahren_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "erfahren",
        syllables: "er·fah·ren",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fuhr",
        partizipII: "erfahren",
        cefr: "B1",
        frequencyRank: 85,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-FAR-ène",
          en: "ehr-FAH-ren",
        },
        natural: {
          fr: "apprendre une nouvelle, découvrir",
          en: "To learn / find out / experience",
        },
        literal: {
          fr: "er- (apprendre une nouvelle) + rouler",
          en: "To out-drive / acquire by experience",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe erfahren).",
          en: "Finding out news in spoken German uses Perfekt (Present Perfect): 'Ich habe es gestern erfahren' ('I found out about it yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich erfahre heute das Ergebnis der Prüfung.",
            v2Token: "erfahre",
            closingToken: "",
            natural: {
              fr: "I will find out the exam result today.",
              en: "I will find out the exam result today.",
            },
            literal: {
              fr: "I experience today the result of-the exam.",
              en: "I experience today the result of-the exam.",
            },
          },
          perfekt: {
            germanPlain: "Er hat erst gestern die Wahrheit erfahren.",
            v2Token: "hat",
            closingToken: "erfahren",
            natural: {
              fr: "He only learned the truth yesterday.",
              en: "He only learned the truth yesterday.",
            },
            literal: {
              fr: "He has only yesterday the truth experienced.",
              en: "He has only yesterday the truth experienced.",
            },
          },
          nebensatz: {
            germanPlain: "Sobald ich mehr erfahre, gebe ich Bescheid.",
            v2Token: "erfahre",
            closingToken: "",
            natural: {
              fr: "As soon as I find out more, I will let you know.",
              en: "As soon as I find out more, I will let you know.",
            },
            literal: {
              fr: "As-soon-as I more learn, give I notice.",
              en: "As-soon-as I more learn, give I notice.",
            },
          },
        },
      },
      {
        id: "lex_v_zurueckfahren_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_zurueck_sep",
        prefix: "zurück-",
        verb: "zurückfahren",
        syllables: "zurück·fah·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "nach + Dat",
        praeteritumRoot: "fuhr",
        partizipII: "zurückgefahren",
        cefr: "B1",
        frequencyRank: 92,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "tsou-RUKE-far-ène",
          en: "tsoo-RUEK-fah-ren",
        },
        natural: {
          fr: "rentrer en véhicule",
          en: "To drive back / return by vehicle",
        },
        literal: {
          fr: "zurück- (rentrer en véhicule) + rouler",
          en: "To drive back",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe zurückgefahren).",
          en: "Returning home by vehicle uses Perfekt (Present Perfect): 'Wir sind zurückgefahren' ('We drove back / returned').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Am Sonntag fahren wir nach München zurück.",
            v2Token: "fahren",
            closingToken: "zurück",
            natural: {
              fr: "On Sunday we are driving back to Munich.",
              en: "On Sunday we are driving back to Munich.",
            },
            literal: {
              fr: "On Sunday drive we to Munich back.",
              en: "On Sunday drive we to Munich back.",
            },
          },
          perfekt: {
            germanPlain: "Wir sind spät nachts zurückgefahren.",
            v2Token: "sind",
            closingToken: "zurückgefahren",
            natural: {
              fr: "We drove back late at night.",
              en: "We drove back late at night.",
            },
            literal: {
              fr: "We are late at-night back-driven.",
              en: "We are late at-night back-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Es war anstrengend, als wir zurückfuhren.",
            v2Token: "zurückfuhren",
            closingToken: "",
            natural: {
              fr: "It was exhausting when we drove back.",
              en: "It was exhausting when we drove back.",
            },
            literal: {
              fr: "It was tiring when we back-drove.",
              en: "It was tiring when we back-drove.",
            },
          },
        },
      },
      {
        id: "lex_v_mitfahren_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitfahren",
        syllables: "mit·fah·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "bei + Dat",
        praeteritumRoot: "fuhr",
        partizipII: "mitgefahren",
        cefr: "B1",
        frequencyRank: 99,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-far-ène",
          en: "MIT-fah-ren",
        },
        natural: {
          fr: "faire route avec",
          en: "To ride along / go with",
        },
        literal: {
          fr: "mit- (faire route avec) + rouler",
          en: "To drive with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire ist, participe mitgefahren).",
          en: "Riding along uses Perfekt (Present Perfect): 'Er ist im Auto mitgefahren' ('He rode along in the car').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er fährt mit uns mit.",
            v2Token: "fährt",
            closingToken: "mit",
            natural: {
              fr: "He rides along with us.",
              en: "He rides along with us.",
            },
            literal: {
              fr: "He drives with us with.",
              en: "He drives with us with.",
            },
          },
          perfekt: {
            germanPlain: "Sie ist mitgefahren.",
            v2Token: "ist",
            closingToken: "mitgefahren",
            natural: {
              fr: "She rode along.",
              en: "She rode along.",
            },
            literal: {
              fr: "She is with-driven.",
              en: "She is with-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Frag, ob du mitfahren kannst.",
            v2Token: "mitfahren",
            closingToken: "",
            natural: {
              fr: "Ask if you can ride along.",
              en: "Ask if you can ride along.",
            },
            literal: {
              fr: "Ask if you with-drive can.",
              en: "Ask if you with-drive can.",
            },
          },
        },
      },
      {
        id: "lex_v_umfahren_sep_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umfahren",
        syllables: "ÚM·fah·ren",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umfahren_insep_01",
        stressVariantNote: {
          fr: "Accent sur ÚM- (séparable) : percuter et renverser physiquement.",
          en: "Stress on ÚM- (separable): hit and knock down with a vehicle.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fuhr",
        partizipII: "umgefahren",
        cefr: "B2",
        frequencyRank: 340,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "OUM-fa-reun",
          en: "OOM-fah-ren",
        },
        natural: {
          fr: "renverser (en roulant)",
          en: "To run over / knock down",
        },
        literal: {
          fr: "rouler de façon à faire basculer (ÚM)",
          en: "Drive so as to topple over",
        },
        spokenRegisterNote: {
          fr: "Séparable au Perfekt avec -ge- : Er hat das Schild umgefahren.",
          en: "Separable in Perfekt with -ge-: Er hat das Schild umgefahren.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Lieferwagen fährt das Verkehrsschild um.",
            v2Token: "fährt",
            closingToken: "um",
            natural: {
              fr: "La camionnette renverse le panneau.",
              en: "The delivery van knocks over the road sign.",
            },
            literal: {
              fr: "La camionnette roule le panneau à terre.",
              en: "The van drives the sign over.",
            },
          },
          perfekt: {
            germanPlain: "Der Lieferwagen hat das Verkehrsschild umgefahren.",
            v2Token: "hat",
            closingToken: "umgefahren",
            natural: {
              fr: "La camionnette a renversé le panneau.",
              en: "The delivery van knocked over the sign.",
            },
            literal: {
              fr: "A le panneau renversé (um-ge-fahren).",
              en: "Has knocked-over the sign.",
            },
          },
          nebensatz: {
            germanPlain: "Ich sah, weil der Lieferwagen das Schild umfuhr.",
            v2Token: "weil",
            closingToken: "umfuhr",
            natural: {
              fr: "J'ai vu quand la camionnette a renversé le panneau.",
              en: "I saw as the van knocked over the sign.",
            },
            literal: {
              fr: "...parce que la camionnette le panneau renversa.",
              en: "...because the van toppled the sign.",
            },
          },
        },
      },
      {
        id: "lex_v_umfahren_insep_01",
        rootId: "root_v_fahren",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umfahren",
        syllables: "um·FÁH·ren",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umfahren_sep_01",
        stressVariantNote: {
          fr: "Accent sur -FÁH- (inséparable, sans -ge-) : contourner l'obstacle.",
          en: "Stress on -FÁH- (inseparable, no -ge-): drive around the obstacle.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fuhr",
        partizipII: "umfahren",
        cefr: "B2",
        frequencyRank: 345,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "oum-FA-reun",
          en: "oom-FAH-ren",
        },
        natural: {
          fr: "contourner en véhicule",
          en: "To bypass / drive around",
        },
        literal: {
          fr: "rouler autour d'une zone (um-)",
          en: "Drive around an area",
        },
        spokenRegisterNote: {
          fr: "Inséparable : aucun -ge- au Perfekt (Wir haben den Stau umfahren).",
          en: "Inseparable: never takes -ge- in Perfekt (Wir haben den Stau umfahren).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir umfahren heute die Baustelle auf der A100.",
            v2Token: "umfahren",
            closingToken: "",
            natural: {
              fr: "Nous contournons le chantier sur l'A100 aujourd'hui.",
              en: "Today we bypass the roadworks on the A100.",
            },
            literal: {
              fr: "Nous contournons-roulons le chantier.",
              en: "We around-drive the roadworks.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Stau in Mitte geschickt umfahren.",
            v2Token: "haben",
            closingToken: "umfahren",
            natural: {
              fr: "Nous avons habilement contourné le bouchon à Mitte.",
              en: "We cleverly drove around the traffic jam in Mitte.",
            },
            literal: {
              fr: "Nous avons le bouchon contourné (sans -ge-).",
              en: "We have bypassed the jam (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Es ging schneller, weil wir den Stau umfahren haben.",
            v2Token: "weil",
            closingToken: "umfahren haben",
            natural: {
              fr: "Ça a été plus vite parce que nous avons contourné le bouchon.",
              en: "It went faster because we bypassed the jam.",
            },
            literal: {
              fr: "...parce que nous le bouchon contourné avons.",
              en: "...because we bypassed the jam.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_bringen",
    categoryId: "cat_motion",
    root: "bringen",
    syllables: "brin·gen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 31,
    presentDuStem: "bring",
    presentErForm: "bringt",
    praeteritumIch: "brachte",
    partizipII: "gebracht",
    auxiliary: "hat",
    phonetics: {
      fr: "BRING-gène",
      en: "BRING-en",
    },
    natural: {
      fr: "apporter, amener",
      en: "To bring / take",
    },
    literal: {
      fr: "porter vers une cible",
      en: "To bring / Move object or person to destination",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens (Present Tense) & Perfekt (Present Perfect) (auxiliaire hat, participe gebracht).",
      en: "Spoken in Präsens (Present Tense) for bringing right now ('Bringst du Wasser mit?' : 'Are you bringing water along?') and Perfekt (Present Perfect) for past actions ('Er hat Blumen gebracht' : 'He brought flowers').",
    },
    derivatives: [
      {
        id: "lex_v_mitbringen_01",
        rootId: "root_v_bringen",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitbringen",
        syllables: "mit·brin·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "brachte",
        partizipII: "mitgebracht",
        cefr: "B1",
        frequencyRank: 316,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-bring-gène",
          en: "MIT-bring-en",
        },
        natural: {
          fr: "apporter avec soi",
          en: "To bring along",
        },
        literal: {
          fr: "mit- (apporter avec soi) + apporter",
          en: "To bring with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe mitgebracht).",
          en: "Bringing something along is spoken in Perfekt (Present Perfect): 'Ich habe Kuchen mitgebracht' ('I brought cake along').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bringt einen Freund mit.",
            v2Token: "bringt",
            closingToken: "mit",
            natural: {
              fr: "He brings a friend along.",
              en: "He brings a friend along.",
            },
            literal: {
              fr: "He brings a friend with.",
              en: "He brings a friend with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat Pizza mitgebracht.",
            v2Token: "hat",
            closingToken: "mitgebracht",
            natural: {
              fr: "She brought pizza along.",
              en: "She brought pizza along.",
            },
            literal: {
              fr: "She has pizza with-brought.",
              en: "She has pizza with-brought.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du Getränke mitbringst.",
            v2Token: "mitbringst",
            closingToken: "",
            natural: {
              fr: "Good that you bring drinks along.",
              en: "Good that you bring drinks along.",
            },
            literal: {
              fr: "Good that you drinks with-bring.",
              en: "Good that you drinks with-bring.",
            },
          },
        },
      },
      {
        id: "lex_v_anbringen_01",
        rootId: "root_v_bringen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anbringen",
        syllables: "an·brin·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "an + Dat / + Akk",
        praeteritumRoot: "brachte",
        partizipII: "angebracht",
        cefr: "B1",
        frequencyRank: 323,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-bring-gène",
          en: "AHN-bring-en",
        },
        natural: {
          fr: "fixer, poser au mur",
          en: "To attach / install",
        },
        literal: {
          fr: "an- (fixer) + apporter",
          en: "To bring at / onto",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angebracht).",
          en: "Installing items uses Perfekt (Present Perfect): 'Er hat das Schild angebracht' ('He attached the sign').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bringt das Bild an.",
            v2Token: "bringt",
            closingToken: "an",
            natural: {
              fr: "He mounts the picture.",
              en: "He mounts the picture.",
            },
            literal: {
              fr: "He brings the picture at.",
              en: "He brings the picture at.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben die Lampe angebracht.",
            v2Token: "haben",
            closingToken: "angebracht",
            natural: {
              fr: "We installed the lamp.",
              en: "We installed the lamp.",
            },
            literal: {
              fr: "We have the lamp at-brought.",
              en: "We have the lamp at-brought.",
            },
          },
          nebensatz: {
            germanPlain: "Er fragt, wie man das Schild anbringt.",
            v2Token: "anbringt",
            closingToken: "",
            natural: {
              fr: "He asks how to attach the sign.",
              en: "He asks how to attach the sign.",
            },
            literal: {
              fr: "He asks how one the sign at-brings.",
              en: "He asks how one the sign at-brings.",
            },
          },
        },
      },
      {
        id: "lex_v_beibringen_01",
        rootId: "root_v_bringen",
        prefixId: "pfx_bei_sep",
        prefix: "bei-",
        verb: "beibringen",
        syllables: "bei·brin·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "brachte",
        partizipII: "beigebracht",
        cefr: "B1",
        frequencyRank: 330,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "BAÏE-bring-gène",
          en: "BYE-bring-en",
        },
        natural: {
          fr: "enseigner, apprendre à qqn",
          en: "To teach / impart a skill",
        },
        literal: {
          fr: "bei- (enseigner) + apporter",
          en: "To bring by / to side",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe beigebracht).",
          en: "Teaching skills uses Perfekt (Present Perfect): 'Er hat mir Deutsch beigebracht' ('He taught me German').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie bringt ihm Gitarre bei.",
            v2Token: "bringt",
            closingToken: "bei",
            natural: {
              fr: "She teaches him guitar.",
              en: "She teaches him guitar.",
            },
            literal: {
              fr: "She brings to-him guitar by.",
              en: "She brings to-him guitar by.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mir das beigebracht.",
            v2Token: "hat",
            closingToken: "beigebracht",
            natural: {
              fr: "He taught me that.",
              en: "He taught me that.",
            },
            literal: {
              fr: "He has to-me that by-brought.",
              en: "He has to-me that by-brought.",
            },
          },
          nebensatz: {
            germanPlain: "Ich danke ihm, dass er mir das beibringt.",
            v2Token: "beibringt",
            closingToken: "",
            natural: {
              fr: "I thank him for teaching me that.",
              en: "I thank him for teaching me that.",
            },
            literal: {
              fr: "I thank him that he to-me that by-brings.",
              en: "I thank him that he to-me that by-brings.",
            },
          },
        },
      },
      {
        id: "lex_v_verbringen_01",
        rootId: "root_v_bringen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verbringen",
        syllables: "ver·brin·gen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "brachte",
        partizipII: "verbracht",
        cefr: "B1",
        frequencyRank: 337,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-BRING-gène",
          en: "fehr-BRING-en",
        },
        natural: {
          fr: "passer (du temps)",
          en: "To spend time",
        },
        literal: {
          fr: "ver- (passer) + apporter",
          en: "To pass time completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe verbracht).",
          en: "Spending time uses Perfekt (Present Perfect): 'Wir haben den Urlaub in Spanien verbracht' ('We spent the vacation in Spain').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie verbringt Zeit im Park.",
            v2Token: "verbringt",
            closingToken: "",
            natural: {
              fr: "She spends time in the park.",
              en: "She spends time in the park.",
            },
            literal: {
              fr: "She spends time in-the park.",
              en: "She spends time in-the park.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Tag dort verbracht.",
            v2Token: "haben",
            closingToken: "verbracht",
            natural: {
              fr: "We spent the day there.",
              en: "We spent the day there.",
            },
            literal: {
              fr: "We have the day there spent.",
              en: "We have the day there spent.",
            },
          },
          nebensatz: {
            germanPlain: "Er erzählt, wie er das Wochenende verbringt.",
            v2Token: "verbringt",
            closingToken: "",
            natural: {
              fr: "He tells how he spends the weekend.",
              en: "He tells how he spends the weekend.",
            },
            literal: {
              fr: "He tells how he the weekend spends.",
              en: "He tells how he the weekend spends.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_laufen",
    categoryId: "cat_motion",
    root: "laufen",
    syllables: "lau·fen",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A1",
    frequencyRank: 46,
    presentDuStem: "läuf",
    presentErForm: "läuft",
    praeteritumIch: "lief",
    partizipII: "gelaufen",
    auxiliary: "ist",
    phonetics: {
      fr: "LOU-fène",
      en: "LOW-fen",
    },
    natural: {
      fr: "courir, marcher, se dérouler",
      en: "To run / walk / progress",
    },
    literal: {
      fr: "filer en continu",
      en: "To run / Move on foot",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Präsens & Perfekt (auxiliaire ist, participe gelaufen).",
      en: 'Running right now is Präsens ("Er läuft schnell"); completed motion uses Perfekt ("Er ist gelaufen").',
    },
    derivatives: [
      {
        id: "lex_v_ablaufen_01",
        rootId: "root_v_laufen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "ablaufen",
        syllables: "ab·lau·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "-",
        praeteritumRoot: "lief",
        partizipII: "abgelaufen",
        cefr: "A1",
        frequencyRank: 757,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-lou-fène",
          en: "AHP-low-fen",
        },
        natural: {
          fr: "expirer, se dérouler",
          en: "To expire / run out / proceed",
        },
        literal: {
          fr: "ab- (expirer) + courir",
          en: "To run off to completion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire ist, participe abgelaufen).",
          en: 'Expired passports/deadlines use Perfekt: "Mein Pass ist abgelaufen" ("My passport expired").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Vertrag läuft Ende des Monats ab.",
            v2Token: "läuft",
            closingToken: "ab",
            natural: {
              fr: "The contract expires at the end of the month.",
              en: "The contract expires at the end of the month.",
            },
            literal: {
              fr: "The contract runs end of-the month off.",
              en: "The contract runs end of-the month off.",
            },
          },
          perfekt: {
            germanPlain: "Mein Visum ist gestern abgelaufen.",
            v2Token: "ist",
            closingToken: "abgelaufen",
            natural: {
              fr: "My visa expired yesterday.",
              en: "My visa expired yesterday.",
            },
            literal: {
              fr: "My visa is yesterday off-run.",
              en: "My visa is yesterday off-run.",
            },
          },
          nebensatz: {
            germanPlain: "Er erinnert mich, bevor die Frist abläuft.",
            v2Token: "abläuft",
            closingToken: "",
            natural: {
              fr: "He reminds me before the deadline expires.",
              en: "He reminds me before the deadline expires.",
            },
            literal: {
              fr: "He reminds me before the deadline off-runs.",
              en: "He reminds me before the deadline off-runs.",
            },
          },
        },
      },
      {
        id: "lex_v_verlaufen_01",
        rootId: "root_v_laufen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verlaufen",
        syllables: "ver·lau·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat/ist",
        valency: "sich",
        praeteritumRoot: "lief",
        partizipII: "verlaufen",
        cefr: "A1",
        frequencyRank: 764,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-LOU-fène",
          en: "fehr-LOW-fen",
        },
        natural: {
          fr: "se perdre, se passer",
          en: "To get lost / proceed",
        },
        literal: {
          fr: "ver- (se perdre) + courir",
          en: "To run astray into mistake",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (auxiliaire hat/ist, participe verlaufen).",
          en: 'Getting lost on foot uses Perfekt: "Wir haben uns im Wald verlaufen" ("We got lost in the forest").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Treffen verläuft sehr positiv.",
            v2Token: "verläuft",
            closingToken: "",
            natural: {
              fr: "The meeting is going very well.",
              en: "The meeting is going very well.",
            },
            literal: {
              fr: "The meeting proceeds very positively.",
              en: "The meeting proceeds very positively.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben uns in der Stadt verlaufen.",
            v2Token: "haben",
            closingToken: "verlaufen",
            natural: {
              fr: "We got lost in the city.",
              en: "We got lost in the city.",
            },
            literal: {
              fr: "We have ourselves in the city astray-run.",
              en: "We have ourselves in the city astray-run.",
            },
          },
          nebensatz: {
            germanPlain: "Ich hoffe, dass alles gut verläuft.",
            v2Token: "verläuft",
            closingToken: "",
            natural: {
              fr: "I hope that everything goes well.",
              en: "I hope that everything goes well.",
            },
            literal: {
              fr: "I hope that all well proceeds.",
              en: "I hope that all well proceeds.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_ziehen",
    categoryId: "cat_motion",
    root: "ziehen",
    syllables: "zie·hen",
    vowelLengthHint: "LONG",
    cefr: "A2",
    frequencyRank: 68,
    presentDuStem: "zieh",
    presentErForm: "zieht",
    praeteritumIch: "zog",
    partizipII: "gezogen",
    auxiliary: "hat",
    phonetics: {
      fr: "TSI-ène",
      en: "TSEE-en",
    },
    natural: {
      fr: "tirer, déménager",
      en: "To pull / move (house)",
    },
    literal: {
      fr: "exercer une traction / migrer",
      en: "To pull / drag / change location",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "En allemand parlé à Berlin, on privilégie Perfekt (Present Perfect) (auxiliaire hat, participe gezogen).",
      en: "Moving house or pulling something in past uses Perfekt (Present Perfect): 'Wir sind umgezogen' ('We moved house').",
    },
    derivatives: [
      {
        id: "lex_v_anziehen_01",
        rootId: "root_v_ziehen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anziehen",
        syllables: "an·zie·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich Dat)",
        praeteritumRoot: "zog",
        partizipII: "angezogen",
        cefr: "B1",
        frequencyRank: 197,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-tsi-ène",
          en: "AHN-tsee-en",
        },
        natural: {
          fr: "s'habiller, attirer",
          en: "To put on clothes / attract",
        },
        literal: {
          fr: "an- (s'habiller) + tirer",
          en: "To pull on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe angezogen).",
          en: "Dressing up in past uses Perfekt (Present Perfect): 'Sie hat sich einen Mantel angezogen' ('She put on a coat').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie zieht sich einen Mantel an.",
            v2Token: "zieht",
            closingToken: "an",
            natural: {
              fr: "She is putting on a coat.",
              en: "She is putting on a coat.",
            },
            literal: {
              fr: "She pulls to-herself a coat on.",
              en: "She pulls to-herself a coat on.",
            },
          },
          perfekt: {
            germanPlain: "Er hat ein rotes Hemd angezogen.",
            v2Token: "hat",
            closingToken: "angezogen",
            natural: {
              fr: "He put on a red shirt.",
              en: "He put on a red shirt.",
            },
            literal: {
              fr: "He has a red shirt on-pulled.",
              en: "He has a red shirt on-pulled.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist kalt, weshalb sie die Jacke anzieht.",
            v2Token: "anzieht",
            closingToken: "",
            natural: {
              fr: "It is cold, which is why she puts on her jacket.",
              en: "It is cold, which is why she puts on her jacket.",
            },
            literal: {
              fr: "It is cold which-is-why she the jacket on-pulls.",
              en: "It is cold which-is-why she the jacket on-pulls.",
            },
          },
        },
      },
      {
        id: "lex_v_umziehen_01",
        rootId: "root_v_ziehen",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umziehen",
        syllables: "um·zie·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat/ist",
        valency: "nach / in",
        praeteritumRoot: "zog",
        partizipII: "umgezogen",
        cefr: "A2",
        frequencyRank: 204,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUME-tsi-ène",
          en: "OOM-tsee-en",
        },
        natural: {
          fr: "déménager, se changer",
          en: "To move house / change clothes",
        },
        literal: {
          fr: "um- (déménager) + tirer",
          en: "To pull around / move around",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat/ist, participe umgezogen).",
          en: "Moving house in spoken German uses Perfekt (Present Perfect): 'Sie sind nach Berlin umgezogen' ('They moved to Berlin').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Familie Müller zieht nach Berlin um.",
            v2Token: "zieht",
            closingToken: "um",
            natural: {
              fr: "The Müller family is moving to Berlin.",
              en: "The Müller family is moving to Berlin.",
            },
            literal: {
              fr: "Müller family pulls to Berlin around.",
              en: "Müller family pulls to Berlin around.",
            },
          },
          perfekt: {
            germanPlain: "Sie sind in eine neue Wohnung umgezogen.",
            v2Token: "sind",
            closingToken: "umgezogen",
            natural: {
              fr: "They moved into a new apartment.",
              en: "They moved into a new apartment.",
            },
            literal: {
              fr: "They are into a new apartment around-pulled.",
              en: "They are into a new apartment around-pulled.",
            },
          },
          nebensatz: {
            germanPlain: "Ich helfe ihm, wenn er umzieht.",
            v2Token: "umzieht",
            closingToken: "",
            natural: {
              fr: "I will help him when he moves.",
              en: "I will help him when he moves.",
            },
            literal: {
              fr: "I help him when he around-pulls.",
              en: "I help him when he around-pulls.",
            },
          },
        },
      },
      {
        id: "lex_v_erziehen_01",
        rootId: "root_v_ziehen",
        prefixId: "pfx_er_insep",
        prefix: "er-",
        verb: "erziehen",
        syllables: "er·zie·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "zog",
        partizipII: "erzogen",
        cefr: "B1",
        frequencyRank: 211,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "air-TSI-ène",
          en: "ehr-TSEE-en",
        },
        natural: {
          fr: "élever, éduquer",
          en: "To raise / educate a child",
        },
        literal: {
          fr: "er- (élever) + tirer",
          en: "To out-pull / raise up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, privilégie le Perfekt (Present Perfect) (auxiliaire hat, participe erzogen).",
          en: "Raising children in past uses Perfekt (Present Perfect): 'Sie hat drei Kinder erzogen' ('She raised three children').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Eltern erziehen ihre Kinder mit Liebe.",
            v2Token: "erziehen",
            closingToken: "",
            natural: {
              fr: "Parents raise their children with love.",
              en: "Parents raise their children with love.",
            },
            literal: {
              fr: "Parents out-pull their children with love.",
              en: "Parents out-pull their children with love.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat drei Kinder alleine erzogen.",
            v2Token: "hat",
            closingToken: "erzogen",
            natural: {
              fr: "She raised three children on her own.",
              en: "She raised three children on her own.",
            },
            literal: {
              fr: "She has three children alone out-pulled.",
              en: "She has three children alone out-pulled.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist wichtig, Kinder gut zu erziehen.",
            v2Token: "erziehen",
            closingToken: "",
            natural: {
              fr: "It is important to raise children well.",
              en: "It is important to raise children well.",
            },
            literal: {
              fr: "It is important children well to out-pull.",
              en: "It is important children well to out-pull.",
            },
          },
        },
      },
    ],
  },
];
