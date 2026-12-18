import fs from "node:fs";
import path from "node:path";
import { PREFIX_ENTRIES } from "../../packages/corpus/src/prefixes";
import type {
  CefrLevel,
  ClauseSentence,
  DerivedVerb,
  PartialLocalizedText,
  VerbCategory,
  VerbRoot,
  VowelLength,
} from "../../packages/corpus/src/schemas";
import { CLAUSE_FR_PART_1, type FrenchClauseTriple } from "./clause-fr-part1";
import { CLAUSE_FR_PART_2 } from "./clause-fr-part2";
import {
  buildDerivedVerbL1Bridge,
  buildL1PhoneticsTip,
  DERIVED_VERB_L1_OVERRIDES,
  ROOT_L1_PROFILES,
} from "./l1-contrastive-profiles";

const CLAUSE_FR_ALL: Record<string, FrenchClauseTriple> = {
  ...CLAUSE_FR_PART_1,
  ...CLAUSE_FR_PART_2,
};

interface LegacyClauseRaw {
  de: string;
  natural: string;
  literal: string;
}

interface LegacyDerivativeRaw {
  prefix: string;
  verb: string;
  type: string;
  aux: string;
  rektion?: string;
  partizip: string;
  pronEn?: string;
  pronFr?: string;
  natural: string;
  literal: string;
  mostCommonTense: string;
  mostCommonExplanation: string;
  examples: {
    hauptsatz: LegacyClauseRaw;
    perfekt: LegacyClauseRaw;
    nebensatz: LegacyClauseRaw;
  };
}

interface LegacyRootRaw {
  root: string;
  pronEn?: string;
  pronFr?: string;
  meaningLiteral: string;
  meaningNatural: string;
  mostCommonTense: string;
  mostCommonExplanation: string;
  derivatives: LegacyDerivativeRaw[];
}

const LEGACY_HTML = process.argv[2];
if (!LEGACY_HTML) {
  throw new Error("Usage: tsx scripts/etl-sanitize-legacy.ts <path-to-legacy-index.html>");
}
const OUT_DIR = path.resolve(import.meta.dirname, "../../packages/corpus/src/verbs");

function cleanText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, "")
    .replace(/\*\*/g, "")
    .replace(/\u2014/g, ":")
    .replace(/\u2013/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function localizeTenseLabelFr(rawTense: string): string {
  const cleaned = cleanText(rawTense);
  const hasPerfekt = /perfekt/i.test(cleaned);
  const hasPraesens = /präsens|present tense/i.test(cleaned);
  const hasPraet = /präteritum|simple past/i.test(cleaned);
  if (hasPerfekt && hasPraesens) return "le Perfekt parlé et le présent (Präsens)";
  if (hasPraet && hasPerfekt) return "le Präteritum courant et le Perfekt parlé";
  if (hasPraet) return "le Präteritum oral";
  if (hasPerfekt) return "le Perfekt parlé";
  if (hasPraesens) return "le présent (Präsens)";
  return "le Perfekt parlé";
}

interface RootMetaSpec {
  id: string;
  cat: string;
  syl: string;
  sylLen: string;
  vowel: VowelLength;
  cefr: CefrLevel;
  rank: number;
  presentIch?: string;
  duStem: string;
  erForm: string;
  praet: string;
  part: string;
  aux: "hat" | "ist";
  frNat: string;
  frLit: string;
}

const ROOT_META: Record<string, RootMetaSpec> = {
  kommen: {
    id: "root_v_kommen",
    cat: "cat_motion",
    syl: "kom·men",
    sylLen: "kom·men",
    vowel: "SHORT",
    cefr: "A1",
    rank: 12,
    duStem: "komm",
    erForm: "kommt",
    praet: "kam",
    part: "gekommen",
    aux: "ist",
    frNat: "venir, arriver",
    frLit: "se déplacer vers ici",
  },
  fahren: {
    id: "root_v_fahren",
    cat: "cat_motion",
    syl: "fah·ren",
    sylLen: "fāh·ren",
    vowel: "LONG",
    cefr: "A1",
    rank: 24,
    duStem: "fähr",
    erForm: "fährt",
    praet: "fuhr",
    part: "gefahren",
    aux: "ist",
    frNat: "rouler, aller en véhicule",
    frLit: "se déplacer sur roues ou rails",
  },
  gehen: {
    id: "root_v_gehen",
    cat: "cat_motion",
    syl: "ge·hen",
    sylLen: "gē·hen",
    vowel: "LONG",
    cefr: "A1",
    rank: 9,
    duStem: "geh",
    erForm: "geht",
    praet: "ging",
    part: "gegangen",
    aux: "ist",
    frNat: "aller, marcher",
    frLit: "avancer à pied",
  },
  ziehen: {
    id: "root_v_ziehen",
    cat: "cat_motion",
    syl: "zie·hen",
    sylLen: "zīe·hen",
    vowel: "LONG",
    cefr: "A2",
    rank: 68,
    duStem: "zieh",
    erForm: "zieht",
    praet: "zog",
    part: "gezogen",
    aux: "hat",
    frNat: "tirer, déménager",
    frLit: "exercer une traction ou migrer",
  },
  laufen: {
    id: "root_v_laufen",
    cat: "cat_motion",
    syl: "lau·fen",
    sylLen: "lau·fen",
    vowel: "DIPHTHONG",
    cefr: "A1",
    rank: 46,
    duStem: "läuf",
    erForm: "läuft",
    praet: "lief",
    part: "gelaufen",
    aux: "ist",
    frNat: "courir, marcher, se dérouler",
    frLit: "filer en continu",
  },
  bringen: {
    id: "root_v_bringen",
    cat: "cat_motion",
    syl: "brin·gen",
    sylLen: "brin·gen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 31,
    duStem: "bring",
    erForm: "bringt",
    praet: "brachte",
    part: "gebracht",
    aux: "hat",
    frNat: "apporter, amener",
    frLit: "porter vers une cible",
  },
  stehen: {
    id: "root_v_stehen",
    cat: "cat_position",
    syl: "ste·hen",
    sylLen: "stē·hen",
    vowel: "LONG",
    cefr: "A1",
    rank: 18,
    duStem: "steh",
    erForm: "steht",
    praet: "stand",
    part: "gestanden",
    aux: "hat",
    frNat: "être debout, se trouver",
    frLit: "tenir verticalement",
  },
  stellen: {
    id: "root_v_stellen",
    cat: "cat_position",
    syl: "stel·len",
    sylLen: "stel·len",
    vowel: "SHORT",
    cefr: "A2",
    rank: 37,
    duStem: "stell",
    erForm: "stellt",
    praet: "stellte",
    part: "gestellt",
    aux: "hat",
    frNat: "placer debout, régler",
    frLit: "mettre en position verticale",
  },
  legen: {
    id: "root_v_legen",
    cat: "cat_position",
    syl: "le·gen",
    sylLen: "lē·gen",
    vowel: "LONG",
    cefr: "A2",
    rank: 74,
    duStem: "leg",
    erForm: "legt",
    praet: "legte",
    part: "gelegt",
    aux: "hat",
    frNat: "poser à plat",
    frLit: "mettre à l'horizontale",
  },
  setzen: {
    id: "root_v_setzen",
    cat: "cat_position",
    syl: "set·zen",
    sylLen: "set·zen",
    vowel: "SHORT",
    cefr: "A2",
    rank: 52,
    duStem: "setz",
    erForm: "setzt",
    praet: "setzte",
    part: "gesetzt",
    aux: "hat",
    frNat: "asseoir, poser, fixer",
    frLit: "mettre en place",
  },
  sitzen: {
    id: "root_v_sitzen",
    cat: "cat_position",
    syl: "sit·zen",
    sylLen: "sit·zen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 59,
    duStem: "sitz",
    erForm: "sitzt",
    praet: "saß",
    part: "gesessen",
    aux: "hat",
    frNat: "être assis",
    frLit: "occuper une place assise",
  },
  halten: {
    id: "root_v_halten",
    cat: "cat_position",
    syl: "hal·ten",
    sylLen: "hal·ten",
    vowel: "SHORT",
    cefr: "A2",
    rank: 41,
    duStem: "hält",
    erForm: "hält",
    praet: "hielt",
    part: "gehalten",
    aux: "hat",
    frNat: "tenir, s'arrêter",
    frLit: "maintenir fermement",
  },
  hängen: {
    id: "root_v_haengen",
    cat: "cat_position",
    syl: "hän·gen",
    sylLen: "hän·gen",
    vowel: "SHORT",
    cefr: "A2",
    rank: 105,
    duStem: "häng",
    erForm: "hängt",
    praet: "hing",
    part: "gehangen",
    aux: "hat",
    frNat: "pendre, être accroché",
    frLit: "être suspendu",
  },
  sprechen: {
    id: "root_v_sprechen",
    cat: "cat_speech",
    syl: "spre·chen",
    sylLen: "spre·chen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 27,
    duStem: "sprich",
    erForm: "spricht",
    praet: "sprach",
    part: "gesprochen",
    aux: "hat",
    frNat: "parler",
    frLit: "articuler la parole",
  },
  schreiben: {
    id: "root_v_schreiben",
    cat: "cat_speech",
    syl: "schrei·ben",
    sylLen: "schrei·ben",
    vowel: "DIPHTHONG",
    cefr: "A1",
    rank: 35,
    duStem: "schreib",
    erForm: "schreibt",
    praet: "schrieb",
    part: "geschrieben",
    aux: "hat",
    frNat: "écrire",
    frLit: "tracer par écrit",
  },
  denken: {
    id: "root_v_denken",
    cat: "cat_speech",
    syl: "den·ken",
    sylLen: "den·ken",
    vowel: "SHORT",
    cefr: "A1",
    rank: 22,
    duStem: "denk",
    erForm: "denkt",
    praet: "dachte",
    part: "gedacht",
    aux: "hat",
    frNat: "penser",
    frLit: "former une pensée",
  },
  weisen: {
    id: "root_v_weisen",
    cat: "cat_speech",
    syl: "wei·sen",
    sylLen: "wei·sen",
    vowel: "DIPHTHONG",
    cefr: "B1",
    rank: 118,
    duStem: "weis",
    erForm: "weist",
    praet: "wies",
    part: "gewiesen",
    aux: "hat",
    frNat: "indiquer, orienter",
    frLit: "pointer vers un repère",
  },
  teilen: {
    id: "root_v_teilen",
    cat: "cat_speech",
    syl: "tei·len",
    sylLen: "tei·len",
    vowel: "DIPHTHONG",
    cefr: "A2",
    rank: 84,
    duStem: "teil",
    erForm: "teilt",
    praet: "teilte",
    part: "geteilt",
    aux: "hat",
    frNat: "partager, diviser",
    frLit: "séparer en parts",
  },
  rufen: {
    id: "root_v_rufen",
    cat: "cat_speech",
    syl: "ru·fen",
    sylLen: "rū·fen",
    vowel: "LONG",
    cefr: "A1",
    rank: 79,
    duStem: "ruf",
    erForm: "ruft",
    praet: "rief",
    part: "gerufen",
    aux: "hat",
    frNat: "appeler, crier",
    frLit: "lancer un appel vocal",
  },
  hören: {
    id: "root_v_hoeren",
    cat: "cat_speech",
    syl: "hö·ren",
    sylLen: "hȫ·ren",
    vowel: "LONG",
    cefr: "A1",
    rank: 29,
    duStem: "hör",
    erForm: "hört",
    praet: "hörte",
    part: "gehört",
    aux: "hat",
    frNat: "entendre, écouter",
    frLit: "percevoir par l'oreille",
  },
  wissen: {
    id: "root_v_wissen",
    cat: "cat_speech",
    syl: "wis·sen",
    sylLen: "wis·sen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 15,
    presentIch: "weiß",
    duStem: "weiß",
    erForm: "weiß",
    praet: "wusste",
    part: "gewusst",
    aux: "hat",
    frNat: "savoir (un fait)",
    frLit: "détenir une information",
  },
  lernen: {
    id: "root_v_lernen",
    cat: "cat_speech",
    syl: "ler·nen",
    sylLen: "ler·nen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 33,
    duStem: "lern",
    erForm: "lernt",
    praet: "lernte",
    part: "gelernt",
    aux: "hat",
    frNat: "apprendre",
    frLit: "acquérir un savoir",
  },
  machen: {
    id: "root_v_machen",
    cat: "cat_action",
    syl: "ma·chen",
    sylLen: "ma·chen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 7,
    duStem: "mach",
    erForm: "macht",
    praet: "machte",
    part: "gemacht",
    aux: "hat",
    frNat: "faire, fabriquer",
    frLit: "produire une action",
  },
  lassen: {
    id: "root_v_lassen",
    cat: "cat_action",
    syl: "las·sen",
    sylLen: "las·sen",
    vowel: "SHORT",
    cefr: "A2",
    rank: 20,
    duStem: "läss",
    erForm: "lässt",
    praet: "ließ",
    part: "gelassen",
    aux: "hat",
    frNat: "laisser, faire faire",
    frLit: "permettre ou quitter",
  },
  arbeiten: {
    id: "root_v_arbeiten",
    cat: "cat_action",
    syl: "ar·bei·ten",
    sylLen: "ar·bei·ten",
    vowel: "SHORT",
    cefr: "A1",
    rank: 26,
    duStem: "arbeit",
    erForm: "arbeitet",
    praet: "arbeitete",
    part: "gearbeitet",
    aux: "hat",
    frNat: "travailler",
    frLit: "fournir un travail",
  },
  bauen: {
    id: "root_v_bauen",
    cat: "cat_action",
    syl: "bau·en",
    sylLen: "bau·en",
    vowel: "DIPHTHONG",
    cefr: "A2",
    rank: 72,
    duStem: "bau",
    erForm: "baut",
    praet: "baute",
    part: "gebaut",
    aux: "hat",
    frNat: "construire",
    frLit: "assembler une structure",
  },
  schlagen: {
    id: "root_v_schlagen",
    cat: "cat_action",
    syl: "schla·gen",
    sylLen: "schlā·gen",
    vowel: "LONG",
    cefr: "B1",
    rank: 96,
    duStem: "schläg",
    erForm: "schlägt",
    praet: "schlug",
    part: "geschlagen",
    aux: "hat",
    frNat: "frapper, battre",
    frLit: "porter une impulsion",
  },
  schalten: {
    id: "root_v_schalten",
    cat: "cat_action",
    syl: "schal·ten",
    sylLen: "schal·ten",
    vowel: "SHORT",
    cefr: "A2",
    rank: 124,
    duStem: "schalt",
    erForm: "schaltet",
    praet: "schaltete",
    part: "geschaltet",
    aux: "hat",
    frNat: "commuter, passer une vitesse",
    frLit: "actionner un circuit",
  },
  drücken: {
    id: "root_v_druecken",
    cat: "cat_action",
    syl: "drü·cken",
    sylLen: "drü·cken",
    vowel: "SHORT",
    cefr: "A2",
    rank: 99,
    duStem: "drück",
    erForm: "drückt",
    praet: "drückte",
    part: "gedrückt",
    aux: "hat",
    frNat: "appuyer, presser",
    frLit: "exercer une pression",
  },
  drucken: {
    id: "root_v_drucken",
    cat: "cat_action",
    syl: "dru·cken",
    sylLen: "dru·cken",
    vowel: "SHORT",
    cefr: "A2",
    rank: 130,
    duStem: "druck",
    erForm: "druckt",
    praet: "druckte",
    part: "gedruckt",
    aux: "hat",
    frNat: "imprimer (sans tréma)",
    frLit: "imprimer sur papier",
  },
  treffen: {
    id: "root_v_treffen",
    cat: "cat_action",
    syl: "tref·fen",
    sylLen: "tref·fen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 44,
    duStem: "triff",
    erForm: "trifft",
    praet: "traf",
    part: "getroffen",
    aux: "hat",
    frNat: "rencontrer, atteindre",
    frLit: "toucher juste",
  },
  führen: {
    id: "root_v_fuehren",
    cat: "cat_action",
    syl: "füh·ren",
    sylLen: "fǖh·ren",
    vowel: "LONG",
    cefr: "B1",
    rank: 55,
    duStem: "führ",
    erForm: "führt",
    praet: "führte",
    part: "geführt",
    aux: "hat",
    frNat: "mener, diriger",
    frLit: "guider en tête",
  },
  richten: {
    id: "root_v_richten",
    cat: "cat_action",
    syl: "rich·ten",
    sylLen: "rich·ten",
    vowel: "SHORT",
    cefr: "B1",
    rank: 112,
    duStem: "richt",
    erForm: "richtet",
    praet: "richtete",
    part: "gerichtet",
    aux: "hat",
    frNat: "orienter, aménager",
    frLit: "aligner vers une cible",
  },
  geben: {
    id: "root_v_geben",
    cat: "cat_trade",
    syl: "ge·ben",
    sylLen: "gē·ben",
    vowel: "LONG",
    cefr: "A1",
    rank: 11,
    duStem: "gib",
    erForm: "gibt",
    praet: "gab",
    part: "gegeben",
    aux: "hat",
    frNat: "donner",
    frLit: "remettre en main",
  },
  nehmen: {
    id: "root_v_nehmen",
    cat: "cat_trade",
    syl: "neh·men",
    sylLen: "nēh·men",
    vowel: "LONG",
    cefr: "A1",
    rank: 16,
    duStem: "nimm",
    erForm: "nimmt",
    praet: "nahm",
    part: "genommen",
    aux: "hat",
    frNat: "prendre",
    frLit: "saisir vers soi",
  },
  kaufen: {
    id: "root_v_kaufen",
    cat: "cat_trade",
    syl: "kau·fen",
    sylLen: "kau·fen",
    vowel: "DIPHTHONG",
    cefr: "A1",
    rank: 39,
    duStem: "kauf",
    erForm: "kauft",
    praet: "kaufte",
    part: "gekauft",
    aux: "hat",
    frNat: "acheter",
    frLit: "acquérir contre paiement",
  },
  bieten: {
    id: "root_v_bieten",
    cat: "cat_trade",
    syl: "bie·ten",
    sylLen: "bīe·ten",
    vowel: "LONG",
    cefr: "B1",
    rank: 77,
    duStem: "biet",
    erForm: "bietet",
    praet: "bot",
    part: "geboten",
    aux: "hat",
    frNat: "offrir, proposer",
    frLit: "tendre une offre",
  },
  tragen: {
    id: "root_v_tragen",
    cat: "cat_trade",
    syl: "tra·gen",
    sylLen: "trā·gen",
    vowel: "LONG",
    cefr: "A2",
    rank: 50,
    duStem: "träg",
    erForm: "trägt",
    praet: "trug",
    part: "getragen",
    aux: "hat",
    frNat: "porter (vêtement ou charge)",
    frLit: "supporter un poids",
  },
  fordern: {
    id: "root_v_fordern",
    cat: "cat_trade",
    syl: "for·dern",
    sylLen: "for·dern",
    vowel: "SHORT",
    cefr: "B1",
    rank: 108,
    duStem: "forder",
    erForm: "fordert",
    praet: "forderte",
    part: "gefordert",
    aux: "hat",
    frNat: "exiger, réclamer",
    frLit: "demander formellement",
  },
  holen: {
    id: "root_v_holen",
    cat: "cat_trade",
    syl: "ho·len",
    sylLen: "hō·len",
    vowel: "LONG",
    cefr: "A1",
    rank: 64,
    duStem: "hol",
    erForm: "holt",
    praet: "holte",
    part: "geholt",
    aux: "hat",
    frNat: "aller chercher, récupérer",
    frLit: "ramener vers soi",
  },
  sehen: {
    id: "root_v_sehen",
    cat: "cat_perception",
    syl: "se·hen",
    sylLen: "sē·hen",
    vowel: "LONG",
    cefr: "A1",
    rank: 14,
    duStem: "sieh",
    erForm: "sieht",
    praet: "sah",
    part: "gesehen",
    aux: "hat",
    frNat: "voir, regarder",
    frLit: "percevoir par la vue",
  },
  schauen: {
    id: "root_v_schauen",
    cat: "cat_perception",
    syl: "schau·en",
    sylLen: "schau·en",
    vowel: "DIPHTHONG",
    cefr: "A1",
    rank: 63,
    duStem: "schau",
    erForm: "schaut",
    praet: "schaute",
    part: "geschaut",
    aux: "hat",
    frNat: "regarder, jeter un œil",
    frLit: "porter le regard",
  },
  finden: {
    id: "root_v_finden",
    cat: "cat_perception",
    syl: "fin·den",
    sylLen: "fin·den",
    vowel: "SHORT",
    cefr: "A1",
    rank: 19,
    duStem: "find",
    erForm: "findet",
    praet: "fand",
    part: "gefunden",
    aux: "hat",
    frNat: "trouver",
    frLit: "découvrir",
  },
  suchen: {
    id: "root_v_suchen",
    cat: "cat_perception",
    syl: "su·chen",
    sylLen: "sū·chen",
    vowel: "LONG",
    cefr: "A1",
    rank: 48,
    duStem: "such",
    erForm: "sucht",
    praet: "suchte",
    part: "gesucht",
    aux: "hat",
    frNat: "chercher",
    frLit: "être en quête de",
  },
  greifen: {
    id: "root_v_greifen",
    cat: "cat_perception",
    syl: "grei·fen",
    sylLen: "grei·fen",
    vowel: "DIPHTHONG",
    cefr: "B1",
    rank: 115,
    duStem: "greif",
    erForm: "greift",
    praet: "griff",
    part: "gegriffen",
    aux: "hat",
    frNat: "saisir, attraper",
    frLit: "refermer la main sur",
  },
  passen: {
    id: "root_v_passen",
    cat: "cat_routine",
    syl: "pas·sen",
    sylLen: "pas·sen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 61,
    duStem: "pass",
    erForm: "passt",
    praet: "passte",
    part: "gepasst",
    aux: "hat",
    frNat: "convenir, aller (taille)",
    frLit: "s'emboîter exactement",
  },
  warten: {
    id: "root_v_warten",
    cat: "cat_routine",
    syl: "war·ten",
    sylLen: "war·ten",
    vowel: "SHORT",
    cefr: "A1",
    rank: 54,
    duStem: "wart",
    erForm: "wartet",
    praet: "wartete",
    part: "gewartet",
    aux: "hat",
    frNat: "attendre",
    frLit: "patienter sur place",
  },
  brauchen: {
    id: "root_v_brauchen",
    cat: "cat_routine",
    syl: "brau·chen",
    sylLen: "brau·chen",
    vowel: "DIPHTHONG",
    cefr: "A1",
    rank: 30,
    duStem: "brauch",
    erForm: "braucht",
    praet: "brauchte",
    part: "gebraucht",
    aux: "hat",
    frNat: "avoir besoin de",
    frLit: "nécessiter",
  },
  zeigen: {
    id: "root_v_zeigen",
    cat: "cat_routine",
    syl: "zei·gen",
    sylLen: "zei·gen",
    vowel: "DIPHTHONG",
    cefr: "A1",
    rank: 42,
    duStem: "zeig",
    erForm: "zeigt",
    praet: "zeigte",
    part: "gezeigt",
    aux: "hat",
    frNat: "montrer",
    frLit: "rendre visible",
  },
  spielen: {
    id: "root_v_spielen",
    cat: "cat_routine",
    syl: "spie·len",
    sylLen: "spīe·len",
    vowel: "LONG",
    cefr: "A1",
    rank: 49,
    duStem: "spiel",
    erForm: "spielt",
    praet: "spielte",
    part: "gespielt",
    aux: "hat",
    frNat: "jouer",
    frLit: "pratiquer un jeu ou instrument",
  },
  essen: {
    id: "root_v_essen",
    cat: "cat_routine",
    syl: "es·sen",
    sylLen: "es·sen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 38,
    duStem: "iss",
    erForm: "isst",
    praet: "aß",
    part: "gegessen",
    aux: "hat",
    frNat: "manger",
    frLit: "prendre un repas",
  },
  trinken: {
    id: "root_v_trinken",
    cat: "cat_routine",
    syl: "trin·ken",
    sylLen: "trin·ken",
    vowel: "SHORT",
    cefr: "A1",
    rank: 45,
    duStem: "trink",
    erForm: "trinkt",
    praet: "trank",
    part: "getrunken",
    aux: "hat",
    frNat: "boire",
    frLit: "avaler un liquide",
  },
  schlafen: {
    id: "root_v_schlafen",
    cat: "cat_routine",
    syl: "schla·fen",
    sylLen: "schlā·fen",
    vowel: "LONG",
    cefr: "A1",
    rank: 57,
    duStem: "schläf",
    erForm: "schläft",
    praet: "schlief",
    part: "geschlafen",
    aux: "hat",
    frNat: "dormir",
    frLit: "être en sommeil",
  },
  binden: {
    id: "root_v_binden",
    cat: "cat_routine",
    syl: "bin·den",
    sylLen: "bin·den",
    vowel: "SHORT",
    cefr: "B1",
    rank: 121,
    duStem: "bind",
    erForm: "bindet",
    praet: "band",
    part: "gebunden",
    aux: "hat",
    frNat: "lier, attacher",
    frLit: "nouer ensemble",
  },
  schließen: {
    id: "root_v_schliessen",
    cat: "cat_routine",
    syl: "schlie·ßen",
    sylLen: "schlīe·ßen",
    vowel: "LONG",
    cefr: "A2",
    rank: 66,
    duStem: "schließ",
    erForm: "schließt",
    praet: "schloss",
    part: "geschlossen",
    aux: "hat",
    frNat: "fermer, conclure",
    frLit: "verrouiller ou clore",
  },
};

interface DerivSpec {
  id: string;
  fr: string;
  cefr: CefrLevel;
  rank: number;
  falseFriend?: PartialLocalizedText;
}

const DERIV_SPECS: Record<string, DerivSpec> = {
  ankommen: { id: "lex_v_ankommen_01", fr: "arriver à destination", cefr: "A1", rank: 42 },
  abkommen: { id: "lex_v_abkommen_01", fr: "dévier, s'écarter du sujet", cefr: "B2", rank: 520 },
  mitkommen: { id: "lex_v_mitkommen_01", fr: "venir avec, accompagner", cefr: "A1", rank: 88 },
  zurückkommen: { id: "lex_v_zurueckkommen_01", fr: "revenir", cefr: "A1", rank: 94 },
  auskommen: {
    id: "lex_v_auskommen_01",
    fr: "s'en sortir, bien s'entendre",
    cefr: "B1",
    rank: 295,
  },
  bekommen: {
    id: "lex_v_bekommen_01",
    fr: "recevoir, obtenir",
    cefr: "A1",
    rank: 28,
    falseFriend: {
      fr: "Faux-ami majeur : bekommen = recevoir / obtenir, jamais 'devenir' (werden).",
      en: "Major false friend: bekommen means 'to receive/get', never 'to become' (werden).",
    },
  },
  vorkommen: { id: "lex_v_vorkommen_01", fr: "se produire, sembler", cefr: "B1", rank: 178 },
  abfahren: { id: "lex_v_abfahren_01", fr: "partir (train, bus)", cefr: "A1", rank: 105 },
  losfahren: { id: "lex_v_losfahren_01", fr: "démarrer, prendre la route", cefr: "A2", rank: 230 },
  erfahren: {
    id: "lex_v_erfahren_01",
    fr: "apprendre une nouvelle, découvrir",
    cefr: "B1",
    rank: 142,
  },
  zurückfahren: { id: "lex_v_zurueckfahren_01", fr: "rentrer en véhicule", cefr: "A2", rank: 265 },
  mitfahren: { id: "lex_v_mitfahren_01", fr: "faire route avec", cefr: "A1", rank: 195 },
  ansehen: { id: "lex_v_ansehen_01", fr: "regarder attentivement", cefr: "A1", rank: 78 },
  aussehen: { id: "lex_v_aussehen_01", fr: "avoir l'air, paraître", cefr: "A1", rank: 65 },
  übersehen: {
    id: "lex_v_uebersehen_01",
    fr: "ne pas remarquer, omettre",
    cefr: "B2",
    rank: 342,
    falseFriend: {
      fr: "Faux-ami avec l'anglais 'oversee' (superviser = überwachen) : übersehen signifie manquer / laisser échapper un détail.",
      en: "False friend: übersehen means 'to overlook / miss', never 'to supervise' (überwachen / leiten).",
    },
  },
  anmachen: { id: "lex_v_anmachen_01", fr: "allumer (lumière, appareil)", cefr: "A1", rank: 112 },
  ausmachen: {
    id: "lex_v_ausmachen_01",
    fr: "éteindre, convenir de",
    cefr: "A1",
    rank: 118,
    falseFriend: {
      fr: "Double sens berlinois fréquent : éteindre un appareil OU fixer un rendez-vous ('einen Termin ausmachen').",
      en: "Key Berlin idiom: turns off an appliance OR schedules an appointment ('einen Termin ausmachen').",
    },
  },
  aufmachen: { id: "lex_v_aufmachen_01", fr: "ouvrir (porte, fenêtre)", cefr: "A1", rank: 92 },
  zumachen: { id: "lex_v_zumachen_01", fr: "fermer", cefr: "A1", rank: 102 },
  vorstellen: {
    id: "lex_v_vorstellen_01",
    fr: "présenter, s'imaginer",
    cefr: "A2",
    rank: 71,
    falseFriend: {
      fr: "Attention au pronom : jdn. vorstellen (Acc.) = présenter qqn ; sich (Dat.) etw. vorstellen = s'imaginer qqch.",
      en: "Watch the case: vorstellen + Acc = introduce; sich (Dat) vorstellen = imagine.",
    },
  },
  einstellen: {
    id: "lex_v_einstellen_01",
    fr: "embaucher, régler, cesser",
    cefr: "B1",
    rank: 164,
    falseFriend: {
      fr: "Polysémie administrative : embaucher du personnel, régler un appareil, OU suspendre une procédure.",
      en: "Watch context: einstellen can mean 'hire staff', 'configure settings', OR 'discontinue proceedings'.",
    },
  },
  bestellen: { id: "lex_v_bestellen_01", fr: "commander, réserver", cefr: "A1", rank: 89 },
  ausgehen: { id: "lex_v_ausgehen_01", fr: "sortir, s'éteindre", cefr: "A1", rank: 125 },
  vergehen: { id: "lex_v_vergehen_01", fr: "s'écouler (le temps)", cefr: "B1", rank: 274 },
  angehen: { id: "lex_v_angehen_01", fr: "concerner, s'allumer", cefr: "A2", rank: 212 },
  anziehen: { id: "lex_v_anziehen_01", fr: "s'habiller, attirer", cefr: "A1", rank: 108 },
  umziehen: {
    id: "lex_v_umziehen_01",
    fr: "déménager, se changer",
    cefr: "A2",
    rank: 132,
    falseFriend: {
      fr: "L'auxiliaire change le sens : ist umgezogen = a déménagé ; hat sich umgezogen = a changé de vêtements.",
      en: "Auxiliary switch: 'ist umgezogen' = moved house; 'hat sich umgezogen' = changed clothes.",
    },
  },
  erziehen: { id: "lex_v_erziehen_01", fr: "élever, éduquer", cefr: "B1", rank: 360 },
  aufstehen: { id: "lex_v_aufstehen_01", fr: "se lever (du lit)", cefr: "A1", rank: 58 },
  verstehen: { id: "lex_v_verstehen_01", fr: "comprendre", cefr: "A1", rank: 25 },
  entstehen: { id: "lex_v_entstehen_01", fr: "naître, résulter de", cefr: "B1", rank: 148 },
  annehmen: { id: "lex_v_annehmen_01", fr: "accepter, supposer", cefr: "A2", rank: 119 },
  abnehmen: { id: "lex_v_abnehmen_01", fr: "maigrir, décrocher, diminuer", cefr: "A2", rank: 186 },
  zunehmen: { id: "lex_v_zunehmen_01", fr: "grossir, augmenter", cefr: "B1", rank: 242 },
  abgeben: { id: "lex_v_abgeben_01", fr: "remettre, déposer un dossier", cefr: "A2", rank: 138 },
  ausgeben: { id: "lex_v_ausgeben_01", fr: "dépenser (de l'argent)", cefr: "A2", rank: 152 },
  ergeben: { id: "lex_v_ergeben_01", fr: "donner comme résultat", cefr: "B2", rank: 218 },
  anhalten: { id: "lex_v_anhalten_01", fr: "s'arrêter, stopper", cefr: "A2", rank: 192 },
  behalten: { id: "lex_v_behalten_01", fr: "garder, retenir", cefr: "A2", rank: 168 },
  unterhalten: {
    id: "lex_v_unterhalten_01",
    fr: "discuter, divertir",
    cefr: "A2",
    rank: 174,
    falseFriend: {
      fr: "sich unterhalten = converser / discuter (et non 'subvenir' seul sans complément).",
      en: "sich unterhalten means 'to chat / converse', whereas transitive unterhalten means 'entertain / maintain'.",
    },
  },
  verlassen: { id: "lex_v_verlassen_01", fr: "quitter, compter sur", cefr: "A2", rank: 110 },
  zulassen: { id: "lex_v_zulassen_01", fr: "autoriser, immatriculer", cefr: "B2", rank: 268 },
  mitbringen: { id: "lex_v_mitbringen_01", fr: "apporter avec soi", cefr: "A1", rank: 82 },
  anbringen: { id: "lex_v_anbringen_01", fr: "fixer, poser au mur", cefr: "B1", rank: 348 },
  beibringen: {
    id: "lex_v_beibringen_01",
    fr: "enseigner, apprendre à qqn",
    cefr: "B1",
    rank: 262,
  },
  verbringen: { id: "lex_v_verbringen_01", fr: "passer (du temps)", cefr: "A2", rank: 128 },
  ausarbeiten: {
    id: "lex_v_ausarbeiten_01",
    fr: "élaborer, rédiger en détail",
    cefr: "B2",
    rank: 412,
  },
  verarbeiten: { id: "lex_v_verarbeiten_01", fr: "traiter, assimiler", cefr: "B2", rank: 335 },
  mitarbeiten: { id: "lex_v_mitarbeiten_01", fr: "collaborer", cefr: "A2", rank: 256 },
  aufschreiben: { id: "lex_v_aufschreiben_01", fr: "noter par écrit", cefr: "A1", rank: 146 },
  beschreiben: { id: "lex_v_beschreiben_01", fr: "décrire", cefr: "A2", rank: 114 },
  unterschreiben: {
    id: "lex_v_unterschreiben_01",
    fr: "signer (un contrat)",
    cefr: "A2",
    rank: 144,
  },
  besprechen: { id: "lex_v_besprechen_01", fr: "discuter en réunion", cefr: "A2", rank: 166 },
  versprechen: { id: "lex_v_versprechen_01", fr: "promettre", cefr: "A2", rank: 158 },
  nachdenken: { id: "lex_v_nachdenken_01", fr: "réfléchir mûrement", cefr: "A2", rank: 134 },
  einkaufen: { id: "lex_v_einkaufen_01", fr: "faire les courses", cefr: "A1", rank: 75 },
  verkaufen: { id: "lex_v_verkaufen_01", fr: "vendre", cefr: "A1", rank: 69 },
  besuchen: {
    id: "lex_v_besuchen_01",
    fr: "rendre visite, fréquenter",
    cefr: "A1",
    rank: 73,
    falseFriend: {
      fr: "Ne confonds jamais besuchen (rendre visite / fréquenter un cours) et versuchen (essayer).",
      en: "Never confuse besuchen ('visit') with versuchen ('try / attempt').",
    },
  },
  versuchen: {
    id: "lex_v_versuchen_01",
    fr: "essayer, tenter",
    cefr: "A1",
    rank: 51,
    falseFriend: {
      fr: "versuchen = essayer / tenter (tandis que besuchen = rendre visite).",
      en: "versuchen means 'to try / attempt' (distinct from besuchen = 'to visit').",
    },
  },
  aufhören: { id: "lex_v_aufhoeren_01", fr: "arrêter, cesser", cefr: "A1", rank: 86 },
  zuhören: { id: "lex_v_zuhoeren_01", fr: "écouter attentivement", cefr: "A1", rank: 97 },
  anbieten: { id: "lex_v_anbieten_01", fr: "offrir, proposer", cefr: "A2", rank: 98 },
  verbieten: { id: "lex_v_verbieten_01", fr: "interdire", cefr: "A2", rank: 204 },
  ausführen: { id: "lex_v_ausfuehren_01", fr: "exécuter, réaliser", cefr: "B2", rank: 288 },
  einführen: { id: "lex_v_einfuehren_01", fr: "introduire, importer", cefr: "B1", rank: 236 },
  beitragen: { id: "lex_v_beitragen_01", fr: "contribuer à", cefr: "B2", rank: 226 },
  übertragen: {
    id: "lex_v_uebertragen_01",
    fr: "transférer, retransmettre",
    cefr: "B2",
    rank: 248,
  },
  vorschlagen: { id: "lex_v_vorschlagen_01", fr: "proposer, suggérer", cefr: "A2", rank: 154 },
  nachschlagen: {
    id: "lex_v_nachschlagen_01",
    fr: "chercher dans un dictionnaire",
    cefr: "B1",
    rank: 392,
  },
  erfinden: { id: "lex_v_erfinden_01", fr: "inventer", cefr: "A2", rank: 284 },
  stattfinden: { id: "lex_v_stattfinden_01", fr: "avoir lieu", cefr: "A2", rank: 116 },
  anrufen: { id: "lex_v_anrufen_01", fr: "téléphoner à", cefr: "A1", rank: 67 },
  abrufen: {
    id: "lex_v_abrufen_01",
    fr: "consulter, récupérer des données",
    cefr: "B2",
    rank: 378,
  },
  ablegen: {
    id: "lex_v_ablegen_01",
    fr: "ôter un manteau, passer un examen",
    cefr: "B1",
    rank: 312,
    falseFriend: {
      fr: "Sens administratif : eine Prüfung ablegen = passer un examen ; Rechenschaft ablegen = rendre des comptes.",
      en: "Idiomatic formal usage: 'eine Prüfung ablegen' = sit an exam; 'Rechenschaft ablegen' = render account.",
    },
  },
  überlegen: {
    id: "lex_v_ueberlegen_01",
    fr: "réfléchir, peser le pour et le contre",
    cefr: "A2",
    rank: 126,
  },
  aufbauen: { id: "lex_v_aufbauen_01", fr: "bâtir, monter", cefr: "A2", rank: 172 },
  abbauen: { id: "lex_v_abbauen_01", fr: "démonter, réduire", cefr: "B1", rank: 298 },
  verbinden: { id: "lex_v_verbinden_01", fr: "relier, connecter", cefr: "A2", rank: 162 },
  betreffen: { id: "lex_v_betreffen_01", fr: "concerner, affecter", cefr: "B1", rank: 182 },
  eintreffen: { id: "lex_v_eintreffen_01", fr: "arriver sur place", cefr: "B1", rank: 278 },
  abschließen: {
    id: "lex_v_abschliessen_01",
    fr: "verrouiller, clôturer, souscrire",
    cefr: "A2",
    rank: 156,
  },
  beschließen: { id: "lex_v_beschliessen_01", fr: "décider formellement", cefr: "B1", rank: 196 },
  umsetzen: { id: "lex_v_umsetzen_01", fr: "mettre en œuvre, concrétiser", cefr: "B2", rank: 188 },
  durchsetzen: {
    id: "lex_v_durchsetzen_01",
    fr: "faire appliquer, s'imposer",
    cefr: "B2",
    rank: 234,
  },
  begreifen: { id: "lex_v_begreifen_01", fr: "saisir intellectuellement", cefr: "B1", rank: 266 },
  angreifen: { id: "lex_v_angreifen_01", fr: "attaquer", cefr: "B1", rank: 252 },
  anpassen: { id: "lex_v_anpassen_01", fr: "adapter, ajuster", cefr: "B1", rank: 214 },
  aufpassen: { id: "lex_v_aufpassen_01", fr: "faire attention", cefr: "A2", rank: 122 },
  abwarten: { id: "lex_v_abwarten_01", fr: "attendre de voir", cefr: "B1", rank: 258 },
  erwarten: { id: "lex_v_erwarten_01", fr: "s'attendre à, attendre qqn", cefr: "A2", rank: 104 },
  mitwissen: { id: "lex_v_mitwissen_01", fr: "être au courant d'un secret", cefr: "C1", rank: 640 },
  kennenlernen: {
    id: "lex_v_kennenlernen_01",
    fr: "faire la connaissance de",
    cefr: "A1",
    rank: 91,
  },
  erlernen: { id: "lex_v_erlernen_01", fr: "maîtriser par l'étude", cefr: "B2", rank: 386 },
  verbrauchen: { id: "lex_v_verbrauchen_01", fr: "consommer, épuiser", cefr: "B1", rank: 272 },
  anzeigen: {
    id: "lex_v_anzeigen_01",
    fr: "afficher, signaler à la police",
    cefr: "B1",
    rank: 208,
  },
  mitspielen: { id: "lex_v_mitspielen_01", fr: "participer au jeu", cefr: "A2", rank: 246 },
  aufessen: { id: "lex_v_aufessen_01", fr: "finir son assiette", cefr: "A1", rank: 216 },
  austrinken: { id: "lex_v_austrinken_01", fr: "boire jusqu'au bout", cefr: "A1", rank: 238 },
  einschlafen: { id: "lex_v_einschlafen_01", fr: "s'endormir", cefr: "A1", rank: 136 },
  ausschlafen: { id: "lex_v_ausschlafen_01", fr: "faire la grasse matinée", cefr: "A2", rank: 276 },
  überweisen: {
    id: "lex_v_ueberweisen_01",
    fr: "faire un virement bancaire",
    cefr: "A2",
    rank: 194,
  },
  beweisen: { id: "lex_v_beweisen_01", fr: "prouver, démontrer", cefr: "B1", rank: 176 },
  hinweisen: { id: "lex_v_hinweisen_01", fr: "attirer l'attention sur", cefr: "B2", rank: 184 },
  mitteilen: { id: "lex_v_mitteilen_01", fr: "communiquer, informer", cefr: "B1", rank: 170 },
  verteilen: { id: "lex_v_verteilen_01", fr: "distribuer, répartir", cefr: "A2", rank: 206 },
  ablaufen: { id: "lex_v_ablaufen_01", fr: "expirer, se dérouler", cefr: "B1", rank: 222 },
  verlaufen: { id: "lex_v_verlaufen_01", fr: "se perdre, se passer", cefr: "B1", rank: 244 },
  einschalten: {
    id: "lex_v_einschalten_01",
    fr: "allumer, mettre sous tension",
    cefr: "A2",
    rank: 180,
  },
  ausschalten: { id: "lex_v_ausschalten_01", fr: "éteindre, couper", cefr: "A2", rank: 190 },
  anschauen: { id: "lex_v_anschauen_01", fr: "regarder", cefr: "A1", rank: 96 },
  vorbeischauen: {
    id: "lex_v_vorbeischauen_01",
    fr: "passer faire un tour",
    cefr: "A2",
    rank: 228,
  },
  anfordern: {
    id: "lex_v_anfordern_01",
    fr: "réclamer officiellement (une pièce)",
    cefr: "B2",
    rank: 318,
    falseFriend: {
      fr: "Ne confonds pas fordern / anfordern (exiger / réclamer, sans tréma) et fördern (encourager / subventionner, avec ö).",
      en: "Watch the umlaut: fordern / anfordern (no umlaut) = demand/request; fördern (with ö) = promote/fund.",
    },
  },
  erfordern: { id: "lex_v_erfordern_01", fr: "exiger, requérir", cefr: "B2", rank: 224 },
  einrichten: {
    id: "lex_v_einrichten_01",
    fr: "aménager, configurer un compte",
    cefr: "A2",
    rank: 160,
  },
  berichten: { id: "lex_v_berichten_01", fr: "faire un rapport, relater", cefr: "B1", rank: 150 },
  abhängen: { id: "lex_v_abhaengen_01", fr: "dépendre de", cefr: "B1", rank: 165 },
  anhängen: {
    id: "lex_v_anhaengen_01",
    fr: "joindre un fichier, accrocher",
    cefr: "A2",
    rank: 232,
  },
  ausdrücken: { id: "lex_v_ausdruecken_01", fr: "exprimer (une idée)", cefr: "B1", rank: 198 },
  ausdrucken: { id: "lex_v_ausdrucken_01", fr: "imprimer sur papier", cefr: "A2", rank: 175 },
  besitzen: { id: "lex_v_besitzen_01", fr: "posséder, détenir", cefr: "B1", rank: 163 },
};

const PREFIX_BY_RAW_MAP = new Map(PREFIX_ENTRIES.map((p) => [p.prefix, p]));

const PREFIX_VOWEL_LEN: Record<string, string> = {
  "vor-": "vōr",
  "nach-": "nāch",
  "zu-": "zū",
  "zurück-": "zu·rück",
  "los-": "lōs",
  "vorbei-": "vor·bei",
  "kennen-": "ken·nen",
  "über-": "ǖ·ber",
  "unter-": "un·ter",
  "wieder-": "wīe·der",
  "wider-": "wī·der",
};

function resolveTokenInSentence(plain: string, candidate: string): string {
  if (!candidate) return "";
  const words = plain.split(/\s+/).map((w) => w.replace(/^[„"'(]+|[.,!?;:“"')]+$/g, ""));
  const exact = words.find((w) => w.toLowerCase() === candidate.toLowerCase());
  if (exact) return exact;
  if (candidate.toLowerCase() === "hat" && words[0]?.toLowerCase() === "hast") {
    return words[0];
  }
  return words[1] ?? words[0] ?? candidate;
}

function buildClause(
  rawEx: LegacyClauseRaw,
  frClause: { nat: string; lit: string },
  fallbackV2: string,
): ClauseSentence {
  const plain = cleanText(rawEx.de);
  const v2Match = rawEx.de.match(/highlight-(?:v2|aux|separable|inseparable)['"]>([^<]+)</);
  const endMatch = rawEx.de.match(/highlight-(?:prefix|partizip)['"]>([^<]+)</);
  const rawV2 = v2Match?.[1] ? cleanText(v2Match[1]) : fallbackV2;
  const rawEnd = endMatch?.[1] ? cleanText(endMatch[1]) : "";
  return {
    germanPlain: plain,
    v2Token: resolveTokenInSentence(plain, rawV2),
    closingToken: rawEnd ? resolveTokenInSentence(plain, rawEnd) : "",
    natural: { fr: frClause.nat, en: cleanText(rawEx.natural) },
    literal: { fr: frClause.lit, en: cleanText(rawEx.literal) },
  };
}

function classifyCornelsenTopic(
  valency: string,
  isSep: boolean,
  hasVowelShift: boolean,
  cefr: CefrLevel,
): string {
  if (/\b(über|auf|an|von|mit|zu|für|bei|nach|in|aus)\s*\+/i.test(valency)) {
    return "corn_a1b1_verben_praep";
  }
  if (hasVowelShift && !isSep && (cefr === "A1" || cefr === "A2")) {
    return "corn_a1b1_praesens_vokal";
  }
  if (isSep) {
    return "corn_a1b1_satzklammer_trennbar";
  }
  return "corn_a1b1_perfekt";
}

const html = fs.readFileSync(LEGACY_HTML, "utf8");
const match = html.match(/const verbData = (\{[\s\S]*?\n {2}\});\n/);
if (!match?.[1]) {
  throw new Error("Failed to locate verbData in legacy index.html");
}
const parseLegacyObject = new Function(`return (${match[1]});`) as () => Record<
  string,
  LegacyRootRaw
>;
const rawData = parseLegacyObject();

const drueckenRoot = rawData["drücken"];
if (!drueckenRoot) {
  throw new Error("Legacy root drücken missing");
}
const ausdruckenItem = drueckenRoot.derivatives.find((d) => d.verb === "ausdrucken");
if (!ausdruckenItem) {
  throw new Error("Legacy derivative ausdrucken missing");
}
drueckenRoot.derivatives = drueckenRoot.derivatives.filter((d) => d.verb !== "ausdrucken");
rawData["drucken"] = {
  root: "drucken",
  pronEn: "DROO-ken",
  pronFr: "DROU-keun",
  meaningLiteral: "To print onto paper",
  meaningNatural: "To print",
  mostCommonTense: "Perfekt (Present Perfect)",
  mostCommonExplanation:
    "Spoken German uses Perfekt: 'Ich habe das Formular ausgedruckt' ('I printed out the form').",
  derivatives: [ausdruckenItem],
};

rawData["holen"] = {
  root: "holen",
  pronEn: "HOH-len",
  pronFr: "HÔ-leune",
  meaningLiteral: "To fetch toward oneself",
  meaningNatural: "To fetch / go get",
  mostCommonTense: "Perfekt (Present Perfect)",
  mostCommonExplanation:
    "Spoken Berlin German uses Perfekt: 'Ich habe Brötchen geholt' ('I picked up bread rolls').",
  derivatives: [],
};

const allRoots: VerbRoot[] = [];

for (const [rootKey, r] of Object.entries(rawData)) {
  const meta = ROOT_META[rootKey];
  if (!meta) {
    throw new Error(`Missing ROOT_META for ${rootKey}`);
  }
  const hasRootVowelShift = meta.duStem !== rootKey.replace(/en$/, "");

  const derivatives: DerivedVerb[] = r.derivatives.map((d) => {
    const spec = DERIV_SPECS[d.verb];
    if (!spec) {
      throw new Error(`Missing DERIV_SPECS for ${d.verb}`);
    }
    const frClauses = CLAUSE_FR_ALL[d.verb];
    if (!frClauses) {
      throw new Error(`Missing French clauses for ${d.verb}`);
    }

    const pfxClean = d.prefix.endsWith("-") ? d.prefix : `${d.prefix}-`;
    const pfxNoDash = pfxClean.slice(0, -1);
    const prefixEntry = PREFIX_BY_RAW_MAP.get(pfxClean);
    if (!prefixEntry) {
      throw new Error(`Missing PREFIX_ENTRIES entry for ${pfxClean}`);
    }

    let partizipII = cleanText(d.partizip);
    if (d.verb === "einrichten") partizipII = "eingerichtet";
    if (d.verb === "berichten") partizipII = "berichtet";
    if (d.verb === "ergeben") partizipII = "ergeben";

    let auxRaw = cleanText(d.aux).replace(/\s+/g, "");
    if (d.verb === "vorbeischauen") auxRaw = "hat";
    const auxiliary: "hat" | "ist" | "hat/ist" =
      auxRaw === "hat/ist" || auxRaw === "ist/hat" ? "hat/ist" : auxRaw === "ist" ? "ist" : "hat";

    let perfektEx: LegacyClauseRaw = { ...d.examples.perfekt };
    if (d.verb === "einrichten") {
      perfektEx.de = perfektEx.de.replace("eingereichtet", "eingerichtet");
    }
    if (d.verb === "berichten") {
      perfektEx.de = perfektEx.de.replace("berichtete", "berichtet");
    }
    if (d.verb === "ergeben") {
      perfektEx.de = perfektEx.de.replace("ergaben", "ergeben");
    }
    if (d.verb === "vorbeischauen") {
      perfektEx = {
        de: "Lukas <span class='highlight-aux'>hat</span> kurz <span class='highlight-partizip'>vorbeigeschaut</span>.",
        natural: "Lukas dropped by briefly.",
        literal: "Lukas has briefly past-looked.",
      };
    }
    if (d.verb === "zulassen") {
      perfektEx = {
        de: "Die Behörde <span class='highlight-aux'>hat</span> den Antrag sofort <span class='highlight-partizip'>zugelassen</span>.",
        natural: "The agency approved the application right away.",
        literal: "The authority has the application immediately to-let.",
      };
    }

    let spokenEn = cleanText(d.mostCommonExplanation);
    if (d.verb === "vorbeischauen") {
      spokenEn =
        "Spoken Berlin German uses Perfekt with haben: 'Er hat gestern vorbeigeschaut' ('He dropped by yesterday').";
    }
    if (d.verb === "eintreffen") {
      spokenEn = spokenEn.replace("Der Paket", "Das Paket");
    }
    if (d.verb === "einschalten") {
      spokenEn = spokenEn.replace("den Radio", "das Radio");
    }

    const isSep = d.type === "Separable";
    const pfxSyl =
      pfxNoDash === "zurück"
        ? "zu·rück"
        : pfxNoDash === "vorbei"
          ? "vor·bei"
          : pfxNoDash === "kennen"
            ? "ken·nen"
            : pfxNoDash === "über"
              ? "ü·ber"
              : pfxNoDash === "unter"
                ? "un·ter"
                : pfxNoDash;
    const syllables = `${pfxSyl}·${meta.syl}`;
    const pfxLen = PREFIX_VOWEL_LEN[pfxClean] ?? pfxSyl;
    const syllablesWithLength = `${pfxLen}·${meta.sylLen}`;

    const rawRektion = cleanText(d.rektion ?? "");
    const valency = rawRektion === "" || rawRektion === "-" ? "intransitiv" : rawRektion;
    const praeteritumRoot = d.verb === "anhängen" ? "hängte" : meta.praet;
    const cornelsenTopicId = classifyCornelsenTopic(valency, isSep, hasRootVowelShift, spec.cefr);
    const frTenseLabel = localizeTenseLabelFr(d.mostCommonTense);
    const auxPrimary = auxiliary === "ist" ? "ist" : "hat";
    const separability = isSep ? "SEPARABLE" : "INSEPARABLE";
    const stressedIdx = isSep ? 0 : pfxSyl.split("·").length;
    const derivOverride = DERIVED_VERB_L1_OVERRIDES[d.verb];
    const effectiveFalseFriend = derivOverride?.falseFriend ?? spec.falseFriend;

    const item: DerivedVerb = {
      id: spec.id,
      rootId: meta.id,
      prefixId: prefixEntry.id,
      prefix: pfxClean,
      verb: d.verb,
      syllables,
      syllablesWithLength,
      stressedSyllableIndex: stressedIdx,
      separability,
      auxiliary,
      valency,
      praeteritumRoot,
      partizipII,
      cefr: spec.cefr,
      frequencyRank: spec.rank,
      cornelsenTopicId,
      phonetics: {
        fr: cleanText(d.pronFr ?? r.pronFr ?? rootKey),
        en: cleanText(d.pronEn ?? r.pronEn ?? rootKey),
      },
      l1PhoneticsTip: buildL1PhoneticsTip(d.verb, meta.vowel, separability, stressedIdx),
      l1Bridge: buildDerivedVerbL1Bridge(d.verb, rootKey, pfxClean, auxiliary, valency),
      natural: {
        fr: derivOverride?.frNatQc ?? spec.fr,
        en: cleanText(d.natural),
      },
      literal: {
        fr: `${pfxClean} (${prefixEntry.literalGloss.fr}) + ${meta.frLit}`,
        en: cleanText(d.literal),
      },
      spokenRegisterNote: {
        fr: `À l'oral à Berlin, on privilégie ${frTenseLabel} (auxiliaire « ${auxiliary} », participe « ${partizipII} »).`,
        en: spokenEn,
      },
      ...(effectiveFalseFriend ? { falseFriendAlert: effectiveFalseFriend } : {}),
      clauses: {
        hauptsatz: buildClause(d.examples.hauptsatz, frClauses.h, d.verb),
        perfekt: buildClause(perfektEx, frClauses.p, auxPrimary),
        nebensatz: buildClause(d.examples.nebensatz, frClauses.n, d.verb),
      },
    };

    return item;
  });

  if (rootKey === "fahren") {
    derivatives.push(
      {
        id: "lex_v_umfahren_sep_01",
        rootId: meta.id,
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
        phonetics: { fr: "OUM-fa-reun", en: "OOM-fah-ren" },
        l1PhoneticsTip: buildL1PhoneticsTip("umfahren", "LONG", "DUAL_STRESS", 0),
        l1Bridge: {
          fr: "Contraste d'accent : « UM·fahren » (accent sur um-, séparable avec -ge-) = percuter et renverser ; l'accent change physiquement la syntaxe !",
          en: "Phrasal contrast: stressed 'UM·fahren' = 'run OVER' (separable, takes '-ge-'), whereas unstressed 'um·FAHren' = 'drive AROUND / bypass'.",
        },
        natural: { fr: "renverser (en roulant)", en: "To run over / knock down" },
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
        rootId: meta.id,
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
        phonetics: { fr: "oum-FA-reun", en: "oom-FAH-ren" },
        l1PhoneticsTip: buildL1PhoneticsTip("umfahren", "LONG", "DUAL_STRESS", 1),
        l1Bridge: {
          fr: "Accent sur le radical « -fah- » : le verbe devient inséparable (« wir umfahren den Stau ») et refuse le « -ge- » au Perfekt.",
          en: "Compare English 'byPASS / outRUN' (stress on stem, inseparable): 'wir haben den Stau umfahren' (zero '-ge-').",
        },
        natural: { fr: "contourner en auto ou camion", en: "To bypass / drive around" },
        literal: { fr: "um- (autour) + rouler en contournant", en: "Drive around an area" },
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
    );
  }

  if (rootKey === "gehen") {
    derivatives.push(
      {
        id: "lex_v_umgehen_sep_01",
        rootId: meta.id,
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
        phonetics: { fr: "OUM-gué-ène", en: "OOM-gay-en" },
        l1PhoneticsTip: buildL1PhoneticsTip("umgehen", "LONG", "DUAL_STRESS", 0),
        l1Bridge: {
          fr: "Accent sur « um- » + « mit + Datif » + auxiliaire « ist » : gérer une situation délicate ou composer avec quelqu'un.",
          en: "Stressed 'UM·gehen mit + Dative' = 'deal with / handle' (separable, takes 'ist umgegangen').",
        },
        natural: { fr: "gérer, composer avec (mit + Dat)", en: "To deal with / handle" },
        literal: { fr: "um- (échange circulaire) + aller avec", en: "Go around with / handle" },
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
        rootId: meta.id,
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
        phonetics: { fr: "oum-GUÉ-ène", en: "oom-GAY-en" },
        l1PhoneticsTip: buildL1PhoneticsTip("umgehen", "LONG", "DUAL_STRESS", 1),
        l1Bridge: {
          fr: "Accent sur « -ge- » + Accusatif direct + auxiliaire « hat » : contourner un règlement ou un contrôle (« hat die Regel umgangen »).",
          en: "Unstressed 'um·GEhen + Accusative' = 'circumvent / bypass' (welded monobloc, takes 'hat umgangen' with zero '-ge-').",
        },
        natural: { fr: "contourner (une règle, un problème)", en: "To circumvent / bypass" },
        literal: { fr: "um- (autour) + marcher autour pour éviter", en: "Walk around to evade" },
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
    );
  }

  if (rootKey === "setzen") {
    derivatives.push(
      {
        id: "lex_v_uebersetzen_sep_01",
        rootId: meta.id,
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
        phonetics: { fr: "U-beur-zet-seun", en: "OO-ber-zet-sen" },
        l1PhoneticsTip: buildL1PhoneticsTip("übersetzen", "SHORT", "DUAL_STRESS", 0),
        l1Bridge: {
          fr: "Repère québécois : sens physique spatial (prendre le traversier d'une rive à l'autre) -> accent sur « über- », séparable avec « ist übergesetzt ».",
          en: "Literal spatial movement ('set OVER water' by ferry) -> stressed 'ÜBER·setzen', separable ('setzt ... über').",
        },
        natural: { fr: "traverser en traversier ou bateau", en: "To ferry across" },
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
        rootId: meta.id,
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
        phonetics: { fr: "u-beur-ZET-seun", en: "oo-ber-ZET-sen" },
        l1PhoneticsTip: buildL1PhoneticsTip("übersetzen", "SHORT", "DUAL_STRESS", 2),
        l1Bridge: {
          fr: "Sens abstrait (« transposer d'une langue à l'autre = traduire ») -> accent sur « -set- », toujours soudé et sans « -ge- » (« ich habe den Text übersetzt »).",
          en: "Exact cognate parallel to Latin 'trans-late' ('carry across' -> 'über-SETzen'): stem-stressed, welded in V2, ZERO '-ge-' in Perfekt.",
        },
        natural: { fr: "traduire (une langue)", en: "To translate" },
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
    );
  }

  if (rootKey === "schreiben") {
    derivatives.push(
      {
        id: "lex_v_umschreiben_sep_01",
        rootId: meta.id,
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umschreiben",
        syllables: "um·schrei·ben",
        syllablesWithLength: "um·schrei·ben",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umschreiben_insep_01",
        stressVariantNote: {
          fr: "Accent sur um- (séparable, umgeschrieben) : réécrire ou transférer un contrat.",
          en: "Stress on um- (separable, umgeschrieben): rewrite or transfer registration.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "umgeschrieben",
        cefr: "B2",
        frequencyRank: 455,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: { fr: "OUM-chraï-beun", en: "OOM-shry-ben" },
        l1PhoneticsTip: buildL1PhoneticsTip("umschreiben", "DIPHTHONG", "DUAL_STRESS", 0),
        l1Bridge: {
          fr: "Accent sur « um- » (séparable) : réécrire un texte à neuf ou faire transférer ton permis de conduire québécois à Berlin (« den Führerschein umschreiben »).",
          en: "Stressed 'UM·schreiben' = 'rewrite / transfer registration' (e.g., converting an out-of-country driver's license in Berlin; separable with '-ge-').",
        },
        natural: { fr: "réécrire, transférer à un autre nom", en: "To rewrite / re-register" },
        literal: {
          fr: "um- (changement) + écrire autrement",
          en: "Write anew / switch registration",
        },
        spokenRegisterNote: {
          fr: "Séparable avec -ge- : Ich habe den Absatz komplett umgeschrieben.",
          en: "Separable with -ge-: Ich habe den Absatz komplett umgeschrieben.",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Ich schreibe die Einleitung des Berichts komplett um.",
            v2Token: "schreibe",
            closingToken: "um",
            natural: {
              fr: "Je réécris entièrement l'introduction du rapport.",
              en: "I am completely rewriting the introduction of the report.",
            },
            literal: {
              fr: "J'écris l'introduction du rapport à-neuf [um].",
              en: "I write the introduction completely over.",
            },
          },
          perfekt: {
            germanPlain: "Sie hat ihren Führerschein in Berlin umgeschrieben.",
            v2Token: "hat",
            closingToken: "umgeschrieben",
            natural: {
              fr: "Elle a fait convertir son permis de conduire à Berlin.",
              en: "She had her driver's license converted in Berlin.",
            },
            literal: {
              fr: "Elle a son permis réinscrit [um-ge-schrieben].",
              en: "She has her license re-registered.",
            },
          },
          nebensatz: {
            germanPlain: "Es klingt klarer, wenn du diesen Satz umschreibst.",
            v2Token: "wenn",
            closingToken: "umschreibst",
            natural: {
              fr: "Cela sonne plus clair si tu réécris cette phrase.",
              en: "It sounds clearer if you rewrite this sentence.",
            },
            literal: {
              fr: "Si tu cette phrase réécris [umschreibst].",
              en: "If you this sentence rewrite.",
            },
          },
        },
      },
      {
        id: "lex_v_umschreiben_insep_01",
        rootId: meta.id,
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umschreiben",
        syllables: "um·schrei·ben",
        syllablesWithLength: "um·schrei·ben",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umschreiben_sep_01",
        stressVariantNote: {
          fr: "Accent sur -schrei- (inséparable, umschrieben) : paraphraser quand un mot manque.",
          en: "Stress on -schrei- (inseparable, umschrieben): paraphrase around a word.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "schrieb",
        partizipII: "umschrieben",
        cefr: "C1",
        frequencyRank: 530,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: { fr: "oum-CHRAÏ-beun", en: "oom-SHRY-ben" },
        l1PhoneticsTip: buildL1PhoneticsTip("umschreiben", "DIPHTHONG", "DUAL_STRESS", 1),
        l1Bridge: {
          fr: "Accent sur « -schrei- » (inséparable, sans « -ge- ») : « écrire tout autour d'une idée » = paraphraser quand le mot exact t'échappe.",
          en: "Exact structural twin of Latinate 'circum-scribe' ('write around' = paraphrase; stem-stressed, welded, 'hat umschrieben').",
        },
        natural: { fr: "paraphraser, décrire autrement", en: "To paraphrase / circumscribe" },
        literal: { fr: "um- (autour) + écrire autour du concept", en: "Write around a concept" },
        spokenRegisterNote: {
          fr: "Stratégie clé à l'oral : si un mot t'échappe, 'umschreibe es einfach' (sans -ge- : umschrieben).",
          en: "Essential spoken strategy: paraphrase unknown words ('ich habe den Begriff umschrieben').",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Wenn mir ein Wort fehlt, umschreibe ich den Begriff einfach.",
            v2Token: "umschreibe",
            closingToken: "",
            natural: {
              fr: "Quand un mot me manque, je paraphrase simplement l'idée.",
              en: "Whenever I lack a word, I simply paraphrase the concept.",
            },
            literal: {
              fr: "Je paraphrase [umschreibe, soudé] la notion simplement.",
              en: "I circumscribe (welded) the term simply.",
            },
          },
          perfekt: {
            germanPlain: "Er hat das Fachwort im Gespräch elegant umschrieben.",
            v2Token: "hat",
            closingToken: "umschrieben",
            natural: {
              fr: "Il a élégamment paraphrasé le terme technique pendant l'entretien.",
              en: "He elegantly paraphrased the technical term during the meeting.",
            },
            literal: {
              fr: "Il a le terme paraphrasé [umschrieben, sans ge-].",
              en: "He has paraphrased the term (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Alle verstanden ihn, obwohl er das Wort nur umschrieb.",
            v2Token: "obwohl",
            closingToken: "umschrieb",
            natural: {
              fr: "Tout le monde l'a compris bien qu'il ait seulement paraphrasé le mot.",
              en: "Everyone understood him even though he only paraphrased the word.",
            },
            literal: {
              fr: "Bien qu'il le mot seulement paraphrasât [umschrieb].",
              en: "Although he only circumscribed the word.",
            },
          },
        },
      },
    );
  }

  if (rootKey === "schauen") {
    derivatives.push(
      {
        id: "lex_v_durchschauen_sep_01",
        rootId: meta.id,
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
        phonetics: { fr: "DOURH-chaou-eun", en: "DOORCH-shou-en" },
        l1PhoneticsTip: buildL1PhoneticsTip("durchschauen", "DIPHTHONG", "DUAL_STRESS", 0),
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
        rootId: meta.id,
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
        phonetics: { fr: "dourh-CHAOU-eun", en: "doorch-SHOU-en" },
        l1PhoneticsTip: buildL1PhoneticsTip("durchschauen", "DIPHTHONG", "DUAL_STRESS", 1),
        l1Bridge: {
          fr: "Accent sur « -schau- » (inséparable, « durchschaut ») : voir clair derrière une excuse ou démasquer une erreur comptable.",
          en: "Stem-stressed 'durch·SCHAUen' = 'see right through a bluff or error' (welded in V2, zero '-ge-' in Perfekt).",
        },
        natural: { fr: "percer à jour, démasquer", en: "To see right through / fathom" },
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
    );
  }

  if (rootKey === "holen") {
    derivatives.push(
      {
        id: "lex_v_abholen_01",
        rootId: meta.id,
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
        phonetics: { fr: "AP-hô-leune", en: "AHP-hoh-len" },
        l1PhoneticsTip: buildL1PhoneticsTip("abholen", "LONG", "SEPARABLE", 0),
        l1Bridge: {
          fr: "Repère québécois : le verbe clé pour « passer ramasser un colis » ou « aller chercher quelqu'un à l'aéroport / à la gare ».",
          en: "Exact match for American phrasal 'pick up' (a package at a Späti or a friend at the station; separable: 'Ich hole dich ab').",
        },
        natural: { fr: "passer ramasser (colis), aller chercher qqn", en: "To pick up / collect" },
        literal: { fr: "ab- (détachement) + aller chercher", en: "Fetch away from a pickup point" },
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
        rootId: meta.id,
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
        phonetics: { fr: "VI-deur-hô-leune", en: "VEE-der-hoh-len" },
        l1PhoneticsTip: buildL1PhoneticsTip("wiederholen", "LONG", "DUAL_STRESS", 0),
        l1Bridge: {
          fr: "Accent sur « wie-der- » (séparable, « wiedergeholt ») : uniquement au sens physique de retourner chercher un objet oublié.",
          en: "Prefix-stressed 'WIEder·holen' = physically 'fetch BACK' a forgotten item (separable, takes '-ge-').",
        },
        natural: { fr: "retourner chercher, rapporter un objet", en: "To fetch back physically" },
        literal: { fr: "wieder- (en retour) + ramener l'objet", en: "Fetch back to its origin" },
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
        rootId: meta.id,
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
        phonetics: { fr: "vi-deur-HÔ-leune", en: "vee-der-HOH-len" },
        l1PhoneticsTip: buildL1PhoneticsTip("wiederholen", "LONG", "DUAL_STRESS", 2),
        l1Bridge: {
          fr: "Accent sur « -ho- » (inséparable, « wiederholt » sans -ge-) : répéter une phrase à voix haute ou réviser avant un examen.",
          en: "Stem-stressed 'wieder·HOlen' = 'repeat / review' verbally (inseparable, zero '-ge-': 'Können Sie das bitte wiederholen?').",
        },
        natural: { fr: "répéter, réviser", en: "To repeat / review" },
        literal: { fr: "wieder- (de nouveau) + refaire ou redire", en: "Say or practice again" },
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
    );
  }

  if (rootKey === "legen") {
    derivatives.push({
      id: "lex_v_widerlegen_01",
      rootId: meta.id,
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
      phonetics: { fr: "vi-deur-LÉ-gueun", en: "vee-der-LAY-gen" },
      l1PhoneticsTip: buildL1PhoneticsTip("widerlegen", "LONG", "INSEPARABLE", 2),
      l1Bridge: {
        fr: "Vocabulaire d'audit et d'argumentation : « wider- » (contre, sans e) + « legen » (déposer une preuve) = réfuter une thèse par les faits.",
        en: "Germanic 'wider-' (cognate with English 'with-' in 'withstand' = against) + 'legen' ('lay evidence against' = refute/disprove).",
      },
      natural: { fr: "réfuter, infirmer par des preuves", en: "To refute / disprove" },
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
    });
  }

  if (rootKey === "sprechen") {
    derivatives.push({
      id: "lex_v_widersprechen_01",
      rootId: meta.id,
      prefixId: "pfx_wider_insep",
      prefix: "wider-",
      verb: "widersprechen",
      syllables: "wi·der·spre·chen",
      syllablesWithLength: "wī·der·spre·chen",
      stressedSyllableIndex: 2,
      separability: "INSEPARABLE",
      auxiliary: "hat",
      valency: "+ Dat",
      praeteritumRoot: "sprach",
      partizipII: "widersprochen",
      cefr: "B2",
      frequencyRank: 282,
      cornelsenTopicId: "corn_a1b1_praesens_vokal",
      phonetics: { fr: "vi-deur-CHPRÈ-heun", en: "vee-der-SHPREH-khen" },
      l1PhoneticsTip: buildL1PhoneticsTip("widersprechen", "SHORT", "INSEPARABLE", 2),
      l1Bridge: {
        fr: "Piège franco-québécois : on « contredit quelqu'un » directement en français, mais « widersprechen » exige toujours le Datif (« Ich widerspreche dem Bescheid »).",
        en: "Exact structural twin of Latinate 'contra-dict' ('speak against'), governing Dative ('der Rechnung widersprechen' = contest an invoice).",
      },
      natural: {
        fr: "contredire, contester officiellement (+ Dat)",
        en: "To contradict / object (+ Dat)",
      },
      literal: { fr: "wider- (contre) + parler à l'encontre", en: "Speak against" },
      falseFriendAlert: {
        fr: "Gouverne le Datif ('Ich widerspreche dem Bescheid' = je conteste l'avis officiel) et s'écrit wider- (sans ie).",
        en: "Takes Dative ('dem Bescheid widersprechen' = file a formal objection) and spells wider- without 'ie'.",
      },
      spokenRegisterNote: {
        fr: "Terme juridique et quotidien clé à Berlin, inséparable : Ich habe der Rechnung widersprochen.",
        en: "Key legal and everyday verb, inseparable: Ich habe der Rechnung widersprochen.",
      },
      clauses: {
        hauptsatz: {
          germanPlain: "Ich widerspreche dieser Darstellung in zwei Punkten.",
          v2Token: "widerspreche",
          closingToken: "",
          natural: {
            fr: "Je conteste cette présentation sur deux points.",
            en: "I object to this account on two points.",
          },
          literal: {
            fr: "Je contredis [widerspreche] à-cette présentation.",
            en: "I speak-against (welded) to-this account.",
          },
        },
        perfekt: {
          germanPlain: "Der Mieter hat der Erhöhung fristgerecht widersprochen.",
          v2Token: "hat",
          closingToken: "widersprochen",
          natural: {
            fr: "Le locataire s'est opposé à la hausse dans les délais.",
            en: "The tenant formally objected to the increase within the deadline.",
          },
          literal: {
            fr: "Le locataire a à-la hausse contredit [widersprochen, sans ge-].",
            en: "The tenant has objected to the increase.",
          },
        },
        nebensatz: {
          germanPlain: "Er schweigt, obwohl die Zahl dem Beleg widerspricht.",
          v2Token: "obwohl",
          closingToken: "widerspricht",
          natural: {
            fr: "Il garde le silence bien que le chiffre contredise la pièce justificative.",
            en: "He stays silent even though the figure contradicts the voucher.",
          },
          literal: {
            fr: "Bien que le chiffre à-la pièce contredise [widerspricht].",
            en: "Although the number contradicts the voucher.",
          },
        },
      },
    });
  }

  const rootProfile = ROOT_L1_PROFILES[rootKey];
  if (!rootProfile) {
    throw new Error(`Missing ROOT_L1_PROFILES entry for root ${rootKey}`);
  }

  allRoots.push({
    id: meta.id,
    categoryId: meta.cat,
    root: rootKey,
    syllables: meta.syl,
    syllablesWithLength: meta.sylLen,
    vowelLengthHint: meta.vowel,
    cefr: meta.cefr,
    frequencyRank: meta.rank,
    ...(meta.presentIch ? { presentIch: meta.presentIch } : {}),
    presentDuStem: meta.duStem,
    presentErForm: meta.erForm,
    praeteritumIch: meta.praet,
    partizipII: meta.part,
    auxiliary: meta.aux,
    phonetics: {
      fr: cleanText(r.pronFr ?? rootKey),
      en: cleanText(r.pronEn ?? rootKey),
    },
    l1PhoneticsTip: buildL1PhoneticsTip(rootKey, meta.vowel, "INSEPARABLE", 0),
    l1Bridge: rootProfile.bridge,
    natural: {
      fr: rootProfile.frNatQc ?? meta.frNat,
      en: cleanText(r.meaningNatural),
    },
    literal: {
      fr: meta.frLit,
      en: cleanText(r.meaningLiteral),
    },
    spokenTense: cleanText(r.mostCommonTense),
    spokenExplanation: {
      fr: rootProfile.spokenFr,
      en: cleanText(r.mostCommonExplanation),
    },
    derivatives,
  });
}

allRoots.sort((a, b) => a.frequencyRank - b.frequencyRank);

fs.mkdirSync(OUT_DIR, { recursive: true });

const byCategory = new Map<string, VerbRoot[]>();
for (const root of allRoots) {
  const list = byCategory.get(root.categoryId) ?? [];
  list.push(root);
  byCategory.set(root.categoryId, list);
}

const catExports: string[] = [];
for (const [catId, list] of byCategory.entries()) {
  const shortName = catId.replace("cat_", "");
  const constName = `VERB_ROOTS_${shortName.toUpperCase()}`;
  const filePath = path.join(OUT_DIR, `${shortName}.ts`);
  const code = `import type { VerbRoot } from "../schemas";\n\nexport const ${constName}: VerbRoot[] = ${JSON.stringify(list, null, 2)};\n`;
  fs.writeFileSync(filePath, code);
  catExports.push(`import { ${constName} } from "./${shortName}";`);
}

const categoriesDef: VerbCategory[] = [
  {
    id: "cat_motion",
    iconName: "arrow.triangle.turn.up.right.diamond",
    label: { fr: "Mouvement et Trajets", en: "Motion and Travel" },
    rootIds: (byCategory.get("cat_motion") ?? []).map((r) => r.id),
  },
  {
    id: "cat_position",
    iconName: "square.stack.3d.up",
    label: { fr: "Position et Posture", en: "Position and State" },
    rootIds: (byCategory.get("cat_position") ?? []).map((r) => r.id),
  },
  {
    id: "cat_speech",
    iconName: "bubble.left.and.bubble.right",
    label: { fr: "Parole et Pensée", en: "Speech and Mind" },
    rootIds: (byCategory.get("cat_speech") ?? []).map((r) => r.id),
  },
  {
    id: "cat_action",
    iconName: "bolt.circle",
    label: { fr: "Action et Processus", en: "Action and Process" },
    rootIds: (byCategory.get("cat_action") ?? []).map((r) => r.id),
  },
  {
    id: "cat_trade",
    iconName: "arrow.left.arrow.right.circle",
    label: { fr: "Échange et Dossiers", en: "Trade and Records" },
    rootIds: (byCategory.get("cat_trade") ?? []).map((r) => r.id),
  },
  {
    id: "cat_perception",
    iconName: "eye.circle",
    label: { fr: "Perception et Recherche", en: "Perception and Search" },
    rootIds: (byCategory.get("cat_perception") ?? []).map((r) => r.id),
  },
  {
    id: "cat_routine",
    iconName: "clock.circle",
    label: { fr: "Quotidien et État", en: "Daily Routine and State" },
    rootIds: (byCategory.get("cat_routine") ?? []).map((r) => r.id),
  },
];

const indexContent = `${catExports.join("\n")}
import type { VerbCategory, VerbRoot } from "../schemas";

export const VERB_ROOTS: VerbRoot[] = [
  ...VERB_ROOTS_MOTION,
  ...VERB_ROOTS_POSITION,
  ...VERB_ROOTS_SPEECH,
  ...VERB_ROOTS_ACTION,
  ...VERB_ROOTS_TRADE,
  ...VERB_ROOTS_PERCEPTION,
  ...VERB_ROOTS_ROUTINE,
].sort((a, b) => a.frequencyRank - b.frequencyRank);

export const VERB_CATEGORIES: VerbCategory[] = ${JSON.stringify(categoriesDef, null, 2)};
`;

fs.writeFileSync(path.join(OUT_DIR, "index.ts"), indexContent);
console.log(
  `Generated ${allRoots.length} sanitized verb roots and ${allRoots.reduce((s, r) => s + r.derivatives.length, 0)} derived verbs across ${byCategory.size} modular files.`,
);
