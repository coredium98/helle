import type { VerbRoot } from "../schemas";

export const VERB_ROOTS_ACTION: VerbRoot[] = [
  {
    id: "root_v_machen",
    categoryId: "cat_action",
    root: "machen",
    syllables: "ma·chen",
    syllablesWithLength: "ma·chen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 7,
    presentDuStem: "mach",
    presentErForm: "macht",
    praeteritumIch: "machte",
    partizipII: "gemacht",
    auxiliary: "hat",
    phonetics: {
      fr: "MAK-ène",
      en: "MAKH-en",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
    },
    l1Bridge: {
      fr: "Verbe passe-partout ultra-régulier (« machen / machte / gemacht »). Ses briques séparables remplacent quatre verbes français : « aufmachen » (ouvrir), « zumachen » (fermer), « anmachen » (allumer), « ausmachen » (éteindre).",
      en: "Direct Germanic cognate: 'make' (Grimm shift: German -ch- = English -k-). Covers both English 'make' and 'do' ('Mach dir keine Sorgen' = 'Don't worry').",
    },
    natural: {
      fr: "faire, fabriquer",
      en: "To make / do / render",
    },
    literal: {
      fr: "produire une action",
      en: "To make / do / put into a state",
    },
    spokenTense: "Perfekt (Present Perfect) & Präsens (Present Tense)",
    spokenExplanation: {
      fr: "Numéro 1 de l'oral berlinois au Perfekt : « Was hast du am Wochenende gemacht? » (« Qu'est-ce que t'as fait en fin de semaine ? »).",
      en: "Doing something in the past is almost 100% Perfekt (Present Perfect) in conversation: 'Was hast du gemacht?' ('What did you do?').",
    },
    derivatives: [
      {
        id: "lex_v_anmachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_an_sep",
        prefix: "an-",
        verb: "anmachen",
        syllables: "an·ma·chen",
        syllablesWithLength: "an·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "angemacht",
        cefr: "A1",
        frequencyRank: 112,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ANE-mak-ène",
          en: "AHN-makh-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
          en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt). Direct Germanic cognate: 'make' (Grimm shift: German -ch- = English -k-).",
        },
        natural: {
          fr: "allumer (lumière, appareil)",
          en: "To turn on / switch on",
        },
        literal: {
          fr: "an- (contact / mise en marche) + produire une action",
          en: "To make on",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « angemacht »).",
          en: "Turning on a light/appliance is spoken in Perfekt (Present Perfect): 'Wer hat das Licht angemacht?' ('Who turned on the light?').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er macht das Licht im Büro an.",
            v2Token: "macht",
            closingToken: "an",
            natural: {
              fr: "Il allume la lumière au bureau.",
              en: "He turns on the light in the office.",
            },
            literal: {
              fr: "Il fait la lumière dans le bureau en-marche [an].",
              en: "He makes the light in-the office on.",
            },
          },
          perfekt: {
            germanPlain: "Wer hat die Heizung angemacht?",
            v2Token: "hat",
            closingToken: "angemacht",
            natural: {
              fr: "Qui a allumé le chauffage ?",
              en: "Who turned on the heating?",
            },
            literal: {
              fr: "Qui a le chauffage en-marche-fait [an-ge-macht] ?",
              en: "Who has the heating on-made?",
            },
          },
          nebensatz: {
            germanPlain: "Es ist dunkel, sodass er die Lampe anmacht.",
            v2Token: "anmacht",
            closingToken: "",
            natural: {
              fr: "Il fait sombre, si bien qu'il allume la lampe.",
              en: "It is dark, so he turns on the lamp.",
            },
            literal: {
              fr: "Il fait sombre, de sorte qu'il la lampe en-marche-fait [anmacht].",
              en: "It is dark so-that he the lamp on-makes.",
            },
          },
        },
      },
      {
        id: "lex_v_ausmachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausmachen",
        syllables: "aus·ma·chen",
        syllablesWithLength: "aus·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "ausgemacht",
        cefr: "A1",
        frequencyRank: 118,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-mak-ène",
          en: "OWS-makh-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Double sens berlinois essentiel : 1) fermer/éteindre une lumière ou un appareil ; 2) fixer un rendez-vous (« Wollen wir einen Termin ausmachen? ») ; et « Das macht nichts aus » = « Ça ne dérange pas ».",
          en: "Triple everyday utility: 1) turn off a light/device, 2) set up an appointment ('einen Termin ausmachen'), 3) 'make a difference / matter' ('Macht es dir was aus?' = 'Do you mind?').",
        },
        natural: {
          fr: "éteindre, convenir de",
          en: "To turn off / switch off / agree on",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + produire une action",
          en: "To make off",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgemacht »).",
          en: "Turning off devices uses Perfekt (Present Perfect): 'Hast du den Herd ausgemacht?' ('Did you turn off the stove?').",
        },
        falseFriendAlert: {
          fr: "Polysémie clé : éteindre un appareil OU convenir d'un rendez-vous (« einen Termin ausmachen »).",
          en: "Do not confuse with English 'make out': in Berlin it means 'turn off', 'schedule an appointment', or 'matter/bother'.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Vor dem Schlafen macht er den Fernseher aus.",
            v2Token: "macht",
            closingToken: "aus",
            natural: {
              fr: "Avant de dormir, il éteint le téléviseur.",
              en: "Before sleeping he turns off the TV.",
            },
            literal: {
              fr: "Avant le dormir fait-il le téléviseur éteint [aus].",
              en: "Before the sleeping makes he the TV off.",
            },
          },
          perfekt: {
            germanPlain: "Hast du den Herd ausgemacht?",
            v2Token: "Hast",
            closingToken: "ausgemacht",
            natural: {
              fr: "As-tu éteint la cuisinière ?",
              en: "Did you turn off the stove?",
            },
            literal: {
              fr: "As-tu la cuisinière éteinte-faite [aus-ge-macht] ?",
              en: "Have you the stove off-made?",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, das Licht auszumachen.",
            v2Token: "auszumachen",
            closingToken: "",
            natural: {
              fr: "N'oublie pas d'éteindre la lumière.",
              en: "Don't forget to turn off the light.",
            },
            literal: {
              fr: "N'oublie pas la lumière éteinte-à-faire [aus-zu-machen].",
              en: "Forget not the light off-to-make.",
            },
          },
        },
      },
      {
        id: "lex_v_aufmachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufmachen",
        syllables: "auf·ma·chen",
        syllablesWithLength: "auf·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "aufgemacht",
        cefr: "A1",
        frequencyRank: 92,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OFF-mak-ène",
          en: "OWF-makh-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »).",
          en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2). Direct Germanic cognate: 'make' (Grimm shift: German -ch- = English -k-).",
        },
        natural: {
          fr: "ouvrir (porte, fenêtre)",
          en: "To open (door, window)",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + produire une action",
          en: "To make up / open up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « aufgemacht »).",
          en: "Opening a door/window in past uses Perfekt (Present Perfect): 'Er hat das Fenster aufgemacht' ('He opened the window').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Lukas macht das Fenster im Zimmer auf.",
            v2Token: "macht",
            closingToken: "auf",
            natural: {
              fr: "Lukas ouvre la fenêtre dans la chambre.",
              en: "Lukas opens the window in the room.",
            },
            literal: {
              fr: "Lukas fait la fenêtre dans la pièce ouverte [auf].",
              en: "Lukas makes the window in-the room up.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Tür für den Gast aufgemacht.",
            v2Token: "hat",
            closingToken: "aufgemacht",
            natural: {
              fr: "Il a ouvert la porte à l'invité.",
              en: "He opened the door for the guest.",
            },
            literal: {
              fr: "Il a la porte pour l'invité ouverte-faite [auf-ge-macht].",
              en: "He has the door for the guest up-made.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist heiß, weshalb er das Fenster aufmacht.",
            v2Token: "aufmacht",
            closingToken: "",
            natural: {
              fr: "Il fait chaud, c'est pourquoi il ouvre la fenêtre.",
              en: "It is hot, which is why he opens the window.",
            },
            literal: {
              fr: "Il fait chaud, pourquoi il la fenêtre ouverte-fait [aufmacht].",
              en: "It is hot which-is-why he the window up-makes.",
            },
          },
        },
      },
      {
        id: "lex_v_zumachen_01",
        rootId: "root_v_machen",
        prefixId: "pfx_zu_sep",
        prefix: "zu-",
        verb: "zumachen",
        syllables: "zu·ma·chen",
        syllablesWithLength: "zū·ma·chen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "machte",
        partizipII: "zugemacht",
        cefr: "A1",
        frequencyRank: 102,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "TSOU-mak-ène",
          en: "TSOO-makh-en",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « zu- » (fermeture ou direction ciblée, entraîne très souvent le Datif !).",
          en: "Separable particle 'zu-' <-> English 'shut / toward' (close something or direct attention toward a Dative recipient). Direct Germanic cognate: 'make' (Grimm shift: German -ch- = English -k-).",
        },
        natural: {
          fr: "fermer",
          en: "To close / shut",
        },
        literal: {
          fr: "zu- (fermé / orienté vers) + produire une action",
          en: "To make to / close up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « zugemacht »).",
          en: "Closing doors/stores uses Perfekt (Present Perfect): 'Die Geschäfte haben zugemacht' ('The shops closed / have closed').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Es zieht stark, er macht die Tür zu.",
            v2Token: "macht",
            closingToken: "zu",
            natural: {
              fr: "Il y a un fort courant d'air, il ferme la porte.",
              en: "There is a strong draft, so he closes the door.",
            },
            literal: {
              fr: "Ça tire fort, il fait la porte fermée [zu].",
              en: "It drafts strongly he makes the door to.",
            },
          },
          perfekt: {
            germanPlain: "Die Geschäfte haben um 20 Uhr zugemacht.",
            v2Token: "haben",
            closingToken: "zugemacht",
            natural: {
              fr: "Les magasins ont fermé à 20 h.",
              en: "The stores closed at 8 PM.",
            },
            literal: {
              fr: "Les magasins ont à 20 h fermé-fait [zu-ge-macht].",
              en: "The stores have at 20 o'clock to-made.",
            },
          },
          nebensatz: {
            germanPlain: "Ich bitte dich, dass du die Tür zumachst.",
            v2Token: "zumachst",
            closingToken: "",
            natural: {
              fr: "Je te prie de fermer la porte.",
              en: "I ask you to close the door.",
            },
            literal: {
              fr: "Je te prie que tu la porte fermée-fasses [zumachst].",
              en: "I ask you that you the door to-make.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_lassen",
    categoryId: "cat_action",
    root: "lassen",
    syllables: "las·sen",
    syllablesWithLength: "las·sen",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 20,
    presentDuStem: "läss",
    presentErForm: "lässt",
    praeteritumIch: "ließ",
    partizipII: "gelassen",
    auxiliary: "hat",
    phonetics: {
      fr: "LAS-sène",
      en: "LAHS-sen",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Allié direct du français québécois « laisser » ET « faire faire » : « Ich lasse mein Rad reparieren » = « Je fais réparer mon vélo » ; « Ich habe den Schlüssel zu Hause gelassen » = « J'ai laissé ma clé à la maison ».",
      en: "Direct Germanic cognate: 'let' (Grimm shift: German -ss- = English -t-). Covers both 'let/leave behind' AND causative 'have something done' ('Ich lasse es prüfen' = 'I'm having it audited').",
    },
    natural: {
      fr: "laisser, faire faire",
      en: "To let / allow / leave",
    },
    literal: {
      fr: "permettre ou quitter",
      en: "To let / allow / leave behind",
    },
    spokenTense: "Perfekt (Present Perfect) & Präsens (Present Tense)",
    spokenExplanation: {
      fr: "Au Perfekt parlé : « Ich habe meine Tasche im Büro gelassen » (« J'ai laissé mon sac au bureau »).",
      en: "Leaving things behind in past uses Perfekt (Present Perfect): 'Ich habe die Schlüssel gelassen' ('I left the keys').",
    },
    derivatives: [
      {
        id: "lex_v_verlassen_01",
        rootId: "root_v_lassen",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verlassen",
        syllables: "ver·las·sen",
        syllablesWithLength: "ver·las·sen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk / auf + Akk (sich)",
        praeteritumRoot: "ließ",
        partizipII: "verlassen",
        cefr: "A2",
        frequencyRank: 110,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "fair-LAS-sène",
          en: "fehr-LAHS-sen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Direct Germanic cognate: 'let' (Grimm shift: German -ss- = English -t-). Watch government: '+ Akk / auf + Akk (sich)'.",
        },
        natural: {
          fr: "quitter, compter sur",
          en: "To leave / abandon / rely on",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + permettre ou quitter",
          en: "To for-let / leave behind",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verlassen »).",
          en: "Leaving a place in spoken German uses Perfekt (Present Perfect): 'Er hat das Büro verlassen' ('He left the office').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er verlässt das Büro um 17 Uhr.",
            v2Token: "verlässt",
            closingToken: "",
            natural: {
              fr: "Il quitte le bureau à 17 h.",
              en: "He leaves the office at 5 PM.",
            },
            literal: {
              fr: "Il délaisse [verlässt] le bureau à 17 h.",
              en: "He for-lets the office at 17 o'clock.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat die Stadt verlassen.",
            v2Token: "hat",
            closingToken: "verlassen",
            natural: {
              fr: "Elle a quitté la ville.",
              en: "She left the city.",
            },
            literal: {
              fr: "Elle a la ville quitté [verlassen, sans ge-].",
              en: "She has the city for-let.",
            },
          },
          nebensatz: {
            germanPlain: "Du kannst dich voll auf mich verlassen.",
            v2Token: "verlassen",
            closingToken: "",
            natural: {
              fr: "Tu peux compter entièrement sur moi.",
              en: "You can fully rely on me.",
            },
            literal: {
              fr: "Tu peux toi pleinement sur moi reposer [verlassen].",
              en: "You can yourself fully on me for-let.",
            },
          },
        },
      },
      {
        id: "lex_v_zulassen_01",
        rootId: "root_v_lassen",
        prefixId: "pfx_zu_sep",
        prefix: "zu-",
        verb: "zulassen",
        syllables: "zu·las·sen",
        syllablesWithLength: "zū·las·sen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "ließ",
        partizipII: "zugelassen",
        cefr: "B2",
        frequencyRank: 268,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "TSOU-las-sène",
          en: "TSOO-lahs-sen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
        },
        l1Bridge: {
          fr: "Brique séparable « zu- » (fermeture ou direction ciblée, entraîne très souvent le Datif !).",
          en: "Separable particle 'zu-' <-> English 'shut / toward' (close something or direct attention toward a Dative recipient). Direct Germanic cognate: 'let' (Grimm shift: German -ss- = English -t-).",
        },
        natural: {
          fr: "autoriser, immatriculer",
          en: "To allow / admit / permit",
        },
        literal: {
          fr: "zu- (fermé / orienté vers) + permettre ou quitter",
          en: "To let to / allow access",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « zugelassen »).",
          en: "Allowing an exception is Präsens (Present Tense): 'Das lässt keine Ausnahme zu' ('That permits no exception').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Gesetz lässt keine Ausnahme zu.",
            v2Token: "lässt",
            closingToken: "zu",
            natural: {
              fr: "La loi n'autorise aucune exception.",
              en: "The law permits no exception.",
            },
            literal: {
              fr: "La loi ne laisse aucune exception ouverte [zu].",
              en: "The law lets no exception to.",
            },
          },
          perfekt: {
            germanPlain: "Die Behörde hat den Antrag sofort zugelassen.",
            v2Token: "hat",
            closingToken: "zugelassen",
            natural: {
              fr: "L'administration a immédiatement autorisé la demande.",
              en: "The agency approved the application right away.",
            },
            literal: {
              fr: "L'autorité a la demande aussitôt admise [zu-ge-lassen].",
              en: "The authority has the application immediately to-let.",
            },
          },
          nebensatz: {
            germanPlain: "Er hofft, dass man den Antrag zulässt.",
            v2Token: "zulässt",
            closingToken: "",
            natural: {
              fr: "Il espère que l'on acceptera la demande.",
              en: "He hopes that the application will be permitted.",
            },
            literal: {
              fr: "Il espère qu'on la demande admette [zulässt].",
              en: "He hopes that one the application to-lets.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_arbeiten",
    categoryId: "cat_action",
    root: "arbeiten",
    syllables: "ar·bei·ten",
    syllablesWithLength: "ar·bei·ten",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 26,
    presentDuStem: "arbeit",
    presentErForm: "arbeitet",
    praeteritumIch: "arbeitete",
    partizipII: "gearbeitet",
    auxiliary: "hat",
    phonetics: {
      fr: "AR-baïe-tène",
      en: "AHR-by-ten",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Le radical se termine par « -t », donc on insère un « -e- » de confort phonétique : « du arbeitest, er arbeitet, gearbeitet ».",
      en: "Stem ends in '-t', so German inserts a cushion '-e-' before endings: 'du arbeitest, er arbeitet, gearbeitet' (just like English adds a syllable in 'waited').",
    },
    natural: {
      fr: "travailler",
      en: "To work",
    },
    literal: {
      fr: "fournir un travail",
      en: "To work / Perform labor or tasks",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "S'emploie au Perfekt pour le passé, mais au présent avec « seit » si tu y travailles encore : « Ich arbeite seit Mai in Berlin » (« Je travaille à Berlin depuis mai »).",
      en: "Current employment is spoken in Präsens (Present Tense) ('Ich arbeite bei Siemens' : 'I work at Siemens'); past work uses Perfekt (Present Perfect) ('Er hat viel gearbeitet' : 'He worked a lot').",
    },
    derivatives: [
      {
        id: "lex_v_ausarbeiten_01",
        rootId: "root_v_arbeiten",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausarbeiten",
        syllables: "aus·ar·bei·ten",
        syllablesWithLength: "aus·ar·bei·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "arbeitete",
        partizipII: "ausgearbeitet",
        cefr: "B2",
        frequencyRank: 412,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-ar-baïe-tène",
          en: "OWS-ahr-by-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Stem ends in '-t', so German inserts a cushion '-e-' before endings: 'du arbeitest, er arbeitet, gearbeitet' (just like English adds a syllable in 'waited').",
        },
        natural: {
          fr: "élaborer, rédiger en détail",
          en: "To draft / elaborate",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + fournir un travail",
          en: "To work out completely",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgearbeitet »).",
          en: "Drafting plans uses Perfekt (Present Perfect): 'Das Team hat ein Konzept ausgearbeitet' ('The team worked out a concept').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Team arbeitet den Plan aus.",
            v2Token: "arbeitet",
            closingToken: "aus",
            natural: {
              fr: "L'équipe élabore le plan en détail.",
              en: "The team works out the plan.",
            },
            literal: {
              fr: "L'équipe travaille le plan jusqu'au-bout [aus].",
              en: "The team works the plan out.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Projekt ausgearbeitet.",
            v2Token: "haben",
            closingToken: "ausgearbeitet",
            natural: {
              fr: "Ils ont rédigé le projet complet.",
              en: "They drafted the project.",
            },
            literal: {
              fr: "Ils ont le projet à-fond-travaillé [aus-ge-arbeitet].",
              en: "They have the project out-worked.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, dass wir das Konzept ausarbeiten.",
            v2Token: "ausarbeiten",
            closingToken: "",
            natural: {
              fr: "L'important est que nous élaborions le concept.",
              en: "It is important that we elaborate the concept.",
            },
            literal: {
              fr: "Important est que nous le concept à-fond-travaillions [ausarbeiten].",
              en: "Important is that we the concept out-work.",
            },
          },
        },
      },
      {
        id: "lex_v_verarbeiten_01",
        rootId: "root_v_arbeiten",
        prefixId: "pfx_ver_insep",
        prefix: "ver-",
        verb: "verarbeiten",
        syllables: "ver·ar·bei·ten",
        syllablesWithLength: "ver·ar·bei·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "arbeitete",
        partizipII: "verarbeitet",
        cefr: "B2",
        frequencyRank: 335,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "fair-AR-baïe-tène",
          en: "fehr-AHR-by-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
          en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt. Stem ends in '-t', so German inserts a cushion '-e-' before endings: 'du arbeitest, er arbeitet, gearbeitet' (just like English adds a syllable in 'waited').",
        },
        natural: {
          fr: "traiter, assimiler",
          en: "To process / digest",
        },
        literal: {
          fr: "ver- (mutation / écart / épuisement) + fournir un travail",
          en: "To work material into finished state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « verarbeitet »).",
          en: "Processing data or emotions uses Perfekt (Present Perfect): 'Er hat die Nachricht verarbeitet' ('He processed the news').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Fabrik verarbeitet Holz.",
            v2Token: "verarbeitet",
            closingToken: "",
            natural: {
              fr: "L'usine transforme le bois.",
              en: "The factory processes wood.",
            },
            literal: {
              fr: "L'usine transforme [verarbeitet] le bois.",
              en: "The factory processes wood.",
            },
          },
          perfekt: {
            germanPlain: "Er hat die Nachricht gut verarbeitet.",
            v2Token: "hat",
            closingToken: "verarbeitet",
            natural: {
              fr: "Il a bien digéré la nouvelle.",
              en: "He processed the news well.",
            },
            literal: {
              fr: "Il a la nouvelle bien assimilé [verarbeitet, sans ge-].",
              en: "He has the news well processed.",
            },
          },
          nebensatz: {
            germanPlain: "Der Computer muss die Daten verarbeiten.",
            v2Token: "verarbeiten",
            closingToken: "",
            natural: {
              fr: "L'ordinateur doit traiter les données.",
              en: "The computer needs to process the data.",
            },
            literal: {
              fr: "L'ordinateur doit les données traiter [verarbeiten].",
              en: "The computer must the data process.",
            },
          },
        },
      },
      {
        id: "lex_v_mitarbeiten_01",
        rootId: "root_v_arbeiten",
        prefixId: "pfx_mit_sep",
        prefix: "mit-",
        verb: "mitarbeiten",
        syllables: "mit·ar·bei·ten",
        syllablesWithLength: "mit·ar·bei·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "bei/an + Dat",
        praeteritumRoot: "arbeitete",
        partizipII: "mitgearbeitet",
        cefr: "A2",
        frequencyRank: 256,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "MIT-ar-baïe-tène",
          en: "MIT-ahr-by-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ».",
          en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2). Stem ends in '-t', so German inserts a cushion '-e-' before endings: 'du arbeitest, er arbeitet, gearbeitet' (just like English adds a syllable in 'waited'). Watch government: 'bei/an + Dat'.",
        },
        natural: {
          fr: "collaborer",
          en: "To collaborate / assist",
        },
        literal: {
          fr: "mit- (avec / conjointement) + fournir un travail",
          en: "To work with",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé et le présent (Präsens) (auxiliaire « hat », participe « mitgearbeitet »).",
          en: "Collaborating is spoken in Präsens (Present Tense) or Perfekt (Present Perfect) ('Er arbeitet am Projekt mit' : 'He is collaborating on the project').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie arbeitet am Projekt mit.",
            v2Token: "arbeitet",
            closingToken: "mit",
            natural: {
              fr: "Elle collabore au projet.",
              en: "She collaborates on the project.",
            },
            literal: {
              fr: "Elle travaille au projet avec [mit].",
              en: "She works on-the project with.",
            },
          },
          perfekt: {
            germanPlain: "Er hat hier mitgearbeitet.",
            v2Token: "hat",
            closingToken: "mitgearbeitet",
            natural: {
              fr: "Il a collaboré ici.",
              en: "He collaborated here.",
            },
            literal: {
              fr: "Il a ici avec-travaillé [mit-ge-arbeitet].",
              en: "He has here with-worked.",
            },
          },
          nebensatz: {
            germanPlain: "Ich freue mich, dass du mitarbeitest.",
            v2Token: "mitarbeitest",
            closingToken: "",
            natural: {
              fr: "Je suis ravi que tu collabores avec nous.",
              en: "I am glad that you are collaborating.",
            },
            literal: {
              fr: "Je me réjouis que tu avec-travailles [mitarbeitest].",
              en: "I am happy that you with-work.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_treffen",
    categoryId: "cat_action",
    root: "treffen",
    syllables: "tref·fen",
    syllablesWithLength: "tref·fen",
    vowelLengthHint: "SHORT",
    cefr: "A1",
    frequencyRank: 44,
    presentDuStem: "triff",
    presentErForm: "trifft",
    praeteritumIch: "traf",
    partizipII: "getroffen",
    auxiliary: "hat",
    phonetics: {
      fr: "TREF-fène",
      en: "TREF-fen",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Changement vocalique fort (« du triffst -> traf -> getroffen »). « Jdn. treffen » = rencontrer qqn ; « eine Entscheidung treffen » = prendre une décision.",
      en: "Strong Ablaut verb ('triffst / traf / getroffen'). Means both 'meet up with someone' and 'make a decision' ('eine Entscheidung treffen').",
    },
    natural: {
      fr: "rencontrer, atteindre",
      en: "To meet / hit",
    },
    literal: {
      fr: "toucher juste",
      en: "To hit a target / Meet a person",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Au Perfekt dans la vie sociale : « Ich habe gestern Freunde in Neukölln getroffen » (« J'ai vu des amis à Neukölln hier »).",
      en: "Meeting friends in past strictly uses Perfekt (Present Perfect): 'Ich habe gestern Freunde getroffen' ('I met friends yesterday').",
    },
    derivatives: [
      {
        id: "lex_v_betreffen_01",
        rootId: "root_v_treffen",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "betreffen",
        syllables: "be·tref·fen",
        syllablesWithLength: "be·tref·fen",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "traf",
        partizipII: "betroffen",
        cefr: "B1",
        frequencyRank: 182,
        cornelsenTopicId: "corn_a1b1_perfekt",
        phonetics: {
          fr: "bEU-tref-fène",
          en: "be-TREF-fen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Strong Ablaut verb ('triffst / traf / getroffen').",
        },
        natural: {
          fr: "concerner, affecter",
          en: "To concern / affect",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + toucher juste",
          en: "To hit upon / concern",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le présent (Präsens) (auxiliaire « hat », participe « betroffen »).",
          en: "Concerning a topic uses Präsens (Present Tense): 'Das betrifft uns alle' ('That concerns us all').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Das Gesetz betrifft alle Bürger.",
            v2Token: "betrifft",
            closingToken: "",
            natural: {
              fr: "La loi concerne tous les citoyens.",
              en: "The law affects all citizens.",
            },
            literal: {
              fr: "La loi touche-directement [betrifft] tous les citoyens.",
              en: "The law concerns all citizens.",
            },
          },
          perfekt: {
            germanPlain: "Das Thema hat viele Menschen betroffen.",
            v2Token: "hat",
            closingToken: "betroffen",
            natural: {
              fr: "Le sujet a touché beaucoup de personnes.",
              en: "The topic affected many people.",
            },
            literal: {
              fr: "Le sujet a beaucoup de gens touché [betroffen, sans ge-].",
              en: "The topic has many people affected.",
            },
          },
          nebensatz: {
            germanPlain: "Ich weiß, dass dies deine Arbeit betrifft.",
            v2Token: "betrifft",
            closingToken: "",
            natural: {
              fr: "Je sais que cela concerne ton travail.",
              en: "I know that this affects your work.",
            },
            literal: {
              fr: "Je sais que ceci ton travail touche [betrifft].",
              en: "I know that this your work concerns.",
            },
          },
        },
      },
      {
        id: "lex_v_eintreffen_01",
        rootId: "root_v_treffen",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "eintreffen",
        syllables: "ein·tref·fen",
        syllablesWithLength: "ein·tref·fen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "ist",
        valency: "in + Dat",
        praeteritumRoot: "traf",
        partizipII: "eingetroffen",
        cefr: "B1",
        frequencyRank: 278,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "AÏNE-tref-fène",
          en: "EYEN-tref-fen",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « ein- » (entrée dans un espace ou mise en service) : le jumeau directionnel de la préposition « in ». Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français).",
          en: "Separable particle 'ein-' <-> English phrasal 'in / into' (board, move in, set up, switch on; splits in V2). Strong Ablaut verb ('triffst / traf / getroffen'). Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state.",
        },
        natural: {
          fr: "arriver sur place",
          en: "To arrive / come in",
        },
        literal: {
          fr: "ein- (à l'intérieur) + toucher juste",
          en: "To hit into destination",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « ist », participe « eingetroffen »).",
          en: "Arrivals of guests or shipments use Perfekt (Present Perfect): 'Das Paket ist eingetroffen' ('The package arrived').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Der Zug trifft pünktlich ein.",
            v2Token: "trifft",
            closingToken: "ein",
            natural: {
              fr: "Le train arrive à l'heure.",
              en: "The train arrives on time.",
            },
            literal: {
              fr: "Le train atteint la cible à l'heure dedans [ein].",
              en: "The train hits on-time in.",
            },
          },
          perfekt: {
            germanPlain: "Die Gäste sind eingetroffen.",
            v2Token: "sind",
            closingToken: "eingetroffen",
            natural: {
              fr: "Les invités sont arrivés sur place.",
              en: "The guests have arrived.",
            },
            literal: {
              fr: "Les invités sont dedans-arrivés [ein-ge-troffen].",
              en: "The guests are in-hit [arrived].",
            },
          },
          nebensatz: {
            germanPlain: "Sag mir, sobald die Ware eintrifft.",
            v2Token: "eintrifft",
            closingToken: "",
            natural: {
              fr: "Préviens-moi dès que la marchandise arrive.",
              en: "Tell me as soon as the goods arrive.",
            },
            literal: {
              fr: "Dis-moi dès que la marchandise dedans-arrive [eintrifft].",
              en: "Tell me as-soon-as the goods in-hits.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_fuehren",
    categoryId: "cat_action",
    root: "führen",
    syllables: "füh·ren",
    syllablesWithLength: "fǖh·ren",
    vowelLengthHint: "LONG",
    cefr: "B1",
    frequencyRank: 55,
    presentDuStem: "führ",
    presentErForm: "führt",
    praeteritumIch: "führte",
    partizipII: "geführt",
    auxiliary: "hat",
    phonetics: {
      fr: "FU-rène",
      en: "FYUE-ren",
    },
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
    },
    l1Bridge: {
      fr: "Régulier faible avec « ü » long (« führte / geführt »). Forme « das Gespräch führen » (mener l'entrevue) et « die Buchführung » (la comptabilité).",
      en: "Causative of 'fahren' ('make something travel -> lead / conduct / keep books'). Regular weak verb ('führte / geführt').",
    },
    natural: {
      fr: "mener, diriger",
      en: "To lead / guide",
    },
    literal: {
      fr: "guider en tête",
      en: "To lead / Guide direction or process",
    },
    spokenTense: "Präsens (Present Tense) & Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Très courant au bureau au Perfekt : « Wir haben ein gutes Gespräch geführt » (« On a eu un bon échange »).",
      en: "Leading a company/team uses Präsens (Present Tense) ('Er führt das Team' : 'He leads the team'); past guidance uses Perfekt (Present Perfect).",
    },
    derivatives: [
      {
        id: "lex_v_ausfuehren_01",
        rootId: "root_v_fuehren",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausführen",
        syllables: "aus·füh·ren",
        syllablesWithLength: "aus·fǖh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "führte",
        partizipII: "ausgeführt",
        cefr: "B2",
        frequencyRank: 288,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-fu-rène",
          en: "OWS-fyue-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Causative of 'fahren' ('make something travel -> lead / conduct / keep books').",
        },
        natural: {
          fr: "exécuter, réaliser",
          en: "To execute / carry out",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + guider en tête",
          en: "To lead out to completion",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgeführt »).",
          en: "Executing orders or code uses Perfekt (Present Perfect): 'Der Computer hat das Programm ausgeführt' ('The computer executed the program').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er führt den Befehl aus.",
            v2Token: "führt",
            closingToken: "aus",
            natural: {
              fr: "Il exécute l'ordre.",
              en: "He carries out the order.",
            },
            literal: {
              fr: "Il mène l'ordre jusqu'au-bout [aus].",
              en: "He leads the order out.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben den Plan ausgeführt.",
            v2Token: "haben",
            closingToken: "ausgeführt",
            natural: {
              fr: "Ils ont mis le plan à exécution.",
              en: "They executed the plan.",
            },
            literal: {
              fr: "Ils ont le plan exécuté [aus-ge-führt].",
              en: "They have the plan out-led.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist nötig, dass man die Arbeit ausführt.",
            v2Token: "ausführt",
            closingToken: "",
            natural: {
              fr: "Il faut mener ce travail à bien.",
              en: "It is necessary to carry out the work.",
            },
            literal: {
              fr: "Il est nécessaire qu'on le travail exécute [ausführt].",
              en: "It is necessary that one the work out-leads.",
            },
          },
        },
      },
      {
        id: "lex_v_einfuehren_01",
        rootId: "root_v_fuehren",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einführen",
        syllables: "ein·füh·ren",
        syllablesWithLength: "ein·fǖh·ren",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "führte",
        partizipII: "eingeführt",
        cefr: "B1",
        frequencyRank: 236,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-fu-rène",
          en: "EYEN-fyue-ren",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Brique séparable « ein- » (entrée dans un espace ou mise en service) : le jumeau directionnel de la préposition « in ».",
          en: "Separable particle 'ein-' <-> English phrasal 'in / into' (board, move in, set up, switch on; splits in V2). Causative of 'fahren' ('make something travel -> lead / conduct / keep books').",
        },
        natural: {
          fr: "introduire, importer",
          en: "To introduce / import",
        },
        literal: {
          fr: "ein- (à l'intérieur) + guider en tête",
          en: "To lead inside",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « eingeführt »).",
          en: "Introducing new rules or importing products uses Perfekt (Present Perfect): 'Die Firma hat ein neues System eingeführt' ('The company introduced a new system').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Stadt führt neue Regeln ein.",
            v2Token: "führt",
            closingToken: "ein",
            natural: {
              fr: "La ville instaure de nouvelles règles.",
              en: "The city introduces new rules.",
            },
            literal: {
              fr: "La ville introduit de nouvelles règles dedans [ein].",
              en: "The city leads new rules in.",
            },
          },
          perfekt: {
            germanPlain: "Sie haben das Produkt eingeführt.",
            v2Token: "haben",
            closingToken: "eingeführt",
            natural: {
              fr: "Ils ont lancé le produit.",
              en: "They launched/imported the product.",
            },
            literal: {
              fr: "Ils ont le produit dedans-introduit [ein-ge-führt].",
              en: "They have the product in-led.",
            },
          },
          nebensatz: {
            germanPlain: "Er erklärt, wie man das System einführt.",
            v2Token: "einführt",
            closingToken: "",
            natural: {
              fr: "Il explique comment déployer le système.",
              en: "He explains how to introduce the system.",
            },
            literal: {
              fr: "Il explique comment on le système dedans-introduit [einführt].",
              en: "He explains how one the system in-leads.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_bauen",
    categoryId: "cat_action",
    root: "bauen",
    syllables: "bau·en",
    syllablesWithLength: "bau·en",
    vowelLengthHint: "DIPHTHONG",
    cefr: "A2",
    frequencyRank: 72,
    presentDuStem: "bau",
    presentErForm: "baut",
    praeteritumIch: "baute",
    partizipII: "gebaut",
    auxiliary: "hat",
    phonetics: {
      fr: "BOU-ène",
      en: "BOW-en",
    },
    l1PhoneticsTip: {
      fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
    },
    l1Bridge: {
      fr: "Régulier faible (« bauen / baute / gebaut ») ; très productif au figuré avec ses préfixes : « aufbauen » (bâtir un réseau/projet), « abbauen » (réduire du stress ou des postes).",
      en: "Germanic cognate: 'booth / bower' (and related to 'build'). Regular weak verb ('baute / gebaut').",
    },
    natural: {
      fr: "construire",
      en: "To build",
    },
    literal: {
      fr: "assembler une structure",
      en: "To build / Construct structures",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Toujours au Perfekt à l'oral : « Sie haben dort neue Wohnungen gebaut » (« Ils ont construit de nouveaux logements là-bas »).",
      en: "Constructing something in past uses Perfekt (Present Perfect): 'Sie haben ein neues Haus gebaut' ('They built a new house').",
    },
    derivatives: [
      {
        id: "lex_v_aufbauen_01",
        rootId: "root_v_bauen",
        prefixId: "pfx_auf_sep",
        prefix: "auf-",
        verb: "aufbauen",
        syllables: "auf·bau·en",
        syllablesWithLength: "auf·bau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "baute",
        partizipII: "aufgebaut",
        cefr: "A2",
        frequencyRank: 172,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OFF-bou-ène",
          en: "OWF-bow-en",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »).",
          en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2). Germanic cognate: 'booth / bower' (and related to 'build').",
        },
        natural: {
          fr: "bâtir, monter",
          en: "To build up / assemble",
        },
        literal: {
          fr: "auf- (vers le haut / ouvert) + assembler une structure",
          en: "To build up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « aufgebaut »).",
          en: "Setting up furniture or a business uses Perfekt (Present Perfect): 'Wir haben die Möbel aufgebaut' ('We assembled the furniture').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er baut das Zelt auf.",
            v2Token: "baut",
            closingToken: "auf",
            natural: {
              fr: "Il monte la tente.",
              en: "He sets up the tent.",
            },
            literal: {
              fr: "Il construit la tente vers-le-haut [auf].",
              en: "He builds the tent up.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben den Tisch aufgebaut.",
            v2Token: "haben",
            closingToken: "aufgebaut",
            natural: {
              fr: "Nous avons monté la table.",
              en: "We assembled the table.",
            },
            literal: {
              fr: "Nous avons la table vers-le-haut-montée [auf-ge-baut].",
              en: "We have the table up-built.",
            },
          },
          nebensatz: {
            germanPlain: "Er hilft mir, damit wir das Zelt aufbauen.",
            v2Token: "aufbauen",
            closingToken: "",
            natural: {
              fr: "Il m'aide pour que nous montions la tente.",
              en: "He helps me so we can set up the tent.",
            },
            literal: {
              fr: "Il m'aide afin que nous la tente montions [aufbauen].",
              en: "He helps me so that we the tent up-build.",
            },
          },
        },
      },
      {
        id: "lex_v_abbauen_01",
        rootId: "root_v_bauen",
        prefixId: "pfx_ab_sep",
        prefix: "ab-",
        verb: "abbauen",
        syllables: "ab·bau·en",
        syllablesWithLength: "ab·bau·en",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "baute",
        partizipII: "abgebaut",
        cefr: "B1",
        frequencyRank: 298,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "ABE-bou-ène",
          en: "AHP-bow-en",
        },
        l1PhoneticsTip: {
          fr: "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
        },
        l1Bridge: {
          fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
          en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2). Germanic cognate: 'booth / bower' (and related to 'build').",
        },
        natural: {
          fr: "démonter, réduire",
          en: "To dismantle / reduce",
        },
        literal: {
          fr: "ab- (détachement / retrait) + assembler une structure",
          en: "To build off / dismantle",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « abgebaut »).",
          en: "Dismantling stands or reducing stress uses Perfekt (Present Perfect): 'Sie haben die Stände abgebaut' ('They dismantled the booths').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Arbeiter bauen die Bühne ab.",
            v2Token: "bauen",
            closingToken: "ab",
            natural: {
              fr: "Les ouvriers démontent la scène.",
              en: "The workers dismantle the stage.",
            },
            literal: {
              fr: "Les ouvriers construisent la scène en-retrait [ab].",
              en: "The workers build the stage off.",
            },
          },
          perfekt: {
            germanPlain: "Er hat den Stress abgebaut.",
            v2Token: "hat",
            closingToken: "abgebaut",
            natural: {
              fr: "Il a évacué le stress.",
              en: "He reduced the stress.",
            },
            literal: {
              fr: "Il a le stress réduit [ab-ge-baut].",
              en: "He has the stress off-built.",
            },
          },
          nebensatz: {
            germanPlain: "Nach dem Konzert muss man alles abbauen.",
            v2Token: "abbauen",
            closingToken: "",
            natural: {
              fr: "Après le concert, il faut tout démonter.",
              en: "After the concert, everything must be dismantled.",
            },
            literal: {
              fr: "Après le concert doit-on tout démonter [abbauen].",
              en: "After the concert must one all off-build.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schlagen",
    categoryId: "cat_action",
    root: "schlagen",
    syllables: "schla·gen",
    syllablesWithLength: "schlā·gen",
    vowelLengthHint: "LONG",
    cefr: "B1",
    frequencyRank: 96,
    presentDuStem: "schläg",
    presentErForm: "schlägt",
    praeteritumIch: "schlug",
    partizipII: "geschlagen",
    auxiliary: "hat",
    phonetics: {
      fr: "CHLA-gène",
      en: "SHLAH-gen",
    },
    l1PhoneticsTip: {
      fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    },
    l1Bridge: {
      fr: "Verbe fort (« du schlägst -> schlug -> geschlagen »). Dans la vie pro, ses dérivés sont pacifiques et très fréquents : « vorschlagen » (proposer), « nachschlagen » (vérifier dans un ouvrage).",
      en: "Germanic cognate: 'slay / slew / slain' (German -g- softened to English -y-). Everyday derivatives are constructive: 'vorschlagen' (suggest), 'nachschlagen' (look up).",
    },
    natural: {
      fr: "frapper, battre",
      en: "To hit / beat",
    },
    literal: {
      fr: "porter une impulsion",
      en: "To hit / strike / beat",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Surtout utilisé via « vorschlagen » au Perfekt : « Wer hat diesen Termin vorgeschlagen? » (« Qui a proposé ce rendez-vous ? »).",
      en: "Striking or winning in conversation uses Perfekt (Present Perfect): 'Er hat den Ball geschlagen' ('He hit the ball').",
    },
    derivatives: [
      {
        id: "lex_v_vorschlagen_01",
        rootId: "root_v_schlagen",
        prefixId: "pfx_vor_sep",
        prefix: "vor-",
        verb: "vorschlagen",
        syllables: "vor·schla·gen",
        syllablesWithLength: "vōr·schlā·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Dat + Akk",
        praeteritumRoot: "schlug",
        partizipII: "vorgeschlagen",
        cefr: "A2",
        frequencyRank: 154,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "FOR-chla-gène",
          en: "FOHR-shlah-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide. In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').",
        },
        l1Bridge: {
          fr: "Brique séparable « vor- » (devant un public ou d'avance) : accentuée sur « vor- » et détachable en V2. Attention au cas : gouverne « + Dat + Akk » en allemand.",
          en: "Separable particle 'vor-' <-> English 'forward / ahead / pre-' (present before others or plan ahead; splits in V2). Germanic cognate: 'slay / slew / slain' (German -g- softened to English -y-). Watch government: '+ Dat + Akk'.",
        },
        natural: {
          fr: "proposer, suggérer",
          en: "To suggest / propose",
        },
        literal: {
          fr: "vor- (devant / à l'avance) + porter une impulsion",
          en: "To strike forward an option",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « vorgeschlagen »).",
          en: "Proposing ideas uses Perfekt (Present Perfect): 'Er hat eine Pause vorgeschlagen' ('He suggested a break').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Sie schlägt eine Lösung vor.",
            v2Token: "schlägt",
            closingToken: "vor",
            natural: {
              fr: "Elle propose une solution.",
              en: "She proposes a solution.",
            },
            literal: {
              fr: "Elle avance une solution devant [vor].",
              en: "She strikes a solution forward.",
            },
          },
          perfekt: {
            germanPlain: "Er hat ein Treffen vorgeschlagen.",
            v2Token: "hat",
            closingToken: "vorgeschlagen",
            natural: {
              fr: "Il a suggéré une réunion.",
              en: "He suggested a meeting.",
            },
            literal: {
              fr: "Il a une rencontre devant-proposée [vor-ge-schlagen].",
              en: "He has a meeting forward-struck.",
            },
          },
          nebensatz: {
            germanPlain: "Ich stimme zu, was du vorschlägst.",
            v2Token: "vorschlägst",
            closingToken: "",
            natural: {
              fr: "J'approuve ce que tu suggères.",
              en: "I agree with what you suggest.",
            },
            literal: {
              fr: "J'approuve ce que tu devant-proposes [vorschlägst].",
              en: "I agree to what you forward-strike.",
            },
          },
        },
      },
      {
        id: "lex_v_nachschlagen_01",
        rootId: "root_v_schlagen",
        prefixId: "pfx_nach_sep",
        prefix: "nach-",
        verb: "nachschlagen",
        syllables: "nach·schla·gen",
        syllablesWithLength: "nāch·schlā·gen",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "in + Dat",
        praeteritumRoot: "schlug",
        partizipII: "nachgeschlagen",
        cefr: "B1",
        frequencyRank: 392,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "NAK-chla-gène",
          en: "NAKH-shlah-gen",
        },
        l1PhoneticsTip: {
          fr: "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
        },
        l1Bridge: {
          fr: "Brique séparable « nach- » (après coup / vérification / approfondissement) : détachable en fin de phrase V2. Attention au cas : gouverne « in + Dat » en allemand.",
          en: "Separable particle 'nach-' <-> English 'after / double-check' (follow up, reflect deeply, look up; splits in V2). Germanic cognate: 'slay / slew / slain' (German -g- softened to English -y-). Watch government: 'in + Dat'.",
        },
        natural: {
          fr: "chercher dans un dictionnaire",
          en: "To look up in a dictionary",
        },
        literal: {
          fr: "nach- (après / vérification) + porter une impulsion",
          en: "To strike after in reference",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « nachgeschlagen »).",
          en: "Looking up words in a dictionary uses Perfekt (Present Perfect): 'Ich habe das Wort im Wörterbuch nachgeschlagen' ('I looked up the word in the dictionary').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schlägt das Wort im Buch nach.",
            v2Token: "schlägt",
            closingToken: "nach",
            natural: {
              fr: "Il cherche le mot dans l'ouvrage.",
              en: "He looks up the word in the book.",
            },
            literal: {
              fr: "Il consulte le mot dans le livre en-vérification [nach].",
              en: "He strikes the word in-the book after.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe den Begriff nachgeschlagen.",
            v2Token: "habe",
            closingToken: "nachgeschlagen",
            natural: {
              fr: "J'ai vérifié le terme dans le dictionnaire.",
              en: "I looked up the term.",
            },
            literal: {
              fr: "J'ai le terme en-vérification-cherché [nach-ge-schlagen].",
              en: "I have the term after-struck.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis ich das im Wörterbuch nachschlage.",
            v2Token: "nachschlage",
            closingToken: "",
            natural: {
              fr: "Attends que je vérifie dans le dictionnaire.",
              en: "Wait until I look that up in the dictionary.",
            },
            literal: {
              fr: "Attends jusqu'à ce que je cela au dictionnaire vérifie [nachschlage].",
              en: "Wait until I that in-the dictionary after-strike.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_druecken",
    categoryId: "cat_action",
    root: "drücken",
    syllables: "drü·cken",
    syllablesWithLength: "drü·cken",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 99,
    presentDuStem: "drück",
    presentErForm: "drückt",
    praeteritumIch: "drückte",
    partizipII: "gedrückt",
    auxiliary: "hat",
    phonetics: {
      fr: "DRUK-kène",
      en: "DRUEK-ken",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
    },
    l1Bridge: {
      fr: "Paire minimale cruciale avec tréma « ü » : « drücken » = appuyer physiquement sur un bouton ou serrer qqn dans ses bras (alors que « drucken » sans tréma = imprimer un document !).",
      en: " German cognate with 'thrust / press'. Crucial umlaut pair: 'drücken' (with ü) = physical push/hug ('Push' on Berlin doors = 'Drücken'!), whereas 'drucken' (plain u) = print.",
    },
    natural: {
      fr: "appuyer, presser",
      en: "To press / push",
    },
    literal: {
      fr: "exercer une pression",
      en: "To press / Push down",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "Sur toutes les portes de commerce à Berlin, « Drücken » veut dire « Pousser » (et « Ziehen » = « Tirer ») !",
      en: 'Pressing buttons is Präsens ("Drück den Knopf!"), expressing oneself uses Perfekt.',
    },
    derivatives: [
      {
        id: "lex_v_ausdruecken_01",
        rootId: "root_v_druecken",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausdrücken",
        syllables: "aus·drü·cken",
        syllablesWithLength: "aus·drü·cken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk (sich)",
        praeteritumRoot: "drückte",
        partizipII: "ausgedrückt",
        cefr: "B1",
        frequencyRank: 198,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-druk-kène",
          en: "OWS-druek-ken",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2).  German cognate with 'thrust / press'. Watch government: '+ Akk (sich)'.",
        },
        natural: {
          fr: "exprimer (une idée)",
          en: "To express (oneself)",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + exercer une pression",
          en: "To press out inner thoughts",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgedrückt »).",
          en: 'Expressing thoughts uses Perfekt: "Er hat sich klar ausgedrückt" ("He expressed himself clearly").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er drückt seine Meinung klar aus.",
            v2Token: "drückt",
            closingToken: "aus",
            natural: {
              fr: "Il exprime clairement son avis.",
              en: "He expresses his opinion clearly.",
            },
            literal: {
              fr: "Il presse son opinion clairement vers-l'extérieur [aus].",
              en: "He presses his opinion clearly out.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat sich gut ausgedrückt.",
            v2Token: "hat",
            closingToken: "ausgedrückt",
            natural: {
              fr: "Elle s'est très bien exprimée.",
              en: "She expressed herself well.",
            },
            literal: {
              fr: "Elle s'est bien exprimée [aus-ge-drückt].",
              en: "She has herself well out-pressed.",
            },
          },
          nebensatz: {
            germanPlain: "Wichtig ist, wie man sich ausdrückt.",
            v2Token: "ausdrückt",
            closingToken: "",
            natural: {
              fr: "La manière de s'exprimer est essentielle.",
              en: "It is important how one expresses oneself.",
            },
            literal: {
              fr: "Important est comment on soi-même exprime [ausdrückt].",
              en: "Important is how one self out-presses.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_richten",
    categoryId: "cat_action",
    root: "richten",
    syllables: "rich·ten",
    syllablesWithLength: "rich·ten",
    vowelLengthHint: "SHORT",
    cefr: "B1",
    frequencyRank: 112,
    presentDuStem: "richt",
    presentErForm: "richtet",
    praeteritumIch: "richtete",
    partizipII: "gerichtet",
    auxiliary: "hat",
    phonetics: {
      fr: "RIK-tène",
      en: "RIKH-ten",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
    },
    l1Bridge: {
      fr: "Lié à « richtig » (juste / droit) et « die Richtung » (la direction). Sert à configurer un compte ou meubler un appart (« einrichten ») et à faire un rapport (« berichten »).",
      en: "Direct Germanic cognate: 'right' (set right / align / direct; compare 'recht / richtig'). Stem '-t' takes cushion '-e-' ('richtete / gerichtet').",
    },
    natural: {
      fr: "orienter, aménager",
      en: "To set up / direct",
    },
    literal: {
      fr: "aligner vers une cible",
      en: "To straighten / Direct toward target",
    },
    spokenTense: "Präsens & Perfekt",
    spokenExplanation: {
      fr: "Très utilisé au Perfekt : « Ich habe mein neues Konto eingerichtet » (« J'ai configuré mon nouveau compte »).",
      en: "Aligning things is Präsens; past setup/reports use Perfekt.",
    },
    derivatives: [
      {
        id: "lex_v_einrichten_01",
        rootId: "root_v_richten",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einrichten",
        syllables: "ein·rich·ten",
        syllablesWithLength: "ein·rich·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "richtete",
        partizipII: "eingerichtet",
        cefr: "A2",
        frequencyRank: 160,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-rik-tène",
          en: "EYEN-rikh-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Brique séparable « ein- » (entrée dans un espace ou mise en service) : le jumeau directionnel de la préposition « in ».",
          en: "Separable particle 'ein-' <-> English phrasal 'in / into' (board, move in, set up, switch on; splits in V2). Direct Germanic cognate: 'right' (set right / align / direct; compare 'recht / richtig').",
        },
        natural: {
          fr: "aménager, configurer un compte",
          en: "To furnish / set up (account/room)",
        },
        literal: {
          fr: "ein- (à l'intérieur) + aligner vers une cible",
          en: "To direct into place / set up",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « eingerichtet »).",
          en: 'Furnishing rooms or setting up IT accounts uses Perfekt: "Ich habe das Wlan eingerichtet" ("I set up the Wi-Fi").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er richtet seine neue Wohnung ein.",
            v2Token: "richtet",
            closingToken: "ein",
            natural: {
              fr: "Il aménage son nouvel appartement.",
              en: "He is furnishing his new apartment.",
            },
            literal: {
              fr: "Il dispose son nouvel appartement dedans [ein].",
              en: "He directs his new apartment in.",
            },
          },
          perfekt: {
            germanPlain: "Wir haben das Konto eingerichtet.",
            v2Token: "haben",
            closingToken: "eingerichtet",
            natural: {
              fr: "Nous avons configuré le compte.",
              en: "We set up the account.",
            },
            literal: {
              fr: "Nous avons le compte configuré [ein-ge-richtet].",
              en: "We have the account in-directed.",
            },
          },
          nebensatz: {
            germanPlain: "Er hilft mir, während ich das WLAN einrichte.",
            v2Token: "einrichte",
            closingToken: "",
            natural: {
              fr: "Il m'aide pendant que je configure le Wi-Fi.",
              en: "He helps me while I set up the Wi-Fi.",
            },
            literal: {
              fr: "Il m'aide pendant que je le Wi-Fi configure [einrichte].",
              en: "He helps me while I the Wi-Fi in-direct.",
            },
          },
        },
      },
      {
        id: "lex_v_berichten_01",
        rootId: "root_v_richten",
        prefixId: "pfx_be_insep",
        prefix: "be-",
        verb: "berichten",
        syllables: "be·rich·ten",
        syllablesWithLength: "be·rich·ten",
        stressedSyllableIndex: 1,
        separability: "INSEPARABLE",
        auxiliary: "hat",
        valency: "über + Akk / von + Dat",
        praeteritumRoot: "richtete",
        partizipII: "berichtet",
        cefr: "B1",
        frequencyRank: 150,
        cornelsenTopicId: "corn_a1b1_verben_praep",
        phonetics: {
          fr: "bEU-rik-tène",
          en: "be-RIKH-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
        },
        l1Bridge: {
          fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
          en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects. Direct Germanic cognate: 'right' (set right / align / direct; compare 'recht / richtig'). Watch government: 'über + Akk / von + Dat'.",
        },
        natural: {
          fr: "faire un rapport, relater",
          en: "To report / give account of",
        },
        literal: {
          fr: "be- (cible directe (Acc.)) + aligner vers une cible",
          en: "To direct report onto object",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « berichtet »).",
          en: 'Reporting news uses Perfekt: "Er hat vom Unfall berichtet" ("He reported on the accident").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Zeitung berichtet über die Wahl.",
            v2Token: "berichtet",
            closingToken: "",
            natural: {
              fr: "Le journal couvre l'élection.",
              en: "The newspaper is reporting on the election.",
            },
            literal: {
              fr: "Le journal rapporte [berichtet] sur l'élection.",
              en: "The newspaper reports over the election.",
            },
          },
          perfekt: {
            germanPlain: "Er hat vom Urlaub berichtet.",
            v2Token: "hat",
            closingToken: "berichtet",
            natural: {
              fr: "Il a raconté ses vacances.",
              en: "He reported on his vacation.",
            },
            literal: {
              fr: "Il a des vacances relaté [berichtet, sans ge-].",
              en: "He has of-the vacation reported.",
            },
          },
          nebensatz: {
            germanPlain: "Ich höre zu, während er darüber berichtet.",
            v2Token: "berichtet",
            closingToken: "",
            natural: {
              fr: "J'écoute pendant qu'il présente son rapport.",
              en: "I listen while he reports on it.",
            },
            literal: {
              fr: "J'écoute pendant qu'il là-dessus rapporte [berichtet].",
              en: "I listen to while he about-it reports.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_schalten",
    categoryId: "cat_action",
    root: "schalten",
    syllables: "schal·ten",
    syllablesWithLength: "schal·ten",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 124,
    presentDuStem: "schalt",
    presentErForm: "schaltet",
    praeteritumIch: "schaltete",
    partizipII: "geschaltet",
    auxiliary: "hat",
    phonetics: {
      fr: "CHAL-tène",
      en: "SHAHL-ten",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
    },
    l1Bridge: {
      fr: "Racine technique régulière (« schaltet / geschaltet ») pour tout ce qui commute un circuit, un micro ou une vitesse (« einschalten / ausschalten »).",
      en: "Cognate with 'shift / switch'. Stem ends in '-t', taking cushion '-e-' ('er schaltet, geschaltet').",
    },
    natural: {
      fr: "commuter, passer une vitesse",
      en: "To switch / shift",
    },
    literal: {
      fr: "actionner un circuit",
      en: "To switch electrical state or shift gear",
    },
    spokenTense: "Perfekt",
    spokenExplanation: {
      fr: "Au quotidien au Perfekt : « Hast du die Heizung ausgeschaltet? » (« As-tu fermé le chauffage ? »).",
      en: 'Switching appliances or gear uses Perfekt: "Ich habe das Gerät eingeschaltet" ("I switched on the device").',
    },
    derivatives: [
      {
        id: "lex_v_einschalten_01",
        rootId: "root_v_schalten",
        prefixId: "pfx_ein_sep",
        prefix: "ein-",
        verb: "einschalten",
        syllables: "ein·schal·ten",
        syllablesWithLength: "ein·schal·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schaltete",
        partizipII: "eingeschaltet",
        cefr: "A2",
        frequencyRank: 180,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "AÏNE-chal-tène",
          en: "EYEN-shahl-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « ein- » (entrée dans un espace ou mise en service) : le jumeau directionnel de la préposition « in ».",
          en: "Separable particle 'ein-' <-> English phrasal 'in / into' (board, move in, set up, switch on; splits in V2). Cognate with 'shift / switch'.",
        },
        natural: {
          fr: "allumer, mettre sous tension",
          en: "To switch on / turn on",
        },
        literal: {
          fr: "ein- (à l'intérieur) + actionner un circuit",
          en: "To switch into ON state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « eingeschaltet »).",
          en: 'Turning on tech uses Perfekt: "Hast du das Radio eingeschaltet?" ("Did you turn on the radio?").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaltet den Computer ein.",
            v2Token: "schaltet",
            closingToken: "ein",
            natural: {
              fr: "Il allume l'ordinateur.",
              en: "He switches on the computer.",
            },
            literal: {
              fr: "Il commute l'ordinateur en-circuit [ein].",
              en: "He switches the computer in.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Lampe eingeschaltet.",
            v2Token: "habe",
            closingToken: "eingeschaltet",
            natural: {
              fr: "J'ai allumé la lampe.",
              en: "I turned on the lamp.",
            },
            literal: {
              fr: "J'ai la lampe en-circuit-mise [ein-ge-schaltet].",
              en: "I have the lamp in-switched.",
            },
          },
          nebensatz: {
            germanPlain: "Es ist dunkel, weshalb er das Licht einschaltet.",
            v2Token: "einschaltet",
            closingToken: "",
            natural: {
              fr: "Il fait sombre, c'est pourquoi il allume la lumière.",
              en: "It is dark, which is why he turns on the light.",
            },
            literal: {
              fr: "Il fait sombre, pourquoi il la lumière allume [einschaltet].",
              en: "It is dark which-is-why he the light in-switches.",
            },
          },
        },
      },
      {
        id: "lex_v_ausschalten_01",
        rootId: "root_v_schalten",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausschalten",
        syllables: "aus·schal·ten",
        syllablesWithLength: "aus·schal·ten",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schaltete",
        partizipII: "ausgeschaltet",
        cefr: "A2",
        frequencyRank: 190,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-chal-tène",
          en: "OWS-shahl-ten",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster.",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Cognate with 'shift / switch'.",
        },
        natural: {
          fr: "éteindre, couper",
          en: "To switch off / turn off",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + actionner un circuit",
          en: "To switch out into OFF state",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgeschaltet »).",
          en: 'Turning off tech uses Perfekt: "Ich habe den Motor ausgeschaltet" ("I turned off the engine").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er schaltet das Handy vor dem Flug aus.",
            v2Token: "schaltet",
            closingToken: "aus",
            natural: {
              fr: "Il éteint son téléphone avant le vol.",
              en: "He turns off his phone before the flight.",
            },
            literal: {
              fr: "Il commute le mobile avant le vol hors-circuit [aus].",
              en: "He switches the phone before the flight out.",
            },
          },
          perfekt: {
            germanPlain: "Hast du den Fernseher ausgeschaltet?",
            v2Token: "Hast",
            closingToken: "ausgeschaltet",
            natural: {
              fr: "As-tu éteint le téléviseur ?",
              en: "Did you turn off the TV?",
            },
            literal: {
              fr: "As-tu le téléviseur hors-circuit-mis [aus-ge-schaltet] ?",
              en: "Have you the TV out-switched?",
            },
          },
          nebensatz: {
            germanPlain: "Vergiss nicht, das Gerät auszuschalten.",
            v2Token: "auszuschalten",
            closingToken: "",
            natural: {
              fr: "N'oublie pas d'éteindre l'appareil.",
              en: "Don't forget to turn off the device.",
            },
            literal: {
              fr: "N'oublie pas l'appareil hors-circuit-à-mettre [aus-zu-schalten].",
              en: "Forget not the device out-to-switch.",
            },
          },
        },
      },
    ],
  },
  {
    id: "root_v_drucken",
    categoryId: "cat_action",
    root: "drucken",
    syllables: "dru·cken",
    syllablesWithLength: "dru·cken",
    vowelLengthHint: "SHORT",
    cefr: "A2",
    frequencyRank: 130,
    presentDuStem: "druck",
    presentErForm: "druckt",
    praeteritumIch: "druckte",
    partizipII: "gedruckt",
    auxiliary: "hat",
    phonetics: {
      fr: "DROU-keun",
      en: "DROO-ken",
    },
    l1PhoneticsTip: {
      fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
      en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    },
    l1Bridge: {
      fr: "Sans tréma (« u » comme dans « toute ») : concerne uniquement l'impression papier ou numérique (« drucken / ausdrucken »), né des presses de Gutenberg.",
      en: "Plain 'u' (no umlaut): always means 'print' on paper ('ausdrucken' = 'print out'), historically split from 'drücken' (press type onto paper).",
    },
    natural: {
      fr: "imprimer (sans tréma)",
      en: "To print",
    },
    literal: {
      fr: "imprimer sur papier",
      en: "To print onto paper",
    },
    spokenTense: "Perfekt (Present Perfect)",
    spokenExplanation: {
      fr: "Indispensable pour l'administration berlinoise : « Ich habe das Formular zweimal ausgedruckt » (« J'ai imprimé le formulaire en deux copies »).",
      en: "Spoken German uses Perfekt: 'Ich habe das Formular ausgedruckt' ('I printed out the form').",
    },
    derivatives: [
      {
        id: "lex_v_ausdrucken_01",
        rootId: "root_v_drucken",
        prefixId: "pfx_aus_sep",
        prefix: "aus-",
        verb: "ausdrucken",
        syllables: "aus·dru·cken",
        syllablesWithLength: "aus·dru·cken",
        stressedSyllableIndex: 0,
        separability: "SEPARABLE",
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "druckte",
        partizipII: "ausgedruckt",
        cefr: "A2",
        frequencyRank: 175,
        cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
        phonetics: {
          fr: "OUSS-drouk-kène",
          en: "OWS-drook-ken",
        },
        l1PhoneticsTip: {
          fr: "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec). Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.",
          en: "Keep the stressed root vowel crisp and short before the consonant cluster. Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
        },
        l1Bridge: {
          fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
          en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2). Plain 'u' (no umlaut): always means 'print' on paper ('ausdrucken' = 'print out'), historically split from 'drücken' (press type onto paper).",
        },
        natural: {
          fr: "imprimer sur papier",
          en: "To print out",
        },
        literal: {
          fr: "aus- (hors de / jusqu'au bout) + imprimer sur papier",
          en: "To print out onto paper",
        },
        spokenRegisterNote: {
          fr: "À l'oral à Berlin, on privilégie le Perfekt parlé (auxiliaire « hat », participe « ausgedruckt »).",
          en: 'Printing documents uses Perfekt: "Ich habe das Ticket ausgedruckt" ("I printed the ticket").',
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Er druckt den Vertrag aus.",
            v2Token: "druckt",
            closingToken: "aus",
            natural: {
              fr: "Il imprime le contrat.",
              en: "He prints out the contract.",
            },
            literal: {
              fr: "Il imprime le contrat sur-papier [aus].",
              en: "He prints the contract out.",
            },
          },
          perfekt: {
            germanPlain: "Ich habe die Tickets ausgedruckt.",
            v2Token: "habe",
            closingToken: "ausgedruckt",
            natural: {
              fr: "J'ai imprimé les billets.",
              en: "I printed out the tickets.",
            },
            literal: {
              fr: "J'ai les billets sur-papier-imprimés [aus-ge-druckt].",
              en: "I have the tickets out-printed.",
            },
          },
          nebensatz: {
            germanPlain: "Warte, bis er die Seiten ausdruckt.",
            v2Token: "ausdruckt",
            closingToken: "",
            natural: {
              fr: "Attends qu'il imprime les pages.",
              en: "Wait until he prints out the pages.",
            },
            literal: {
              fr: "Attends jusqu'à ce qu'il les pages imprime [ausdruckt].",
              en: "Wait until he the pages out-prints.",
            },
          },
        },
      },
    ],
  },
];
