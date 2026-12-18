import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_POSITION: VerbRoot[] = [
  {
    id: "root_v_stehen",
    categoryId: "cat_position",
    root: "stehen",
    syllables: "ste·hen",
    syllablesWithLength: "stē·hen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Contraste québécois : là où le français dit « c'est écrit dans le bail » ou « l'auto est devant », l'allemand dit « steht im Mietvertrag » (imprimé noir sur blanc) ou « steht vor der Tür » (posé debout sur ses roues).",
      en: "Direct Germanic cognate: 'stand / stood' <-> 'stehen / stand / gestanden'. German also uses 'stehen' for printed text ('Es steht im Vertrag' = 'It says in the lease').",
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
      fr: "Au passé parlé à Berlin, « stehen » accepte le Präteritum court (« es stand da ») autant que le Perfekt (« ich habe lange gestanden »).",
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
        syllablesWithLength: "auf·stē·hen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "intransitiv",
        praeteritumRoot: "stand",
        partizipII: "aufgestanden",
        cefr: "A1",
        frequencyRank: 58,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OFF-chté-ène",
          en: "OWF-shtay-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Changement de position (« se lever du lit ou de sa chaise ») -> prend l'auxiliaire « ist » au Perfekt (« Ich bin um 7 Uhr aufgestanden ») !",
          en: "Exact phrasal cognate: 'stand up / get up out of bed'. Because your body changes state/position, Perfekt takes 'ist' ('Ich bin früh aufgestanden').",
        },
        natural: {
          fr: "se lever (du lit)",
          en: "To get up (from bed)",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + tenir verticalement",
          en: "To stand up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « aufgestanden »).",
          en: "Getting up out of bed in daily talk is Perfekt (Present Perfect): 'Ich bin um 6 Uhr aufgestanden' ('I got up at 6 o'clock').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich stehe jeden Morgen um 6 Uhr auf.",
            v2Token: "stehe",
            closingToken: "auf",
            natural: {
              fr: "Je me lève tous les matins à 6 h.",
              en: "I get up every morning at 6 o'clock.",
            },
            literal: {
              fr: "Je me tiens chaque matin à 6 h debout-vers-le-haut [auf].",
              en: "I stand every morning at 6 o'clock up.",
            },
          },
          perfekt: {
            germanPlain: "Heute Morgen ist er früh aufgestanden.",
            v2Token: "ist",
            closingToken: "aufgestanden",
            natural: {
              fr: "Ce matin, il s'est levé tôt.",
              en: "He got up early this morning.",
            },
            literal: {
              fr: "Ce matin est-il tôt debout-levé [auf-ge-standen].",
              en: "Today morning is he early up-stood.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist schwer, wenn man früh aufsteht.",
            v2Token: "aufsteht",
            closingToken: "",
            natural: {
              fr: "C'est difficile quand on se lève tôt.",
              en: "It is hard when one gets up early.",
            },
            literal: {
              fr: "C'est dur quand on tôt debout-se-lève [aufsteht].",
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
        syllablesWithLength: "ver·stē·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "stand",
        partizipII: "verstanden",
        cefr: "A1",
        frequencyRank: 25,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-CHTÉ-ène",
          en: "fehr-SHTAY-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'stand / stood' <-> 'stehen / stand / gestanden'.",
        },
        natural: {
          fr: "comprendre",
          en: "To understand",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + tenir verticalement",
          en: "To for-stand / comprehend fully",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « verstanden »).",
          en: "Understanding right now is Präsens (Present Tense) ('Ich verstehe' : 'I understand'); past comprehension is Perfekt (Present Perfect) ('Ich habe verstanden' : 'I understood').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich verstehe diese Grammatikregel jetzt.",
            v2Token: "verstehe",
            closingToken: "",
            natural: {
              fr: "Je comprends cette règle de grammaire maintenant.",
              en: "I understand this grammar rule now.",
            },
            literal: {
              fr: "Je saisis [verstehe] cette règle-de-grammaire maintenant.",
              en: "I for-stand this grammar-rule now.",
            },
          },
          perfekt: {
            germanPlain: "Hast du den Vortrag verstanden?",
            v2Token: "Hast",
            closingToken: "verstanden",
            natural: {
              fr: "As-tu compris l'exposé ?",
              en: "Did you understand the lecture?",
            },
            literal: {
              fr: "As-tu la conférence compris [verstanden, sans ge-] ?",
              en: "Have you the lecture for-stood?",
            },
          },
          nebensatz: {
            germanPlain: "Er erklärt, bis alle es verstehen.",
            v2Token: "verstehen",
            closingToken: "",
            natural: {
              fr: "Il explique jusqu'à ce que tout le monde comprenne.",
              en: "He explains until everyone understands it.",
            },
            literal: {
              fr: "Il explique jusqu'à ce que tous le comprennent [verstehen].",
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
        syllablesWithLength: "ent·stē·hen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "ist",
        valency: "aus + Dat",
        praeteritumRoot: "stand",
        partizipII: "entstanden",
        cefr: "B1",
        frequencyRank: 148,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "enn-CHTÉ-ène",
          en: "ent-SHTAY-en",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ent- » (soudé, zéro « -ge- ») : marque l'émergence hors de ou le retrait. Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Inseparable prefix 'ent-' (emergence or removal): welded in V2, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'stand / stood' <-> 'stehen / stand / gestanden'. Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "naître, résulter de",
          en: "To originate / emerge / arise from",
        },
        literal: {
          fr: "ent- (émergence / extraction) + tenir verticalement",
          en: "To off-stand / emerge",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « entstanden »).",
          en: "Emergence of ideas/projects in past uses Perfekt (Present Perfect): 'Aus der Idee ist ein Projekt entstanden' ('A project emerged from the idea').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Hier entsteht ein moderner Neubau.",
            v2Token: "entsteht",
            closingToken: "",
            natural: {
              fr: "Un immeuble moderne voit le jour ici.",
              en: "A modern new building is arising here.",
            },
            literal: {
              fr: "Ici émerge [entsteht] un bâtiment-neuf moderne.",
              en: "Here off-stands a modern new-building.",
            },
          },
          perfekt: {
            germanPlain: "Aus der Idee ist ein Projekt entstanden.",
            v2Token: "ist",
            closingToken: "entstanden",
            natural: {
              fr: "Un projet est né de cette idée.",
              en: "A project emerged from the idea.",
            },
            literal: {
              fr: "Hors de l'idée est un projet émergé [entstanden, sans ge-].",
              en: "Out of the idea is a project off-stood.",
            },
          },
          nebensatz: {
            germanPlain: "Man weiß nicht, wie das Gerücht entstand.",
            v2Token: "entstand",
            closingToken: "",
            natural: {
              fr: "On ne sait pas comment la rumeur est née.",
              en: "Nobody knows how the rumor originated.",
            },
            literal: {
              fr: "On sait pas comment la rumeur émergea [entstand].",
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
    syllablesWithLength: "stel·len",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Paire géométrique causale : « stellen » = poser debout (mouvement Wohin -> Accusatif, régulier « stellte »), jumeau actif de « stehen » (être debout, statique Wo -> Datif).",
      en: "Germanic cognate: 'stall / place upright' (causative twin of 'stehen = stand', just as English 'set' is causative of 'sit'). Takes Accusative destination.",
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
      fr: "Toujours au Perfekt à l'oral : « Ich habe das Fahrrad in den Hof gestellt » (« J'ai mis le vélo dans la cour »).",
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
        syllablesWithLength: "vōr·stel·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / sich Dat",
        praeteritumRoot: "stellte",
        partizipII: "vorgestellt",
        cefr: "A2",
        frequencyRank: 71,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "FOR-chtel-lène",
          en: "FOHR-shtel-len",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Le cas change tout : « Ich stelle mich (Acc.) vor » = je me présente ; « Ich stelle mir (Dat.) das vor » = je m'imagine ça !",
          en: "Case switch changes meaning: 'Ich stelle mich (Acc.) vor' = I introduce myself; 'Stell dir (Dat.) vor!' = 'Imagine that!'",
        },
        natural: {
          fr: "présenter, s'imaginer",
          en: "To introduce / imagine",
        },
        literal: {
          fr: "vor- (devant / à l'avance) + mettre en position verticale",
          en: "To place before",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « vorgestellt »).",
          en: "Introducing someone or imagining something in past uses Perfekt (Present Perfect): 'Sie hat sich das vorgestellt' ('She imagined that / introduced herself').",
        },
        falseFriendAlert: {
          fr: "Vérifie le pronom : Accusatif (mich/dich) = présenter qqn ; Datif (mir/dir) = s'imaginer qqch.",
          en: "Reflexive case trap: Accusative 'mich' = introduce myself; Dative 'mir' = picture/imagine.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er stellt dem Team die Strategie vor.",
            v2Token: "stellt",
            closingToken: "vor",
            natural: {
              fr: "Il présente la stratégie à l'équipe.",
              en: "He introduces the strategy to the team.",
            },
            literal: {
              fr: "Il place à l'équipe la stratégie devant [vor].",
              en: "He places to-the team the strategy before.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat sich das anders vorgestellt.",
            v2Token: "hat",
            closingToken: "vorgestellt",
            natural: {
              fr: "Elle s'était imaginé cela autrement.",
              en: "She imagined that differently.",
            },
            literal: {
              fr: "Elle a pour-soi cela autrement devant-placé [vor-ge-stellt].",
              en: "She has to-herself that differently before-placed.",
            },
          },
          nebensatz: {
            germanPlain: "Darf ich bitten, dass du dich vorstellst?",
            v2Token: "vorstellst",
            closingToken: "",
            natural: {
              fr: "Puis-je te demander de te présenter ?",
              en: "May I ask you to introduce yourself?",
            },
            literal: {
              fr: "Puis-je prier que tu toi devant-places [vorstellst] ?",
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
        syllablesWithLength: "ein·stel·len",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "stellte",
        partizipII: "eingestellt",
        cefr: "B1",
        frequencyRank: 164,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-chtel-lène",
          en: "EYEN-shtel-len",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Trois contextes fréquents : embaucher (« neue Leute einstellen »), ajuster un réglage technique, ou classer/arrêter une enquête.",
          en: "Three high-frequency meanings by object: hire staff ('Personal einstellen'), adjust settings ('die Sprache einstellen'), or halt/suspend ('das Verfahren einstellen').",
        },
        natural: {
          fr: "embaucher, régler, cesser",
          en: "To hire / adjust / discontinue",
        },
        literal: {
          fr: "ein- (à l'intérieur) + mettre en position verticale",
          en: "To place in",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « eingestellt »).",
          en: "Hiring staff or adjusting settings in past uses Perfekt (Present Perfect): 'Die Firma hat zwei Entwickler eingestellt' ('The company hired two developers').",
        },
        falseFriendAlert: {
          fr: "Polysémie pro : embaucher du monde, ajuster un réglage, OU suspendre une procédure.",
          en: "Context-sensitive verb: hire employees, configure settings, OR discontinue proceedings.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Firma stellt drei Entwickler ein.",
            v2Token: "stellt",
            closingToken: "ein",
            natural: {
              fr: "L'entreprise embauche trois développeurs.",
              en: "The company hires three developers.",
            },
            literal: {
              fr: "La firme place trois développeurs dedans [ein].",
              en: "The company places three developers in.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben die Arbeit eingestellt.",
            v2Token: "haben",
            closingToken: "eingestellt",
            natural: {
              fr: "Nous avons cessé les travaux.",
              en: "We discontinued the work.",
            },
            literal: {
              fr: "Nous avons le travail dedans-rangé [ein-ge-stellt].",
              en: "We have the work in-placed.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist toll, dass sie neue Leute einstellt.",
            v2Token: "einstellt",
            closingToken: "",
            natural: {
              fr: "C'est super qu'elle recrute de nouvelles personnes.",
              en: "It is great that she is hiring new people.",
            },
            literal: {
              fr: "C'est super qu'elle de nouveaux gens dedans-place [einstellt].",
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
        syllablesWithLength: "be·stel·len",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "stellte",
        partizipII: "bestellt",
        cefr: "A1",
        frequencyRank: 89,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-chtel-lène",
          en: "be-SHTEL-len",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Germanic cognate: 'stall / place upright' (causative twin of 'stehen = stand', just as English 'set' is causative of 'sit').",
        },
        natural: {
          fr: "commander, réserver",
          en: "To order / reserve",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + mettre en position verticale",
          en: "To be-place / order directly",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « bestellt »).",
          en: "Ordering food or products in past uses Perfekt (Present Perfect): 'Hast du Pizza bestellt?' ('Did you order pizza?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir bestellen Pizza für das Team.",
            v2Token: "bestellen",
            closingToken: "",
            natural: {
              fr: "Nous commandons une pizza pour l'équipe.",
              en: "We are ordering pizza for the team.",
            },
            literal: {
              fr: "Nous commandons [be-] pizza pour l'équipe.",
              en: "We order pizza for the team.",
            },
          },
          perfekt: {
            germanPlain: "Hast du die Bücher schon bestellt?",
            v2Token: "Hast",
            closingToken: "bestellt",
            natural: {
              fr: "As-tu déjà commandé les livres ?",
              en: "Did you already order the books?",
            },
            literal: {
              fr: "As-tu les livres déjà commandé [bestellt, sans ge-] ?",
              en: "Have you the books already ordered?",
            },
          },
          nebensatz: {
            germanPlain: "Ich frage mich, was er bestellt.",
            v2Token: "bestellt",
            closingToken: "",
            natural: {
              fr: "Je me demande ce qu'il commande.",
              en: "I wonder what he is ordering.",
            },
            literal: {
              fr: "Je me demande ce qu'il commande [bestellt].",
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
    syllablesWithLength: "hal·ten",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Racine forte à tréma au présent (« du hältst, er hält ») qui veut dire à la fois « tenir dans sa main » et « s'arrêter » (pour un train ou un autobus : « Hält der Bus hier? »).",
      en: "Direct Germanic cognate: 'hold / held' <-> 'halten / hielt / gehalten' (German t = English d). Also used when transit stops: 'Dieser Zug hält am Ostkreuz.'",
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
      fr: "Omniprésent dans les transports berlinois au présent et au Perfekt : « Die S-Bahn hat nicht gehalten » (« Le train ne s'est pas arrêté »).",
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
        syllablesWithLength: "an·hal·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat/ist",
        valency: "vor + Dat",
        praeteritumRoot: "hielt",
        partizipII: "angehalten",
        cefr: "A2",
        frequencyRank: 192,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-ral-tène",
          en: "AHN-hahl-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2. Attention au cas : gouverne « vor + Dat » en allemand.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Direct Germanic cognate: 'hold / held' <-> 'halten / hielt / gehalten' (German t = English d). Watch government: 'vor + Dat'.",
        },
        natural: {
          fr: "s'arrêter, stopper",
          en: "To stop (vehicle)",
        },
        literal: {
          fr: "an- (contact / mise en marche) + maintenir fermement",
          en: "To hold on / stop motion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat/ist », participe « angehalten »).",
          en: "Vehicles stopping in past uses Perfekt (Present Perfect): 'Der Bus hat angehalten' ('The bus stopped').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Bus hält an der Ampel an.",
            v2Token: "hält",
            closingToken: "an",
            natural: {
              fr: "Le bus s'arrête au feu rouge.",
              en: "The bus stops at the traffic light.",
            },
            literal: {
              fr: "Le bus tient au feu sur-place [an].",
              en: "The bus holds at the traffic-light on.",
            },
          },
          perfekt: {
            germanPlain: "Die Polizei hat den Wagen angehalten.",
            v2Token: "hat",
            closingToken: "angehalten",
            natural: {
              fr: "La police a arrêté la voiture.",
              en: "The police pulled over the car.",
            },
            literal: {
              fr: "La police a la voiture sur-place-tenue [an-ge-halten].",
              en: "The police has the car on-held.",
            },
          },
          nebensatz: {
            germanPlain: "Schau mal, ob der Bus dort anhält.",
            v2Token: "anhält",
            closingToken: "",
            natural: {
              fr: "Regarde si le bus s'arrête là-bas.",
              en: "Check if the bus stops there.",
            },
            literal: {
              fr: "Regarde un peu si le bus là-bas sur-place-tient [anhält].",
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
        syllablesWithLength: "be·hal·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "hielt",
        partizipII: "behalten",
        cefr: "A2",
        frequencyRank: 168,
        cornelsenTopicId: "corn_a1b1_praesens_vokal",
        phonetics: {
          fr: "bEU-ral-tène",
          en: "be-HAHL-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Direct Germanic cognate: 'hold / held' <-> 'halten / hielt / gehalten' (German t = English d).",
        },
        natural: {
          fr: "garder, retenir",
          en: "To keep / retain",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + maintenir fermement",
          en: "To be-hold / retain",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « behalten »).",
          en: "Keeping an item is Präsens (Present Tense) ('Du kannst es behalten' : 'You can keep it') or Perfekt (Present Perfect) ('Er hat es behalten' : 'He kept it').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Du kannst das Buch als Geschenk behalten.",
            v2Token: "behalten",
            closingToken: "",
            natural: {
              fr: "Tu peux garder le livre en cadeau.",
              en: "You can keep the book as a gift.",
            },
            literal: {
              fr: "Tu peux le livre comme cadeau conserver [behalten].",
              en: "You can the book as gift be-hold.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das Restgeld behalten.",
            v2Token: "hat",
            closingToken: "behalten",
            natural: {
              fr: "Il a gardé la monnaie.",
              en: "He kept the change.",
            },
            literal: {
              fr: "Il a la monnaie-restante conservé [behalten, sans ge-].",
              en: "He has the remaining-money be-held.",
            },
          },
          nebensatz: {
            germanPlain: "Ich bin froh, dass du die Idee behältst.",
            v2Token: "behältst",
            closingToken: "",
            natural: {
              fr: "Je suis ravi que tu retiennes l'idée.",
              en: "I am glad that you are keeping the idea.",
            },
            literal: {
              fr: "Je suis content que tu l'idée conserves [behältst].",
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
        syllables: "un·ter·hal·ten",
        syllablesWithLength: "un·ter·hal·ten",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "über + Akk (sich)",
        praeteritumRoot: "hielt",
        partizipII: "unterhalten",
        cefr: "A2",
        frequencyRank: 174,
        cornelsenTopicId: "corn_a1b1_praesens_vokal",
        phonetics: {
          fr: "ounn-tair-RAL-tène",
          en: "oon-ter-HAHL-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Toujours inséparable (accent sur « -hal- », zéro « -ge- ») : « sich unterhalten (mit + Dat, über + Acc) » = jaser / converser.",
          en: "Inseparable (stress on '-hal-', no '-ge-'): reflexive 'sich unterhalten' = have a conversation/chat; non-reflexive = entertain or maintain.",
        },
        natural: {
          fr: "jaser, discuter, divertir",
          en: "To converse / chat / entertain",
        },
        literal: {
          fr: "unter- (dessous (accent préfixe) vs abstrait (accent radical)) + maintenir fermement",
          en: "To under-hold / converse",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « unterhalten »).",
          en: "Conversing in past uses Perfekt (Present Perfect): 'Wir haben uns gut unterhalten' ('We had a good conversation').",
        },
        falseFriendAlert: {
          fr: "« sich unterhalten » signifie discuter / jaser (inséparable : « wir haben uns gut unterhalten »).",
          en: "Do not translate literally as 'hold under': 'sich unterhalten' is the standard verb for chatting / conversing.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wir unterhalten uns über Sprachen.",
            v2Token: "unterhalten",
            closingToken: "",
            natural: {
              fr: "Nous discutons volontiers des langues.",
              en: "We enjoy chatting about languages.",
            },
            literal: {
              fr: "Nous entretenons [unterhalten] nous sur les langues.",
              en: "We under-hold ourselves about languages.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben sich gut unterhalten.",
            v2Token: "haben",
            closingToken: "unterhalten",
            natural: {
              fr: "Ils ont eu une bonne conversation.",
              en: "They had a good conversation.",
            },
            literal: {
              fr: "Ils ont eux-mêmes bien entretenu [unterhalten, sans ge-].",
              en: "They have themselves well under-held.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist schön, wenn man sich gut unterhält.",
            v2Token: "unterhält",
            closingToken: "",
            natural: {
              fr: "C'est agréable quand on discute bien ensemble.",
              en: "It is nice when people have a good chat.",
            },
            literal: {
              fr: "C'est beau quand on soi bien entretient [unterhält].",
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
    syllablesWithLength: "set·zen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
    },
    l1Bridge: {
      fr: "Paire géométrique assise : « setzen » = asseoir ou fixer une limite/un texte (régulier « setzte », Wohin -> Accusatif) ; « sich setzen » = s'asseoir.",
      en: "Direct Germanic cognate: transitive 'set' (causative of 'sitzen = sit': German tz = English t). 'Setzen Sie sich!' = 'Have a seat!'",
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
      fr: "On utilise le Perfekt à l'oral : « Wir haben uns draußen hingesetzt » (« On s'est assis dehors »).",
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
        syllablesWithLength: "um·set·zen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "setzte",
        partizipII: "umgesetzt",
        cefr: "B2",
        frequencyRank: 188,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUME-zet-tsène",
          en: "OOM-zet-zen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Préfixe à bascule « um- » : accentué (séparable, avec « -ge- ») = changement / renversement ; non accentué (inséparable, sans « -ge- ») = contourner tout autour.",
          en: "Dual-stress Wechselpräfix 'um-': stressed 'UM-' (separable, takes '-ge-') = switch/knock over; unstressed 'um-STEM' (inseparable, no '-ge-') = around/bypass. Direct Germanic cognate: transitive 'set' (causative of 'sitzen = sit': German tz = English t).",
        },
        natural: {
          fr: "mettre en œuvre, concrétiser",
          en: "To implement / execute",
        },
        literal: {
          fr: "um- (bascule (accent préfixe) vs contour (accent radical)) + mettre en place",
          en: "To set around into action",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « umgesetzt »).",
          en: "Implementing plans uses Perfekt (Present Perfect): 'Wir haben die Idee umgesetzt' ('We implemented the idea').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er setzt den Plan um.",
            v2Token: "setzt",
            closingToken: "um",
            natural: {
              fr: "Il met le plan en œuvre.",
              en: "He implements the plan.",
            },
            literal: {
              fr: "Il transpose le plan en-action [um].",
              en: "He sets the plan around.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Projekt umgesetzt.",
            v2Token: "haben",
            closingToken: "umgesetzt",
            natural: {
              fr: "Ils ont concrétisé le projet.",
              en: "They executed the project.",
            },
            literal: {
              fr: "Ils ont le projet mis-en-œuvre [um-ge-setzt].",
              en: "They have the project around-set.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, wie man die Idee umsetzt.",
            v2Token: "umsetzt",
            closingToken: "",
            natural: {
              fr: "L'essentiel est la façon dont on applique l'idée.",
              en: "It is important how one implements the idea.",
            },
            literal: {
              fr: "Important est comment on l'idée transpose [umsetzt].",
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
        syllablesWithLength: "durch·set·zen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "setzte",
        partizipII: "durchgesetzt",
        cefr: "B2",
        frequencyRank: 234,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "DORCHE-zet-tsène",
          en: "DOORCH-zet-zen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Piège québécois : prononce un « t » ou « d » sec contre les dents, sans affrication « ts / dz ».",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Préfixe à bascule « durch- » : accentué (séparable, « durchgeschaut ») = parcourir de bout en bout ; non accentué (inséparable, « durchschaut ») = percer à jour.",
          en: "Dual-stress Wechselpräfix 'durch-' (<-> English 'through'): stressed = go/look all the way through; unstressed = see right through. Direct Germanic cognate: transitive 'set' (causative of 'sitzen = sit': German tz = English t).",
        },
        natural: {
          fr: "faire appliquer, s'imposer",
          en: "To enforce / assert oneself",
        },
        literal: {
          fr: "durch- (de bout en bout vs percer à jour) + mettre en place",
          en: "To set through obstacle",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « durchgesetzt »).",
          en: "Enforcing rules uses Perfekt (Present Perfect): 'Er hat seine Meinung durchgesetzt' ('He enforced his opinion').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er setzt seinen Willen durch.",
            v2Token: "setzt",
            closingToken: "durch",
            natural: {
              fr: "Il impose sa volonté.",
              en: "He asserts his will.",
            },
            literal: {
              fr: "Il pousse sa volonté de-bout-en-bout [durch].",
              en: "He sets his will through.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat das Gesetz durchgesetzt.",
            v2Token: "hat",
            closingToken: "durchgesetzt",
            natural: {
              fr: "Elle a fait appliquer la loi.",
              en: "She enforced the law.",
            },
            literal: {
              fr: "Elle a la loi imposée [durch-ge-setzt].",
              en: "She has the law through-set.",
            },
          },
          nebensatz: {
            germanPlain: "Er weiß, wie man sich durchsetzt.",
            v2Token: "durchsetzt",
            closingToken: "",
            natural: {
              fr: "Il sait comment s'imposer.",
              en: "He knows how to assert oneself.",
            },
            literal: {
              fr: "Il sait comment on soi-même impose [durchsetzt].",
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
        syllables: "ü·ber·set·zen",
        syllablesWithLength: "ǖ·ber·set·zen",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_uebersetzen_insep_01",
        stressVariantNote: {
          fr: "Accent sur über- (séparable, übergesetzt) : faire passer sur l'autre rive (traversier).",
          en: "Stress on über- (separable, übergesetzt): ferry physically across water.",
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
        l1PhoneticsTip: {
          fr: "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable). Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec).",
          en: "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split. Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Repère québécois : sens physique spatial (prendre le traversier d'une rive à l'autre) -> accent sur « über- », séparable avec « ist übergesetzt ».",
          en: "Literal spatial movement ('set OVER water' by ferry) -> stressed 'ÜBER·setzen', separable ('setzt ... über').",
        },
        natural: {
          fr: "traverser en traversier ou bateau",
          en: "To ferry across",
        },
        literal: {
          fr: "über- (par-dessus) + poser sur l'autre rive",
          en: "Set across to the other bank",
        },
        spokenRegisterNote: {
          fr: "Sens concret spatial -> séparable (Die Fähre setzt am Wannsee über).",
          en: "Concrete spatial crossing -> separable (Die Fähre setzt am Wannsee über).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Fähre setzt jede Stunde nach Kladow über.",
            v2Token: "setzt",
            closingToken: "über",
            natural: {
              fr: "Le traversier passe vers Kladow toutes les heures.",
              en: "The ferry crosses to Kladow every hour.",
            },
            literal: {
              fr: "Le traversier pose chaque heure vers Kladow par-dessus [über].",
              en: "The ferry sets hourly to Kladow across.",
            },
          },
          perfekt: {
            germanPlain: "Wir sind mit der Fähre über den Wannsee übergesetzt.",
            v2Token: "sind",
            closingToken: "übergesetzt",
            natural: {
              fr: "Nous avons traversé le Wannsee en traversier.",
              en: "We ferried across Lake Wannsee.",
            },
            literal: {
              fr: "Nous sommes en traversier traversés [über-ge-setzt].",
              en: "We are by ferry across-set.",
            },
          },
          nebensatz: {
            germanPlain: "Wir warten am Steg, bis die Fähre übersetzt.",
            v2Token: "bis",
            closingToken: "übersetzt",
            natural: {
              fr: "Nous attendons au quai jusqu'à ce que le traversier passe.",
              en: "We wait at the pier until the ferry crosses.",
            },
            literal: {
              fr: "Jusqu'à ce que le traversier par-dessus-pose [übersetzt].",
              en: "Until the ferry across-sets.",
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
        syllables: "ü·ber·set·zen",
        syllablesWithLength: "ǖ·ber·set·zen",
        stressedSyllableIndex: 2,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_uebersetzen_sep_01",
        stressVariantNote: {
          fr: "Accent sur -set- (inséparable, sans -ge-) : traduire d'une langue à l'autre.",
          en: "Stress on -set- (inseparable, no -ge-): translate between languages.",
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
        l1PhoneticsTip: {
          fr: "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ». Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec).",
          en: "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD'). Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Sens abstrait (« transposer d'une langue à l'autre = traduire ») -> accent sur « -set- », toujours soudé et sans « -ge- » (« ich habe den Text übersetzt »).",
          en: "Exact cognate parallel to Latin 'trans-late' ('carry across' -> 'über-SETzen'): stem-stressed, welded in V2, ZERO '-ge-' in Perfekt.",
        },
        natural: {
          fr: "traduire (une langue)",
          en: "To translate",
        },
        literal: {
          fr: "über- (transfert) + transposer dans une autre langue",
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
              fr: "Elle traduit [übersetzt, soudé en Pos. 2] le diplôme.",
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
              fr: "Il a le rapport traduit [übersetzt, sans ge-].",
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
              fr: "Qu'un professionnel l'acte traduise [übersetzt].",
              en: "That a pro translate the certificate.",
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
    syllablesWithLength: "sit·zen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
    },
    l1Bridge: {
      fr: "Position statique (Wo -> Datif) : « être assis » se dit en un seul verbe fort (« sitzen / saß / gesessen »), sans pronom réfléchi contrairement à « s'asseoir » (« sich setzen »).",
      en: "Direct Germanic cognate: intransitive 'sit / sat' <-> 'sitzen / saß / gesessen' (Grimm shift: German tz/ß = English t). Static location takes Dative ('auf dem Stuhl').",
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
      fr: "En Allemagne du Nord et à Berlin, « sitzen » forme son Perfekt avec « haben » : « Wir haben im Café gesessen » (« On était assis au café »).",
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
        syllablesWithLength: "be·sit·zen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "saß",
        partizipII: "besessen",
        cefr: "B1",
        frequencyRank: 163,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-zit-tsène",
          en: "be-ZIT-zen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Direct Germanic cognate: intransitive 'sit / sat' <-> 'sitzen / saß / gesessen' (Grimm shift: German tz/ß = English t).",
        },
        natural: {
          fr: "posséder, détenir",
          en: "To possess / own",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + occuper une place assise",
          en: "To sit upon property / own",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « besessen »).",
          en: 'Ownership is predominantly spoken in Präsens: "Er besitzt zwei Häuser" ("He owns two houses").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er besitzt ein schönes Haus am See.",
            v2Token: "besitzt",
            closingToken: "",
            natural: {
              fr: "Il possède une belle maison au bord du lac.",
              en: "He owns a beautiful house by the lake.",
            },
            literal: {
              fr: "Il détient [besitzt] une belle maison au lac.",
              en: "He possesses a beautiful house at-the lake.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat viel Land besessen.",
            v2Token: "hat",
            closingToken: "besessen",
            natural: {
              fr: "Elle a possédé beaucoup de terres.",
              en: "She owned a lot of land.",
            },
            literal: {
              fr: "Elle a beaucoup de terrain détenu [besessen, sans ge-].",
              en: "She has much land possessed.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass er ein Auto besitzt.",
            v2Token: "besitzt",
            closingToken: "",
            natural: {
              fr: "Je sais qu'il possède une voiture.",
              en: "I know that he owns a car.",
            },
            literal: {
              fr: "Je sais qu'il une voiture détient [besitzt].",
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
    syllablesWithLength: "lē·gen",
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
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Paire géométrique à plat : « legen » = coucher / déposer à plat (régulier « legte », Wohin -> Accusatif), à distinguer de « liegen » = être étendu à plat (statique Wo -> Datif).",
      en: "Direct Germanic cognate: American English transitive 'lay' ('lay the book down' = 'leg das Buch hin'), paired with intransitive 'liegen' ('lie').",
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
      fr: "À l'oral on emploie le Perfekt : « Ich habe den Schlüssel auf den Tisch gelegt » (« J'ai posé la clé sur la table »).",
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
        syllablesWithLength: "ab·lē·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "legte",
        partizipII: "abgelegt",
        cefr: "B1",
        frequencyRank: 312,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-lé-gène",
          en: "AHP-lay-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Au sens propre « enlever son manteau », et en allemand formel « eine Prüfung ablegen » (passer un examen) ou « Rechenschaft ablegen » (rendre des comptes).",
          en: "Literally 'lay off' (take off your coat), and formally 'eine Prüfung ablegen' (take/sit an official exam) or file documents away.",
        },
        natural: {
          fr: "ôter un manteau, passer un examen",
          en: "To take off coat / pass exam",
        },
        literal: {
          fr: "ab- (détachement / retrait) + mettre à l'horizontale",
          en: "To lay off / deposit",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « abgelegt »).",
          en: "Taking off coats or taking exams uses Perfekt (Present Perfect): 'Er hat die Prüfung erfolgreich abgelegt' ('He passed/took the exam successfully').",
        },
        falseFriendAlert: {
          fr: "Collocation officielle : « eine Prüfung ablegen » = passer un examen ; « Rechenschaft ablegen » = rendre des comptes.",
          en: "Key formal collocations: 'eine Prüfung ablegen' = sit an exam; 'Rechenschaft ablegen' = render account.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er legt seinen Mantel ab.",
            v2Token: "legt",
            closingToken: "ab",
            natural: {
              fr: "Il retire son manteau.",
              en: "He takes off his coat.",
            },
            literal: {
              fr: "Il dépose son manteau de-côté [ab].",
              en: "He lays his coat off.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat die Prüfung abgelegt.",
            v2Token: "hat",
            closingToken: "abgelegt",
            natural: {
              fr: "Elle a passé l'examen.",
              en: "She took/passed the exam.",
            },
            literal: {
              fr: "Elle a l'examen déposé-officiellement [ab-ge-legt].",
              en: "She has the exam off-laid.",
            },
          },
          nebensatz: {
            germanPlain: "Er freut sich, dass er die Prüfung ablegt.",
            v2Token: "ablegt",
            closingToken: "",
            natural: {
              fr: "Il est content de passer l'examen.",
              en: "He is glad to take the exam.",
            },
            literal: {
              fr: "Il se réjouit qu'il l'examen passe [ablegt].",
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
        syllables: "ü·ber·le·gen",
        syllablesWithLength: "ǖ·ber·lē·gen",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "legte",
        partizipII: "überlegt",
        cefr: "A2",
        frequencyRank: 126,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "u-bair-LÉ-gène",
          en: "ue-ber-LAY-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Préfixe à bascule « über- » : accentué (séparable) = franchir physiquement ; non accentué (inséparable, sans « -ge- ») = sens abstrait (traduire, virer, omettre).",
          en: "Dual-stress Wechselpräfix 'über-' (<-> English 'over-'): stressed = literal physical crossing; unstressed = abstract (translate, wire funds, overlook: just like English 'overlook'!). Direct Germanic cognate: American English transitive 'lay' ('lay the book down' = 'leg das Buch hin'), paired with intransitive 'liegen' ('lie').",
        },
        natural: {
          fr: "réfléchir, peser le pour et le contre",
          en: "To consider / ponder",
        },
        literal: {
          fr: "über- (par-dessus (accent préfixe) vs transfert (accent radical)) + mettre à l'horizontale",
          en: "To lay over in mind",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « überlegt »).",
          en: "Pondering options uses Perfekt (Present Perfect): 'Ich habe mir das gut überlegt' ('I thought it through carefully').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er überlegt seine Antwort genau.",
            v2Token: "überlegt",
            closingToken: "",
            natural: {
              fr: "Il pèse soigneusement sa réponse.",
              en: "He considers his answer carefully.",
            },
            literal: {
              fr: "Il soupèse [überlegt] sa réponse exactement.",
              en: "He considers his answer exactly.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe mir das gut überlegt.",
            v2Token: "habe",
            closingToken: "überlegt",
            natural: {
              fr: "J'y ai bien réfléchi.",
              en: "I thought it over carefully.",
            },
            literal: {
              fr: "J'ai pour-moi cela bien réfléchi [überlegt, sans ge-].",
              en: "I have to-me that well considered.",
            },
          },
          nebensatz: {
            germanPlain: "Gib mir Zeit, während ich es mir überlege.",
            v2Token: "überlege",
            closingToken: "",
            natural: {
              fr: "Donne-moi un instant pendant que j'y réfléchis.",
              en: "Give me time while I think it over.",
            },
            literal: {
              fr: "Donne-moi du temps pendant que je cela pour-moi soupèse [überlege].",
              en: "Give me time while I it to-me consider.",
            },
          },
        },
      },
      {
        id: "lex_v_widerlegen_01",
        rootId: "root_v_legen",
        prefixId: "pfx_wider_insep",
        prefix: "wider-",
        verb: "widerlegen",
        syllables: "wi·der·le·gen",
        syllablesWithLength: "wī·der·lē·gen",
        stressedSyllableIndex: 2,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "legte",
        partizipII: "widerlegt",
        cefr: "C1",
        frequencyRank: 495,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "vi-deur-LÉ-gueun",
          en: "vee-der-LAY-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
        },
        l1Bridge: {
          fr: "Vocabulaire d'audit et d'argumentation : « wider- » (contre, sans e) + « legen » (déposer une preuve) = réfuter une thèse par les faits.",
          en: "Germanic 'wider-' (cognate with English 'with-' in 'withstand' = against) + 'legen' ('lay evidence against' = refute/disprove).",
        },
        natural: {
          fr: "réfuter, infirmer par des preuves",
          en: "To refute / disprove",
        },
        literal: {
          fr: "wider- (contre, sans e !) + poser une preuve contraire",
          en: "Lay evidence against",
        },
        falseFriendAlert: {
          fr: "Orthographe dyslexie critique : wider- (sans 'e') = contre / réfuter ; wieder- (avec 'ie') = de nouveau.",
          en: "Critical spelling distinction: wider- (no 'e') = against/refute; wieder- (with 'ie') = again.",
        },
        spokenRegisterNote: {
          fr: "Toujours inséparable sans -ge- : Der Bericht hat den Verdacht klar widerlegt.",
          en: "Always inseparable without -ge-: Der Bericht hat den Verdacht klar widerlegt.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Beleg widerlegt diese Behauptung eindeutig.",
            v2Token: "widerlegt",
            closingToken: "",
            natural: {
              fr: "La pièce justificative réfute clairement cette affirmation.",
              en: "The voucher unequivocally refutes this claim.",
            },
            literal: {
              fr: "La pièce réfute [widerlegt, soudé] cette affirmation.",
              en: "The voucher disproves (welded) this claim.",
            },
          },
          perfekt: {
            germanPlain: "Die Prüfung hat den ersten Verdacht vollständig widerlegt.",
            v2Token: "hat",
            closingToken: "widerlegt",
            natural: {
              fr: "L'audit a totalement infirmé le premier soupçon.",
              en: "The audit completely disproved the initial suspicion.",
            },
            literal: {
              fr: "L'audit a le soupçon réfuté [widerlegt, sans ge-].",
              en: "The audit has refuted the suspicion.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist gut, dass die Studie das Vorurteil widerlegt.",
            v2Token: "dass",
            closingToken: "widerlegt",
            natural: {
              fr: "C'est une bonne chose que l'étude réfute ce préjugé.",
              en: "It is good that the study refutes the prejudice.",
            },
            literal: {
              fr: "Que l'étude le préjugé réfute [widerlegt].",
              en: "That the study disproves the prejudice.",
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
    syllablesWithLength: "hän·gen",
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
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Double mécanique : intransitif fort (« das Bild hing / hat gehangen » = le cadre était accroché, Datif) mais transitif régulier faible quand on accroche qqch (« ich hängte / habe gehängt », Accusatif).",
      en: "Direct Germanic cognate: 'hang / hung' (intransitive state: 'hing / gehangen' + Dative; transitive action of hanging an object or email attachment: 'hängte / gehängt' + Accusative).",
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
      fr: "Au bureau, son dérivé « anhängen » sert tous les jours pour les pièces jointes d'un courriel : « Ich habe die Datei angehängt ».",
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
        syllablesWithLength: "ab·hän·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "von + Dat",
        praeteritumRoot: "hing",
        partizipII: "abgehangen",
        cefr: "B1",
        frequencyRank: 165,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ABE-reng-gène",
          en: "AHP-heng-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Signifie « dépendre de » avec « von + Datif » (« Das hängt vom Wetter ab »). En argot berlinois, « abhängen » tout seul veut aussi dire « chiller / flâner » !",
          en: "Exact structural match to English 'depend' (Latin de-pendere = 'hang from' -> 'abhängen von + Dative'!). In casual slang, 'abhängen' also means 'hang out / chill'!",
        },
        natural: {
          fr: "dépendre de",
          en: "To depend on / hang out",
        },
        literal: {
          fr: "ab- (détachement / retrait) + être suspendu",
          en: "To hang down from condition",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « abgehangen »).",
          en: 'The idiom is spoken 90%+ in Präsens: "Das hängt davon ab" ("That depends on it").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das hängt vom Wetter ab.",
            v2Token: "hängt",
            closingToken: "ab",
            natural: {
              fr: "Cela dépend de la météo.",
              en: "That depends on the weather.",
            },
            literal: {
              fr: "Cela pend de la météo en-dépendance [ab].",
              en: "That hangs from-the weather off.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben am Wochenende abgehangen.",
            v2Token: "haben",
            closingToken: "abgehangen",
            natural: {
              fr: "Nous avons relaxé tranquillement en fin de semaine.",
              en: "We hung out over the weekend.",
            },
            literal: {
              fr: "Nous avons la fin de semaine décompressé [ab-ge-hangen].",
              en: "We have on-the weekend off-hung.",
            },
          },
          nebensatz: {
            germanPlain: "Wir entscheiden, sobald es davon abhängt.",
            v2Token: "abhängt",
            closingToken: "",
            natural: {
              fr: "Nous trancherons dès que cela en dépendra.",
              en: "We will decide as soon as it depends on that.",
            },
            literal: {
              fr: "Nous décidons dès que cela de-là dépend [abhängt].",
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
        syllablesWithLength: "an·hän·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "an + Akk",
        praeteritumRoot: "hängte",
        partizipII: "angehängt",
        cefr: "A2",
        frequencyRank: 232,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "ANE-reng-gène",
          en: "AHN-heng-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Action transitive régulière faible (« hängte an / hat angehängt ») : le verbe standard pour mettre une pièce jointe dans un courriel (« der Anhang »).",
          en: "Transitive weak conjugation ('hängte an / hat angehängt'): standard office verb for attaching a file to an email ('im Anhang' = attached).",
        },
        natural: {
          fr: "joindre un fichier (courriel), accrocher",
          en: "To attach (file) / append",
        },
        literal: {
          fr: "an- (contact / mise en marche) + être suspendu",
          en: "To hang onto object",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angehängt »).",
          en: 'Attaching email files uses Perfekt: "Ich habe die Datei angehängt" ("I attached the file").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er hängt die Datei an die E-Mail an.",
            v2Token: "hängt",
            closingToken: "an",
            natural: {
              fr: "Il joint le fichier au courriel.",
              en: "He attaches the file to the email.",
            },
            literal: {
              fr: "Il accroche le fichier au courriel au-contact [an].",
              en: "He hangs the file on the email onto.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe das Dokument angehängt.",
            v2Token: "habe",
            closingToken: "angehängt",
            natural: {
              fr: "J'ai joint le document.",
              en: "I attached the document.",
            },
            literal: {
              fr: "J'ai le document accroché [an-ge-hängt].",
              en: "I have the document onto-hung.",
            },
          },
          nebensatz: {
            germanPlain: "Prüfe, ob du die Datei anhängst.",
            v2Token: "anhängst",
            closingToken: "",
            natural: {
              fr: "Vérifie bien si tu joins le fichier.",
              en: "Check if you attach the file.",
            },
            literal: {
              fr: "Vérifie si tu le fichier accroches [anhängst].",
              en: "Check if you the file onto-hang.",
            },
          },
        },
      },
    ],
  },
];
