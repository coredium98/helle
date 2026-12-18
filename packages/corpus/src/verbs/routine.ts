import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_ROUTINE: VerbRoot[] = [
  {
    id: "root_v_brauchen",
    categoryId: "cat_routine",
    root: "brauchen",
    syllables: "brau·chen",
    syllablesWithLength: "brau·chen",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
    },
    l1Bridge: {
      fr: "Plus simple qu'en français : là où on dit en quatre mots « avoir besoin d'un billet », l'allemand utilise un seul verbe transitif direct + Accusatif (« Ich brauche ein Ticket »).",
      en: "Germanic cognate: archaic English 'brook' (use/need). Direct transitive verb + Accusative: 'Ich brauche Ruhe' ('I need quiet').",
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
      fr: "Au quotidien au présent et au Perfekt : « Wir haben mehr Zeit gebraucht » (« On a eu besoin de plus de temps »).",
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
        syllablesWithLength: "ver·brau·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "brauchte",
        partizipII: "verbraucht",
        cefr: "B1",
        frequencyRank: 272,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-BROU-kène",
          en: "fehr-BROW-khen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Germanic cognate: archaic English 'brook' (use/need).",
        },
        natural: {
          fr: "consommer, épuiser",
          en: "To consume / use up",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + nécessiter",
          en: "To need away into consumption",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verbraucht »).",
          en: "Consuming energy or resources uses Perfekt (Present Perfect): 'Das Auto hat viel Benzin verbraucht' ('The car consumed a lot of petrol').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Auto verbraucht wenig Strom.",
            v2Token: "verbraucht",
            closingToken: "",
            natural: {
              fr: "La voiture consomme peu d'électricité.",
              en: "The car consumes little electricity.",
            },
            literal: {
              fr: "La voiture épuise-à-l'usage [verbraucht] peu de courant.",
              en: "The car consumes little power.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben alle Reserven verbraucht.",
            v2Token: "haben",
            closingToken: "verbraucht",
            natural: {
              fr: "Nous avons épuisé toutes les réserves.",
              en: "We used up all reserves.",
            },
            literal: {
              fr: "Nous avons toutes les réserves consommé [verbraucht, sans ge-].",
              en: "We have all reserves consumed.",
            },
          },
          nebensatz: {
            germanPlain: "Er schaut, wie viel Wasser er verbraucht.",
            v2Token: "verbraucht",
            closingToken: "",
            natural: {
              fr: "Il vérifie quelle quantité d'eau il consomme.",
              en: "He checks how much water he consumes.",
            },
            literal: {
              fr: "Il regarde combien d'eau il consomme [verbraucht].",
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
    syllablesWithLength: "es·sen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Mutation « e -> i » (« du isst, er isst ») et participe unique avec un « -g- » intercalé : « gegessen » ! (Et avec une majuscule : « das Essen » = le repas / la bouffe).",
      en: "Direct Germanic cognate: 'eat / ate / eaten' <-> 'essen / aß / gegessen' (Grimm shift: German -ss-/-ß = English -t-; note the extra '-g-' in 'ge-g-essen').",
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
      fr: "Toujours au Perfekt à l'oral : « Wir haben schon zu Abend gegessen » (« On a déjà soupé »).",
      en: "Eating now is Präsens (Present Tense) ('Was isst du?' : 'What are you eating?'); past eating uses Perfekt (Present Perfect) ('Ich habe gegessen' : 'I ate').",
    },
    derivatives: [
      {
        id: "lex_v_aufessen_01",
        rootId: "root_v_essen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufessen",
        syllables: "auf·es·sen",
        syllablesWithLength: "auf·es·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "aß",
        partizipII: "aufgegessen",
        cefr: "A1",
        frequencyRank: 216,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OFF-es-sène",
          en: "OWF-es-sen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »).",
          en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2). Direct Germanic cognate: 'eat / ate / eaten' <-> 'essen / aß / gegessen' (Grimm shift: German -ss-/-ß = English -t-; note the extra '-g-' in 'ge-g-essen').",
        },
        natural: {
          fr: "finir son assiette",
          en: "To eat up / finish food",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + prendre un repas",
          en: "To eat up completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « aufgegessen »).",
          en: "Finishing your plate uses Perfekt (Present Perfect): 'Er hat alles aufgegessen' ('He ate everything up').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er isst den Teller auf.",
            v2Token: "isst",
            closingToken: "auf",
            natural: {
              fr: "Il finit toute son assiette.",
              en: "He finishes his plate.",
            },
            literal: {
              fr: "Il mange l'assiette entièrement [auf].",
              en: "He eats the plate up.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat die Suppe aufgegessen.",
            v2Token: "hat",
            closingToken: "aufgegessen",
            natural: {
              fr: "Elle a terminé toute la soupe.",
              en: "She ate up the soup.",
            },
            literal: {
              fr: "Elle a la soupe entièrement-mangée [auf-ge-gessen].",
              en: "She has the soup up-eaten.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du alles aufisst.",
            v2Token: "aufisst",
            closingToken: "",
            natural: {
              fr: "C'est bien que tu finisses tout.",
              en: "Good that you are eating everything up.",
            },
            literal: {
              fr: "Bien que tu tout finisses-de-manger [aufisst].",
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
    syllablesWithLength: "zei·gen",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
    },
    l1Bridge: {
      fr: "Construction identique à « montrer qqch (Acc.) à qqn (Dat.) » : la personne au Datif précède l'objet défini (« Ich zeige dir den Weg »).",
      en: "Germanic cognate: 'token' (Grimm shift: German z- = English t-, -g- = -k-). Regular weak verb ('zeigte / gezeigt') taking Dative recipient + Accusative thing.",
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
      fr: "Toujours au Perfekt à l'oral : « Sie hat mir ihren Kiez gezeigt » (« Elle m'a fait visiter son quartier »).",
      en: "Showing something right now is Präsens (Present Tense) ('Ich zeige dir das Foto' : 'I'll show you the photo'); past showing uses Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_anzeigen_01",
        rootId: "root_v_zeigen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anzeigen",
        syllables: "an·zei·gen",
        syllablesWithLength: "an·zei·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "zeigte",
        partizipII: "angezeigt",
        cefr: "B1",
        frequencyRank: 208,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-tzaïe-gène",
          en: "AHN-tseye-gen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Germanic cognate: 'token' (Grimm shift: German z- = English t-, -g- = -k-).",
        },
        natural: {
          fr: "afficher, signaler à la police",
          en: "To display / report",
        },
        literal: {
          fr: "an- (contact / mise en marche) + rendre visible",
          en: "To show at / onto screen",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « angezeigt »).",
          en: "Displaying data on screens or reporting to police uses Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Display zeigt den Fehler an.",
            v2Token: "zeigt",
            closingToken: "an",
            natural: {
              fr: "L'écran affiche l'erreur.",
              en: "The display indicates the error.",
            },
            literal: {
              fr: "L'afficheur montre l'erreur en-signal [an].",
              en: "The display shows the error at.",
            },
          },
          perfekt: {
            germanPlain: "Er hat den Diebstahl angezeigt.",
            v2Token: "hat",
            closingToken: "angezeigt",
            natural: {
              fr: "Il a déclaré le vol à la police.",
              en: "He reported the theft.",
            },
            literal: {
              fr: "Il a le vol signalé [an-ge-zeigt].",
              en: "He has the theft at-shown [reported].",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, was der Bildschirm anzeigt.",
            v2Token: "anzeigt",
            closingToken: "",
            natural: {
              fr: "L'important est ce qu'indique l'écran.",
              en: "It is important what the screen displays.",
            },
            literal: {
              fr: "Important est ce que l'écran affiche [anzeigt].",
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
    syllablesWithLength: "trin·ken",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Mélodie vocalique « i -> a -> u » classique (« trinken / trank / getrunken »), mais régulier au présent (« du trinkst, er trinkt »).",
      en: "Direct Germanic cognate: 'drink / drank / drunk' <-> 'trinken / trank / getrunken' (Grimm shift: German t- = English d-, identical i-a-u Ablaut!).",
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
      fr: "Au Perfekt parlé : « Ich habe heute schon drei Kaffee getrunken » (« J'ai déjà bu trois cafés aujourd'hui »).",
      en: "Drinking is Präsens (Present Tense) ('Trinkst du Wasser?' : 'Do you drink water?'); past drinking uses Perfekt (Present Perfect) ('Er hat Kaffee getrunken' : 'He drank coffee').",
    },
    derivatives: [
      {
        id: "lex_v_austrinken_01",
        rootId: "root_v_trinken",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "austrinken",
        syllables: "aus·trin·ken",
        syllablesWithLength: "aus·trin·ken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "trank",
        partizipII: "ausgetrunken",
        cefr: "A1",
        frequencyRank: 238,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-trinn-kène",
          en: "OWS-trin-ken",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Direct Germanic cognate: 'drink / drank / drunk' <-> 'trinken / trank / getrunken' (Grimm shift: German t- = English d-, identical i-a-u Ablaut!).",
        },
        natural: {
          fr: "boire jusqu'au bout",
          en: "To drink up / finish drink",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + avaler un liquide",
          en: "To drink out completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgetrunken »).",
          en: "Finishing a glass uses Perfekt (Present Perfect): 'Ich habe das Glas ausgetrunken' ('I drank up the glass').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er trinkt sein Glas aus.",
            v2Token: "trinkt",
            closingToken: "aus",
            natural: {
              fr: "Il vide son verre.",
              en: "He drinks up his glass.",
            },
            literal: {
              fr: "Il boit son verre jusqu'au-fond [aus].",
              en: "He drinks his glass out.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat den Saft ausgetrunken.",
            v2Token: "hat",
            closingToken: "ausgetrunken",
            natural: {
              fr: "Elle a bu tout son jus.",
              en: "She drank up the juice.",
            },
            literal: {
              fr: "Elle a le jus jusqu'au-fond-bu [aus-ge-trunken].",
              en: "She has the juice out-drunk.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis ich den Kaffee austrinke.",
            v2Token: "austrinke",
            closingToken: "",
            natural: {
              fr: "Attends que je finisse mon café.",
              en: "Wait until I finish my coffee.",
            },
            literal: {
              fr: "Attends jusqu'à ce que je le café vide [austrinke].",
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
    syllablesWithLength: "spīe·len",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Plus simple qu'en français : aucun « jouer À » ni « jouer DE » ! On met le sport ou l'instrument directement sans préposition (« Hockey spielen, Klavier spielen »).",
      en: "Just like American English 'play soccer / play piano', German 'spielen' takes sports, games, and instruments directly with zero preposition ('Klavier spielen').",
    },
    natural: {
      fr: "jouer",
      en: "To play",
    },
    literal: {
      fr: "pratiquer un jeu ou instrument",
      en: "To play / Engage in game or music",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "S'emploie au Perfekt : « Das spielt keine Rolle » (« Ça n'a pas d'importance »).",
      en: "Playing sports/music is Präsens (Present Tense) ('Er spielt Fußball' : 'He plays football'); past play uses Perfekt (Present Perfect) ('Wir haben gespielt' : 'We played').",
    },
    derivatives: [
      {
        id: "lex_v_mitspielen_01",
        rootId: "root_v_spielen",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitspielen",
        syllables: "mit·spie·len",
        syllablesWithLength: "mit·spīe·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "bei + Dat",
        praeteritumRoot: "spielte",
        partizipII: "mitgespielt",
        cefr: "A2",
        frequencyRank: 246,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-chpi-lène",
          en: "MIT-shpee-len",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ». Attention au cas : gouverne « bei + Dat » en allemand.",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Just like American English 'play soccer / play piano', German 'spielen' takes sports, games, and instruments directly with zero preposition ('Klavier spielen'). Watch government: 'bei + Dat'.",
        },
        natural: {
          fr: "participer au jeu",
          en: "To play along / join game",
        },
        literal: {
          fr: "mit- (avec / conjointement) + pratiquer un jeu ou instrument",
          en: "To play with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « mitgespielt »).",
          en: "Joining a game uses Perfekt (Present Perfect): 'Er hat im Spiel mitgespielt' ('He played along in the match').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er spielt im Team mit.",
            v2Token: "spielt",
            closingToken: "mit",
            natural: {
              fr: "Il joue au sein de l'équipe.",
              en: "He plays along in the team.",
            },
            literal: {
              fr: "Il joue dans l'équipe avec [mit].",
              en: "He plays in-the team with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat gestern mitgespielt.",
            v2Token: "hat",
            closingToken: "mitgespielt",
            natural: {
              fr: "Elle a participé au match hier.",
              en: "She played along yesterday.",
            },
            literal: {
              fr: "Elle a hier avec-joué [mit-ge-spielt].",
              en: "She has yesterday with-played.",
            },
          },
          nebensatz: {
            germanPlain: "Frag ihn, ob er mitspielen möchte.",
            v2Token: "mitspielen",
            closingToken: "",
            natural: {
              fr: "Demande-lui s'il veut jouer avec nous.",
              en: "Ask him if he wants to play along.",
            },
            literal: {
              fr: "Demande-lui s'il avec-jouer [mitspielen] souhaite.",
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
    syllablesWithLength: "war·ten",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
    },
    l1Bridge: {
      fr: "Piège franco-québécois : en français on « attend l'autobus » directement, mais en allemand il faut obligatoirement « warten auf + Accusatif » (« Ich warte auf den Bus »).",
      en: "Germanic cognate: 'ward / watch'. Just like American English 'wait FOR the bus', German requires a preposition, specifically 'warten auf + Accusative' ('auf den Bus').",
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
      fr: "Si tu attends encore en ce moment, emploie le présent avec « seit » : « Ich warte schon seit zehn Minuten » (« J'attends depuis dix minutes »).",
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
        syllablesWithLength: "ab·war·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "wartete",
        partizipII: "abgewartet",
        cefr: "B1",
        frequencyRank: 258,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-var-tène",
          en: "AHP-vahr-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic cognate: 'ward / watch'.",
        },
        natural: {
          fr: "attendre de voir",
          en: "To wait out / see",
        },
        literal: {
          fr: "ab- (détachement / retrait) + patienter sur place",
          en: "To wait off / wait out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « abgewartet »).",
          en: "Waiting out a result is spoken in Präsens (Present Tense): 'Wir müssen abwarten' ('We have to wait and see').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er wartet das Ergebnis ab.",
            v2Token: "wartet",
            closingToken: "ab",
            natural: {
              fr: "Il attend de voir le résultat.",
              en: "He waits for the result.",
            },
            literal: {
              fr: "Il attend le résultat jusqu'au-bout [ab].",
              en: "He waits the result off.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Ende abgewartet.",
            v2Token: "haben",
            closingToken: "abgewartet",
            natural: {
              fr: "Ils ont attendu la fin.",
              en: "They waited until the end.",
            },
            literal: {
              fr: "Ils ont la fin jusqu'au-bout-attendue [ab-ge-wartet].",
              en: "They have the end off-waited.",
            },
          },
          nebensatz: {
            germanPlain: "Wir sehen, wenn wir abwarten.",
            v2Token: "abwarten",
            closingToken: "",
            natural: {
              fr: "Nous verrons bien si nous patientons.",
              en: "We will see if we wait it out.",
            },
            literal: {
              fr: "Nous voyons si nous patientons [abwarten].",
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
        syllablesWithLength: "er·war·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "wartete",
        partizipII: "erwartet",
        cefr: "A2",
        frequencyRank: 104,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-VAR-tène",
          en: "ehr-VAHR-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Germanic cognate: 'ward / watch'.",
        },
        natural: {
          fr: "s'attendre à, attendre qqn",
          en: "To expect / await",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + patienter sur place",
          en: "To wait out with expectation",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « erwartet »).",
          en: "Expecting someone/something uses Präsens (Present Tense): 'Ich erwarte deinen Anruf' ('I expect your call').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie erwartet ein Paket.",
            v2Token: "erwartet",
            closingToken: "",
            natural: {
              fr: "Elle attend un colis.",
              en: "She is expecting a package.",
            },
            literal: {
              fr: "Elle escompte [erwartet] un colis.",
              en: "She expects a package.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mehr Gäste erwartet.",
            v2Token: "hat",
            closingToken: "erwartet",
            natural: {
              fr: "Il s'attendait à plus d'invités.",
              en: "He expected more guests.",
            },
            literal: {
              fr: "Il a plus d'invités attendu [erwartet, sans ge-].",
              en: "He has more guests expected.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, was du von mir erwartest.",
            v2Token: "erwartest",
            closingToken: "",
            natural: {
              fr: "Je sais ce que tu attends de moi.",
              en: "I know what you expect from me.",
            },
            literal: {
              fr: "Je sais ce que tu de moi attends [erwartest].",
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
    syllablesWithLength: "schlā·fen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Tréma au singulier (« du schläfst, er schläft » ; passé « schlief / geschlafen »). « Dormir » prend « hat », mais « s'endormir » (changement d'état : « einschlafen ») bascule sur « ist » !",
      en: "Direct Germanic cognate: 'sleep / slept' <-> 'schlafen / schlief / geschlafen' (Grimm shift: German sch- = s-, -f- = -p-). State 'schlafen' takes 'hat'; change-of-state 'einschlafen' (fall asleep) takes 'ist'.",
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
      fr: "Question matinale typique au Perfekt : « Hast du gut geschlafen? » (« T'as-tu bien dormi ? »).",
      en: "Sleeping is Präsens (Present Tense) ('Er schläft gut' : 'He sleeps well'); past sleep uses Perfekt (Present Perfect) ('Ich habe gut geschlafen' : 'I slept well').",
    },
    derivatives: [
      {
        id: "lex_v_einschlafen_01",
        rootId: "root_v_schlafen",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einschlafen",
        syllables: "ein·schla·fen",
        syllablesWithLength: "ein·schlā·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "intransitiv",
        praeteritumRoot: "schlief",
        partizipII: "eingeschlafen",
        cefr: "A1",
        frequencyRank: 136,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-chla-fène",
          en: "EYEN-shlah-fen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Changement d'état (« s'endormir ») : bascule sur l'auxiliaire « ist » (« Ich bin sofort eingeschlafen »), alors que « schlafen » (dormir) prend « hat » !",
          en: "Change-of-state 'fall asleep': switches auxiliary to 'ist' ('Er ist im Zug eingeschlafen'), unlike 'hat geschlafen'.",
        },
        natural: {
          fr: "s'endormir",
          en: "To fall asleep",
        },
        literal: {
          fr: "ein- (à l'intérieur) + être en sommeil",
          en: "To sleep into state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « eingeschlafen »).",
          en: "Falling asleep in daily German uses Perfekt (Present Perfect): 'Das Baby ist schnell eingeschlafen' ('The baby fell asleep quickly').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schläft um 22 Uhr ein.",
            v2Token: "schläft",
            closingToken: "ein",
            natural: {
              fr: "Il s'endort à 22 h.",
              en: "He falls asleep at 10 PM.",
            },
            literal: {
              fr: "Il dort à 22 h dedans [ein].",
              en: "He sleeps at 22 o'clock in.",
            },
          },
          perfekt: {
            germanPlain: "Das Kind ist sofort eingeschlafen.",
            v2Token: "ist",
            closingToken: "eingeschlafen",
            natural: {
              fr: "L'enfant s'est endormi aussitôt.",
              en: "The child fell asleep immediately.",
            },
            literal: {
              fr: "L'enfant est aussitôt dedans-endormi [ein-ge-schlafen].",
              en: "The child is immediately in-slept.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn das Baby einschläft.",
            v2Token: "einschläft",
            closingToken: "",
            natural: {
              fr: "Je suis soulagé quand le bébé s'endort.",
              en: "I am happy when the baby falls asleep.",
            },
            literal: {
              fr: "Je me réjouis quand le bébé dedans-dort [einschläft].",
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
        syllablesWithLength: "aus·schlā·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "intransitiv",
        praeteritumRoot: "schlief",
        partizipII: "ausgeschlafen",
        cefr: "A2",
        frequencyRank: 276,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-chla-fène",
          en: "OWS-shlah-fen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "« aus- » = jusqu'au bout : dormir jusqu'à ne plus être fatigué (en fin de semaine : « Am Sonntag schlafe ich endlich aus »).",
          en: "Exact match for American English 'sleep in' (sleep all the way out until rested; takes 'hat ausgeschlafen').",
        },
        natural: {
          fr: "faire la grasse matinée, dormir son saoul",
          en: "To sleep in / get full sleep",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + être en sommeil",
          en: "To sleep out completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgeschlafen »).",
          en: "Sleeping in on weekends uses Perfekt (Present Perfect): 'Am Sonntag habe ich lange ausgeschlafen' ('On Sunday I slept in for a long time').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Am Wochenende schläft er aus.",
            v2Token: "schläft",
            closingToken: "aus",
            natural: {
              fr: "La fin de semaine, il fait la grasse matinée.",
              en: "On the weekend he sleeps in.",
            },
            literal: {
              fr: "La fin de semaine dort-il jusqu'au-bout [aus].",
              en: "On-the weekend sleeps he out.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe heute ausgeschlafen.",
            v2Token: "habe",
            closingToken: "ausgeschlafen",
            natural: {
              fr: "J'ai fait une grasse matinée aujourd'hui.",
              en: "I slept in today.",
            },
            literal: {
              fr: "J'ai aujourd'hui pleinement-dormi [aus-ge-schlafen].",
              en: "I have today out-slept.",
            },
          },
          nebensatz: {
            germanPlain: "Schön, wenn man am Sonntag ausschläft.",
            v2Token: "ausschläft",
            closingToken: "",
            natural: {
              fr: "C'est agréable de faire la grasse matinée le dimanche.",
              en: "Nice when one sleeps in on Sunday.",
            },
            literal: {
              fr: "Beau quand on le dimanche pleinement-dort [ausschläft].",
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
    syllablesWithLength: "pas·sen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Allié direct du québécois « ça fitte / ça me va » : « Das passt! » veut dire à la fois qu'un vêtement est de la bonne taille, qu'une heure te convient (« Passt dir 14 Uhr? ») ou « Gardez la monnaie ! ».",
      en: "Cognate via French/Germanic 'pass / fit'. Berlin Swiss-army phrase 'Passt!' means 'Fits!', 'Works for me!' (scheduling), or 'Keep the change!' when paying.",
    },
    natural: {
      fr: "fitter, convenir, faire l'affaire",
      en: "To fit / suit",
    },
    literal: {
      fr: "s'emboîter exactement",
      en: "To fit / Be suitable in size or time",
    },
    spokenTense: "Präsens (Present Tense)",
    spokenExplanation: {
      fr: "Un des mots les plus utiles à Berlin : « Passt dir Dienstag? - Ja, passt super! » (« Mardi ça te va ? - Oui, parfait ! »).",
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
        syllablesWithLength: "an·pas·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + an + Akk",
        praeteritumRoot: "passte",
        partizipII: "angepasst",
        cefr: "B1",
        frequencyRank: 214,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-pas-sène",
          en: "AHN-pahs-sen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Cognate via French/Germanic 'pass / fit'. Watch government: '+ Akk + an + Akk'.",
        },
        natural: {
          fr: "adapter, ajuster",
          en: "To adapt / customize",
        },
        literal: {
          fr: "an- (contact / mise en marche) + s'emboîter exactement",
          en: "To fit at / onto target",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angepasst »).",
          en: "Adapting to new situations uses Perfekt (Present Perfect): 'Er hat sich schnell angepasst' ('He adapted quickly').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er passt die Größe an.",
            v2Token: "passt",
            closingToken: "an",
            natural: {
              fr: "Il ajuste la taille.",
              en: "He adjusts the size.",
            },
            literal: {
              fr: "Il ajuste la taille sur-mesure [an].",
              en: "He fits the size at.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat sich dem Klima angepasst.",
            v2Token: "hat",
            closingToken: "angepasst",
            natural: {
              fr: "Elle s'est adaptée au climat.",
              en: "She adapted to the climate.",
            },
            literal: {
              fr: "Elle s'est au climat ajustée [an-ge-passt].",
              en: "She has to-the climate at-fitted.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass man sich anpasst.",
            v2Token: "anpasst",
            closingToken: "",
            natural: {
              fr: "L'important est de savoir s'adapter.",
              en: "It is important that one adapts.",
            },
            literal: {
              fr: "Important est qu'on soi-même ajuste [anpasst].",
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
        syllablesWithLength: "auf·pas·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "auf + Akk",
        praeteritumRoot: "passte",
        partizipII: "aufgepasst",
        cefr: "A2",
        frequencyRank: 122,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OFF-pas-sène",
          en: "OWF-pahs-sen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »).",
          en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2). Cognate via French/Germanic 'pass / fit'. Watch government: 'auf + Akk'.",
        },
        natural: {
          fr: "faire attention",
          en: "To pay attention / watch out",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + s'emboîter exactement",
          en: "To fit eyes up / watch out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « aufgepasst »).",
          en: "Paying attention uses Präsens (Present Tense): 'Pass auf!' ('Watch out!') or Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er passt auf die Kinder auf.",
            v2Token: "passt",
            closingToken: "auf",
            natural: {
              fr: "Il surveille les enfants.",
              en: "He watches the children.",
            },
            literal: {
              fr: "Il veille sur les enfants en-éveil [auf].",
              en: "He fits on the children up.",
            },
          },
          perfekt: {
            germanPlain: "Hast du gut aufgepasst?",
            v2Token: "Hast",
            closingToken: "aufgepasst",
            natural: {
              fr: "As-tu bien fait attention ?",
              en: "Did you pay close attention?",
            },
            literal: {
              fr: "As-tu bien en-éveil-veillé [auf-ge-passt] ?",
              en: "Have you well up-fitted?",
            },
          },
          nebensatz: {
            germanPlain: "Ich bitte dich, dass du gut aufpasst.",
            v2Token: "aufpasst",
            closingToken: "",
            natural: {
              fr: "Je te demande de bien faire attention.",
              en: "I ask you to pay close attention.",
            },
            literal: {
              fr: "Je te prie que tu bien veilles [aufpasst].",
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
    syllablesWithLength: "schlīe·ßen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Voyelle longue « ie » au présent (« du schließt », le radical finit déjà en « ß » donc on n'ajoute qu'un « -t » !) qui devient « o » bref au passé (« schloss / geschlossen »).",
      en: "Germanic cognate: 'slot' (bolt/close). Because stem 'schließ-' ends in 'ß', 'du' and 'er' merge into 'du schließt / er schließt'; past shortens to 'schloss / geschlossen'.",
    },
    natural: {
      fr: "fermer, conclure",
      en: "To close / conclude",
    },
    literal: {
      fr: "verrouiller ou clore",
      en: "To close / Fasten shut",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Clé pour les contrats (« einen Vertrag abschließen » = signer/conclure un contrat) et les horaires (« Die Bank hat um 16 Uhr geschlossen »).",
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
        syllablesWithLength: "ab·schlīe·ßen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schloss",
        partizipII: "abgeschlossen",
        cefr: "A2",
        frequencyRank: 156,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-chlis-sène",
          en: "AHP-shlees-sen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic cognate: 'slot' (bolt/close).",
        },
        natural: {
          fr: "verrouiller, clôturer, souscrire",
          en: "To lock / complete",
        },
        literal: {
          fr: "ab- (détachement / retrait) + verrouiller ou clore",
          en: "To close off / lock",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « abgeschlossen »).",
          en: "Locking doors or completing studies uses Perfekt (Present Perfect): 'Ich habe die Tür abgeschlossen' ('I locked the door').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schließt die Tür ab.",
            v2Token: "schließt",
            closingToken: "ab",
            natural: {
              fr: "Il ferme la porte à clé.",
              en: "He locks the door.",
            },
            literal: {
              fr: "Il verrouille la porte complètement [ab].",
              en: "He closes the door off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat ihr Studium abgeschlossen.",
            v2Token: "hat",
            closingToken: "abgeschlossen",
            natural: {
              fr: "Elle a terminé ses études.",
              en: "She completed her studies.",
            },
            literal: {
              fr: "Elle a ses études clôturées [ab-ge-schlossen].",
              en: "She has her studies off-closed.",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, dass du die Tür abschließt.",
            v2Token: "abschließt",
            closingToken: "",
            natural: {
              fr: "N'oublie pas de fermer la porte à clé.",
              en: "Don't forget to lock the door.",
            },
            literal: {
              fr: "N'oublie pas que tu la porte verrouilles [abschließt].",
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
        syllablesWithLength: "be·schlīe·ßen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / + zu Inf",
        praeteritumRoot: "schloss",
        partizipII: "beschlossen",
        cefr: "B1",
        frequencyRank: 196,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-chlis-sène",
          en: "be-SHLEES-sen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Germanic cognate: 'slot' (bolt/close). Watch government: '+ Akk / + zu Inf'.",
        },
        natural: {
          fr: "décider formellement",
          en: "To decide / resolve",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + verrouiller ou clore",
          en: "To close firmly upon a decision",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « beschlossen »).",
          en: "Deciding plans uses Perfekt (Present Perfect): 'Wir haben beschlossen zu gehen' ('We decided to leave').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Rat beschließt ein neues Gesetz.",
            v2Token: "beschließt",
            closingToken: "",
            natural: {
              fr: "Le conseil adopte une nouvelle loi.",
              en: "The council decides a new law.",
            },
            literal: {
              fr: "Le conseil statue [beschließt] une nouvelle loi.",
              en: "The council decides a new law.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben gemeinsam beschlossen zu reisen.",
            v2Token: "haben",
            closingToken: "beschlossen",
            natural: {
              fr: "Nous avons décidé ensemble de voyager.",
              en: "We decided together to travel.",
            },
            literal: {
              fr: "Nous avons ensemble décidé [beschlossen, sans ge-] de voyager.",
              en: "We have together decided to travel.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, was ihr beschließt.",
            v2Token: "beschließt",
            closingToken: "",
            natural: {
              fr: "Je me réjouis de ce que vous décidez.",
              en: "I am happy with what you decide.",
            },
            literal: {
              fr: "Je me réjouis de ce que vous décidez [beschließt].",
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
    syllablesWithLength: "bin·den",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Même mélodie « i -> a -> u » que « finden » et « trinken » (« binden / band / gebunden »). Base de « verbinden » (relier) et « verbindlich » (ferme / officiel).",
      en: "Direct Germanic cognate: 'bind / bound' <-> 'binden / band / gebunden'. Root of 'die Verbindung' (transit or network connection) and 'verbindlich' (legally binding).",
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
      fr: "Surtout utilisé via « verbinden » au Perfekt : « Ich habe Sie mit der Abteilung verbunden » (« Je vous ai transféré au service »).",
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
        syllablesWithLength: "ver·bin·den",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + mit + Dat",
        praeteritumRoot: "band",
        partizipII: "verbunden",
        cefr: "A2",
        frequencyRank: 162,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-BINN-dène",
          en: "fehr-BIN-den",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart. Attention au cas : gouverne « + Akk + mit + Dat » en allemand.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'bind / bound' <-> 'binden / band / gebunden'. Watch government: '+ Akk + mit + Dat'.",
        },
        natural: {
          fr: "relier, connecter",
          en: "To connect / combine",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + nouer ensemble",
          en: "To bind together into one",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verbunden »).",
          en: "Connecting calls or cities uses Perfekt (Present Perfect): 'Die Brücke hat zwei Städte verbunden' ('The bridge connected two cities').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Straße verbindet die Orte.",
            v2Token: "verbindet",
            closingToken: "",
            natural: {
              fr: "La route relie les localités.",
              en: "The road connects the towns.",
            },
            literal: {
              fr: "La route relie [verbindet] les lieux.",
              en: "The road connects the places.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Geräte verbunden.",
            v2Token: "habe",
            closingToken: "verbunden",
            natural: {
              fr: "J'ai connecté les appareils.",
              en: "I connected the devices.",
            },
            literal: {
              fr: "J'ai les appareils connecté [verbunden, sans ge-].",
              en: "I have the devices connected.",
            },
          },
          nebensatz: {
            germanPlain: "Er zeigt, wie man die Kabel verbindet.",
            v2Token: "verbindet",
            closingToken: "",
            natural: {
              fr: "Il montre comment brancher les câbles.",
              en: "He shows how to connect the cables.",
            },
            literal: {
              fr: "Il montre comment on les câbles relie [verbindet].",
              en: "He shows how one the cables connects.",
            },
          },
        },
      },
    ],
  },
];
