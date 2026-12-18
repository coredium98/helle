import type { GrammarTheoryModule } from "./schemas";

const cell = (fr: string, en = fr) => ({ fr, en });

export const GRAMMAR_CHAPTERS_SYSTEM: GrammarTheoryModule[] = [
  // =========================================================================
  // CHAPTER 5: CONCEPT 4 - GENDER PREDICTORS, 5 PLURALS & MONOFLEXION RELAY
  // =========================================================================
  {
    id: "mod_concept_monoflexion",
    order: 5,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    scienceTag: {
      fr: "Concept 4 (Principe de Monoflexion du groupe nominal allemand : un seul porteur de signal)",
      en: "Concept 4 (German Noun-Phrase Monoflection Principle: One Clear Signal Carrier)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 12-14 & 42-44",
    linkedCornelsenTopicIds: ["corn_a1b1_genus_komposita"],
    title: {
      fr: "5. Concept 4 : Genres, les 5 Pluriels et le Relais Unique sur l'Adjectif (Monoflexion)",
      en: "5. Concept 4: Genders, the 5 Plurals & Adjective Signal Relay (Monoflection)",
    },
    subtitle: {
      fr: "Fini l'angoisse des genres aléatoires et des 48 cases d'adjectifs : 80 % des genres suivent la fin du mot, les pluriels suivent 5 gabarits, et l'adjectif ne porte la lettre du genre (-r/-s/-e) que si l'article devant lui ne la montre pas déjà.",
      en: "End the anxiety of 'random' genders and 48 adjective cells: 80% of genders follow word endings, plurals fit 5 templates, and an adjective only carries the gender letter (-r/-s/-e) when the article ahead of it lacks one.",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Essayer de deviner le genre allemand à partir du français (la clé, le soleil, la table) et voir les terminaisons d'adjectifs (-e, -er, -es, -en) comme des exceptions arbitraires.",
        en: "Memorizing bare nouns without articles and viewing German adjective endings (-e, -er, -es, -en) as three disconnected 16-cell tables.",
      },
      germanIntuition: {
        fr: "Dans chaque groupe du nom, l'oreille allemande veut entendre UNE SEULE FOIS clairement le signal du genre/cas (-R = der, -S = das, -E = die, -N = den, -M = dem). Si l'article le crie déjà (deR gute Kaffee), l'adjectif se met au repos (-e/-en). Si « ein » est muet, l'adjectif prend le relais (ein guteR Kaffee) !",
        en: "In every noun phrase, a German ear wants to hear the gender/case flag ONCE (-R = der, -S = das, -E = die, -N = den, -M = dem). If the article shows it ('deR gute Kaffee'), the adjective relaxes (-e/-en). If 'ein' hides it, the adjective relays the flag ('ein guteR Kaffee')!",
      },
    },
    whyItWorksL1: {
      fr: "Pour un dyslexique, deux avantages visuels massifs : 1) En allemand, TOUS les noms commencent par une Majuscule au milieu de la phrase (tu repères instantanément les noms sans effort de décodage syntaxique !), et 2) la Monoflexion réduit 3 énormes tableaux d'adjectifs à une seule question : « Est-ce que la lettre (-r, -s, -e) est déjà visible sur le petit mot devant ? ».",
      en: "Two huge visual wins for dyslexia: 1) Every German noun is Capitalized mid-sentence (giving your eyes instant structural landmarks!), and 2) Monoflection collapses three 16-cell adjective charts into one visual check: 'Is the gender flag (-r, -s, -e) already visible on the determiner?'",
    },
    keyTakeaways: [
      {
        fr: "Genres fiables à ~80 % : -ung, -heit, -keit, -schaft, -tion, -tät, -ei, -ie = DIE (et ~90 % des noms en -e : die Straße, die Karte, die Lampe) ; -chen, -lein, -ment, -um, verbe en nom (das Essen) = DAS ; -er (agent), -ling, -ismus, jours/mois/saisons = DER.",
        en: "~80% reliable genders: -ung, -heit, -keit, -schaft, -tion, -tät, -ei, -ie = DIE (plus ~90% of two-syllable -e nouns: die Straße, die Karte); -chen, -ment, -um, nominalized verbs (das Essen) = DAS; -er, -ling, -ismus, days/months/seasons = DER.",
      },
      {
        fr: "Dire non : « kein / keine / keinen » se comporte exactement comme « ein » devant un nom ; « nicht » nie les verbes, adjectifs ou noms déjà définis (der/mein).",
        en: "Negation: 'kein / keine / keinen' takes the exact same endings as 'ein' before nouns; 'nicht' negates verbs, adjectives, or definite 'der/mein' nouns.",
      },
      {
        fr: "Relais Monoflexion (Nominatif/Accusatif) : deR kaltE Kaffee vs ein kaltER Kaffee · daS frischE Brot vs ein frischES Brot · diE neuE Karte = eine neuE Karte.",
        en: "Monoflection Relay (Nom./Acc.): deR kaltE Kaffee vs ein kaltER Kaffee · daS frischE Brot vs ein frischES Brot · diE neuE Karte = eine neuE Karte.",
      },
      {
        fr: "Dès qu'on passe au Datif (dem, der, einem, einer), au Génitif ou au Pluriel avec article, l'adjectif finit à 100 % en « -en » sans aucune exception (mit dem neuen Vertrag, in einer ruhigen Straße) !",
        en: "In ALL Dative, Genitive, and masculine Accusative slots (plus any plural with an article), the adjective ending is 100% '-en' with zero exceptions ('mit dem neuen Vertrag')!",
      },
    ],
    scobaKind: "MONOFLEXION_RELAY",
    slotGenerator: {
      title: {
        fr: "Atelier du Relais de Signal (Monoflexion en direct : regarde la lettre -R / -S sauter sur l'adjectif)",
        en: "Live Signal-Relay Builder (Watch -R / -S / -N jump cleanly onto the adjective)",
      },
      instruction: {
        fr: "Compare avec « der/das » (signal sur l'article), « ein/kein » (relais sur l'adjectif) et « mit dem » (repos -en au Datif) :",
        en: "Switch between 'der/das' (flag on article), 'ein/kein' (flag relayed to adjective), and 'mit dem' (Dative -en rest):",
      },
      slotALabel: { fr: "Fente 1 : Action", en: "Slot 1: Action" },
      slotAChoices: [
        {
          id: "mf_nom",
          visualCue: "[Voici : Nominatif]",
          germanChunk: "Hier ist",
          roleNote: { fr: "Nominatif (rôle source)", en: "Nominative" },
        },
        {
          id: "mf_haben",
          visualCue: "[Commander : Accusatif]",
          germanChunk: "Ich nehme",
          roleNote: { fr: "Accusatif (neutre/fém. = identique !)", en: "Accusative" },
        },
      ],
      slotBLabel: {
        fr: "Fente 2 : Relais Article + Adjectif (Neutre das)",
        en: "Slot 2: Signal Relay (Neuter das)",
      },
      slotBChoices: [
        {
          id: "rel_das",
          visualCue: "[daS porte -S -> adj. -e]",
          germanChunk: "das kalte",
          roleNote: { fr: "-S déjà sur daS !", en: "-S already on daS!" },
        },
        {
          id: "rel_ein",
          visualCue: "[ein muet -> adj. -eS !]",
          germanChunk: "ein kaltes",
          roleNote: {
            fr: "ein muet -> kalteS porte -S !",
            en: "ein lacks -S -> kalteS carries -S!",
          },
        },
        {
          id: "rel_zero",
          visualCue: "[zéro article -> adj. -eS !]",
          germanChunk: "kaltes",
          roleNote: {
            fr: "sans article -> kalteS porte -S !",
            en: "no article -> kalteS carries -S!",
          },
        },
      ],
      slotCLabel: { fr: "Fente 3 : Nom neutre", en: "Slot 3: Neuter Noun" },
      slotCChoices: [
        {
          id: "nn1",
          visualCue: "[Eau]",
          germanChunk: "Wasser.",
          roleNote: { fr: "das Wasser", en: "das Wasser" },
        },
        {
          id: "nn2",
          visualCue: "[Bière]",
          germanChunk: "Bier.",
          roleNote: { fr: "das Bier", en: "das Bier" },
        },
        {
          id: "nn3",
          visualCue: "[Petit pain]",
          germanChunk: "Brötchen.",
          roleNote: { fr: "das Brötchen (-chen = das)", en: "das Brötchen (-chen = das)" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_mono_gender_predictors",
        title: {
          fr: "Décodeur complet des 3 Genres par Terminaison et Catégorie (~80 % des noms)",
          en: "Complete Gender Predictor Chart by Ending & Category (~80% of nouns)",
        },
        headers: [
          cell("Genre", "Gender"),
          cell("Terminaisons 100 % ou quasi-fixes", "High-Reliability Endings"),
          cell("Catégories de sens", "Meaning Groups"),
          cell("Exemples courants", "Core Examples"),
        ],
        rows: [
          {
            cells: [
              cell("DIE (Féminin)", "DIE (Feminine)"),
              cell(
                "-ung, -heit, -keit, -schaft, -tion, -tät, -ei, -ik, -ur, et 90 % des mots en -e",
                "-ung, -heit, -keit, -schaft, -tion, -tät, -ei, -ik, -ur, and 90% of -e nouns",
              ),
              cell(
                "Actions abstraites, qualités, nombres substantivés",
                "Qualities, actions, numbers",
              ),
              cell("die Wohnung, die Möglichkeit, die Bäckerei, die Straße, die Karte"),
            ],
            audioDe: "die Wohnung, die Möglichkeit, die Bäckerei, die Straße, die Karte",
          },
          {
            cells: [
              cell("DAS (Neutre)", "DAS (Neuter)"),
              cell(
                "-chen, -lein, -ment, -um, -ma, préfixe Ge- collectif, tout Infinitif en nom",
                "-chen, -lein, -ment, -um, -ma, Ge- collectives, nominalized verbs",
              ),
              cell(
                "Diminutifs, activités, hôtels/cafés, métaux, langues",
                "Diminutives, activities, metals, languages",
              ),
              cell("das Brötchen, das Mädchen, das Dokument, das Zentrum, das Essen, das Gespräch"),
            ],
            audioDe: "das Brötchen, das Mädchen, das Dokument, das Essen, das Gespräch",
          },
          {
            cells: [
              cell("DER (Masculin)", "DER (Masculine)"),
              cell(
                "-er (agent/outil), -or, -ling, -ismus, -ig, -ich, et noms courts issus d'un radical de verbe",
                "-er (agent/tool), -or, -ling, -ismus, -ig, -ich, and bare verb-stem nouns",
              ),
              cell(
                "Jours, mois, saisons, météo (Regen, Schnee), points cardinaux",
                "Days, months, seasons, weather, compass points",
              ),
              cell("der Drucker, der Frühling, der Montag, der Zug (ziehen), der Ausgang (gehen)"),
            ],
            audioDe: "der Drucker, der Frühling, der Montag, der Zug, der Ausgang",
          },
        ],
      },
      {
        id: "tbl_mono_5plurals",
        title: {
          fr: "Les 5 seuls Gabarits du Pluriel allemand (tous prennent l'article « die »)",
          en: "The 5 German Plural Templates (Every Plural Takes Article 'die')",
        },
        headers: [
          cell("Gabarit", "Pattern"),
          cell("Qui le suit le plus souvent ?", "Typical Nouns"),
          cell("Singulier -> Pluriel", "Singular -> Plural"),
        ],
        rows: [
          {
            cells: [
              cell("1. -(e)n (le plus fréquent !)", "1. -(e)n (most common!)"),
              cell("95 % des féminins (die -e, -ung, -heit, -ion)", "95% of feminine nouns"),
              cell("die Karte -> die Karten · die Wohnung -> die Wohnungen"),
            ],
            audioDe: "die Karte, die Karten, die Wohnung, die Wohnungen",
          },
          {
            cells: [
              cell("2. -e (souvent + tréma ¨)", "2. -e (often + Umlaut ¨)"),
              cell(
                "Beaucoup de masculins et neutres d'une syllabe",
                "Many 1-syllable masculine & neuter nouns",
              ),
              cell("der Tag -> die Tage · der Zug -> die Züge · der Tisch -> die Tische"),
            ],
            audioDe: "der Tag, die Tage, der Zug, die Züge",
          },
          {
            cells: [
              cell("3. Zéro ajout (parfois ¨)", "3. Zero ending (sometimes ¨)"),
              cell(
                "Tous les mots finissant déjà par -er, -el, -en, -chen",
                "Nouns already ending in -er, -el, -en, -chen",
              ),
              cell(
                "das Brötchen -> die Brötchen · der Schlüssel -> die Schlüssel · der Apfel -> die Äpfel",
              ),
            ],
            audioDe: "die Brötchen, die Schlüssel, die Äpfel",
          },
          {
            cells: [
              cell("4. -er (+ tréma ¨ sur a/o/u)", "4. -er (+ Umlaut ¨ on a/o/u)"),
              cell("Noms neutres courts du quotidien", "Short everyday neuter nouns"),
              cell("das Kind -> die Kinder · das Buch -> die Bücher · das Haus -> die Häuser"),
            ],
            audioDe: "die Kinder, die Bücher, die Häuser",
          },
          {
            cells: [
              cell("5. -s", "5. -s"),
              cell(
                "Mots internationaux modernes ou finissant en -a, -i, -o, -u",
                "Modern loanwords & nouns ending in -a, -i, -o, -u",
              ),
              cell("das Café -> die Cafés · das Auto -> die Autos · das Büro -> die Büros"),
            ],
            audioDe: "die Cafés, die Autos, die Büros",
          },
        ],
      },
      {
        id: "tbl_mono_adjectives",
        title: {
          fr: "La Grille Unique de Monoflexion de l'Adjectif (qui porte le signal ?)",
          en: "Unified Monoflection Grid for Adjectives (Who Carries the Flag?)",
        },
        headers: [
          cell("Genre / Cas", "Gender / Case"),
          cell("Après der / die / das (signal déjà là)", "After der / die / das (flag on article)"),
          cell("Après ein / kein / mein (relais !)", "After ein / kein / mein (relay!)"),
          cell("Sans article (relais direct !)", "Zero Article (direct flag!)"),
        ],
        rows: [
          {
            cells: [
              cell("Masc. Nom. (-R)"),
              cell("deR gut·e Kaffee"),
              cell("ein gut·eR Kaffee"),
              cell("gut·eR Kaffee"),
            ],
            audioDe: "der gute Kaffee, ein guter Kaffee, guter Kaffee",
          },
          {
            cells: [
              cell("Neutre Nom./Acc. (-S)"),
              cell("daS kalt·e Wasser"),
              cell("ein kalt·eS Wasser"),
              cell("kalt·eS Wasser"),
            ],
            audioDe: "das kalte Wasser, ein kaltes Wasser, kaltes Wasser",
          },
          {
            cells: [
              cell("Fém. Nom./Acc. (-E)"),
              cell("diE neu·e Wohnung"),
              cell("eine neu·e Wohnung"),
              cell("frisch·e Milch"),
            ],
            audioDe: "die neue Wohnung, eine neue Wohnung, frische Milch",
          },
          {
            cells: [
              cell("Masc. Accusatif (-N)"),
              cell("deN gut·en Kaffee"),
              cell("einen gut·en Kaffee"),
              cell("gut·en Kaffee"),
            ],
            audioDe: "den guten Kaffee, einen guten Kaffee, guten Tag!",
          },
          {
            cells: [
              cell("TOUS les Datifs (dem/der)", "ALL Datives (dem/der)"),
              cell(
                "mit dem / der neu·en ... (100 % -en !)",
                "mit dem / der neu·en ... (100% -en!)",
              ),
              cell(
                "mit einem / einer neu·en ... (100 % -en !)",
                "mit einem / einer neu·en ... (100% -en!)",
              ),
              cell("mit kalt·em Wasser / frisch·er Milch"),
            ],
            audioDe: "mit dem neuen Vertrag, in einer ruhigen Straße, mit kaltem Wasser",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Quelques rares noms très fréquents en -e sont masculins parce qu'ils désignent une personne ou un aliment particulier : der Käse (le fromage), der Kaffee, der Name, der Kunde (client), der Kollege.",
        en: "A tiny handful of high-frequency -e nouns are masculine: der Käse (cheese), der Kaffee, der Name, der Kunde (customer), der Kollege.",
      },
      {
        fr: "Quand l'adjectif est placé APRES le verbe être (« Der Kaffee ist gut », « Die Wohnung ist neu »), il est 100 % INVARIABLE en allemand (zéro terminaison, même au féminin ou au pluriel !).",
        en: "Huge win: predicate adjectives AFTER 'sein/werden' ('Der Kaffee ist gut', 'Die Schuhe sind neu') NEVER take any ending at all!",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "Au début, retiens simplement deux réflexes sur les adjectifs : 1) après « ist / sind » = jamais de terminaison (`ist gut`) ; 2) dès qu'il y a un article fléchi (den, dem, der au datif, die au pluriel) = mets `-en` et tu auras juste 90 % du temps !",
        en: "Early shortcut: 1) after 'ist / sind' = zero ending ('ist gut'); 2) after any oblique article (den, dem, dative der, plural die/meine) = '-en' is right 100% of the time!",
      },
      {
        fr: "N'apprends pas les 5 pluriels comme une théorie abstraite : écoute le couple « die Karte, die Karten » à voix haute quand tu croises un mot utile.",
        en: "Do not try to memorize abstract plural rules in isolation: just hear the singular-plural rhythm pair on core survival nouns.",
      },
    ],
    microChecks: [
      {
        id: "chk_mnf_01",
        prompt: {
          fr: "Relais Monoflexion sur « das Wasser » : « ein » n'affiche pas le -s du neutre. Qui le porte ?",
          en: "Monoflection relay on neuter 'das Wasser': 'ein' lacks '-s'. What happens on the adjective?",
        },
        sentenceBefore: "Ich hätte gern ein ",
        sentenceAfter: " Wasser.",
        options: ["stilles (-s relayé sur l'adjectif !)", "stille"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« ein » ne montre pas que Wasser est neutre (das), donc l'adjectif prend le relais et affiche le -s : « ein stilles Wasser » (vs « das stille Wasser ») !",
          en: "'ein' hides the neuter '-s' of 'das', so the adjective steps up and displays it: 'ein stilles Wasser' (vs 'das stille Wasser')!",
        },
      },
      {
        id: "chk_mnf_02",
        prompt: {
          fr: "Adjectif placé APRES « sind » : « Les petits pains sont frais. »",
          en: "Predicate adjective AFTER 'sind': 'The bread rolls are fresh.'",
        },
        sentenceBefore: "Die Brötchen sind heute sehr ",
        sentenceAfter: ".",
        options: ["frisch (100 % invariable après sein !)", "frische"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Contrairement au français (« frais / fraîches »), tout adjectif placé après sein/werden reste nu et invariable : « Die Brötchen sind frisch » !",
          en: "Predicate adjectives after 'sein/werden' never inflect in German: 'Die Brötchen sind frisch'!",
        },
      },
      {
        id: "chk_mnf_03",
        prompt: {
          fr: "Au Datif après « mit dem » (signal -m déjà affiché sur dem) :",
          en: "In the Dative after 'mit dem' (flag '-m' already shown on 'dem'):",
        },
        sentenceBefore: "Ich fahre mit dem ",
        sentenceAfter: " Zug.",
        options: ["nächsten (toujours -en au Datif avec article !)", "nächstem"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« dem » porte déjà le -m du Datif -> l'adjectif se met au repos universel en « -en » : « mit dem nächsten Zug » !",
          en: "'dem' already carries the Dative '-m', so the adjective relaxes to universal '-en': 'mit dem nächsten Zug'!",
        },
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: CONCEPT 5 - MODULAR WORD FACTORY (WORTBILDUNG)
  // =========================================================================
  {
    id: "mod_concept_wortbildung",
    order: 6,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    scienceTag: {
      fr: "Concept 5 (Wortbildung : Dérivation vectorielle, Préfixes abstraits et Komposita)",
      en: "Concept 5 (Wortbildung: Vector Prefixes, Abstract Inseparables & Komposita)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 8, 14, 27 & B2-C1 · Kap. 4",
    linkedCornelsenTopicIds: [
      "corn_a1b1_satzklammer_trennbar",
      "corn_a1b1_genus_komposita",
      "corn_b2c1_wechselpraefixe",
    ],
    title: {
      fr: "6. Concept 5 : La Fabrique Modulaire des Mots (Préfixes, Suffixes et Komposita)",
      en: "6. Concept 5: The Modular Word Factory (Prefixes, Suffixes & Komposita)",
    },
    subtitle: {
      fr: "Comment deviner le sens de milliers de mots allemands sans dictionnaire : les 10 préfixes spatiaux détachables, la logique secrète des 6 préfixes soudés (be-, ver-, er-, ent-, zer-) et les suffixes qui transforment un verbe en nom ou en adjectif.",
      en: "How to decode thousands of German words at sight without a dictionary: the 10 spatial separable prefixes, the secret logic of the 6 welded prefixes (be-, ver-, er-, ent-, zer-), and productive word-building suffixes.",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Apprendre un nouveau mot opaque par concept (commencer, terminer, répondre, déchirer, praticable, gratuit).",
        en: "Memorizing opaque Romance/Latin vocabulary items one by one ('commence, conclude, tear apart, feasible, toll-free').",
      },
      germanIntuition: {
        fr: "Assembler des Lego transparents : 1) Préfixe spatial ACCENTUÉ = mouvement physique qui se détache en fin de phrase (eín·steigen) ; 2) Préfixe court NON ACCENTUÉ (be-, ver-, er-, ent-, zer-) = transformation abstraite soudée au verbe ; 3) Suffixe (-ung, -bar, -los) = change la classe du mot à vue.",
        en: "Snap transparent Lego bricks together: 1) STRESSED spatial prefix = concrete vector that detaches to Col. 4 (eín·steigen); 2) UNSTRESSED abstract prefix (be-, ver-, er-, ent-, zer-) = permanent welded shift; 3) Suffix (-ung, -bar, -los) = flips part of speech on sight.",
      },
    },
    whyItWorksL1: {
      fr: "C'est ici que ton Aide-mémoire (Arbre 1-à-1 et Matrice) devient un multiplicateur x10 : dès que tu connais 30 verbes de base + la logique des préfixes et suffixes ci-dessous, ton vocabulaire passif saute de 500 à 3 000 mots sans effort de mémorisation brute !",
      en: "This is where your 1-to-1 Verb Tree & Matrix multiply your vocabulary 10x: knowing 30 core stems + the prefix/suffix operators below expands 500 words into 3,000+ transparent meanings!",
    },
    keyTakeaways: [
      {
        fr: "Loi sonore universelle : si ta voix frappe le PRÉFIXE (áb·fahren, eín·kaufen), il se détache et prend -ge- au milieu (ab·ge·fahren). Si ta voix frappe le RADICAL (be·kóm·men, ver·sté·hen), il est soudé et ne prend JAMAIS ge- !",
        en: "Universal stress law: if stress hits the PREFIX (áb·fahren, eín·kaufen), it splits and tucks -ge- inside (ab·ge·fahren). If stress hits the STEM (be·kóm·men, ver·sté·hen), it stays welded and NEVER takes ge-!",
      },
      {
        fr: "Le code secret de « be- » : transforme un verbe avec préposition en verbe à objet direct ! (antworten auf eine Frage -> eine Frage beantworten ; sprechen über -> etwas besprechen).",
        en: "Secret operator 'be-': turns a prepositional verb into a direct-object verb! ('sprechen über den Plan' -> 'den Plan besprechen'; 'antworten auf' -> 'beantworten').",
      },
      {
        fr: "Le code de « ver- / er- / zer- / ent- » : ver- = changement complet, perte ou erreur (verlieren, sich verlaufen = se perdre !) ; er- = atteindre un résultat (erfahren, erklären) ; zer- = briser en morceaux ; ent- = retirer/débloquer.",
        en: "Abstract operators: ver- = shift, completion, or going astray ('sich verlaufen' = get lost, ' sich verschreiben' = typo!); er- = achieve an outcome; zer- = shatter apart; ent- = remove/extract.",
      },
      {
        fr: "Suffixes magiques : Verbe + -ung = Nom féminin (zahlen -> die Zahlung) ; Verbe + -bar = « -able » (machbar = faisable, bezahlbar = abordable) ; Nom + -los = « sans » (bargeldlos = sans comptant, kostenlos = gratuit).",
        en: "Power suffixes: Verb + -ung = Feminine noun (zahlen -> die Zahlung); Verb + -bar = '-able' (machbar = doable, bezahlbar = affordable); Noun + -los = '-less / free' (kostenlos = free of charge).",
      },
    ],
    scobaKind: "SVO_GENDER_NEGATION",
    slotGenerator: {
      title: {
        fr: "Atelier de la Fabrique de Mots : un seul radical « steigen » (franchir un pas) + vecteurs",
        en: "Word-Factory Slot Builder: One Stem 'steigen' + Spatial Prefix Vectors",
      },
      instruction: {
        fr: "Garde la même phrase de métro à Berlin et change uniquement le vecteur spatial de fermeture :",
        en: "Keep the same Berlin transit frame and swap only the closing spatial prefix vector:",
      },
      slotALabel: { fr: "Fente 1 : Ancrage V2", en: "Slot 1: V2 Stem Anchor" },
      slotAChoices: [
        {
          id: "st1",
          visualCue: "[Maintenant : Wir]",
          germanChunk: "Wir steigen",
          roleNote: { fr: "steigen en Pos. 2", en: "steigen in Pos. 2" },
        },
        {
          id: "st2",
          visualCue: "[Station suivante : Ich]",
          germanChunk: "Gleich steige ich",
          roleNote: { fr: "Gleich -> V2 steige ich", en: "Gleich -> V2 steige ich" },
        },
      ],
      slotBLabel: { fr: "Fente 2 : Station Berlin", en: "Slot 2: Berlin Station" },
      slotBChoices: [
        {
          id: "sb1",
          visualCue: "[Alexanderplatz]",
          germanChunk: "am Alexanderplatz",
          roleNote: { fr: "an + dem = am", en: "an + dem = am" },
        },
        {
          id: "sb2",
          visualCue: "[Ostkreuz]",
          germanChunk: "am Ostkreuz",
          roleNote: { fr: "point de correspondance", en: "hub station" },
        },
      ],
      slotCLabel: {
        fr: "Fente 3 : Vecteur spatial (Col. 4)",
        en: "Slot 3: Spatial Prefix (Col. 4)",
      },
      slotCChoices: [
        {
          id: "sc_ein",
          visualCue: "[ein : vers l'intérieur -> embarquer]",
          germanChunk: "ein.",
          roleNote: { fr: "ein·steigen", en: "ein·steigen (board)" },
        },
        {
          id: "sc_um",
          visualCue: "[um : changement -> correspondance]",
          germanChunk: "um.",
          roleNote: { fr: "um·steigen", en: "um·steigen (transfer)" },
        },
        {
          id: "sc_aus",
          visualCue: "[aus : vers dehors -> débarquer]",
          germanChunk: "aus.",
          roleNote: { fr: "aus·steigen", en: "aus·steigen (get off)" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_wort_prefixes_complete",
        title: {
          fr: "Les Préfixes Verbaux Allemands : Séparables Spatiaux vs Inséparables Abstraits",
          en: "German Verb Prefixes: Spatial Separables vs Abstract Inseparables",
        },
        headers: [
          cell("Type & Accent", "Type & Stress"),
          cell("Préfixes clés", "Core Prefixes"),
          cell("Idée visuelle / Opérateur", "Visual Vector / Operator"),
          cell("Exemples (Présent & Perfekt)", "Examples (Present & Perfekt)"),
        ],
        rows: [
          {
            cells: [
              cell("Séparables (Accent sur préfixe)", "Separable (Prefix stressed)"),
              cell(
                "ein- (dedans) vs aus- (dehors) · auf- (haut/ouvert) vs zu- (fermé)",
                "ein- (in) vs aus- (out) · auf- (up/open) vs zu- (shut)",
              ),
              cell(
                "Entrée/sortie, ouverture/fermeture physique",
                "Physical entry/exit, opening/closing",
              ),
              cell("Mach die Tür auf / zu! · Ich habe eingekauft."),
            ],
            audioDe: "Mach die Tür auf! Mach die Tür zu! Ich habe eingekauft.",
          },
          {
            cells: [
              cell("Séparables (Trajectoire)", "Separable (Trajectory)"),
              cell(
                "an- (contact/allumer) vs ab- (départ/retrait) · mit- (avec) · zurück- (retour) · weiter- (continuer)",
                "an- (contact/on) vs ab- (away/off) · mit- · zurück- · weiter-",
              ),
              cell(
                "Contact/allumage, détachement, accompagnement, suite",
                "Contact/switching on, detachment, along, onward",
              ),
              cell("Das Licht geht an. · Der Zug fährt ab. · Wir machen weiter!"),
            ],
            audioDe: "Das Licht geht an. Der Zug fährt ab. Wir machen weiter!",
          },
          {
            cells: [
              cell("Inséparables (100 % soudés, sans ge-)", "Inseparable (100% welded, no ge-)"),
              cell("be-, ver-, er-, ent-, zer-, emp-, ge-, miss-"),
              cell(
                "be- = cible directe ; ver- = changement/erreur ; er- = résultat ; zer- = briser",
                "be- = direct object; ver- = shift/astray; er- = achieve; zer- = shatter",
              ),
              cell("Ich bespreche das. · Ich habe mich verlaufen. · Er hat nichts erreicht."),
            ],
            audioDe: "Ich bespreche das. Ich habe mich verlaufen. Er hat nichts erreicht.",
          },
          {
            cells: [
              cell("Double accent (Wechselpräfixe)", "Dual-Stress (um-, über-, unter-, durch-)"),
              cell("úm- / um- · ǘber- / über- · únter- / unter-"),
              cell(
                "Préfixe accentué = physique & séparable ; Radical accentué = abstrait & soudé",
                "Prefix stress = physical & splits; Stem stress = abstract & welded",
              ),
              cell("Er fährt das Schild um (renverse) vs Er umfährt den Stau (contourne)."),
            ],
            audioDe: "Er fährt das Schild um. Er umfährt den Stau.",
          },
        ],
      },
      {
        id: "tbl_wort_suffixes_komposita",
        title: {
          fr: "Multiplicateurs de Vocabulaire : Suffixes Productifs et Loi des Komposita",
          en: "Vocabulary Multipliers: Productive Suffixes & Komposita Head Law",
        },
        headers: [
          cell("Brique de construction", "Word-Building Operator"),
          cell("Transformation produite", "Resulting Meaning & Gender"),
          cell("Exemples transparents à vue", "Sight-Decodable Examples"),
        ],
        rows: [
          {
            cells: [
              cell("Verbe + -ung", "Verb + -ung"),
              cell(
                "Action / document officiel -> 100 % DIE",
                "Action / official document -> 100% DIE",
              ),
              cell("melden -> die Anmeldung · prüfen -> die Prüfung · zahlen -> die Zahlung"),
            ],
            audioDe: "die Anmeldung, die Prüfung, die Zahlung",
          },
          {
            cells: [
              cell("Adjectif + -heit / -keit", "Adjective + -heit / -keit"),
              cell("Qualité / concept -> 100 % DIE", "Quality / abstract noun -> 100% DIE"),
              cell(
                "sicher -> die Sicherheit · möglich -> die Möglichkeit · pünktlich -> die Pünktlichkeit",
              ),
            ],
            audioDe: "die Sicherheit, die Möglichkeit, die Pünktlichkeit",
          },
          {
            cells: [
              cell("Verbe + -bar", "Verb stem + -bar"),
              cell(
                "Adjectif « faisable / -able » (un-...-bar = impossible)",
                "Adjective '-able / feasible'",
              ),
              cell("machen -> machbar · bezahlen -> bezahlbar · trinken -> trinkbar"),
            ],
            audioDe: "machbar, bezahlbar, trinkbar",
          },
          {
            cells: [
              cell("Nom + -los / -frei", "Noun + -los / -frei"),
              cell("Adjectif « sans / exempt de »", "Adjective '-less / -free'"),
              cell("kostenlos (gratuit), bargeldlos (sans comptant), problemlos, alkoholfrei"),
            ],
            audioDe: "kostenlos, bargeldlos, problemlos, alkoholfrei",
          },
          {
            cells: [
              cell("Kompositum [A + (s/n) + B]", "Compound Noun [Modifier + Head]"),
              cell(
                "Lis de DROITE à GAUCHE : le mot B tout à droite fixe l'objet et le genre !",
                "Read RIGHT-to-LEFT: rightmost word B sets category & gender!",
              ),
              cell("die Miete + der Vertrag = der Mietvertrag (un contrat -> de loyer)"),
            ],
            audioDe: "der Mietvertrag, die Krankenversicherungskarte",
          },
        ],
      },
      {
        id: "tbl_wort_dual_stress_pairs",
        title: {
          fr: "Les Préfixes à Double Accent (um-, über-, unter-, durch-) : l'oreille décide tout",
          en: "Dual-Stress Prefixes (um-, über-, unter-, durch-): Spoken Stress Decides Everything",
        },
        headers: [
          cell("Préfixe", "Prefix"),
          cell("Accent PRÉFIXE (physique -> se détache)", "PREFIX Stress (physical -> splits)"),
          cell(
            "Accent RADICAL (abstrait -> soudé, sans ge-)",
            "STEM Stress (abstract -> welded, no ge-)",
          ),
        ],
        rows: [
          {
            cells: [
              cell("um-"),
              cell(
                "UM·fahren (renverser en roulant) : Er fährt das Schild um.",
                "UM·fahren (knock down): Er fährt das Schild um.",
              ),
              cell(
                "umFAH·ren (contourner) : Wir umfahren den Stau.",
                "umFAH·ren (bypass): Wir umfahren den Stau.",
              ),
            ],
            audioDe: "Er fährt das Schild um. Wir umfahren den Stau.",
          },
          {
            cells: [
              cell("über-"),
              cell(
                "Ü·ber·setzen (traverser en bac) : Die Fähre setzt über.",
                "Ü·ber·setzen (ferry across): Die Fähre setzt über.",
              ),
              cell(
                "überSET·zen (traduire) : Ich übersetze den Vertrag.",
                "überSET·zen (translate): Ich übersetze den Vertrag.",
              ),
            ],
            audioDe: "Die Fähre setzt über. Ich übersetze den Vertrag.",
          },
          {
            cells: [
              cell("unter-"),
              cell(
                "UN·ter·stellen (mettre à l'abri dessous) : Ich stelle das Rad unter.",
                "UN·ter·stellen (shelter under): Ich stelle das Rad unter.",
              ),
              cell(
                "unterSCHREI·ben (signer) : Ich habe den Mietvertrag unterschrieben.",
                "unterSCHREI·ben (sign): Ich habe den Mietvertrag unterschrieben.",
              ),
            ],
            audioDe: "Ich stelle das Rad unter. Ich habe den Mietvertrag unterschrieben.",
          },
          {
            cells: [
              cell("durch-"),
              cell(
                "DURCH·fahren (traverser sans arrêt) : Der Zug fährt hier durch.",
                "DURCH·fahren (drive straight through): Der Zug fährt hier durch.",
              ),
              cell(
                "durchSCHAU·en (percer à jour) : Ich durchschaue seinen Plan.",
                "durchSCHAU·en (see right through): Ich durchschaue seinen Plan.",
              ),
            ],
            audioDe: "Der Zug fährt hier durch. Ich durchschaue seinen Plan.",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Ne confonds jamais « wieder- » (avec ie long = de nouveau, refaire : wiederholen) et « wider- » (avec i court = contre, s'opposer : widersprechen = contredire).",
        en: "Distinguish 'wieder-' (with 'ie' = again: wiederholen) from 'wider-' (with single 'i' = against: widersprechen = contradict).",
      },
      {
        fr: "Dans les Komposita, un petit « -s- » ou « -(e)n- » sonore (Fugen-s) s'insère souvent comme jointure entre deux briques (Arbeit + s + Zimmer = das Arbeitszimmer, Versicherung + s + Karte) : il ne change rien au sens ni au genre !",
        en: "Compound nouns often insert a phonetic glue letter '-s-' or '-n-' ('Fugen-s', as in 'Arbeitszimmer, Versicherungskarte'): it is purely rhythmic glue and never alters meaning or gender.",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "N'essaie pas d'apprendre d'avance les 5 préfixes à double accent (um-, über-, unter-, durch-) sur des dizaines de verbes rares : 3 ou 4 paires courantes (übersetzen traduire vs traverser, umfahren, unterschreiben signer) suffisent largement jusqu'au B2.",
        en: "Do not memorize rare dual-stress prefix pairs upfront: just 3 everyday verbs ('unterschreiben' = sign, 'übersetzen' = translate, 'umsteigen' = transfer) cover almost everything until B2.",
      },
      {
        fr: "Ne cherche jamais à mémoriser des mots de 25 lettres d'un bloc : coupe-les mentalement à chaque nom interne (Kranken · versicherungs · karte).",
        en: "Never memorize 25-letter German words as monoliths: slice them visually into their 2 or 3 everyday building blocks.",
      },
    ],
    microChecks: [
      {
        id: "chk_wb_01",
        prompt: {
          fr: "Tu vois pour la première fois « bezahlbar » (bezahlen = payer + -bar). Que signifie-t-il ?",
          en: "You see 'bezahlbar' for the first time ('bezahlen' = pay + '-bar'). What does it mean?",
        },
        sentenceBefore: "Die Wohnung in Berlin ist noch ",
        sentenceAfter: ".",
        options: ["abordable / payable (-bar = -able)", "hors de prix (sans argent)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Le suffixe « -bar » sur n'importe quel radical de verbe crée le sens « qu'on peut faire » (bezahlbar = abordable, machbar = faisable, essbar = comestible) !",
          en: "Suffix '-bar' on any verb stem transparently means '-able / doable' ('bezahlbar' = affordable)!",
        },
      },
      {
        id: "chk_wb_02",
        prompt: {
          fr: "Le verbe « be·ant·wor·ten » commence par le préfixe inaccentué « be- ». Comment forme-t-il son passé Perfekt ?",
          en: "The verb 'be·ant·wor·ten' starts with unstressed 'be-'. What is its past participle?",
        },
        sentenceBefore: "Ich habe Ihre E-Mail schon ",
        sentenceAfter: ".",
        options: ["beantwortet (soudé -> jamais de -ge- !)", "begeantwortet"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Loi sans exception : les préfixes soudés non accentués (be-, ver-, er-, ent-, zer-) ne prennent JAMAIS « ge- » au participe passé !",
          en: "Zero-exception law: unstressed inseparable prefixes (be-, ver-, er-, ent-, zer-) NEVER add 'ge-' in the past participle!",
        },
      },
      {
        id: "chk_wb_03",
        prompt: {
          fr: "Avec « sich ver- » (erreur de trajectoire) sur « laufen » (marcher), que veut dire « Ich habe mich verlaufen » ?",
          en: "Applying reflexive 'sich ver-' (going astray) to 'laufen' (walk): 'Ich habe mich verlaufen'?",
        },
        sentenceBefore: "Entschuldigung, ich habe mich ",
        sentenceAfter: ".",
        options: ["Je me suis perdu (en marchant)", "J'ai couru très vite"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Génial : « sich ver- » exprime l'erreur d'exécution sur n'importe quelle action : sich verlaufen (se perdre à pied), sich verfahren (se perdre en roulant), sich verschreiben (faute de frappe), sich verhören (mal entendre) !",
          en: "Reflexive 'sich ver-' means 'misfire / go astray' on any action: sich verlaufen (get lost walking), sich verfahren (take a wrong turn driving), sich verschreiben (make a typo)!",
        },
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7: CONCEPT 6 - SPOKEN TENSE, KONJUNKTIV II, MODALPARTIKELN & CONNECTORS
  // =========================================================================
  {
    id: "mod_concept_tempus_ton",
    order: 7,
    track: "EXTENSION_B1_C1",
    cefr: "B1",
    scienceTag: {
      fr: "Concept 6 (Système temporel parlé, Konjunktiv II, Modalpartikeln & Stade Pienemann 6)",
      en: "Concept 6 (Spoken Tense System, Konjunktiv II Politeness, Modalpartikeln & Pienemann Stage 6)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 19-21, 54-58, 71 & B2-C1 · Kap. 15, 32-38",
    linkedCornelsenTopicIds: [
      "corn_a1b1_perfekt",
      "corn_a1b1_nebensaetze",
      "corn_b2c1_nomen_verb",
      "corn_b2c1_konnektoren_c1",
    ],
    title: {
      fr: "7. Concept 6 : Temps Parlé, Politesse (Konjunktiv II), Ton Berlinois (mal/doch) et Connecteurs",
      en: "7. Concept 6: Spoken Past, Polite Konjunktiv II, Berlin Tone Particles & Connectors",
    },
    subtitle: {
      fr: "Toute la matière pour parler du passé, du futur, adoucir tes demandes avec « hätte / wäre / würde », comprendre les petits mots d'âme berlinois (mal, doch, ja, eigentlich) et relier tes idées complexes (weil, dass, obwohl, deshalb).",
      en: "Everything you need to talk about past and future, soften requests with 'hätte / wäre / würde', sound genuinely human with Berlin tone particles ('mal, doch, ja, eigentlich'), and connect clauses ('weil, dass, obwohl, deshalb').",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Chercher 6 temps de conjugaison différents (imparfait, passé composé, futur simple, conditionnel, subjonctif) et ignorer les petits mots « mal / doch / ja ».",
        en: "Translating 'was doing / have done / did / am going to' into separate complex tenses and skipping small German tone particles.",
      },
      germanIntuition: {
        fr: "Minimalisme temporel + richesse de nuance : 1) Présent = présent + futur ; 2) Passé parlé = « war / hatte / wollte / konnte » pour les états + « habe/bin ... gemacht/gefahren » pour toutes les actions ; 3) Tréma (hätte, wäre, könnte, würde) = politesse ou hypothèse ; 4) Particules (mal, doch, ja) = chaleur et ton social ; 5) Connecteurs (weil/dass vs deshalb) = pilotent la place du verbe.",
        en: "Temporal minimalism + pragmatic richness: 1) Present covers present + future; 2) Spoken past = short 'war / hatte / konnte / musste' for states + 'habe/bin + participle' for actions; 3) Umlaut ('hätte, wäre, könnte, würde') = politeness/hypotheticals; 4) Particles ('mal, doch, ja') = social warmth; 5) Connectors steer verb position.",
      },
    },
    whyItWorksL1: {
      fr: "Regarde la simplicité du système parlé : tu n'as besoin que de 2 temps actifs + 4 formes de politesse avec tréma (`ich hätte gern`, `das wäre super`, `könnten Sie`, `ich würde sagen`) pour sonner poli, nuancé et naturel dans n'importe quel bureau, clinique ou café de Berlin !",
      en: "Look how lean spoken German really is: 2 active tenses + 4 umlauted politeness forms ('ich hätte gern', 'das wäre toll', 'könnten Sie', 'ich würde...') make you sound warm, polite, and natural in any Berlin office, clinic, or cafe!",
    },
    keyTakeaways: [
      {
        fr: "Passé parlé à Berlin : utilise la forme courte uniquement sur war (étais), hatte (avais) et les modaux (konnte, musste, wollte, durfte). Pour 100 % des autres actions, utilise le Perfekt (ist si déplacement A->B ou changement d'état ; hat sinon).",
        en: "Spoken Berlin past: use short Präteritum strictly for 'war' (was), 'hatte' (had), and modals ('konnte, musste, wollte'). For 100% of other actions, use Perfekt ('ist' for A->B motion or state change; 'hat' otherwise).",
      },
      {
        fr: "Konjunktiv II (politesse & « si ») : haben -> ich hätte (j'aimerais avoir), sein -> das wäre (ce serait), können -> könnten Sie (pourriez-vous), et pour tout autre verbe : « ich würde + Infinitif » (je ferais...).",
        en: "Konjunktiv II (politeness & 'would/could'): haben -> hätte, sein -> wäre, können -> könnten, and for any other verb simply 'würde + Infinitive' ('Ich würde gern mitkommen')!",
      },
      {
        fr: "Les 4 particules de ton berlinoises (au milieu de la phrase) : « mal » adoucit une demande (Schau mal!), « doch » invite ou contredit gentiment (Komm doch mit!), « ja » rappelle une évidence partagée (Das ist ja toll!), « eigentlich » ouvre une question curieuse (Woher kommst du eigentlich?).",
        en: "4 Berlin tone particles (in the middle field): 'mal' softens requests ('Schau mal!'), 'doch' warmly nudges ('Komm doch rein!'), 'ja' marks shared surprise/fact ('Das ist ja super!'), 'eigentlich' softens curious questions ('Was machst du eigentlich?').",
      },
      {
        fr: "Les 3 familles de connecteurs : 1) Pos. 0 neutre (und, aber, oder, denn) ; 2) Inversion Pos. 1 (deshalb, trotzdem, dann -> verbe juste après) ; 3) Mur de fin (weil, dass, wenn, ob, obwohl, als -> verbe conjugué tout au bout).",
        en: "3 connector families: 1) Pos. 0 neutral (und, aber, oder, denn); 2) Pos. 1 V2 inverter (deshalb, trotzdem, dann -> verb right after); 3) Right-wall magnet (weil, dass, wenn, ob, obwohl, als -> finite verb at the very end).",
      },
    ],
    scobaKind: "CONNECTOR_MAGNETS",
    slotGenerator: {
      title: {
        fr: "Atelier Politesse, Ton Berlinois et Connecteurs (Konjunktiv II + Modalpartikeln + weil/deshalb)",
        en: "Politeness, Berlin Tone & Connector Slot Builder (Konjunktiv II + Particles + Clauses)",
      },
      instruction: {
        fr: "Combine une ouverture polie (Konjunktiv II + particule « mal ») avec une raison en « weil » ou « denn » :",
        en: "Combine a polite Konjunktiv II request (+ softening 'mal') with a reason clause:",
      },
      slotALabel: {
        fr: "Fente 1 : Ouverture polie (Konjunktiv II)",
        en: "Slot 1: Polite Konjunktiv II",
      },
      slotAChoices: [
        {
          id: "k1",
          visualCue: "[Poli : Pourriez-vous...]",
          germanChunk: "Könnten Sie mir",
          roleNote: { fr: "können -> könnten", en: "could you (formal)" },
        },
        {
          id: "k2",
          visualCue: "[Ami : Pourrais-tu...]",
          germanChunk: "Könntest du mir",
          roleNote: { fr: "du -> könntest", en: "could you (friend)" },
        },
      ],
      slotBLabel: {
        fr: "Fente 2 : Particule de douceur « mal » + Action",
        en: "Slot 2: Softening 'mal' + Action",
      },
      slotBChoices: [
        {
          id: "p1",
          visualCue: "[mal kurz helfen]",
          germanChunk: "bitte mal kurz helfen,",
          roleNote: { fr: "mal = adoucit « un p'tit coup »", en: "'mal' softens to 'real quick'" },
        },
        {
          id: "p2",
          visualCue: "[das mal zeigen]",
          germanChunk: "das bitte mal zeigen,",
          roleNote: { fr: "zeigen = montrer", en: "zeigen = show" },
        },
      ],
      slotCLabel: {
        fr: "Fente 3 : Connecteur (compare weil vs denn !)",
        en: "Slot 3: Connector (weil vs denn)",
      },
      slotCChoices: [
        {
          id: "cn_weil",
          visualCue: "[weil -> verbe bin à la fin !]",
          germanChunk: "weil ich neu in Berlin bin?",
          roleNote: { fr: "weil -> bin tout au bout", en: "weil -> bin at the very end" },
        },
        {
          id: "cn_denn",
          visualCue: "[denn -> ordre normal ich bin]",
          germanChunk: "denn ich bin neu in Berlin?",
          roleNote: { fr: "denn = Pos. 0 sans déplacer bin", en: "denn = Pos. 0 normal order" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_tempus_spoken_past",
        title: {
          fr: "Le Système complet du Passé Parlé à Berlin (Prétérit court vs Perfekt)",
          en: "Complete Spoken Berlin Past System (Short Präteritum vs Perfekt)",
        },
        headers: [
          cell("Catégorie de verbe", "Verb Group"),
          cell("Temps utilisé à l'oral", "Spoken Form"),
          cell("Mécanique de formation", "Formation Blueprint"),
          cell("Exemples parlés", "Spoken Examples"),
        ],
        rows: [
          {
            cells: [
              cell("sein, haben & les 6 modaux", "sein, haben & the 6 modals"),
              cell("Prétérit court (Pos. 2)", "Short Präteritum (Pos. 2)"),
              cell(
                "war, hatte, konnte, musste, wollte, durfte, sollte",
                "war, hatte, konnte, musste, wollte, durfte, sollte",
              ),
              cell("Gestern war ich müde und hatte keine Zeit, also konnte ich nicht kommen."),
            ],
            audioDe: "Gestern war ich müde und hatte keine Zeit, also konnte ich nicht kommen.",
          },
          {
            cells: [
              cell("Verbes réguliers (faibles)", "Regular weak verbs"),
              cell("Perfekt (hat/ist + ge-...-t)", "Perfekt (hat/ist + ge-...-t)"),
              cell(
                "machen -> gemacht · kaufen -> gekauft · arbeiten -> gearbeitet",
                "ge- + stem + -t",
              ),
              cell("Ich habe gestern den ganzen Tag gearbeitet und eingekauft."),
            ],
            audioDe: "Ich habe gestern den ganzen Tag gearbeitet und eingekauft.",
          },
          {
            cells: [
              cell("Verbes forts (à changement vocalique)", "Strong irregular verbs"),
              cell("Perfekt (hat/ist + ge-...-en)", "Perfekt (hat/ist + ge-...-en)"),
              cell(
                "fahren -> ist gefahren · kommen -> ist gekommen · trinken -> hat getrunken · schreiben -> hat geschrieben",
                "ge- + stem + -en",
              ),
              cell("Wir sind früh angekommen und haben Kaffee getrunken."),
            ],
            audioDe: "Wir sind früh angekommen und haben Kaffee getrunken.",
          },
          {
            cells: [
              cell(
                "Verbes en -ieren & inséparables (be-, ver-, er-)",
                "-ieren & inseparable verbs",
              ),
              cell("Perfekt SANS « ge- » !", "Perfekt WITHOUT 'ge-'!"),
              cell(
                "studieren -> hat studiert · passieren -> ist passiert · bekommen -> hat bekommen",
                "Zero 'ge-' added!",
              ),
              cell("Was ist passiert? Ich habe die Bestätigung bekommen."),
            ],
            audioDe: "Was ist passiert? Ich habe die Bestätigung bekommen.",
          },
        ],
      },
      {
        id: "tbl_tempus_konjunktiv_particles",
        title: {
          fr: "Politesse Native (Konjunktiv II) et les 5 Particules de Ton Berlinoises",
          en: "Native Politeness (Konjunktiv II) & the 5 Berlin Tone Particles",
        },
        headers: [
          cell("Outil natif", "Native Tool"),
          cell("Forme exacte", "Exact Form"),
          cell("Effet immédiat dans la conversation", "Pragmatic Effect"),
          cell("Phrase authentique", "Authentic Berlin Line"),
        ],
        rows: [
          {
            cells: [
              cell("Politesse sur « avoir / être »", "Polite 'have / be'"),
              cell("ich hätte (gern) · es/das wäre", "ich hätte (gern) · das wäre"),
              cell(
                "Commande douce au café / réponse enthousiaste",
                "Warm cafe ordering / polite feedback",
              ),
              cell("Ich hätte gern einen Espresso. / Das wäre echt super, danke!"),
            ],
            audioDe: "Ich hätte gern einen Espresso. Das wäre echt super, danke!",
          },
          {
            cells: [
              cell("Demande polie & hypothèse universelle", "Polite request & universal 'would'"),
              cell(
                "könnten / würden Sie ... + Inf. · ich würde ... + Inf.",
                "könnten / würden Sie + Inf. · ich würde + Inf.",
              ),
              cell(
                "Fonctionne sur 100 % des verbes sans exception !",
                "Works on 100% of German verbs!",
              ),
              cell("Könnten Sie mir helfen? Ich würde gern mit Karte zahlen."),
            ],
            audioDe: "Könnten Sie mir helfen? Ich würde gern mit Karte zahlen.",
          },
          {
            cells: [
              cell("Particule « mal »", "Particle 'mal'"),
              cell("non accentué au milieu", "unstressed in middle field"),
              cell(
                "Enlève toute sécheresse à un impératif ou une demande (« deux secondes / un coup »)",
                "Removes bluntness from imperatives/requests",
              ),
              cell("Schau mal! / Moment mal! / Kannst du mir mal kurz helfen?"),
            ],
            audioDe: "Schau mal! Moment mal! Kannst du mir mal kurz helfen?",
          },
          {
            cells: [
              cell(
                "Particules « doch · ja · eigentlich · halt »",
                "Particles 'doch · ja · eigentlich · halt'",
              ),
              cell("non accentués au milieu", "unstressed in middle field"),
              cell(
                "doch = encouragement ; ja = évidence partagée ; eigentlich = au fait ; halt = c'est comme ça",
                "Warmth, shared fact, curiosity, acceptance",
              ),
              cell("Komm doch rein! / Das ist ja interessant! / Wo wohnst du eigentlich?"),
            ],
            audioDe: "Komm doch rein! Das ist ja interessant! Wo wohnst du eigentlich?",
          },
        ],
      },
      {
        id: "tbl_tempus_connectors_3groups",
        title: {
          fr: "Les 3 Familles de Connecteurs et leur effet mécanique sur le Verbe",
          en: "The 3 Connector Families & Their Mechanical Effect on Verb Placement",
        },
        headers: [
          cell("Famille", "Connector Group"),
          cell("Mots clés", "Core Connectors"),
          cell("Action sur la grille à 5 champs", "Effect on 5-Field Grid"),
          cell("Exemple comparé", "Comparative Example"),
        ],
        rows: [
          {
            cells: [
              cell("1. Position 0 (Neutres)", "1. Position 0 (Pass-through)"),
              cell(
                "und (et), aber (mais), oder (ou), denn (car), sondern (mais au contraire après négation)",
                "und, aber, oder, denn, sondern",
              ),
              cell(
                "Ne compte même pas comme siège : Sujet + Verbe en Pos. 2 normal",
                "Zero shift: standard clause follows",
              ),
              cell("Es regnet, denn es ist Herbst. / Nicht bar, sondern mit Karte."),
            ],
            audioDe: "Es regnet, denn es ist Herbst. Nicht bar, sondern mit Karte.",
          },
          {
            cells: [
              cell("2. Position 1 (Inversion V2)", "2. Position 1 (V2 Inverters)"),
              cell(
                "deshalb / darum (c'est pourquoi), trotzdem (malgré tout), dann (ensuite), sonst (sinon)",
                "deshalb, trotzdem, dann, sonst",
              ),
              cell(
                "Occupe le Siège 1 -> le verbe frappe immédiatement en Siège 2 !",
                "Fills Seat 1 -> verb strikes right after in Seat 2!",
              ),
              cell("Es regnet, deshalb nehme ich den Bus. / Es regnet, trotzdem fahre ich Rad."),
            ],
            audioDe: "Es regnet, deshalb nehme ich den Bus. Es regnet, trotzdem fahre ich Rad.",
          },
          {
            cells: [
              cell("3. Subordonnants (Aimant de fin)", "3. Subordinators (End Magnets)"),
              cell(
                "weil (parce que), dass (que), wenn (si/quand), als (quand 1 fois passé), ob (si oui/non), obwohl (bien que), damit (pour que)",
                "weil, dass, wenn, als, ob, obwohl, damit",
              ),
              cell(
                "Bloque le Pivot gauche -> le verbe conjugué glisse tout au bout (et recolle le séparable) !",
                "Sends finite verb to the absolute end!",
              ),
              cell("Ich nehme den Bus, weil es stark regnet. / Frag ihn, ob er heute mitkommt."),
            ],
            audioDe: "Ich nehme den Bus, weil es stark regnet. Frag ihn, ob er heute mitkommt.",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Si tu places toute la subordonnée EN TÊTE de phrase (« Wenn es regnet, ... »), toute cette subordonnée occupe le Siège 1 de la phrase principale -> le verbe principal frappe donc immédiatement après la virgule (verbe, virgule, verbe : « Wenn es regnet, nehme ich die U-Bahn ») !",
        en: "Verb-Comma-Verb rule: when a whole subordinate clause sits up front ('Wenn es regnet, ...'), that entire clause occupies Seat 1, so the main-clause verb strikes IMMEDIATELY after the comma ('Wenn es regnet, nehme ich die U-Bahn')!",
      },
      {
        fr: "À l'oral familier à Berlin, tu entendras parfois les Berlinois faire une pause après « weil » et garder l'ordre V2 (« ..., weil: ich hab keine Zeit »), mais avec l'aimant à la fin (« weil ich keine Zeit habe »), tu es 100 % juste à l'oral comme à l'écrit.",
        en: "In casual street German you may hear speakers pause after 'weil' and use V2, but keeping the verb at the end ('weil ich keine Zeit habe') is 100% natural everywhere in speech and writing.",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "Oublie le Futur avec « werden + Infinitif » au quotidien : dire « Morgen fahre ich nach Berlin » au présent avec un mot de temps est beaucoup plus naturel à l'oral que « Ich werde fahren ».",
        en: "Skip building future tense with 'werden + Infinitive' for everyday plans: Present tense + time word ('Morgen fahre ich nach Berlin') is way more natural than 'Ich werde fahren'.",
      },
      {
        fr: "Ignore le Konjunktiv I (discours indirect des journaux télévisés : « er sei ») et le Plusquamperfekt jusqu'au niveau B2 avancé.",
        en: "Ignore journalistic Konjunktiv I ('er sei') and literary Plusquamperfekt until upper B2.",
      },
    ],
    microChecks: [
      {
        id: "chk_tmp_01",
        prompt: {
          fr: "Tu commandes poliment au café avec Konjunktiv II : « J'aimerais un café. »",
          en: "Polite cafe order using Konjunktiv II: 'I would like to have a coffee.'",
        },
        sentenceBefore: "Ich ",
        sentenceAfter: " gern einen Kaffee, bitte.",
        options: ["hätte (haben + tréma poli)", "hatte (sans tréma = j'avais dans le passé !)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Le tréma fait toute la différence sonore et de sens : « ich hatte » = j'avais (passé) ; « ich hätte gern » = j'aimerais avoir (politesse immédiate) !",
          en: "That umlaut changes everything: 'ich hatte' = I had (past); 'ich hätte gern' = I would like (polite request)!",
        },
      },
      {
        id: "chk_tmp_02",
        prompt: {
          fr: "Règle « Verbe, Virgule, Verbe » quand la subordonnée ouvre la phrase :",
          en: "Verb-Comma-Verb law when a 'Wenn...' clause opens the sentence:",
        },
        sentenceBefore: "Wenn ich morgen Zeit habe, ",
        sentenceAfter: " dich an.",
        options: [
          "rufe ich (toute la subordonnée = Siège 1 -> verbe rufe dès le Siège 2 !)",
          "ich rufe",
        ],
        correctOptionIndex: 0,
        explanation: {
          fr: "Toute la proposition « Wenn ich morgen Zeit habe » occupe la Colonne 1 : le verbe « rufe » doit donc frapper dès la Colonne 2 juste après la virgule !",
          en: "The entire 'Wenn...' clause fills Column 1, so the main verb 'rufe' must strike immediately after the comma in Column 2!",
        },
      },
      {
        id: "chk_tmp_03",
        prompt: {
          fr: "Quel petit mot Berlinois glisses-tu dans « Schau ___! » pour dire « Regarde donc un coup ! » sans paraître brusque ?",
          en: "Which Berlin tone particle softens 'Schau ___!' from a blunt command into a friendly 'Take a quick look!'?",
        },
        sentenceBefore: "Schau ",
        sentenceAfter: ", hier ist das Café!",
        options: ["mal (adoucit toute demande/impératif)", "sehr"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« mal » est le lubrifiant social #1 de l'allemand parlé : « Schau mal! / Hör mal! / Sag mal! / Moment mal! ».",
          en: "'mal' is spoken German's #1 social softener: 'Schau mal! / Hör mal! / Sag mal! / Moment mal!'.",
        },
      },
    ],
  },
];
