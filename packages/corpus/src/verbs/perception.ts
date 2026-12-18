import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_PERCEPTION: VerbRoot[] = [
  {
    id: "root_v_sehen",
    categoryId: "cat_perception",
    root: "sehen",
    syllables: "se·hen",
    syllablesWithLength: "sē·hen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Mutation longue « e -> ie » au singulier (« du siehst, er sieht » ; passé « sah / gesehen »). Ses préfixes distinguent « ansehen » (regarder) et « aussehen » (avoir l'air).",
      en: "Direct Germanic cognate: 'see / saw / seen' <-> 'sehen / sah / gesehen' (note long 'ie' in 'du siehst, er sieht').",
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
      fr: "Au Perfekt à l'oral : « Hast du die neue Serie gesehen? » (« As-tu vu la nouvelle série ? »).",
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
        syllablesWithLength: "an·sē·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich Dat)",
        praeteritumRoot: "sah",
        partizipII: "angesehen",
        cefr: "A1",
        frequencyRank: 78,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-zé-ène",
          en: "AHN-zay-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Direct Germanic cognate: 'see / saw / seen' <-> 'sehen / sah / gesehen' (note long 'ie' in 'du siehst, er sieht'). Watch government: '+ Akk (sich Dat)'.",
        },
        natural: {
          fr: "regarder attentivement",
          en: "To watch / inspect / look at",
        },
        literal: {
          fr: "an- (contact / mise en marche) + percevoir par la vue",
          en: "To look at / gaze upon",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angesehen »).",
          en: "Watching a film/picture in the past uses Perfekt (Present Perfect): 'Ich habe mir den Film angesehen' ('I watched the movie').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Lukas sieht sich den neuen Film an.",
            v2Token: "sieht",
            closingToken: "an",
            natural: {
              fr: "Lukas regarde le nouveau film.",
              en: "Lukas is watching the new movie.",
            },
            literal: {
              fr: "Lukas voit pour-soi le nouveau film au-contact [an].",
              en: "Lukas sees to-himself the new movie at.",
            },
          },
          perfekt: {
            germanPlain: "Hast du dir das Bild genauer angesehen?",
            v2Token: "Hast",
            closingToken: "angesehen",
            natural: {
              fr: "As-tu regardé le tableau de plus près ?",
              en: "Did you take a closer look at the picture?",
            },
            literal: {
              fr: "As-tu pour-toi l'image de plus près au-contact-vue [an-ge-sehen] ?",
              en: "Have you to-yourself the picture closer at-seen?",
            },
          },
          nebensatz: {
            germanPlain: "Es lohnt sich, wenn man sich dieses Museum ansieht.",
            v2Token: "ansieht",
            closingToken: "",
            natural: {
              fr: "Cela vaut la peine de visiter ce musée.",
              en: "It is worth visiting this museum.",
            },
            literal: {
              fr: "Cela vaut quand on pour-soi ce musée au-contact-voit [ansieht].",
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
        syllablesWithLength: "aus·sē·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "wie / nach",
        praeteritumRoot: "sah",
        partizipII: "ausgesehen",
        cefr: "A1",
        frequencyRank: 65,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-zé-ène",
          en: "OWS-zay-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Direct Germanic cognate: 'see / saw / seen' <-> 'sehen / sah / gesehen' (note long 'ie' in 'du siehst, er sieht'). Watch government: 'wie / nach'.",
        },
        natural: {
          fr: "avoir l'air, paraître",
          en: "To look like / appear",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + percevoir par la vue",
          en: "To look out / project appearance",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « ausgesehen »).",
          en: "Describing current appearance is predominantly spoken in Präsens (Present Tense): 'Das sieht super aus' ('That looks great').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das neue Projekt sieht sehr gut aus.",
            v2Token: "sieht",
            closingToken: "aus",
            natural: {
              fr: "Le nouveau projet s'annonce très bien.",
              en: "The new project looks very promising.",
            },
            literal: {
              fr: "Le nouveau projet voit très bien vers-l'extérieur [aus].",
              en: "The new project sees very good out.",
            },
          },
          perfekt: {
            germanPlain: "Er hat gestern ziemlich müde ausgesehen.",
            v2Token: "hat",
            closingToken: "ausgesehen",
            natural: {
              fr: "Il avait l'air assez fatigué hier.",
              en: "He looked quite tired yesterday.",
            },
            literal: {
              fr: "Il a hier assez fatigué dehors-vu [aus-ge-sehen].",
              en: "He has yesterday quite tired out-seen.",
            },
          },
          nebensatz: {
            germanPlain: "Es sieht so aus, als ob es bald regnet.",
            v2Token: "regnet",
            closingToken: "",
            natural: {
              fr: "On dirait qu'il va bientôt pleuvoir.",
              en: "It looks like it will rain soon.",
            },
            literal: {
              fr: "Cela voit ainsi dehors [aus], comme s'il bientôt pleut.",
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
        syllables: "ü·ber·se·hen",
        syllablesWithLength: "ǖ·ber·sē·hen",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "sah",
        partizipII: "übersehen",
        cefr: "B2",
        frequencyRank: 342,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "u-bair-ZÉ-ène",
          en: "ue-ber-ZAY-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Le regard passe « par-dessus » (« über- » non accentué) sans s'arrêter : d'où « ne pas remarquer / laisser échapper une erreur » (sans « -ge- » : « ich habe das übersehen »).",
          en: "Exact structural twin of English 'overlook' (your gaze passes over a detail and misses it), NOT 'oversee' (= überwachen / leiten)!",
        },
        natural: {
          fr: "ne pas remarquer, omettre",
          en: "To overlook / miss / fail to notice",
        },
        literal: {
          fr: "über- (par-dessus (accent préfixe) vs transfert (accent radical)) + percevoir par la vue",
          en: "To over-see / look past",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « übersehen »).",
          en: "Overlooking a detail in the past uses Perfekt (Present Perfect): 'Ich habe das Schild übersehen' ('I overlooked the sign').",
        },
        falseFriendAlert: {
          en: "US English false friend: 'übersehen' means 'to overlook / miss a detail', NEVER 'to oversee / supervise' (= überwachen).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich übersehe oft kleine Fehler.",
            v2Token: "übersehe",
            closingToken: "",
            natural: {
              fr: "Je laisse souvent passer de petites erreurs.",
              en: "I often overlook small mistakes.",
            },
            literal: {
              fr: "Je vois-par-dessus [übersehe] souvent de petites erreurs.",
              en: "I over-see often small mistakes.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Stoppschild übersehen.",
            v2Token: "habe",
            closingToken: "übersehen",
            natural: {
              fr: "Je n'ai pas vu le panneau stop.",
              en: "I missed the stop sign.",
            },
            literal: {
              fr: "J'ai le panneau-stop vu-par-dessus [übersehen, sans ge-].",
              en: "I have the stop-sign over-seen.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gefährlich, wenn man Signale übersieht.",
            v2Token: "übersieht",
            closingToken: "",
            natural: {
              fr: "C'est dangereux quand on rate des signaux.",
              en: "It is dangerous when one misses signals.",
            },
            literal: {
              fr: "C'est dangereux quand on des signaux voit-par-dessus [übersieht].",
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
    syllablesWithLength: "fin·den",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Comme au Québec (« Je trouve ça bon ! »), « finden » exprime autant le fait de retrouver un objet que de donner son opinion (« Ich finde Berlin toll ») !",
      en: "Direct Germanic cognate: 'find / found' <-> 'finden / fand / gefunden'. Also used constantly to express opinions: 'Ich finde das sinnvoll' ('I think that makes sense').",
    },
    natural: {
      fr: "trouver",
      en: "To find",
    },
    literal: {
      fr: "découvrir",
      en: "To find / Discover something",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Toujours au Perfekt au passé : « Habt ihr schnell eine Wohnung gefunden? » (« Avez-vous trouvé un appart rapidement ? »).",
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
        syllablesWithLength: "er·fin·den",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fand",
        partizipII: "erfunden",
        cefr: "A2",
        frequencyRank: 284,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-FINN-dène",
          en: "ehr-FIN-den",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'find / found' <-> 'finden / fand / gefunden'.",
        },
        natural: {
          fr: "inventer",
          en: "To invent / fabricate",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + découvrir",
          en: "To find out of nothing",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « erfunden »).",
          en: "Inventing technology in past uses Perfekt (Present Perfect): 'Edison hat die Glühbirne erfunden' ('Edison invented the lightbulb').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Ingenieur erfindet eine neue Maschine.",
            v2Token: "erfindet",
            closingToken: "",
            natural: {
              fr: "L'ingénieur invente une nouvelle machine.",
              en: "The engineer invents a new machine.",
            },
            literal: {
              fr: "L'ingénieur crée-par-découverte [erfindet] une nouvelle machine.",
              en: "The engineer invents a new machine.",
            },
          },
          perfekt: {
            germanPlain: "Wer hat das Rad erfunden?",
            v2Token: "hat",
            closingToken: "erfunden",
            natural: {
              fr: "Qui a inventé la roue ?",
              en: "Who invented the wheel?",
            },
            literal: {
              fr: "Qui a la roue inventé [erfunden, sans ge-] ?",
              en: "Who has the wheel invented?",
            },
          },
          nebensatz: {
            germanPlain: "Er erzählt eine Geschichte, die er erfindet.",
            v2Token: "erfindet",
            closingToken: "",
            natural: {
              fr: "Il raconte une histoire qu'il invente de toutes pièces.",
              en: "He tells a story that he is fabricating.",
            },
            literal: {
              fr: "Il raconte une histoire qu'il invente [erfindet].",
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
        syllablesWithLength: "statt·fin·den",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "in + Dat",
        praeteritumRoot: "fand",
        partizipII: "stattgefunden",
        cefr: "A2",
        frequencyRank: 116,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "CHTAT-finn-dène",
          en: "SHTAT-fin-den",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique nominale séparable « statt- » (du vieux nom « die Statt » = le lieu -> « avoir lieu »). Attention au cas : gouverne « in + Dat » en allemand.",
          en: "Separable noun-origin particle 'statt-' ('take place': 'Das Treffen findet morgen statt'). Direct Germanic cognate: 'find / found' <-> 'finden / fand / gefunden'. Watch government: 'in + Dat'.",
        },
        natural: {
          fr: "avoir lieu",
          en: "To take place / occur",
        },
        literal: {
          fr: "statt- (ancrage de lieu) + découvrir",
          en: "To find place/location",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « stattgefunden »).",
          en: "Events taking place use Präsens (Present Tense) ('Das Konzert findet heute statt' : 'The concert takes place today') or Perfekt (Present Perfect).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Treffen findet um 10 Uhr statt.",
            v2Token: "findet",
            closingToken: "statt",
            natural: {
              fr: "La réunion a lieu à 10 h.",
              en: "The meeting takes place at 10 o'clock.",
            },
            literal: {
              fr: "La rencontre trouve lieu [statt] à 10 h.",
              en: "The meeting finds place at 10 o'clock.",
            },
          },
          perfekt: {
            germanPlain: "Das Spiel hat gestern stattgefunden.",
            v2Token: "hat",
            closingToken: "stattgefunden",
            natural: {
              fr: "Le match a eu lieu hier.",
              en: "The game took place yesterday.",
            },
            literal: {
              fr: "Le match a hier lieu-trouvé [statt-ge-funden].",
              en: "The game has yesterday place-found.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass die Konferenz morgen stattfindet.",
            v2Token: "stattfindet",
            closingToken: "",
            natural: {
              fr: "Je sais que la conférence a lieu demain.",
              en: "I know that the conference takes place tomorrow.",
            },
            literal: {
              fr: "Je sais que la conférence demain lieu-trouve [stattfindet].",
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
    syllablesWithLength: "sū·chen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
    },
    l1Bridge: {
      fr: "Contraste québécois : comme « chercher un appart » en français, « suchen » prend directement l'Accusatif (« Ich suche eine Wohnung », sans « für » !) ou « suchen nach + Datif ».",
      en: "Germanic cognate: 'seek / sought' <-> 'suchen' (Grimm shift: German -ch- = English -k-). Note: 'look for X' is direct 'X suchen' (never 'suchen für'!).",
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
      fr: "Au présent ou au Perfekt : « Ich habe überall meinen Schlüssel gesucht » (« J'ai cherché ma clé partout »).",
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
        syllablesWithLength: "be·sū·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "suchte",
        partizipII: "besucht",
        cefr: "A1",
        frequencyRank: 73,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-zou-kène",
          en: "be-ZOO-khen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Grâce à « be- », « rendre visite à quelqu'un » se construit sans aucune préposition : « Ich besuche meine Schwester » (et jamais « versuchen » qui veut dire essayer !).",
          en: "Transitivizer 'be-' + 'seek' -> 'visit' people, cities, or courses directly ('Ich besuche einen Kurs'). Never mix up with 'versuchen' ('try').",
        },
        natural: {
          fr: "rendre visite, fréquenter",
          en: "To visit",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + être en quête de",
          en: "To search out person / place",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « besucht »).",
          en: "Visiting friends in past uses Perfekt (Present Perfect): 'Wir haben Oma besucht' ('We visited grandma').",
        },
        falseFriendAlert: {
          fr: "Paire souvent confondue : « besuchen » = rendre visite / suivre un cours ; « versuchen » = essayer.",
          en: "High-confusion pair: 'besuchen' = visit; 'versuchen' = try / attempt.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er besucht seine Eltern.",
            v2Token: "besucht",
            closingToken: "",
            natural: {
              fr: "Il rend visite à ses parents.",
              en: "He is visiting his parents.",
            },
            literal: {
              fr: "Il visite [besucht] ses parents.",
              en: "He visits his parents.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben Berlin besucht.",
            v2Token: "haben",
            closingToken: "besucht",
            natural: {
              fr: "Nous avons visité Berlin.",
              en: "We visited Berlin.",
            },
            literal: {
              fr: "Nous avons Berlin visité [besucht, sans ge-].",
              en: "We have Berlin visited.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn du uns besuchst.",
            v2Token: "besuchst",
            closingToken: "",
            natural: {
              fr: "Je suis content quand tu viens nous voir.",
              en: "I am happy when you visit us.",
            },
            literal: {
              fr: "Je me réjouis quand tu nous visites [besuchst].",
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
        syllablesWithLength: "ver·sū·chen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / + zu Inf",
        praeteritumRoot: "suchte",
        partizipII: "versucht",
        cefr: "A1",
        frequencyRank: 51,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-zou-kène",
          en: "fehr-ZOO-khen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Signifie « essayer / tenter » une action (« Ich versuche, auf Deutsch zu antworten » ; pour goûter un plat ou essayer un manteau, utilise « probieren / anprobieren »).",
          en: "Means 'try / attempt' an action ('es versuchen'); for tasting food or trying on clothes, German uses 'probieren / anprobieren' instead.",
        },
        natural: {
          fr: "essayer, tenter",
          en: "To try / attempt",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + être en quête de",
          en: "To test through searching",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « versucht »).",
          en: "Attempting something in past uses Perfekt (Present Perfect): 'Ich habe es versucht' ('I tried it').",
        },
        falseFriendAlert: {
          fr: "« versuchen » = tenter une action (pour goûter un plat ou essayer un vêtement : « probieren / anprobieren »).",
          en: "Use 'versuchen' for attempting an action, not tasting food ('probieren') or visiting ('besuchen').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie versucht es noch einmal.",
            v2Token: "versucht",
            closingToken: "",
            natural: {
              fr: "Elle essaie encore une fois.",
              en: "She tries it once more.",
            },
            literal: {
              fr: "Elle tente [versucht] cela encore une fois.",
              en: "She tries it once again.",
            },
          },
          perfekt: {
            germanPlain: "Er hat alles versucht.",
            v2Token: "hat",
            closingToken: "versucht",
            natural: {
              fr: "Il a tout essayé.",
              en: "He tried everything.",
            },
            literal: {
              fr: "Il a tout tenté [versucht, sans ge-].",
              en: "He has all tried.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du es versuchst.",
            v2Token: "versuchst",
            closingToken: "",
            natural: {
              fr: "C'est bien que tu essaies.",
              en: "Good that you are trying it.",
            },
            literal: {
              fr: "Bien que tu cela tentes [versuchst].",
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
    syllablesWithLength: "schau·en",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
    },
    l1Bridge: {
      fr: "Synonyme chaleureux et très courant de « regarder / jeter un coup d'œil » (« Schau mal! » = « Regarde donc ! »), parfaitement régulier (« schaute / geschaut »).",
      en: "Cognate with English 'show' (originally 'gaze / look closely': 'Schau mal!' = 'Take a look!'). Regular weak verb ('schaute / geschaut').",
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
      fr: "À l'oral à Berlin : « Ich schaue mir die Wohnung morgen an » (« Je visite l'appart demain »).",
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
        syllablesWithLength: "an·schau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich Dat)",
        praeteritumRoot: "schaute",
        partizipII: "angeschaut",
        cefr: "A1",
        frequencyRank: 96,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-chou-ène",
          en: "AHN-show-en",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Cognate with English 'show' (originally 'gaze / look closely': 'Schau mal!' = 'Take a look!'). Watch government: '+ Akk (sich Dat)'.",
        },
        natural: {
          fr: "regarder",
          en: "To look at / watch",
        },
        literal: {
          fr: "an- (contact / mise en marche) + porter le regard",
          en: "To look at / watch closely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angeschaut »).",
          en: 'Watching a video/picture uses Perfekt: "Ich habe mir das Video angeschaut" ("I watched the video").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaut sich das Foto an.",
            v2Token: "schaut",
            closingToken: "an",
            natural: {
              fr: "Il regarde la photo.",
              en: "He is looking at the photo.",
            },
            literal: {
              fr: "Il regarde pour-soi la photo au-contact [an].",
              en: "He looks to-himself the photo at.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben uns den Film angeschaut.",
            v2Token: "haben",
            closingToken: "angeschaut",
            natural: {
              fr: "Nous avons regardé le film.",
              en: "We watched the movie.",
            },
            literal: {
              fr: "Nous avons pour-nous le film au-contact-regardé [an-ge-schaut].",
              en: "We have to-ourselves the movie at-looked.",
            },
          },
          nebensatz: {
            germanPlain: "Sieh mal, wie er sich das Bild anschaut.",
            v2Token: "anschaut",
            closingToken: "",
            natural: {
              fr: "Regarde comment il observe le tableau.",
              en: "Look at how he is inspecting the picture.",
            },
            literal: {
              fr: "Vois un peu comment il pour-soi l'image observe [anschaut].",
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
        syllables: "vor·bei·schau·en",
        syllablesWithLength: "vor·bei·schau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "bei + Dat",
        praeteritumRoot: "schaute",
        partizipII: "vorbeigeschaut",
        cefr: "A2",
        frequencyRank: 228,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "for-BAÏ-chou-ène",
          en: "for-BYE-show-en",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Tournure conviviale berlinoise pour « passer faire un saut chez qqn / au bureau » (prend « hat » au Perfekt : « Schau gern kurz vorbei! »).",
          en: "Exact match for American phrasal 'drop by / swing by' ('Er hat kurz im Büro vorbeigeschaut').",
        },
        natural: {
          fr: "passer faire un tour",
          en: "To drop by / pop in",
        },
        literal: {
          fr: "vorbei- (en passant devant) + porter le regard",
          en: "To look past / drop by",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « vorbeigeschaut »).",
          en: "Spoken Berlin German uses Perfekt with haben: 'Er hat gestern vorbeigeschaut' ('He dropped by yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaut heute Nachmittag bei uns vorbei.",
            v2Token: "schaut",
            closingToken: "vorbei",
            natural: {
              fr: "Il passe nous voir cet après-midi.",
              en: "He is dropping by our place this afternoon.",
            },
            literal: {
              fr: "Il regarde cet après-midi chez nous en-passant [vorbei].",
              en: "He looks this afternoon by us past.",
            },
          },
          perfekt: {
            germanPlain: "Lukas hat kurz vorbeigeschaut.",
            v2Token: "hat",
            closingToken: "vorbeigeschaut",
            natural: {
              fr: "Lukas est passé faire un saut.",
              en: "Lukas dropped by briefly.",
            },
            literal: {
              fr: "Lukas a brièvement en-passant-regardé [vorbei-ge-schaut].",
              en: "Lukas has briefly past-looked.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn du bald vorbeischaust.",
            v2Token: "vorbeischaust",
            closingToken: "",
            natural: {
              fr: "Je serai ravi si tu passes bientôt.",
              en: "I'll be happy if you drop by soon.",
            },
            literal: {
              fr: "Je me réjouis si tu bientôt passes-voir [vorbeischaust].",
              en: "I am happy when you soon past-look.",
            },
          },
        },
      },
      {
        id: "lex_v_durchschauen_sep_01",
        rootId: "root_v_schauen",
        prefixId: "pfx_durch_dual",
        prefix: "durch-",
        verb: "durchschauen",
        syllables: "durch·schau·en",
        syllablesWithLength: "durch·schau·en",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_durchschauen_insep_01",
        stressVariantNote: {
          fr: "Accent sur durch- (séparable, durchgeschaut) : parcourir un dossier ou regarder au travers.",
          en: "Stress on durch- (separable, durchgeschaut): look through documents.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schaute",
        partizipII: "durchgeschaut",
        cefr: "B2",
        frequencyRank: 485,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "DOURH-chaou-eun",
          en: "DOORCH-shou-en",
        },
        l1PhoneticsTip: {
          fr: "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable). Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï).",
          en: "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split. Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Accent sur « durch- » (séparable, « durchgeschaut ») : passer concrètement un document ou des chiffres en revue page par page.",
          en: "Exact match for American phrasal 'look THROUGH' a folder or contract (prefix-stressed, separable: 'Ich schaue den Entwurf durch').",
        },
        natural: {
          fr: "parcourir, passer en revue (un dossier)",
          en: "To look over / review pages",
        },
        literal: {
          fr: "durch- (de bout en bout) + regarder chaque page",
          en: "Look through from start to end",
        },
        spokenRegisterNote: {
          fr: "Séparable avec -ge- : Ich habe die Unterlagen kurz durchgeschaut.",
          en: "Separable with -ge-: Ich habe die Unterlagen kurz durchgeschaut.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich schaue deinen Vertragsentwurf heute Abend ruhig durch.",
            v2Token: "schaue",
            closingToken: "durch",
            natural: {
              fr: "Je parcours ton projet de contrat tranquillement ce soir.",
              en: "I will look through your draft contract tonight.",
            },
            literal: {
              fr: "Je regarde ton projet ce soir de-bout-en-bout [durch].",
              en: "I look your draft tonight through.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat alle Belege vor dem Termin durchgeschaut.",
            v2Token: "hat",
            closingToken: "durchgeschaut",
            natural: {
              fr: "Elle a passé toutes les pièces en revue avant le rendez-vous.",
              en: "She looked through all vouchers before the appointment.",
            },
            literal: {
              fr: "Elle a les pièces parcourues [durch-ge-schaut].",
              en: "She has looked-through all vouchers.",
            },
          },
          nebensatz: {
            germanPlain: "Warte kurz, bis ich die Zahlen durchschaue.",
            v2Token: "bis",
            closingToken: "durchschaue",
            natural: {
              fr: "Attends un instant que je passe les chiffres en revue.",
              en: "Wait a moment while I look over the figures.",
            },
            literal: {
              fr: "Jusqu'à ce que je les chiffres parcoure [durchschaue].",
              en: "Until I look-through the numbers.",
            },
          },
        },
      },
      {
        id: "lex_v_durchschauen_insep_01",
        rootId: "root_v_schauen",
        prefixId: "pfx_durch_dual",
        prefix: "durch-",
        verb: "durchschauen",
        syllables: "durch·schau·en",
        syllablesWithLength: "durch·schau·en",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_durchschauen_sep_01",
        stressVariantNote: {
          fr: "Accent sur -schau- (inséparable, durchschaut) : percer une ruse ou un système à jour.",
          en: "Stress on -schau- (inseparable, durchschaut): see right through a scheme.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schaute",
        partizipII: "durchschaut",
        cefr: "C1",
        frequencyRank: 510,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "dourh-CHAOU-eun",
          en: "doorch-SHOU-en",
        },
        l1PhoneticsTip: {
          fr: "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ». Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï).",
          en: "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD'). Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Accent sur « -schau- » (inséparable, « durchschaut ») : voir clair derrière une excuse ou démasquer une erreur comptable.",
          en: "Stem-stressed 'durch·SCHAUen' = 'see right through a bluff or error' (welded in V2, zero '-ge-' in Perfekt).",
        },
        natural: {
          fr: "percer à jour, démasquer",
          en: "To see right through / fathom",
        },
        literal: {
          fr: "durch- (transpercer) + voir derrière la façade",
          en: "See straight behind a facade",
        },
        spokenRegisterNote: {
          fr: "Inséparable sans -ge- : Wir haben den Trick sofort durchschaut.",
          en: "Inseparable without -ge-: Wir haben den Trick sofort durchschaut.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Prüferin durchschaut den Buchungsfehler sofort.",
            v2Token: "durchschaut",
            closingToken: "",
            natural: {
              fr: "L'auditrice perce immédiatement l'erreur d'écriture à jour.",
              en: "The auditor sees right through the accounting error immediately.",
            },
            literal: {
              fr: "L'auditrice perce-à-jour [durchschaut] l'erreur aussitôt.",
              en: "The auditor sees-through (welded) the error at once.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben seine Ausrede ziemlich schnell durchschaut.",
            v2Token: "haben",
            closingToken: "durchschaut",
            natural: {
              fr: "Nous avons percé son excuse à jour assez vite.",
              en: "We saw right through his excuse pretty quickly.",
            },
            literal: {
              fr: "Nous avons son excuse percé-à-jour [durchschaut, sans ge-].",
              en: "We have seen-through his excuse (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Er merkt nicht, dass jeder seinen Plan durchschaut.",
            v2Token: "dass",
            closingToken: "durchschaut",
            natural: {
              fr: "Il ne remarque pas que chacun perce son plan à jour.",
              en: "He does not realize that everyone sees right through his plan.",
            },
            literal: {
              fr: "Que chacun son plan perce-à-jour [durchschaut].",
              en: "That everyone sees-through his plan.",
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
    syllablesWithLength: "grei·fen",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Ablaut fort de classe I avec consonne redoublée brève au passé : « greifen (long) -> griff / gegriffen (bref) ». Donne « begreifen » (saisir une idée) et « der Begriff » (la notion).",
      en: "Germanic cognate: 'grip / gripe' (Grimm shift: German -f- = English -p-). Notice vowel shortening in past: 'greifen -> griff / gegriffen'.",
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
      fr: "S'emploie au Perfekt à l'oral, souvent au figuré : « Die neuen Maßnahmen haben sofort gegriffen » (« Les nouvelles mesures ont agi tout de suite »).",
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
        syllablesWithLength: "be·grei·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "griff",
        partizipII: "begriffen",
        cefr: "B1",
        frequencyRank: 266,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-graïe-fène",
          en: "be-GRYE-fen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Germanic cognate: 'grip / gripe' (Grimm shift: German -f- = English -p-).",
        },
        natural: {
          fr: "saisir intellectuellement",
          en: "To comprehend / grasp",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + refermer la main sur",
          en: "To grasp mentally around",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « begriffen »).",
          en: "Comprehending concepts uses Perfekt (Present Perfect): 'Ich habe das endlich begriffen' ('I finally grasped that').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er begreift die Lösung schnell.",
            v2Token: "begreift",
            closingToken: "",
            natural: {
              fr: "Il saisit vite la solution.",
              en: "He comprehends the solution quickly.",
            },
            literal: {
              fr: "Il saisit-par-l'esprit [begreift] la solution vite.",
              en: "He grasps the solution quickly.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe den Zusammenhang begriffen.",
            v2Token: "habe",
            closingToken: "begriffen",
            natural: {
              fr: "J'ai compris l'enjeu global.",
              en: "I understood the context.",
            },
            literal: {
              fr: "J'ai le lien-d'ensemble saisi [begriffen, sans ge-].",
              en: "I have the connection grasped.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist schwer, bis man das begreift.",
            v2Token: "begreift",
            closingToken: "",
            natural: {
              fr: "C'est difficile tant qu'on n'a pas saisi cela.",
              en: "It is hard until one comprehends that.",
            },
            literal: {
              fr: "C'est dur jusqu'à ce qu'on cela saisisse [begreift].",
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
        syllablesWithLength: "an·grei·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "griff",
        partizipII: "angegriffen",
        cefr: "B1",
        frequencyRank: 252,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-graïe-fène",
          en: "AHN-grye-fen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Germanic cognate: 'grip / gripe' (Grimm shift: German -f- = English -p-).",
        },
        natural: {
          fr: "attaquer",
          en: "To attack / charge",
        },
        literal: {
          fr: "an- (contact / mise en marche) + refermer la main sur",
          en: "To reach aggressively at",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angegriffen »).",
          en: "Attacking in sports or military uses Perfekt (Present Perfect): 'Die Mannschaft hat angegriffen' ('The team attacked').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Hund greift nicht an.",
            v2Token: "greift",
            closingToken: "an",
            natural: {
              fr: "Le chien n'attaque pas.",
              en: "The dog does not attack.",
            },
            literal: {
              fr: "Le chien n'agrippe pas à-l'assaut [an].",
              en: "The dog grabs not at.",
            },
          },
          perfekt: {
            germanPlain: "Die Spieler haben sofort angegriffen.",
            v2Token: "haben",
            closingToken: "angegriffen",
            natural: {
              fr: "Les joueurs ont attaqué aussitôt.",
              en: "The players attacked immediately.",
            },
            literal: {
              fr: "Les joueurs ont aussitôt à-l'assaut-agrippé [an-ge-griffen].",
              en: "The players have immediately at-grabbed.",
            },
          },
          nebensatz: {
            germanPlain: "Ich hoffe nicht, dass man uns angreift.",
            v2Token: "angreift",
            closingToken: "",
            natural: {
              fr: "J'espère qu'on ne nous attaquera pas.",
              en: "I hope people don't attack us.",
            },
            literal: {
              fr: "J'espère pas qu'on nous attaque [angreift].",
              en: "I hope not that one us at-grabs.",
            },
          },
        },
      },
    ],
  },
];
