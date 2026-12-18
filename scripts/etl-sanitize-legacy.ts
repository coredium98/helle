import fs from "node:fs";
import path from "node:path";

const LEGACY_HTML = process.argv[2];
if (!LEGACY_HTML) {
  throw new Error("Usage: tsx scripts/etl-sanitize-legacy.ts <path-to-legacy-index.html>");
}
const OUT_DIR = path.resolve(import.meta.dirname, "../packages/corpus/src/verbs");

function cleanText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, "")
    .replace(/\u2014/g, ":")
    .replace(/\u2013/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function slugId(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

const ROOT_META: Record<
  string,
  {
    cat: string;
    syl: string;
    vowel: "LONG" | "SHORT" | "DIPHTHONG";
    cefr: "A1" | "A2" | "B1" | "B2";
    rank: number;
    duStem: string;
    erForm: string;
    praet: string;
    part: string;
    aux: "hat" | "ist";
    frNat: string;
    frLit: string;
  }
> = {
  kommen: {
    cat: "cat_motion",
    syl: "kom·men",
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
    cat: "cat_motion",
    syl: "fah·ren",
    vowel: "LONG",
    cefr: "A1",
    rank: 24,
    duStem: "fähr",
    erForm: "fährt",
    praet: "fuhr",
    part: "gefahren",
    aux: "ist",
    frNat: "rouler, aller en véhicule",
    frLit: "se déplacer sur roues/rails",
  },
  gehen: {
    cat: "cat_motion",
    syl: "ge·hen",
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
    cat: "cat_motion",
    syl: "zie·hen",
    vowel: "LONG",
    cefr: "A2",
    rank: 68,
    duStem: "zieh",
    erForm: "zieht",
    praet: "zog",
    part: "gezogen",
    aux: "hat",
    frNat: "tirer, déménager",
    frLit: "exercer une traction / migrer",
  },
  laufen: {
    cat: "cat_motion",
    syl: "lau·fen",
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
    cat: "cat_motion",
    syl: "brin·gen",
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
    cat: "cat_position",
    syl: "ste·hen",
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
    cat: "cat_position",
    syl: "stel·len",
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
    cat: "cat_position",
    syl: "le·gen",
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
    cat: "cat_position",
    syl: "set·zen",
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
    cat: "cat_position",
    syl: "sit·zen",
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
    cat: "cat_position",
    syl: "hal·ten",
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
    cat: "cat_position",
    syl: "hän·gen",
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
    cat: "cat_speech",
    syl: "spre·chen",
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
    cat: "cat_speech",
    syl: "schrei·ben",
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
    cat: "cat_speech",
    syl: "den·ken",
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
    cat: "cat_speech",
    syl: "wei·sen",
    vowel: "DIPHTHONG",
    cefr: "B1",
    rank: 118,
    duStem: "weis",
    erForm: "weist",
    praet: "wies",
    part: "gewiesen",
    aux: "hat",
    frNat: "indiquer, orienter",
    frLit: "pointer du doigt",
  },
  teilen: {
    cat: "cat_speech",
    syl: "tei·len",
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
    cat: "cat_speech",
    syl: "ru·fen",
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
    cat: "cat_speech",
    syl: "hö·ren",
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
    cat: "cat_speech",
    syl: "wis·sen",
    vowel: "SHORT",
    cefr: "A1",
    rank: 15,
    duStem: "weiß",
    erForm: "weiß",
    praet: "wusste",
    part: "gewusst",
    aux: "hat",
    frNat: "savoir (un fait)",
    frLit: "détenir une information",
  },
  lernen: {
    cat: "cat_speech",
    syl: "ler·nen",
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
    cat: "cat_action",
    syl: "ma·chen",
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
    cat: "cat_action",
    syl: "las·sen",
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
    cat: "cat_action",
    syl: "ar·bei·ten",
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
    cat: "cat_action",
    syl: "bau·en",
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
    cat: "cat_action",
    syl: "schla·gen",
    vowel: "LONG",
    cefr: "B1",
    rank: 96,
    duStem: "schläg",
    erForm: "schlägt",
    praet: "schlug",
    part: "geschlagen",
    aux: "hat",
    frNat: "frapper, battre",
    frLit: "porter un coup",
  },
  schalten: {
    cat: "cat_action",
    syl: "schal·ten",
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
    cat: "cat_action",
    syl: "drü·cken",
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
    cat: "cat_action",
    syl: "dru·cken",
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
    cat: "cat_action",
    syl: "tref·fen",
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
    cat: "cat_action",
    syl: "füh·ren",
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
    cat: "cat_action",
    syl: "rich·ten",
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
    cat: "cat_trade",
    syl: "ge·ben",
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
    cat: "cat_trade",
    syl: "neh·men",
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
    cat: "cat_trade",
    syl: "kau·fen",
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
    cat: "cat_trade",
    syl: "bie·ten",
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
    cat: "cat_trade",
    syl: "tra·gen",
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
    cat: "cat_trade",
    syl: "for·dern",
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
  sehen: {
    cat: "cat_perception",
    syl: "se·hen",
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
    cat: "cat_perception",
    syl: "schau·en",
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
    cat: "cat_perception",
    syl: "fin·den",
    vowel: "SHORT",
    cefr: "A1",
    rank: 19,
    duStem: "find",
    erForm: "findet",
    praet: "fand",
    part: "gefunden",
    aux: "hat",
    frNat: "trouver",
    frLit: "tomber sur / découvrir",
  },
  suchen: {
    cat: "cat_perception",
    syl: "su·chen",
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
    cat: "cat_perception",
    syl: "grei·fen",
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
    cat: "cat_routine",
    syl: "pas·sen",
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
    cat: "cat_routine",
    syl: "war·ten",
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
    cat: "cat_routine",
    syl: "brau·chen",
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
    cat: "cat_routine",
    syl: "zei·gen",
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
    cat: "cat_routine",
    syl: "spie·len",
    vowel: "LONG",
    cefr: "A1",
    rank: 49,
    duStem: "spiel",
    erForm: "spielt",
    praet: "spielte",
    part: "gespielt",
    aux: "hat",
    frNat: "jouer",
    frLit: "pratiquer un jeu/instrument",
  },
  essen: {
    cat: "cat_routine",
    syl: "es·sen",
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
    cat: "cat_routine",
    syl: "trin·ken",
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
    cat: "cat_routine",
    syl: "schla·fen",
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
    cat: "cat_routine",
    syl: "bin·den",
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
    cat: "cat_routine",
    syl: "schlie·ßen",
    vowel: "LONG",
    cefr: "A2",
    rank: 66,
    duStem: "schließ",
    erForm: "schließt",
    praet: "schloss",
    part: "geschlossen",
    aux: "hat",
    frNat: "fermer, conclure",
    frLit: "verrouiller / clore",
  },
};

const DERIV_FR: Record<string, string> = {
  ankommen: "arriver à destination",
  abkommen: "dévier, s'écarter du sujet",
  mitkommen: "venir avec, accompagner",
  zurückkommen: "revenir",
  auskommen: "s'en sortir, bien s'entendre",
  bekommen: "recevoir, obtenir",
  vorkommen: "se produire, arriver",
  abfahren: "partir (train, bus)",
  losfahren: "démarrer, prendre la route",
  erfahren: "apprendre une nouvelle, découvrir",
  zurückfahren: "rentrer en véhicule",
  mitfahren: "faire route avec",
  ansehen: "regarder attentivement",
  aussehen: "avoir l'air, paraître",
  übersehen: "ne pas remarquer, omettre",
  anmachen: "allumer (lumière, appareil)",
  ausmachen: "éteindre, convenir de",
  aufmachen: "ouvrir (porte, fenêtre)",
  zumachen: "fermer",
  vorstellen: "présenter, s'imaginer",
  einstellen: "embaucher, régler, cesser",
  bestellen: "commander, réserver",
  ausgehen: "sortir, s'éteindre",
  vergehen: "s'écouler (le temps)",
  angehen: "concerner, s'allumer",
  anziehen: "s'habiller, attirer",
  umziehen: "déménager, se changer",
  erziehen: "élever, éduquer",
  aufstehen: "se lever (du lit)",
  verstehen: "comprendre",
  entstehen: "naître, résulter de",
  annehmen: "accepter, supposer",
  abnehmen: "maigrir, décrocher, diminuer",
  zunehmen: "grossir, augmenter",
  abgeben: "remettre, déposer un dossier",
  ausgeben: "dépenser (de l'argent)",
  ergeben: "donner comme résultat",
  anhalten: "s'arrêter, stopper",
  behalten: "garder, retenir",
  unterhalten: "discuter, divertir",
  verlassen: "quitter, compter sur",
  zulassen: "autoriser, immatriculer",
  mitbringen: "apporter avec soi",
  anbringen: "fixer, poser au mur",
  beibringen: "enseigner, apprendre à qqn",
  verbringen: "passer (du temps)",
  ausarbeiten: "élaborer, rédiger en détail",
  verarbeiten: "traiter, assimiler",
  mitarbeiten: "collaborer",
  aufschreiben: "noter par écrit",
  beschreiben: "décrire",
  unterschreiben: "signer (un contrat)",
  besprechen: "discuter en réunion",
  versprechen: "promettre",
  nachdenken: "réfléchir mûrement",
  einkaufen: "faire les courses",
  verkaufen: "vendre",
  besuchen: "rendre visite, fréquenter",
  versuchen: "essayer, tenter",
  aufhören: "arrêter, cesser",
  zuhören: "écouter attentivement",
  anbieten: "offrir, proposer",
  verbieten: "interdire",
  ausführen: "exécuter, réaliser",
  einführen: "introduire, importer",
  beitragen: "contribuer à",
  übertragen: "transférer, retransmettre",
  vorschlagen: "proposer, suggérer",
  nachschlagen: "chercher dans un dictionnaire",
  erfinden: "inventer",
  stattfinden: "avoir lieu",
  anrufen: "téléphoner à",
  abrufen: "consulter, récupérer des données",
  ablegen: "ôter un manteau, passer un examen",
  überlegen: "réfléchir, peser le pour et le contre",
  aufbauen: "bâtir, monter",
  abbauen: "démonter, réduire",
  verbinden: "relier, connecter",
  betreffen: "concerner, affecter",
  eintreffen: "arriver sur place",
  abschließen: "verrouiller, clôturer, souscrire",
  beschließen: "décider formellement",
  umsetzen: "mettre en œuvre, concrétiser",
  durchsetzen: "faire appliquer, s'imposer",
  begreifen: "saisir intellectuellement",
  angreifen: "attaquer",
  anpassen: "adapter, ajuster",
  aufpassen: "faire attention",
  abwarten: "attendre de voir",
  erwarten: "s'attendre à, attendre qqn",
  mitwissen: "être au courant d'un secret",
  kennenlernen: "faire la connaissance de",
  erlernen: "maîtriser par l'étude",
  verbrauchen: "consommer, épuiser",
  anzeigen: "afficher, signaler à la police",
  mitspielen: "participer au jeu",
  aufessen: "finir son assiette",
  austrinken: "boire jusqu'au bout",
  einschlafen: "s'endormir",
  ausschlafen: "faire la grasse matinée",
  überweisen: "faire un virement bancaire",
  beweisen: "prouver, démontrer",
  hinweisen: "attirer l'attention sur",
  mitteilen: "communiquer, informer",
  verteilen: "distribuer, répartir",
  ablaufen: "expirer, se dérouler",
  verlaufen: "se perdre, se passer",
  einschalten: "allumer, mettre sous tension",
  ausschalten: "éteindre, couper",
  anschauen: "regarder",
  vorbeischauen: "passer faire un tour",
  anfordern: "réclamer officiellement (une pièce)",
  erfordern: "exiger, requérir",
  einrichten: "aménager, configurer un compte",
  berichten: "faire un rapport, relater",
  abhängen: "dépendre de",
  anhängen: "joindre un fichier, accrocher",
  ausdrücken: "exprimer (une idée)",
  ausdrucken: "imprimer sur papier",
  besitzen: "posséder, détenir",
};

const PREFIX_ID_MAP: Record<string, string> = {
  "an-": "pfx_an_sep",
  "ab-": "pfx_ab_sep",
  "auf-": "pfx_auf_sep",
  "aus-": "pfx_aus_sep",
  "ein-": "pfx_ein_sep",
  "mit-": "pfx_mit_sep",
  "los-": "pfx_los_sep",
  "zurück-": "pfx_zurueck_sep",
  "vor-": "pfx_vor_sep",
  "zu-": "pfx_zu_sep",
  "nach-": "pfx_nach_sep",
  "bei-": "pfx_bei_sep",
  "hin-": "pfx_hin_sep",
  "vorbei-": "pfx_vorbei_sep",
  "statt-": "pfx_statt_sep",
  "kennen-": "pfx_kennen_sep",
  "be-": "pfx_be_insep",
  "ver-": "pfx_ver_insep",
  "er-": "pfx_er_insep",
  "ent-": "pfx_ent_insep",
  "um-": "pfx_um_dual",
  "über-": "pfx_ueber_dual",
  "unter-": "pfx_unter_dual",
  "durch-": "pfx_durch_dual",
  "wieder-": "pfx_wieder_dual",
};

function parseClause(ex: { de: string; natural: string; literal: string }, fallbackVerb: string) {
  const plain = cleanText(ex.de);
  const v2Match = ex.de.match(/highlight-(?:v2|aux|separable|inseparable)['"]>([^<]+)</) ?? null;
  const endMatch = ex.de.match(/highlight-(?:prefix|partizip)['"]>([^<]+)</) ?? null;
  return {
    germanPlain: plain,
    v2Token: v2Match ? cleanText(v2Match[1]!) : fallbackVerb,
    closingToken: endMatch ? cleanText(endMatch[1]!) : "",
    natural: { fr: cleanText(ex.natural), en: cleanText(ex.natural) },
    literal: { fr: cleanText(ex.literal), en: cleanText(ex.literal) },
  };
}

const html = fs.readFileSync(LEGACY_HTML, "utf8");
const match = html.match(/const verbData = (\{[\s\S]*?\n  \});\n/);
if (!match) throw new Error("Failed to locate verbData in legacy index.html");
const rawData = new Function(`return (${match[1]});`)() as Record<string, any>;

// Split ausdrucken cleanly into dedicated root 'drucken'
const drueckenDerivs = rawData["drücken"].derivatives as any[];
const ausdruckenItem = drueckenDerivs.find((d) => d.verb === "ausdrucken");
rawData["drücken"].derivatives = drueckenDerivs.filter((d) => d.verb !== "ausdrucken");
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

const allRoots: any[] = [];
let derivRankCounter = 15;

for (const [rootKey, r] of Object.entries(rawData)) {
  const meta = ROOT_META[rootKey];
  if (!meta) throw new Error(`Missing ROOT_META for ${rootKey}`);
  const rootId = `root_v_${slugId(rootKey)}`;

  const derivatives: any[] = r.derivatives.map((d: any) => {
    const pfxClean = d.prefix.endsWith("-") ? d.prefix : `${d.prefix}-`;
    const pfxNoDash = pfxClean.slice(0, -1);
    const prefixId = PREFIX_ID_MAP[pfxClean];
    if (!prefixId) throw new Error(`Missing PREFIX_ID_MAP for ${pfxClean}`);

    // Sanitize verified grammar bugs from legacy index.html
    let partizipII = cleanText(d.partizip);
    if (d.verb === "einrichten") partizipII = "eingerichtet";
    if (d.verb === "berichten") partizipII = "berichtet";

    let auxRaw = cleanText(d.aux).replace(/\s+/g, "");
    if (d.verb === "vorbeischauen") auxRaw = "hat";
    const auxiliary =
      auxRaw === "hat/ist" || auxRaw === "ist/hat" ? "hat/ist" : (auxRaw as "hat" | "ist");

    let perfektDe = d.examples.perfekt.de as string;
    if (d.verb === "einrichten") perfektDe = perfektDe.replace("eingereichtet", "eingerichtet");
    if (d.verb === "berichten") perfektDe = perfektDe.replace("berichtete", "berichtet");
    if (d.verb === "vorbeischauen") perfektDe = perfektDe.replace("ist", "hat");

    const isSep = d.type === "Separable";
    const syllables = `${pfxNoDash}·${meta.syl}`;
    const cefr =
      d.rektion &&
      d.rektion.includes("+") &&
      !["ankommen", "aufstehen", "einkaufen"].includes(d.verb)
        ? "B1"
        : meta.cefr;
    const cornelsenTopicId = d.rektion.includes("+")
      ? "corn_a1b1_verben_praep"
      : isSep
        ? "corn_a1b1_satzklammer_trennbar"
        : "corn_a1b1_perfekt";

    derivRankCounter += 7;
    const frMeaning = DERIV_FR[d.verb] ?? cleanText(d.natural);

    const frShort = frMeaning
      .replace(/\s*\([^)]*\)/g, "")
      .split(",")[0]!
      .trim();
    const rootFrShort = meta.frNat
      .replace(/\s*\([^)]*\)/g, "")
      .split(",")[0]!
      .trim();

    const item: any = {
      id: `lex_v_${slugId(d.verb)}_01`,
      rootId,
      prefixId,
      prefix: pfxClean,
      verb: d.verb,
      syllables,
      stressedSyllableIndex: isSep ? 0 : 1,
      separability: isSep ? "SEPARABLE" : "INSEPARABLE",
      auxiliary,
      valency: cleanText(d.rektion || "Akkusativ"),
      praeteritumRoot: meta.praet,
      partizipII,
      cefr,
      frequencyRank: derivRankCounter,
      cornelsenTopicId,
      phonetics: {
        fr: cleanText(d.pronFr || r.pronFr || rootKey),
        en: cleanText(d.pronEn || r.pronEn || rootKey),
      },
      natural: {
        fr: frMeaning,
        en: cleanText(d.natural),
      },
      literal: {
        fr: `${pfxClean} (${frShort}) + ${rootFrShort}`,
        en: cleanText(d.literal),
      },
      spokenRegisterNote: {
        fr: `À l'oral à Berlin, privilégie le ${cleanText(d.mostCommonTense)} (auxiliaire ${auxiliary}, participe ${partizipII}).`,
        en: cleanText(d.mostCommonExplanation),
      },
      clauses: {
        hauptsatz: parseClause(d.examples.hauptsatz, d.verb),
        perfekt: parseClause({ ...d.examples.perfekt, de: perfektDe }, auxiliary),
        nebensatz: parseClause(d.examples.nebensatz, d.verb),
      },
    };

    if (d.verb === "bekommen") {
      item.falseFriendAlert = {
        fr: "Faux-ami majeur : bekommen = recevoir / obtenir, jamais 'devenir' (werden).",
        en: "Major false friend: bekommen means 'to receive/get', never 'to become' (werden).",
      };
    }

    return item;
  });

  // Inject authentic B2-C1 Wechselpräfixe (Dual Stress-Shift Rail 2 pairs)
  if (rootKey === "fahren") {
    derivatives.push(
      {
        id: "lex_v_umfahren_sep_01",
        rootId,
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umfahren",
        syllables: "ÚM·fah·ren",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umfahren_insep_01",
        stressVariantNote: {
          fr: "Accent sur ÚM- (séparable) : percuter et renverser physiquement.",
          en: "Stress on ÚM- (separable): hit and knock down with a vehicle.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fuhr",
        partizipII: "umgefahren",
        cefr: "B2",
        frequencyRank: 340,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: { fr: "OUM-fa-reun", en: "OOM-fah-ren" },
        natural: { fr: "renverser (en roulant)", en: "To run over / knock down" },
        literal: { fr: "rouler de façon à faire basculer (ÚM)", en: "Drive so as to topple over" },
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
              fr: "La camionnette renverse le panneau.",
              en: "The delivery van knocks over the road sign.",
            },
            literal: {
              fr: "La camionnette roule le panneau à terre.",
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
              fr: "A le panneau renversé (um-ge-fahren).",
              en: "Has knocked-over the sign.",
            },
          },
          nebensatz: {
            germanPlain: "Ich sah, weil der Lieferwagen das Schild umfuhr.",
            v2Token: "weil",
            closingToken: "umfuhr",
            natural: {
              fr: "J'ai vu quand la camionnette a renversé le panneau.",
              en: "I saw as the van knocked over the sign.",
            },
            literal: {
              fr: "...parce que la camionnette le panneau renversa.",
              en: "...because the van toppled the sign.",
            },
          },
        },
      },
      {
        id: "lex_v_umfahren_insep_01",
        rootId,
        prefixId: "pfx_um_dual",
        prefix: "um-",
        verb: "umfahren",
        syllables: "um·FÁH·ren",
        stressedSyllableIndex: 1,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_umfahren_sep_01",
        stressVariantNote: {
          fr: "Accent sur -FÁH- (inséparable, sans -ge-) : contourner l'obstacle.",
          en: "Stress on -FÁH- (inseparable, no -ge-): drive around the obstacle.",
        },
        auxiliary: "hat",
        valency: "+ Akk",
        praeteritumRoot: "fuhr",
        partizipII: "umfahren",
        cefr: "B2",
        frequencyRank: 345,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: { fr: "oum-FA-reun", en: "oom-FAH-ren" },
        natural: { fr: "contourner en véhicule", en: "To bypass / drive around" },
        literal: { fr: "rouler autour d'une zone (um-)", en: "Drive around an area" },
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
              fr: "Nous contournons-roulons le chantier.",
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
              fr: "Nous avons le bouchon contourné (sans -ge-).",
              en: "We have bypassed the jam (no -ge-).",
            },
          },
          nebensatz: {
            germanPlain: "Es ging schneller, weil wir den Stau umfahren haben.",
            v2Token: "weil",
            closingToken: "umfahren haben",
            natural: {
              fr: "Ça a été plus vite parce que nous avons contourné le bouchon.",
              en: "It went faster because we bypassed the jam.",
            },
            literal: {
              fr: "...parce que nous le bouchon contourné avons.",
              en: "...because we bypassed the jam.",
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
        rootId,
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "übersetzen",
        syllables: "Ü·BER·set·zen",
        stressedSyllableIndex: 0,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_uebersetzen_insep_01",
        stressVariantNote: {
          fr: "Accent sur ÜBER- (séparable) : faire passer d'une rive à l'autre (ferry).",
          en: "Stress on ÜBER- (separable): ferry physically across water.",
        },
        auxiliary: "ist",
        valency: "ans andere Ufer",
        praeteritumRoot: "setzte",
        partizipII: "übergesetzt",
        cefr: "C1",
        frequencyRank: 610,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: { fr: "U-beur-zet-seun", en: "OO-ber-zet-sen" },
        natural: { fr: "traverser en bac / bateau", en: "To ferry across" },
        literal: { fr: "poser sur l'autre rive", en: "Set across to the other bank" },
        spokenRegisterNote: {
          fr: "Sens concret spatial -> séparable (Die Fähre setzt am Wannsee über).",
          en: "Concrete spatial crossing -> separable (Die Fähre setzt am Wannsee über).",
        },
        clauses: {
          hauptsatz: {
            germanPlain: "Die Fähre setzt jede Stunde über den Wannsee über.",
            v2Token: "setzt",
            closingToken: "über",
            natural: {
              fr: "Le ferry traverse le Wannsee toutes les heures.",
              en: "The ferry crosses Lake Wannsee every hour.",
            },
            literal: {
              fr: "Le ferry pose chaque heure par-dessus.",
              en: "The ferry sets across hourly.",
            },
          },
          perfekt: {
            germanPlain: "Wir sind mit der Fähre nach Kladow übergesetzt.",
            v2Token: "sind",
            closingToken: "übergesetzt",
            natural: {
              fr: "Nous avons traversé en ferry jusqu'à Kladow.",
              en: "We ferried across to Kladow.",
            },
            literal: {
              fr: "Sommes vers Kladow traversés (über-ge-setzt).",
              en: "Are ferried-across to Kladow.",
            },
          },
          nebensatz: {
            germanPlain: "Wir warten am Steg, bis die Fähre übersetzt.",
            v2Token: "bis",
            closingToken: "übersetzt",
            natural: {
              fr: "Nous attendons au ponton jusqu'à ce que le ferry traverse.",
              en: "We wait at the pier until the ferry crosses.",
            },
            literal: {
              fr: "...jusqu'à ce que le ferry par-dessus-pose.",
              en: "...until the ferry across-sets.",
            },
          },
        },
      },
      {
        id: "lex_v_uebersetzen_insep_01",
        rootId,
        prefixId: "pfx_ueber_dual",
        prefix: "über-",
        verb: "übersetzen",
        syllables: "ü·ber·SÉT·zen",
        stressedSyllableIndex: 2,
        separability: "DUAL_STRESS",
        pairLexemeId: "lex_v_uebersetzen_sep_01",
        stressVariantNote: {
          fr: "Accent sur -SÉT- (inséparable, sans -ge-) : traduire d'une langue à l'autre.",
          en: "Stress on -SÉT- (inseparable, no -ge-): translate between languages.",
        },
        auxiliary: "hat",
        valency: "in + Akk",
        praeteritumRoot: "setzte",
        partizipII: "übersetzt",
        cefr: "B1",
        frequencyRank: 215,
        cornelsenTopicId: "corn_b2c1_wechselpraefixe",
        phonetics: { fr: "u-beur-ZET-seun", en: "oo-ber-ZET-sen" },
        natural: { fr: "traduire (une langue)", en: "To translate" },
        literal: { fr: "transposer dans un autre code", en: "Transpose into another language" },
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
              fr: "Elle traduit (soudé en V2) le diplôme.",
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
              fr: "Il a le rapport traduit (sans -ge-).",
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
              fr: "...qu'un pro l'acte traduise.",
              en: "...that a pro translate the document.",
            },
          },
        },
      },
    );
  }

  allRoots.push({
    id: rootId,
    categoryId: meta.cat,
    root: rootKey,
    syllables: meta.syl,
    vowelLengthHint: meta.vowel,
    cefr: meta.cefr,
    frequencyRank: meta.rank,
    presentDuStem: meta.duStem,
    presentErForm: meta.erForm,
    praeteritumIch: meta.praet,
    partizipII: meta.part,
    auxiliary: meta.aux,
    phonetics: {
      fr: cleanText(r.pronFr || rootKey),
      en: cleanText(r.pronEn || rootKey),
    },
    natural: {
      fr: meta.frNat,
      en: cleanText(r.meaningNatural),
    },
    literal: {
      fr: meta.frLit,
      en: cleanText(r.meaningLiteral),
    },
    spokenTense: cleanText(r.mostCommonTense),
    spokenExplanation: {
      fr: `En allemand parlé à Berlin, on privilégie ${cleanText(r.mostCommonTense)} (auxiliaire ${meta.aux}, participe ${meta.part}).`,
      en: cleanText(r.mostCommonExplanation),
    },
    derivatives,
  });
}

allRoots.sort((a, b) => a.frequencyRank - b.frequencyRank);

fs.mkdirSync(OUT_DIR, { recursive: true });

const byCategory = new Map<string, any[]>();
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

const categoriesDef = [
  {
    id: "cat_motion",
    iconName: "arrow.triangle.turn.up.right.diamond",
    label: { fr: "Mouvement et Trajets", en: "Motion and Travel" },
  },
  {
    id: "cat_position",
    iconName: "square.stack.3d.up",
    label: { fr: "Position et Posture", en: "Position and State" },
  },
  {
    id: "cat_speech",
    iconName: "bubble.left.and.bubble.right",
    label: { fr: "Parole et Pensée", en: "Speech and Mind" },
  },
  {
    id: "cat_action",
    iconName: "bolt.circle",
    label: { fr: "Action et Processus", en: "Action and Process" },
  },
  {
    id: "cat_trade",
    iconName: "arrow.left.arrow.right.circle",
    label: { fr: "Échange et Dossiers", en: "Trade and Records" },
  },
  {
    id: "cat_perception",
    iconName: "eye.circle",
    label: { fr: "Perception et Recherche", en: "Perception and Search" },
  },
  {
    id: "cat_routine",
    iconName: "clock.circle",
    label: { fr: "Quotidien et État", en: "Daily Routine and State" },
  },
].map((c) => ({
  ...c,
  rootIds: (byCategory.get(c.id) ?? []).map((r) => r.id),
}));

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
