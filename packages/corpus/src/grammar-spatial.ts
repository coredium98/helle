import type { CefrLevel, LocalizedText } from "./schemas";

export interface SpatialPrepositionPair {
  id: string;
  preposition: string;
  spatialLabel: LocalizedText;
  wohinExample: {
    verb: string;
    de: string;
    casePin: "AKK (-n / das / die)";
    translation: LocalizedText;
  };
  woExample: {
    verb: string;
    de: string;
    casePin: "DAT (-m / -r)";
    translation: LocalizedText;
  };
}

export interface ConnectorMagnet {
  id: string;
  groupName: LocalizedText;
  positionRule: "POS_0_PASS" | "END_VERB_MAGNET" | "POS_1_INVERTER";
  cefr: CefrLevel;
  connectors: string[];
  visualFormula: string;
  exampleDe: string;
  translation: LocalizedText;
  cornelsenTopicId: string;
}

export interface FunctionalVerbCollocation {
  id: string;
  cefr: "B1" | "B2" | "C1";
  chunk: string;
  syllables: string;
  plainVerbEquivalent: string;
  valency: string;
  meaning: LocalizedText;
  exampleDe: string;
  translation: LocalizedText;
  cornelsenTopicId: string;
}

export const SPATIAL_PREPOSITIONS: SpatialPrepositionPair[] = [
  {
    id: "prep_auf",
    preposition: "auf",
    spatialLabel: {
      fr: "Sur (contact horizontal dessus)",
      en: "On top of (horizontal surface contact)",
    },
    wohinExample: {
      verb: "legen (poser à plat)",
      de: "Ich lege den Schlüssel auf den Tisch.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Je pose la clé sur la table (mouvement -> den).",
        en: "I lay the key onto the table (crossing -> den).",
      },
    },
    woExample: {
      verb: "liegen (être posé)",
      de: "Der Schlüssel liegt auf dem Tisch.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "La clé est sur la table (immobile -> dem).",
        en: "The key lies on the table (static -> dem).",
      },
    },
  },
  {
    id: "prep_an",
    preposition: "an",
    spatialLabel: { fr: "Contre / Au bord vertical", en: "Against vertical surface / at edge" },
    wohinExample: {
      verb: "hängen (accrocher)",
      de: "Wir hängen den Plan an die Wand.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Nous accrochons le plan au mur (franchissement -> die).",
        en: "We hang the map onto the wall.",
      },
    },
    woExample: {
      verb: "hängen (être accroché)",
      de: "Der Plan hängt an der Wand.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le plan est accroché au mur (statique -> der).",
        en: "The map hangs on the wall.",
      },
    },
  },
  {
    id: "prep_in",
    preposition: "in",
    spatialLabel: { fr: "Dans (espace fermé)", en: "Inside (enclosed volume)" },
    wohinExample: {
      verb: "gehen / stellen",
      de: "Ich gehe kurz in den Späti.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "J'entre vite au Späti (entrée -> den).",
        en: "I step into the Späti (entering -> den).",
      },
    },
    woExample: {
      verb: "sein / stehen",
      de: "Ich stehe schon im (in dem) Späti.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Je suis déjà dans le Späti (dedans -> dem).",
        en: "I am already inside the Späti (inside -> dem).",
      },
    },
  },
  {
    id: "prep_unter",
    preposition: "unter",
    spatialLabel: { fr: "Sous", en: "Underneath" },
    wohinExample: {
      verb: "stellen (placer debout)",
      de: "Er stellt die Tasche unter den Stuhl.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Il place le sac sous la chaise (-> den).",
        en: "He puts the bag under the chair (-> den).",
      },
    },
    woExample: {
      verb: "stehen (être posé)",
      de: "Die Tasche steht unter dem Stuhl.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le sac est sous la chaise (-> dem).",
        en: "The bag sits under the chair (-> dem).",
      },
    },
  },
];

export const CONNECTOR_MAGNETS: ConnectorMagnet[] = [
  {
    id: "conn_pos0_pass",
    groupName: {
      fr: "Position 0 (neutres : rien ne bouge)",
      en: "Position 0 (pass-through: V2 stays put)",
    },
    positionRule: "POS_0_PASS",
    cefr: "A1",
    connectors: ["und", "aber", "oder", "denn", "sondern"],
    visualFormula: "[0: denn] + [1: Sujet] + [2: VERBE] + ...",
    exampleDe: "Ich ziehe nach Berlin, denn ich fange dort ein neues Mandat an.",
    translation: {
      fr: "Je déménage à Berlin, car j'y commence un nouveau mandat.",
      en: "I am moving to Berlin, because I am starting a new role there.",
    },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
  },
  {
    id: "conn_end_magnet",
    groupName: {
      fr: "Aimant final (subordonnants : aspirent le verbe tout au bout)",
      en: "End Magnet (subordinators: pull verb to final slot)",
    },
    positionRule: "END_VERB_MAGNET",
    cefr: "B1",
    connectors: ["weil", "dass", "obwohl", "wenn", "während", "bevor", "falls"],
    visualFormula: "..., [weil] + [Sujet] + ... + [PRÉFIXE·VERBE]",
    exampleDe: "Ich bleibe zu Hause, weil die S-Bahn heute nicht fährt.",
    translation: {
      fr: "Je reste à la maison parce que le S-Bahn ne roule pas aujourd'hui.",
      en: "I am staying home because the S-Bahn is not running today.",
    },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
  },
  {
    id: "conn_pos1_inverter",
    groupName: {
      fr: "Position 1 (adverbes : collent immédiatement le verbe en Position 2)",
      en: "Position 1 Inverter (adverbs: pull verb directly ahead of subject)",
    },
    positionRule: "POS_1_INVERTER",
    cefr: "B2",
    connectors: ["deshalb", "trotzdem", "jedoch", "außerdem", "allerdings", "folglich"],
    visualFormula: "[1: trotzdem] + [2: VERBE] + [3: Sujet] + ...",
    exampleDe: "Es regnet stark, trotzdem fahre ich mit dem Fahrrad ins Büro.",
    translation: {
      fr: "Il pleut fort ; malgré cela, je vais au bureau à vélo.",
      en: "It is raining hard; nevertheless, I bike to the office.",
    },
    cornelsenTopicId: "corn_b2c1_konnektoren_c1",
  },
];

export const FUNCTIONAL_COLLOCATIONS: FunctionalVerbCollocation[] = [
  {
    id: "fvg_in_anspruch_nehmen",
    cefr: "B2",
    chunk: "in Anspruch nehmen",
    syllables: "in An·spruch neh·men",
    plainVerbEquivalent: "nutzen / beanspruchen",
    valency: "+ Akk",
    meaning: {
      fr: "recourir à, solliciter (un service, du temps)",
      en: "avail oneself of / take up (time, service)",
    },
    exampleDe: "Die Prüfung des Berichts nimmt zwei Tage in Anspruch.",
    translation: {
      fr: "La vérification du rapport prend deux jours.",
      en: "Auditing the report takes up two days.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_zur_verfuegung_stehen",
    cefr: "B2",
    chunk: "zur Verfügung stehen",
    syllables: "zur Ver·fü·gung ste·hen",
    plainVerbEquivalent: "verfügbar sein",
    valency: "jdm. (Dat) + für (Akk)",
    meaning: {
      fr: "être à disposition (courriels professionnels)",
      en: "be available / at someone's disposal",
    },
    exampleDe: "Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.",
    translation: {
      fr: "Je reste volontiers à votre disposition pour toute question.",
      en: "I am happy to remain available at any time for follow-up questions.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_bescheid_geben",
    cefr: "B1",
    chunk: "Bescheid geben",
    syllables: "Be·scheid ge·ben",
    plainVerbEquivalent: "informieren",
    valency: "jdm. (Dat)",
    meaning: {
      fr: "tenir au courant, faire signe (ultra-fréquent à Berlin)",
      en: "let someone know / notify",
    },
    exampleDe: "Gib mir bitte kurz Bescheid, wann du am Ostkreuz ankommst.",
    translation: {
      fr: "Fais-moi vite signe quand tu arrives à Ostkreuz.",
      en: "Please let me know briefly when you arrive at Ostkreuz.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_infrage_kommen",
    cefr: "C1",
    chunk: "infrage kommen",
    syllables: "in·fra·ge kom·men",
    plainVerbEquivalent: "möglich sein",
    valency: "für + Akk",
    meaning: {
      fr: "entrer en ligne de compte, être envisageable",
      en: "be considered / be an option",
    },
    exampleDe: "Diese Wohnung in Charlottenburg kommt für mich definitiv infrage.",
    translation: {
      fr: "Cet appartement à Charlottenburg entre clairement en ligne de compte pour moi.",
      en: "This apartment in Charlottenburg is definitely a contender for me.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
];
