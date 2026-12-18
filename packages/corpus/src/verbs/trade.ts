import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_TRADE: VerbRoot[] = [
  {
    id: "root_v_geben",
    categoryId: "cat_trade",
    root: "geben",
    syllables: "ge·ben",
    syllablesWithLength: "gē·ben",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Mutation « e -> i » au singulier (« du gibst, er gibt »). Attention à l'expression « es gibt + Accusatif » = « il y a » (« Es gibt einen neuen Späti »).",
      en: "Direct Germanic cognate: 'give / gave / given' <-> 'geben / gab / gegeben' (Grimm shift: German -b- = English -v-). Also 'es gibt + Acc' = 'there is / there are'.",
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
      fr: "Au Perfekt pour « donner », mais souvent au Präteritum court pour « il y avait » : « Es gab kein Problem » (« Il n'y a eu aucun problème »).",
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
        syllablesWithLength: "ab·gē·ben",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / bei + Dat",
        praeteritumRoot: "gab",
        partizipII: "abgegeben",
        cefr: "A2",
        frequencyRank: 138,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-gué-bène",
          en: "AHP-gay-ben",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Direct Germanic cognate: 'give / gave / given' <-> 'geben / gab / gegeben' (Grimm shift: German -b- = English -v-). Watch government: '+ Akk / bei + Dat'.",
        },
        natural: {
          fr: "remettre, déposer un dossier",
          en: "To hand in / submit",
        },
        literal: {
          fr: "ab- (détachement / retrait) + remettre en main",
          en: "To give off / hand away",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « abgegeben »).",
          en: "Handing in forms/assignments uses Perfekt (Present Perfect): 'Hast du das Formular abgegeben?' ('Did you hand in the form?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er gibt die Hausaufgabe ab.",
            v2Token: "gibt",
            closingToken: "ab",
            natural: {
              fr: "Il remet son devoir.",
              en: "He hands in his homework.",
            },
            literal: {
              fr: "Il donne le devoir en-remise [ab].",
              en: "He gives the homework off.",
            },
          },
          perfekt: {
            germanPlain: "Hast du das Formular abgegeben?",
            v2Token: "Hast",
            closingToken: "abgegeben",
            natural: {
              fr: "As-tu déposé le formulaire ?",
              en: "Did you hand in the form?",
            },
            literal: {
              fr: "As-tu le formulaire en-remise-donné [ab-ge-geben] ?",
              en: "Have you the form off-given?",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, dass du den Schlüssel abgibst.",
            v2Token: "abgibst",
            closingToken: "",
            natural: {
              fr: "N'oublie pas de rendre la clé.",
              en: "Don't forget to hand in the key.",
            },
            literal: {
              fr: "N'oublie pas que tu la clé en-remise-donnes [abgibst].",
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
        syllablesWithLength: "aus·gē·ben",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "für + Akk",
        praeteritumRoot: "gab",
        partizipII: "ausgegeben",
        cefr: "A2",
        frequencyRank: 152,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-gué-bène",
          en: "OWS-gay-ben",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Direct Germanic cognate: 'give / gave / given' <-> 'geben / gab / gegeben' (Grimm shift: German -b- = English -v-). Watch government: 'für + Akk'.",
        },
        natural: {
          fr: "dépenser (de l'argent)",
          en: "To spend (money) / issue",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + remettre en main",
          en: "To give out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgegeben »).",
          en: "Spending money in past uses Perfekt (Present Perfect): 'Wir haben viel Geld ausgegeben' ('We spent a lot of money').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er gibt viel Geld für Bücher aus.",
            v2Token: "gibt",
            closingToken: "aus",
            natural: {
              fr: "Il dépense beaucoup d'argent en livres.",
              en: "He spends a lot of money on books.",
            },
            literal: {
              fr: "Il donne beaucoup d'argent pour des livres dehors [aus].",
              en: "He gives much money for books out.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben zu viel Geld ausgegeben.",
            v2Token: "haben",
            closingToken: "ausgegeben",
            natural: {
              fr: "Nous avons dépensé trop d'argent.",
              en: "We spent too much money.",
            },
            literal: {
              fr: "Nous avons trop d'argent dehors-donné [aus-ge-geben].",
              en: "We have too much money out-given.",
            },
          },
          nebensatz: {
            germanPlain: "Er schaut, wie viel er im Monat ausgibt.",
            v2Token: "ausgibt",
            closingToken: "",
            natural: {
              fr: "Il surveille combien il dépense par mois.",
              en: "He monitors how much he spends per month.",
            },
            literal: {
              fr: "Il regarde combien il dans le mois dehors-donne [ausgibt].",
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
        syllablesWithLength: "er·gē·ben",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / sich",
        praeteritumRoot: "gab",
        partizipII: "ergeben",
        cefr: "B2",
        frequencyRank: 218,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-GUÉ-bène",
          en: "ehr-GAY-ben",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'give / gave / given' <-> 'geben / gab / gegeben' (Grimm shift: German -b- = English -v-). Watch government: '+ Akk / sich'.",
        },
        natural: {
          fr: "donner comme résultat",
          en: "To result in / yield / show",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + remettre en main",
          en: "To out-give / yield",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « ergeben »).",
          en: "The phrase 'Das ergibt Sinn' ('That makes sense') is predominantly spoken in Präsens (Present Tense).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Studie ergibt ein klares Bild.",
            v2Token: "ergibt",
            closingToken: "",
            natural: {
              fr: "L'étude dégage un portrait clair.",
              en: "The study shows a clear picture.",
            },
            literal: {
              fr: "L'étude produit [ergibt] une image claire.",
              en: "The study out-gives a clear picture.",
            },
          },
          perfekt: {
            germanPlain: "Die Recherche hat keine Hinweise ergeben.",
            v2Token: "hat",
            closingToken: "ergeben",
            natural: {
              fr: "La recherche n'a donné aucun indice.",
              en: "The research yielded no clues.",
            },
            literal: {
              fr: "La recherche n'a aucun indice produit [ergeben, sans ge-].",
              en: "The research has no clues out-given.",
            },
          },
          nebensatz: {
            germanPlain: "Wir warten ab, was die Analyse ergibt.",
            v2Token: "ergibt",
            closingToken: "",
            natural: {
              fr: "Nous attendons de voir ce que révèle l'analyse.",
              en: "We are waiting to see what the analysis reveals.",
            },
            literal: {
              fr: "Nous attendons ce que l'analyse produit [ergibt].",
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
    syllablesWithLength: "nēh·men",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Mutation courte au singulier (« ich nehme -> du nimmst, er nimmt » ; passé « nahm / genommen »). Le verbe n° 1 au restaurant, à la boulangerie et pour les transports (« den Bus nehmen »).",
      en: "Germanic root preserved in English 'nimble' (quick to grasp). Watch the short doubled '-mm-' in 'du nimmst, er nimmt' and past 'nahm / genommen'.",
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
      fr: "Au comptoir à Berlin : « Ich nehme einen Filterkaffee » (« Je vais prendre un café filtre »).",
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
        syllablesWithLength: "an·nēh·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "nahm",
        partizipII: "angenommen",
        cefr: "A2",
        frequencyRank: 119,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-né-mène",
          en: "AHN-nay-men",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Germanic root preserved in English 'nimble' (quick to grasp).",
        },
        natural: {
          fr: "accepter, supposer",
          en: "To accept / assume",
        },
        literal: {
          fr: "an- (contact / mise en marche) + saisir vers soi",
          en: "To take on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angenommen »).",
          en: "Accepting an offer in past uses Perfekt (Present Perfect): 'Er hat die Stelle angenommen' ('He accepted the job offer').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich nehme das Angebot gerne an.",
            v2Token: "nehme",
            closingToken: "an",
            natural: {
              fr: "J'accepte volontiers l'offre.",
              en: "I gladly accept the offer.",
            },
            literal: {
              fr: "Je prends l'offre volontiers au-contact [an].",
              en: "I take the offer gladly on.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Stelle in Berlin angenommen.",
            v2Token: "hat",
            closingToken: "angenommen",
            natural: {
              fr: "Il a accepté le poste à Berlin.",
              en: "He accepted the position in Berlin.",
            },
            literal: {
              fr: "Il a le poste à Berlin au-contact-pris [an-ge-nommen].",
              en: "He has the position in Berlin on-taken.",
            },
          },
          nebensatz: {
            germanPlain: "Wir stimmen zu, wenn wir das annehmen.",
            v2Token: "annehmen",
            closingToken: "",
            natural: {
              fr: "Nous sommes d'accord si nous supposons cela.",
              en: "We agree if we assume that.",
            },
            literal: {
              fr: "Nous approuvons si nous cela au-contact-prenons [annehmen].",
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
        syllablesWithLength: "ab·nēh·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / an + Dat",
        praeteritumRoot: "nahm",
        partizipII: "abgenommen",
        cefr: "A2",
        frequencyRank: 186,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-né-mène",
          en: "AHP-nay-men",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic root preserved in English 'nimble' (quick to grasp). Watch government: '+ Akk / an + Dat'.",
        },
        natural: {
          fr: "maigrir, décrocher, diminuer",
          en: "To lose weight / decrease / answer phone",
        },
        literal: {
          fr: "ab- (détachement / retrait) + saisir vers soi",
          en: "To take off",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « abgenommen »).",
          en: "Losing weight in past uses Perfekt (Present Perfect): 'Sie hat drei Kilo abgenommen' ('She lost three kilos').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er nimmt durch Sport an Gewicht ab.",
            v2Token: "nimmt",
            closingToken: "ab",
            natural: {
              fr: "Il perd du poids grâce au sport.",
              en: "He is losing weight through sports.",
            },
            literal: {
              fr: "Il prend par le sport en poids en-retrait [ab].",
              en: "He takes through sports of weight off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat drei Kilo abgenommen.",
            v2Token: "hat",
            closingToken: "abgenommen",
            natural: {
              fr: "Elle a perdu trois kilos.",
              en: "She lost three kilos.",
            },
            literal: {
              fr: "Elle a trois kilos en-retrait-pris [ab-ge-nommen].",
              en: "She has three kilos off-taken.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gut, wenn man gesund abnimmt.",
            v2Token: "abnimmt",
            closingToken: "",
            natural: {
              fr: "C'est bien quand on maigrit sainement.",
              en: "It is good when one loses weight healthily.",
            },
            literal: {
              fr: "C'est bien quand on sainement en-retrait-prend [abnimmt].",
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
        syllablesWithLength: "zū·nēh·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "an + Dat",
        praeteritumRoot: "nahm",
        partizipII: "zugenommen",
        cefr: "B1",
        frequencyRank: 242,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "TSOU-né-mène",
          en: "TSOO-nay-men",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « zu- » (fermeture ou direction ciblée, entraîne très souvent le Datif !). Attention au cas : gouverne « an + Dat » en allemand.",
          en: "Separable particle 'zu-' <-> English 'shut / toward' (close something or direct attention toward a Dative recipient). Germanic root preserved in English 'nimble' (quick to grasp). Watch government: 'an + Dat'.",
        },
        natural: {
          fr: "grossir, augmenter",
          en: "To gain weight / increase",
        },
        literal: {
          fr: "zu- (fermé / orienté vers) + saisir vers soi",
          en: "To take to / add on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « zugenommen »).",
          en: "Gaining weight in past uses Perfekt (Present Perfect): 'Ich habe im Winter zugenommen' ('I gained weight in winter').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Bevölkerung nimmt stetig zu.",
            v2Token: "nimmt",
            closingToken: "zu",
            natural: {
              fr: "La population augmente régulièrement.",
              en: "The population is steadily increasing.",
            },
            literal: {
              fr: "La population prend constamment en-ajout [zu].",
              en: "The population takes steadily to.",
            },
          },
          perfekt: {
            germanPlain: "Im Winter habe ich etwas zugenommen.",
            v2Token: "habe",
            closingToken: "zugenommen",
            natural: {
              fr: "En hiver, j'ai pris un peu de poids.",
              en: "In the winter I gained some weight.",
            },
            literal: {
              fr: "En hiver ai-je un peu en-ajout-pris [zu-ge-nommen].",
              en: "In-the winter have I somewhat to-taken.",
            },
          },
          nebensatz: {
            germanPlain: "Man sieht, dass das Interesse zunimmt.",
            v2Token: "zunimmt",
            closingToken: "",
            natural: {
              fr: "On voit que l'intérêt grandit.",
              en: "One sees that interest is increasing.",
            },
            literal: {
              fr: "On voit que l'intérêt en-ajout-prend [zunimmt].",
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
    syllablesWithLength: "kau·fen",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
    },
    l1Bridge: {
      fr: "Régulier faible (« kaufte / gekauft »). Avec « ein- », « einkaufen » signifie spécifiquement « faire l'épicerie / magasiner ».",
      en: "Old Germanic trade cognate (related to English 'cheap / chapman' = merchant). Completely regular ('kaufte / gekauft').",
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
      fr: "Toujours au Perfekt à l'oral : « Ich habe fürs Abendessen eingekauft » (« J'ai fait l'épicerie pour le souper »).",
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
        syllablesWithLength: "ein·kau·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "kaufte",
        partizipII: "eingekauft",
        cefr: "A1",
        frequencyRank: 75,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-koff-ène",
          en: "EYEN-kow-fen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Repère québécois : « einkaufen (gehen) » correspond exactement à « faire l'épicerie » (pour le magasinage de vêtements ou flâner dans les boutiques, Berlin dit plutôt « shoppen / bummeln »).",
          en: "Separable 'ein·kaufen' ('buy in' provisions) is the everyday verb for grocery shopping ('Wir kaufen fürs Wochenende ein').",
        },
        natural: {
          fr: "faire l'épicerie, magasiner",
          en: "To shop / buy groceries",
        },
        literal: {
          fr: "ein- (à l'intérieur) + acquérir contre paiement",
          en: "To buy into [store]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « eingekauft »).",
          en: "Grocery shopping uses Perfekt (Present Perfect): 'Wir haben im Supermarkt eingekauft' ('We bought groceries').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie kauft samstags ein.",
            v2Token: "kauft",
            closingToken: "ein",
            natural: {
              fr: "Elle fait l'épicerie le samedi.",
              en: "She goes shopping on Saturdays.",
            },
            literal: {
              fr: "Elle achète le samedi en-réserve [ein].",
              en: "She buys Saturdays in.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben Brot eingekauft.",
            v2Token: "haben",
            closingToken: "eingekauft",
            natural: {
              fr: "Nous avons acheté du pain.",
              en: "We bought bread.",
            },
            literal: {
              fr: "Nous avons du pain en-réserve-acheté [ein-ge-kauft].",
              en: "We have bread in-bought.",
            },
          },
          nebensatz: {
            germanPlain: "Er fragt, wann wir einkaufen.",
            v2Token: "einkaufen",
            closingToken: "",
            natural: {
              fr: "Il demande quand nous faisons l'épicerie.",
              en: "He asks when we go shopping.",
            },
            literal: {
              fr: "Il demande quand nous en-réserve-achetons [einkaufen].",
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
        syllablesWithLength: "ver·kau·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + an + Akk",
        praeteritumRoot: "kaufte",
        partizipII: "verkauft",
        cefr: "A1",
        frequencyRank: 69,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-KOFF-ène",
          en: "fehr-KOW-fen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Old Germanic trade cognate (related to English 'cheap / chapman' = merchant). Watch government: '+ Akk + an + Akk'.",
        },
        natural: {
          fr: "vendre",
          en: "To sell",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + acquérir contre paiement",
          en: "To trade away for money",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verkauft »).",
          en: "Selling items uses Perfekt (Present Perfect): 'Er hat sein Fahrrad verkauft' ('He sold his bicycle').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er verkauft sein Auto.",
            v2Token: "verkauft",
            closingToken: "",
            natural: {
              fr: "Il vend sa voiture.",
              en: "He is selling his car.",
            },
            literal: {
              fr: "Il cède-à-la-vente [verkauft] sa voiture.",
              en: "He sells his car.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Haus verkauft.",
            v2Token: "haben",
            closingToken: "verkauft",
            natural: {
              fr: "Ils ont vendu la maison.",
              en: "They sold the house.",
            },
            literal: {
              fr: "Ils ont la maison vendu [verkauft, sans ge-].",
              en: "They have the house sold.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass er das Auto verkauft.",
            v2Token: "verkauft",
            closingToken: "",
            natural: {
              fr: "Je sais qu'il vend la voiture.",
              en: "I know that he sells the car.",
            },
            literal: {
              fr: "Je sais qu'il la voiture vend [verkauft].",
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
    syllablesWithLength: "trā·gen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Couvre à la fois « porter un sac lourd », « porter des vêtements / lunettes » et « assumer des coûts » (« die Kosten tragen »). Tréma au singulier : « du trägst, er trägt ».",
      en: "Germanic cognate: 'drag / draw' (carry a load, wear clothes, or bear financial costs: 'du trägst -> trug -> getragen').",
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
      fr: "Au Perfekt dans le quotidien : « Wer hat die Kosten getragen? » (« Qui a assumé les frais ? »).",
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
        syllablesWithLength: "bei·trā·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "zu + Dat",
        praeteritumRoot: "trug",
        partizipII: "beigetragen",
        cefr: "B2",
        frequencyRank: 226,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "BAÏE-tra-gène",
          en: "BYE-trah-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « bei- » (apporter sa part ou transmettre un savoir de proche en proche). Attention au cas : gouverne « zu + Dat » en allemand.",
          en: "Separable particle 'bei-' (contribute alongside or impart a skill). Germanic cognate: 'drag / draw' (carry a load, wear clothes, or bear financial costs: 'du trägst -> trug -> getragen'). Watch government: 'zu + Dat'.",
        },
        natural: {
          fr: "contribuer à",
          en: "To contribute to",
        },
        literal: {
          fr: "bei- (apport à côté) + supporter un poids",
          en: "To carry to the pile",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « beigetragen »).",
          en: "Contributing to success uses Perfekt (Present Perfect): 'Er hat viel zum Erfolg beigetragen' ('He contributed a lot to the success').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Jeder trägt zum Projekt bei.",
            v2Token: "trägt",
            closingToken: "bei",
            natural: {
              fr: "Chacun contribue au projet.",
              en: "Everyone contributes to the project.",
            },
            literal: {
              fr: "Chacun porte vers le projet en-apport [bei].",
              en: "Everyone carries to-the project by.",
            },
          },
          perfekt: {
            germanPlain: "Er hat viel dazu beigetragen.",
            v2Token: "hat",
            closingToken: "beigetragen",
            natural: {
              fr: "Il y a largement contribué.",
              en: "He contributed a lot to it.",
            },
            literal: {
              fr: "Il a beaucoup à-cela en-apport-porté [bei-ge-tragen].",
              en: "He has much to-it by-carried.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, dass du dazu beiträgst.",
            v2Token: "beiträgst",
            closingToken: "",
            natural: {
              fr: "Je me réjouis que tu y contribues.",
              en: "I am happy that you are contributing to it.",
            },
            literal: {
              fr: "Je me réjouis que tu à-cela en-apport-portes [beiträgst].",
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
        syllables: "ü·ber·tra·gen",
        syllablesWithLength: "ǖ·ber·trā·gen",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk + auf + Akk",
        praeteritumRoot: "trug",
        partizipII: "übertragen",
        cefr: "B2",
        frequencyRank: 248,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "u-bair-TRA-gène",
          en: "ue-ber-TRAH-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Préfixe à bascule « über- » : accentué (séparable) = franchir physiquement ; non accentué (inséparable, sans « -ge- ») = sens abstrait (traduire, virer, omettre).",
          en: "Dual-stress Wechselpräfix 'über-' (<-> English 'over-'): stressed = literal physical crossing; unstressed = abstract (translate, wire funds, overlook: just like English 'overlook'!). Germanic cognate: 'drag / draw' (carry a load, wear clothes, or bear financial costs: 'du trägst -> trug -> getragen'). Watch government: '+ Akk + auf + Akk'.",
        },
        natural: {
          fr: "transférer, retransmettre",
          en: "To transfer / broadcast",
        },
        literal: {
          fr: "über- (par-dessus (accent préfixe) vs transfert (accent radical)) + supporter un poids",
          en: "To carry across",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « übertragen »).",
          en: "Broadcasting matches or transferring data uses Perfekt (Present Perfect): 'Das Spiel wurde live übertragen' ('The match was broadcast live').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Sender überträgt das Spiel live.",
            v2Token: "überträgt",
            closingToken: "",
            natural: {
              fr: "La chaîne retransmet le match en direct.",
              en: "The station broadcasts the game live.",
            },
            literal: {
              fr: "L'émetteur transfère [überträgt] le match en direct.",
              en: "The station transfers the game live.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben die Rechte übertragen.",
            v2Token: "haben",
            closingToken: "übertragen",
            natural: {
              fr: "Ils ont cédé les droits.",
              en: "They transferred the rights.",
            },
            literal: {
              fr: "Ils ont les droits transféré [übertragen, sans ge-].",
              en: "They have the rights transferred.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass man die Daten überträgt.",
            v2Token: "überträgt",
            closingToken: "",
            natural: {
              fr: "Il est essentiel de transférer les données.",
              en: "It is important to transfer the data.",
            },
            literal: {
              fr: "Important est qu'on les données transfère [überträgt].",
              en: "Important is that one the data transfers.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_holen",
    categoryId: "cat_trade",
    root: "holen",
    syllables: "ho·len",
    syllablesWithLength: "hō·len",
    vowelLengthHint: "LONG",
    cefr: "A1",
    frequencyRank: 64,
    presentDuStem: "hol",
    presentErForm: "holt",
    praeteritumIch: "holte",
    partizipII: "geholt",
    auxiliary: "hat",
    phonetics: {
      fr: "HÔ-leune",
      en: "HOH-len",
    },
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Contraste québécois : « bringen » apporte qqch d'où tu es déjà, tandis que « holen » fait l'aller-retour pour « aller chercher / ramasser » (un café, un colis ou qqn à la gare avec « abholen »).",
      en: "Germanic cognate: 'haul'. Unlike 'bringen' (bring along from here), 'holen' means going somewhere to fetch/grab something and bring it back ('Ich hole uns Kaffee').",
    },
    natural: {
      fr: "aller chercher, ramasser",
      en: "To fetch / go get",
    },
    literal: {
      fr: "ramener vers soi",
      en: "To fetch toward oneself",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Ultra-fréquent à Berlin : « Ich hole schnell Brötchen » (« Je vais vite chercher des petits pains »).",
      en: "Spoken Berlin German uses Perfekt: 'Ich habe Brötchen geholt' ('I picked up bread rolls').",
    },
    derivatives: [
      {
        id: "lex_v_abholen_01",
        rootId: "root_v_holen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abholen",
        syllables: "ab·ho·len",
        syllablesWithLength: "ab·hō·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "holte",
        partizipII: "abgeholt",
        cefr: "A1",
        frequencyRank: 85,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AP-hô-leune",
          en: "AHP-hoh-len",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Repère québécois : le verbe clé pour « passer ramasser un colis » ou « aller chercher quelqu'un à l'aéroport / à la gare ».",
          en: "Exact match for American phrasal 'pick up' (a package at a Späti or a friend at the station; separable: 'Ich hole dich ab').",
        },
        natural: {
          fr: "passer ramasser (colis), aller chercher qqn",
          en: "To pick up / collect",
        },
        literal: {
          fr: "ab- (détachement) + aller chercher",
          en: "Fetch away from a pickup point",
        },
        spokenRegisterNote: {
          fr: "Indispensable au quotidien : Ich habe das Paket im Späti abgeholt.",
          en: "Everyday Berlin staple: Ich habe das Paket im Späti abgeholt.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich hole dich um acht Uhr am Hauptbahnhof ab.",
            v2Token: "hole",
            closingToken: "ab",
            natural: {
              fr: "Je passe te chercher à 8 h à la gare centrale.",
              en: "I will pick you up at Central Station at 8 o'clock.",
            },
            literal: {
              fr: "Je cherche toi à 8 h à la gare en-retrait [ab].",
              en: "I fetch you at 8 at Central Station off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat ihren neuen Reisepass beim Bürgeramt abgeholt.",
            v2Token: "hat",
            closingToken: "abgeholt",
            natural: {
              fr: "Elle a récupéré son nouveau passeport au Bürgeramt.",
              en: "She picked up her new passport at the citizens' office.",
            },
            literal: {
              fr: "Elle a son passeport récupéré [ab-ge-holt].",
              en: "She has collected her passport.",
            },
          },
          nebensatz: {
            germanPlain: "Sag mir Bescheid, sobald du das Paket abholst.",
            v2Token: "sobald",
            closingToken: "abholst",
            natural: {
              fr: "Fais-moi signe dès que tu récupères le colis.",
              en: "Let me know as soon as you pick up the package.",
            },
            literal: {
              fr: "Dès que tu le colis récupères [abholst].",
              en: "As soon as you pick-up the parcel.",
            },
          },
        },
      },
      {
        id: "lex_v_wiederholen_sep_01",
        rootId: "root_v_holen",
        prefixId: "pfx_wieder_dual",
        prefix: "wieder-",
        verb: "wiederholen",
        syllables: "wie·der·ho·len",
        syllablesWithLength: "wīe·der·hō·len",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_wiederholen_insep_01",
        stressVariantNote: {
          fr: "Accent sur wie-der- (séparable, wiedergeholt) : rapporter physiquement un objet.",
          en: "Stress on wie-der- (separable, wiedergeholt): fetch an object back physically.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "holte",
        partizipII: "wiedergeholt",
        cefr: "B2",
        frequencyRank: 545,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "VI-deur-hô-leune",
          en: "VEE-der-hoh-len",
        },
        l1PhoneticsTip: {
          fr: "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable). Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
          en: "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split. Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Accent sur « wie-der- » (séparable, « wiedergeholt ») : uniquement au sens physique de retourner chercher un objet oublié.",
          en: "Prefix-stressed 'WIEder·holen' = physically 'fetch BACK' a forgotten item (separable, takes '-ge-').",
        },
        natural: {
          fr: "retourner chercher, rapporter un objet",
          en: "To fetch back physically",
        },
        literal: {
          fr: "wieder- (en retour) + ramener l'objet",
          en: "Fetch back to its origin",
        },
        spokenRegisterNote: {
          fr: "Séparable uniquement au sens concret physique : Er hat den Ball wiedergeholt.",
          en: "Separable only for physical retrieval: Er hat den Ball wiedergeholt.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich hole meinen vergessenen Schirm aus dem Café wieder.",
            v2Token: "hole",
            closingToken: "wieder",
            natural: {
              fr: "Je retourne chercher mon parapluie oublié au café.",
              en: "I am going back to retrieve my forgotten umbrella from the cafe.",
            },
            literal: {
              fr: "Je cherche mon parapluie hors du café en-retour [wieder].",
              en: "I fetch my umbrella from the cafe back.",
            },
          },
          perfekt: {
            germanPlain: "Der Hund hat den Ball sofort aus dem Wasser wiedergeholt.",
            v2Token: "hat",
            closingToken: "wiedergeholt",
            natural: {
              fr: "Le chien a aussitôt rapporté la balle hors de l'eau.",
              en: "The dog fetched the ball right back out of the water.",
            },
            literal: {
              fr: "Le chien a la balle rapportée [wieder-ge-holt].",
              en: "The dog has fetched-back the ball.",
            },
          },
          nebensatz: {
            germanPlain: "Warte hier, während ich meinen Schlüssel wiederhole.",
            v2Token: "während",
            closingToken: "wiederhole",
            natural: {
              fr: "Attends ici pendant que je retourne chercher ma clé.",
              en: "Wait here while I go retrieve my key.",
            },
            literal: {
              fr: "Pendant que je ma clé rapporte [wiederhole].",
              en: "While I fetch-back my key.",
            },
          },
        },
      },
      {
        id: "lex_v_wiederholen_insep_01",
        rootId: "root_v_holen",
        prefixId: "pfx_wieder_dual",
        prefix: "wieder-",
        verb: "wiederholen",
        syllables: "wie·der·ho·len",
        syllablesWithLength: "wīe·der·hō·len",
        stressedSyllableIndex: 2,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_wiederholen_sep_01",
        stressVariantNote: {
          fr: "Accent sur -ho- (inséparable, wiederholt) : répéter une phrase ou réviser.",
          en: "Stress on -ho- (inseparable, wiederholt): repeat a sentence or review.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "holte",
        partizipII: "wiederholt",
        cefr: "A1",
        frequencyRank: 115,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "vi-deur-HÔ-leune",
          en: "vee-der-HOH-len",
        },
        l1PhoneticsTip: {
          fr: "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ». Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
          en: "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD'). Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Accent sur « -ho- » (inséparable, « wiederholt » sans -ge-) : répéter une phrase à voix haute ou réviser avant un examen.",
          en: "Stem-stressed 'wieder·HOlen' = 'repeat / review' verbally (inseparable, zero '-ge-': 'Können Sie das bitte wiederholen?').",
        },
        natural: {
          fr: "répéter, réviser",
          en: "To repeat / review",
        },
        literal: {
          fr: "wieder- (de nouveau) + refaire ou redire",
          en: "Say or practice again",
        },
        spokenRegisterNote: {
          fr: "Phrase de survie n° 1 : Können Sie das bitte wiederholen? (Participe sans -ge- : wiederholt).",
          en: "Top survival phrase: Können Sie das bitte wiederholen? (No -ge-: wiederholt).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Können Sie den letzten Satz bitte langsam wiederholen?",
            v2Token: "Können",
            closingToken: "wiederholen",
            natural: {
              fr: "Pouvez-vous répéter lentement la dernière phrase, s'il vous plaît ?",
              en: "Could you please repeat the last sentence slowly?",
            },
            literal: {
              fr: "Pouvez-vous la dernière phrase lentement répéter [wiederholen] ?",
              en: "Can you the last sentence slowly repeat?",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die schwierigen Verben heute Morgen wiederholt.",
            v2Token: "habe",
            closingToken: "wiederholt",
            natural: {
              fr: "J'ai révisé les verbes difficiles ce matin.",
              en: "I reviewed the difficult verbs this morning.",
            },
            literal: {
              fr: "J'ai les verbes révisé [wiederholt, sans ge-].",
              en: "I have reviewed the verbs (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Es hilft enorm, wenn man neue Wörter laut wiederholt.",
            v2Token: "wenn",
            closingToken: "wiederholt",
            natural: {
              fr: "Cela aide énormément de répéter les nouveaux mots à voix haute.",
              en: "It helps tremendously when you repeat new words aloud.",
            },
            literal: {
              fr: "Quand on de nouveaux mots à voix haute répète [wiederholt].",
              en: "When one new words aloud repeats.",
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
    syllablesWithLength: "bīe·ten",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Verbe fort (« bieten / bot / geboten ») pour « offrir / proposer », très courant sous la forme « anbieten » (offrir un café, un poste ou un service).",
      en: "Direct Germanic cognate: 'bid' (as in 'bid at an auction' or 'offer': German -t- = English -d-, 'bieten / bot / geboten').",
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
      fr: "S'emploie au Perfekt à l'oral : « Die Firma hat mir einen Vertrag angeboten » (« L'entreprise m'a offert un contrat »).",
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
        syllablesWithLength: "an·bīe·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "bot",
        partizipII: "angeboten",
        cefr: "A2",
        frequencyRank: 98,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-bi-tène",
          en: "AHN-bee-ten",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2. Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Direct Germanic cognate: 'bid' (as in 'bid at an auction' or 'offer': German -t- = English -d-, 'bieten / bot / geboten'). Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "offrir, proposer",
          en: "To offer / provide",
        },
        literal: {
          fr: "an- (contact / mise en marche) + tendre une offre",
          en: "To offer towards",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angeboten »).",
          en: "Offering help or food uses Perfekt (Present Perfect): 'Er hat mir Hilfe angeboten' ('He offered me help').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bietet ihm einen Kaffee an.",
            v2Token: "bietet",
            closingToken: "an",
            natural: {
              fr: "Il lui propose un café.",
              en: "He offers him a coffee.",
            },
            literal: {
              fr: "Il offre à-lui un café au-contact [an].",
              en: "He offers to-him a coffee at.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat Hilfe angeboten.",
            v2Token: "hat",
            closingToken: "angeboten",
            natural: {
              fr: "Elle a proposé son aide.",
              en: "She offered help.",
            },
            literal: {
              fr: "Elle a de l'aide proposée [an-ge-boten].",
              en: "She has help at-offered.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du deine Hilfe anbietest.",
            v2Token: "anbietest",
            closingToken: "",
            natural: {
              fr: "C'est gentil que tu proposes ton aide.",
              en: "Good that you are offering your help.",
            },
            literal: {
              fr: "Bien que tu ton aide proposes [anbietest].",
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
        syllablesWithLength: "ver·bīe·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "bot",
        partizipII: "verboten",
        cefr: "A2",
        frequencyRank: 204,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-BI-tène",
          en: "fehr-BEE-ten",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart. Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'bid' (as in 'bid at an auction' or 'offer': German -t- = English -d-, 'bieten / bot / geboten'). Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "interdire",
          en: "To forbid / ban",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + tendre une offre",
          en: "To offer away into ban",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verboten »).",
          en: "Forbidding actions uses Perfekt (Present Perfect): 'Der Arzt hat das Rauchen verboten' ('The doctor forbade smoking').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Gesetz verbietet das Parken.",
            v2Token: "verbietet",
            closingToken: "",
            natural: {
              fr: "La loi interdit le stationnement.",
              en: "The law prohibits parking.",
            },
            literal: {
              fr: "La loi interdit [verbietet] le stationnement.",
              en: "The law forbids the parking.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das verboten.",
            v2Token: "hat",
            closingToken: "verboten",
            natural: {
              fr: "Il a interdit cela.",
              en: "He forbade that.",
            },
            literal: {
              fr: "Il a cela interdit [verboten, sans ge-].",
              en: "He has that forbidden.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass man das verbietet.",
            v2Token: "verbietet",
            closingToken: "",
            natural: {
              fr: "Je sais que cela est interdit.",
              en: "I know that that is prohibited.",
            },
            literal: {
              fr: "Je sais qu'on cela interdit [verbietet].",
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
    syllablesWithLength: "for·dern",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec).",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Distinction visuelle majeure : « fordern » (sans tréma) = exiger / réclamer ; « fördern » (avec ö) = subventionner / promouvoir.",
      en: "Germanic cognate: 'further'. Watch the umlaut split: 'fordern' (plain o) = demand/require, whereas 'fördern' (with ö) = promote/subsidize.",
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
      fr: "Fréquent en finance et administration : « Das Amt hat einen Nachweis angefordert » (« Le bureau a réclamé une pièce justificative »).",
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
        syllablesWithLength: "an·for·dern",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "forderte",
        partizipII: "angefordert",
        cefr: "B2",
        frequencyRank: 318,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-for-dairne",
          en: "AHN-for-dern",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Très courant en audit et au Bürgeramt : « Unterlagen anfordern » = demander officiellement l'envoi de pièces justificatives.",
          en: "Standard professional/audit verb for formally requisitioning documents or records ('Belege anfordern').",
        },
        natural: {
          fr: "réclamer officiellement (une pièce)",
          en: "To request (documents/files)",
        },
        literal: {
          fr: "an- (contact / mise en marche) + demander formellement",
          en: "To demand towards oneself",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angefordert »).",
          en: 'Requesting documents uses Perfekt: "Ich habe die Unterlagen angefordert" ("I requested the documents").',
        },
        falseFriendAlert: {
          fr: "Sans tréma : « anfordern » = réclamer un document ; « fördern » (avec ö) = subventionner ou encourager.",
          en: "No umlaut: 'anfordern' = request/requisition; 'fördern' (with ö) = fund/promote.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Firma fordert die Berichte an.",
            v2Token: "fordert",
            closingToken: "an",
            natural: {
              fr: "L'entreprise réclame les rapports.",
              en: "The company requests the reports.",
            },
            literal: {
              fr: "La firme exige les rapports vers-elle [an].",
              en: "The company demands the reports towards.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Formular angefordert.",
            v2Token: "habe",
            closingToken: "angefordert",
            natural: {
              fr: "J'ai demandé officiellement le formulaire.",
              en: "I requested the form.",
            },
            literal: {
              fr: "J'ai le formulaire réclamé [an-ge-fordert].",
              en: "I have the form towards-demanded.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du die Dokumente anforderst.",
            v2Token: "anforderst",
            closingToken: "",
            natural: {
              fr: "C'est bien que tu demandes les pièces justificatives.",
              en: "Good that you are requesting the documents.",
            },
            literal: {
              fr: "Bien que tu les documents réclames [anforderst].",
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
        syllablesWithLength: "er·for·dern",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "forderte",
        partizipII: "erfordert",
        cefr: "B2",
        frequencyRank: 224,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-FOR-dairne",
          en: "ehr-FOR-dern",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec).",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Germanic cognate: 'further'.",
        },
        natural: {
          fr: "exiger, requérir",
          en: "To require / call for",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + demander formellement",
          en: "To require out as prerequisite",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « erfordert »).",
          en: 'Necessity is spoken in Präsens: "Das erfordert viel Geduld" ("That requires a lot of patience").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Diese Arbeit erfordert viel Konzentration.",
            v2Token: "erfordert",
            closingToken: "",
            natural: {
              fr: "Ce travail exige une grande concentration.",
              en: "This work requires high concentration.",
            },
            literal: {
              fr: "Ce travail requiert [erfordert] beaucoup de concentration.",
              en: "This work requires much concentration.",
            },
          },
          perfekt: {
            germanPlain: "Das Projekt hat viel Mut erfordert.",
            v2Token: "hat",
            closingToken: "erfordert",
            natural: {
              fr: "Le projet a demandé beaucoup de courage.",
              en: "The project required a lot of courage.",
            },
            literal: {
              fr: "Le projet a beaucoup de courage requis [erfordert, sans ge-].",
              en: "The project has much courage required.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass diese Aufgabe Zeit erfordert.",
            v2Token: "erfordert",
            closingToken: "",
            natural: {
              fr: "Je sais que cette tâche demande du temps.",
              en: "I know that this task requires time.",
            },
            literal: {
              fr: "Je sais que cette tâche du temps requiert [erfordert].",
              en: "I know that this task time requires.",
            },
          },
        },
      },
    ],
  },
];
