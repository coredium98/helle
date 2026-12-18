import type { GrammarTheoryModule } from "./schemas";

export const GRAMMAR_THEORY_MODULES: GrammarTheoryModule[] = [
  {
    id: "mod_msl_sounds",
    order: 1,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    scienceTag: {
      fr: "Étape MSL 0 (Kormos & Nijakowska) : Décodage graphème-phonème anti-dyslexie",
      en: "MSL Stage 0 (Kormos & Nijakowska): Dyslexia-safe grapheme-phoneme decoding",
    },
    cornelsenRef: "Fondation phonétique · Pré-Kap. 1",
    linkedCornelsenTopicIds: ["corn_a1b1_praesens_vokal"],
    title: {
      fr: "1. Lire et prononcer l'allemand sans piège",
      en: "1. Reading and Pronouncing German Cleanly",
    },
    subtitle: {
      fr: "Bonne nouvelle pour un dyslexique : contrairement au français et à l'anglais, l'allemand se prononce à 95 % exactement comme il s'écrit dès que tu connais 7 clés visuelles.",
      en: "Great news for dyslexia: unlike English or French, German spelling is 95% consistent once you lock in 7 visual letter-to-sound keys.",
    },
    whyItWorksL1: {
      fr: "Ton avantage québécois : tes voyelles brèves relâchées (« vite, toute, tuque ») tombent déjà pile sur les voyelles courtes allemandes, et tu sais déjà prononcer « ü » (= u québécois de « tuque ») et « ö » (= eu de « feu / beurre ») ! Tes 3 seuls réflexes à corriger : ne jamais nasaliser « an / in / ein », ne pas affriquer « t/d » en « ts/dz » devant i/u, et expirer franchement le « h ».",
      en: "Your American English advantage: you already aspirate initial 'h' ('haben') and 'p/t/k' cleanly. Your 3 main habits to adjust: flip 'w' -> 'v' and 'v' -> 'f', distinguish 'ei' (EYE) from 'ie' (EE) by the SECOND letter, and round your lips forward on 'ü' (say 'ee' through whistled lips) and 'ö'.",
    },
    keyTakeaways: [
      {
        fr: "Regarde la 2e lettre sur « ei » vs « ie » : « ei » se dit AÏ (mein, Wein), « ie » se dit Î long (Sie, Bier).",
        en: "Trust the 2nd vowel on 'ei' vs 'ie': 'ei' sounds like EYE (mein), 'ie' sounds like long EE (Sie, Bier).",
      },
      {
        fr: "« w » se lit toujours V (Wasser = va-seur) ; « v » se lit F (vier = fîr) ; « z » claque toujours TS (Zug = tsouk).",
        en: "'w' is always V (Wasser); native 'v' is F (vier, Vater); 'z' always snaps as TS (Zug, Zeit), never buzzed Z.",
      },
      {
        fr: "« sch » = CH français (Schule) ; « sp- / st- » en début de syllabe = CHP / CHT (sprechen, Straße).",
        en: "'sch' = SH (Schule); syllable-initial 'sp- / st-' = SHP / SHT (sprechen = SHPREH-khen, Straße = SHTRAH-seh).",
      },
      {
        fr: "Voyelle longue = suivie d'un « h » muet ou d'une seule consonne (fah·ren) ; voyelle courte = suivie de 2 consonnes (kom·men).",
        en: "Long tense vowel = silent 'h' or single consonant (fah·ren); short crisp vowel = double consonant (kom·men).",
      },
    ],
    scobaKind: "SOUND_BOARD",
    microChecks: [
      {
        id: "chk_snd_01",
        prompt: {
          fr: "Quel mot se prononce avec le son « AÏ » (comme dans « aïl ») ?",
          en: "Which word is pronounced with the 'EYE' vowel sound?",
        },
        sentenceBefore: " Son [AÏ] : ",
        sentenceAfter: " (le vin vs la bière)",
        options: ["der Wein (ei)", "das Bier (ie)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Exact : « ei » finit par i -> AÏ (der Wein). « ie » finit par e -> Î long (das Bier).",
          en: "Spot on: 'ei' -> EYE (der Wein), whereas 'ie' -> long EE (das Bier).",
        },
      },
      {
        id: "chk_snd_02",
        prompt: {
          fr: "Comment se prononce le début de « der Zug » (le train) ?",
          en: "How does the initial 'Z' in 'der Zug' (the train) sound?",
        },
        sentenceBefore: "der Zug -> ",
        sentenceAfter: "",
        options: ["TSOUK (son TS net)", "ZOUG (son Z vibrant)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "En allemand, « z » vaut toujours « ts » (Zug, Zeit, zahlen). C'est le « s » devant voyelle (Sie) qui vibre comme un Z !",
          en: "German 'z' is always a crisp 'TS' (Zug, Zeit, zahlen). Prevocalic 's' (Sie) carries the buzzed 'Z' sound.",
        },
      },
      {
        id: "chk_snd_03",
        prompt: {
          fr: "Dans « die Straße » (la rue), comment sonne le groupe « St- » initial ?",
          en: "At the start of 'die Straße' (the street), how is 'St-' pronounced?",
        },
        sentenceBefore: "die ",
        sentenceAfter: "raße",
        options: ["CHT- (CHTRA-se)", "ST- (STRA-se)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Au début d'un mot ou d'un radical, « st- » et « sp- » chuintent toujours en « cht- » et « chp- » (Straße, sprechen, verstehen).",
          en: "At the beginning of a word or stem, 'st-' and 'sp-' always shift to 'sht-' and 'shp-' (Straße, sprechen, verstehen).",
        },
      },
    ],
  },
  {
    id: "mod_pt2_svo_gender",
    order: 2,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    scienceTag: {
      fr: "Stade Pienemann 2 : Phrase canonique SVO, genres visuels et négation kein/nicht",
      en: "Pienemann Stage 2: Canonical SVO order, suffix gender rules & kein/nicht",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 1-3 & 12-14",
    linkedCornelsenTopicIds: ["corn_a1b1_genus_komposita", "corn_a1b1_praesens_vokal"],
    title: {
      fr: "2. Phrase simple, les 3 genres (der/die/das) et dire non",
      en: "2. Core Sentences, the 3 Genders (der/die/das) & Saying No",
    },
    subtitle: {
      fr: "Construis tes premières phrases complètes, devine 80 % des genres grâce à la fin du mot, et choisis sans hésiter entre « kein » et « nicht ».",
      en: "Build your first full sentences, predict 80% of noun genders from word endings, and choose effortlessly between 'kein' and 'nicht'.",
    },
    whyItWorksL1: {
      fr: "En français québécois, tu as déjà l'habitude que chaque nom ait un genre (le/la), mais attention : 1) TOUS les noms allemands prennent une majuscule (un cadeau visuel énorme en dyslexie pour repérer les noms dans une phrase !), 2) il existe un 3e genre neutre (« das »), et 3) ne te fie pas au genre français (« la clé » = der Schlüssel, « le soleil » = die Sonne), fie-toi à la TERMINAISON du mot allemand !",
      en: "English has no grammatical gender, so never memorize German nouns naked ('Tisch'): fuse the color and article onto the noun ('der Tisch' = blue, 'die Karte' = rose, 'das Brot' = green). Big dyslexia bonus: ALL German nouns are capitalized, making sentence scanning way easier than English!",
    },
    keyTakeaways: [
      {
        fr: "Les terminaisons en -ung, -heit, -keit, -schaft, -tion, -tät et -ei (Bäckerei) sont 100 % féminines (« die ») !",
        en: "Endings -ung, -heit, -keit, -schaft, -tion, -tät, and -ei (Bäckerei) are 100% feminine ('die')!",
      },
      {
        fr: "Les mots en -chen (das Brötchen, das Mädchen) et les verbes transformés en noms (das Essen) sont 100 % neutres (« das »).",
        en: "Diminutives in -chen (das Brötchen, das Mädchen) and nominalized verbs (das Essen) are 100% neuter ('das').",
      },
      {
        fr: "Mot composé (Kompositum) : lis-le de DROITE à GAUCHE ! C'est toujours le dernier mot à droite qui donne le genre (die U-Bahn + der Plan = DER U-Bahn-Plan).",
        en: "Compound nouns (Komposita): the RIGHTMOST head word always controls the gender (die Miete + der Vertrag = DER Mietvertrag).",
      },
      {
        fr: "Dire non : « kein / keine » nie un nom indéfini (« pas de temps » = keine Zeit) ; « nicht » nie un verbe ou adjectif (« je ne comprends pas » = ich verstehe nicht).",
        en: "Negation: 'kein / keine' negates a noun ('no cash' = kein Bargeld); 'nicht' negates a verb or adjective ('not possible' = nicht möglich).",
      },
    ],
    scobaKind: "SVO_GENDER_NEGATION",
    microChecks: [
      {
        id: "chk_svo_01",
        prompt: {
          fr: "Quel est le genre de « Wohnung » (appartement, finit en -ung) ?",
          en: "What is the gender of 'Wohnung' (apartment, ending in -ung)?",
        },
        sentenceBefore: "",
        sentenceAfter: " Woh·nung (appartement)",
        options: ["die (100 % féminin en -ung)", "der (masculin)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Tous les noms allemands en -ung (die Wohnung, die Rechnung, die Anmeldung) sont féminins sans aucune exception !",
          en: "Every German noun ending in -ung (die Wohnung, die Rechnung, die Anmeldung) is 100% feminine.",
        },
      },
      {
        id: "chk_svo_02",
        prompt: {
          fr: "On assemble « die Krankenversicherung » + « der Schein » (le certificat). Quel article prend le mot composé ?",
          en: "Combine 'die Krankenversicherung' + 'der Schein' (certificate). Which article wins?",
        },
        sentenceBefore: "",
        sentenceAfter: " Kran·ken·ver·si·che·rungs·schein",
        options: ["der (dicté par Schein tout à droite)", "die (dicté par le premier mot)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Toujours l'ancre de droite : peu importe la longueur du mot composé, seul le dernier bloc à droite (« der Schein ») décide du genre !",
          en: "Right-hand head rule: only the final building block on the right ('der Schein') determines the gender.",
        },
      },
      {
        id: "chk_svo_03",
        prompt: {
          fr: "Comment dire « Je n'ai pas d'argent comptant » (das Bargeld = nom neutre) ?",
          en: "How do you say 'I have no cash' (das Bargeld = neuter noun)?",
        },
        sentenceBefore: "Ich habe leider ",
        sentenceAfter: " Bargeld.",
        options: ["kein", "nicht"],
        correctOptionIndex: 0,
        explanation: {
          fr: "On nie un nom (« pas DE comptant ») -> on utilise « kein » (ou « keine » au féminin/pluriel : keine Zeit).",
          en: "Because you are negating an indefinite noun ('no cash'), German uses 'kein' rather than 'nicht'.",
        },
      },
    ],
  },
  {
    id: "mod_pt4_satzklammer",
    order: 3,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    scienceTag: {
      fr: "Stade Pienemann 4 & CBLI : La tenaille Satzklammer (modaux, préfixes, Perfekt)",
      en: "Pienemann Stage 4 & CBLI: The Sentence Bracket (modals, prefixes, Perfekt)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 8, 16, 19-21 & 27",
    linkedCornelsenTopicIds: ["corn_a1b1_satzklammer_trennbar", "corn_a1b1_perfekt"],
    title: {
      fr: "3. Le secret #1 de l'allemand : la tenaille (Satzklammer)",
      en: "3. German's #1 Secret: The Sentence Bracket (Satzklammer)",
    },
    subtitle: {
      fr: "Une seule image mentale débloque d'un coup les verbes modaux (möchten/können), les verbes à préfixe séparable (ab·fahren) ET le passé parlé (Perfekt).",
      en: "One single visual blueprint unlocks modal verbs (möchten/können), separable prefix verbs (ab·fahren), AND the spoken past tense (Perfekt) all at once.",
    },
    whyItWorksL1: {
      fr: "En français, on empile tous nos morceaux de verbe au début (« Je voudrais acheter... / J'ai imprimé... »). En allemand, la phrase est une TENAILLE : le petit verbe conjugué tient le pilier #2, tout le contexte (quand, où, quoi) va au milieu, et l'information d'action décisive tombe comme un point d'ancrage tout à la fin !",
      en: "English clusters verbs right next to the subject ('I want to buy...', 'The train pulls out at 8'). German builds a 2-pillar Sentence Bracket: Pillar 1 (Position 2) holds who/tense, the middle holds time/details, and Pillar 2 (the absolute end) delivers the core action punch!",
    },
    keyTakeaways: [
      {
        fr: "Avec un modal (möchten, können, müssen) : le modal est en Pos. 2, et l'autre verbe va tout au bout sans même le conjuguer (Ich möchte Kaffee trinken) !",
        en: "With a modal (möchten, können, müssen): put the modal in Pos. 2 and drop the raw infinitive at the very end (Ich möchte Kaffee trinken)!",
      },
      {
        fr: "Avec un préfixe séparable (accentué : áb-, án-, mít-, eín-, um-) : le radical reste en Pos. 2 et le préfixe ferme la phrase (Der Zug fährt um 8 Uhr ab).",
        en: "With a separable prefix (stressed: áb-, án-, mít-, eín-): the stem holds Pos. 2 while the prefix snaps to the end (Der Zug fährt um 8 Uhr ab).",
      },
      {
        fr: "Avec un préfixe soudé (inaccentué : be-, ver-, er-, ent-) : il ne se coupe jamais et ne prend jamais « ge- » au passé (Ich habe das Paket bekommen).",
        en: "With an inseparable prefix (unstressed: be-, ver-, er-, ent-): it never splits and never takes 'ge-' in the past (Ich habe das Paket bekommen).",
      },
      {
        fr: "Au passé parlé à Berlin (Perfekt = 90 % de l'oral) : « ist » (sein) dès qu'on se déplace d'un point A à B ou change d'état (Ich bin gefahren) ; « hat » (haben) pour tout le reste (Ich habe gearbeitet). Sur un séparable, -ge- se glisse dans l'encoche : an·ge·kommen !",
        en: "Spoken Berlin past (Perfekt = 90% of speech): use 'ist' (sein) for A-to-B movement or state change (Ich bin gefahren), and 'hat' (haben) everywhere else (Ich habe gekauft). Separables tuck -ge- inside the notch: an·ge·kommen!",
      },
    ],
    scobaKind: "SATZKLAMMER_4WAY",
    microChecks: [
      {
        id: "chk_sk_01",
        prompt: {
          fr: "Tu commandes : « Je voudrais payer par carte » (möchten + zahlen). Où va « zahlen » ?",
          en: "You say: 'I would like to pay by card' (möchten + zahlen). Where does 'zahlen' go?",
        },
        sentenceBefore: "Ich möchte bitte mit Karte ",
        sentenceAfter: ".",
        options: ["zahlen (tout au bout de la tenaille)", "zahle (conjugué au milieu)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Génial : « möchte » fait déjà tout le travail en Position 2 ; le 2e verbe (« zahlen ») reste à l'infinitif tout à la fin !",
          en: "Exactly: 'möchte' already carries person and tense in Pos. 2, so raw 'zahlen' closes the bracket at the end!",
        },
      },
      {
        id: "chk_sk_02",
        prompt: {
          fr: "Le verbe « ein·steigen » (embarquer dans le métro) est séparable. Complète la phrase au présent :",
          en: "The verb 'ein·steigen' (to board) is separable. Complete the present-tense bracket:",
        },
        sentenceBefore: "Wir steigen am Alexanderplatz ",
        sentenceAfter: ".",
        options: ["ein", "einsteigen"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« steigen » tient la Position 2, et seul le préfixe « ein » se détache pour fermer la phrase tout au bout !",
          en: "'steigen' anchors Position 2, while only the detachable prefix 'ein' flies to the end of the clause.",
        },
      },
      {
        id: "chk_sk_03",
        prompt: {
          fr: "Comment dire au passé parlé à Berlin : « Je suis arrivé hier » (an·kommen = déplacement A -> B) ?",
          en: "How do you say in spoken Berlin past: 'I arrived yesterday' (an·kommen = A -> B motion)?",
        },
        sentenceBefore: "Ich ",
        sentenceAfter: " gestern in Berlin angekommen.",
        options: ["bin (déplacement -> sein)", "habe (avoir)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Déplacement d'un lieu à un autre -> auxiliaire « sein » (ich bin ... an·ge·kommen, avec -ge- glissé entre an et kommen !).",
          en: "A-to-B movement always uses 'sein' in Perfekt: 'Ich bin ... an·ge·kommen' (with -ge- wedged right inside the prefix notch).",
        },
      },
    ],
  },
  {
    id: "mod_cl_cases_space",
    order: 4,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    scienceTag: {
      fr: "Linguistique cognitive (Roche & Suñer) & VanPatten : Cas visuels et Wohin / Wo",
      en: "Cognitive Linguistics (Roche & Suñer) & VanPatten: Visual Case Roles & Wohin / Wo",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 11, 28-31 & 35-37",
    linkedCornelsenTopicIds: ["corn_a1b1_wechselpraep", "corn_a1b1_verben_praep"],
    title: {
      fr: "4. Les 4 cas sans jargon et l'espace (Wohin vs Wo)",
      en: "4. The 4 Cases Without Jargon & Spatial (Wohin vs Wo)",
    },
    subtitle: {
      fr: "Oublie les tableaux latins intimidants : les cas allemands sont juste des étiquettes visuelles sur « der/die/das » qui montrent QUI agit, QUI reçoit et SI on franchit une frontière.",
      en: "Forget intimidating Latin charts: German cases are just small article tags showing WHO acts, WHO receives, and WHETHER you are crossing a boundary.",
    },
    whyItWorksL1: {
      fr: "Déclic rassurant : à l'accusatif (objet direct), « die » et « das » NE CHANGENT MÊME PAS ! Seul le masculin « der / ein » devient « den / einen » (« Ich trinke einen Kaffee »). Et attention à 2 faux calques français fréquents : « téléphoner À qqn » est direct en allemand (« Ich rufe dich an », accusatif sans à !), tandis que « aider / remercier / écouter qqn » prend le datif (« Ich helfe dir / danke dir ») !",
      en: "Huge relief: in the Accusative (direct object), 'die' and 'das' NEVER CHANGE! Only masculine 'der / ein' shifts to 'den / einen' ('Ich kaufe einen Kaffee'). You actually still have this in English pronouns: 'he' (der) -> 'him' (den/ihm)!",
    },
    keyTakeaways: [
      {
        fr: "Nominatif (der / die / das) = L'acteur de la phrase (Qui fait l'action ?).",
        en: "Nominative (der / die / das) = The actor / subject (Who is doing it?).",
      },
      {
        fr: "Accusatif (SEUL der -> den / einen change !) = L'objet direct OU un déplacement qui franchit une limite (Wohin? -> in den Park, auf den Tisch).",
        en: "Accusative (ONLY der -> den / einen changes!) = Direct target OR boundary-crossing motion (Wohin? -> in den Park, auf den Tisch).",
      },
      {
        fr: "Datif (dem / der / dem, pluriel den + -n) = Le bénéficiaire (« à qui » : mit mir, zu dir, helfen) OU une position immobile sur place (Wo? -> im Park, auf dem Tisch).",
        en: "Dative (dem / der / dem) = Recipient ('to/for whom': mit, bei, nach, zu, aus, von) OR static location inside a zone (Wo? -> im Park, auf dem Tisch).",
      },
      {
        fr: "Prépositions toujours fixes faciles : « für, ohne, durch, gegen, um » = toujours Accusatif ; « mit, nach, bei, seit, von, zu, aus » = toujours Datif !",
        en: "Easy fixed triggers: 'für, ohne, durch, gegen, um' = 100% Accusative; 'mit, nach, bei, seit, von, zu, aus' = 100% Dative!",
      },
    ],
    scobaKind: "CASE_ROLES_SPACE",
    microChecks: [
      {
        id: "chk_cas_01",
        prompt: {
          fr: "Tu commandes « un café » (der Kaffee, masculin = objet direct). Quelle forme prends-tu ?",
          en: "You order 'a coffee' (der Kaffee, masculine direct object). Which form fits?",
        },
        sentenceBefore: "Ich nehme bitte ",
        sentenceAfter: " Kaffee.",
        options: ["einen (masculin accusatif)", "ein (nominatif)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« der Kaffee » est l'objet direct de « nehme » : au masculin accusatif, « der / ein » prend la terminaison -en -> « einen Kaffee ».",
          en: "'der Kaffee' is the direct object of 'nehme': masculine 'ein' shifts to 'einen' in the Accusative.",
        },
      },
      {
        id: "chk_cas_02",
        prompt: {
          fr: "Comparaison spatiale : « Je marche POUR ENTRER dans le parc » (der Park, franchissement Wohin ?).",
          en: "Spatial boundary crossing: 'I walk INTO the park' (der Park, Wohin? movement).",
        },
        sentenceBefore: "Ich gehe jetzt in ",
        sentenceAfter: " Park.",
        options: ["den (Wohin -> Accusatif de mouvement)", "dem (Wo -> Datif immobile)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Tu franchis l'entrée du parc ( A -> B, Wohin ? ) : Accusatif « in den Park » ! Une fois rendu à l'intérieur sans en sortir (Wo ?), ce sera « Ich bin im (in dem) Park ».",
          en: "Crossing from outside into the park (Wohin?) triggers Accusative 'in den Park'. Sitting inside it (Wo?) uses Dative 'im (in dem) Park'.",
        },
      },
      {
        id: "chk_cas_03",
        prompt: {
          fr: "Piège de premier mot (VanPatten) : « Den Mann ruft die Frau an. » Qui passe l'appel téléphonique ?",
          en: "First-noun trap (VanPatten): 'Den Mann ruft die Frau an.' Who is making the phone call?",
        },
        sentenceBefore: "Den Mann ruft ",
        sentenceAfter: " an.",
        options: [
          "La femme (die Frau = sujet, den = cible appelée)",
          "L'homme (parce qu'il est le 1er mot)",
        ],
        correctOptionIndex: 0,
        explanation: {
          fr: "Ne te fie jamais à l'ordre des mots : « Den Mann » porte la marque -en de l'objet appelé ! C'est donc « die Frau » qui appelle l'homme.",
          en: "'Den Mann' carries the Accusative '-en' object tag, proving he is being called and 'die Frau' is the caller!",
        },
      },
    ],
  },
  {
    id: "mod_pt5_v2_questions",
    order: 5,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    scienceTag: {
      fr: "Stade Pienemann 5 : Inversion V2 réelle et mécanique des questions",
      en: "Pienemann Stage 5: True V2 Inversion & Question Mechanics",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 6-7 & 26",
    linkedCornelsenTopicIds: ["corn_a1b1_praesens_vokal"],
    title: {
      fr: "5. L'aimant Position 2 (Inversion V2) et poser toute question",
      en: "5. The Position-2 Magnet (True V2) & Asking Any Question",
    },
    subtitle: {
      fr: "Pourquoi on dit « Heute fahre ich » (et jamais « Heute ich fahre »), et comment poser n'importe quelle question en déplaçant une seule brique.",
      en: "Why Germans say 'Heute fahre ich' (never 'Heute ich fahre'), and how moving one single block builds every question.",
    },
    whyItWorksL1: {
      fr: "En français et en anglais, quand on ajoute « Aujourd'hui » devant, rien ne bouge (« Aujourd'hui, je travaille »). En allemand, la Position 2 est boulonnée au plancher pour le verbe conjugué ! Il n'y a qu'UN SEUL siège devant le verbe (Position 1) : si « Heute » s'assoit en Position 1, « ich » doit glisser juste derrière le verbe en Position 3 (« Heute arbeite ich »).",
      en: "In English, fronting a time word leaves subject + verb untouched ('Today I work'). In German, Position 2 is physically bolted down for the finite verb! Only ONE block fits in Position 1: if 'Heute' takes Seat 1, 'ich' slides right behind the verb into Seat 3 ('Heute arbeite ich').",
    },
    keyTakeaways: [
      {
        fr: "Affirmation normale : [Siège 1 : Ich] + [Siège 2 VERBE : fahre] + [heute nach Berlin].",
        en: "Standard statement: [Seat 1: Ich] + [Seat 2 VERB: fahre] + [heute nach Berlin].",
      },
      {
        fr: "Temps ou lieu mis en avant : [Siège 1 : Heute] + [Siège 2 VERBE : fahre] + [Siège 3 : ich nach Berlin] (inversion automatique !).",
        en: "Time or place fronted: [Seat 1: Heute] + [Seat 2 VERB: fahre] + [Seat 3: ich nach Berlin] (automatic V2 flip!).",
      },
      {
        fr: "Question en W- (Wann, Wo, Wie viel) : [Siège 1 : Wann] + [Siège 2 VERBE : fährst] + [du nach Berlin?].",
        en: "W-Question (Wann, Wo, Wie viel): [Seat 1: Wann] + [Seat 2 VERB: fährst] + [du nach Berlin?].",
      },
      {
        fr: "Question Oui / Non : laisse le Siège 1 vide -> [VERBE direct : Fährst] + [du heute nach Berlin?] (zéro « est-ce que / do you » à inventer !).",
        en: "Yes / No Question: leave Seat 1 empty -> [VERB first: Fährst] + [du heute nach Berlin?] (no helper 'do/does' needed!).",
      },
    ],
    scobaKind: "V2_SLOT_MOVER",
    microChecks: [
      {
        id: "chk_v2_01",
        prompt: {
          fr: "Tu commences ta phrase par « Morgen » (Demain). Quelle suite respecte l'aimant Position 2 ?",
          en: "You start your sentence with 'Morgen' (Tomorrow). Which continuation obeys V2?",
        },
        sentenceBefore: "Morgen ",
        sentenceAfter: " von zu Hause.",
        options: ["arbeite ich (verbe rivé en Pos. 2)", "ich arbeite (calque FR/EN interdit)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« Morgen » occupe déjà le Siège 1 : le verbe « arbeite » DOIT occuper le Siège 2, donc « ich » passe juste après !",
          en: "'Morgen' fills Seat 1, so 'arbeite' MUST hold Seat 2 and 'ich' tucks cleanly right behind it.",
        },
      },
      {
        id: "chk_v2_02",
        prompt: {
          fr: "Comment poser la question « Parlez-vous anglais ? » (sans « est-ce que » ni « do ») ?",
          en: "How do you ask 'Do you speak English?' (formal Sie)?",
        },
        sentenceBefore: "",
        sentenceAfter: " Englisch?",
        options: ["Sprechen Sie", "Sie sprechen"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Pour toute question Oui/Non en allemand, place simplement le verbe conjugué en tête : « Sprechen Sie Englisch? / Geht Karte? ».",
          en: "German needs no 'do/does' helper: just put the conjugated verb straight in front ('Sprechen Sie Englisch?').",
        },
      },
      {
        id: "chk_v2_03",
        prompt: {
          fr: "Tu mets un gros bloc de lieu devant : « In Berlin am Ostkreuz... » Quel mot vient IMMÉDIATEMENT après ?",
          en: "You front a whole location phrase: 'In Berlin am Ostkreuz...' What word comes IMMEDIATELY next?",
        },
        sentenceBefore: "In Berlin am Ostkreuz ",
        sentenceAfter: " um.",
        options: ["steige ich (le verbe dès la Position 2 !)", "ich steige"],
        correctOptionIndex: 0,
        explanation: {
          fr: "La Position 1 compte pour UN bloc logique (même s'il fait 4 mots) : dès que le bloc de lieu est posé, le verbe « steige » frappe en Position 2 !",
          en: "Position 1 holds ONE logical chunk (even a 4-word phrase), so the finite verb 'steige' strikes immediately in Position 2!",
        },
      },
    ],
  },
  {
    id: "mod_pt6_nebensatz_b1c1",
    order: 6,
    track: "EXTENSION_B1_C1",
    cefr: "B1",
    scienceTag: {
      fr: "Extension B1-C1 (Stade Pienemann 6) : Connecteurs-aimants (weil, dass) et blocs pro",
      en: "B1-C1 Extension (Pienemann Stage 6): Verb-final connectors (weil, dass) & pro chunks",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 54-58 & B2-C1 · Kap. 4, 15, 32-38",
    linkedCornelsenTopicIds: [
      "corn_a1b1_nebensaetze",
      "corn_b2c1_wechselpraefixe",
      "corn_b2c1_nomen_verb",
      "corn_b2c1_konnektoren_c1",
    ],
    title: {
      fr: "6. Extension B1-C1 : Relier ses idées (weil, dass, obwohl) et registre pro",
      en: "6. B1-C1 Extension: Subordinating Magnets (weil, dass, obwohl) & Pro Style",
    },
    subtitle: {
      fr: "À débloquer une fois le socle A1-A2 solide : comment expliquer le « pourquoi » avec les connecteurs qui propulsent le verbe à la fin et referment les préfixes séparables.",
      en: "Unlock once your A1-A2 core feels natural: how 'because / that / although' magnets pull the conjugated verb to the end and weld separable prefixes back together.",
    },
    whyItWorksL1: {
      fr: "Selon l'hypothèse d'enseignabilité de Pienemann, apprendre « weil / dass » trop tôt mêle la règle V2. Mais une fois que tu maîtrises la tenaille V2, la règle B1 devient enfantine : les connecteurs de subordonnée (« weil, dass, wenn, ob, obwohl ») agissent comme un aimant à droite qui attire le verbe conjugué de la Position 2 jusqu'à la toute fin de la phrase (et recolle le préfixe séparable : « ..., weil der Zug um 8 Uhr abfährt ») !",
      en: "Pienemann's Teachability Hypothesis proves Stage 6 clicks effortlessly once V2 (Stage 5) is automatic: subordinating words ('weil, dass, wenn, ob, obwohl') simply pull the Position-2 verb all the way to the right bracket, snapping any separable prefix back onto the front of the verb ('..., weil der Zug um 8 Uhr abfährt')!",
    },
    keyTakeaways: [
      {
        fr: "Famille 1 (Pos. 0 neutre : und, aber, oder, denn) -> ne change rien : « ..., denn ich bin müde. »",
        en: "Group 1 (Pos. 0 pass-through: und, aber, oder, denn) -> changes nothing: '..., denn ich bin müde.'",
      },
      {
        fr: "Famille 2 (Aimant de fin : weil, dass, wenn, ob, obwohl) -> verbe conjugué TOUT À LA FIN : « ..., weil ich müde bin. »",
        en: "Group 2 (End magnet: weil, dass, wenn, ob, obwohl) -> conjugated verb AT THE VERY END: '..., weil ich müde bin.'",
      },
      {
        fr: "Dans une subordonnée, un verbe séparable ne se coupe plus : « ..., dass ich morgen in Berlin ankomme. »",
        en: "Inside a subordinate clause, separable verbs stay glued together at the end: '..., dass ich morgen ankomme.'",
      },
      {
        fr: "Famille 3 (Inversion Pos. 1 : deshalb = c'est pourquoi, trotzdem = malgré tout) -> verbe immédiatement après : « ..., deshalb bleibe ich hier. »",
        en: "Group 3 (Pos. 1 inverter: deshalb = therefore, trotzdem = nevertheless) -> verb immediately after: '..., deshalb bleibe ich hier.'",
      },
    ],
    scobaKind: "CONNECTOR_MAGNETS",
    microChecks: [
      {
        id: "chk_neb_01",
        prompt: {
          fr: "Relie avec « weil » (parce que = aimant de fin) : « Je prends le métro parce qu'il pleut aujourd'hui. »",
          en: "Connect with 'weil' (because = verb-final magnet): 'I take the subway because it is raining today.'",
        },
        sentenceBefore: "Ich nehme die U-Bahn, weil ",
        sentenceAfter: ".",
        options: ["es heute regnet (verbe à la fin)", "es regnet heute"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« weil » est un aimant de subordonnée : le verbe conjugué « regnet » glisse tout au bout avant le point.",
          en: "'weil' pulls the finite verb 'regnet' straight to the final slot of the clause.",
        },
      },
      {
        id: "chk_neb_02",
        prompt: {
          fr: "Que devient le verbe séparable « ab·fahren » après « ob » (si) : « Savez-vous si le train part ici ? »",
          en: "What happens to separable 'ab·fahren' after 'ob' (whether): 'Do you know whether the train leaves here?'",
        },
        sentenceBefore: "Wissen Sie, ob der Zug hier ",
        sentenceAfter: "?",
        options: ["abfährt (recollé tout à la fin !)", "fährt ab"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Quand « fährt » est attiré à la fin par « ob », il rejoint « ab » à la fin et les deux briques se ressoudent en « abfährt » !",
          en: "When 'ob' pulls 'fährt' to the end, it catches up with 'ab' and snaps back together into one word: 'abfährt'!",
        },
      },
      {
        id: "chk_neb_03",
        prompt: {
          fr: "Tu utilises « deshalb » (c'est pourquoi / faque, connecteur de Position 1) :",
          en: "You link a consequence with 'deshalb' (therefore, Position-1 connector):",
        },
        sentenceBefore: "Es regnet stark, deshalb ",
        sentenceAfter: " zu Hause.",
        options: ["bleibe ich (V2 juste après deshalb)", "ich bleibe"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« deshalb » occupe le Siège 1 de la nouvelle proposition principale -> le verbe « bleibe » frappe immédiatement en Position 2 !",
          en: "'deshalb' occupies Seat 1 of the new clause, so the finite verb 'bleibe' locks straight into Position 2.",
        },
      },
    ],
  },
];
