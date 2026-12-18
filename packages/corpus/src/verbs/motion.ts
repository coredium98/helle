import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_MOTION: VerbRoot[] = [
  {
    id: "root_v_gehen",
    categoryId: "cat_motion",
    root: "gehen",
    syllables: "ge·hen",
    syllablesWithLength: "gē·hen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Contraste québécois : « gehen » veut dire marcher à pied (ou fonctionner : « Ça marche ! » = « Es geht! »). Ne l'utilise jamais pour un voyage en auto ou en avion (« fahren / fliegen »).",
      en: "Germanic cognate: 'go'. Unlike American 'go to Berlin by train', German restricts literal 'gehen' to walking on foot (plus 'Wie geht es?' = 'How's it going?').",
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
      fr: "À l'oral, tout déplacement passé se dit au Perfekt avec « ist » : « Ich bin zu Fuß nach Hause gegangen » (« Je suis rentré à pied »).",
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
        syllablesWithLength: "aus·gē·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "in / mit",
        praeteritumRoot: "ging",
        partizipII: "ausgegangen",
        cefr: "A1",
        frequencyRank: 125,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-gué-ène",
          en: "OWS-gay-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Germanic cognate: 'go'. Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "sortir, s'éteindre",
          en: "To go out / turn off / extinguish",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + avancer à pied",
          en: "To go out",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « ausgegangen »).",
          en: "Going out socially in past uses Perfekt (Present Perfect): 'Wir sind gestern ausgegangen' ('We went out yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir gehen heute Abend mit Freunden aus.",
            v2Token: "gehen",
            closingToken: "aus",
            natural: {
              fr: "Nous sortons avec des amis ce soir.",
              en: "We are going out with friends tonight.",
            },
            literal: {
              fr: "Nous allons ce soir avec des amis dehors [aus].",
              en: "We go tonight with friends out.",
            },
          },
          perfekt: {
            germanPlain: "Plötzlich ist das Licht ausgegangen.",
            v2Token: "ist",
            closingToken: "ausgegangen",
            natural: {
              fr: "Soudain, la lumière s'est éteinte.",
              en: "Suddenly the light went out.",
            },
            literal: {
              fr: "Soudain est la lumière dehors-allée [aus-ge-gangen].",
              en: "Suddenly the light is out-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Freitags ist der Tag, an dem wir ausgehen.",
            v2Token: "ausgehen",
            closingToken: "",
            natural: {
              fr: "Le vendredi est le jour où nous sortons.",
              en: "Friday is the day when we go out.",
            },
            literal: {
              fr: "Vendredi est le jour auquel nous dehors-allons [ausgehen].",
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
        syllablesWithLength: "ver·gē·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "ist",
        valency: "intransitiv",
        praeteritumRoot: "ging",
        partizipII: "vergangen",
        cefr: "B1",
        frequencyRank: 274,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-GUÉ-ène",
          en: "fehr-GAY-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Germanic cognate: 'go'. Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "s'écouler (le temps)",
          en: "To pass / elapse (time)",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + avancer à pied",
          en: "To for-go / pass away",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « ist », participe « vergangen »).",
          en: "Idioms use Präsens (Present Tense) ('Die Zeit vergeht schnell' : 'Time passes quickly') while past elapsed time uses Perfekt (Present Perfect) ('Ein Jahr ist vergangen' : 'A year has passed').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Zeit vergeht im Urlaub wie im Flug.",
            v2Token: "vergeht",
            closingToken: "",
            natural: {
              fr: "Le temps file à toute vitesse en vacances.",
              en: "Time flies by on vacation.",
            },
            literal: {
              fr: "Le temps s'écoule [vergeht] en vacances comme en vol.",
              en: "The time for-goes in-the vacation like in-the flight.",
            },
          },
          perfekt: {
            germanPlain: "Seit dem Treffen ist ein Jahr vergangen.",
            v2Token: "ist",
            closingToken: "vergangen",
            natural: {
              fr: "Un an s'est écoulé depuis la rencontre.",
              en: "A year has passed since the meeting.",
            },
            literal: {
              fr: "Depuis la rencontre est un an écoulé [vergangen, sans ge-].",
              en: "Since the meeting is a year for-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Wir merken nicht, wie schnell Stunden vergehen.",
            v2Token: "vergehen",
            closingToken: "",
            natural: {
              fr: "Nous ne remarquons pas à quelle vitesse les heures passent.",
              en: "We don't notice how quickly hours pass.",
            },
            literal: {
              fr: "Nous remarquons pas combien vite les heures s'écoulent [vergehen].",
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
        syllablesWithLength: "an·gē·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat/ist",
        valency: "+ Akk",
        praeteritumRoot: "ging",
        partizipII: "angegangen",
        cefr: "A2",
        frequencyRank: 212,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-gué-ène",
          en: "AHN-gay-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Germanic cognate: 'go'.",
        },
        natural: {
          fr: "concerner, s'allumer",
          en: "To concern / turn on",
        },
        literal: {
          fr: "an- (contact / mise en marche) + avancer à pied",
          en: "To go at / touch upon",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat/ist », participe « angegangen »).",
          en: "The common idiom is overwhelmingly spoken in Präsens (Present Tense): 'Das geht dich nichts an' ('That is none of your business').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das geht dich überhaupt nichts an!",
            v2Token: "geht",
            closingToken: "an",
            natural: {
              fr: "Cela ne te regarde absolument pas !",
              en: "That is none of your business at all!",
            },
            literal: {
              fr: "Cela va toi absolument rien au-contact [an] !",
              en: "That goes you at-all nothing at!",
            },
          },
          perfekt: {
            germanPlain: "Das Straßenlicht ist endlich angegangen.",
            v2Token: "ist",
            closingToken: "angegangen",
            natural: {
              fr: "Le lampadaire s'est enfin allumé.",
              en: "The street light finally turned on.",
            },
            literal: {
              fr: "L'éclairage de rue est enfin en-marche-allé [an-ge-gangen].",
              en: "The street light is finally at-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Das ist etwas, das alle angeht.",
            v2Token: "angeht",
            closingToken: "",
            natural: {
              fr: "C'est un sujet qui concerne tout le monde.",
              en: "That is something that concerns everyone.",
            },
            literal: {
              fr: "C'est quelque chose qui tous touche [angeht].",
              en: "That is something that all at-goes.",
            },
          },
        },
      },
      {
        id: "lex_v_umgehen_sep_01",
        rootId: "root_v_gehen",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umgehen",
        syllables: "um·ge·hen",
        syllablesWithLength: "um·gē·hen",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umgehen_insep_01",
        stressVariantNote: {
          fr: "Accent sur um- (séparable, ist umgegangen) : gérer une situation ou traiter qqn.",
          en: "Stress on um- (separable, ist umgegangen): handle / deal with.",
        },
        auxiliary: "ist",
        valency: "mit + Dat",
        praeteritumRoot: "ging",
        partizipII: "umgegangen",
        cefr: "B2",
        frequencyRank: 220,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "OUM-gué-ène",
          en: "OOM-gay-en",
        },
        l1PhoneticsTip: {
          fr: "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable). Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
          en: "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split. Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Accent sur « um- » + « mit + Datif » + auxiliaire « ist » : gérer une situation délicate ou composer avec quelqu'un.",
          en: "Stressed 'UM·gehen mit + Dative' = 'deal with / handle' (separable, takes 'ist umgegangen').",
        },
        natural: {
          fr: "gérer, composer avec (mit + Dat)",
          en: "To deal with / handle",
        },
        literal: {
          fr: "um- (échange circulaire) + aller avec",
          en: "Go around with / handle",
        },
        spokenRegisterNote: {
          fr: "Séparable avec sein au Perfekt : Er ist ruhig mit der Kritik umgegangen.",
          en: "Separable with sein in Perfekt: Er ist ruhig mit der Kritik umgegangen.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie geht sehr souverän mit schwierigen Kunden um.",
            v2Token: "geht",
            closingToken: "um",
            natural: {
              fr: "Elle gère très sereinement les clients difficiles.",
              en: "She handles difficult clients with great poise.",
            },
            literal: {
              fr: "Elle va très sereinement avec des clients difficiles autour [um].",
              en: "She goes calmly with difficult clients around.",
            },
          },
          perfekt: {
            germanPlain: "Das Team ist professionell mit dem Druck umgegangen.",
            v2Token: "ist",
            closingToken: "umgegangen",
            natural: {
              fr: "L'équipe a géré la pression de façon professionnelle.",
              en: "The team dealt with the pressure professionally.",
            },
            literal: {
              fr: "L'équipe est avec la pression gérée [um-ge-gangen].",
              en: "The team is with the pressure around-gone.",
            },
          },
          nebensatz: {
            germanPlain: "Man merkt, wie gut er mit Zahlen umgeht.",
            v2Token: "wie",
            closingToken: "umgeht",
            natural: {
              fr: "On remarque à quel point il manie bien les chiffres.",
              en: "You can tell how well he handles numbers.",
            },
            literal: {
              fr: "On remarque combien bien il avec les chiffres manie [umgeht].",
              en: "One notices how well he with numbers deals.",
            },
          },
        },
      },
      {
        id: "lex_v_umgehen_insep_01",
        rootId: "root_v_gehen",
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umgehen",
        syllables: "um·ge·hen",
        syllablesWithLength: "um·gē·hen",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umgehen_sep_01",
        stressVariantNote: {
          fr: "Accent sur -ge- (inséparable, hat umgangen) : contourner une règle ou un obstacle.",
          en: "Stress on -ge- (inseparable, hat umgangen): circumvent / bypass a rule.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "ging",
        partizipII: "umgangen",
        cefr: "C1",
        frequencyRank: 430,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: {
          fr: "oum-GUÉ-ène",
          en: "oom-GAY-en",
        },
        l1PhoneticsTip: {
          fr: "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ». Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
          en: "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD'). Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Accent sur « -ge- » + Accusatif direct + auxiliaire « hat » : contourner un règlement ou un contrôle (« hat die Regel umgangen »).",
          en: "Unstressed 'um·GEhen + Accusative' = 'circumvent / bypass' (welded monobloc, takes 'hat umgangen' with zero '-ge-').",
        },
        natural: {
          fr: "contourner (une règle, un problème)",
          en: "To circumvent / bypass",
        },
        literal: {
          fr: "um- (autour) + marcher autour pour éviter",
          en: "Walk around to evade",
        },
        spokenRegisterNote: {
          fr: "Inséparable avec haben et sans -ge- : Er hat die Vorschrift umgangen.",
          en: "Inseparable with haben and no -ge-: Er hat die Vorschrift umgangen.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Man darf diese Sicherheitskontrolle niemals umgehen.",
            v2Token: "darf",
            closingToken: "umgehen",
            natural: {
              fr: "On ne doit jamais contourner ce contrôle de sécurité.",
              en: "One must never bypass this security control.",
            },
            literal: {
              fr: "On ne peut ce contrôle jamais contourner [umgehen].",
              en: "One may this control never circumvent.",
            },
          },
          perfekt: {
            germanPlain: "Der Anbieter hat das Verbot geschickt umgangen.",
            v2Token: "hat",
            closingToken: "umgangen",
            natural: {
              fr: "Le fournisseur a habilement contourné l'interdiction.",
              en: "The vendor cleverly circumvented the prohibition.",
            },
            literal: {
              fr: "Le fournisseur a l'interdiction contourné [umgangen, sans ge-].",
              en: "The vendor has the ban circumvented.",
            },
          },
          nebensatz: {
            germanPlain: "Der Prüfer fragt, warum die Firma die Regel umging.",
            v2Token: "warum",
            closingToken: "umging",
            natural: {
              fr: "L'auditeur demande pourquoi l'entreprise a contourné la règle.",
              en: "The auditor asks why the company bypassed the rule.",
            },
            literal: {
              fr: "L'auditeur demande pourquoi la firme la règle contourna [umging].",
              en: "The auditor asks why the firm the rule bypassed.",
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
    syllablesWithLength: "kom·men",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Contraste québécois : au lieu d'employer « avoir » ou des verbes latins distincts (arriver, revenir, accompagner), l'allemand conjugue « kommen » avec « sein » (« ich bin gekommen » = je suis venu) et y greffe une brique spatiale.",
      en: "Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Watch Perfekt auxiliary: German says 'ich bin gekommen' ('I am come'), never 'have'.",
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
      fr: "À l'oral à Berlin, on utilise toujours le Perfekt avec l'auxiliaire « ist » : « Er ist pünktlich gekommen » (« Il est arrivé à l'heure »).",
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
        syllablesWithLength: "an·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "in/an + Dat",
        praeteritumRoot: "kam",
        partizipII: "angekommen",
        cefr: "A1",
        frequencyRank: 42,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-kom-mène",
          en: "AHN-kom-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Piège de cas : « arriver à Berlin / à la gare » est perçu comme un point d'ancrage statique (Wo -> Datif : « am Bahnhof ankommen », « in der Stadt ankommen ») et prend « ist » au Perfekt !",
          en: "Arrive at destination ('ist angekommen'). Watch two expressions: 'ankommen in/am + Dative' = arrive at; 'Es kommt darauf an' = 'It depends'!",
        },
        natural: {
          fr: "arriver à destination",
          en: "To arrive",
        },
        literal: {
          fr: "an- (contact / mise en marche) + se déplacer vers ici",
          en: "To come at [destination]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « angekommen »).",
          en: "Native speakers use Perfekt (Present Perfect) ~90% of the time in conversation: 'Der Zug ist angekommen' ('The train arrived / has arrived') rather than 'Der Zug kam an' ('The train arrived').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Zug kommt um 8 Uhr in Berlin an.",
            v2Token: "kommt",
            closingToken: "an",
            natural: {
              fr: "Le train arrive à Berlin à 8 h.",
              en: "The train arrives in Berlin at 8 o'clock.",
            },
            literal: {
              fr: "Le train vient à 8 h dans Berlin au-contact [an].",
              en: "The train comes at 8 o'clock in Berlin at [destination].",
            },
          },
          perfekt: {
            germanPlain: "Der Zug ist pünktlich in Berlin angekommen.",
            v2Token: "ist",
            closingToken: "angekommen",
            natural: {
              fr: "Le train est arrivé à l'heure à Berlin.",
              en: "The train arrived in Berlin on time.",
            },
            literal: {
              fr: "Le train est ponctuellement à Berlin au-contact-venu [an-ge-kommen].",
              en: "The train is on time in Berlin at-come [arrived].",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass der Zug um 8 Uhr ankommt.",
            v2Token: "ankommt",
            closingToken: "",
            natural: {
              fr: "Je sais que le train arrive à 8 h.",
              en: "I know that the train arrives at 8 o'clock.",
            },
            literal: {
              fr: "Je sais que le train à 8 h au-contact-vient [ankommt].",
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
        syllablesWithLength: "ab·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "von + Dat",
        praeteritumRoot: "kam",
        partizipII: "abgekommen",
        cefr: "B2",
        frequencyRank: 520,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-kom-mène",
          en: "AHP-kom-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "dévier, s'écarter du sujet",
          en: "To deviate / stray off course",
        },
        literal: {
          fr: "ab- (détachement / retrait) + se déplacer vers ici",
          en: "To come off [path]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « abgekommen »).",
          en: "In spoken German, Perfekt (Present Perfect) is used to describe completed events: 'Das Auto ist abgekommen' ('The car strayed off / ran off').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Auto kommt von der Straße ab.",
            v2Token: "kommt",
            closingToken: "ab",
            natural: {
              fr: "La voiture sort de la route.",
              en: "The car strays off the road.",
            },
            literal: {
              fr: "La voiture vient hors de la route à-l'écart [ab].",
              en: "The car comes off the road off.",
            },
          },
          perfekt: {
            germanPlain: "Das Fahrzeug ist vom Weg abgekommen.",
            v2Token: "ist",
            closingToken: "abgekommen",
            natural: {
              fr: "Le véhicule a dévié du chemin.",
              en: "The vehicle strayed from the path.",
            },
            literal: {
              fr: "Le véhicule est du chemin à-l'écart-venu [ab-ge-kommen].",
              en: "The vehicle is off the path off-come.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gefährlich, wenn man vom Weg abkommt.",
            v2Token: "abkommt",
            closingToken: "",
            natural: {
              fr: "C'est dangereux quand on s'écarte du chemin.",
              en: "It is dangerous when one strays from the path.",
            },
            literal: {
              fr: "C'est dangereux quand on du chemin à-l'écart-vient [abkommt].",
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
        syllablesWithLength: "mit·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "mit + Dat",
        praeteritumRoot: "kam",
        partizipII: "mitgekommen",
        cefr: "A1",
        frequencyRank: 88,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-kom-mène",
          en: "MIT-kom-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ». Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "venir avec, accompagner",
          en: "To come along / accompany",
        },
        literal: {
          fr: "mit- (avec / conjointement) + se déplacer vers ici",
          en: "To come with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « ist », participe « mitgekommen »).",
          en: "Extremely common in Präsens (Present Tense) invitations ('Kommst du mit?' : 'Are you coming along?') and Perfekt (Present Perfect) for completed actions ('Er ist mitgekommen' : 'He came along').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Lukas kommt heute Abend ins Kino mit.",
            v2Token: "kommt",
            closingToken: "mit",
            natural: {
              fr: "Lukas nous accompagne au cinéma ce soir.",
              en: "Lukas is coming along to the cinema tonight.",
            },
            literal: {
              fr: "Lukas vient ce soir au cinéma avec [mit].",
              en: "Lukas comes tonight into the cinema with.",
            },
          },
          perfekt: {
            germanPlain: "Lukas ist gestern gerne mitgekommen.",
            v2Token: "ist",
            closingToken: "mitgekommen",
            natural: {
              fr: "Lukas est volontiers venu avec nous hier.",
              en: "Lukas was happy to come along yesterday.",
            },
            literal: {
              fr: "Lukas est hier volontiers avec-venu [mit-ge-kommen].",
              en: "Lukas is yesterday gladly with-come.",
            },
          },
          nebensatz: {
            germanPlain: "Frag ihn, ob er ins Kino mitkommt.",
            v2Token: "mitkommt",
            closingToken: "",
            natural: {
              fr: "Demande-lui s'il vient avec nous au cinéma.",
              en: "Ask him if he is coming along to the cinema.",
            },
            literal: {
              fr: "Demande-lui s'il au cinéma avec-vient [mitkommt].",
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
        syllables: "zu·rück·kom·men",
        syllablesWithLength: "zu·rück·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "nach / aus",
        praeteritumRoot: "kam",
        partizipII: "zurückgekommen",
        cefr: "A1",
        frequencyRank: 94,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "tsou-RUKE-kom-mène",
          en: "tsoo-RUEK-kom-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « zurück- » (retour au point d'origine, équivalent du « re- » français mais détaché en fin de phrase !). Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'zurück-' <-> English phrasal 'back' (come back, drive back; splits cleanly in V2). Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "revenir",
          en: "To return / come back",
        },
        literal: {
          fr: "zurück- (retour en arrière) + se déplacer vers ici",
          en: "To come back",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « zurückgekommen »).",
          en: "Native speakers prefer Perfekt (Present Perfect) in daily conversation: 'Er ist gestern zurückgekommen' ('He returned yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wann kommst du aus dem Urlaub zurück?",
            v2Token: "kommst",
            closingToken: "zurück",
            natural: {
              fr: "Quand reviens-tu de vacances ?",
              en: "When are you returning from vacation?",
            },
            literal: {
              fr: "Quand viens-tu hors des vacances en-retour [zurück] ?",
              en: "When come you out of the vacation back?",
            },
          },
          perfekt: {
            germanPlain: "Er ist gestern späten Abend zurückgekommen.",
            v2Token: "ist",
            closingToken: "zurückgekommen",
            natural: {
              fr: "Il est rentré tard hier soir.",
              en: "He returned late yesterday evening.",
            },
            literal: {
              fr: "Il est hier tard soir en-retour-venu [zurück-ge-kommen].",
              en: "He is yesterday late evening back-come.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, wenn du bald zurückkommst.",
            v2Token: "zurückkommst",
            closingToken: "",
            natural: {
              fr: "Je me réjouis que tu reviennes bientôt.",
              en: "I will be happy when you return soon.",
            },
            literal: {
              fr: "Je me réjouis quand tu bientôt en-retour-viens [zurückkommst].",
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
        syllablesWithLength: "aus·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "mit + Dat",
        praeteritumRoot: "kam",
        partizipII: "ausgekommen",
        cefr: "B1",
        frequencyRank: 295,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "OUSS-kom-mène",
          en: "OWS-kom-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "s'en sortir, bien s'entendre",
          en: "To get along / manage with",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + se déplacer vers ici",
          en: "To come out [with/manage]",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « ist », participe « ausgekommen »).",
          en: "Most commonly spoken in Präsens (Present Tense) to state current living states: 'Er kommt gut mit dem Geld aus' ('He gets by well with the money').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er kommt mit seinem Budget gut aus.",
            v2Token: "kommt",
            closingToken: "aus",
            natural: {
              fr: "Il s'en sort bien avec son budget.",
              en: "He manages well on his budget.",
            },
            literal: {
              fr: "Il vient avec son budget bien jusqu'au-bout [aus].",
              en: "He comes with his budget well out.",
            },
          },
          perfekt: {
            germanPlain: "Sie sind immer gut miteinander ausgekommen.",
            v2Token: "sind",
            closingToken: "ausgekommen",
            natural: {
              fr: "Ils se sont toujours bien entendus.",
              en: "They always got along well with each other.",
            },
            literal: {
              fr: "Ils sont toujours bien l'un-avec-l'autre dehors-venus [aus-ge-kommen].",
              en: "They are always well with-one-another out-come.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist wichtig, dass man gut miteinander auskommt.",
            v2Token: "auskommt",
            closingToken: "",
            natural: {
              fr: "Il est important que l'on s'entende bien.",
              en: "It is important that people get along well with each other.",
            },
            literal: {
              fr: "Il est important qu'on bien ensemble dehors-vienne [auskommt].",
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
        syllablesWithLength: "be·kom·men",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "kam",
        partizipII: "bekommen",
        cefr: "A1",
        frequencyRank: 28,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-kom-mène",
          en: "be-KOM-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Racine « kommen » + « be- » transitif : quelque chose « vient jusqu'à toi », d'où « recevoir / obtenir » (à l'oral berlinois on entend aussi très souvent « kriegen »).",
          en: "Think of English 'come by' something ('How did you come by tickets?'), NEVER 'become'! 'To become' in German is 'werden'.",
        },
        natural: {
          fr: "recevoir, obtenir",
          en: "To receive / get",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + se déplacer vers ici",
          en: "To come-by / receive",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « bekommen »).",
          en: "In conversational German, past receiving is Perfekt (Present Perfect): 'Ich habe ein Paket bekommen' ('I received a package').",
        },
        falseFriendAlert: {
          en: "Major US English false friend: 'bekommen' means 'to get / receive', NEVER 'to become' (= werden).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bekommt morgen einen wichtigen Brief.",
            v2Token: "bekommt",
            closingToken: "",
            natural: {
              fr: "Il reçoit demain une lettre importante.",
              en: "He will receive an important letter tomorrow.",
            },
            literal: {
              fr: "Il reçoit [cible directe be-] demain une lettre importante.",
              en: "He receives tomorrow an important letter.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe eine tolle Nachricht bekommen.",
            v2Token: "habe",
            closingToken: "bekommen",
            natural: {
              fr: "J'ai reçu une excellente nouvelle.",
              en: "I received great news.",
            },
            literal: {
              fr: "J'ai une superbe nouvelle reçu [bekommen, sans ge-].",
              en: "I have a great message received.",
            },
          },
          nebensatz: {
            germanPlain: "Er freut sich, weil er ein Geschenk bekommt.",
            v2Token: "bekommt",
            closingToken: "",
            natural: {
              fr: "Il est content parce qu'il reçoit un cadeau.",
              en: "He is happy because he is getting a gift.",
            },
            literal: {
              fr: "Il se réjouit parce qu'il un cadeau reçoit [bekommt].",
              en: "He rejoices himself because he a gift receives.",
            },
          },
        },
      },
      {
        id: "lex_v_vorkommen_01",
        rootId: "root_v_kommen",
        prefixId: "pfx_vor_sep",
        prefix: "vor-",
        verb: "vorkommen",
        syllables: "vor·kom·men",
        syllablesWithLength: "vōr·kom·men",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "+ Dat",
        praeteritumRoot: "kam",
        partizipII: "vorgekommen",
        cefr: "B1",
        frequencyRank: 178,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "FOR-kom-mène",
          en: "FOHR-kom-men",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Brique séparable « vor- » (devant un public ou d'avance) : accentuée sur « vor- » et détachable en V2. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'vor-' <-> English 'forward / ahead / pre-' (present before others or plan ahead; splits in V2). Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "se produire, sembler",
          en: "To happen / seem to someone",
        },
        literal: {
          fr: "vor- (devant / à l'avance) + se déplacer vers ici",
          en: "To come forward / occur",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « ist », participe « vorgekommen »).",
          en: "Used in Präsens (Present Tense) for impressions ('Das kommt mir bekannt vor' : 'That seems familiar to me') and Perfekt (Present Perfect) for past occurrences ('Das ist vorgekommen' : 'That occurred / happened').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das kommt mir sehr bekannt vor.",
            v2Token: "kommt",
            closingToken: "vor",
            natural: {
              fr: "Cela me semble très familier.",
              en: "That seems very familiar to me.",
            },
            literal: {
              fr: "Cela vient à-moi très connu devant [vor].",
              en: "That comes to-me very known forward.",
            },
          },
          perfekt: {
            germanPlain: "So etwas ist noch nie vorgekommen.",
            v2Token: "ist",
            closingToken: "vorgekommen",
            natural: {
              fr: "Une telle chose ne s'est encore jamais produite.",
              en: "Such a thing has never happened before.",
            },
            literal: {
              fr: "Pareille chose n'est encore jamais devant-venue [vor-ge-kommen].",
              en: "Such a thing is yet never forward-come.",
            },
          },
          nebensatz: {
            germanPlain: "Es kann sein, dass Fehler vorkommen.",
            v2Token: "vorkommen",
            closingToken: "",
            natural: {
              fr: "Il se peut que des erreurs surviennent.",
              en: "It is possible that mistakes occur.",
            },
            literal: {
              fr: "Il peut être que des erreurs devant-viennent [vorkommen].",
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
    syllablesWithLength: "fāh·ren",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Contraste québécois : au Québec on dit « aller à Québec » peu importe le transport ; l'allemand réserve « gehen » à la marche et exige « fahren » dès qu'il y a des roues ou des rails, avec l'auxiliaire « sein » (« ich bin gefahren »).",
      en: "Germanic cognate: 'fare' (as in wayfarer, airfare, thoroughfare). Single present 'ich fahre' covers both 'I drive/ride' and 'I am driving'; Perfekt takes 'ist' ('ich bin gefahren').",
    },
    natural: {
      fr: "rouler, aller en auto, train ou métro",
      en: "To drive / travel by vehicle",
    },
    literal: {
      fr: "se déplacer sur roues ou rails",
      en: "To move with a vehicle / drive",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Au passé parlé, on emploie le Perfekt avec « ist » : « Wir sind mit der U-Bahn gefahren » (« On y est allés en métro »).",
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
        syllablesWithLength: "ab·fāh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "von + Dat",
        praeteritumRoot: "fuhr",
        partizipII: "abgefahren",
        cefr: "A1",
        frequencyRank: 105,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-far-ène",
          en: "AHP-fah-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Contraste québécois : s'emploie pour le départ d'un train, d'un autobus ou d'une auto (avec l'auxiliaire « ist » : « Der Bus ist gerade abgefahren »).",
          en: "Phrasal match: 'drive/pull off' (depart by vehicle or train; takes 'ist' in Perfekt: 'Der Zug ist abgefahren').",
        },
        natural: {
          fr: "partir (train, autobus, métro)",
          en: "To depart / leave",
        },
        literal: {
          fr: "ab- (détachement / retrait) + se déplacer sur roues ou rails",
          en: "To drive off / depart",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « abgefahren »).",
          en: "Past departures use Perfekt (Present Perfect): 'Der Zug ist abgefahren' ('The train departed / left').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der ICE fährt pünktlich um 09:15 Uhr ab.",
            v2Token: "fährt",
            closingToken: "ab",
            natural: {
              fr: "L'ICE part à l'heure à 9 h 15.",
              en: "The train departs on time at 09:15.",
            },
            literal: {
              fr: "L'ICE roule ponctuellement à 09:15 au-départ [ab].",
              en: "The ICE train drives on-time at 09:15 off.",
            },
          },
          perfekt: {
            germanPlain: "Der Bus ist vor fünf Minuten abgefahren.",
            v2Token: "ist",
            closingToken: "abgefahren",
            natural: {
              fr: "Le bus est parti il y a cinq minutes.",
              en: "The bus departed five minutes ago.",
            },
            literal: {
              fr: "Le bus est il y a cinq minutes au-départ-roulé [ab-ge-fahren].",
              en: "The bus is ago five minutes off-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Beeil dich, bevor der Zug abfährt!",
            v2Token: "abfährt",
            closingToken: "",
            natural: {
              fr: "Dépêche-toi avant que le train ne parte !",
              en: "Hurry up before the train departs!",
            },
            literal: {
              fr: "Hâte-toi avant que le train au-départ-roule [abfährt] !",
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
        syllablesWithLength: "lōs·fāh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "intransitiv",
        praeteritumRoot: "fuhr",
        partizipII: "losgefahren",
        cefr: "A2",
        frequencyRank: 230,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "LOSS-far-ène",
          en: "LOHS-fah-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « los- » (déclenchement / départ immédiat : « Es geht los! » = « C'est parti ! »). Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'los-' <-> English 'off / get going' (signals the sudden start of motion). Germanic cognate: 'fare' (as in wayfarer, airfare, thoroughfare). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "démarrer, prendre la route",
          en: "To start driving / set off",
        },
        literal: {
          fr: "los- (départ brusque / élan) + se déplacer sur roues ou rails",
          en: "To drive loose / set off",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « losgefahren »).",
          en: "Setting off in a car is spoken in Perfekt (Present Perfect): 'Wir sind losgefahren' ('We set off / drove off').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir fahren jetzt sofort mit dem Auto los.",
            v2Token: "fahren",
            closingToken: "los",
            natural: {
              fr: "Nous démarrons tout de suite en voiture.",
              en: "We are setting off in the car right now.",
            },
            literal: {
              fr: "Nous roulons maintenant aussitôt avec l'auto en-élan [los].",
              en: "We drive now immediately with the car loose.",
            },
          },
          perfekt: {
            germanPlain: "Sie sind schon früh am Morgen losgefahren.",
            v2Token: "sind",
            closingToken: "losgefahren",
            natural: {
              fr: "Ils ont pris la route tôt ce matin.",
              en: "They set off early in the morning.",
            },
            literal: {
              fr: "Ils sont déjà tôt au matin en-élan-roulés [los-ge-fahren].",
              en: "They are already early in-the morning loose-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Ruf mich an, wenn du losfährst.",
            v2Token: "losfährst",
            closingToken: "",
            natural: {
              fr: "Appelle-moi quand tu démarres.",
              en: "Call me when you start driving.",
            },
            literal: {
              fr: "Appelle-moi quand tu en-élan-roules [losfährst].",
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
        syllablesWithLength: "er·fāh·ren",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fuhr",
        partizipII: "erfahren",
        cefr: "B1",
        frequencyRank: 142,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-FAR-ène",
          en: "ehr-FAH-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Germanic cognate: 'fare' (as in wayfarer, airfare, thoroughfare).",
        },
        natural: {
          fr: "apprendre une nouvelle, découvrir",
          en: "To learn / find out / experience",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + se déplacer sur roues ou rails",
          en: "To out-drive / acquire by experience",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « erfahren »).",
          en: "Finding out news in spoken German uses Perfekt (Present Perfect): 'Ich habe es gestern erfahren' ('I found out about it yesterday').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich erfahre heute das Ergebnis der Prüfung.",
            v2Token: "erfahre",
            closingToken: "",
            natural: {
              fr: "J'apprends aujourd'hui le résultat de l'examen.",
              en: "I will find out the exam result today.",
            },
            literal: {
              fr: "Je découvre [er-] aujourd'hui le résultat de l'examen.",
              en: "I experience today the result of-the exam.",
            },
          },
          perfekt: {
            germanPlain: "Er hat erst gestern die Wahrheit erfahren.",
            v2Token: "hat",
            closingToken: "erfahren",
            natural: {
              fr: "Il n'a appris la vérité qu'hier.",
              en: "He only learned the truth yesterday.",
            },
            literal: {
              fr: "Il a seulement hier la vérité appris [erfahren, sans ge-].",
              en: "He has only yesterday the truth experienced.",
            },
          },
          nebensatz: {
            germanPlain: "Sobald ich mehr erfahre, gebe ich Bescheid.",
            v2Token: "erfahre",
            closingToken: "",
            natural: {
              fr: "Dès que j'en apprends davantage, je fais signe.",
              en: "As soon as I find out more, I will let you know.",
            },
            literal: {
              fr: "Dès que je plus apprends [erfahre], donne-je avis.",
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
        syllables: "zu·rück·fah·ren",
        syllablesWithLength: "zu·rück·fāh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "nach + Dat",
        praeteritumRoot: "fuhr",
        partizipII: "zurückgefahren",
        cefr: "A2",
        frequencyRank: 265,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "tsou-RUKE-far-ène",
          en: "tsoo-RUEK-fah-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « zurück- » (retour au point d'origine, équivalent du « re- » français mais détaché en fin de phrase !). Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'zurück-' <-> English phrasal 'back' (come back, drive back; splits cleanly in V2). Germanic cognate: 'fare' (as in wayfarer, airfare, thoroughfare). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "rentrer en véhicule",
          en: "To drive back / return by vehicle",
        },
        literal: {
          fr: "zurück- (retour en arrière) + se déplacer sur roues ou rails",
          en: "To drive back",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « zurückgefahren »).",
          en: "Returning home by vehicle uses Perfekt (Present Perfect): 'Wir sind zurückgefahren' ('We drove back / returned').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Am Sonntag fahren wir nach München zurück.",
            v2Token: "fahren",
            closingToken: "zurück",
            natural: {
              fr: "Dimanche, nous rentrons à Munich en voiture.",
              en: "On Sunday we are driving back to Munich.",
            },
            literal: {
              fr: "Dimanche roulons-nous vers Munich en-retour [zurück].",
              en: "On Sunday drive we to Munich back.",
            },
          },
          perfekt: {
            germanPlain: "Wir sind spät nachts zurückgefahren.",
            v2Token: "sind",
            closingToken: "zurückgefahren",
            natural: {
              fr: "Nous sommes rentrés tard dans la nuit.",
              en: "We drove back late at night.",
            },
            literal: {
              fr: "Nous sommes tard la nuit en-retour-roulés [zurück-ge-fahren].",
              en: "We are late at-night back-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Es war anstrengend, als wir zurückfuhren.",
            v2Token: "zurückfuhren",
            closingToken: "",
            natural: {
              fr: "C'était épuisant quand nous sommes rentrés.",
              en: "It was exhausting when we drove back.",
            },
            literal: {
              fr: "C'était fatigant lorsque nous en-retour-roulions [zurückfuhren].",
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
        syllablesWithLength: "mit·fāh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "bei + Dat",
        praeteritumRoot: "fuhr",
        partizipII: "mitgefahren",
        cefr: "A1",
        frequencyRank: 195,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-far-ène",
          en: "MIT-fah-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ». Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Germanic cognate: 'fare' (as in wayfarer, airfare, thoroughfare). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "faire route avec",
          en: "To ride along / go with",
        },
        literal: {
          fr: "mit- (avec / conjointement) + se déplacer sur roues ou rails",
          en: "To drive with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « mitgefahren »).",
          en: "Riding along uses Perfekt (Present Perfect): 'Er ist im Auto mitgefahren' ('He rode along in the car').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er fährt mit uns mit.",
            v2Token: "fährt",
            closingToken: "mit",
            natural: {
              fr: "Il fait la route avec nous.",
              en: "He rides along with us.",
            },
            literal: {
              fr: "Il roule avec nous ensemble [mit].",
              en: "He drives with us with.",
            },
          },
          perfekt: {
            germanPlain: "Sie ist mitgefahren.",
            v2Token: "ist",
            closingToken: "mitgefahren",
            natural: {
              fr: "Elle a voyagé avec nous.",
              en: "She rode along.",
            },
            literal: {
              fr: "Elle est avec-roulée [mit-ge-fahren].",
              en: "She is with-driven.",
            },
          },
          nebensatz: {
            germanPlain: "Frag, ob du mitfahren kannst.",
            v2Token: "mitfahren",
            closingToken: "",
            natural: {
              fr: "Demande si tu peux monter avec nous.",
              en: "Ask if you can ride along.",
            },
            literal: {
              fr: "Demande si tu avec-rouler [mitfahren] peux.",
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
        syllables: "um·fah·ren",
        syllablesWithLength: "um·fāh·ren",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umfahren_insep_01",
        stressVariantNote: {
          fr: "Accent sur um- (séparable, avec -ge-) : percuter et renverser.",
          en: "Stress on um- (separable, takes -ge-): hit and knock down.",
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
        l1PhoneticsTip: {
          fr: "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable). Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
          en: "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split. Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Contraste d'accent : « UM·fahren » (accent sur um-, séparable avec -ge-) = percuter et renverser ; l'accent change physiquement la syntaxe !",
          en: "Phrasal contrast: stressed 'UM·fahren' = 'run OVER' (separable, takes '-ge-'), whereas unstressed 'um·FAHren' = 'drive AROUND / bypass'.",
        },
        natural: {
          fr: "renverser (en roulant)",
          en: "To run over / knock down",
        },
        literal: {
          fr: "um- (bascule) + rouler pour faire tomber",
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
              fr: "La camionnette renverse le panneau de signalisation.",
              en: "The delivery van knocks over the road sign.",
            },
            literal: {
              fr: "La camionnette roule le panneau à-terre [um].",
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
              fr: "La camionnette a le panneau renversé [um-ge-fahren].",
              en: "The van has knocked-over the sign.",
            },
          },
          nebensatz: {
            germanPlain: "Ich sah genau, wie der Lieferwagen das Schild umfuhr.",
            v2Token: "wie",
            closingToken: "umfuhr",
            natural: {
              fr: "J'ai vu exactement comment la camionnette a renversé le panneau.",
              en: "I saw exactly how the delivery van knocked over the sign.",
            },
            literal: {
              fr: "Je vis comment la camionnette le panneau renversa [umfuhr].",
              en: "I saw how the van toppled the sign.",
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
        syllables: "um·fah·ren",
        syllablesWithLength: "um·fāh·ren",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umfahren_sep_01",
        stressVariantNote: {
          fr: "Accent sur -fah- (inséparable, sans -ge-) : contourner l'obstacle.",
          en: "Stress on -fah- (inseparable, no -ge-): drive around the obstacle.",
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
        l1PhoneticsTip: {
          fr: "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ». Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
          en: "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD'). Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Accent sur le radical « -fah- » : le verbe devient inséparable (« wir umfahren den Stau ») et refuse le « -ge- » au Perfekt.",
          en: "Compare English 'byPASS / outRUN' (stress on stem, inseparable): 'wir haben den Stau umfahren' (zero '-ge-').",
        },
        natural: {
          fr: "contourner en auto ou camion",
          en: "To bypass / drive around",
        },
        literal: {
          fr: "um- (autour) + rouler en contournant",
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
              fr: "Nous contournons-en-roulant [umfahren] le chantier.",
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
              fr: "Nous avons le bouchon contourné [umfahren, sans ge-].",
              en: "We have bypassed the jam (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Es ging schneller, weil wir den Stau umfahren haben.",
            v2Token: "weil",
            closingToken: "haben",
            natural: {
              fr: "Cela a été plus rapide parce que nous avons contourné le bouchon.",
              en: "It went faster because we bypassed the jam.",
            },
            literal: {
              fr: "Parce que nous le bouchon contourné avons [umfahren haben].",
              en: "Because we the jam bypassed have.",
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
    syllablesWithLength: "brin·gen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Contraste québécois : verbe mixte régulier-fort (« bringen / brachte / gebracht ») qui couvre à la fois « apporter » un objet et « reconduire » quelqu'un.",
      en: "Direct Germanic cognate: 'bring / brought / brought' <-> 'bringen / brachte / gebracht' (identical irregular consonant-vowel shift!).",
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
      fr: "À l'oral, on privilégie le Perfekt : « Ich habe Kaffee mitgebracht » (« J'ai apporté du café »).",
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
        syllablesWithLength: "mit·brin·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "brachte",
        partizipII: "mitgebracht",
        cefr: "A1",
        frequencyRank: 82,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "MIT-bring-gène",
          en: "MIT-bring-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ».",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Direct Germanic cognate: 'bring / brought / brought' <-> 'bringen / brachte / gebracht' (identical irregular consonant-vowel shift!).",
        },
        natural: {
          fr: "apporter avec soi",
          en: "To bring along",
        },
        literal: {
          fr: "mit- (avec / conjointement) + porter vers une cible",
          en: "To bring with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « mitgebracht »).",
          en: "Bringing something along is spoken in Perfekt (Present Perfect): 'Ich habe Kuchen mitgebracht' ('I brought cake along').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bringt einen Freund mit.",
            v2Token: "bringt",
            closingToken: "mit",
            natural: {
              fr: "Il amène un ami avec lui.",
              en: "He brings a friend along.",
            },
            literal: {
              fr: "Il apporte un ami avec [mit].",
              en: "He brings a friend with.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat Pizza mitgebracht.",
            v2Token: "hat",
            closingToken: "mitgebracht",
            natural: {
              fr: "Elle a apporté de la pizza.",
              en: "She brought pizza along.",
            },
            literal: {
              fr: "Elle a de la pizza avec-apportée [mit-ge-bracht].",
              en: "She has pizza with-brought.",
            },
          },
          nebensatz: {
            germanPlain: "Gut, dass du Getränke mitbringst.",
            v2Token: "mitbringst",
            closingToken: "",
            natural: {
              fr: "C'est bien que tu apportes des boissons.",
              en: "Good that you bring drinks along.",
            },
            literal: {
              fr: "Bien que tu des boissons avec-apportes [mitbringst].",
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
        syllablesWithLength: "an·brin·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "an + Dat / + Akk",
        praeteritumRoot: "brachte",
        partizipII: "angebracht",
        cefr: "B1",
        frequencyRank: 348,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-bring-gène",
          en: "AHN-bring-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Direct Germanic cognate: 'bring / brought / brought' <-> 'bringen / brachte / gebracht' (identical irregular consonant-vowel shift!). Watch government: 'an + Dat / + Akk'.",
        },
        natural: {
          fr: "fixer, poser au mur",
          en: "To attach / install",
        },
        literal: {
          fr: "an- (contact / mise en marche) + porter vers une cible",
          en: "To bring at / onto",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angebracht »).",
          en: "Installing items uses Perfekt (Present Perfect): 'Er hat das Schild angebracht' ('He attached the sign').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er bringt das Bild an.",
            v2Token: "bringt",
            closingToken: "an",
            natural: {
              fr: "Il fixe le tableau au mur.",
              en: "He mounts the picture.",
            },
            literal: {
              fr: "Il apporte le tableau au-contact [an].",
              en: "He brings the picture at.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben die Lampe angebracht.",
            v2Token: "haben",
            closingToken: "angebracht",
            natural: {
              fr: "Nous avons installé la lampe.",
              en: "We installed the lamp.",
            },
            literal: {
              fr: "Nous avons la lampe au-contact-posée [an-ge-bracht].",
              en: "We have the lamp at-brought.",
            },
          },
          nebensatz: {
            germanPlain: "Er fragt, wie man das Schild anbringt.",
            v2Token: "anbringt",
            closingToken: "",
            natural: {
              fr: "Il demande comment poser la plaque.",
              en: "He asks how to attach the sign.",
            },
            literal: {
              fr: "Il demande comment on le panneau au-contact-pose [anbringt].",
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
        syllablesWithLength: "bei·brin·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "brachte",
        partizipII: "beigebracht",
        cefr: "B1",
        frequencyRank: 262,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "BAÏE-bring-gène",
          en: "BYE-bring-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « bei- » (apporter sa part ou transmettre un savoir de proche en proche). Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Separable particle 'bei-' (contribute alongside or impart a skill). Direct Germanic cognate: 'bring / brought / brought' <-> 'bringen / brachte / gebracht' (identical irregular consonant-vowel shift!). Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "enseigner, apprendre à qqn",
          en: "To teach / impart a skill",
        },
        literal: {
          fr: "bei- (apport à côté) + porter vers une cible",
          en: "To bring by / to side",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « beigebracht »).",
          en: "Teaching skills uses Perfekt (Present Perfect): 'Er hat mir Deutsch beigebracht' ('He taught me German').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie bringt ihm Gitarre bei.",
            v2Token: "bringt",
            closingToken: "bei",
            natural: {
              fr: "Elle lui apprend la guitare.",
              en: "She teaches him guitar.",
            },
            literal: {
              fr: "Elle apporte à-lui la guitare à-côté [bei].",
              en: "She brings to-him guitar by.",
            },
          },
          perfekt: {
            germanPlain: "Er hat mir das beigebracht.",
            v2Token: "hat",
            closingToken: "beigebracht",
            natural: {
              fr: "Il m'a enseigné cela.",
              en: "He taught me that.",
            },
            literal: {
              fr: "Il a à-moi cela transmis [bei-ge-bracht].",
              en: "He has to-me that by-brought.",
            },
          },
          nebensatz: {
            germanPlain: "Ich danke ihm, dass er mir das beibringt.",
            v2Token: "beibringt",
            closingToken: "",
            natural: {
              fr: "Je le remercie de m'apprendre cela.",
              en: "I thank him for teaching me that.",
            },
            literal: {
              fr: "Je le remercie qu'il à-moi cela transmette [beibringt].",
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
        syllablesWithLength: "ver·brin·gen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "brachte",
        partizipII: "verbracht",
        cefr: "A2",
        frequencyRank: 128,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-BRING-gène",
          en: "fehr-BRING-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'bring / brought / brought' <-> 'bringen / brachte / gebracht' (identical irregular consonant-vowel shift!).",
        },
        natural: {
          fr: "passer (du temps)",
          en: "To spend time",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + porter vers une cible",
          en: "To pass time completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verbracht »).",
          en: "Spending time uses Perfekt (Present Perfect): 'Wir haben den Urlaub in Spanien verbracht' ('We spent the vacation in Spain').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie verbringt Zeit im Park.",
            v2Token: "verbringt",
            closingToken: "",
            natural: {
              fr: "Elle passe du temps au parc.",
              en: "She spends time in the park.",
            },
            literal: {
              fr: "Elle consacre [verbringt] du temps dans le parc.",
              en: "She spends time in-the park.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Tag dort verbracht.",
            v2Token: "haben",
            closingToken: "verbracht",
            natural: {
              fr: "Nous avons passé la journée là-bas.",
              en: "We spent the day there.",
            },
            literal: {
              fr: "Nous avons la journée là-bas passé [verbracht, sans ge-].",
              en: "We have the day there spent.",
            },
          },
          nebensatz: {
            germanPlain: "Er erzählt, wie er das Wochenende verbringt.",
            v2Token: "verbringt",
            closingToken: "",
            natural: {
              fr: "Il raconte comment il passe la fin de semaine.",
              en: "He tells how he spends the weekend.",
            },
            literal: {
              fr: "Il raconte comment il la fin de semaine passe [verbringt].",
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
    syllablesWithLength: "lau·fen",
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
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
    },
    l1Bridge: {
      fr: "Piège franco-québécois : « j'ai couru / j'ai marché » prend « avoir » en français, mais « laufen » prend « sein » au Perfekt (« ich bin gelaufen »). À Berlin, « laufen » veut très souvent simplement dire « marcher à pied » ou « bien se dérouler ».",
      en: "Germanic cognate: 'leap' (German au = Old English ea, f = p). In everyday Berlin German, 'laufen' usually means 'walk on foot' or 'run smoothly' ('Es läuft!' = 'It's going great!').",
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
      fr: "Très fréquent à Berlin pour dire « marcher » ou « bien rouler » : « Alles ist super gelaufen » (« Tout s'est super bien passé »).",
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
        syllablesWithLength: "ab·lau·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "intransitiv",
        praeteritumRoot: "lief",
        partizipII: "abgelaufen",
        cefr: "B1",
        frequencyRank: 222,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-lou-fène",
          en: "AHP-low-fen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic cognate: 'leap' (German au = Old English ea, f = p). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "expirer, se dérouler",
          en: "To expire / run out / proceed",
        },
        literal: {
          fr: "ab- (détachement / retrait) + filer en continu",
          en: "To run off to completion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « abgelaufen »).",
          en: 'Expired passports/deadlines use Perfekt: "Mein Pass ist abgelaufen" ("My passport expired").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Vertrag läuft Ende des Monats ab.",
            v2Token: "läuft",
            closingToken: "ab",
            natural: {
              fr: "Le contrat arrive à échéance à la fin du mois.",
              en: "The contract expires at the end of the month.",
            },
            literal: {
              fr: "Le contrat court fin du mois à-terme [ab].",
              en: "The contract runs end of-the month off.",
            },
          },
          perfekt: {
            germanPlain: "Mein Visum ist gestern abgelaufen.",
            v2Token: "ist",
            closingToken: "abgelaufen",
            natural: {
              fr: "Mon visa a expiré hier.",
              en: "My visa expired yesterday.",
            },
            literal: {
              fr: "Mon visa est hier à-terme-couru [ab-ge-laufen].",
              en: "My visa is yesterday off-run.",
            },
          },
          nebensatz: {
            germanPlain: "Er erinnert mich, bevor die Frist abläuft.",
            v2Token: "abläuft",
            closingToken: "",
            natural: {
              fr: "Il me le rappelle avant que le délai n'expire.",
              en: "He reminds me before the deadline expires.",
            },
            literal: {
              fr: "Il me rappelle avant que le délai n'expire [abläuft].",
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
        syllablesWithLength: "ver·lau·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat/ist",
        valency: "sich",
        praeteritumRoot: "lief",
        partizipII: "verlaufen",
        cefr: "B1",
        frequencyRank: 244,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-LOU-fène",
          en: "fehr-LOW-fen",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Germanic cognate: 'leap' (German au = Old English ea, f = p). Watch government: 'sich'.",
        },
        natural: {
          fr: "se perdre, se passer",
          en: "To get lost / proceed",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + filer en continu",
          en: "To run astray into mistake",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat/ist », participe « verlaufen »).",
          en: 'Getting lost on foot uses Perfekt: "Wir haben uns im Wald verlaufen" ("We got lost in the forest").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Treffen verläuft sehr positiv.",
            v2Token: "verläuft",
            closingToken: "",
            natural: {
              fr: "La réunion se déroule très bien.",
              en: "The meeting is going very well.",
            },
            literal: {
              fr: "La rencontre s'écoule [verläuft] très positivement.",
              en: "The meeting proceeds very positively.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben uns in der Stadt verlaufen.",
            v2Token: "haben",
            closingToken: "verlaufen",
            natural: {
              fr: "Nous nous sommes perdus en ville.",
              en: "We got lost in the city.",
            },
            literal: {
              fr: "Nous nous sommes en ville égarés [verlaufen, sans ge-].",
              en: "We have ourselves in the city astray-run.",
            },
          },
          nebensatz: {
            germanPlain: "Ich hoffe, dass alles gut verläuft.",
            v2Token: "verläuft",
            closingToken: "",
            natural: {
              fr: "J'espère que tout se passera bien.",
              en: "I hope that everything goes well.",
            },
            literal: {
              fr: "J'espère que tout bien se déroule [verläuft].",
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
    syllablesWithLength: "zīe·hen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
    },
    l1Bridge: {
      fr: "Contraste québécois : une seule racine couvre « tirer » (avec « hat » : « tirer la porte ») et « déménager / migrer » (intransitif avec « ist » : « Wir sind nach Berlin gezogen »).",
      en: "Germanic cognate: 'tug / tow' (Grimm shift: German z- = English t-, -h- = -g-). Transitive 'pull' takes 'hat'; intransitive 'move house' takes 'ist'.",
    },
    natural: {
      fr: "tirer, déménager",
      en: "To pull / move (house)",
    },
    literal: {
      fr: "exercer une traction ou migrer",
      en: "To pull / drag / change location",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "À Berlin, tu l'entendras constamment pour les déménagements au Perfekt : « Wann bist du nach Kreuzberg gezogen? » (« Quand as-tu déménagé à Kreuzberg ? »).",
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
        syllablesWithLength: "an·zīe·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich Dat)",
        praeteritumRoot: "zog",
        partizipII: "angezogen",
        cefr: "A1",
        frequencyRank: 108,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-tsi-ène",
          en: "AHN-tsee-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Germanic cognate: 'tug / tow' (Grimm shift: German z- = English t-, -h- = -g-). Watch government: '+ Akk (sich Dat)'.",
        },
        natural: {
          fr: "s'habiller, attirer",
          en: "To put on clothes / attract",
        },
        literal: {
          fr: "an- (contact / mise en marche) + exercer une traction ou migrer",
          en: "To pull on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angezogen »).",
          en: "Dressing up in past uses Perfekt (Present Perfect): 'Sie hat sich einen Mantel angezogen' ('She put on a coat').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie zieht sich einen Mantel an.",
            v2Token: "zieht",
            closingToken: "an",
            natural: {
              fr: "Elle met un manteau.",
              en: "She is putting on a coat.",
            },
            literal: {
              fr: "Elle tire sur-soi un manteau au-contact [an].",
              en: "She pulls to-herself a coat on.",
            },
          },
          perfekt: {
            germanPlain: "Er hat ein rotes Hemd angezogen.",
            v2Token: "hat",
            closingToken: "angezogen",
            natural: {
              fr: "Il a enfilé une chemise rouge.",
              en: "He put on a red shirt.",
            },
            literal: {
              fr: "Il a une chemise rouge sur-soi-tirée [an-ge-zogen].",
              en: "He has a red shirt on-pulled.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist kalt, weshalb sie die Jacke anzieht.",
            v2Token: "anzieht",
            closingToken: "",
            natural: {
              fr: "Il fait froid, c'est pourquoi elle met sa veste.",
              en: "It is cold, which is why she puts on her jacket.",
            },
            literal: {
              fr: "Il fait froid, pourquoi elle la veste sur-soi-tire [anzieht].",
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
        syllablesWithLength: "um·zīe·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat/ist",
        valency: "nach / in",
        praeteritumRoot: "zog",
        partizipII: "umgezogen",
        cefr: "A2",
        frequencyRank: 132,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUME-tsi-ène",
          en: "OOM-tsee-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Sans pronom + « ist » = déménager d'appartement (« Wir sind nach Mitte umgezogen ») ; réfléchi + « hat » = changer de vêtements (« Ich habe mich schnell umgezogen »).",
          en: "Intransitive + 'ist' = move apartments ('Wir sind umgezogen'); reflexive + 'hat' = change clothes ('Ich habe mich umgezogen').",
        },
        natural: {
          fr: "déménager, se changer",
          en: "To move house / change clothes",
        },
        literal: {
          fr: "um- (bascule (accent préfixe) vs contour (accent radical)) + exercer une traction ou migrer",
          en: "To pull around / move around",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat/ist », participe « umgezogen »).",
          en: "Moving house in spoken German uses Perfekt (Present Perfect): 'Sie sind nach Berlin umgezogen' ('They moved to Berlin').",
        },
        falseFriendAlert: {
          fr: "L'auxiliaire tranche le sens : « ist umgezogen » = a déménagé ; « hat sich umgezogen » = s'est changé.",
          en: "Auxiliary + reflexive split: 'ist umgezogen' = moved house; 'hat sich umgezogen' = changed outfits.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Familie Müller zieht nach Berlin um.",
            v2Token: "zieht",
            closingToken: "um",
            natural: {
              fr: "La famille Müller déménage à Berlin.",
              en: "The Müller family is moving to Berlin.",
            },
            literal: {
              fr: "Famille Müller migre vers Berlin en-changement [um].",
              en: "Müller family pulls to Berlin around.",
            },
          },
          perfekt: {
            germanPlain: "Sie sind in eine neue Wohnung umgezogen.",
            v2Token: "sind",
            closingToken: "umgezogen",
            natural: {
              fr: "Ils ont emménagé dans un nouvel appartement.",
              en: "They moved into a new apartment.",
            },
            literal: {
              fr: "Ils sont dans un nouvel appartement déménagés [um-ge-zogen].",
              en: "They are into a new apartment around-pulled.",
            },
          },
          nebensatz: {
            germanPlain: "Ich helfe ihm, wenn er umzieht.",
            v2Token: "umzieht",
            closingToken: "",
            natural: {
              fr: "Je l'aiderai quand il déménagera.",
              en: "I will help him when he moves.",
            },
            literal: {
              fr: "Je l'aide quand il déménage [umzieht].",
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
        syllablesWithLength: "er·zīe·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "zog",
        partizipII: "erzogen",
        cefr: "B1",
        frequencyRank: 360,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "air-TSI-ène",
          en: "ehr-TSEE-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
          en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt. Germanic cognate: 'tug / tow' (Grimm shift: German z- = English t-, -h- = -g-).",
        },
        natural: {
          fr: "élever, éduquer",
          en: "To raise / educate a child",
        },
        literal: {
          fr: "er- (aboutissement / conquête) + exercer une traction ou migrer",
          en: "To out-pull / raise up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « erzogen »).",
          en: "Raising children in past uses Perfekt (Present Perfect): 'Sie hat drei Kinder erzogen' ('She raised three children').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Eltern erziehen ihre Kinder mit Liebe.",
            v2Token: "erziehen",
            closingToken: "",
            natural: {
              fr: "Les parents élèvent leurs enfants avec amour.",
              en: "Parents raise their children with love.",
            },
            literal: {
              fr: "Les parents éduquent [erziehen] leurs enfants avec amour.",
              en: "Parents out-pull their children with love.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat drei Kinder alleine erzogen.",
            v2Token: "hat",
            closingToken: "erzogen",
            natural: {
              fr: "Elle a élevé trois enfants toute seule.",
              en: "She raised three children on her own.",
            },
            literal: {
              fr: "Elle a trois enfants seule élevé [erzogen, sans ge-].",
              en: "She has three children alone out-pulled.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist wichtig, Kinder gut zu erziehen.",
            v2Token: "erziehen",
            closingToken: "",
            natural: {
              fr: "Il est important de bien éduquer les enfants.",
              en: "It is important to raise children well.",
            },
            literal: {
              fr: "Il est important les enfants bien d'éduquer [zu erziehen].",
              en: "It is important children well to out-pull.",
            },
          },
        },
      },
    ],
  },
];
