import { VERB_ROOTS_ACTION } from "./action";
import { VERB_ROOTS_MOTION } from "./motion";
import { VERB_ROOTS_TRADE } from "./trade";
import { VERB_ROOTS_PERCEPTION } from "./perception";
import { VERB_ROOTS_SPEECH } from "./speech";
import { VERB_ROOTS_POSITION } from "./position";
import { VERB_ROOTS_ROUTINE } from "./routine";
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

export const VERB_CATEGORIES: VerbCategory[] = [
  {
    id: "cat_motion",
    iconName: "arrow.triangle.turn.up.right.diamond",
    label: {
      fr: "Mouvement et Trajets",
      en: "Motion and Travel",
    },
    rootIds: [
      "root_v_gehen",
      "root_v_kommen",
      "root_v_fahren",
      "root_v_bringen",
      "root_v_laufen",
      "root_v_ziehen",
    ],
  },
  {
    id: "cat_position",
    iconName: "square.stack.3d.up",
    label: {
      fr: "Position et Posture",
      en: "Position and State",
    },
    rootIds: [
      "root_v_stehen",
      "root_v_stellen",
      "root_v_halten",
      "root_v_setzen",
      "root_v_sitzen",
      "root_v_legen",
      "root_v_haengen",
    ],
  },
  {
    id: "cat_speech",
    iconName: "bubble.left.and.bubble.right",
    label: {
      fr: "Parole et Pensée",
      en: "Speech and Mind",
    },
    rootIds: [
      "root_v_wissen",
      "root_v_denken",
      "root_v_sprechen",
      "root_v_hoeren",
      "root_v_lernen",
      "root_v_schreiben",
      "root_v_rufen",
      "root_v_teilen",
      "root_v_weisen",
    ],
  },
  {
    id: "cat_action",
    iconName: "bolt.circle",
    label: {
      fr: "Action et Processus",
      en: "Action and Process",
    },
    rootIds: [
      "root_v_machen",
      "root_v_lassen",
      "root_v_arbeiten",
      "root_v_treffen",
      "root_v_fuehren",
      "root_v_bauen",
      "root_v_schlagen",
      "root_v_druecken",
      "root_v_richten",
      "root_v_schalten",
      "root_v_drucken",
    ],
  },
  {
    id: "cat_trade",
    iconName: "arrow.left.arrow.right.circle",
    label: {
      fr: "Échange et Dossiers",
      en: "Trade and Records",
    },
    rootIds: [
      "root_v_geben",
      "root_v_nehmen",
      "root_v_kaufen",
      "root_v_tragen",
      "root_v_holen",
      "root_v_bieten",
      "root_v_fordern",
    ],
  },
  {
    id: "cat_perception",
    iconName: "eye.circle",
    label: {
      fr: "Perception et Recherche",
      en: "Perception and Search",
    },
    rootIds: ["root_v_sehen", "root_v_finden", "root_v_suchen", "root_v_schauen", "root_v_greifen"],
  },
  {
    id: "cat_routine",
    iconName: "clock.circle",
    label: {
      fr: "Quotidien et État",
      en: "Daily Routine and State",
    },
    rootIds: [
      "root_v_brauchen",
      "root_v_essen",
      "root_v_zeigen",
      "root_v_trinken",
      "root_v_spielen",
      "root_v_warten",
      "root_v_schlafen",
      "root_v_passen",
      "root_v_schliessen",
      "root_v_binden",
    ],
  },
];
