import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_SPEECH: VerbRoot[] = [
  {
    id: "root_v_wissen",
    categoryId: "cat_speech",
    root: "wissen",
    syllables: "wis·sen",
    syllablesWithLength: "wis·sen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 15,
    presentIch: "weiß",
    presentDuStem: "weiß",
    presentErForm: "weiß",
    praeteritumIch: "wusste",
    partizipII: "gewusst",
    auxiliary: "hat",
    phonetics: {
      fr: "VIS-sène",
      en: "VIS-sen",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
    },
    l1Bridge: {
      fr: "Allié du français québécois : l'allemand distingue exactement « wissen » = savoir un fait ou une phrase (« ich weiß es nicht ») et « kennen » = connaître une personne ou un quartier ! Singulier irrégulier : « ich weiß, du weißt, er weiß ».",
      en: "Germanic cognate: 'wit / wisdom'. Unlike English 'know' (one verb for everything), German splits factual knowledge ('wissen': 'Ich weiß, wo...') from familiarity with people/places ('kennen').",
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
      fr: "À l'oral à Berlin, « wissen » préfère le Präteritum court : « Das wusste ich gar nicht! » (« Je ne savais pas ça pantoute ! »).",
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
        syllablesWithLength: "mit·wis·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "von + Dat",
        praeteritumRoot: "wusste",
        partizipII: "mitgewusst",
        cefr: "C1",
        frequencyRank: 640,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-vis-sène",
          en: "MIT-vis-sen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ». Attention au cas : gouverne « von + Dat » en allemand.",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Germanic cognate: 'wit / wisdom'. Watch government: 'von + Dat'.",
        },
        natural: {
          fr: "être au courant d'un secret",
          en: "To be aware of / share knowledge",
        },
        literal: {
          fr: "mit- (avec / conjointement) + détenir une information",
          en: "To know along with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « mitgewusst »).",
          en: "Shared knowledge uses Präsens (Present Tense): 'Er weiß davon mit' ('He shares knowledge of it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er weiß von dem Plan mit.",
            v2Token: "weiß",
            closingToken: "mit",
            natural: {
              fr: "Il est dans la confidence du plan.",
              en: "He is aware of the plan.",
            },
            literal: {
              fr: "Il sait du plan conjointement [mit].",
              en: "He knows of the plan with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat davon mitgewusst.",
            v2Token: "hat",
            closingToken: "mitgewusst",
            natural: {
              fr: "Elle était au courant.",
              en: "She was aware of it.",
            },
            literal: {
              fr: "Elle a de-cela conjointement-su [mit-ge-wusst].",
              en: "She has of-it with-known.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass er davon mitweiß.",
            v2Token: "mitweiß",
            closingToken: "",
            natural: {
              fr: "Je sais qu'il est au courant.",
              en: "I know that he is aware of it.",
            },
            literal: {
              fr: "Je sais qu'il de-cela conjointement-sait [mitweiß].",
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
    syllablesWithLength: "den·ken",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Verbe mixte (« denken / dachte / gedacht »). Pour « penser à qqn/qqch », l'allemand dit « denken an + Accusatif » (« Ich denke an dich »).",
      en: "Germanic cognate: 'think / thought / thought' <-> 'denken / dachte / gedacht' (Grimm shift: German d- = English th-, -cht = -ght!). 'Think of' = 'denken an + Acc'.",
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
      fr: "Très courant au Perfekt (« Das habe ich mir gedacht! » = « C'est bien ce que je pensais ! ») et au Präteritum court (« ich dachte »).",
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
        syllablesWithLength: "nāch·den·ken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "über + Akk",
        praeteritumRoot: "dachte",
        partizipII: "nachgedacht",
        cefr: "A2",
        frequencyRank: 134,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "NAK-denn-kène",
          en: "NAKH-denk-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Brique séparable « nach- » (après coup / vérification / approfondissement) : détachable en fin de phrase V2.",
          en: "Separable particle 'nach-' <-> English 'after / double-check' (follow up, reflect deeply, look up; splits in V2). Germanic cognate: 'think / thought / thought' <-> 'denken / dachte / gedacht' (Grimm shift: German d- = English th-, -cht = -ght!). Watch government: 'über + Akk'.",
        },
        natural: {
          fr: "réfléchir mûrement",
          en: "To reflect / ponder",
        },
        literal: {
          fr: "nach- (après / vérification) + former une pensée",
          en: "To think after / deeply",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « nachgedacht »).",
          en: "Reflecting uses Perfekt (Present Perfect): 'Ich habe darüber nachgedacht' ('I thought about it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er denkt über das Angebot nach.",
            v2Token: "denkt",
            closingToken: "nach",
            natural: {
              fr: "Il réfléchit à l'offre.",
              en: "He reflects on the offer.",
            },
            literal: {
              fr: "Il pense sur l'offre en-suivi [nach].",
              en: "He thinks over the offer after.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe lange nachgedacht.",
            v2Token: "habe",
            closingToken: "nachgedacht",
            natural: {
              fr: "J'ai longuement réfléchi.",
              en: "I reflected for a long time.",
            },
            literal: {
              fr: "J'ai longtemps après-pensé [nach-ge-dacht].",
              en: "I have long after-thought.",
            },
          },
          nebensatz: {
            germanPlain: "Gib mir Zeit, damit ich nachdenke.",
            v2Token: "nachdenke",
            closingToken: "",
            natural: {
              fr: "Laisse-moi du temps pour réfléchir.",
              en: "Give me time so I can reflect.",
            },
            literal: {
              fr: "Donne-moi du temps afin que j'après-pense [nachdenke].",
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
    syllablesWithLength: "spre·chen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
    },
    l1Bridge: {
      fr: "Mutation vocalique du radical au singulier (« ich spreche -> du sprichst, er spricht »). Pour « parler de qqch », utilise « sprechen über + Accusatif ».",
      en: "Germanic cognate: 'speak / spoke / spoken' <-> 'sprechen / sprach / gesprochen' (same 3-step Ablaut vowel melody e -> a -> o!).",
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
      fr: "Toujours au Perfekt dans la conversation : « Wir haben gestern darüber gesprochen » (« On s'en est parlé hier »).",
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
        syllablesWithLength: "be·spre·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "sprach",
        partizipII: "besprochen",
        cefr: "A2",
        frequencyRank: 166,
        cornelsenTopicId: "corn_a1b1_praesens_vokal",
        phonetics: {
          fr: "bEU-chprek-ène",
          en: "be-SHPREKH-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Germanic cognate: 'speak / spoke / spoken' <-> 'sprechen / sprach / gesprochen' (same 3-step Ablaut vowel melody e -> a -> o!).",
        },
        natural: {
          fr: "discuter en réunion",
          en: "To discuss / talk over",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + articuler la parole",
          en: "To speak about",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « besprochen »).",
          en: "Discussing topics uses Perfekt (Present Perfect): 'Wir haben das Thema besprochen' ('We discussed the topic').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Team bespricht die Details.",
            v2Token: "bespricht",
            closingToken: "",
            natural: {
              fr: "L'équipe examine les détails en réunion.",
              en: "The team discusses the details.",
            },
            literal: {
              fr: "L'équipe discute [bespricht] les détails.",
              en: "The team discusses the details.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben das Problem besprochen.",
            v2Token: "haben",
            closingToken: "besprochen",
            natural: {
              fr: "Nous avons discuté du problème.",
              en: "We discussed the problem.",
            },
            literal: {
              fr: "Nous avons le problème discuté [besprochen, sans ge-].",
              en: "We have the problem discussed.",
            },
          },
          nebensatz: {
            germanPlain: "Bevor wir entscheiden, müssen wir das besprechen.",
            v2Token: "besprechen",
            closingToken: "",
            natural: {
              fr: "Avant de trancher, nous devons en discuter.",
              en: "Before deciding, we must discuss that.",
            },
            literal: {
              fr: "Avant que nous décidions, devons-nous cela discuter [besprechen].",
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
        syllablesWithLength: "ver·spre·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "sprach",
        partizipII: "versprochen",
        cefr: "A2",
        frequencyRank: 158,
        cornelsenTopicId: "corn_a1b1_praesens_vokal",
        phonetics: {
          fr: "fair-CHPREK-ène",
          en: "fehr-SHPREKH-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart. Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Germanic cognate: 'speak / spoke / spoken' <-> 'sprechen / sprach / gesprochen' (same 3-step Ablaut vowel melody e -> a -> o!). Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "promettre",
          en: "To promise",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + articuler la parole",
          en: "To speak firmly to bind",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « versprochen »).",
          en: "Making a promise uses Perfekt (Present Perfect): 'Er hat es mir versprochen' ('He promised it to me').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich verspreche dir zu helfen.",
            v2Token: "verspreche",
            closingToken: "",
            natural: {
              fr: "Je te promets de t'aider.",
              en: "I promise to help you.",
            },
            literal: {
              fr: "Je promets [verspreche] à-toi d'aider.",
              en: "I promise to-you to help.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mir das Buch versprochen.",
            v2Token: "hat",
            closingToken: "versprochen",
            natural: {
              fr: "Il m'avait promis le livre.",
              en: "He promised me the book.",
            },
            literal: {
              fr: "Il a à-moi le livre promis [versprochen, sans ge-].",
              en: "He has to-me the book promised.",
            },
          },
          nebensatz: {
            germanPlain: "Ich hoffe, dass du hältst, was du versprichst.",
            v2Token: "versprichst",
            closingToken: "",
            natural: {
              fr: "J'espère que tu tiens ce que tu promets.",
              en: "I hope you keep what you promise.",
            },
            literal: {
              fr: "J'espère que tu tiens ce que tu promets [versprichst].",
              en: "I hope that you keep what you promise.",
            },
          },
        },
      },
      {
        id: "lex_v_widersprechen_01",
        rootId: "root_v_sprechen",
        prefixId: "pfx_wider_insep",
        prefix: "wider-",
        verb: "widersprechen",
        syllables: "wi·der·spre·chen",
        syllablesWithLength: "wī·der·spre·chen",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat",
        praeteritumRoot: "sprach",
        partizipII: "widersprochen",
        cefr: "B2",
        frequencyRank: 282,
        cornelsenTopicId: "corn_a1b1_praesens_vokal",
        phonetics: {
          fr: "vi-deur-CHPRÈ-heun",
          en: "vee-der-SHPREH-khen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Piège franco-québécois : on « contredit quelqu'un » directement en français, mais « widersprechen » exige toujours le Datif (« Ich widerspreche dem Bescheid »).",
          en: "Exact structural twin of Latinate 'contra-dict' ('speak against'), governing Dative ('der Rechnung widersprechen' = contest an invoice).",
        },
        natural: {
          fr: "contredire, contester officiellement (+ Dat)",
          en: "To contradict / object (+ Dat)",
        },
        literal: {
          fr: "wider- (contre) + parler à l'encontre",
          en: "Speak against",
        },
        falseFriendAlert: {
          fr: "Gouverne le Datif ('Ich widerspreche dem Bescheid' = je conteste l'avis officiel) et s'écrit wider- (sans ie).",
          en: "Takes Dative ('dem Bescheid widersprechen' = file a formal objection) and spells wider- without 'ie'.",
        },
        spokenRegisterNote: {
          fr: "Terme juridique et quotidien clé à Berlin, inséparable : Ich habe der Rechnung widersprochen.",
          en: "Key legal and everyday verb, inseparable: Ich habe der Rechnung widersprochen.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich widerspreche dieser Darstellung in zwei Punkten.",
            v2Token: "widerspreche",
            closingToken: "",
            natural: {
              fr: "Je conteste cette présentation sur deux points.",
              en: "I object to this account on two points.",
            },
            literal: {
              fr: "Je contredis [widerspreche] à-cette présentation.",
              en: "I speak-against (welded) to-this account.",
            },
          },
          perfekt: {
            germanPlain: "Der Mieter hat der Erhöhung fristgerecht widersprochen.",
            v2Token: "hat",
            closingToken: "widersprochen",
            natural: {
              fr: "Le locataire s'est opposé à la hausse dans les délais.",
              en: "The tenant formally objected to the increase within the deadline.",
            },
            literal: {
              fr: "Le locataire a à-la hausse contredit [widersprochen, sans ge-].",
              en: "The tenant has objected to the increase.",
            },
          },
          nebensatz: {
            germanPlain: "Er schweigt, obwohl die Zahl dem Beleg widerspricht.",
            v2Token: "obwohl",
            closingToken: "widerspricht",
            natural: {
              fr: "Il garde le silence bien que le chiffre contredise la pièce justificative.",
              en: "He stays silent even though the figure contradicts the voucher.",
            },
            literal: {
              fr: "Bien que le chiffre à-la pièce contredise [widerspricht].",
              en: "Although the number contradicts the voucher.",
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
    syllablesWithLength: "hȫ·ren",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
    },
    l1Bridge: {
      fr: "Contraste québécois : « hören » = entendre ou écouter de la musique/un balado (+ Accusatif), tandis que « écouter quelqu'un » exige « zu·hören + Datif » (« Hör mir zu! »).",
      en: "Direct Germanic cognate: 'hear / heard' <-> 'hören / hörte / gehört'. Note: 'listen to a person' adds separable 'zu-' + Dative ('Ich höre dir zu').",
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
      fr: "On utilise le Perfekt à l'oral : « Hast du den Podcast schon gehört? » (« As-tu déjà écouté le balado ? »).",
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
        syllablesWithLength: "auf·hȫ·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "mit + Dat",
        praeteritumRoot: "hörte",
        partizipII: "aufgehört",
        cefr: "A1",
        frequencyRank: 86,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-reu-rène",
          en: "OWF-hue-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »). Attention au cas : gouverne « mit + Dat » en allemand.",
          en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2). Direct Germanic cognate: 'hear / heard' <-> 'hören / hörte / gehört'. Watch government: 'mit + Dat'.",
        },
        natural: {
          fr: "arrêter, cesser",
          en: "To stop / cease",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + percevoir par l'oreille",
          en: "To hear up / cease",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « aufgehört »).",
          en: "Stopping an action uses Perfekt (Present Perfect): 'Es hat aufgehört zu regnen' ('It stopped raining').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Regen hört endlich auf.",
            v2Token: "hört",
            closingToken: "auf",
            natural: {
              fr: "La pluie s'arrête enfin.",
              en: "The rain finally stops.",
            },
            literal: {
              fr: "La pluie cesse enfin vers-le-haut [auf].",
              en: "The rain hears finally up.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mit dem Rauchen aufgehört.",
            v2Token: "hat",
            closingToken: "aufgehört",
            natural: {
              fr: "Il a arrêté de fumer.",
              en: "He quit smoking.",
            },
            literal: {
              fr: "Il a avec le fumer cessé [auf-ge-hört].",
              en: "He has with the smoking up-heard.",
            },
          },
          nebensatz: {
            germanPlain: "Sag Bescheid, wenn es aufhört.",
            v2Token: "aufhört",
            closingToken: "",
            natural: {
              fr: "Fais-moi signe quand cela s'arrête.",
              en: "Let me know when it stops.",
            },
            literal: {
              fr: "Dis avis quand cela cesse [aufhört].",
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
        syllablesWithLength: "zū·hȫ·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat",
        praeteritumRoot: "hörte",
        partizipII: "zugehört",
        cefr: "A1",
        frequencyRank: 97,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "TSOU-reu-rène",
          en: "TSOO-hue-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Piège franco-québécois : en français on « écoute quelqu'un » directement, mais « zuhören » exige le Datif (« Hör mir bitte kurz zu! » = Écoute-moi deux secondes !).",
          en: "Matches English 'listen TO someone': separable 'zu-' governs a Dative person ('Ich höre dir genau zu').",
        },
        natural: {
          fr: "écouter attentivement",
          en: "To listen attentively",
        },
        literal: {
          fr: "zu- (fermé / orienté vers) + percevoir par l'oreille",
          en: "To hear towards someone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « zugehört »).",
          en: "Listening attentively uses Perfekt (Present Perfect): 'Hast du mir zugehört?' ('Were you listening to me?').",
        },
        falseFriendAlert: {
          fr: "Piège de cas : gouverne toujours le Datif pour la personne écoutée (« Ich höre Ihnen zu », jamais « Sie »).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Schüler hören dem Lehrer zu.",
            v2Token: "hören",
            closingToken: "zu",
            natural: {
              fr: "Les élèves écoutent attentivement l'enseignant.",
              en: "The students listen to the teacher.",
            },
            literal: {
              fr: "Les élèves entendent vers l'enseignant orienté [zu].",
              en: "The students hear to-the teacher to.",
            },
          },
          perfekt: {
            germanPlain: "Du hast mir gar nicht zugehört.",
            v2Token: "hast",
            closingToken: "zugehört",
            natural: {
              fr: "Tu ne m'as pas du tout écouté.",
              en: "You didn't listen to me at all.",
            },
            literal: {
              fr: "Tu n'as à-moi pas du tout orienté-entendu [zu-ge-hört].",
              en: "You have to-me at-all not to-heard.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist wichtig, dass man genau zuhört.",
            v2Token: "zuhört",
            closingToken: "",
            natural: {
              fr: "Il est important d'écouter attentivement.",
              en: "It is important to listen carefully.",
            },
            literal: {
              fr: "Il est important qu'on exactement orienté-entende [zuhört].",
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
    syllablesWithLength: "ler·nen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Contraste québécois : « lernen » veut dire à la fois « apprendre » et « étudier / réviser pour un examen » (réserve « studieren » au fait d'être inscrit à l'université).",
      en: "Direct Germanic cognate: 'learn'. Watch usage: studying for a test or practicing German is 'lernen' ('studieren' means being enrolled in a university degree).",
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
      fr: "Au Perfekt dans la vie courante : « Wie lange hast du Deutsch gelernt? » (« Combien de temps as-tu appris l'allemand ? »).",
      en: "Studying is Präsens (Present Tense) ('Ich lerne Deutsch' : 'I am learning German'); past learning uses Perfekt (Present Perfect) ('Er hat viel gelernt' : 'He learned a lot').",
    },
    derivatives: [
      {
        id: "lex_v_kennenlernen_01",
        rootId: "root_v_lernen",
        prefixId: "pfx_kennen_sep",
        prefix: "kennen-",
        verb: "kennenlernen",
        syllables: "ken·nen·ler·nen",
        syllablesWithLength: "ken·nen·ler·nen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "lernte",
        partizipII: "kennengelernt",
        cefr: "A1",
        frequencyRank: 91,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "KEN-nène-lair-nène",
          en: "KEN-nen-lair-nen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique verbale séparable « kennen- » : se détache comme un préfixe (« Ich lerne Berlin kennen »).",
          en: "Separable verb-stem particle 'kennen-' (splits in V2: 'Wir lernen uns kennen' = 'We get to know each other'). Direct Germanic cognate: 'learn'.",
        },
        natural: {
          fr: "faire la connaissance de",
          en: "To get to know / meet",
        },
        literal: {
          fr: "kennen- (mise en connaissance) + acquérir un savoir",
          en: "To learn to know someone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « kennengelernt »).",
          en: "Meeting someone for the first time strictly uses Perfekt (Present Perfect): 'Ich habe ihn gestern kennengelernt' ('I met him yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er lernt sie kennen.",
            v2Token: "lernt",
            closingToken: "kennen",
            natural: {
              fr: "Il fait sa connaissance.",
              en: "He gets to know her.",
            },
            literal: {
              fr: "Il apprend elle à-connaître [kennen].",
              en: "He learns her to-know.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben uns im Urlaub kennengelernt.",
            v2Token: "haben",
            closingToken: "kennengelernt",
            natural: {
              fr: "Nous nous sommes rencontrés en vacances.",
              en: "We met during vacation.",
            },
            literal: {
              fr: "Nous nous sommes en vacances connaître-appris [kennen-ge-lernt].",
              en: "We have us in-the vacation known-learned.",
            },
          },
          nebensatz: {
            germanPlain: "Schön, dass ich dich kennenlerne.",
            v2Token: "kennenlerne",
            closingToken: "",
            natural: {
              fr: "Ravi de faire ta connaissance.",
              en: "Nice to get to know you.",
            },
            literal: {
              fr: "Beau que je toi connaître-apprenne [kennenlerne].",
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
        syllablesWithLength: "er·ler·nen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "lernte",
        partizipII: "erlernt",
        cefr: "B2",
        frequencyRank: 386,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-LAIR-nène",
          en: "ehr-LAIR-nen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'learn'.",
        },
        natural: {
          fr: "maîtriser par l'étude",
          en: "To master / learn thoroughly",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + acquérir un savoir",
          en: "To learn to completion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « erlernt »).",
          en: "Mastering a trade or profession uses Perfekt (Present Perfect): 'Er hat einen Beruf erlernt' ('He learned a profession').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie erlernt den Beruf des Tischlers.",
            v2Token: "erlernt",
            closingToken: "",
            natural: {
              fr: "Elle apprend le métier de menuisier.",
              en: "She is learning the trade of a carpenter.",
            },
            literal: {
              fr: "Elle acquiert-à-fond [erlernt] le métier de menuisier.",
              en: "She masters the trade of-the carpenter.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das Handwerk erlernt.",
            v2Token: "hat",
            closingToken: "erlernt",
            natural: {
              fr: "Il a maîtrisé l'artisanat.",
              en: "He learned the trade.",
            },
            literal: {
              fr: "Il a le métier acquis [erlernt, sans ge-].",
              en: "He has the trade learned.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass er eine Sprache erlernt.",
            v2Token: "erlernt",
            closingToken: "",
            natural: {
              fr: "C'est précieux qu'il apprenne une langue à fond.",
              en: "Good that he is mastering a language.",
            },
            literal: {
              fr: "Bien qu'il une langue maîtrise [erlernt].",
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
    syllablesWithLength: "schrei·ben",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Ablaut fort de classe I très régulier : « ei » [aï] au présent (« schreiben ») s'inverse en « ie » [i long] au passé (« schrieb / geschrieben »). Attention en dyslexie : l'ordre ei vs ie change le temps !",
      en: "Cognate via Latin/Germanic 'scribe / shrive'. Master Class I Ablaut pattern: 'ei' (eye) in present ('schreiben') flips to 'ie' (ee) in past ('schrieb / geschrieben').",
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
      fr: "À l'oral on emploie le Perfekt : « Ich habe dir eine Nachricht geschrieben » (« Je t'ai écrit un message »).",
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
        syllablesWithLength: "auf·schrei·ben",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "aufgeschrieben",
        cefr: "A1",
        frequencyRank: 146,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OFF-chraï-bène",
          en: "OWF-shrye-ben",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »).",
          en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2). Cognate via Latin/Germanic 'scribe / shrive'.",
        },
        natural: {
          fr: "noter par écrit",
          en: "To write down / note",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + tracer par écrit",
          en: "To write on [paper]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « aufgeschrieben »).",
          en: "Taking notes uses Perfekt (Present Perfect): 'Hast du die Adresse aufgeschrieben?' ('Did you write down the address?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schreibt die Nummer auf.",
            v2Token: "schreibt",
            closingToken: "auf",
            natural: {
              fr: "Il note le numéro par écrit.",
              en: "He writes down the number.",
            },
            literal: {
              fr: "Il écrit le numéro dessus [auf].",
              en: "He writes the number on.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Liste aufgeschrieben.",
            v2Token: "habe",
            closingToken: "aufgeschrieben",
            natural: {
              fr: "J'ai noté la liste.",
              en: "I wrote down the list.",
            },
            literal: {
              fr: "J'ai la liste dessus-écrite [auf-ge-schrieben].",
              en: "I have the list on-written.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis ich mir das aufschreibe.",
            v2Token: "aufschreibe",
            closingToken: "",
            natural: {
              fr: "Attends que je me note cela.",
              en: "Wait until I write that down.",
            },
            literal: {
              fr: "Attends jusqu'à ce que je pour-moi cela dessus-écrive [aufschreibe].",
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
        syllablesWithLength: "be·schrei·ben",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "beschrieben",
        cefr: "A2",
        frequencyRank: 114,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-chraï-bène",
          en: "be-SHRYE-ben",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Cognate via Latin/Germanic 'scribe / shrive'.",
        },
        natural: {
          fr: "décrire",
          en: "To describe",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + tracer par écrit",
          en: "To cover in writing",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « beschrieben »).",
          en: "Describing something uses Präsens (Present Tense) ('Wie beschreibst du das?' : 'How do you describe that?') or Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie beschreibt den Ort genau.",
            v2Token: "beschreibt",
            closingToken: "",
            natural: {
              fr: "Elle décrit l'endroit avec précision.",
              en: "She describes the place accurately.",
            },
            literal: {
              fr: "Elle décrit [beschreibt] le lieu exactement.",
              en: "She describes the place exactly.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Lage beschrieben.",
            v2Token: "hat",
            closingToken: "beschrieben",
            natural: {
              fr: "Il a décrit la situation.",
              en: "He described the situation.",
            },
            literal: {
              fr: "Il a la situation décrit [beschrieben, sans ge-].",
              en: "He has the situation described.",
            },
          },
          nebensatz: {
            germanPlain: "Kannst du sagen, wie es ist, wenn du es beschreibst?",
            v2Token: "beschreibst",
            closingToken: "",
            natural: {
              fr: "Peux-tu expliquer comment c'est quand tu le décris ?",
              en: "Can you tell how it is when you describe it?",
            },
            literal: {
              fr: "Peux-tu dire comment c'est quand tu le décris [beschreibst] ?",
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
        syllables: "un·ter·schrei·ben",
        syllablesWithLength: "un·ter·schrei·ben",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "unterschrieben",
        cefr: "A2",
        frequencyRank: 144,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "ounn-tair-CHRAÏ-bène",
          en: "oon-ter-SHRYE-ben",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe « unter- » : ici soudé et non accentué (inséparable, sans « -ge- » : signer au bas d'un document, converser).",
          en: "Prefix 'unter-' (<-> English 'under-'): when unstressed on the stem ('unterschreiben' = 'undersign/sign'), it stays welded with ZERO '-ge-'. Cognate via Latin/Germanic 'scribe / shrive'.",
        },
        natural: {
          fr: "signer (un contrat)",
          en: "To sign a document",
        },
        literal: {
          fr: "unter- (dessous (accent préfixe) vs abstrait (accent radical)) + tracer par écrit",
          en: "To write under",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « unterschrieben »).",
          en: "Signing documents uses Perfekt (Present Perfect): 'Ich habe den Vertrag unterschrieben' ('I signed the contract').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er unterschreibt den Vertrag.",
            v2Token: "unterschreibt",
            closingToken: "",
            natural: {
              fr: "Il signe le contrat.",
              en: "He signs the contract.",
            },
            literal: {
              fr: "Il signe-dessous [unterschreibt] le contrat.",
              en: "He signs the contract.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Zettel unterschrieben.",
            v2Token: "haben",
            closingToken: "unterschrieben",
            natural: {
              fr: "Nous avons signé le document.",
              en: "We signed the paper.",
            },
            literal: {
              fr: "Nous avons le feuillet signé [unterschrieben, sans ge-].",
              en: "We have the paper signed.",
            },
          },
          nebensatz: {
            germanPlain: "Gib mir das Formular, nachdem du es unterschreibst.",
            v2Token: "unterschreibst",
            closingToken: "",
            natural: {
              fr: "Remets-moi le formulaire après l'avoir signé.",
              en: "Give me the form after you sign it.",
            },
            literal: {
              fr: "Donne-moi le formulaire après que tu le signes [unterschreibst].",
              en: "Give me the form after you it sign.",
            },
          },
        },
      },
      {
        id: "lex_v_umschreiben_sep_01",
        rootId: "root_v_schreiben",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umschreiben",
        syllables: "um·schrei·ben",
        syllablesWithLength: "um·schrei·ben",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umschreiben_insep_01",
        stressVariantNote: {
          fr: "Accent sur um- (séparable, umgeschrieben) : réécrire ou transférer un contrat.",
          en: "Stress on um- (separable, umgeschrieben): rewrite or transfer registration.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "umgeschrieben",
        cefr: "B2",
        frequencyRank: 455,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "OUM-chraï-beun",
          en: "OOM-shry-ben",
        },
        l1PhoneticsTip: {
          fr: "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable). Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï).",
          en: "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split. Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Accent sur « um- » (séparable) : réécrire un texte à neuf ou faire transférer ton permis de conduire québécois à Berlin (« den Führerschein umschreiben »).",
          en: "Stressed 'UM·schreiben' = 'rewrite / transfer registration' (e.g., converting an out-of-country driver's license in Berlin; separable with '-ge-').",
        },
        natural: {
          fr: "réécrire, transférer à un autre nom",
          en: "To rewrite / re-register",
        },
        literal: {
          fr: "um- (changement) + écrire autrement",
          en: "Write anew / switch registration",
        },
        spokenRegisterNote: {
          fr: "Séparable avec -ge- : Ich habe den Absatz komplett umgeschrieben.",
          en: "Separable with -ge-: Ich habe den Absatz komplett umgeschrieben.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich schreibe die Einleitung des Berichts komplett um.",
            v2Token: "schreibe",
            closingToken: "um",
            natural: {
              fr: "Je réécris entièrement l'introduction du rapport.",
              en: "I am completely rewriting the introduction of the report.",
            },
            literal: {
              fr: "J'écris l'introduction du rapport à-neuf [um].",
              en: "I write the introduction completely over.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat ihren Führerschein in Berlin umgeschrieben.",
            v2Token: "hat",
            closingToken: "umgeschrieben",
            natural: {
              fr: "Elle a fait convertir son permis de conduire à Berlin.",
              en: "She had her driver's license converted in Berlin.",
            },
            literal: {
              fr: "Elle a son permis réinscrit [um-ge-schrieben].",
              en: "She has her license re-registered.",
            },
          },
          nebensatz: {
            germanPlain: "Es klingt klarer, wenn du diesen Satz umschreibst.",
            v2Token: "wenn",
            closingToken: "umschreibst",
            natural: {
              fr: "Cela sonne plus clair si tu réécris cette phrase.",
              en: "It sounds clearer if you rewrite this sentence.",
            },
            literal: {
              fr: "Si tu cette phrase réécris [umschreibst].",
              en: "If you this sentence rewrite.",
            },
          },
        },
      },
      {
        id: "lex_v_umschreiben_insep_01",
        rootId: "root_v_schreiben",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umschreiben",
        syllables: "um·schrei·ben",
        syllablesWithLength: "um·schrei·ben",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umschreiben_sep_01",
        stressVariantNote: {
          fr: "Accent sur -schrei- (inséparable, umschrieben) : paraphraser quand un mot manque.",
          en: "Stress on -schrei- (inseparable, umschrieben): paraphrase around a word.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "umschrieben",
        cefr: "C1",
        frequencyRank: 530,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "oum-CHRAÏ-beun",
          en: "oom-SHRY-ben",
        },
        l1PhoneticsTip: {
          fr: "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ». Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï).",
          en: "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD'). Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Accent sur « -schrei- » (inséparable, sans « -ge- ») : « écrire tout autour d'une idée » = paraphraser quand le mot exact t'échappe.",
          en: "Exact structural twin of Latinate 'circum-scribe' ('write around' = paraphrase; stem-stressed, welded, 'hat umschrieben').",
        },
        natural: {
          fr: "paraphraser, décrire autrement",
          en: "To paraphrase / circumscribe",
        },
        literal: {
          fr: "um- (autour) + écrire autour du concept",
          en: "Write around a concept",
        },
        spokenRegisterNote: {
          fr: "Stratégie clé à l'oral : si un mot t'échappe, 'umschreibe es einfach' (sans -ge- : umschrieben).",
          en: "Essential spoken strategy: paraphrase unknown words ('ich habe den Begriff umschrieben').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wenn mir ein Wort fehlt, umschreibe ich den Begriff einfach.",
            v2Token: "umschreibe",
            closingToken: "",
            natural: {
              fr: "Quand un mot me manque, je paraphrase simplement l'idée.",
              en: "Whenever I lack a word, I simply paraphrase the concept.",
            },
            literal: {
              fr: "Je paraphrase [umschreibe, soudé] la notion simplement.",
              en: "I circumscribe (welded) the term simply.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das Fachwort im Gespräch elegant umschrieben.",
            v2Token: "hat",
            closingToken: "umschrieben",
            natural: {
              fr: "Il a élégamment paraphrasé le terme technique pendant l'entretien.",
              en: "He elegantly paraphrased the technical term during the meeting.",
            },
            literal: {
              fr: "Il a le terme paraphrasé [umschrieben, sans ge-].",
              en: "He has paraphrased the term (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Alle verstanden ihn, obwohl er das Wort nur umschrieb.",
            v2Token: "obwohl",
            closingToken: "umschrieb",
            natural: {
              fr: "Tout le monde l'a compris bien qu'il ait seulement paraphrasé le mot.",
              en: "Everyone understood him even though he only paraphrased the word.",
            },
            literal: {
              fr: "Bien qu'il le mot seulement paraphrasât [umschrieb].",
              en: "Although he only circumscribed the word.",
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
    syllablesWithLength: "rū·fen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Piège franco-québécois : contrairement à « appeler / téléphoner À quelqu'un », « rufen » et « anrufen » prennent l'Accusatif direct sans préposition (« Ich rufe dich an » = je t'appelle).",
      en: "Germanic cognate: Old English 'hrōpan' (roar / call out). Just like American English 'call someone', 'anrufen' takes a direct Accusative object ('Ich rufe dich an').",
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
      fr: "Toujours au Perfekt au téléphone : « Du hast mich angerufen? » (« Tu m'as appelé ? »).",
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
        syllablesWithLength: "an·rū·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "rief",
        partizipII: "angerufen",
        cefr: "A1",
        frequencyRank: 67,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-rou-fène",
          en: "AHN-roo-fen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Piège franco-québécois n° 1 : on dit « téléphoner À quelqu'un », mais « anrufen » prend l'Accusatif direct sans aucune préposition (« Ich rufe dich morgen an », jamais « zu dir » ni « dir » !).",
          en: "Matches American English 'call someone up': takes a direct Accusative person ('Ich rufe dich an') with separable 'an' at the end.",
        },
        natural: {
          fr: "appeler au téléphone",
          en: "To phone / call someone",
        },
        literal: {
          fr: "an- (contact / mise en marche) + lancer un appel vocal",
          en: "To call at via phone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angerufen »).",
          en: "Phoning someone in daily German strictly uses Perfekt (Present Perfect): 'Ich habe dich gestern angerufen' ('I called you yesterday').",
        },
        falseFriendAlert: {
          fr: "Piège francophone : Accusatif direct sans préposition (« Ich rufe meinen Chef an » = j'appelle mon patron, jamais « an meinen Chef » ni le Datif).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er ruft seine Mutter an.",
            v2Token: "ruft",
            closingToken: "an",
            natural: {
              fr: "Il téléphone à sa mère.",
              en: "He calls his mother on the phone.",
            },
            literal: {
              fr: "Il appelle sa mère en-ligne [an].",
              en: "He calls his mother at.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe dich dreimal angerufen.",
            v2Token: "habe",
            closingToken: "angerufen",
            natural: {
              fr: "Je t'ai appelé trois fois.",
              en: "I called you three times.",
            },
            literal: {
              fr: "Je t'ai trois-fois en-ligne-appelé [an-ge-rufen].",
              en: "I have you thrice at-called.",
            },
          },
          nebensatz: {
            germanPlain: "Sag ihm, dass er mich anruft.",
            v2Token: "anruft",
            closingToken: "",
            natural: {
              fr: "Dis-lui de m'appeler.",
              en: "Tell him to call me.",
            },
            literal: {
              fr: "Dis-lui qu'il m'en-ligne-appelle [anruft].",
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
        syllablesWithLength: "ab·rū·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "rief",
        partizipII: "abgerufen",
        cefr: "B2",
        frequencyRank: 378,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-rou-fène",
          en: "AHP-roo-fen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic cognate: Old English 'hrōpan' (roar / call out).",
        },
        natural: {
          fr: "consulter, récupérer des données",
          en: "To retrieve / fetch data",
        },
        literal: {
          fr: "ab- (détachement / retrait) + lancer un appel vocal",
          en: "To call off data",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « abgerufen »).",
          en: "Fetching data or emails uses Perfekt (Present Perfect): 'Ich habe meine Mails abgerufen' ('I fetched my emails').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Server ruft die Daten ab.",
            v2Token: "ruft",
            closingToken: "ab",
            natural: {
              fr: "Le serveur récupère les données.",
              en: "The server fetches the data.",
            },
            literal: {
              fr: "Le serveur appelle les données en-extraction [ab].",
              en: "The server calls the data off.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Nachrichten abgerufen.",
            v2Token: "hat",
            closingToken: "abgerufen",
            natural: {
              fr: "Il a consulté ses messages.",
              en: "He retrieved the messages.",
            },
            literal: {
              fr: "Il a les messages en-extraction-appelés [ab-ge-rufen].",
              en: "He has the messages off-called.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass das System die Daten abruft.",
            v2Token: "abruft",
            closingToken: "",
            natural: {
              fr: "Il faut que le système récupère les données.",
              en: "It is important that the system retrieves the data.",
            },
            literal: {
              fr: "Important est que le système les données récupère [abruft].",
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
    syllablesWithLength: "tei·len",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
    },
    l1Bridge: {
      fr: "Régulier faible (« teilen / teilte / geteilt »). Donne aussi le nom « der Teil » (la partie) et le verbe formel « mitteilen » (communiquer une info).",
      en: "Germanic cognate: 'deal' (as in 'deal out cards': German t- = English d-). Regular weak verb ('teilte / geteilt').",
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
      fr: "S'emploie au Perfekt à l'oral : « Wir haben die Rechnung geteilt » (« On a séparé la facture »).",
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
        syllablesWithLength: "mit·tei·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "teilte",
        partizipII: "mitgeteilt",
        cefr: "B1",
        frequencyRank: 170,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "MIT-taï-lène",
          en: "MIT-tye-len",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ». Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Germanic cognate: 'deal' (as in 'deal out cards': German t- = English d-). Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "communiquer, informer",
          en: "To inform / communicate",
        },
        literal: {
          fr: "mit- (avec / conjointement) + séparer en parts",
          en: "To share info with someone",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « mitgeteilt »).",
          en: 'Informing someone uses Perfekt: "Er hat mir das Ergebnis mitgeteilt" ("He communicated the result to me").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er teilt uns die Entscheidung mit.",
            v2Token: "teilt",
            closingToken: "mit",
            natural: {
              fr: "Il nous communique la décision.",
              en: "He informs us of the decision.",
            },
            literal: {
              fr: "Il partage à-nous la décision avec [mit].",
              en: "He shares to-us the decision with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat mir den Termin mitgeteilt.",
            v2Token: "hat",
            closingToken: "mitgeteilt",
            natural: {
              fr: "Elle m'a communiqué la date du rendez-vous.",
              en: "She informed me of the appointment.",
            },
            literal: {
              fr: "Elle a à-moi le rendez-vous avec-partagé [mit-ge-teilt].",
              en: "She has to-me the appointment with-shared.",
            },
          },
          nebensatz: {
            germanPlain: "Danke, dass du mir das mitteilst.",
            v2Token: "mitteilst",
            closingToken: "",
            natural: {
              fr: "Merci de m'en informer.",
              en: "Thanks for letting me know.",
            },
            literal: {
              fr: "Merci que tu à-moi cela communiques [mitteilst].",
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
        syllablesWithLength: "ver·tei·len",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + an + Akk",
        praeteritumRoot: "teilte",
        partizipII: "verteilt",
        cefr: "A2",
        frequencyRank: 206,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-TAÏ-lène",
          en: "fehr-TYE-len",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Germanic cognate: 'deal' (as in 'deal out cards': German t- = English d-). Watch government: '+ Akk + an + Akk'.",
        },
        natural: {
          fr: "distribuer, répartir",
          en: "To distribute / spread out",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + séparer en parts",
          en: "To divide out into distribution",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verteilt »).",
          en: 'Distributing items uses Perfekt: "Wir haben die Aufgaben verteilt" ("We distributed the tasks").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er verteilt die Zettel in der Klasse.",
            v2Token: "verteilt",
            closingToken: "",
            natural: {
              fr: "Il distribue les feuilles en classe.",
              en: "He distributes the worksheets in class.",
            },
            literal: {
              fr: "Il répartit [verteilt] les feuillets dans la classe.",
              en: "He distributes the notes in the class.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben die Geschenke verteilt.",
            v2Token: "haben",
            closingToken: "verteilt",
            natural: {
              fr: "Nous avons distribué les cadeaux.",
              en: "We distributed the gifts.",
            },
            literal: {
              fr: "Nous avons les cadeaux réparti [verteilt, sans ge-].",
              en: "We have the gifts distributed.",
            },
          },
          nebensatz: {
            germanPlain: "Er hilft, wenn man die Flyer verteilt.",
            v2Token: "verteilt",
            closingToken: "",
            natural: {
              fr: "Il aide lorsqu'on distribue les prospectus.",
              en: "He helps when flyers are distributed.",
            },
            literal: {
              fr: "Il aide quand on les tracts répartit [verteilt].",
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
    syllablesWithLength: "wei·sen",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
    },
    l1Bridge: {
      fr: "Racine de classe I (« ei -> ie » : « weisen / wies / gewiesen ») qui forme tout le vocabulaire officiel et financier : « überweisen » (virer), « nachweisen » (démontrer), « der Ausweis » (pièce d'identité).",
      en: "Germanic cognate: 'wise / guide / point the way'. Powers high-value administrative verbs: 'überweisen' (wire money), 'beweisen' (prove), 'hinweisen' (point out).",
    },
    natural: {
      fr: "indiquer, orienter",
      en: "To point / show",
    },
    literal: {
      fr: "pointer vers un repère",
      en: "To point / Show direction",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "Essentiel pour la banque et l'audit au Perfekt : « Ich habe die Miete schon überwiesen » (« J'ai déjà viré le loyer »).",
      en: 'Indicating or pointing is spoken in Präsens, while transfers/proofs use Perfekt: "Ich habe Geld überwiesen" ("I transferred money").',
    },
    derivatives: [
      {
        id: "lex_v_ueberweisen_01",
        rootId: "root_v_weisen",
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "überweisen",
        syllables: "ü·ber·wei·sen",
        syllablesWithLength: "ǖ·ber·wei·sen",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "wies",
        partizipII: "überwiesen",
        cefr: "A2",
        frequencyRank: 194,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "u-bair-VAÏ-zène",
          en: "ue-ber-VYE-zen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Préfixe à bascule « über- » : accentué (séparable) = franchir physiquement ; non accentué (inséparable, sans « -ge- ») = sens abstrait (traduire, virer, omettre). Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Dual-stress Wechselpräfix 'über-' (<-> English 'over-'): stressed = literal physical crossing; unstressed = abstract (translate, wire funds, overlook: just like English 'overlook'!). Germanic cognate: 'wise / guide / point the way'. Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "faire un virement bancaire",
          en: "To transfer money / refer patient",
        },
        literal: {
          fr: "über- (par-dessus (accent préfixe) vs transfert (accent radical)) + pointer vers un repère",
          en: "To point across / transfer",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « überwiesen »).",
          en: 'Bank transfers strictly use Perfekt in daily talk: "Ich habe das Geld überwiesen" ("I transferred the money").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er überweist die Miete heute.",
            v2Token: "überweist",
            closingToken: "",
            natural: {
              fr: "Il vire le loyer aujourd'hui.",
              en: "He is transferring the rent today.",
            },
            literal: {
              fr: "Il transfère-par-virement [überweist] le loyer aujourd'hui.",
              en: "He transfers the rent today.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Geld überwiesen.",
            v2Token: "habe",
            closingToken: "überwiesen",
            natural: {
              fr: "J'ai effectué le virement.",
              en: "I transferred the money.",
            },
            literal: {
              fr: "J'ai l'argent viré [überwiesen, sans ge-].",
              en: "I have the money transferred.",
            },
          },
          nebensatz: {
            germanPlain: "Sag mir, wenn du das Geld überweist.",
            v2Token: "überweist",
            closingToken: "",
            natural: {
              fr: "Préviens-moi quand tu vires la somme.",
              en: "Tell me when you transfer the money.",
            },
            literal: {
              fr: "Dis-moi quand tu l'argent vires [überweist].",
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
        syllablesWithLength: "be·wei·sen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "wies",
        partizipII: "bewiesen",
        cefr: "B1",
        frequencyRank: 176,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-vaï-zène",
          en: "be-VYE-zen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Germanic cognate: 'wise / guide / point the way'.",
        },
        natural: {
          fr: "prouver, démontrer",
          en: "To prove / demonstrate",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + pointer vers un repère",
          en: "To point proof onto object",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « bewiesen »).",
          en: 'Proving facts in past uses Perfekt: "Er hat seine Unschuld bewiesen" ("He proved his innocence").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Studie beweist die Theorie.",
            v2Token: "beweist",
            closingToken: "",
            natural: {
              fr: "L'étude démontre la théorie.",
              en: "The study proves the theory.",
            },
            literal: {
              fr: "L'étude prouve [beweist] la théorie.",
              en: "The study proves the theory.",
            },
          },
          perfekt: {
            germanPlain: "Er hat seine Theorie bewiesen.",
            v2Token: "hat",
            closingToken: "bewiesen",
            natural: {
              fr: "Il a prouvé sa théorie.",
              en: "He proved his theory.",
            },
            literal: {
              fr: "Il a sa théorie prouvé [bewiesen, sans ge-].",
              en: "He has his theory proven.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gut, dass er das beweist.",
            v2Token: "beweist",
            closingToken: "",
            natural: {
              fr: "C'est une bonne chose qu'il le démontre.",
              en: "It is good that he proves that.",
            },
            literal: {
              fr: "C'est bien qu'il cela prouve [beweist].",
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
        syllablesWithLength: "hin·wei·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "auf + Akk",
        praeteritumRoot: "wies",
        partizipII: "hingewiesen",
        cefr: "B2",
        frequencyRank: 184,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "HINN-vaï-zène",
          en: "HIN-vye-zen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Brique directionnelle séparable « hin- » (de moi vers là-bas / pointer vers une cible).",
          en: "Separable directional particle 'hin-' (pointing away from the speaker toward a target). Germanic cognate: 'wise / guide / point the way'. Watch government: 'auf + Akk'.",
        },
        natural: {
          fr: "attirer l'attention sur",
          en: "To point out / indicate",
        },
        literal: {
          fr: "hin- (pointé vers là-bas) + pointer vers un repère",
          en: "To point towards detail",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « hingewiesen »).",
          en: 'Pointing out facts uses Perfekt: "Er hat auf den Fehler hingewiesen" ("He pointed out the mistake").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er weist auf das Risiko hin.",
            v2Token: "weist",
            closingToken: "hin",
            natural: {
              fr: "Il attire l'attention sur le risque.",
              en: "He points out the risk.",
            },
            literal: {
              fr: "Il pointe sur le risque là-bas [hin].",
              en: "He points on the risk towards.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat auf das Problem hingewiesen.",
            v2Token: "hat",
            closingToken: "hingewiesen",
            natural: {
              fr: "Elle a signalé le problème.",
              en: "She pointed out the problem.",
            },
            literal: {
              fr: "Elle a sur le problème là-bas-pointé [hin-ge-wiesen].",
              en: "She has on the problem towards-pointed.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass er darauf hinweist.",
            v2Token: "hinweist",
            closingToken: "",
            natural: {
              fr: "Il est crucial qu'il le signale.",
              en: "It is important that he points that out.",
            },
            literal: {
              fr: "Important est qu'il là-dessus pointe [hinweist].",
              en: "Important is that he on-it towards-points.",
            },
          },
        },
      },
    ],
  },
];
