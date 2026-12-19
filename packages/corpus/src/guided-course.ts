import { COURSE_UNITS_A1_1 } from "./course/units-a1-1";
import { COURSE_UNITS_A1_2 } from "./course/units-a1-2";
import { COURSE_UNITS_A2 } from "./course/units-a2";
import { COURSE_UNITS_B1 } from "./course/units-b1";
import type { CourseSpiralStage, CourseUnit } from "./schemas";

export const COURSE_SPIRAL_STAGES: readonly CourseSpiralStage[] = [
  "STAGE_A1_1",
  "STAGE_A1_2",
  "STAGE_A2",
  "STAGE_B1",
] as const;

export const COURSE_UNITS: CourseUnit[] = [
  ...COURSE_UNITS_A1_1,
  ...COURSE_UNITS_A1_2,
  ...COURSE_UNITS_A2,
  ...COURSE_UNITS_B1,
];

const COURSE_UNIT_ID_SET = new Set(COURSE_UNITS.map((unit) => unit.id));

/**
 * Maps legacy v1.0-v1.8 12-unit identifiers onto their exact pedagogical
 * equivalents in the v1.9+ 20-unit Goethe/Cornelsen spiral curriculum so
 * persisted user snapshots upgrade without losing progress.
 */
export const LEGACY_COURSE_UNIT_ID_MAP: Readonly<Record<string, string>> = {
  unit_01_sounds_greetings: "unit_01_greetings_sein",
  unit_02_cafe_genders_negation: "unit_04_articles_kein_nicht",
  unit_03_time_numbers: "unit_05_numbers_clock_v2",
  unit_03_questions_numbers_time: "unit_05_numbers_clock_v2",
  unit_04_modals_groceries: "unit_07_modals_bracket",
  unit_05_ubahn_separable_prefixes: "unit_08_ubahn_separable_verbs",
  unit_06_space_neighborhood_cases: "unit_14_space_wohin_wo",
  unit_07_spoken_past_perfekt: "unit_12_past_perfekt_war_hatte",
  unit_08_social_health_v2_fluency: "unit_13_health_dative_pronouns",
  unit_09_connectors_nebensatz: "unit_15_connectors_weil_deshalb",
  unit_10_clinic_prepositional_verbs: "unit_18_prepositional_verbs",
  unit_11_housing_dual_stress: "unit_19_berlin_admin_dual_stress",
  unit_12_pro_audit_collocations: "unit_20_work_meetings_collocations",
};

export function normalizeCourseUnitId(rawId: string | undefined | null): string {
  const fallbackId = COURSE_UNITS[0]?.id ?? "unit_01_greetings_sein";
  if (!rawId) {
    return fallbackId;
  }
  if (COURSE_UNIT_ID_SET.has(rawId)) {
    return rawId;
  }
  return LEGACY_COURSE_UNIT_ID_MAP[rawId] ?? fallbackId;
}
