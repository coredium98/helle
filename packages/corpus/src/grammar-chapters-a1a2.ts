import type { GrammarTheoryModule } from "./schemas";

const cell = (fr: string, en = fr) => ({ fr, en });

export const GRAMMAR_CHAPTERS_A1_A2: GrammarTheoryModule[] = [
  // =========================================================================
  // CHAPTER 1: MSL SOUNDS, RHYTHM & ORTHOGRAPHIC TRANSPARENCY
  // =========================================================================
  {
    id: "mod_msl_sounds",
    order: 1,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    scienceTag: {
      fr: "Fondation MSL (Kormos & Nijakowska) : Décodage direct graphème-son sans passer par le français",
      en: "MSL Foundation (Kormos & Nijakowska): Direct grapheme-to-sound decoding without L1 spelling filters",
    },
    cornelsenRef: "Fondation phonétique · Pré-Kap. 1",
    linkedCornelsenTopicIds: ["corn_a1b1_praesens_vokal"],
    title: {
      fr: "1. Sons, rythme et lecture directe de l'allemand",
      en: "1. Sounds, Stress Rhythm & Direct German Reading",
    },
    subtitle: {
      fr: "Contrairement au français et à l'anglais, l'orthographe allemande est transparente à 95 % : dès que ton œil associe 12 groupes de lettres directement à leur son physique, tu lis tout mot inconnu sans hésiter.",
      en: "Unlike English or French, German spelling is 95% transparent: once your eye links 12 letter patterns directly to their physical sound, you can pronounce any unseen word reliably.",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Lire les lettres à la française (nasaliser « an/in/ein », lire « w » comme en anglais, avaler la fin des mots ou affriquer « t/d » en « ts/dz »).",
        en: "Guessing silent vowels, sliding 'o/e' into English diphthongs ('ow/ey'), or reading 'ei/ie' and 'z/w/v' with English rules.",
      },
      germanIntuition: {
        fr: "Chaque consonne écrite sonne (sauf le « h » d'allongement après voyelle), l'accent frappe comme un métronome la 1re syllabe du radical, et toute voyelle est soit tendue-longue, soit brève-nette.",
        en: "Every consonant speaks (except silent lengthening 'h' after a vowel), primary stress hits the 1st stem syllable like a drumbeat, and vowels snap cleanly between tense-long and lax-short.",
      },
    },
    whyItWorksL1: {
      fr: "Atout québécois énorme : tes voyelles brèves relâchées (« vite, toute, tuque ») correspondent déjà aux voyelles courtes allemandes, et tu possèdes nativement les sons « ü » (tuque) et « ö » (feu/beurre) ! Tes 3 seuls réglages : prononcer chaque « n/m » sans nasaliser la voyelle, expirer le « h » initial, et garder « t/d » secs devant i/u.",
      en: "American English advantage: you already aspirate initial 'h' ('haben') and 'p/t/k' naturally. Your 3 adjustments: keep vowels pure without gliding, round your lips forward like a whistle on 'ü' and 'ö', and trust the 2nd letter on 'ei' (EYE) vs 'ie' (EE).",
    },
    keyTakeaways: [
      {
        fr: "Sur « ei » vs « ie », la 2e lettre donne le son : ei = AÏ (mein, Wein), ie = Î long (Sie, Bier) ; eu / äu = OY (heute, Euro).",
        en: "On 'ei' vs 'ie', trust the 2nd letter: ei = EYE (mein, Wein), ie = long EE (Sie, Bier); eu / äu = OY (heute, Euro).",
      },
      {
        fr: "Bascule consonnes : w = V (Wasser), v = F (vier, Vater), z = TS sec (Zug, Zeit), j = Y (ja, jetzt), s + voyelle = Z vibrant (Sie).",
        en: "Consonant swap: w = V (Wasser), native v = F (vier, Vater), z = crisp TS (Zug, Zeit), j = Y (ja, jetzt), s + vowel = buzzed Z (Sie).",
      },
      {
        fr: "Chuintantes : sch = CH (schön) ; sp- et st- au début d'un mot ou radical = CHP et CHT (sprechen, Straße, verstehen).",
        en: "Sibilants: sch = SH (schön); syllable-initial sp- and st- = SHP and SHT (sprechen, Straße, verstehen).",
      },
      {
        fr: "Longueur des voyelles : suivie de « h » muet, « ie » ou 1 seule consonne = LONGUE (fah·ren, Weg) ; suivie de 2 consonnes = COURTE (kom·men, Stadt).",
        en: "Vowel length law: followed by silent 'h', 'ie', or 1 consonant = LONG (fah·ren, Weg); followed by double consonants = SHORT (kom·men, Stadt).",
      },
    ],
    scobaKind: "SOUND_BOARD",
    slotGenerator: {
      title: {
        fr: "Atelier sonore direct (Chunk-to-Slot : saluer, se situer et rythmer)",
        en: "Direct Sound & Greeting Slot Builder (Chunk-to-Slot)",
      },
      instruction: {
        fr: "Combine librement les 3 fentes et écoute la phrase allemande directement (sans traduire) :",
        en: "Swap the 3 slots freely and listen to the live German cadence directly:",
      },
      slotALabel: { fr: "Fente 1 : Salutation", en: "Slot 1: Greeting" },
      slotAChoices: [
        {
          id: "g1",
          visualCue: "[Matin]",
          germanChunk: "Guten Morgen, ich heiße Zacharie",
          roleNote: { fr: "avant midi", en: "before noon" },
        },
        {
          id: "g2",
          visualCue: "[Journée]",
          germanChunk: "Hallo, ich bin Zacharie",
          roleNote: { fr: "courant partout", en: "universal Berlin" },
        },
        {
          id: "g3",
          visualCue: "[Soir]",
          germanChunk: "Guten Abend, ich bin neu hier",
          roleNote: { fr: "dès 18 h", en: "evening" },
        },
      ],
      slotBLabel: { fr: "Fente 2 : Origine", en: "Slot 2: Origin" },
      slotBChoices: [
        {
          id: "o1",
          visualCue: "[Kanada]",
          germanChunk: "und komme aus Kanada,",
          roleNote: { fr: "aus + pays", en: "aus + country" },
        },
        {
          id: "o2",
          visualCue: "[Montréal]",
          germanChunk: "und komme aus Montréal,",
          roleNote: { fr: "aus + ville", en: "aus + city" },
        },
      ],
      slotCLabel: { fr: "Fente 3 : Présent Berlin", en: "Slot 3: Now in Berlin" },
      slotCChoices: [
        {
          id: "n1",
          visualCue: "[Berlin]",
          germanChunk: "aber jetzt wohne ich in Berlin.",
          roleNote: { fr: "jetzt -> V2 wohne ich", en: "jetzt -> V2 wohne ich" },
        },
        {
          id: "n2",
          visualCue: "[Deutsch]",
          germanChunk: "und ich lerne jetzt Deutsch.",
          roleNote: { fr: "lerne Deutsch", en: "lerne Deutsch" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_sounds_12keys",
        title: {
          fr: "Tableau complet des 12 clés lettres-sons allemandes (clique une ligne pour écouter)",
          en: "Complete 12 German Grapheme-to-Sound Keys (click any row to hear)",
        },
        headers: [
          cell("Graphème", "Grapheme"),
          cell("Son physique", "Physical Sound"),
          cell("Exemples allemands", "German Examples"),
          cell("Repère articulatoire", "Articulation Cue"),
        ],
        rows: [
          {
            cells: [
              cell("ei / ai"),
              cell("[aï]", "[eye]"),
              cell("mein, der Wein, der Mai"),
              cell("Bouche grande ouverte vers i", "Open 'ah' gliding to 'ee'"),
            ],
            audioDe: "mein, der Wein, der Mai",
          },
          {
            cells: [
              cell("ie / ih"),
              cell("[î long]", "[long ee]"),
              cell("Sie, das Bier, ihr"),
              cell("Le e final allonge simplement le i", "'e' is silent and stretches 'i'"),
            ],
            audioDe: "Sie, das Bier, ihr",
          },
          {
            cells: [
              cell("eu / äu"),
              cell("[oy]", "[oy]"),
              cell("heute, neun Euro, die Bäume"),
              cell("Comme « boy / joy »", "Like 'boy / coin'"),
            ],
            audioDe: "heute, neun Euro, die Bäume",
          },
          {
            cells: [
              cell("ä · ö · ü"),
              cell("[è] · [eu] · [u]", "[eh] · [rounded er] · [rounded ee]"),
              cell("spät, schön, fünf Brötchen"),
              cell(
                "Identiques à père, feu, tuque !",
                "Round lips forward into a whistle on ö and ü",
              ),
            ],
            audioDe: "spät, schön, fünf Brötchen",
          },
          {
            cells: [
              cell("ch doux (Ich-Laut)"),
              cell("[ç palais]", "[soft palatal hiss]"),
              cell("ich, mich, möchte, rechts"),
              cell(
                "Après i, e, ä, ö, ü, l, n, r : souffle au palais",
                "After front vowels/consonants: hiss like 'huge'",
              ),
            ],
            audioDe: "ich, mich, möchte, rechts",
          },
          {
            cells: [
              cell("ch dur (Ach-Laut)"),
              cell("[x gorge]", "[velar back fricative]"),
              cell("das Buch, doch, machen, auch"),
              cell("Après a, o, u, au : au fond de la gorge", "After back vowels a, o, u, au"),
            ],
            audioDe: "das Buch, doch, machen, auch",
          },
          {
            cells: [
              cell("sch · sp- · st-"),
              cell("[ch] · [chp] · [cht]", "[sh] · [shp] · [sht]"),
              cell("die Schule, sprechen, die Straße"),
              cell(
                "sp/st chuintent seulement en début de syllabe",
                "sp/st shift at start of word or stem",
              ),
            ],
            audioDe: "die Schule, sprechen, die Straße",
          },
          {
            cells: [
              cell("z / tz · ß"),
              cell("[ts] · [ss sourd]", "[ts] · [sharp ss]"),
              cell("der Zug, der Platz · die Straße, heißen"),
              cell(
                "z claque toujours TS ; ß suit une voyelle longue",
                "z is always TS; ß follows a long vowel/diphthong",
              ),
            ],
            audioDe: "der Zug, der Platz, die Straße, heißen",
          },
          {
            cells: [
              cell("w · v · j"),
              cell("[v] · [f] · [y]", "[v] · [f] · [y]"),
              cell("das Wasser · vier, viel · ja, das Jahr"),
              cell(
                "Seuls les emprunts (die Vase, das Visum) gardent v = [v]",
                "Loanwords (Vase, Visum) keep [v]; native 'v' = [f]",
              ),
            ],
            audioDe: "das Wasser, vier, viel, ja, das Jahr",
          },
        ],
      },
      {
        id: "tbl_sounds_length_devoicing",
        title: {
          fr: "Longueur des voyelles et assourdissement final (Auslautverhärtung)",
          en: "Vowel Length Mechanics & Final Consonant Devoicing",
        },
        headers: [
          cell("Règle physique", "Physical Law"),
          cell("Indice visuel écrit", "Visual Spelling Signal"),
          cell("Exemple prononcé", "Spoken Example"),
        ],
        rows: [
          {
            cells: [
              cell("Voyelle LONGUE tendue", "LONG tense vowel"),
              cell(
                "Voyelle + h muet, double voyelle ou 1 consonne",
                "Vowel + silent h, double vowel, or 1 consonant",
              ),
              cell("fah·ren, die Bahn, das Boot, der Tag"),
            ],
            audioDe: "fahren, die Bahn, das Boot, der Tag",
          },
          {
            cells: [
              cell("Voyelle COURTE relâchée", "SHORT lax vowel"),
              cell(
                "Voyelle suivie de 2 consonnes (mm, nn, tt, ck, tz)",
                "Vowel followed by 2+ consonants",
              ),
              cell("kom·men, die Mit·te, der Platz, das Ticket"),
            ],
            audioDe: "kommen, die Mitte, der Platz, das Ticket",
          },
          {
            cells: [
              cell("Consonne en fin de mot/syllabe", "Final b / d / g devoicing"),
              cell(
                "b -> [p], d -> [t], g -> [k] (mais -ig -> [-ikh])",
                "b -> [p], d -> [t], g -> [k] (-ig -> [-ikh])",
              ),
              cell("ab [ap], und [ount], der Tag [tak], wichtig [vikh-tikh]"),
            ],
            audioDe: "ab, und, der Tag, wichtig",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Le « v » dans les mots internationaux empruntés (die Vase, das Visum, der November, die Universität) se prononce [v] comme en français, alors que les mots germaniques (Vater, vier, viel, von, vor, verstehen) se prononcent [f].",
        en: "In international loanwords (Vase, Visum, November, Universität), 'v' sounds like [v], whereas native German words (Vater, vier, viel, von, vor, verstehen) always sound like [f].",
      },
      {
        fr: "Le groupe « chs » à l'intérieur d'un radical se prononce [ks] : sechs (6), wachsen (croître), der Fuchs (renard).",
        en: "The cluster 'chs' inside one stem sounds like [ks]: sechs (6), wachsen (grow), der Fuchs (fox).",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "Ne cherche pas à imiter un « r » roulé particulier : à Berlin, le « -er » en fin de mot ou syllabe (Wasser, Mutter, Berlin) s'adoucit naturellement en une voyelle ouverte légère proche de [-eur / -a].",
        en: "Do not stress over rolling gargled 'r's: in Berlin, final '-er' (Wasser, Mutter, besser) relaxes naturally into a soft open vowel [-uh/-ah].",
      },
      {
        fr: "Ne mémorise aucune règle d'accents écrits (é, è, ê) : ils n'existent tout simplement pas en allemand.",
        en: "Zero unpredictable silent final '-e' rules like English/French: final '-e' in German ('ich habe, die Karte') is always pronounced lightly as [-uh].",
      },
    ],
    microChecks: [
      {
        id: "chk_snd_01",
        prompt: {
          fr: "Quel mot contient le son [AÏ] ?",
          en: "Which word carries the [EYE] vowel sound?",
        },
        sentenceBefore: "Son [AÏ] -> ",
        sentenceAfter: "",
        options: ["der Wein", "das Bier"],
        correctOptionIndex: 0,
        explanation: {
          fr: "2e lettre = i -> « ei » sonne AÏ (der Wein). « ie » sonne Î long (das Bier).",
          en: "2nd letter = i -> 'ei' sounds like EYE (der Wein). 'ie' sounds like long EE (das Bier).",
        },
      },
      {
        id: "chk_snd_02",
        prompt: {
          fr: "Comment claque la première lettre de « der Zug » ?",
          en: "How does initial 'Z' in 'der Zug' sound?",
        },
        sentenceBefore: "",
        sentenceAfter: "ug",
        options: ["TS- (TSOUK)", "Z- (ZOUG)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "En allemand, « z » vaut 100 % du temps « ts » (Zug, Zeit, zahlen).",
          en: "German 'z' is 100% 'ts' (Zug, Zeit, zahlen).",
        },
      },
      {
        id: "chk_snd_03",
        prompt: {
          fr: "Dans « kom·men », pourquoi le « o » est-il court et net ?",
          en: "In 'kom·men', what signals directly that 'o' is short?",
        },
        sentenceBefore: "k",
        sentenceAfter: "mmen",
        options: ["Les deux consonnes « mm » qui suivent", "Une exception à apprendre par cœur"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Loi mécanique : 2 consonnes derrière la voyelle = voyelle courte ; « h » muet (fah·ren) = voyelle longue !",
          en: "Mechanical spelling law: double consonant ('mm') = short vowel; silent 'h' ('fah·ren') = long vowel!",
        },
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: CONCEPT 1 - THINKING FOR SPEAKING (POSTURE/MOTION) & VERB VALENCY
  // =========================================================================
  {
    id: "mod_concept_valenz",
    order: 2,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    scienceTag: {
      fr: "Concept 1 (Slobin Thinking for Speaking & Valenzgrammatik de Helbig/Buscha)",
      en: "Concept 1 (Slobin Thinking for Speaking & Helbig/Buscha Verb Valency)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 1-5, 36 & 66",
    linkedCornelsenTopicIds: ["corn_a1b1_praesens_vokal", "corn_a1b1_verben_praep"],
    title: {
      fr: "2. Concept 1 : Voir l'action comme un Allemand et le Contrat du Verbe (Valence)",
      en: "2. Concept 1: German Visual Framing & Verb Valency Contracts",
    },
    subtitle: {
      fr: "Arrête de traduire « aller » ou « être posé » : un Allemand encode toujours COMMENT un corps bouge ou tient debout, et chaque verbe ouvre un nombre précis de places autour de lui.",
      en: "Stop translating generic 'go' or 'put': a German speaker encodes HOW a body moves or stands, and every verb opens a fixed contract of participant slots around itself.",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Utiliser des verbes passe-partout abstraits (« je vais à Berlin, je vais au coin, la clé est là, la tasse est là ») puis chercher quelle préposition ajouter.",
        en: "Using vague catch-all verbs ('put the cup/book there', 'it is on the table') or memorizing verbs isolated from their case/preposition slots.",
      },
      germanIntuition: {
        fr: "Scanner physiquement la scène avant de parler : 1) Est-ce à pied (gehen), sur roues/rails (fahren) ou en avion (fliegen) ? 2) L'objet est-il debout sur sa base (stehen/stellen) ou couché à plat (liegen/legen) ? 3) Quelles places mon verbe ouvre-t-il ?",
        en: "Scan physical geometry directly: 1) On foot (gehen), wheels/rails (fahren), or air (fliegen)? 2) Standing upright on a base (stehen/stellen) or lying flat (liegen/legen)? 3) Which exact participant slots does this verb demand?",
      },
    },
    whyItWorksL1: {
      fr: "La Valence (Valenzgrammatik) élimine 80 % des soi-disant exceptions : comme une écriture comptable qui exige ses comptes précis, un verbe allemand se stocke avec ses places (« anrufen + [Personne Acc.] » sans préposition ; « helfen + [Personne Dat.] » ; « warten + [auf + Cible Acc.] »). Et au présent, les verbes forts ne changent leur voyelle qu'à « du » et « er/sie/es », jamais ailleurs !",
      en: "Verb Valency removes 80% of 'exceptions': just like a typed function signature, every German verb carries its required slots ('helfen + [Person Dat.]', 'warten + [auf + Target Acc.]'). And in the Present tense, stem-vowel shifts ONLY ever touch 'du' and 'er/sie/es', never 'ich, wir, Sie'!",
    },
    keyTakeaways: [
      {
        fr: "Mouvement : à pied = gehen · sur roues/rails/vélo/métro = fahren · en avion = fliegen (ne dis jamais « ich gehe nach Montreal » !).",
        en: "Propulsion: on foot = gehen · wheels/rails/bike/U-Bahn = fahren · by plane = fliegen (never 'ich gehe nach New York'!).",
      },
      {
        fr: "Posture des objets : debout/vertical = stehen (immobile) / stellen (poser debout) ; à plat/horizontal = liegen (immobile) / legen (poser à plat).",
        en: "Object geometry: upright/base = stehen (resting) / stellen (set upright); flat/horizontal = liegen (resting) / legen (lay flat).",
      },
      {
        fr: "Conjugaison présent : terminaisons fixes (-e, -st, -t, -en, -t, -en). Les verbes forts mutent seulement sur du et er/sie (a->ä fährst, e->i sprichst, e->ie siehst).",
        en: "Present endings (-e, -st, -t, -en, -t, -en) are universal; stem-changing verbs only shift on du and er/sie (a->ä fährst, e->i sprichst, e->ie siehst).",
      },
      {
        fr: "Contrat de Valence : apprends toujours l'empreinte du verbe (kaufen + Akk · helfen/danken/passen/gefallen + Dat · warten auf + Akk).",
        en: "Valency signature: always learn the verb with its slot contract (kaufen + Akk · helfen/danken/passen/gefallen + Dat · warten auf + Akk).",
      },
    ],
    scobaKind: "POSTURE_PROPULSION",
    slotGenerator: {
      title: {
        fr: "Atelier Zéro-Traduction : Lunette de déplacement allemand (gehen / fahren / fliegen)",
        en: "Zero-Translation Slot Builder: German Motion Framing (gehen / fahren / fliegen)",
      },
      instruction: {
        fr: "Choisis l'acteur, le mode physique de propulsion et la cible : observe comment l'allemand pense la scène :",
        en: "Pick the actor, physical propulsion mode, and destination directly in German:",
      },
      slotALabel: { fr: "Fente 1 : Qui ?", en: "Slot 1: Actor" },
      slotAChoices: [
        {
          id: "a_ich",
          visualCue: "[Ich]",
          germanChunk: "Ich",
          roleNote: { fr: "-e", en: "-e" },
        },
        {
          id: "a_wir",
          visualCue: "[Wir]",
          germanChunk: "Wir",
          roleNote: { fr: "-en", en: "-en" },
        },
      ],
      slotBLabel: { fr: "Fente 2 : Propulsion physique", en: "Slot 2: Physical Propulsion" },
      slotBChoices: [
        {
          id: "b_foot",
          visualCue: "[À pied]",
          germanChunk: "gehe zu Fuß",
          roleNote: { fr: "marche (wir -> gehen)", en: "on foot" },
        },
        {
          id: "b_rail",
          visualCue: "[Roues / Métro]",
          germanChunk: "fahre mit der U-Bahn",
          roleNote: { fr: "véhicule", en: "transit/wheels" },
        },
        {
          id: "b_bike",
          visualCue: "[Vélo]",
          germanChunk: "fahre mit dem Fahrrad",
          roleNote: { fr: "sur 2 roues", en: "by bike" },
        },
      ],
      slotCLabel: { fr: "Fente 3 : Destination", en: "Slot 3: Destination" },
      slotCChoices: [
        {
          id: "c_bak",
          visualCue: "[Boulangerie]",
          germanChunk: "zum Bäcker.",
          roleNote: { fr: "zu + dem = zum", en: "zu + dem = zum" },
        },
        {
          id: "c_off",
          visualCue: "[Bureau]",
          germanChunk: "ins Büro.",
          roleNote: { fr: "in + das = ins", en: "in + das = ins" },
        },
        {
          id: "c_bhf",
          visualCue: "[Gare]",
          germanChunk: "zum Hauptbahnhof.",
          roleNote: { fr: "point précis", en: "station target" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_valenz_posture_motion",
        title: {
          fr: "La caméra physique allemande : paires de Posture et de Propulsion",
          en: "The German Visual Camera: Posture & Propulsion Pairs",
        },
        headers: [
          cell("Géométrie visuelle", "Visual Geometry"),
          cell("Être déjà posé (Wo ? -> Datif)", "Resting Static (Wo? -> Dative)"),
          cell("Déposer / Déplacer (Wohin ? -> Acc.)", "Placing Action (Wohin? -> Acc.)"),
          cell("Scène concrète", "Concrete Scene"),
        ],
        rows: [
          {
            cells: [
              cell(
                "Vertical / sur sa base (tasse, vélo, lampe, personne)",
                "Upright on base (cup, bike, person)",
              ),
              cell("stehen (steht)"),
              cell("stellen (stellt)"),
              cell("Die Tasse steht auf dem Tisch. / Ich stelle die Tasse auf den Tisch."),
            ],
            audioDe: "Die Tasse steht auf dem Tisch. Ich stelle die Tasse auf den Tisch.",
          },
          {
            cells: [
              cell(
                "Horizontal / à plat (livre, clé, cellulaire, tapis)",
                "Flat / horizontal (book, key, phone)",
              ),
              cell("liegen (liegt)"),
              cell("legen (legt)"),
              cell("Der Schlüssel liegt hier. / Ich lege den Schlüssel auf den Tisch."),
            ],
            audioDe: "Der Schlüssel liegt hier. Ich lege den Schlüssel auf den Tisch.",
          },
          {
            cells: [
              cell("Assis (personne)", "Seated (person)"),
              cell("sitzen (sitzt)"),
              cell("sich setzen (setzt sich)"),
              cell("Wir sitzen am Fenster. / Setzen Sie sich bitte ans Fenster."),
            ],
            audioDe: "Wir sitzen am Fenster. Setzen Sie sich bitte ans Fenster.",
          },
          {
            cells: [
              cell("Suspendu au mur / plafond (manteau, plan, lampe)", "Hanging (coat, map, lamp)"),
              cell("hängen (hängt)"),
              cell("hängen (hängt)"),
              cell("Der Plan hängt an der Wand. / Wir hängen den Plan an die Wand."),
            ],
            audioDe: "Der Plan hängt an der Wand. Wir hängen den Plan an die Wand.",
          },
          {
            cells: [
              cell(
                "Propulsion humaine : pieds vs roues vs airs",
                "Propulsion: feet vs wheels vs air",
              ),
              cell("gehen (à pied) · laufen (courir/marcher)", "gehen (walk) · laufen (run/walk)"),
              cell(
                "fahren (vélo, auto, train, métro) · fliegen (avion)",
                "fahren (wheels/rails) · fliegen (plane)",
              ),
              cell("Ich gehe zum Café, aber ich fahre nach Hamburg und fliege nach Kanada."),
            ],
            audioDe: "Ich gehe zum Café, aber ich fahre nach Hamburg und fliege nach Kanada.",
          },
        ],
      },
      {
        id: "tbl_valenz_present_conjugation",
        title: {
          fr: "Conjugaison complète au Présent : réguliers, 3 mutations (du / er) et les 3 verbes piliers",
          en: "Complete Present Tense System: Regulars, 3 Stem Shifts (du / er), and 3 Pillar Verbs",
        },
        headers: [
          cell("Personne", "Person"),
          cell("Régulier (machen)", "Regular (machen)"),
          cell("Forts a->ä / e->i / e->ie", "Stem-Shift (fahren / sprechen / sehen)"),
          cell("sein · haben · werden"),
        ],
        rows: [
          {
            cells: [
              cell("ich"),
              cell("mach·e"),
              cell(
                "fahr·e · sprech·e · seh·e (zéro mutation !)",
                "fahr·e · sprech·e · seh·e (no shift!)",
              ),
              cell("bin · hab·e · werd·e"),
            ],
            audioDe: "ich mache, ich fahre, ich spreche, ich bin, ich habe, ich werde",
          },
          {
            cells: [
              cell("du (mutation ici !)", "du (shifts here!)"),
              cell("mach·st"),
              cell("fähr·st · sprich·st · sieh·st"),
              cell("bist · hast · wirst"),
            ],
            audioDe: "du machst, du fährst, du sprichst, du siehst, du bist, du hast, du wirst",
          },
          {
            cells: [
              cell("er / sie / es (mutation ici !)", "er / sie / es (shifts here!)"),
              cell("mach·t"),
              cell("fähr·t · sprich·t · sieh·t"),
              cell("ist · hat · wird"),
            ],
            audioDe: "er macht, er fährt, er spricht, er sieht, er ist, er hat, er wird",
          },
          {
            cells: [
              cell("wir"),
              cell("mach·en"),
              cell("fahr·en · sprech·en · seh·en"),
              cell("sind · hab·en · werd·en"),
            ],
            audioDe: "wir machen, wir fahren, wir sind, wir haben",
          },
          {
            cells: [
              cell("ihr (pluriel familier)", "ihr (plural informal)"),
              cell("mach·t"),
              cell("fahr·t · sprech·t · seh·t"),
              cell("seid · hab·t · werd·et"),
            ],
            audioDe: "ihr macht, ihr fahrt, ihr seid, ihr habt",
          },
          {
            cells: [
              cell("sie (ils) / Sie (Vous)", "sie (they) / Sie (formal)"),
              cell("mach·en"),
              cell("fahr·en · sprech·en · seh·en"),
              cell("sind · hab·en · werd·en"),
            ],
            audioDe: "Sie machen, Sie fahren, Sie sind, Sie haben",
          },
        ],
      },
      {
        id: "tbl_valenz_contracts",
        title: {
          fr: "Les 5 contrats de Valence à connaître absolument (élimine les faux calques)",
          en: "The 5 Core Verb Valency Contracts (Eliminates Translation Traps)",
        },
        headers: [
          cell("Contrat de places", "Slot Contract"),
          cell("Verbes clés", "Key Verbs"),
          cell("Modèle natif allemand", "Native German Frame"),
        ],
        rows: [
          {
            cells: [
              cell(
                "1. [Acteur Nom.] + [Cible Accusatif direct]",
                "1. [Actor Nom.] + [Direct Accusative]",
              ),
              cell("trinken, kaufen, brauchen, suchen, fragen, anrufen, besuchen"),
              cell("Ich rufe dich an. / Wir brauchen einen Termin. (zéro « à / de » !)"),
            ],
            audioDe: "Ich rufe dich an. Wir brauchen einen Termin.",
          },
          {
            cells: [
              cell(
                "2. [Acteur Nom.] + [Personne Datif pur]",
                "2. [Actor Nom.] + [Pure Dative Person]",
              ),
              cell("helfen, danken, zuhören, antworten, glauben"),
              cell("Ich helfe dir. / Danke, ich höre Ihnen zu."),
            ],
            audioDe: "Ich helfe dir. Danke, ich höre Ihnen zu.",
          },
          {
            cells: [
              cell(
                "3. [Objet Nom.] + Verbe + [Expérienceur Datif] (inversé !)",
                "3. [Thing Nom.] + Verb + [Experiencer Dative]",
              ),
              cell("gefallen (plaire), passen (convenir), gehören (appartenir), schmecken, fehlen"),
              cell("Berlin gefällt mir! / Passt dir halb drei? / Das gehört mir."),
            ],
            audioDe: "Berlin gefällt mir! Passt dir halb drei? Das gehört mir.",
          },
          {
            cells: [
              cell(
                "4. [Acteur] + [Bénéficiaire Datif] + [Objet Accusatif]",
                "4. [Actor] + [Recipient Dative] + [Thing Accusative]",
              ),
              cell("geben, schicken, zeigen, empfehlen, erklären"),
              cell("Ich schicke dir morgen den Vertrag. (Personne Datif avant Objet Acc. !)"),
            ],
            audioDe: "Ich schicke dir morgen den Vertrag.",
          },
          {
            cells: [
              cell(
                "5. Verbes à connecteur prépositionnel fixe",
                "5. Fixed Prepositional Slot Verbs",
              ),
              cell(
                "warten auf (+Acc), denken an (+Acc), sprechen über (+Acc) · abhängen von (+Dat), teilnehmen an (+Dat)",
              ),
              cell("Ich warte auf den Zug. / Das hängt vom Wetter ab."),
            ],
            audioDe: "Ich warte auf den Zug. Das hängt vom Wetter ab.",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Le verbe « nehmen » (prendre) double son m et perd son h uniquement sur du/er : ich nehme -> du nimmst, er nimmt. Et « wissen » (savoir un fait) se conjugue comme un modal au singulier : ich weiß, du weißt, er weiß.",
        en: "'nehmen' (take) sharpens to 'du nimmst, er nimmt', and 'wissen' (know a fact) takes zero ending on 1st/3rd singular like a modal: 'ich weiß, du weißt, er weiß'.",
      },
      {
        fr: "Pour les sensations corporelles (« j'ai froid, chaud, mal au cœur »), un Allemand ne dit jamais « ich bin heiß/kalt » (connotation sexuelle ou de caractère !), mais utilise le Datif : « Mir ist kalt / Mir ist warm ».",
        en: "Never say 'Ich bin heiß / Ich bin kalt' for body temperature (that means sexually hot / emotionally cold!): German frames bodily states in Dative: 'Mir ist warm / Mir ist kalt'.",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "Ignore complètement « ihr » (2e personne pluriel) au tout début si ça te surcharge : avec « ich, du, er/sie/es, wir, Sie », tu gères 98 % de tes échanges quotidiens.",
        en: "Do not worry about memorizing 150 irregular stem-vowel verbs upfront: fewer than 20 everyday verbs (fahren, schlafen, laufen, sprechen, geben, nehmen, essen, sehen, lesen, helfen) account for 95% of spoken vowel shifts.",
      },
      {
        fr: "Pas besoin de temps progressif (« être en train de / -ing ») : « Ich fahre » couvre à la fois « je roule » et « je suis en train de rouler » (ajoute simplement « gerade » si tu veux dire « en ce moment même »).",
        en: "Never try to build 'I am driving' (*Ich bin fahren* does not exist!): simple 'Ich fahre' (or 'Ich fahre gerade') covers both 'I drive' and 'I am driving right now'.",
      },
    ],
    microChecks: [
      {
        id: "chk_val_01",
        prompt: {
          fr: "Scène physique : une bouteille (debout sur sa base) est posée sur la table.",
          en: "Visual scene: a bottle (standing upright on its base) is on the table.",
        },
        sentenceBefore: "Die Flasche ",
        sentenceAfter: " auf dem Tisch.",
        options: ["steht (verticale sur sa base)", "liegt (couchée à plat)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Objet debout sur sa base = « steht ». Si la bouteille tombe sur le côté, là elle « liegt » !",
          en: "Standing upright on its base = 'steht'. Only if knocked flat on its side does it 'liegt'!",
        },
      },
      {
        id: "chk_val_02",
        prompt: {
          fr: "Trajet Montréal -> Berlin (traversée en avion). Quel verbe un natif utilise-t-il ?",
          en: "Trip Montréal -> Berlin (crossing by plane). Which verb fits German visual framing?",
        },
        sentenceBefore: "Nächsten Monat ",
        sentenceAfter: " ich nach Berlin.",
        options: ["fliege (dans les airs)", "gehe (uniquement à pied !)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« gehen » veut strictement dire marcher à pied ! En avion = « fliegen », en train/auto/métro = « fahren ».",
          en: "'gehen' strictly means moving on foot! By air = 'fliegen'; by rail/road = 'fahren'.",
        },
      },
      {
        id: "chk_val_03",
        prompt: {
          fr: "Contrat de valence de « passen » (convenir pour un horaire) : « 14 h 30 te convient-il ? »",
          en: "Valency contract of 'passen' (suit a schedule): 'Does 2:30 work for you?'",
        },
        sentenceBefore: "Passt ",
        sentenceAfter: " halb drei?",
        options: ["dir (personne au Datif)", "für dich"],
        correctOptionIndex: 0,
        explanation: {
          fr: "L'heure (halb drei) est l'acteur, et la personne à qui ça convient prend directement le Datif : « Passt dir halb drei? / Ja, das passt mir! ».",
          en: "The time ('halb drei') is the subject, and the person takes pure Dative: 'Passt dir halb drei?'.",
        },
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: CONCEPT 2 - 5-FIELD TOPOLOGICAL MODEL, 6 MODALS & TEKAMOLO
  // =========================================================================
  {
    id: "mod_concept_felder",
    order: 3,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    scienceTag: {
      fr: "Concept 2 (Topologisches Feldermodell de Drach/Wöllstein & Stade Pienemann 4-5)",
      en: "Concept 2 (Drach/Wöllstein 5-Field Topological Model & Pienemann Stages 4-5)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 6-8, 16-17, 26-27 & 53",
    linkedCornelsenTopicIds: ["corn_a1b1_satzklammer_trennbar"],
    title: {
      fr: "3. Concept 2 : Le Plan fixe à 5 Champs (Feldermodell), Modaux et TeKaMoLo",
      en: "3. Concept 2: The 5-Field Sentence Blueprint (Feldermodell), Modals & TeKaMoLo",
    },
    subtitle: {
      fr: "Voici toute l'architecture d'une phrase allemande : 5 zones fixes qui expliquent d'un seul coup la Position 2, l'inversion, les 6 verbes modaux, les questions, l'ordre du milieu (Quand-Pourquoi-Comment-Où) et la place exacte de « nicht ».",
      en: "Here is the complete architecture of any German sentence: 5 fixed zones that unify Position 2, subject inversion, the 6 modal verbs, questions, middle-field order (When-Why-How-Where), and 'nicht' placement.",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Empiler Sujet + tous les verbes au début, puis ajouter temps, lieu et négation un peu dans n'importe quel ordre.",
        en: "Keeping Subject + Verb glued together even after fronting 'Today...', and clustering all verb parts upfront.",
      },
      germanIntuition: {
        fr: "Poser les 2 piliers de la tenaille : Pilier gauche (Pos. 2) = qui et quel temps ; Pilier droit (tout au bout) = le cœur de l'action. Devant le Pilier gauche, il n'y a qu'UN SEUL siège de focus ; entre les deux piliers, tout se range de gauche à droite : Pronoms -> Quand -> Pourquoi -> Comment -> Où -> nicht.",
        en: "Plant two fixed structural posts: Left Post (Pos. 2) = person/tense; Right Post (end) = core lexical action. Ahead of Post 1 sits strictly ONE focus slot; inside the middle field, items line up: Short Pronouns -> When -> Why -> How -> Where -> nicht.",
      },
    },
    whyItWorksL1: {
      fr: "Pour ton esprit visuel et CPA, vois la phrase allemande comme un bilan à colonnes verrouillées : 1) Change le bloc en Colonne 1 (Ich / Heute / Am Abend / Wann) -> la Colonne 2 ne bouge JAMAIS d'un millimètre ! 2) Utilise l'un des 6 verbes modaux (möchten, können, müssen, wollen, dürfen, sollen) en Colonne 2 -> le verbe principal tombe tout droit en Colonne 4 à l'infinitif brut sans conjugaison !",
      en: "Picture every German sentence as a fixed 5-column ledger: 1) Put any single topic in Column 1 (Ich / Heute / In Berlin / Wann) -> Column 2 never moves! 2) Put one of the 6 modal verbs in Column 2 -> your main action verb drops straight into Column 4 as a raw infinitive with zero conjugation!",
    },
    keyTakeaways: [
      {
        fr: "Avant-champ (Col. 1) = 1 SEUL bloc logique (Ich, OU Heute, OU Mit dem Zug, OU Wann). S'il est vide, c'est une question Oui/Non ou un impératif !",
        en: "Pre-field (Col. 1) = strictly ONE logical chunk (Ich, OR Heute, OR In Berlin, OR Wann). Leave it empty and you instantly have a Yes/No question!",
      },
      {
        fr: "Tenaille (Col. 2 + Col. 4) : le petit verbe conjugué tient la Col. 2 ; l'infinitif (kaufen), le préfixe détaché (ab) ou le participe (gekauft) ferme la Col. 4.",
        en: "Sentence Bracket (Col. 2 + Col. 4): conjugated helper/stem holds Col. 2; raw infinitive, detached prefix, or past participle closes Col. 4.",
      },
      {
        fr: "Ordre du Milieu (Col. 3) : 1. Sujet inversé & Pronoms courts (mir, es) -> 2. TeKaMoLo : Temporal (Quand) -> Kausal (Pourquoi) -> Modal (Comment) -> Lokal (Où).",
        en: "Middle Field Law (Col. 3): 1. Inverted subject & short pronouns -> 2. TeKaMoLo: Temporal (When) -> Kausal (Why) -> Modal (How) -> Lokal (Where).",
      },
      {
        fr: "Où placer « nicht » ? S'il nie toute l'action, place-le le plus à droite possible en Col. 3, juste AVANT la Col. 4 (et avant un lieu/adjectif lié au verbe : « Ich fahre heute nicht nach Berlin »).",
        en: "Where does 'nicht' sit? Right before what it negates, or at the right edge of Col. 3 just BEFORE Col. 4 and directional goals ('Ich fahre heute nicht nach Berlin').",
      },
    ],
    scobaKind: "SATZKLAMMER_4WAY",
    slotGenerator: {
      title: {
        fr: "Atelier à fentes variables : La Machine à 5 Champs (Focus Col. 1 + Modal Col. 2 + TeKaMoLo + Fin)",
        en: "5-Field Generative Machine (Focus Col. 1 + Modal Col. 2 + Middle + Closing Verb)",
      },
      instruction: {
        fr: "Change le focus en Colonne 1, le modal et l'action finale : observe l'inversion et la tenaille s'ajuster sans exception :",
        en: "Swap Column 1 focus, modal intent, and closing infinitive to watch V2 and the bracket work automatically:",
      },
      slotALabel: { fr: "Col. 1 + Col. 2 (Focus + Modal)", en: "Col. 1 + Col. 2 (Focus + Modal)" },
      slotAChoices: [
        {
          id: "m1",
          visualCue: "[Poli : je voudrais]",
          germanChunk: "Ich möchte",
          roleNote: { fr: "Sujet en Col. 1", en: "Subject in Col. 1" },
        },
        {
          id: "m2",
          visualCue: "[Focus Aujourd'hui -> V2 !]",
          germanChunk: "Heute muss ich",
          roleNote: {
            fr: "Heute Col. 1 -> muss Col. 2 -> ich Col. 3",
            en: "Fronted time -> V2 flip",
          },
        },
        {
          id: "m3",
          visualCue: "[Question Oui/Non ?]",
          germanChunk: "Können wir",
          roleNote: { fr: "Col. 1 vide -> question", en: "Empty Col. 1 -> question" },
        },
      ],
      slotBLabel: { fr: "Col. 3 : Milieu (Quand / Comment / Où)", en: "Col. 3: Middle (TeKaMoLo)" },
      slotBChoices: [
        {
          id: "t1",
          visualCue: "[14h30 · Café]",
          germanChunk: "um halb drei im Café",
          roleNote: { fr: "Quand -> Où", en: "When -> Where" },
        },
        {
          id: "t2",
          visualCue: "[Tout de suite · Carte]",
          germanChunk: "jetzt schnell mit Karte",
          roleNote: { fr: "Quand -> Comment", en: "When -> How" },
        },
        {
          id: "t3",
          visualCue: "[Tranquillement · Ici]",
          germanChunk: "in Ruhe hier",
          roleNote: { fr: "Comment -> Où", en: "How -> Where" },
        },
      ],
      slotCLabel: {
        fr: "Col. 4 : Mur de fin (Infinitif brut)",
        en: "Col. 4: Right Post (Raw Infinitive)",
      },
      slotCChoices: [
        {
          id: "e1",
          visualCue: "[Payer]",
          germanChunk: "bezahlen",
          roleNote: { fr: "infinitif invariable", en: "unchanged infinitive" },
        },
        {
          id: "e2",
          visualCue: "[Manger / Dîner]",
          germanChunk: "essen",
          roleNote: { fr: "infinitif invariable", en: "unchanged infinitive" },
        },
        {
          id: "e3",
          visualCue: "[Travailler]",
          germanChunk: "arbeiten",
          roleNote: { fr: "infinitif invariable", en: "unchanged infinitive" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_felder_5columns",
        title: {
          fr: "Le Plan maître à 5 Champs sur tous les types de phrases allemandes",
          en: "Master 5-Field Topological Grid Across All German Sentence Types",
        },
        headers: [
          cell("1. Vorfeld (1 bloc)", "1. Pre-Field (1 chunk)"),
          cell("2. Pivot Gauche (Pos. 2)", "2. Left Bracket (Pos. 2)"),
          cell(
            "3. Mittelfeld (Pronoms -> TeKaMoLo -> nicht)",
            "3. Middle Field (TeKaMoLo -> nicht)",
          ),
          cell("4. Pivot Droit (Fin)", "4. Right Bracket (End)"),
        ],
        rows: [
          {
            cells: [
              cell("Ich"),
              cell("fahre"),
              cell("heute (T) mit dem Zug (M) nach Berlin (L)."),
              cell("(vide)", "(empty)"),
            ],
            audioDe: "Ich fahre heute mit dem Zug nach Berlin.",
          },
          {
            cells: [
              cell("Heute (focus Temps)"),
              cell("fahre"),
              cell("ich mit dem Zug nach Berlin."),
              cell("(vide)", "(empty)"),
            ],
            audioDe: "Heute fahre ich mit dem Zug nach Berlin.",
          },
          {
            cells: [
              cell("Wann (Question W-)"),
              cell("fährt"),
              cell("der Zug heute am Hauptbahnhof"),
              cell("ab?"),
            ],
            audioDe: "Wann fährt der Zug heute am Hauptbahnhof ab?",
          },
          {
            cells: [
              cell("(vide : Question Oui/Non)", "(empty: Yes/No)"),
              cell("Möchten"),
              cell("Sie Ihren Kaffee zum Mitnehmen"),
              cell("bestellen?"),
            ],
            audioDe: "Möchten Sie Ihren Kaffee zum Mitnehmen bestellen?",
          },
          {
            cells: [
              cell("Ich"),
              cell("kann"),
              cell("heute leider nicht ins Büro"),
              cell("kommen."),
            ],
            audioDe: "Ich kann heute leider nicht ins Büro kommen.",
          },
          {
            cells: [
              cell("(Subordonnée)", "(Subordinate)"),
              cell("..., weil (bloque Pos. 2 !)", "..., weil (fills Left Post!)"),
              cell("ich heute leider nicht ins Büro"),
              cell("kommen kann."),
            ],
            audioDe: "weil ich heute leider nicht ins Büro kommen kann.",
          },
        ],
      },
      {
        id: "tbl_felder_6modals",
        title: {
          fr: "Les 6 Verbes Modaux complets (ich et er/sie sont identiques, sans terminaison !)",
          en: "Complete 6 Modal Verbs Chart (ich and er/sie are identical with zero ending!)",
        },
        headers: [
          cell("Infinitif & Sens natif", "Modal & Core Sense"),
          cell("ich = er / sie / es", "ich = er / sie / es"),
          cell("du"),
          cell("wir / Sie · Passé parlé", "wir / Sie · Spoken Past"),
        ],
        rows: [
          {
            cells: [
              cell("möchten (souhait poli : je voudrais)", "möchten (polite wish: would like)"),
              cell("möchte"),
              cell("möchtest"),
              cell("möchten · (passé : wollte)"),
            ],
            audioDe: "ich möchte, du möchtest, wir möchten",
          },
          {
            cells: [
              cell("können (capacité / possibilité)", "können (ability / possibility)"),
              cell("kann"),
              cell("kannst"),
              cell("können · konnte"),
            ],
            audioDe: "ich kann, du kannst, wir können, ich konnte",
          },
          {
            cells: [
              cell(
                "müssen (nécessité ; nicht müssen = pas obligé !)",
                "müssen (have to; nicht müssen = don't have to!)",
              ),
              cell("muss"),
              cell("musst"),
              cell("müssen · musste"),
            ],
            audioDe: "ich muss, du musst, wir müssen, ich musste",
          },
          {
            cells: [
              cell("wollen (intention ferme / plan)", "wollen (firm plan / want)"),
              cell("will"),
              cell("willst"),
              cell("wollen · wollte"),
            ],
            audioDe: "ich will, du willst, wir wollen, ich wollte",
          },
          {
            cells: [
              cell(
                "dürfen (droit / permission ; nicht dürfen = interdit)",
                "dürfen (permission; nicht dürfen = must not)",
              ),
              cell("darf"),
              cell("darfst"),
              cell("dürfen · durfte"),
            ],
            audioDe: "ich darf, du darfst, wir dürfen, ich durfte",
          },
          {
            cells: [
              cell(
                "sollen (consigne d'un tiers / « veux-tu que je... ? »)",
                "sollen (duty / 'shall I...?')",
              ),
              cell("soll"),
              cell("sollst"),
              cell("sollen · sollte"),
            ],
            audioDe: "ich soll, du sollst, wir sollen, soll ich helfen?",
          },
        ],
      },
      {
        id: "tbl_felder_tekamolo_nicht",
        title: {
          fr: "Ranger le Milieu (Colonne 3) : TeKaMoLo et les 3 places exactes de « nicht »",
          en: "Ordering the Middle Field (Column 3): TeKaMoLo & the 3 Exact Positions of 'nicht'",
        },
        headers: [
          cell("Règle du Milieu", "Middle-Field Rule"),
          cell("Ordre visuel fixe", "Fixed Visual Sequence"),
          cell("Exemple modèle", "Model Sentence"),
        ],
        rows: [
          {
            cells: [
              cell("1. Te · Ka · Mo · Lo", "1. Te · Ka · Mo · Lo"),
              cell(
                "Temporal (Quand) -> Kausal (Pourquoi) -> Modal (Comment) -> Lokal (Où)",
                "When -> Why -> How -> Where",
              ),
              cell("Ich fahre heute (Te) wegen des Regens (Ka) mit der U-Bahn (Mo) ins Büro (Lo)."),
            ],
            audioDe: "Ich fahre heute wegen des Regens mit der U-Bahn ins Büro.",
          },
          {
            cells: [
              cell("2. Pronoms vs Noms", "2. Pronouns vs Full Nouns"),
              cell(
                "2 pronoms : Acc. avant Dat. (es dir) · 2 noms : Dat. avant Acc.",
                "2 pronouns: Acc. before Dat. (es dir) · 2 nouns: Dat. before Acc.",
              ),
              cell("Ich schicke dem Kunden den Bericht. -> Ich schicke ihn ihm."),
            ],
            audioDe: "Ich schicke dem Kunden den Bericht. Ich schicke ihn ihm.",
          },
          {
            cells: [
              cell("3. Place de « nicht »", "3. Where 'nicht' lands"),
              cell(
                "Après le Temps/Objet défini, mais AVANT l'adjectif, le Lieu ou le Mur de fin Col. 4",
                "After Time/Definite Object, BEFORE Adjective, Place, or Col. 4",
              ),
              cell("Das ist nicht weit. / Ich komme heute nicht mit."),
            ],
            audioDe: "Das ist nicht weit. Ich komme heute nicht mit.",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Un 5e champ existe APRES la fermeture de tenaille (Nachfeld) : pour ne pas alourdir la phrase, on rejette toujours les subordonnées (weil..., dass...) et les comparaisons (als / wie) APRES le mot de la Colonne 4 (« Ich bin heute früher angekommen als gestern »).",
        en: "A 5th slot exists AFTER the Right Bracket (Nachfeld): subordinate clauses ('weil...') and comparisons ('als / wie') naturally sit AFTER the closing verb ('Ich bin früher angekommen als gestern').",
      },
      {
        fr: "Attention au sens négatif de « müssen » : « Du musst nicht kommen » = Tu n'as pas besoin de venir (zéro obligation). Pour une interdiction (« Il ne faut pas »), c'est toujours « Du darfst nicht » !",
        en: "Crucial negation flip: 'Du musst nicht' = 'You don't have to'. For prohibition ('You must not'), always use 'Du darfst nicht'!",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "Tu n'auras presque jamais les 4 éléments de TeKaMoLo dans la même phrase à l'oral ! Retiens simplement « Quand avant Comment avant Où » (heute -> mit der Bahn -> nach Berlin) et mets souvent « Quand » en Colonne 1 pour aérer la phrase.",
        en: "Real spoken sentences rarely pack all 4 TeKaMoLo slots at once! Just keep 'When -> How -> Where' ('heute -> mit der Bahn -> nach Berlin'), or front 'Heute' into Column 1 to keep the middle airy.",
      },
      {
        fr: "Avec un verbe modal et un lieu évident (nach Hause, ins Kino, zum Arzt), les Allemands omettent souvent l'infinitif « gehen/fahren » en fin de phrase : « Ich muss jetzt nach Hause! / Können Sie Deutsch? ».",
        en: "With modals + obvious motion or languages, native speakers casually drop the obvious infinitive ('fahren/sprechen'): 'Ich muss jetzt los! / Ich kann ein bisschen Deutsch.'",
      },
    ],
    microChecks: [
      {
        id: "chk_fld_01",
        prompt: {
          fr: "Focus sur « Morgen » en Colonne 1 : comment s'alignent les blocs qui suivent ?",
          en: "Fronting 'Morgen' in Column 1: how do the following blocks line up?",
        },
        sentenceBefore: "Morgen ",
        sentenceAfter: " nach Hamburg.",
        options: ["fahre ich mit dem Zug", "ich fahre mit dem Zug"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Col. 1 = Morgen -> Col. 2 fixe = fahre -> Col. 3 = ich + mit dem Zug (Comment) + nach Hamburg (Où) !",
          en: "Col. 1 = Morgen -> Fixed Col. 2 = fahre -> Col. 3 = ich + mit dem Zug (How) + nach Hamburg (Where)!",
        },
      },
      {
        id: "chk_fld_02",
        prompt: {
          fr: "Ordre naturel TeKaMoLo dans le Milieu (Quand = heute, Où = ins Büro) :",
          en: "Natural TeKaMoLo middle-field order (When = heute, Where = ins Büro):",
        },
        sentenceBefore: "Ich fahre ",
        sentenceAfter: ".",
        options: ["heute ins Büro (Quand -> Où)", "ins Büro heute (calque anglais)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "En allemand, le Temps (heute) précède toujours le Lieu (ins Büro) dans le champ du milieu !",
          en: "In the German middle field, Time ('heute') always comes before Place ('ins Büro')!",
        },
      },
      {
        id: "chk_fld_03",
        prompt: {
          fr: "Où se place « nicht » avec le verbe séparable « mit·kommen » ?",
          en: "Where does 'nicht' sit inside a separable bracket ('mit·kommen')?",
        },
        sentenceBefore: "Ich komme heute leider ",
        sentenceAfter: ".",
        options: ["nicht mit (juste devant la Col. 4 !)", "mit nicht"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Rien ne peut chasser « mit » de la Colonne 4 : « nicht » se pose juste à gauche du pilier de fermeture (« ... nicht mit ») !",
          en: "'mit' owns the Right Bracket (Col. 4), so 'nicht' lands right ahead of it ('... nicht mit')!",
        },
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: CONCEPT 3 - THE 4 CASES BY VISUAL ROLE, SPACE & PRONOUNS
  // =========================================================================
  {
    id: "mod_concept_kasus",
    order: 4,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    scienceTag: {
      fr: "Concept 3 (Linguistique cognitive Roche/Suñer & C-BLI Liamkina/Ryshina-Pankova)",
      en: "Concept 3 (Roche/Suñer Cognitive Linguistics & Liamkina/Ryshina-Pankova C-BLI)",
    },
    cornelsenRef: "Cornelsen A1-B1 · Kap. 11, 28-31, 35-37 & 40",
    linkedCornelsenTopicIds: ["corn_a1b1_wechselpraep", "corn_a1b1_verben_praep"],
    title: {
      fr: "4. Concept 3 : Les 4 Cas comme Rôles Visuels, Pronoms et Espace (Wohin / Wo)",
      en: "4. Concept 3: The 4 Cases as Visual Roles, Pronouns & Space (Wohin / Wo)",
    },
    subtitle: {
      fr: "Toute la matière sur les articles (der/den/dem), les pronoms (ich/mich/mir) et toutes les prépositions allemandes réunies sous une seule intuition physique : Acteur, Cible/Franchissement ou Ancrage/Bénéficiaire.",
      en: "Complete reference for articles (der/den/dem), personal pronouns (ich/mich/mir), and all prepositions unified under one physical intuition: Actor, Target/Boundary-Crossing, or Anchor/Recipient.",
    },
    nativeLensComparison: {
      l1Habit: {
        fr: "Compter sur l'ordre des mots pour savoir qui agit, et voir « dans / sur / à » comme une étiquette unique peu importe si on bouge ou pas.",
        en: "Relying strictly on word order for subject vs object, and treating 'in / on' identically whether moving or resting.",
      },
      germanIntuition: {
        fr: "Attacher un badge de rôle directement sur l'article/pronom : der = source d'énergie ; den = impact direct ou franchissement d'un seuil (A -> B) ; dem/der = récepteur humain ou ancrage calme à l'intérieur d'une zone.",
        en: "Attach a role tag straight onto the article/pronoun: der = energy source; den = direct impact or threshold crossing (A -> B); dem/der = human receiver or static containment inside a zone.",
      },
    },
    whyItWorksL1: {
      fr: "Soulagement massif quand tu regardes le vrai tableau : à l'Accusatif, 3 colonnes sur 4 (Féminin die, Neutre das, Pluriel die) sont 100 % IDENTIQUES au Nominatif ! Il n'y a qu'UN SEUL changement à l'Accusatif : le masculin « der / ein / kein / mein » prend « -en » (den / einen / keinen / meinen). Et au Datif, pense à deux lettres sonores : « -m » (masc./neutre : dem, einem) et « -r » (féminin : der, einer) !",
      en: "Massive relief when you look at the real grid: in the Accusative, 3 out of 4 columns (die, das, Plural die) DO NOT CHANGE AT ALL! Only masculine 'der / ein / kein' adds '-en' (den / einen / keinen). And in the Dative, lock in just two resonant letters: '-m' for masculine/neuter (dem, einem) and '-r' for feminine (der, einer)!",
    },
    keyTakeaways: [
      {
        fr: "Accusatif = Cible directe + Mouvement qui franchit une limite (Wohin ? -> in den Park, ins Kino) + 5 prépositions fixes (für, ohne, durch, gegen, um).",
        en: "Accusative = Direct target + Boundary-crossing motion (Wohin? -> in den Park, ins Kino) + 5 fixed prepositions (für, ohne, durch, gegen, um).",
      },
      {
        fr: "Datif = Bénéficiaire humain (mir, dir, Ihnen) + Position immobile dans une zone (Wo ? -> im Park, am Bahnhof) + 7 prépositions fixes (mit, nach, bei, seit, von, zu, aus).",
        en: "Dative = Human recipient (mir, dir, Ihnen) + Static containment (Wo? -> im Park, am Bahnhof) + 7 fixed prepositions (mit, nach, bei, seit, von, zu, aus).",
      },
      {
        fr: "Contractions natives indispensables à l'oral : in + dem = im · an + dem = am · zu + dem = zum · zu + der = zur · in + das = ins · an + das = ans.",
        en: "Spoken contractions natives always use: in + dem = im · an + dem = am · zu + dem = zum · zu + der = zur · in + das = ins · an + das = ans.",
      },
      {
        fr: "Au Datif pluriel, non seulement l'article devient « den », mais le NOM lui-même prend aussi un « -n » final (mit den Kindern, seit zwei Wochen) !",
        en: "In Dative Plural, the article is 'den' AND the noun itself adds a final '-n' unless it already ends in -n/-s (mit den Freunden, seit zwei Tagen)!",
      },
    ],
    scobaKind: "CASE_ROLES_SPACE",
    slotGenerator: {
      title: {
        fr: "Atelier Spatial Zéro-Traduction : Franchissement (Wohin -> Acc.) vs Ancrage (Wo -> Dat.)",
        en: "Zero-Translation Spatial Slot Builder: Crossing (Wohin -> Acc.) vs Static (Wo -> Dat.)",
      },
      instruction: {
        fr: "Bascule entre franchir un seuil (Accusatif) et être déjà sur place (Datif) sur les mêmes lieux :",
        en: "Toggle between threshold-crossing motion (Accusative) and static presence (Dative) on the same Berlin places:",
      },
      slotALabel: { fr: "Fente 1 : État vs Mouvement", en: "Slot 1: Static vs Crossing" },
      slotAChoices: [
        {
          id: "sp_wo",
          visualCue: "[Immobile : Wo ? -> Datif]",
          germanChunk: "Ich bin jetzt",
          roleNote: { fr: "zone fixe -> Datif (-m / -r)", en: "static zone -> Dative (-m / -r)" },
        },
        {
          id: "sp_wohin",
          visualCue: "[Trajet : Wohin ? -> Acc. / zu]",
          germanChunk: "Ich gehe gleich",
          roleNote: { fr: "déplacement", en: "movement" },
        },
      ],
      slotBLabel: { fr: "Fente 2 : Espace (compare les paires !)", en: "Slot 2: Space" },
      slotBChoices: [
        {
          id: "pl_park_dat",
          visualCue: "[Parc : im (Wo) / in den (Wohin)]",
          germanChunk: "im Park (Wo) / in den Park (Wohin)",
          roleNote: { fr: "der Park : dem vs den", en: "der Park: dem vs den" },
        },
        {
          id: "pl_cafe_dat",
          visualCue: "[Café : im (Wo) / ins (Wohin)]",
          germanChunk: "im Café (Wo) / ins Café (Wohin)",
          roleNote: { fr: "das Café : in dem vs in das", en: "das Café: in dem vs in das" },
        },
        {
          id: "pl_kuche_dat",
          visualCue: "[Cuisine : in der (Wo) / in die (Wohin)]",
          germanChunk: "in der Küche (Wo) / in die Küche (Wohin)",
          roleNote: { fr: "die Küche : der vs die", en: "die Küche: der vs die" },
        },
      ],
      slotCLabel: { fr: "Fente 3 : Compagnie (mit + Datif)", en: "Slot 3: Company (mit + Dative)" },
      slotCChoices: [
        {
          id: "co1",
          visualCue: "[Avec toi]",
          germanChunk: "mit dir.",
          roleNote: { fr: "mit + dir", en: "mit + dir" },
        },
        {
          id: "co2",
          visualCue: "[Avec un ami]",
          germanChunk: "mit einem Freund.",
          roleNote: { fr: "mit + einem (masc. Dat.)", en: "mit + einem (masc. Dat.)" },
        },
      ],
    },
    referenceTables: [
      {
        id: "tbl_kasus_articles_full",
        title: {
          fr: "Grille Maître complète des Articles (der/die/das & ein/kein/mein) sur les 4 Cas",
          en: "Complete Master Grid of Articles (der/die/das & ein/kein/mein) Across All 4 Cases",
        },
        headers: [
          cell("Cas & Rôle", "Case & Role"),
          cell("Masculin (der Tisch)", "Masculine (der Tisch)"),
          cell("Neutre (das Büro)", "Neuter (das Büro)"),
          cell("Féminin (die Karte)", "Feminine (die Karte)"),
          cell("Pluriel (die Tage)", "Plural (die Tage)"),
        ],
        rows: [
          {
            cells: [
              cell("1. Nominatif (Acteur)", "1. Nominative (Actor)"),
              cell("der · ein / kein"),
              cell("das · ein / kein"),
              cell("die · eine / keine"),
              cell("die · keine / meine"),
            ],
            audioDe: "der Tisch, das Büro, die Karte, die Tage",
          },
          {
            cells: [
              cell("2. Accusatif (Cible / Wohin)", "2. Accusative (Target / Wohin)"),
              cell(
                "DEN · EINEN / KEINEN (seul changement !)",
                "DEN · EINEN / KEINEN (only shift!)",
              ),
              cell("das · ein / kein (= Nom.)"),
              cell("die · eine / keine (= Nom.)"),
              cell("die · keine / meine (= Nom.)"),
            ],
            audioDe: "den Tisch, einen Tisch, das Büro, die Karte",
          },
          {
            cells: [
              cell("3. Datif (À qui / Wo)", "3. Dative (Recipient / Wo)"),
              cell("dem · einem / keinem"),
              cell("dem · einem / keinem"),
              cell("der · einer / keiner"),
              cell("den (+ -n sur le nom) · keinen"),
            ],
            audioDe: "auf dem Tisch, im Büro, mit der Karte, seit zwei Tagen",
          },
          {
            cells: [
              cell("4. Génitif (De qui, écrit/B2)", "4. Genitive (Of, written/B2)"),
              cell("des (+ -s/-es) · eines"),
              cell("des (+ -s/-es) · eines"),
              cell("der · einer"),
              cell("der · keiner / meiner"),
            ],
            audioDe: "wegen des Regens, am Ende der Straße",
          },
        ],
      },
      {
        id: "tbl_kasus_pronouns_full",
        title: {
          fr: "Grille complète des Pronoms Personnels (Nominatif · Accusatif · Datif)",
          en: "Complete Personal Pronouns Grid (Nominative · Accusative · Dative)",
        },
        headers: [
          cell("Acteur (Nominatif)", "Actor (Nominative)"),
          cell("Cible directe (Accusatif)", "Direct Target (Accusative)"),
          cell("Bénéficiaire / Après mit, zu, bei (Datif)", "Recipient / Dative"),
          cell("Phrase parlée modèle", "Spoken Model"),
        ],
        rows: [
          {
            cells: [
              cell("ich"),
              cell("mich"),
              cell("mir"),
              cell("Ruf mich an! / Kannst du mir helfen? / Mir ist warm."),
            ],
            audioDe: "Ruf mich an! Kannst du mir helfen? Mir ist warm.",
          },
          {
            cells: [
              cell("du"),
              cell("dich"),
              cell("dir"),
              cell("Ich sehe dich. / Wie geht es dir? / Ich schicke dir das."),
            ],
            audioDe: "Ich sehe dich. Wie geht es dir? Ich schicke dir das.",
          },
          {
            cells: [
              cell("er (masc.) · es (neutre)"),
              cell("ihn · es"),
              cell("ihm · ihm"),
              cell("Kennst du den Nachbarn? Ja, ich kenne ihn und helfe ihm."),
            ],
            audioDe: "Ja, ich kenne ihn und helfe ihm.",
          },
          {
            cells: [
              cell("sie (elle)"),
              cell("sie"),
              cell("ihr"),
              cell("Wo ist Anna? Ich treffe sie gleich und gebe ihr den Schlüssel."),
            ],
            audioDe: "Ich treffe sie gleich und gebe ihr den Schlüssel.",
          },
          {
            cells: [
              cell("wir · ihr"),
              cell("uns · euch"),
              cell("uns · euch"),
              cell("Kommst du mit uns? / Ich zeige euch den Kiez."),
            ],
            audioDe: "Kommst du mit uns? Ich zeige euch den Kiez.",
          },
          {
            cells: [
              cell("sie (ils) · Sie (Vous poli)", "sie (they) · Sie (formal You)"),
              cell("sie · Sie"),
              cell("ihnen · Ihnen"),
              cell("Ich rufe Sie morgen an und gebe Ihnen Bescheid."),
            ],
            audioDe: "Ich rufe Sie morgen an und gebe Ihnen Bescheid.",
          },
        ],
      },
      {
        id: "tbl_kasus_all_prepositions",
        title: {
          fr: "Toutes les Prépositions Allemandes en un seul coup d'œil",
          en: "All German Prepositions in One Visual System",
        },
        headers: [
          cell("Famille", "Family"),
          cell("Liste complète", "Complete Set"),
          cell("Cas déclenché", "Governed Case"),
          cell("Exemples & Contractions", "Examples & Contractions"),
        ],
        rows: [
          {
            cells: [
              cell("Toujours Accusatif", "100% Accusative"),
              cell(
                "für (pour), ohne (sans), durch (à travers), gegen (contre/vers), um (autour/à h)",
              ),
              cell("Accusatif (den / einen)"),
              cell("für mich, ohne meinen Pass, durch den Park, um acht Uhr"),
            ],
            audioDe: "für mich, ohne meinen Pass, durch den Park, um acht Uhr",
          },
          {
            cells: [
              cell("Toujours Datif", "100% Dative"),
              cell(
                "mit (avec/en), nach (vers ville/après), bei (chez/près), seit (depuis), von (de), zu (chez/vers lieu), aus (originaire/hors de)",
              ),
              cell("Datif (dem / der / mir)"),
              cell(
                "mit der Bahn, nach Berlin, beim Arzt, seit einer Woche, zum Bahnhof, zur Arbeit",
              ),
            ],
            audioDe:
              "mit der Bahn, nach Berlin, beim Arzt, seit einer Woche, zum Bahnhof, zur Arbeit",
          },
          {
            cells: [
              cell("9 Spatiales Mixtes (Wechselpräpositionen)", "9 Two-Way Spatial"),
              cell(
                "in (dans), an (au bord/contre), auf (sur), unter (sous), über (au-dessus), vor (devant), hinter (derrière), neben (à côté), zwischen (entre)",
              ),
              cell(
                "Wohin (seuil ->) = Acc. · Wo (immobile + Temps !) = Dat.",
                "Wohin (->) = Acc. · Wo (static + Time!) = Dat.",
              ),
              cell("ins Kino vs im Kino · am Montag, im Juli (le temps = toujours Datif im/am !)"),
            ],
            audioDe: "ins Kino, im Kino, am Montag, im Juli",
          },
          {
            cells: [
              cell("4 Administratives B2 (Génitif)", "4 Formal B2 (Genitive)"),
              cell("wegen (à cause de), trotz (malgré), während (pendant), statt (au lieu de)"),
              cell(
                "Génitif à l'écrit (souvent Datif à l'oral !)",
                "Genitive in writing (often Dative in speech!)",
              ),
              cell("wegen des Wetters (oral Berlin : wegen dem Wetter), trotz der Verspätung"),
            ],
            audioDe: "wegen des Wetters, trotz der Verspätung",
          },
        ],
      },
    ],
    realExceptions: [
      {
        fr: "Destination en ville : « nach » s'utilise uniquement pour les villes, pays sans article et « nach Hause » (à la maison). Pour un commerce, une personne ou un bâtiment dans ta ville, c'est TOUJOURS « zu + Datif » (zum Bäcker, zum Arzt, zur U-Bahn) ou « in + Accusatif » si tu entres dedans (in den Supermarkt) !",
        en: "City destinations: 'nach' is strictly for cities, article-less countries ('nach Berlin, nach Kanada'), and 'nach Hause' (home). For buildings, shops, or people, ALWAYS use 'zu + Dative' ('zum Arzt, zur Bank') or 'in + Accusative' ('ins Café')!",
      },
      {
        fr: "« zu Hause » = être à la maison (immobile Wo) vs « nach Hause » = rentrer à la maison (mouvement Wohin).",
        en: "'zu Hause' = at home (static Wo) vs 'nach Hause' = heading home (motion Wohin).",
      },
    ],
    safeToIgnoreNow: [
      {
        fr: "Ignore la N-Deklination (quelques noms masculins animés comme der Kunde -> den/dem Kunden, der Kollege -> den Kollegen) au stade A1-A2 : même si tu dis « den Kunde », 100 % des Allemands te comprennent parfaitement.",
        en: "Do not sweat 'N-Deklination' (a small group of masculine nouns like der Kunde -> den Kunden, der Kollege -> den Kollegen) at A1-A2: it never blocks comprehension and clicks naturally once core articles are automatic.",
      },
      {
        fr: "À l'oral à Berlin, remplace le Génitif de possession (« la voiture de mon voisin ») par « von + Datif » : « das Auto von meinem Nachbarn » est 100 % idiomatique à l'oral.",
        en: "In spoken Berlin German, replace possessive Genitive with 'von + Dative' ('das Fahrrad von meinem Freund'); everyone says it that way in daily conversation.",
      },
    ],
    microChecks: [
      {
        id: "chk_kas_01",
        prompt: {
          fr: "Scène : tu marches vers la boulangerie (der Bäcker) dans ton quartier.",
          en: "Scene: walking to the local baker (der Bäcker) down the street.",
        },
        sentenceBefore: "Ich gehe kurz ",
        sentenceAfter: " Bäcker.",
        options: ["zum (zu + dem, Datif de destination locale)", "nach (réservé aux villes/pays)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Pour aller vers une personne, un commerce ou une station en ville, c'est toujours « zu + Datif » (zu + dem = zum Bäcker, zu + der = zur Apotheke) !",
          en: "Heading to a local shop, doctor, or station always uses 'zu + Dative' ('zum Bäcker, zur Apotheke'), never 'nach'!",
        },
      },
      {
        id: "chk_kas_02",
        prompt: {
          fr: "Temps avec préposition spatiale : « Lundi (der Montag), j'ai un rendez-vous. »",
          en: "Time expression with 'an': 'On Monday (der Montag), I have an appointment.'",
        },
        sentenceBefore: "",
        sentenceAfter: " Montag habe ich einen Termin.",
        options: ["Am (an + dem : les jours/mois sont au Datif)", "An den"],
        correctOptionIndex: 0,
        explanation: {
          fr: "Les repères de temps (am Montag, am Abend, im Sommer) sont des points d'ancrage fixes -> toujours au Datif (am / im) !",
          en: "Calendar anchors (am Montag, am Abend, im Juli) are fixed points -> always Dative ('am / im')!",
        },
      },
      {
        id: "chk_kas_03",
        prompt: {
          fr: "« Sans mon cellulaire » (ohne + das Handy, neutre) :",
          en: "'Without my phone' (ohne + das Handy, neuter):",
        },
        sentenceBefore: "Ich gehe heute ohne ",
        sentenceAfter: " Handy spazieren.",
        options: ["mein (le neutre ne change pas à l'Accusatif !)", "meinen (réservé au masculin)"],
        correctOptionIndex: 0,
        explanation: {
          fr: "« ohne » déclenche l'Accusatif, mais comme « das Handy » est neutre, « mein » reste intact (« mein Handy »). Seul un masculin (ohne meinen Schlüssel) prendrait -en !",
          en: "'ohne' takes Accusative, and neuter nouns never change in Accusative ('mein Handy'). Only masculine ('meinen Schlüssel') adds -en!",
        },
      },
    ],
  },
];
