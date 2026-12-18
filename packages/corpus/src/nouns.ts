import type { GenderSuffixRule, NounEntry } from "./schemas";

export const GENDER_SUFFIX_RULES: GenderSuffixRule[] = [
  {
    id: "sfx_ung_die",
    suffix: "-ung",
    gender: "DIE",
    reliabilityPercent: 100,
    explanation: {
      fr: "Transforme un verbe en action ou résultat abstrait (melden -> die Anmeldung). Toujours féminin.",
      en: "Turns a verb into an action or result noun (melden -> die Anmeldung). Always feminine.",
    },
    examples: ["die Anmeldung", "die Wohnung", "die Rechnung", "die Voraussetzung"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_heit_keit_die",
    suffix: "-heit / -keit",
    gender: "DIE",
    reliabilityPercent: 100,
    explanation: {
      fr: "Transforme un adjectif en qualité (sicher -> die Sicherheit, möglich -> die Möglichkeit). Toujours féminin.",
      en: "Turns an adjective into a quality noun. Always feminine.",
    },
    examples: ["die Sicherheit", "die Möglichkeit", "die Gesundheit", "die Aufmerksamkeit"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_schaft_die",
    suffix: "-schaft",
    gender: "DIE",
    reliabilityPercent: 100,
    explanation: {
      fr: "Collectif, état ou domaine (die Wirtschaft, die Nachbarschaft). Toujours féminin.",
      en: "Collective group, state, or domain. Always feminine.",
    },
    examples: ["die Wirtschaft", "die Nachbarschaft", "die Gesellschaft"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_tion_taet_die",
    suffix: "-tion / -tät",
    gender: "DIE",
    reliabilityPercent: 100,
    explanation: {
      fr: "Équivalents transparents des mots français en -tion et -té (die Kaution, die Universität). Toujours féminin.",
      en: "Cognates ending in -tion and -tät. Always feminine.",
    },
    examples: ["die Kaution", "die Information", "die Universität", "die Qualität"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_ei_ik_die",
    suffix: "-ei / -ik",
    gender: "DIE",
    reliabilityPercent: 98,
    explanation: {
      fr: "Commerces/métiers (-ei) et disciplines (-ik) : die Bäckerei, die Politik.",
      en: "Shops/trades (-ei) and disciplines (-ik): die Bäckerei, die Politik.",
    },
    examples: ["die Bäckerei", "die Polizei", "die Politik", "die Technik"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_chen_lein_das",
    suffix: "-chen / -lein",
    gender: "DAS",
    reliabilityPercent: 100,
    explanation: {
      fr: "Diminutifs : écrasent même le genre biologique (das Mädchen, das Brötchen). Toujours neutre.",
      en: "Diminutives override even natural gender (das Mädchen, das Brötchen). Always neuter.",
    },
    examples: ["das Brötchen", "das Mädchen", "das Eichhörnchen"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_ment_um_das",
    suffix: "-ment / -um",
    gender: "DAS",
    reliabilityPercent: 98,
    explanation: {
      fr: "Emprunts latins et institutionnels (das Dokument, das Zentrum, das Studium). Neutre.",
      en: "Institutional and Latinate nouns (das Dokument, das Zentrum). Neuter.",
    },
    examples: ["das Dokument", "das Zentrum", "das Studium", "das Datum"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_ge_prefix_das",
    suffix: "Ge-...",
    gender: "DAS",
    reliabilityPercent: 90,
    explanation: {
      fr: "Collectifs commençant par Ge- (das Gespräch, das Gebäude, das Gepäck). Neutre dans 90 % des cas.",
      en: "Collectives starting with Ge- (das Gespräch, das Gebäude). Neuter in 90% of cases.",
    },
    examples: ["das Gespräch", "das Gebäude", "das Gepäck", "das Gesetz"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_infinitiv_das",
    suffix: "Verbe -> Nom (-en)",
    gender: "DAS",
    reliabilityPercent: 100,
    explanation: {
      fr: "Tout infinitif utilisé comme nom avec majuscule est 100 % neutre (essen -> das Essen, leben -> das Leben).",
      en: "Any capitalized verb infinitive used as a noun is 100% neuter (das Essen, das Leben).",
    },
    examples: ["das Essen", "das Leben", "das Einkaufen", "das Treffen"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_ismus_ling_der",
    suffix: "-ismus / -ling",
    gender: "DER",
    reliabilityPercent: 100,
    explanation: {
      fr: "Courants (-ismus) et mots en -ling (der Frühling, der Lehrling). Toujours masculin.",
      en: "Movements (-ismus) and -ling words (der Frühling). Always masculine.",
    },
    examples: ["der Frühling", "der Tourismus", "der Neuling"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_er_or_der",
    suffix: "-er / -or (agent)",
    gender: "DER",
    reliabilityPercent: 90,
    explanation: {
      fr: "Personnes ou appareils qui exécutent une action (mieten -> der Mieter, drucken -> der Drucker).",
      en: "People or devices performing an action (der Mieter, der Drucker).",
    },
    examples: ["der Mieter", "der Vermieter", "der Drucker", "der Motor"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
  {
    id: "sfx_ig_ich_der",
    suffix: "-ig / -ich",
    gender: "DER",
    reliabilityPercent: 96,
    explanation: {
      fr: "Terminaisons -ig et -ich (der Honig, der Teppich, der König). Masculin.",
      en: "Nouns ending in -ig and -ich (der Honig, der Teppich). Masculine.",
    },
    examples: ["der Teppich", "der Honig", "der Alltag"],
    cornelsenTopicId: "corn_a1b1_genus_komposita",
  },
];

export const NOUN_ENTRIES: NounEntry[] = [
  {
    id: "lex_n_adjektiv_01",
    article: "das",
    gender: "DAS",
    noun: "Adjektiv",
    syllables: "Ad·jek·tiv",
    plural: "die Adjektive",
    cefr: "A1",
    frequencyRank: 420,
    bricks: [
      { segment: "Adjektiv", gloss: { fr: "adjectif", en: "adjective" }, genderIfNoun: "DAS" },
    ],
    meaning: {
      fr: "l'adjectif (neutre, comme das Verb et das Nomen)",
      en: "adjective (neuter, like das Verb and das Nomen)",
    },
    berlinExample: {
      de: "Das Adjektiv steht vor dem Nomen.",
      translation: {
        fr: "L'adjectif se place devant le nom.",
        en: "The adjective stands before the noun.",
      },
    },
  },
  {
    id: "lex_n_alltag_01",
    article: "der",
    gender: "DER",
    noun: "Alltag",
    syllables: "All·tag",
    plural: "die Alltage",
    cefr: "A2",
    frequencyRank: 210,
    bricks: [
      { segment: "All", gloss: { fr: "tous / chaque", en: "all / every" } },
      { segment: "Tag", gloss: { fr: "jour", en: "day" }, genderIfNoun: "DER" },
    ],
    meaning: { fr: "le quotidien", en: "everyday life / daily routine" },
    berlinExample: {
      de: "Im Berliner Alltag fahre ich fast immer mit der Ringbahn.",
      translation: {
        fr: "Dans le quotidien berlinois, je prends presque toujours le Ringbahn.",
        en: "In daily Berlin life, I almost always ride the Ringbahn.",
      },
    },
  },
  {
    id: "lex_n_buergeramt_01",
    article: "das",
    gender: "DAS",
    noun: "Bürgeramt",
    syllables: "Bür·ger·amt",
    plural: "die Bürgerämter",
    cefr: "A2",
    frequencyRank: 310,
    bricks: [
      { segment: "Bürger", gloss: { fr: "citoyen", en: "citizen" }, genderIfNoun: "DER" },
      { segment: "Amt", gloss: { fr: "bureau public", en: "public office" }, genderIfNoun: "DAS" },
    ],
    meaning: {
      fr: "le bureau municipal des citoyens (étape n° 1 à Berlin)",
      en: "citizens' registration office",
    },
    berlinExample: {
      de: "Ich habe endlich einen Termin beim Bürgeramt in Neukölln bekommen.",
      translation: {
        fr: "J'ai enfin obtenu un rendez-vous au Bürgeramt de Neukölln.",
        en: "I finally got an appointment at the Neukölln citizens' office.",
      },
    },
  },
  {
    id: "lex_n_meldebescheinigung_01",
    article: "die",
    gender: "DIE",
    noun: "Meldebescheinigung",
    syllables: "Mel·de·be·schei·ni·gung",
    plural: "die Meldebescheinigungen",
    cefr: "B1",
    frequencyRank: 540,
    suffixRuleId: "sfx_ung_die",
    bricks: [
      { segment: "Melde", gloss: { fr: "déclaration (melden)", en: "register" } },
      {
        segment: "Bescheinigung",
        gloss: { fr: "attestation (-ung)", en: "certificate (-ung)" },
        genderIfNoun: "DIE",
      },
    ],
    meaning: {
      fr: "le certificat officiel de domicile (requis pour banque et impôts)",
      en: "official proof of address certificate",
    },
    berlinExample: {
      de: "Ohne die Meldebescheinigung kann ich kein deutsches Konto eröffnen.",
      translation: {
        fr: "Sans le certificat de domicile, je ne peux pas ouvrir de compte bancaire allemand.",
        en: "Without the registration certificate, I cannot open a German bank account.",
      },
    },
  },
  {
    id: "lex_n_krankenversicherungskarte_01",
    article: "die",
    gender: "DIE",
    noun: "Krankenversicherungskarte",
    syllables: "Kran·ken·ver·si·che·rungs·kar·te",
    plural: "die Krankenversicherungskarten",
    cefr: "B1",
    frequencyRank: 620,
    bricks: [
      { segment: "Kranken", gloss: { fr: "malades", en: "sick / patients" } },
      {
        segment: "Versicherungs",
        gloss: { fr: "d'assurance (-ung + s)", en: "insurance" },
        genderIfNoun: "DIE",
      },
      { segment: "Karte", gloss: { fr: "carte", en: "card" }, genderIfNoun: "DIE" },
    ],
    meaning: { fr: "la carte d'assurance maladie", en: "health insurance card" },
    berlinExample: {
      de: "Bringen Sie bitte Ihre Krankenversicherungskarte in die Praxis mit.",
      translation: {
        fr: "Veuillez apporter votre carte d'assurance maladie au cabinet médical.",
        en: "Please bring your health insurance card along to the clinic.",
      },
    },
  },
  {
    id: "lex_n_mietvertrag_01",
    article: "der",
    gender: "DER",
    noun: "Mietvertrag",
    syllables: "Miet·ver·trag",
    plural: "die Mietverträge",
    cefr: "A2",
    frequencyRank: 285,
    bricks: [
      { segment: "Miet", gloss: { fr: "loyer (die Miete)", en: "rent" }, genderIfNoun: "DIE" },
      { segment: "Vertrag", gloss: { fr: "contrat", en: "contract" }, genderIfNoun: "DER" },
    ],
    meaning: { fr: "le bail de location", en: "rental lease agreement" },
    berlinExample: {
      de: "Ich unterschreibe morgen meinen neuen Mietvertrag in Friedrichshain.",
      translation: {
        fr: "Je signe demain mon nouveau bail à Friedrichshain.",
        en: "Tomorrow I am signing my new lease in Friedrichshain.",
      },
    },
  },
  {
    id: "lex_n_kaution_01",
    article: "die",
    gender: "DIE",
    noun: "Kaution",
    syllables: "Kau·ti·on",
    plural: "die Kautionen",
    cefr: "B1",
    frequencyRank: 490,
    suffixRuleId: "sfx_tion_taet_die",
    bricks: [
      {
        segment: "Kaution",
        gloss: { fr: "dépôt de garantie (-tion)", en: "security deposit (-tion)" },
        genderIfNoun: "DIE",
      },
    ],
    meaning: {
      fr: "le dépôt de garantie du logement (jusqu'à 3 loyers hors charges à Berlin)",
      en: "rental security deposit",
    },
    falseFriendAlert: {
      fr: "Faux-ami avec l'anglais 'caution' (prudence). Comme en français 'caution', désigne la garantie financière.",
      en: "False friend: means financial security deposit, never 'warning/carefulness' (which is die Vorsicht).",
    },
    berlinExample: {
      de: "Man darf die Kaution in drei monatlichen Raten überweisen.",
      translation: {
        fr: "On a le droit de virer le dépôt de garantie en trois versements mensuels.",
        en: "You are legally allowed to transfer the security deposit in three monthly installments.",
      },
    },
  },
  {
    id: "lex_n_finanzamt_01",
    article: "das",
    gender: "DAS",
    noun: "Finanzamt",
    syllables: "Fi·nanz·amt",
    plural: "die Finanzämter",
    cefr: "B1",
    frequencyRank: 460,
    bricks: [
      { segment: "Finanz", gloss: { fr: "finances", en: "finance" }, genderIfNoun: "DIE" },
      { segment: "Amt", gloss: { fr: "office public", en: "office" }, genderIfNoun: "DAS" },
    ],
    meaning: { fr: "le centre des impôts", en: "tax office" },
    berlinExample: {
      de: "Das Finanzamt teilt dir automatisch deine Steueridentifikationsnummer mit.",
      translation: {
        fr: "Le centre des impôts te communique automatiquement ton numéro d'identification fiscale.",
        en: "The tax office automatically sends you your tax identification number.",
      },
    },
  },
  {
    id: "lex_n_jahresabschluss_01",
    article: "der",
    gender: "DER",
    noun: "Jahresabschluss",
    syllables: "Jah·res·ab·schluss",
    plural: "die Jahresabschlüsse",
    cefr: "C1",
    frequencyRank: 880,
    bricks: [
      {
        segment: "Jahres",
        gloss: { fr: "de l'année (das Jahr)", en: "annual" },
        genderIfNoun: "DAS",
      },
      { segment: "Ab", gloss: { fr: "clôture (abschließen)", en: "closing" } },
      { segment: "Schluss", gloss: { fr: "fin / arrêté", en: "conclusion" }, genderIfNoun: "DER" },
    ],
    meaning: {
      fr: "les états financiers annuels (vocabulaire audit / CPA)",
      en: "annual financial statements (audit / CPA)",
    },
    berlinExample: {
      de: "Der Wirtschaftsprüfer prüft den Jahresabschluss nach HGB und IFRS.",
      translation: {
        fr: "L'auditeur externe vérifie les états financiers annuels selon HGB et IFRS.",
        en: "The statutory auditor audits the annual financial statements under HGB and IFRS.",
      },
    },
  },
  {
    id: "lex_n_entscheidung_01",
    article: "die",
    gender: "DIE",
    noun: "Entscheidung",
    syllables: "Ent·schei·dung",
    plural: "die Entscheidungen",
    cefr: "B1",
    frequencyRank: 175,
    suffixRuleId: "sfx_ung_die",
    bricks: [
      { segment: "Ent", gloss: { fr: "trancher (entscheiden)", en: "resolve" } },
      {
        segment: "Scheidung",
        gloss: { fr: "séparation (-ung)", en: "separation (-ung)" },
        genderIfNoun: "DIE",
      },
    ],
    meaning: { fr: "la décision", en: "decision" },
    berlinExample: {
      de: "Wir müssen bis Freitag eine klare Entscheidung treffen.",
      translation: {
        fr: "Nous devons prendre une décision claire d'ici vendredi.",
        en: "We have to make a clear decision by Friday.",
      },
    },
  },
  {
    id: "lex_n_zusammenhang_01",
    article: "der",
    gender: "DER",
    noun: "Zusammenhang",
    syllables: "Zu·sam·men·hang",
    plural: "die Zusammenhänge",
    cefr: "B2",
    frequencyRank: 240,
    bricks: [
      { segment: "Zusammen", gloss: { fr: "ensemble", en: "together" } },
      {
        segment: "Hang",
        gloss: { fr: "attache (hängen)", en: "link / hang" },
        genderIfNoun: "DER",
      },
    ],
    meaning: {
      fr: "le lien, le contexte, la cohérence d'ensemble",
      en: "context / connection / correlation",
    },
    berlinExample: {
      de: "In diesem Zusammenhang möchte ich auf Punkt drei hinweisen.",
      translation: {
        fr: "Dans ce contexte, j'aimerais attirer l'attention sur le point trois.",
        en: "In this context, I would like to point out item three.",
      },
    },
  },
  {
    id: "lex_n_voraussetzung_01",
    article: "die",
    gender: "DIE",
    noun: "Voraussetzung",
    syllables: "Vor·aus·set·zung",
    plural: "die Voraussetzungen",
    cefr: "C1",
    frequencyRank: 320,
    suffixRuleId: "sfx_ung_die",
    bricks: [
      { segment: "Voraus", gloss: { fr: "d'avance / devant", en: "ahead / beforehand" } },
      {
        segment: "Setzung",
        gloss: { fr: "pose (-ung)", en: "positing (-ung)" },
        genderIfNoun: "DIE",
      },
    ],
    meaning: { fr: "le prérequis, la condition préalable", en: "prerequisite / precondition" },
    berlinExample: {
      de: "Gute Deutschkenntnisse sind eine wichtige Voraussetzung für das Mandat.",
      translation: {
        fr: "Une bonne maîtrise de l'allemand est un prérequis important pour le mandat.",
        en: "Good German proficiency is an important prerequisite for the engagement.",
      },
    },
  },
];
